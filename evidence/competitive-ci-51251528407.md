2026-12-23T04:56:56.6349563Z Current runner version: '2.338.2'
2026-12-23T04:56:56.6372309Z ##[group]Runner Image Provisioner
2026-12-23T04:56:56.6373266Z Hosted Compute Agent
2026-12-23T04:56:56.6373864Z Version: 20261207.648
2026-12-23T04:56:56.6374423Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T04:56:56.6375065Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T04:56:56.6375619Z Worker ID: {7565ea1d-04d4-4aa9-9eca-9b3e069f91a9}
2026-12-23T04:56:56.6376213Z Region: westus3
2026-12-23T04:56:56.6376718Z Cloud: Azure
2026-12-23T04:56:56.6377166Z ##[endgroup]
2026-12-23T04:56:56.6378378Z ##[group]Operating System
2026-12-23T04:56:56.6378894Z Ubuntu
2026-12-23T04:56:56.6379356Z 26.04.1
2026-12-23T04:56:56.6379825Z LTS
2026-12-23T04:56:56.6380256Z ##[endgroup]
2026-12-23T04:56:56.6381094Z ##[group]Runner Image
2026-12-23T04:56:56.6381614Z Image: ubuntu-26.04
2026-12-23T04:56:56.6382111Z Version: 20261214.36.1
2026-12-23T04:56:56.6383446Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T04:56:56.6384699Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T04:56:56.6385493Z ##[endgroup]
2026-12-23T04:56:56.6386388Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T04:56:56.6388308Z Contents: read
2026-12-23T04:56:56.6388804Z Metadata: read
2026-12-23T04:56:56.6389331Z ##[endgroup]
2026-12-23T04:56:56.6391164Z Secret source: Actions
2026-12-23T04:56:56.6392009Z Cache mode: write
2026-12-23T04:56:56.6392743Z Prepare workflow directory
2026-12-23T04:56:56.6667011Z Prepare all required actions
2026-12-23T04:56:56.6753803Z Getting action download info
2026-12-23T04:56:57.1145630Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T04:56:57.3436616Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T04:56:57.7494126Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T04:56:57.9671847Z Complete job name: dashboard
2026-12-23T04:56:58.0585419Z ##[group]Run actions/checkout@v4
2026-12-23T04:56:58.0586612Z with:
2026-12-23T04:56:58.0587371Z   persist-credentials: false
2026-12-23T04:56:58.0588307Z   repository: babis96/QA-Workstation-
2026-12-23T04:56:58.0596396Z   token: ***
2026-12-23T04:56:58.0597146Z   ssh-strict: true
2026-12-23T04:56:58.0597917Z   ssh-user: git
2026-12-23T04:56:58.0598655Z   clean: true
2026-12-23T04:56:58.0599434Z   sparse-checkout-cone-mode: true
2026-12-23T04:56:58.0600352Z   fetch-depth: 1
2026-12-23T04:56:58.0601109Z   fetch-tags: false
2026-12-23T04:56:58.0601884Z   show-progress: true
2026-12-23T04:56:58.0602738Z   lfs: false
2026-12-23T04:56:58.0603638Z   submodules: false
2026-12-23T04:56:58.0604715Z   set-safe-directory: true
2026-12-23T04:56:58.0605587Z   allow-unsafe-pr-checkout: false
2026-12-23T04:56:58.0606814Z ##[endgroup]
2026-12-23T04:56:58.1450307Z Syncing repository: babis96/QA-Workstation-
2026-12-23T04:56:58.1453229Z ##[group]Getting Git version info
2026-12-23T04:56:58.1455011Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:56:58.1458241Z [command]/usr/bin/git version
2026-12-23T04:56:58.1481002Z git version 2.56.1
2026-12-23T04:56:58.1512467Z ##[endgroup]
2026-12-23T04:56:58.1527208Z Temporarily overriding HOME='/home/runner/work/_temp/67a5d0e9-d47e-493b-bad7-cae3d2f8c118' before making global git config changes
2026-12-23T04:56:58.1530987Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:56:58.1534409Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:56:58.1592447Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:56:58.1596687Z ##[group]Initializing the repository
2026-12-23T04:56:58.1601278Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:56:58.1690163Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T04:56:58.1692827Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T04:56:58.1694689Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T04:56:58.1696664Z hint: call:
2026-12-23T04:56:58.1697831Z hint:
2026-12-23T04:56:58.1699259Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T04:56:58.1700887Z hint:
2026-12-23T04:56:58.1702610Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T04:56:58.1705049Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T04:56:58.1707030Z hint:
2026-12-23T04:56:58.1708262Z hint: 	git branch -m <name>
2026-12-23T04:56:58.1709456Z hint:
2026-12-23T04:56:58.1710715Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T04:56:58.1713127Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T04:56:58.1716912Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T04:56:58.1767839Z ##[endgroup]
2026-12-23T04:56:58.1769726Z ##[group]Disabling automatic garbage collection
2026-12-23T04:56:58.1771921Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T04:56:58.1830009Z ##[endgroup]
2026-12-23T04:56:58.1831403Z ##[group]Setting up auth
2026-12-23T04:56:58.1833247Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:56:58.1862204Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:56:58.2264284Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:56:58.2297234Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:56:58.2537274Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:56:58.2569644Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:56:58.2810352Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T04:56:58.2846645Z ##[endgroup]
2026-12-23T04:56:58.2847944Z ##[group]Fetching the repository
2026-12-23T04:56:58.2854848Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +17cbceb369d5b7bfa9dc2e1e9800d43fa5aec576:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:56:59.0665603Z From https://github.com/babis96/QA-Workstation-
2026-12-23T04:56:59.0667536Z  * [new ref]         17cbceb369d5b7bfa9dc2e1e9800d43fa5aec576 -> origin/design/qa-competitive-advantage
2026-12-23T04:56:59.0671221Z ##[endgroup]
2026-12-23T04:56:59.0672963Z ##[group]Determining the checkout info
2026-12-23T04:56:59.0674390Z ##[endgroup]
2026-12-23T04:56:59.0676842Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T04:56:59.0721654Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T04:56:59.0749096Z ##[group]Checking out the ref
2026-12-23T04:56:59.0786782Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:56:59.1056608Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T04:56:59.1060105Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T04:56:59.1068439Z ##[endgroup]
2026-12-23T04:56:59.1115088Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T04:56:59.1139065Z 17cbceb369d5b7bfa9dc2e1e9800d43fa5aec576
2026-12-23T04:56:59.1148210Z ##[group]Removing auth
2026-12-23T04:56:59.1151186Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:56:59.1179781Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:56:59.1418438Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:56:59.1439492Z http.https://github.com/.extraheader
2026-12-23T04:56:59.1445609Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T04:56:59.1476870Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:56:59.1715971Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:56:59.1744646Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:56:59.1976724Z ##[endgroup]
2026-12-23T04:56:59.2333960Z ##[group]Run actions/setup-node@v4
2026-12-23T04:56:59.2334839Z with:
2026-12-23T04:56:59.2335514Z   node-version: 22
2026-12-23T04:56:59.2336230Z   always-auth: false
2026-12-23T04:56:59.2336976Z   check-latest: false
2026-12-23T04:56:59.2344509Z   token: ***
2026-12-23T04:56:59.2345192Z ##[endgroup]
2026-12-23T04:56:59.3550915Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T04:56:59.3553646Z (node:2198) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:56:59.3556068Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:56:59.3557791Z ##[group]Environment details
2026-12-23T04:56:59.7931840Z node: v22.24.0
2026-12-23T04:56:59.7932550Z npm: 10.9.9
2026-12-23T04:56:59.7932906Z yarn: 1.22.22
2026-12-23T04:56:59.7933686Z ##[endgroup]
2026-12-23T04:56:59.8081961Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T04:56:59.8082726Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T04:56:59.8126648Z shell: /usr/bin/bash -e {0}
2026-12-23T04:56:59.8126917Z ##[endgroup]
2026-12-23T04:56:59.8561433Z TAP version 13
2026-12-23T04:57:00.0611635Z # Subtest: missing approval never reports coverage
2026-12-23T04:57:00.0617783Z ok 1 - missing approval never reports coverage
2026-12-23T04:57:00.0619499Z   ---
2026-12-23T04:57:00.0633314Z   duration_ms: 34.497439
2026-12-23T04:57:00.0633972Z   type: 'test'
2026-12-23T04:57:00.0634541Z   ...
2026-12-23T04:57:00.0635305Z # Subtest: approved scope retains missing requirements
2026-12-23T04:57:00.0636276Z ok 2 - approved scope retains missing requirements
2026-12-23T04:57:00.0636911Z   ---
2026-12-23T04:57:00.0644630Z   duration_ms: 36.109066
2026-12-23T04:57:00.0645096Z   type: 'test'
2026-12-23T04:57:00.0645479Z   ...
2026-12-23T04:57:00.0645923Z # Subtest: wrong run fails closed
2026-12-23T04:57:00.0646328Z ok 3 - wrong run fails closed
2026-12-23T04:57:00.0646735Z   ---
2026-12-23T04:57:00.0647057Z   duration_ms: 32.931033
2026-12-23T04:57:00.0647412Z   type: 'test'
2026-12-23T04:57:00.0647732Z   ...
2026-12-23T04:57:00.0648143Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:57:00.0648639Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:57:00.0649042Z   ---
2026-12-23T04:57:00.0649375Z   duration_ms: 36.161645
2026-12-23T04:57:00.0649742Z   type: 'test'
2026-12-23T04:57:00.0650061Z   ...
2026-12-23T04:57:00.0650483Z # Subtest: out of scope fails closed
2026-12-23T04:57:00.0650923Z ok 5 - out of scope fails closed
2026-12-23T04:57:00.0651280Z   ---
2026-12-23T04:57:00.0651604Z   duration_ms: 32.93886
2026-12-23T04:57:00.0651958Z   type: 'test'
2026-12-23T04:57:00.0652480Z   ...
2026-12-23T04:57:00.0732872Z 1..5
2026-12-23T04:57:00.0733366Z # tests 5
2026-12-23T04:57:00.0734206Z # suites 0
2026-12-23T04:57:00.0734536Z # pass 5
2026-12-23T04:57:00.0734842Z # fail 0
2026-12-23T04:57:00.0735155Z # cancelled 0
2026-12-23T04:57:00.0735490Z # skipped 0
2026-12-23T04:57:00.0735801Z # todo 0
2026-12-23T04:57:00.0736160Z # duration_ms 227.33779
2026-12-23T04:57:00.0816524Z ##[group]Run npm ci --ignore-scripts
2026-12-23T04:57:00.0816863Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T04:57:00.0852560Z shell: /usr/bin/bash -e {0}
2026-12-23T04:57:00.0852830Z ##[endgroup]
2026-12-23T04:57:00.9112746Z 
2026-12-23T04:57:00.9113494Z added 5 packages, and audited 6 packages in 776ms
2026-12-23T04:57:00.9118312Z 
2026-12-23T04:57:00.9118819Z found 0 vulnerabilities
2026-12-23T04:57:00.9499714Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T04:57:00.9500202Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T04:57:00.9537339Z shell: /usr/bin/bash -e {0}
2026-12-23T04:57:00.9537620Z ##[endgroup]
2026-12-23T04:57:01.5864557Z Installing dependencies...
2026-12-23T04:57:01.5945792Z Switching to root user to install dependencies...
2026-12-23T04:57:01.7233875Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:57:01.7568774Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T04:57:01.7770039Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T04:57:01.7823448Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T04:57:01.7885018Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T04:57:01.7893508Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T04:57:01.8110694Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T04:57:01.8214745Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T04:57:01.8584339Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T04:57:01.8594119Z Get:23 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T04:57:01.8821765Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T04:57:01.8862047Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T04:57:01.9226771Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T04:57:01.9314272Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T04:57:01.9424198Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T04:57:01.9489591Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T04:57:01.9639191Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T04:57:01.9703364Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T04:57:02.0235989Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T04:57:02.0344797Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T04:57:02.0463633Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T04:57:02.0540648Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T04:57:02.0619951Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T04:57:05.6687556Z Fetched 6229 kB in 0s (12.7 MB/s)
2026-12-23T04:57:06.3607296Z Reading package lists...
2026-12-23T04:57:06.3840017Z Reading package lists...
2026-12-23T04:57:06.5753428Z Building dependency tree...
2026-12-23T04:57:06.5760621Z Reading state information...
2026-12-23T04:57:06.6213684Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T04:57:06.6214231Z libasound2t64 set to manually installed.
2026-12-23T04:57:06.6214721Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:57:06.6215215Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T04:57:06.6215688Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:57:06.6216108Z libatk1.0-0t64 set to manually installed.
2026-12-23T04:57:06.6216637Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:57:06.6217711Z libatspi2.0-0t64 set to manually installed.
2026-12-23T04:57:06.6218026Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T04:57:06.6218327Z libcairo2 set to manually installed.
2026-12-23T04:57:06.6218669Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T04:57:06.6219018Z libcups2t64 set to manually installed.
2026-12-23T04:57:06.6219337Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T04:57:06.6219645Z libdbus-1-3 set to manually installed.
2026-12-23T04:57:06.6219979Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T04:57:06.6220296Z libdrm2 set to manually installed.
2026-12-23T04:57:06.6220629Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T04:57:06.6220933Z libgbm1 set to manually installed.
2026-12-23T04:57:06.6221252Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T04:57:06.6221578Z libglib2.0-0t64 set to manually installed.
2026-12-23T04:57:06.6221923Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T04:57:06.6222229Z libnspr4 set to manually installed.
2026-12-23T04:57:06.6222774Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T04:57:06.6223079Z libnss3 set to manually installed.
2026-12-23T04:57:06.6223400Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T04:57:06.6223703Z libx11-6 set to manually installed.
2026-12-23T04:57:06.6224002Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T04:57:06.6224299Z libxcb1 set to manually installed.
2026-12-23T04:57:06.6224618Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T04:57:06.6224941Z libxcomposite1 set to manually installed.
2026-12-23T04:57:06.6225252Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T04:57:06.6225545Z libxdamage1 set to manually installed.
2026-12-23T04:57:06.6225850Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T04:57:06.6226156Z libxext6 set to manually installed.
2026-12-23T04:57:06.6226459Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T04:57:06.6227067Z libxfixes3 set to manually installed.
2026-12-23T04:57:06.6227381Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T04:57:06.6227706Z libxkbcommon0 set to manually installed.
2026-12-23T04:57:06.6228021Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T04:57:06.6228328Z libxrandr2 set to manually installed.
2026-12-23T04:57:06.6228633Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T04:57:06.6229015Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T04:57:06.6229411Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T04:57:06.6229733Z libfontconfig1 set to manually installed.
2026-12-23T04:57:06.6230080Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T04:57:06.6230408Z libfreetype6 set to manually installed.
2026-12-23T04:57:06.6230749Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T04:57:06.6231085Z fonts-liberation set to manually installed.
2026-12-23T04:57:06.6916739Z Solving dependencies...
2026-12-23T04:57:06.7840542Z The following additional packages will be installed:
2026-12-23T04:57:06.7846109Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T04:57:06.7852661Z Recommended packages:
2026-12-23T04:57:06.7853041Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T04:57:06.8340737Z The following NEW packages will be installed:
2026-12-23T04:57:06.8341382Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T04:57:06.8350502Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T04:57:06.8350970Z   xfonts-utils
2026-12-23T04:57:06.8357502Z The following packages will be upgraded:
2026-12-23T04:57:06.8362744Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T04:57:06.8561080Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:57:06.8561482Z Need to get 22.2 MB of archives.
2026-12-23T04:57:06.8561830Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T04:57:06.8562215Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:57:06.8785961Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T04:57:06.8976091Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T04:57:06.9480438Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T04:57:06.9503477Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T04:57:07.0048058Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T04:57:07.1564657Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T04:57:07.1579561Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T04:57:07.1601690Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T04:57:07.1656602Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T04:57:07.1768396Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T04:57:07.1794680Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T04:57:07.1883338Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T04:57:07.4643746Z Fetched 22.2 MB in 0s (63.5 MB/s)
2026-12-23T04:57:07.4861263Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T04:57:07.5204614Z (Reading database ... 
2026-12-23T04:57:07.5205104Z (Reading database ... 5%
2026-12-23T04:57:07.5205601Z (Reading database ... 10%
2026-12-23T04:57:07.5206122Z (Reading database ... 15%
2026-12-23T04:57:07.5206776Z (Reading database ... 20%
2026-12-23T04:57:07.5207325Z (Reading database ... 25%
2026-12-23T04:57:07.5207680Z (Reading database ... 30%
2026-12-23T04:57:07.5208017Z (Reading database ... 35%
2026-12-23T04:57:07.5208353Z (Reading database ... 40%
2026-12-23T04:57:07.5208771Z (Reading database ... 45%
2026-12-23T04:57:07.5209266Z (Reading database ... 50%
2026-12-23T04:57:07.5699380Z (Reading database ... 55%
2026-12-23T04:57:07.6266867Z (Reading database ... 60%
2026-12-23T04:57:07.6453136Z (Reading database ... 65%
2026-12-23T04:57:07.6636455Z (Reading database ... 70%
2026-12-23T04:57:07.6808031Z (Reading database ... 75%
2026-12-23T04:57:07.7127943Z (Reading database ... 80%
2026-12-23T04:57:07.8226657Z (Reading database ... 85%
2026-12-23T04:57:07.9212226Z (Reading database ... 90%
2026-12-23T04:57:08.0304171Z (Reading database ... 95%
2026-12-23T04:57:08.0304916Z (Reading database ... 100%
2026-12-23T04:57:08.0305440Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T04:57:08.0349887Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T04:57:08.0522705Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:57:08.1587715Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T04:57:08.1715587Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T04:57:08.1722491Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:57:08.2759283Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T04:57:08.2889169Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T04:57:08.2895597Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:57:08.3101455Z Selecting previously unselected package fonts-unifont.
2026-12-23T04:57:08.3229065Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T04:57:08.3252970Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:57:08.5377694Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T04:57:08.5501576Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T04:57:08.5626627Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:57:08.7719744Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:57:08.7749447Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:57:08.8154313Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:57:08.8175358Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:57:08.8589956Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:57:08.8611487Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:57:08.8906104Z Selecting previously unselected package xfonts-encodings.
2026-12-23T04:57:08.9043937Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T04:57:08.9052138Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:57:08.9530374Z Selecting previously unselected package xfonts-utils.
2026-12-23T04:57:08.9691761Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T04:57:08.9699024Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:57:09.0049927Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T04:57:09.0211784Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T04:57:09.0218022Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:57:09.0541851Z Selecting previously unselected package xfonts-scalable.
2026-12-23T04:57:09.0666852Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T04:57:09.0764739Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:57:09.1258907Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:57:09.1458939Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:57:09.1600286Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:57:09.1617098Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:57:09.1635771Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:57:09.1652280Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:57:09.1708460Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T04:57:09.1722032Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:57:09.1737401Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:57:09.1754137Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:57:09.1770078Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:57:09.1910249Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:57:09.2504221Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:57:09.2897675Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:57:09.5077456Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:57:09.5150911Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:57:09.5165835Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:57:10.1578554Z 
2026-12-23T04:57:10.1579527Z Running kernel seems to be up-to-date.
2026-12-23T04:57:10.1579895Z 
2026-12-23T04:57:10.1580461Z Restarting services...
2026-12-23T04:57:10.1676992Z 
2026-12-23T04:57:10.1677492Z Service restarts being deferred:
2026-12-23T04:57:10.1700741Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:57:10.1701091Z 
2026-12-23T04:57:10.1701318Z No containers need to be restarted.
2026-12-23T04:57:10.1701540Z 
2026-12-23T04:57:10.1701794Z No user sessions are running outdated binaries.
2026-12-23T04:57:10.1702081Z 
2026-12-23T04:57:10.1702515Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:57:11.2447313Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T04:57:11.6145621Z |                                                                                |   0% of 207.9 MiB
2026-12-23T04:57:11.7779386Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T04:57:11.9271090Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T04:57:12.0330845Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T04:57:12.1534890Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T04:57:12.2871350Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T04:57:12.4511214Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T04:57:12.6122075Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T04:57:12.7263970Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T04:57:12.8455071Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T04:57:12.9566263Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T04:57:14.9968082Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T04:57:14.9971411Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T04:57:15.3572562Z |                                                                                |   0% of 2.2 MiB
2026-12-23T04:57:15.3703654Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T04:57:15.3723927Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T04:57:15.3737457Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T04:57:15.3751984Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T04:57:15.3764533Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T04:57:15.3779042Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T04:57:15.3794282Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T04:57:15.3805379Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T04:57:15.3817794Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T04:57:15.3828547Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T04:57:15.4275600Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T04:57:15.4278623Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T04:57:15.7757108Z |                                                                                |   0% of 131.6 MiB
2026-12-23T04:57:15.9028064Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T04:57:15.9524902Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T04:57:16.0028157Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T04:57:16.0483330Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T04:57:16.0914662Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T04:57:16.1358229Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T04:57:16.1911818Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T04:57:16.2364308Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T04:57:16.3084991Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T04:57:16.3703058Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T04:57:17.8773543Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T04:57:17.9077173Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T04:57:17.9077535Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T04:57:17.9111390Z shell: /usr/bin/bash -e {0}
2026-12-23T04:57:17.9111622Z ##[endgroup]
2026-12-23T04:57:17.9376698Z Reading package lists...
2026-12-23T04:57:18.1441166Z Building dependency tree...
2026-12-23T04:57:18.1447329Z Reading state information...
2026-12-23T04:57:18.2537165Z Solving dependencies...
2026-12-23T04:57:18.3401407Z The following additional packages will be installed:
2026-12-23T04:57:18.3408010Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T04:57:18.3414645Z Suggested packages:
2026-12-23T04:57:18.3415181Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T04:57:18.3415740Z   fonts-arphic-uming fonts-nanum
2026-12-23T04:57:18.3611209Z The following NEW packages will be installed:
2026-12-23T04:57:18.3617957Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T04:57:18.3821708Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:57:18.3822252Z Need to get 3607 kB of archives.
2026-12-23T04:57:18.3822914Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T04:57:18.3823529Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:57:18.4096270Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T04:57:18.4285629Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T04:57:18.4331975Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T04:57:18.4501089Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T04:57:18.7018375Z Fetched 3607 kB in 0s (44.2 MB/s)
2026-12-23T04:57:18.9066132Z Selecting previously unselected package poppler-data.
2026-12-23T04:57:18.9118416Z (Reading database ... 
2026-12-23T04:57:18.9118975Z (Reading database ... 5%
2026-12-23T04:57:18.9119693Z (Reading database ... 10%
2026-12-23T04:57:18.9120146Z (Reading database ... 15%
2026-12-23T04:57:18.9120590Z (Reading database ... 20%
2026-12-23T04:57:18.9120997Z (Reading database ... 25%
2026-12-23T04:57:18.9121392Z (Reading database ... 30%
2026-12-23T04:57:18.9121814Z (Reading database ... 35%
2026-12-23T04:57:18.9122268Z (Reading database ... 40%
2026-12-23T04:57:18.9122868Z (Reading database ... 45%
2026-12-23T04:57:18.9123298Z (Reading database ... 50%
2026-12-23T04:57:18.9148280Z (Reading database ... 55%
2026-12-23T04:57:18.9271913Z (Reading database ... 60%
2026-12-23T04:57:18.9297186Z (Reading database ... 65%
2026-12-23T04:57:18.9317822Z (Reading database ... 70%
2026-12-23T04:57:18.9340597Z (Reading database ... 75%
2026-12-23T04:57:18.9405984Z (Reading database ... 80%
2026-12-23T04:57:18.9568915Z (Reading database ... 85%
2026-12-23T04:57:18.9788458Z (Reading database ... 90%
2026-12-23T04:57:18.9893478Z (Reading database ... 95%
2026-12-23T04:57:18.9893863Z (Reading database ... 100%
2026-12-23T04:57:18.9894372Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T04:57:18.9939363Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T04:57:18.9956290Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T04:57:19.1240444Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T04:57:19.1372125Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T04:57:19.1384544Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:57:19.1615305Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T04:57:19.1744043Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:57:19.1838831Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:57:19.2343875Z Selecting previously unselected package poppler-utils.
2026-12-23T04:57:19.2470485Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:57:19.2476371Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:57:19.3012286Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:57:19.3030455Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T04:57:19.3088554Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:57:19.3104050Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:57:19.3125836Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:57:19.3239104Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:57:19.3254150Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:57:19.3265115Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:57:19.8931614Z 
2026-12-23T04:57:19.8932245Z Running kernel seems to be up-to-date.
2026-12-23T04:57:19.8932724Z 
2026-12-23T04:57:19.8932862Z Restarting services...
2026-12-23T04:57:19.9011607Z 
2026-12-23T04:57:19.9012223Z Service restarts being deferred:
2026-12-23T04:57:19.9012828Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:57:19.9013100Z 
2026-12-23T04:57:19.9013484Z No containers need to be restarted.
2026-12-23T04:57:19.9013715Z 
2026-12-23T04:57:19.9013914Z No user sessions are running outdated binaries.
2026-12-23T04:57:19.9014169Z 
2026-12-23T04:57:19.9014515Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:57:21.1296761Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T04:57:21.1297292Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T04:57:21.1331280Z shell: /usr/bin/bash -e {0}
2026-12-23T04:57:21.1331525Z env:
2026-12-23T04:57:21.1331756Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T04:57:21.1332037Z ##[endgroup]
2026-12-23T04:57:21.1732452Z TAP version 13
2026-12-23T04:57:21.8157492Z # Subtest: Chromium renders approved coverage
2026-12-23T04:57:21.8161389Z ok 1 - Chromium renders approved coverage
2026-12-23T04:57:21.8161875Z   ---
2026-12-23T04:57:21.8162159Z   duration_ms: 274.317632
2026-12-23T04:57:21.8163035Z   type: 'test'
2026-12-23T04:57:21.8163283Z   ...
2026-12-23T04:57:22.1022689Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:57:22.1030339Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:57:22.1030646Z   ---
2026-12-23T04:57:22.1030925Z   duration_ms: 219.042929
2026-12-23T04:57:22.1031141Z   type: 'test'
2026-12-23T04:57:22.1031311Z   ...
2026-12-23T04:57:22.1031557Z # Subtest: financial report rejects foreign site
2026-12-23T04:57:22.1031888Z ok 3 - financial report rejects foreign site
2026-12-23T04:57:22.1032119Z   ---
2026-12-23T04:57:22.1032295Z   duration_ms: 35.502107
2026-12-23T04:57:22.1032740Z   type: 'test'
2026-12-23T04:57:22.1032906Z   ...
2026-12-23T04:57:24.3302168Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T04:57:24.3303034Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T04:57:24.3303435Z   ---
2026-12-23T04:57:24.3303684Z   duration_ms: 823.481111
2026-12-23T04:57:24.3303972Z   type: 'test'
2026-12-23T04:57:24.3304155Z   ...
2026-12-23T04:57:24.3308626Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:57:24.3309476Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:57:24.3309881Z   ---
2026-12-23T04:57:24.3310069Z   duration_ms: 1436.905138
2026-12-23T04:57:24.3310274Z   type: 'test'
2026-12-23T04:57:24.3311042Z   ...
2026-12-23T04:57:25.8540547Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:57:25.8541329Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:57:25.8541813Z   ---
2026-12-23T04:57:25.8549040Z   duration_ms: 1494.093811
2026-12-23T04:57:25.8549359Z   type: 'test'
2026-12-23T04:57:25.8549577Z   ...
2026-12-23T04:57:25.8553048Z # Subtest: evidence report rejects foreign scope
2026-12-23T04:57:25.8553584Z ok 7 - evidence report rejects foreign scope
2026-12-23T04:57:25.8554502Z   ---
2026-12-23T04:57:25.8554761Z   duration_ms: 31.863282
2026-12-23T04:57:25.8555041Z   type: 'test'
2026-12-23T04:57:25.8555283Z   ...
2026-12-23T04:57:28.1739194Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T04:57:28.1749706Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T04:57:28.1750349Z   ---
2026-12-23T04:57:28.1750624Z   duration_ms: 1236.517676
2026-12-23T04:57:28.1750915Z   type: 'test'
2026-12-23T04:57:28.1751175Z   ...
2026-12-23T04:57:28.1751528Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T04:57:28.1752027Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T04:57:28.1752535Z   ---
2026-12-23T04:57:28.1752711Z   duration_ms: 1115.519234
2026-12-23T04:57:28.1752914Z   type: 'test'
2026-12-23T04:57:28.1753078Z   ...
2026-12-23T04:57:28.1973524Z 1..9
2026-12-23T04:57:28.1973831Z # tests 9
2026-12-23T04:57:28.1974088Z # suites 0
2026-12-23T04:57:28.1974314Z # pass 9
2026-12-23T04:57:28.1974502Z # fail 0
2026-12-23T04:57:28.1974734Z # cancelled 0
2026-12-23T04:57:28.1974985Z # skipped 0
2026-12-23T04:57:28.1975192Z # todo 0
2026-12-23T04:57:28.1975440Z # duration_ms 7033.483752
2026-12-23T04:57:28.2084335Z ##[group]Run actions/upload-artifact@v4
2026-12-23T04:57:28.2084576Z with:
2026-12-23T04:57:28.2084773Z   name: synthetic-financial-visual-proof
2026-12-23T04:57:28.2085023Z   path: /tmp/competitive-financial*
2026-12-23T04:57:28.2085270Z   retention-days: 1
2026-12-23T04:57:28.2085456Z   if-no-files-found: error
2026-12-23T04:57:28.2085655Z   compression-level: 6
2026-12-23T04:57:28.2085837Z   overwrite: false
2026-12-23T04:57:28.2086026Z   include-hidden-files: false
2026-12-23T04:57:28.2086238Z ##[endgroup]
2026-12-23T04:57:28.3545884Z (node:3829) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:57:28.3546944Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:57:28.3663848Z With the provided path, there will be 5 files uploaded
2026-12-23T04:57:28.3664856Z Artifact name is valid!
2026-12-23T04:57:28.3665338Z Root directory input is valid!
2026-12-23T04:57:28.7071261Z Beginning upload of artifact content to blob storage
2026-12-23T04:57:28.7380125Z (node:3829) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T04:57:29.1775757Z Uploaded bytes 412405
2026-12-23T04:57:29.2424031Z Finished uploading artifact content to blob storage!
2026-12-23T04:57:29.2424915Z SHA256 digest of uploaded artifact zip is d05617273733a0d633920423720be5d2d2462a9d1e7ab0f4134b8b7e4e2829d2
2026-12-23T04:57:29.2426119Z Finalizing artifact upload
2026-12-23T04:57:29.5929578Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17628192212
2026-12-23T04:57:29.5930365Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 412405 bytes. Artifact ID is 17628192212
2026-12-23T04:57:29.5935611Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51251528407/artifacts/17628192212
2026-12-23T04:57:29.6069676Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T04:57:29.6070139Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T04:57:29.6104276Z shell: /usr/bin/bash -e {0}
2026-12-23T04:57:29.6104508Z ##[endgroup]
2026-12-23T04:57:29.6504851Z TAP version 13
2026-12-23T04:57:29.9770283Z # (node:3848) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:57:29.9771292Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:57:31.8415596Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:57:31.8420673Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:57:31.8421473Z   ---
2026-12-23T04:57:31.8421904Z   duration_ms: 1862.320083
2026-12-23T04:57:31.8422220Z   type: 'test'
2026-12-23T04:57:31.8422597Z   ...
2026-12-23T04:57:33.7653503Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:57:33.7654222Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T04:57:33.7654747Z   ---
2026-12-23T04:57:33.7655022Z   duration_ms: 1921.332684
2026-12-23T04:57:33.7655325Z   type: 'test'
2026-12-23T04:57:33.7655580Z   ...
2026-12-23T04:57:33.8982714Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T04:57:33.8984039Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T04:57:33.8984764Z   ---
2026-12-23T04:57:33.8985209Z   duration_ms: 139.107495
2026-12-23T04:57:33.8985517Z   type: 'test'
2026-12-23T04:57:33.8985779Z   ...
2026-12-23T04:57:34.0165868Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T04:57:34.0166700Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T04:57:34.0167306Z   ---
2026-12-23T04:57:34.0167774Z   duration_ms: 118.026047
2026-12-23T04:57:34.0168242Z   type: 'test'
2026-12-23T04:57:34.0168789Z   ...
2026-12-23T04:57:34.2365351Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T04:57:34.2366237Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T04:57:34.2366576Z   ---
2026-12-23T04:57:34.2366944Z   duration_ms: 220.22099
2026-12-23T04:57:34.2367302Z   type: 'test'
2026-12-23T04:57:34.2367563Z   ...
2026-12-23T04:57:34.3594864Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T04:57:34.3599856Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T04:57:34.3600557Z   ---
2026-12-23T04:57:34.3600893Z   duration_ms: 122.610928
2026-12-23T04:57:34.3601270Z   type: 'test'
2026-12-23T04:57:34.3610636Z   ...
2026-12-23T04:57:34.4918098Z # Subtest: Chromium adapter generic unknown
2026-12-23T04:57:34.4918951Z ok 7 - Chromium adapter generic unknown
2026-12-23T04:57:34.4919514Z   ---
2026-12-23T04:57:34.4919926Z   duration_ms: 131.796201
2026-12-23T04:57:34.4920266Z   type: 'test'
2026-12-23T04:57:34.4920557Z   ...
2026-12-23T04:57:34.6074730Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T04:57:34.6075466Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T04:57:34.6083045Z   ---
2026-12-23T04:57:34.6083325Z   duration_ms: 115.750981
2026-12-23T04:57:34.6083638Z   type: 'test'
2026-12-23T04:57:34.6083906Z   ...
2026-12-23T04:57:34.7680511Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T04:57:34.7681213Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T04:57:34.7681604Z   ---
2026-12-23T04:57:34.7681936Z   duration_ms: 159.147146
2026-12-23T04:57:34.7682293Z   type: 'test'
2026-12-23T04:57:34.7682712Z   ...
2026-12-23T04:57:34.9297944Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T04:57:34.9298926Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T04:57:34.9299442Z   ---
2026-12-23T04:57:34.9299656Z   duration_ms: 163.141797
2026-12-23T04:57:34.9299880Z   type: 'test'
2026-12-23T04:57:34.9300063Z   ...
2026-12-23T04:57:35.0779989Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T04:57:35.0781223Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T04:57:35.0782127Z   ---
2026-12-23T04:57:35.0782865Z   duration_ms: 148.298056
2026-12-23T04:57:35.0783711Z   type: 'test'
2026-12-23T04:57:35.0784041Z   ...
2026-12-23T04:57:35.2245630Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T04:57:35.2246515Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T04:57:35.2247014Z   ---
2026-12-23T04:57:35.2247291Z   duration_ms: 146.548914
2026-12-23T04:57:35.2247503Z   type: 'test'
2026-12-23T04:57:35.2247688Z   ...
2026-12-23T04:57:35.3865258Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T04:57:35.3866491Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T04:57:35.3867195Z   ---
2026-12-23T04:57:35.3867664Z   duration_ms: 156.522184
2026-12-23T04:57:35.3868168Z   type: 'test'
2026-12-23T04:57:35.3868589Z   ...
2026-12-23T04:57:35.3869353Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T04:57:35.3870270Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T04:57:35.3870779Z   ---
2026-12-23T04:57:35.3871030Z   duration_ms: 0.605372
2026-12-23T04:57:35.3871316Z   type: 'test'
2026-12-23T04:57:35.3871574Z   ...
2026-12-23T04:57:35.3872020Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T04:57:35.3872764Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T04:57:35.3873171Z   ---
2026-12-23T04:57:35.3873423Z   duration_ms: 0.139238
2026-12-23T04:57:35.3873709Z   type: 'test'
2026-12-23T04:57:35.3873960Z   ...
2026-12-23T04:57:35.3874407Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T04:57:35.3874984Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T04:57:35.3875377Z   ---
2026-12-23T04:57:35.3875634Z   duration_ms: 0.14108
2026-12-23T04:57:35.3875916Z   type: 'test'
2026-12-23T04:57:35.3876172Z   ...
2026-12-23T04:57:35.3876701Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T04:57:35.3877447Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T04:57:35.3877916Z   ---
2026-12-23T04:57:35.3878171Z   duration_ms: 0.445374
2026-12-23T04:57:35.3878458Z   type: 'test'
2026-12-23T04:57:35.3878705Z   ...
2026-12-23T04:57:35.3879112Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T04:57:35.3879679Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T04:57:35.3880102Z   ---
2026-12-23T04:57:35.3880273Z   duration_ms: 0.10074
2026-12-23T04:57:35.3880466Z   type: 'test'
2026-12-23T04:57:35.3880642Z   ...
2026-12-23T04:57:35.3880928Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T04:57:35.3881316Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T04:57:35.3881587Z   ---
2026-12-23T04:57:35.3881765Z   duration_ms: 0.123964
2026-12-23T04:57:35.3881970Z   type: 'test'
2026-12-23T04:57:35.3882142Z   ...
2026-12-23T04:57:37.9123413Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:57:37.9124569Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:57:37.9125001Z   ---
2026-12-23T04:57:37.9125208Z   duration_ms: 2526.525089
2026-12-23T04:57:37.9125461Z   type: 'test'
2026-12-23T04:57:37.9125652Z   ...
2026-12-23T04:57:40.2927738Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:57:40.2928849Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:57:40.2929607Z   ---
2026-12-23T04:57:40.2930020Z   duration_ms: 2380.152333
2026-12-23T04:57:40.2930460Z   type: 'test'
2026-12-23T04:57:40.2930851Z   ...
2026-12-23T04:57:40.2931452Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T04:57:40.2932792Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T04:57:40.2933397Z   ---
2026-12-23T04:57:40.2933762Z   duration_ms: 0.496019
2026-12-23T04:57:40.2934350Z   type: 'test'
2026-12-23T04:57:40.2934736Z   ...
2026-12-23T04:57:42.6841656Z # Subtest: functional guarded platform fixture generic
2026-12-23T04:57:42.6842296Z ok 23 - functional guarded platform fixture generic
2026-12-23T04:57:42.6843383Z   ---
2026-12-23T04:57:42.6843784Z   duration_ms: 2391.453697
2026-12-23T04:57:42.6844107Z   type: 'test'
2026-12-23T04:57:42.6844354Z   ...
2026-12-23T04:57:45.3244731Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T04:57:45.3245169Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T04:57:45.3245447Z   ---
2026-12-23T04:57:45.3245639Z   duration_ms: 2639.136993
2026-12-23T04:57:45.3245855Z   type: 'test'
2026-12-23T04:57:45.3246047Z   ...
2026-12-23T04:57:47.8000525Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T04:57:47.8001512Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T04:57:47.8002108Z   ---
2026-12-23T04:57:47.8002846Z   duration_ms: 2476.126066
2026-12-23T04:57:47.8003296Z   type: 'test'
2026-12-23T04:57:47.8003706Z   ...
2026-12-23T04:57:50.4207401Z # Subtest: functional guarded platform fixture Magento
2026-12-23T04:57:50.4208151Z ok 26 - functional guarded platform fixture Magento
2026-12-23T04:57:50.4209354Z   ---
2026-12-23T04:57:50.4209635Z   duration_ms: 2620.67101
2026-12-23T04:57:50.4209951Z   type: 'test'
2026-12-23T04:57:50.4210202Z   ...
2026-12-23T04:57:52.8846968Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T04:57:52.8847962Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T04:57:52.8848385Z   ---
2026-12-23T04:57:52.8848651Z   duration_ms: 2459.542435
2026-12-23T04:57:52.8848953Z   type: 'test'
2026-12-23T04:57:52.8849222Z   ...
2026-12-23T04:57:52.8851237Z # Subtest: financial threshold boundaries after discount
2026-12-23T04:57:52.8852044Z ok 28 - financial threshold boundaries after discount
2026-12-23T04:57:52.8852574Z   ---
2026-12-23T04:57:52.8852829Z   duration_ms: 0.539742
2026-12-23T04:57:52.8853123Z   type: 'test'
2026-12-23T04:57:52.8853392Z   ...
2026-12-23T04:57:52.8856412Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:57:52.8857116Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:57:52.8857521Z   ---
2026-12-23T04:57:52.8857852Z   duration_ms: 0.24936
2026-12-23T04:57:52.8858104Z   type: 'test'
2026-12-23T04:57:52.8862979Z   ...
2026-12-23T04:57:52.8863453Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T04:57:52.8864050Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T04:57:52.8864331Z   ---
2026-12-23T04:57:52.8864510Z   duration_ms: 0.22285
2026-12-23T04:57:52.8864706Z   type: 'test'
2026-12-23T04:57:52.8864886Z   ...
2026-12-23T04:57:52.8865188Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T04:57:52.8865593Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T04:57:52.8865880Z   ---
2026-12-23T04:57:52.8866063Z   duration_ms: 0.122251
2026-12-23T04:57:52.8866267Z   type: 'test'
2026-12-23T04:57:52.8866443Z   ...
2026-12-23T04:57:53.0636245Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:57:53.0637153Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:57:53.0637593Z   ---
2026-12-23T04:57:53.0637826Z   duration_ms: 180.887013
2026-12-23T04:57:53.0638099Z   type: 'test'
2026-12-23T04:57:53.0638321Z   ...
2026-12-23T04:57:54.2571380Z # Subtest: guarded selector recovery approved
2026-12-23T04:57:54.2573710Z ok 33 - guarded selector recovery approved
2026-12-23T04:57:54.2574144Z   ---
2026-12-23T04:57:54.2574734Z   duration_ms: 1194.970516
2026-12-23T04:57:54.2574983Z   type: 'test'
2026-12-23T04:57:54.2575162Z   ...
2026-12-23T04:57:55.5056526Z # Subtest: guarded selector recovery missing
2026-12-23T04:57:55.5057273Z ok 34 - guarded selector recovery missing
2026-12-23T04:57:55.5057836Z   ---
2026-12-23T04:57:55.5058228Z   duration_ms: 1248.195302
2026-12-23T04:57:55.5058884Z   type: 'test'
2026-12-23T04:57:55.5059259Z   ...
2026-12-23T04:57:56.9010369Z # Subtest: guarded selector recovery wrong-path
2026-12-23T04:57:56.9011190Z ok 35 - guarded selector recovery wrong-path
2026-12-23T04:57:56.9011929Z   ---
2026-12-23T04:57:56.9012167Z   duration_ms: 1395.520618
2026-12-23T04:57:56.9012556Z   type: 'test'
2026-12-23T04:57:56.9012745Z   ...
2026-12-23T04:57:59.6222682Z # Subtest: guarded selector recovery ambiguous
2026-12-23T04:57:59.6223523Z ok 36 - guarded selector recovery ambiguous
2026-12-23T04:57:59.6223861Z   ---
2026-12-23T04:57:59.6224210Z   duration_ms: 2720.972105
2026-12-23T04:57:59.6224593Z   type: 'test'
2026-12-23T04:57:59.6224888Z   ...
2026-12-23T04:58:01.4694460Z # Subtest: guarded selector recovery wrong-target
2026-12-23T04:58:01.4695377Z ok 37 - guarded selector recovery wrong-target
2026-12-23T04:58:01.4695986Z   ---
2026-12-23T04:58:01.4696350Z   duration_ms: 1846.372519
2026-12-23T04:58:01.4696808Z   type: 'test'
2026-12-23T04:58:01.4697301Z   ...
2026-12-23T04:58:02.8859865Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T04:58:02.8860580Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T04:58:02.8861002Z   ---
2026-12-23T04:58:02.8861281Z   duration_ms: 1420.127717
2026-12-23T04:58:02.8861588Z   type: 'test'
2026-12-23T04:58:02.8861851Z   ...
2026-12-23T04:58:02.9016648Z 1..38
2026-12-23T04:58:02.9016944Z # tests 38
2026-12-23T04:58:02.9023561Z # suites 0
2026-12-23T04:58:02.9023810Z # pass 38
2026-12-23T04:58:02.9024057Z # fail 0
2026-12-23T04:58:02.9024294Z # cancelled 0
2026-12-23T04:58:02.9024527Z # skipped 0
2026-12-23T04:58:02.9024707Z # todo 0
2026-12-23T04:58:02.9024904Z # duration_ms 33260.461999
2026-12-23T04:58:02.9099445Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T04:58:02.9099809Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T04:58:02.9133550Z shell: /usr/bin/bash -e {0}
2026-12-23T04:58:02.9133773Z ##[endgroup]
2026-12-23T04:58:02.9523579Z TAP version 13
2026-12-23T04:58:03.3151215Z # (node:6486) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:58:03.3152083Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:58:03.3256980Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T04:58:03.3264045Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T04:58:03.3264859Z   ---
2026-12-23T04:58:03.3265419Z   duration_ms: 14.350454
2026-12-23T04:58:03.3265775Z   type: 'test'
2026-12-23T04:58:03.3266048Z   ...
2026-12-23T04:58:03.3266682Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:58:03.3267435Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:58:03.3267923Z   ---
2026-12-23T04:58:03.3268159Z   duration_ms: 0.987243
2026-12-23T04:58:03.3268451Z   type: 'test'
2026-12-23T04:58:03.3268703Z   ...
2026-12-23T04:58:03.3272003Z # Subtest: timeout before commit permits safe retry
2026-12-23T04:58:03.3273832Z ok 3 - timeout before commit permits safe retry
2026-12-23T04:58:03.3274253Z   ---
2026-12-23T04:58:03.3274537Z   duration_ms: 0.859283
2026-12-23T04:58:03.3274929Z   type: 'test'
2026-12-23T04:58:03.3275201Z   ...
2026-12-23T04:58:03.3276091Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T04:58:03.3276927Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T04:58:03.3277382Z   ---
2026-12-23T04:58:03.3277729Z   duration_ms: 0.122882
2026-12-23T04:58:03.3278092Z   type: 'test'
2026-12-23T04:58:03.3278423Z   ...
2026-12-23T04:58:03.3278851Z # Subtest: decline and cancellation never create orders
2026-12-23T04:58:03.3279422Z ok 5 - decline and cancellation never create orders
2026-12-23T04:58:03.3279895Z   ---
2026-12-23T04:58:03.3280165Z   duration_ms: 0.206896
2026-12-23T04:58:03.3280518Z   type: 'test'
2026-12-23T04:58:03.3280876Z   ...
2026-12-23T04:58:03.3281985Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:58:03.3282993Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:58:03.3283535Z   ---
2026-12-23T04:58:03.3283785Z   duration_ms: 6.818646
2026-12-23T04:58:03.3284080Z   type: 'test'
2026-12-23T04:58:03.3284345Z   ...
2026-12-23T04:58:03.8345806Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:58:03.8346639Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:58:03.8347130Z   ---
2026-12-23T04:58:03.8347393Z   duration_ms: 823.142904
2026-12-23T04:58:03.8347713Z   type: 'test'
2026-12-23T04:58:03.8347963Z   ...
2026-12-23T04:58:03.8541551Z 1..7
2026-12-23T04:58:03.8541832Z # tests 7
2026-12-23T04:58:03.8542190Z # suites 0
2026-12-23T04:58:03.8542650Z # pass 7
2026-12-23T04:58:03.8542958Z # fail 0
2026-12-23T04:58:03.8543264Z # cancelled 0
2026-12-23T04:58:03.8543564Z # skipped 0
2026-12-23T04:58:03.8543844Z # todo 0
2026-12-23T04:58:03.8544133Z # duration_ms 910.914928
2026-12-23T04:58:03.8617050Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T04:58:03.8617368Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T04:58:03.8650184Z shell: /usr/bin/bash -e {0}
2026-12-23T04:58:03.8650401Z ##[endgroup]
2026-12-23T04:58:03.9168132Z (node:6565) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:58:03.9169112Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:58:04.5340440Z 
2026-12-23T04:58:04.5350627Z Running 16 tests using 2 workers
2026-12-23T04:58:04.5350963Z 
2026-12-23T04:58:04.9649329Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (42ms)
2026-12-23T04:58:04.9716221Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (53ms)
2026-12-23T04:58:05.0013230Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (23ms)
2026-12-23T04:58:05.0043639Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (28ms)
2026-12-23T04:58:05.0256373Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (13ms)
2026-12-23T04:58:05.0346964Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (27ms)
2026-12-23T04:58:05.0423963Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (14ms)
2026-12-23T04:58:05.0566121Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (11ms)
2026-12-23T04:58:05.0568512Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (10ms)
2026-12-23T04:58:05.5315803Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (372ms)
2026-12-23T04:58:05.5500058Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (399ms)
2026-12-23T04:58:05.8927459Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (356ms)
2026-12-23T04:58:06.0221888Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (467ms)
2026-12-23T04:58:06.3174850Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (420ms)
2026-12-23T04:58:06.5276730Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (502ms)
2026-12-23T04:58:06.5783759Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (257ms)
2026-12-23T04:58:06.6257731Z 
2026-12-23T04:58:06.6261421Z   16 passed (2.2s)
2026-12-23T04:58:07.0852224Z 
2026-12-23T04:58:07.0852996Z Running 16 tests using 2 workers
2026-12-23T04:58:07.0853277Z 
2026-12-23T04:58:07.5219368Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (42ms)
2026-12-23T04:58:07.5464784Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (16ms)
2026-12-23T04:58:07.5541059Z   ✘   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (52ms)
2026-12-23T04:58:07.6000291Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (27ms)
2026-12-23T04:58:08.0120346Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (50ms)
2026-12-23T04:58:08.0866711Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (52ms)
2026-12-23T04:58:08.4364890Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (39ms)
2026-12-23T04:58:08.5013901Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (39ms)
2026-12-23T04:58:08.5900254Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (48ms)
2026-12-23T04:58:09.4334612Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (449ms)
2026-12-23T04:58:09.5389392Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (447ms)
2026-12-23T04:58:09.7596384Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (319ms)
2026-12-23T04:58:10.0596711Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (470ms)
2026-12-23T04:58:10.1608467Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (398ms)
2026-12-23T04:58:10.5511788Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (312ms)
2026-12-23T04:58:10.9554761Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (379ms)
2026-12-23T04:58:11.0138032Z 
2026-12-23T04:58:11.0141508Z 
2026-12-23T04:58:11.0148325Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T04:58:11.0148855Z 
2026-12-23T04:58:11.0149038Z     Error: API-TYPE price
2026-12-23T04:58:11.0149285Z 
2026-12-23T04:58:11.0149497Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:58:11.0149703Z 
2026-12-23T04:58:11.0149795Z     Expected: "number"
2026-12-23T04:58:11.0150070Z     Received: "string"
2026-12-23T04:58:11.0150232Z 
2026-12-23T04:58:11.0150434Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:58:11.0150893Z       38 |             const value=field(body,check.path);
2026-12-23T04:58:11.0151808Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:58:11.0152917Z          |                                                                                                                                            ^
2026-12-23T04:58:11.0153790Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:58:11.0154399Z       41 |           }
2026-12-23T04:58:11.0154595Z       42 |         }
2026-12-23T04:58:11.0155236Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-3c5sb8/tests/api.spec.ts:39:140
2026-12-23T04:58:11.0155706Z 
2026-12-23T04:58:11.0155862Z     Error: API-VALUE price
2026-12-23T04:58:11.0156061Z 
2026-12-23T04:58:11.0156298Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:58:11.0156518Z 
2026-12-23T04:58:11.0156607Z     Expected: 1200
2026-12-23T04:58:11.0156799Z     Received: "1200"
2026-12-23T04:58:11.0156914Z 
2026-12-23T04:58:11.0157047Z       38 |             const value=field(body,check.path);
2026-12-23T04:58:11.0157743Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:58:11.0158424Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:58:11.0158915Z          |                                                                                             ^
2026-12-23T04:58:11.0159514Z       41 |           }
2026-12-23T04:58:11.0159702Z       42 |         }
2026-12-23T04:58:11.0160349Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:58:11.0161127Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-3c5sb8/tests/api.spec.ts:40:93
2026-12-23T04:58:11.0161423Z 
2026-12-23T04:58:11.0162222Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T04:58:11.0162699Z 
2026-12-23T04:58:11.0163034Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:58:11.0163599Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:58:11.0164083Z     Usage:
2026-12-23T04:58:11.0164230Z 
2026-12-23T04:58:11.0165058Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:58:11.0165579Z 
2026-12-23T04:58:11.0166272Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:11.0166526Z 
2026-12-23T04:58:11.0166934Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:58:11.0167241Z 
2026-12-23T04:58:11.0167342Z     Error: API-CONTENT-TYPE
2026-12-23T04:58:11.0167490Z 
2026-12-23T04:58:11.0167617Z     expect(received).toMatch(expected)
2026-12-23T04:58:11.0167774Z 
2026-12-23T04:58:11.0167942Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T04:58:11.0168251Z     Received string:  "application/json-seq"
2026-12-23T04:58:11.0168412Z 
2026-12-23T04:58:11.0168553Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:58:11.0168956Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:58:11.0169476Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:58:11.0169898Z          |                                                 ^
2026-12-23T04:58:11.0170280Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:58:11.0170760Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:58:11.0171152Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:58:11.0171592Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-3c5sb8/tests/api.spec.ts:34:49
2026-12-23T04:58:11.0171888Z 
2026-12-23T04:58:11.0172243Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:58:11.0172781Z 
2026-12-23T04:58:11.0173103Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:58:11.0173766Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:58:11.0174107Z     Usage:
2026-12-23T04:58:11.0174204Z 
2026-12-23T04:58:11.0174566Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:58:11.0174913Z 
2026-12-23T04:58:11.0175190Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:11.0175407Z 
2026-12-23T04:58:11.0175760Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T04:58:11.0176035Z 
2026-12-23T04:58:11.0176155Z     Error: API-HEADER X-Stock-Version
2026-12-23T04:58:11.0176315Z 
2026-12-23T04:58:11.0176448Z     expect(received).toContain(expected) // indexOf
2026-12-23T04:58:11.0176630Z 
2026-12-23T04:58:11.0176727Z     Expected substring: "v2"
2026-12-23T04:58:11.0176958Z     Received string:    "v1"
2026-12-23T04:58:11.0177083Z 
2026-12-23T04:58:11.0177341Z       27 |         const headers = r.headers();
2026-12-23T04:58:11.0177675Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:58:11.0178085Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T04:58:11.0178462Z          |                                                                    ^
2026-12-23T04:58:11.0178724Z       30 |         }
2026-12-23T04:58:11.0179066Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T04:58:11.0179448Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:58:11.0179902Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-3c5sb8/tests/api.spec.ts:29:68
2026-12-23T04:58:11.0180193Z 
2026-12-23T04:58:11.0180522Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T04:58:11.0180939Z 
2026-12-23T04:58:11.0181254Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:58:11.0181784Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:58:11.0182100Z     Usage:
2026-12-23T04:58:11.0182195Z 
2026-12-23T04:58:11.0182713Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:58:11.0183020Z 
2026-12-23T04:58:11.0183294Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:11.0183520Z 
2026-12-23T04:58:11.0183823Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T04:58:11.0184088Z 
2026-12-23T04:58:11.0184172Z     Error: API-STATUS
2026-12-23T04:58:11.0184296Z 
2026-12-23T04:58:11.0184450Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:58:11.0184651Z 
2026-12-23T04:58:11.0184741Z     Expected: 204
2026-12-23T04:58:11.0184944Z     Received: 200
2026-12-23T04:58:11.0185053Z 
2026-12-23T04:58:11.0185229Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:58:11.0185472Z       24 |         }
2026-12-23T04:58:11.0185747Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:58:11.0186072Z          |                                          ^
2026-12-23T04:58:11.0186539Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:58:11.0186933Z       27 |         const headers = r.headers();
2026-12-23T04:58:11.0187253Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:58:11.0187718Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-3c5sb8/tests/api.spec.ts:25:42
2026-12-23T04:58:11.0188018Z 
2026-12-23T04:58:11.0188327Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T04:58:11.0188760Z 
2026-12-23T04:58:11.0189084Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:58:11.0189582Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:58:11.0189900Z     Usage:
2026-12-23T04:58:11.0189995Z 
2026-12-23T04:58:11.0190324Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:58:11.0190634Z 
2026-12-23T04:58:11.0190904Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:11.0191127Z 
2026-12-23T04:58:11.0191426Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T04:58:11.0191692Z 
2026-12-23T04:58:11.0191784Z     Error: API-JSON-PARSE
2026-12-23T04:58:11.0191918Z 
2026-12-23T04:58:11.0192128Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:58:11.0192914Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:58:11.0193404Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:58:11.0193789Z          |                                                           ^
2026-12-23T04:58:11.0194198Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:58:11.0194597Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:58:11.0194901Z       38 |             const value=field(body,check.path);
2026-12-23T04:58:11.0195335Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-3c5sb8/tests/api.spec.ts:35:59
2026-12-23T04:58:11.0195874Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-3c5sb8/tests/api.spec.ts:35:24
2026-12-23T04:58:11.0196161Z 
2026-12-23T04:58:11.0196526Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T04:58:11.0196823Z 
2026-12-23T04:58:11.0197126Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:58:11.0197641Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:58:11.0197979Z     Usage:
2026-12-23T04:58:11.0198081Z 
2026-12-23T04:58:11.0198410Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:58:11.0198715Z 
2026-12-23T04:58:11.0199011Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:11.0199228Z 
2026-12-23T04:58:11.0199522Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T04:58:11.0199786Z 
2026-12-23T04:58:11.0199873Z     Error: API-STATUS
2026-12-23T04:58:11.0199990Z 
2026-12-23T04:58:11.0200276Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:58:11.0200475Z 
2026-12-23T04:58:11.0200559Z     Expected: 404
2026-12-23T04:58:11.0200750Z     Received: 403
2026-12-23T04:58:11.0200849Z 
2026-12-23T04:58:11.0201018Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:58:11.0201264Z       24 |         }
2026-12-23T04:58:11.0201541Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:58:11.0201849Z          |                                          ^
2026-12-23T04:58:11.0202305Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:58:11.0202848Z       27 |         const headers = r.headers();
2026-12-23T04:58:11.0203218Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:58:11.0203780Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-3c5sb8/tests/api.spec.ts:25:42
2026-12-23T04:58:11.0204139Z 
2026-12-23T04:58:11.0204823Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T04:58:11.0205174Z 
2026-12-23T04:58:11.0205543Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:58:11.0215751Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:58:11.0216123Z     Usage:
2026-12-23T04:58:11.0216234Z 
2026-12-23T04:58:11.0216625Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:58:11.0216952Z 
2026-12-23T04:58:11.0217241Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:11.0217470Z 
2026-12-23T04:58:11.0217805Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T04:58:11.0218083Z 
2026-12-23T04:58:11.0218200Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T04:58:11.0218369Z 
2026-12-23T04:58:11.0218498Z     expect(received).toHaveLength(expected)
2026-12-23T04:58:11.0218672Z 
2026-12-23T04:58:11.0218765Z     Expected length: 1
2026-12-23T04:58:11.0218964Z     Received length: 2
2026-12-23T04:58:11.0219301Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T04:58:11.0219561Z 
2026-12-23T04:58:11.0219681Z       40 |         const body=await r.json();
2026-12-23T04:58:11.0220008Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T04:58:11.0220422Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T04:58:11.0220788Z          |                                                   ^
2026-12-23T04:58:11.0221330Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T04:58:11.0221785Z       44 |       });
2026-12-23T04:58:11.0221970Z       45 |     }
2026-12-23T04:58:11.0222563Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-3c5sb8/tests/sandbox.spec.ts:42:51
2026-12-23T04:58:11.0222895Z 
2026-12-23T04:58:11.0223226Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:58:11.0223814Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T04:58:11.0224380Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:11.0224607Z 
2026-12-23T04:58:11.0224904Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:58:11.0225429Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T04:58:11.0225966Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:11.0226190Z 
2026-12-23T04:58:11.0226726Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T04:58:11.0227175Z 
2026-12-23T04:58:11.0227475Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:58:11.0228008Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:58:11.0228348Z     Usage:
2026-12-23T04:58:11.0228452Z 
2026-12-23T04:58:11.0228824Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:58:11.0229161Z 
2026-12-23T04:58:11.0229432Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:11.0229650Z 
2026-12-23T04:58:11.0229951Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T04:58:11.0230222Z 
2026-12-23T04:58:11.0230336Z     Error: CRM-RECEIPT-MISSING
2026-12-23T04:58:11.0230482Z 
2026-12-23T04:58:11.0230644Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:58:11.0230831Z 
2026-12-23T04:58:11.0230917Z     - Expected  - 6
2026-12-23T04:58:11.0231124Z     + Received  + 1
2026-12-23T04:58:11.0231226Z 
2026-12-23T04:58:11.0231307Z     - Array [
2026-12-23T04:58:11.0231483Z     -   Object {
2026-12-23T04:58:11.0231702Z     -     "email": "qa@example.invalid",
2026-12-23T04:58:11.0231979Z     -     "message": "Synthetic QA fixture message",
2026-12-23T04:58:11.0232219Z     -   },
2026-12-23T04:58:11.0232537Z     - ]
2026-12-23T04:58:11.0232706Z     + Array []
2026-12-23T04:58:11.0232814Z 
2026-12-23T04:58:11.0232970Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T04:58:11.0233276Z       72 |       const body=await r.json();
2026-12-23T04:58:11.0233788Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T04:58:11.0234286Z          |                                                   ^
2026-12-23T04:58:11.0234553Z       74 |     });
2026-12-23T04:58:11.0234732Z       75 |   });
2026-12-23T04:58:11.0234908Z       76 | }
2026-12-23T04:58:11.0235298Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-3c5sb8/tests/sandbox.spec.ts:73:51
2026-12-23T04:58:11.0235599Z 
2026-12-23T04:58:11.0235920Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:58:11.0236472Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T04:58:11.0237011Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:11.0237223Z 
2026-12-23T04:58:11.0237519Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:58:11.0238026Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T04:58:11.0238553Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:11.0238915Z 
2026-12-23T04:58:11.0239240Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T04:58:11.0239556Z 
2026-12-23T04:58:11.0239868Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:58:11.0240385Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:58:11.0240711Z     Usage:
2026-12-23T04:58:11.0240811Z 
2026-12-23T04:58:11.0241168Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:58:11.0241489Z 
2026-12-23T04:58:11.0241760Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:11.0241989Z 
2026-12-23T04:58:11.0242069Z   8 failed
2026-12-23T04:58:11.0242610Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T04:58:11.0243338Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:58:11.0243920Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T04:58:11.0244463Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T04:58:11.0245005Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T04:58:11.0245541Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T04:58:11.0246084Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T04:58:11.0246653Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T04:58:11.0247006Z   8 passed (4.0s)
2026-12-23T04:58:11.4932869Z 
2026-12-23T04:58:11.4933802Z Running 16 tests using 2 workers
2026-12-23T04:58:11.4934658Z 
2026-12-23T04:58:11.9514556Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (44ms)
2026-12-23T04:58:11.9515823Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (41ms)
2026-12-23T04:58:11.9775035Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (18ms)
2026-12-23T04:58:12.0060924Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (21ms)
2026-12-23T04:58:12.0194904Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (9ms)
2026-12-23T04:58:12.0214131Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (44ms)
2026-12-23T04:58:12.0432800Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (18ms)
2026-12-23T04:58:12.0614362Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (14ms)
2026-12-23T04:58:12.4627597Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (316ms)
2026-12-23T04:58:12.6175048Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (51ms)
2026-12-23T04:58:12.7746915Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (301ms)
2026-12-23T04:58:13.0984469Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (378ms)
2026-12-23T04:58:13.2178936Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (435ms)
2026-12-23T04:58:13.5125360Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (410ms)
2026-12-23T04:58:13.6572180Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (430ms)
2026-12-23T04:58:13.7869880Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (270ms)
2026-12-23T04:58:13.8431268Z 
2026-12-23T04:58:13.8435033Z 
2026-12-23T04:58:13.8441202Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:58:13.8441736Z 
2026-12-23T04:58:13.8441882Z     Error: API-VALUE items
2026-12-23T04:58:13.8442098Z 
2026-12-23T04:58:13.8442434Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:58:13.8442737Z 
2026-12-23T04:58:13.8442869Z     - Expected  - 1
2026-12-23T04:58:13.8443164Z     + Received  + 1
2026-12-23T04:58:13.8443332Z 
2026-12-23T04:58:13.8443443Z       Array [
2026-12-23T04:58:13.8443711Z         Object {
2026-12-23T04:58:13.8443972Z           "page": 2,
2026-12-23T04:58:13.8444250Z     -     "sku": "T44",
2026-12-23T04:58:13.8444492Z     +     "sku": "T43",
2026-12-23T04:58:13.8444685Z         },
2026-12-23T04:58:13.8444860Z       ]
2026-12-23T04:58:13.8444958Z 
2026-12-23T04:58:13.8445099Z       38 |             const value=field(body,check.path);
2026-12-23T04:58:13.8445722Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:58:13.8446413Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:58:13.8446936Z          |                                                                                             ^
2026-12-23T04:58:13.8447219Z       41 |           }
2026-12-23T04:58:13.8447411Z       42 |         }
2026-12-23T04:58:13.8448058Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:58:13.8449075Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-3c5sb8/tests/api.spec.ts:40:93
2026-12-23T04:58:13.8449555Z 
2026-12-23T04:58:13.8450256Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:58:13.8450784Z 
2026-12-23T04:58:13.8451158Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:58:13.8451697Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:58:13.8452035Z     Usage:
2026-12-23T04:58:13.8452132Z 
2026-12-23T04:58:13.8452755Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:58:13.8453260Z 
2026-12-23T04:58:13.8453564Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:13.8453794Z 
2026-12-23T04:58:13.8453878Z   1 failed
2026-12-23T04:58:13.8454298Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:58:13.8454656Z   15 passed (2.4s)
2026-12-23T04:58:13.8576360Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T04:58:13.8838091Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T04:58:13.8838501Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T04:58:13.8872277Z shell: /usr/bin/bash -e {0}
2026-12-23T04:58:13.8872702Z ##[endgroup]
2026-12-23T04:58:13.9266592Z TAP version 13
2026-12-23T04:58:13.9593739Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T04:58:13.9597036Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T04:58:13.9597474Z   ---
2026-12-23T04:58:13.9597749Z   duration_ms: 0.809111
2026-12-23T04:58:13.9598052Z   type: 'test'
2026-12-23T04:58:13.9598308Z   ...
2026-12-23T04:58:13.9602507Z # Subtest: API-VALUE price
2026-12-23T04:58:13.9604157Z ok 2 - API-VALUE price
2026-12-23T04:58:13.9604943Z   ---
2026-12-23T04:58:13.9605227Z   duration_ms: 0.286575
2026-12-23T04:58:13.9605539Z   type: 'test'
2026-12-23T04:58:13.9606075Z   ...
2026-12-23T04:58:13.9606441Z # Subtest: ECONNREFUSED
2026-12-23T04:58:13.9608088Z ok 3 - ECONNREFUSED
2026-12-23T04:58:13.9608698Z   ---
2026-12-23T04:58:13.9608984Z   duration_ms: 0.087089
2026-12-23T04:58:13.9609299Z   type: 'test'
2026-12-23T04:58:13.9609672Z   ...
2026-12-23T04:58:13.9610116Z # Subtest: strict mode violation
2026-12-23T04:58:13.9610804Z ok 4 - strict mode violation
2026-12-23T04:58:13.9611211Z   ---
2026-12-23T04:58:13.9611471Z   duration_ms: 0.683084
2026-12-23T04:58:13.9611889Z   type: 'test'
2026-12-23T04:58:13.9612152Z   ...
2026-12-23T04:58:13.9616559Z # Subtest: arbitrary failure
2026-12-23T04:58:13.9616944Z ok 5 - arbitrary failure
2026-12-23T04:58:13.9617266Z   ---
2026-12-23T04:58:13.9617528Z   duration_ms: 0.246987
2026-12-23T04:58:13.9617823Z   type: 'test'
2026-12-23T04:58:13.9618095Z   ...
2026-12-23T04:58:13.9618545Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T04:58:13.9619037Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T04:58:13.9619536Z   ---
2026-12-23T04:58:13.9619984Z   duration_ms: 0.110724
2026-12-23T04:58:13.9620285Z   type: 'test'
2026-12-23T04:58:13.9620542Z   ...
2026-12-23T04:58:13.9621216Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:58:13.9622115Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:58:13.9622878Z   ---
2026-12-23T04:58:13.9623170Z   duration_ms: 0.76763
2026-12-23T04:58:13.9623476Z   type: 'test'
2026-12-23T04:58:13.9623748Z   ...
2026-12-23T04:58:13.9688256Z 1..7
2026-12-23T04:58:13.9688554Z # tests 7
2026-12-23T04:58:13.9688815Z # suites 0
2026-12-23T04:58:13.9689083Z # pass 7
2026-12-23T04:58:13.9689332Z # fail 0
2026-12-23T04:58:13.9689588Z # cancelled 0
2026-12-23T04:58:13.9689878Z # skipped 0
2026-12-23T04:58:13.9690141Z # todo 0
2026-12-23T04:58:13.9690427Z # duration_ms 51.086329
2026-12-23T04:58:13.9769860Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T04:58:13.9770620Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T04:58:13.9815374Z shell: /usr/bin/bash -e {0}
2026-12-23T04:58:13.9815608Z ##[endgroup]
2026-12-23T04:58:14.0203748Z TAP version 13
2026-12-23T04:58:14.5474476Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T04:58:14.5478320Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T04:58:14.5479374Z   ---
2026-12-23T04:58:14.5479651Z   duration_ms: 195.108472
2026-12-23T04:58:14.5479946Z   type: 'test'
2026-12-23T04:58:14.5480214Z   ...
2026-12-23T04:58:14.6714263Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T04:58:14.6716345Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T04:58:14.6717062Z   ---
2026-12-23T04:58:14.6717341Z   duration_ms: 124.374529
2026-12-23T04:58:14.6717655Z   type: 'test'
2026-12-23T04:58:14.6717913Z   ...
2026-12-23T04:58:14.8209857Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T04:58:14.8210790Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T04:58:14.8213400Z   ---
2026-12-23T04:58:14.8213693Z   duration_ms: 149.561168
2026-12-23T04:58:14.8214008Z   type: 'test'
2026-12-23T04:58:14.8214265Z   ...
2026-12-23T04:58:15.5372921Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T04:58:15.5373712Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T04:58:15.5374487Z   ---
2026-12-23T04:58:15.5374750Z   duration_ms: 716.471499
2026-12-23T04:58:15.5375050Z   type: 'test'
2026-12-23T04:58:15.5375301Z   ...
2026-12-23T04:58:15.7794747Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T04:58:15.7795544Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T04:58:15.7799451Z   ---
2026-12-23T04:58:15.7799806Z   duration_ms: 242.272703
2026-12-23T04:58:15.7813251Z   type: 'test'
2026-12-23T04:58:15.7827706Z   ...
2026-12-23T04:58:15.7995232Z 1..5
2026-12-23T04:58:15.7995512Z # tests 5
2026-12-23T04:58:15.7995793Z # suites 0
2026-12-23T04:58:15.7996052Z # pass 5
2026-12-23T04:58:15.7996299Z # fail 0
2026-12-23T04:58:15.7996540Z # cancelled 0
2026-12-23T04:58:15.7996842Z # skipped 0
2026-12-23T04:58:15.7997132Z # todo 0
2026-12-23T04:58:15.7997486Z # duration_ms 1788.115439
2026-12-23T04:58:15.8075681Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T04:58:15.8076361Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T04:58:15.8120234Z shell: /usr/bin/bash -e {0}
2026-12-23T04:58:15.8120467Z ##[endgroup]
2026-12-23T04:58:15.8498107Z TAP version 13
2026-12-23T04:58:16.1838970Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T04:58:16.1842557Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T04:58:16.1843304Z   ---
2026-12-23T04:58:16.1843811Z   duration_ms: 1.278077
2026-12-23T04:58:16.1844155Z   type: 'test'
2026-12-23T04:58:16.1844428Z   ...
2026-12-23T04:58:16.1849976Z # Subtest: rejects foreign run and site
2026-12-23T04:58:16.1869306Z ok 2 - rejects foreign run and site
2026-12-23T04:58:16.1869787Z   ---
2026-12-23T04:58:16.1870080Z   duration_ms: 0.257983
2026-12-23T04:58:16.1870390Z   type: 'test'
2026-12-23T04:58:16.1870640Z   ...
2026-12-23T04:58:16.1892739Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T04:58:16.1893492Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T04:58:16.1893894Z   ---
2026-12-23T04:58:16.1894161Z   duration_ms: 0.177884
2026-12-23T04:58:16.1894446Z   type: 'test'
2026-12-23T04:58:16.1894695Z   ...
2026-12-23T04:58:16.4254785Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T04:58:16.4255570Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T04:58:16.4256039Z   ---
2026-12-23T04:58:16.4256312Z   duration_ms: 249.15889
2026-12-23T04:58:16.4256615Z   type: 'test'
2026-12-23T04:58:16.4256877Z   ...
2026-12-23T04:58:16.4413964Z 1..4
2026-12-23T04:58:16.4423053Z # tests 4
2026-12-23T04:58:16.4423310Z # suites 0
2026-12-23T04:58:16.4423579Z # pass 4
2026-12-23T04:58:16.4423834Z # fail 0
2026-12-23T04:58:16.4424073Z # cancelled 0
2026-12-23T04:58:16.4424341Z # skipped 0
2026-12-23T04:58:16.4424582Z # todo 0
2026-12-23T04:58:16.4424879Z # duration_ms 600.543879
2026-12-23T04:58:16.4501659Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T04:58:16.4502554Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T04:58:16.4548592Z shell: /usr/bin/bash -e {0}
2026-12-23T04:58:16.4548923Z ##[endgroup]
2026-12-23T04:58:16.4939074Z TAP version 13
2026-12-23T04:58:17.3538163Z # Subtest: Chromium axe and keyboard clean
2026-12-23T04:58:17.3544568Z ok 1 - Chromium axe and keyboard clean
2026-12-23T04:58:17.3547820Z   ---
2026-12-23T04:58:17.3548197Z   duration_ms: 475.015553
2026-12-23T04:58:17.3548515Z   type: 'test'
2026-12-23T04:58:17.3548764Z   ...
2026-12-23T04:58:17.7585155Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T04:58:17.7586641Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T04:58:17.7593641Z   ---
2026-12-23T04:58:17.7593923Z   duration_ms: 404.915759
2026-12-23T04:58:17.7594217Z   type: 'test'
2026-12-23T04:58:17.7594458Z   ...
2026-12-23T04:58:17.7778943Z 1..2
2026-12-23T04:58:17.7779268Z # tests 2
2026-12-23T04:58:17.7779891Z # suites 0
2026-12-23T04:58:17.7780273Z # pass 2
2026-12-23T04:58:17.7780667Z # fail 0
2026-12-23T04:58:17.7781097Z # cancelled 0
2026-12-23T04:58:17.7781539Z # skipped 0
2026-12-23T04:58:17.7781915Z # todo 0
2026-12-23T04:58:17.7782512Z # duration_ms 1292.849283
2026-12-23T04:58:17.7907568Z Post job cleanup.
2026-12-23T04:58:17.8904704Z (node:8183) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:58:17.8905625Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:58:17.9062817Z Post job cleanup.
2026-12-23T04:58:17.9807487Z [command]/usr/bin/git version
2026-12-23T04:58:17.9851501Z git version 2.56.1
2026-12-23T04:58:17.9885198Z Temporarily overriding HOME='/home/runner/work/_temp/8fddc4df-7741-4fa6-8855-1676ddc737ce' before making global git config changes
2026-12-23T04:58:17.9886446Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:58:17.9890180Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:58:17.9934102Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:58:17.9971675Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:58:18.0252033Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:58:18.0299412Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:58:18.0578553Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:58:18.0621341Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:58:18.1011269Z Cleaning up orphan processes
2026-12-23T04:58:18.1316239Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
