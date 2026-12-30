#!/usr/bin/env bash
# Disposable, independently installed WordPress and WooCommerce test stores.
set -Eeuo pipefail
root=$(cd -- "$(dirname -- "$0")/.." && pwd -P)
tmp=$(mktemp -d "${RUNNER_TEMP:-${TMPDIR:-/tmp}}/qa-wc.XXXXXXXX")
chmod 700 "$tmp"
prefix="qa-wc-${GITHUB_RUN_ID:-local}-${RANDOM}-$$"
created=()
networks=()
proxies=()
created_count=0
network_count=0
proxy_count=0
cleanup() {
  local result=$?
  trap - EXIT
  for ((i=proxy_count-1;i>=0;i--)); do
    kill "${proxies[i]}" 2>/dev/null || true
    wait "${proxies[i]}" 2>/dev/null || true
  done
  for ((i=created_count-1;i>=0;i--)); do
    docker rm -f -v "${created[i]}" >/dev/null 2>&1 || true
  done
  for ((i=network_count-1;i>=0;i--)); do
    docker network rm "${networks[i]}" >/dev/null 2>&1 || true
  done
  rm -rf -- "$tmp"
  exit "$result"
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
wordpress='wordpress:6.8.3-php8.3-apache@sha256:30bff39330d1693b0ce13d32fc9b7bb67193064f040b7d60d3494e136fa599d4'
mariadb='mariadb:11.4.5@sha256:49117dcc565cf51aa57ac5fca59ab31213402ff0eae6ffc13c46a37b938f7e4b'
curl --fail --location --silent --show-error --retry 3 --proto '=https' --proto-redir '=https' \
  https://github.com/wp-cli/wp-cli/releases/download/v2.12.0/wp-cli-2.12.0.phar -o "$tmp/wp-cli.phar"
curl --fail --location --silent --show-error --retry 3 --proto '=https' --proto-redir '=https' \
  https://github.com/woocommerce/woocommerce/releases/download/10.4.3/woocommerce.zip -o "$tmp/woocommerce.zip"
printf '%s  %s\n' \
  ce34ddd838f7351d6759068d09793f26755463b4a4610a5a5c0a97b68220d85c "$tmp/wp-cli.phar" \
  eb0ed7510d4c0c7fb413a0319f9828d3cf2e732f3625fba5c4c1433ade273ab4 "$tmp/woocommerce.zip" |
  sha256sum --check --status
docker pull "$wordpress" >/dev/null
docker pull "$mariadb" >/dev/null

make_store() {
  local label=$1 price=$2 db="$prefix-db-$1" web="$prefix-web-$1" network="$prefix-net-$1"
  local ready=0 port origin output product grouped address proxy
  docker network create --internal "$network" >/dev/null
  networks+=("$network")
  network_count=$((network_count+1))
  docker create --name "$db" --network "$network" \
    -e MARIADB_DATABASE=wordpress -e MARIADB_USER=qa \
    -e MARIADB_PASSWORD=qa-local-only -e MARIADB_ROOT_PASSWORD=qa-root-local-only \
    "$mariadb" >/dev/null
  created+=("$db")
  created_count=$((created_count+1))
  docker start "$db" >/dev/null
  for ((i=0;i<90;i++)); do
    if docker exec "$db" mariadb-admin ping --silent -h127.0.0.1 -uroot -pqa-root-local-only >/dev/null 2>&1; then
      ready=1; break
    fi
    sleep 2
  done
  (( ready )) || { echo "Database did not become ready" >&2; return 1; }
  docker create --name "$web" --network "$network" \
    -e WORDPRESS_DB_HOST="$db:3306" -e WORDPRESS_DB_NAME=wordpress \
    -e WORDPRESS_DB_USER=qa -e WORDPRESS_DB_PASSWORD=qa-local-only \
    -e "WORDPRESS_CONFIG_EXTRA=define('DISABLE_WP_CRON',true); define('AUTOMATIC_UPDATER_DISABLED',true); define('WP_HTTP_BLOCK_EXTERNAL',true);" \
    "$wordpress" >/dev/null
  created+=("$web")
  created_count=$((created_count+1))
  docker start "$web" >/dev/null
  address=$(docker inspect --format '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' "$web")
  python3 "$root/scripts/ci-loopback-forward.py" "$address" "$tmp/$label.port" &
  proxy=$!
  proxies+=("$proxy")
  proxy_count=$((proxy_count+1))
  ready=0
  for ((i=0;i<30;i++)); do
    if [[ -s "$tmp/$label.port" ]]; then ready=1; break; fi
    kill -0 "$proxy" 2>/dev/null || break
    sleep 1
  done
  (( ready )) || { echo "Loopback forwarder did not start" >&2; return 1; }
  port=$(cat "$tmp/$label.port")
  [[ "$port" =~ ^[0-9]+$ ]] || { echo "Unexpected loopback port" >&2; return 1; }
  origin="http://127.0.0.1:$port"
  ready=0
  for ((i=0;i<90;i++)); do
    if docker exec "$web" test -f /var/www/html/wp-config.php >/dev/null 2>&1 &&
      curl --silent --output /dev/null --max-time 3 --write-out '%{http_code}' "$origin/wp-login.php" | grep -Eq '^(200|302)$'; then
      ready=1; break
    fi
    sleep 2
  done
  (( ready )) || { echo "WordPress did not become ready" >&2; return 1; }
  docker cp "$tmp/wp-cli.phar" "$web:/tmp/wp-cli.phar"
  docker cp "$tmp/woocommerce.zip" "$web:/tmp/woocommerce.zip"
  docker cp "$root/scripts/seed-woocommerce-fixture.php" "$web:/tmp/seed.php"
  docker cp "$root/scripts/qa-woocommerce.htaccess" "$web:/tmp/qa.htaccess"
  docker exec --user www-data "$web" php /tmp/wp-cli.phar --path=/var/www/html core install \
    --url="$origin" --title="QA $label" --admin_user=qaadmin --admin_password=qa-local-admin-only \
    --admin_email=qa@example.invalid --skip-email >/dev/null
  docker exec --user www-data "$web" php /tmp/wp-cli.phar --path=/var/www/html \
    option update permalink_structure '/%postname%/' >/dev/null
  docker exec --user www-data "$web" php /tmp/wp-cli.phar --path=/var/www/html \
    rewrite flush >/dev/null
  docker exec --user www-data "$web" sh -c 'cat /tmp/qa.htaccess > /var/www/html/.htaccess'
  docker exec --user www-data "$web" php /tmp/wp-cli.phar --path=/var/www/html \
    plugin install /tmp/woocommerce.zip --activate >/dev/null
  docker exec --user www-data "$web" php /tmp/wp-cli.phar --path=/var/www/html \
    option update woocommerce_currency EUR >/dev/null
  output=$(docker exec --user www-data -e QA_SEED_PRICE="$price" "$web" \
    php /tmp/wp-cli.phar --path=/var/www/html eval-file /tmp/seed.php)
  product=$(printf '%s\n' "$output" | grep -Eo 'QA_PRODUCT_ID=[0-9]+' | tail -n 1 | cut -d= -f2)
  grouped=$(printf '%s\n' "$output" | grep -Eo 'QA_GROUPED_ID=[0-9]+' | tail -n 1 | cut -d= -f2)
  [[ "$grouped" =~ ^[1-9][0-9]*$ && "$grouped" != "$product" ]] || { echo "Synthetic grouped product was not created" >&2; return 1; }
  [[ "$product" =~ ^[1-9][0-9]*$ ]] || { echo "Synthetic product was not created" >&2; return 1; }
  if [[ "$label" == a ]]; then origin_a=$origin; product_a=$product; grouped_a=$grouped;
  else origin_b=$origin; product_b=$product; grouped_b=$grouped; fi
}
make_store a 12.34
make_store b 56.78
node - "$tmp/installations.json" "$origin_a" "$product_a" "$origin_b" "$product_b" "$grouped_a" "$grouped_b" <<'NODE'
const fs=require('node:fs');
const [file,a,aid,b,bid,ag,bg]=process.argv.slice(2);
fs.writeFileSync(file,JSON.stringify([
 {tenantId:'tenant_a',origin:a,productId:Number(aid),groupedId:Number(ag),priceMinor:1234},
 {tenantId:'tenant_b',origin:b,productId:Number(bid),groupedId:Number(bg),priceMinor:5678}
]),{mode:0o600,flag:'wx'});
NODE
QA_WC_INSTALLATIONS_FILE="$tmp/installations.json" node --test "$root/tests/woocommerce-real-installations.test.mjs"
