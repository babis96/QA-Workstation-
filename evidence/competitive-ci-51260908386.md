2026-12-23T05:56:56.5116839Z Current runner version: '2.338.2'
2026-12-23T05:56:56.5144133Z ##[group]Runner Image Provisioner
2026-12-23T05:56:56.5145038Z Hosted Compute Agent
2026-12-23T05:56:56.5145696Z Version: 20261207.648
2026-12-23T05:56:56.5146350Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T05:56:56.5147085Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T05:56:56.5147908Z Worker ID: {23474f36-e22e-48b9-9f8b-24da08d763fe}
2026-12-23T05:56:56.5148793Z Region: westus
2026-12-23T05:56:56.5149382Z Cloud: Azure
2026-12-23T05:56:56.5149951Z ##[endgroup]
2026-12-23T05:56:56.5151485Z ##[group]Operating System
2026-12-23T05:56:56.5152302Z Ubuntu
2026-12-23T05:56:56.5152826Z 26.04.1
2026-12-23T05:56:56.5153363Z LTS
2026-12-23T05:56:56.5153948Z ##[endgroup]
2026-12-23T05:56:56.5154504Z ##[group]Runner Image
2026-12-23T05:56:56.5155626Z Image: ubuntu-26.04
2026-12-23T05:56:56.5156220Z Version: 20261214.36.1
2026-12-23T05:56:56.5157538Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T05:56:56.5159505Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T05:56:56.5160589Z ##[endgroup]
2026-12-23T05:56:56.5161699Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T05:56:56.5164035Z Contents: read
2026-12-23T05:56:56.5164643Z Metadata: read
2026-12-23T05:56:56.5165219Z ##[endgroup]
2026-12-23T05:56:56.5167468Z Secret source: Actions
2026-12-23T05:56:56.5168838Z Cache mode: write
2026-12-23T05:56:56.5169692Z Prepare workflow directory
2026-12-23T05:56:56.5574061Z Prepare all required actions
2026-12-23T05:56:56.5677324Z Getting action download info
2026-12-23T05:56:57.0017162Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T05:56:57.1203842Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T05:56:57.1943287Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T05:56:57.3980079Z Complete job name: dashboard
2026-12-23T05:56:57.4998909Z ##[group]Run actions/checkout@v4
2026-12-23T05:56:57.4999942Z with:
2026-12-23T05:56:57.5000452Z   persist-credentials: false
2026-12-23T05:56:57.5001057Z   repository: babis96/QA-Workstation-
2026-12-23T05:56:57.5005490Z   token: ***
2026-12-23T05:56:57.5005975Z   ssh-strict: true
2026-12-23T05:56:57.5006461Z   ssh-user: git
2026-12-23T05:56:57.5006916Z   clean: true
2026-12-23T05:56:57.5007411Z   sparse-checkout-cone-mode: true
2026-12-23T05:56:57.5007991Z   fetch-depth: 1
2026-12-23T05:56:57.5008642Z   fetch-tags: false
2026-12-23T05:56:57.5009147Z   show-progress: true
2026-12-23T05:56:57.5009641Z   lfs: false
2026-12-23T05:56:57.5010097Z   submodules: false
2026-12-23T05:56:57.5010596Z   set-safe-directory: true
2026-12-23T05:56:57.5011167Z   allow-unsafe-pr-checkout: false
2026-12-23T05:56:57.5012030Z ##[endgroup]
2026-12-23T05:56:57.6160000Z Syncing repository: babis96/QA-Workstation-
2026-12-23T05:56:57.6162677Z ##[group]Getting Git version info
2026-12-23T05:56:57.6163635Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:56:57.6239552Z [command]/usr/bin/git version
2026-12-23T05:56:57.6271089Z git version 2.56.1
2026-12-23T05:56:57.6297999Z ##[endgroup]
2026-12-23T05:56:57.6314557Z Temporarily overriding HOME='/home/runner/work/_temp/0ef93f66-5164-487e-9d83-fecd44b4be7e' before making global git config changes
2026-12-23T05:56:57.6322544Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:56:57.6325192Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:56:57.6414056Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:56:57.6425316Z ##[group]Initializing the repository
2026-12-23T05:56:57.6427262Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:56:57.6571746Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T05:56:57.6574933Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T05:56:57.6579192Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T05:56:57.6581293Z hint: call:
2026-12-23T05:56:57.6582600Z hint:
2026-12-23T05:56:57.6584047Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T05:56:57.6585849Z hint:
2026-12-23T05:56:57.6587579Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T05:56:57.6590225Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T05:56:57.6592601Z hint:
2026-12-23T05:56:57.6593917Z hint: 	git branch -m <name>
2026-12-23T05:56:57.6595537Z hint:
2026-12-23T05:56:57.6597729Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T05:56:57.6600950Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T05:56:57.6607659Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T05:56:57.6689693Z ##[endgroup]
2026-12-23T05:56:57.6690779Z ##[group]Disabling automatic garbage collection
2026-12-23T05:56:57.6694788Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T05:56:57.6736108Z ##[endgroup]
2026-12-23T05:56:57.6737688Z ##[group]Setting up auth
2026-12-23T05:56:57.6745289Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:56:57.6785773Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:56:57.7273145Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:56:57.7314914Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:56:57.7602542Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:56:57.7639546Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:56:57.7919367Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T05:56:57.7962902Z ##[endgroup]
2026-12-23T05:56:57.7964273Z ##[group]Fetching the repository
2026-12-23T05:56:57.7973999Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +ebf91b28c8bb168fdd28fbc8c6065b4073127aae:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:56:58.5012593Z From https://github.com/babis96/QA-Workstation-
2026-12-23T05:56:58.5015302Z  * [new ref]         ebf91b28c8bb168fdd28fbc8c6065b4073127aae -> origin/design/qa-competitive-advantage
2026-12-23T05:56:58.5019784Z ##[endgroup]
2026-12-23T05:56:58.5021208Z ##[group]Determining the checkout info
2026-12-23T05:56:58.5022758Z ##[endgroup]
2026-12-23T05:56:58.5026534Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T05:56:58.5082939Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T05:56:58.5116970Z ##[group]Checking out the ref
2026-12-23T05:56:58.5121975Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:56:58.5511407Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T05:56:58.5516226Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T05:56:58.5525731Z ##[endgroup]
2026-12-23T05:56:58.5575641Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T05:56:58.5603283Z ebf91b28c8bb168fdd28fbc8c6065b4073127aae
2026-12-23T05:56:58.5615617Z ##[group]Removing auth
2026-12-23T05:56:58.5620170Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:56:58.5656916Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:56:58.5958270Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:56:58.5984048Z http.https://github.com/.extraheader
2026-12-23T05:56:58.6081388Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T05:56:58.6092509Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:56:58.6319472Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:56:58.6356922Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:56:58.6648692Z ##[endgroup]
2026-12-23T05:56:58.7024456Z ##[group]Run actions/setup-node@v4
2026-12-23T05:56:58.7025707Z with:
2026-12-23T05:56:58.7026594Z   node-version: 22
2026-12-23T05:56:58.7027584Z   always-auth: false
2026-12-23T05:56:58.7028742Z   check-latest: false
2026-12-23T05:56:58.7039920Z   token: ***
2026-12-23T05:56:58.7040836Z ##[endgroup]
2026-12-23T05:56:58.8561322Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T05:56:58.8565499Z (node:2431) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:56:58.8568814Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:56:58.8571322Z ##[group]Environment details
2026-12-23T05:56:59.2595035Z node: v22.24.0
2026-12-23T05:56:59.2596326Z npm: 10.9.9
2026-12-23T05:56:59.2597275Z yarn: 1.22.22
2026-12-23T05:56:59.2599289Z ##[endgroup]
2026-12-23T05:56:59.2779571Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T05:56:59.2781706Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T05:56:59.2835518Z shell: /usr/bin/bash -e {0}
2026-12-23T05:56:59.2836606Z ##[endgroup]
2026-12-23T05:56:59.3398380Z TAP version 13
2026-12-23T05:56:59.5911992Z # Subtest: missing approval never reports coverage
2026-12-23T05:56:59.5923802Z ok 1 - missing approval never reports coverage
2026-12-23T05:56:59.5926833Z   ---
2026-12-23T05:56:59.5929566Z   duration_ms: 42.971632
2026-12-23T05:56:59.5931940Z   type: 'test'
2026-12-23T05:56:59.5934026Z   ...
2026-12-23T05:56:59.5936671Z # Subtest: approved scope retains missing requirements
2026-12-23T05:56:59.5940453Z ok 2 - approved scope retains missing requirements
2026-12-23T05:56:59.5943222Z   ---
2026-12-23T05:56:59.5945201Z   duration_ms: 42.336506
2026-12-23T05:56:59.5947381Z   type: 'test'
2026-12-23T05:56:59.5949739Z   ...
2026-12-23T05:56:59.5952068Z # Subtest: wrong run fails closed
2026-12-23T05:56:59.5954638Z ok 3 - wrong run fails closed
2026-12-23T05:56:59.5956975Z   ---
2026-12-23T05:56:59.5959186Z   duration_ms: 37.368565
2026-12-23T05:56:59.5960693Z   type: 'test'
2026-12-23T05:56:59.5961776Z   ...
2026-12-23T05:56:59.5963248Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T05:56:59.5965151Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T05:56:59.5966650Z   ---
2026-12-23T05:56:59.5967699Z   duration_ms: 42.712232
2026-12-23T05:56:59.5969677Z   type: 'test'
2026-12-23T05:56:59.5971162Z   ...
2026-12-23T05:56:59.5972746Z # Subtest: out of scope fails closed
2026-12-23T05:56:59.5974297Z ok 5 - out of scope fails closed
2026-12-23T05:56:59.5975395Z   ---
2026-12-23T05:56:59.5976268Z   duration_ms: 41.317859
2026-12-23T05:56:59.5977284Z   type: 'test'
2026-12-23T05:56:59.5978531Z   ...
2026-12-23T05:56:59.6084482Z 1..5
2026-12-23T05:56:59.6086417Z # tests 5
2026-12-23T05:56:59.6089018Z # suites 0
2026-12-23T05:56:59.6090960Z # pass 5
2026-12-23T05:56:59.6092545Z # fail 0
2026-12-23T05:56:59.6094075Z # cancelled 0
2026-12-23T05:56:59.6095705Z # skipped 0
2026-12-23T05:56:59.6097239Z # todo 0
2026-12-23T05:56:59.6099214Z # duration_ms 282.158045
2026-12-23T05:56:59.6225712Z ##[group]Run npm ci --ignore-scripts
2026-12-23T05:56:59.6226978Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T05:56:59.6268621Z shell: /usr/bin/bash -e {0}
2026-12-23T05:56:59.6269670Z ##[endgroup]
2026-12-23T05:57:01.3916440Z 
2026-12-23T05:57:01.3917620Z added 5 packages, and audited 6 packages in 2s
2026-12-23T05:57:01.3927704Z 
2026-12-23T05:57:01.3927995Z found 0 vulnerabilities
2026-12-23T05:57:01.4381516Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T05:57:01.4382102Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T05:57:01.4418927Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:01.4419219Z ##[endgroup]
2026-12-23T05:57:02.2476192Z Installing dependencies...
2026-12-23T05:57:02.2578877Z Switching to root user to install dependencies...
2026-12-23T05:57:02.3670184Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:57:02.3874699Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T05:57:02.4039869Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T05:57:02.4084648Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T05:57:02.4134057Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T05:57:02.4175498Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T05:57:02.4325453Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T05:57:02.4633221Z Get:8 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T05:57:02.4809164Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T05:57:02.4902112Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T05:57:02.4926234Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T05:57:02.4935593Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T05:57:02.4956123Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T05:57:02.5018644Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T05:57:02.5028784Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T05:57:02.5151035Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T05:57:02.5190043Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T05:57:02.5255699Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T05:57:02.5692797Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T05:57:02.5725850Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T05:57:02.5739301Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T05:57:02.5754128Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T05:57:02.5764293Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T05:57:05.9242763Z Fetched 6229 kB in 1s (11.8 MB/s)
2026-12-23T05:57:06.7489247Z Reading package lists...
2026-12-23T05:57:06.7793241Z Reading package lists...
2026-12-23T05:57:06.9813214Z Building dependency tree...
2026-12-23T05:57:06.9820911Z Reading state information...
2026-12-23T05:57:07.0226532Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T05:57:07.0227564Z libasound2t64 set to manually installed.
2026-12-23T05:57:07.0228818Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:57:07.0229883Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T05:57:07.0230890Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:57:07.0231806Z libatk1.0-0t64 set to manually installed.
2026-12-23T05:57:07.0232793Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:57:07.0234247Z libatspi2.0-0t64 set to manually installed.
2026-12-23T05:57:07.0234825Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T05:57:07.0235373Z libcairo2 set to manually installed.
2026-12-23T05:57:07.0235981Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T05:57:07.0236586Z libcups2t64 set to manually installed.
2026-12-23T05:57:07.0237177Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T05:57:07.0237749Z libdbus-1-3 set to manually installed.
2026-12-23T05:57:07.0238668Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T05:57:07.0239260Z libdrm2 set to manually installed.
2026-12-23T05:57:07.0239859Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T05:57:07.0240440Z libgbm1 set to manually installed.
2026-12-23T05:57:07.0241042Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T05:57:07.0241658Z libglib2.0-0t64 set to manually installed.
2026-12-23T05:57:07.0242290Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T05:57:07.0242855Z libnspr4 set to manually installed.
2026-12-23T05:57:07.0243431Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T05:57:07.0243920Z libnss3 set to manually installed.
2026-12-23T05:57:07.0244341Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T05:57:07.0244749Z libx11-6 set to manually installed.
2026-12-23T05:57:07.0245139Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T05:57:07.0245514Z libxcb1 set to manually installed.
2026-12-23T05:57:07.0245927Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T05:57:07.0246349Z libxcomposite1 set to manually installed.
2026-12-23T05:57:07.0246745Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T05:57:07.0247118Z libxdamage1 set to manually installed.
2026-12-23T05:57:07.0247804Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T05:57:07.0248466Z libxext6 set to manually installed.
2026-12-23T05:57:07.0248862Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T05:57:07.0249249Z libxfixes3 set to manually installed.
2026-12-23T05:57:07.0249627Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T05:57:07.0250019Z libxkbcommon0 set to manually installed.
2026-12-23T05:57:07.0250425Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T05:57:07.0250807Z libxrandr2 set to manually installed.
2026-12-23T05:57:07.0251195Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T05:57:07.0251692Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T05:57:07.0252214Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T05:57:07.0252636Z libfontconfig1 set to manually installed.
2026-12-23T05:57:07.0253082Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T05:57:07.0253515Z libfreetype6 set to manually installed.
2026-12-23T05:57:07.0253954Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T05:57:07.0254384Z fonts-liberation set to manually installed.
2026-12-23T05:57:07.0922240Z Solving dependencies...
2026-12-23T05:57:07.1907642Z The following additional packages will be installed:
2026-12-23T05:57:07.1914429Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T05:57:07.1921817Z Recommended packages:
2026-12-23T05:57:07.1922494Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T05:57:07.2202578Z The following NEW packages will be installed:
2026-12-23T05:57:07.2203562Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T05:57:07.2211043Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T05:57:07.2211852Z   xfonts-utils
2026-12-23T05:57:07.2216568Z The following packages will be upgraded:
2026-12-23T05:57:07.2221483Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T05:57:07.2445897Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T05:57:07.2446698Z Need to get 22.2 MB of archives.
2026-12-23T05:57:07.2447455Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T05:57:07.2448577Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:57:07.2625326Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T05:57:07.2867174Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T05:57:07.3445046Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T05:57:07.3461467Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T05:57:07.3639577Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T05:57:07.4053730Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T05:57:07.4063199Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T05:57:07.4076304Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T05:57:07.4099698Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T05:57:07.4141063Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T05:57:07.4155532Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T05:57:07.4186348Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T05:57:07.7642328Z Fetched 22.2 MB in 0s (117 MB/s)
2026-12-23T05:57:07.7906027Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T05:57:07.8171874Z (Reading database ... 
2026-12-23T05:57:07.8172423Z (Reading database ... 5%
2026-12-23T05:57:07.8172928Z (Reading database ... 10%
2026-12-23T05:57:07.8173401Z (Reading database ... 15%
2026-12-23T05:57:07.8173917Z (Reading database ... 20%
2026-12-23T05:57:07.8174382Z (Reading database ... 25%
2026-12-23T05:57:07.8174832Z (Reading database ... 30%
2026-12-23T05:57:07.8175289Z (Reading database ... 35%
2026-12-23T05:57:07.8175594Z (Reading database ... 40%
2026-12-23T05:57:07.8175853Z (Reading database ... 45%
2026-12-23T05:57:07.8176105Z (Reading database ... 50%
2026-12-23T05:57:07.8921972Z (Reading database ... 55%
2026-12-23T05:57:07.9962421Z (Reading database ... 60%
2026-12-23T05:57:08.0279012Z (Reading database ... 65%
2026-12-23T05:57:08.0593232Z (Reading database ... 70%
2026-12-23T05:57:08.0937510Z (Reading database ... 75%
2026-12-23T05:57:08.2005400Z (Reading database ... 80%
2026-12-23T05:57:08.3863857Z (Reading database ... 85%
2026-12-23T05:57:08.5897026Z (Reading database ... 90%
2026-12-23T05:57:08.8009567Z (Reading database ... 95%
2026-12-23T05:57:08.8010168Z (Reading database ... 100%
2026-12-23T05:57:08.8011096Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T05:57:08.8054516Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T05:57:08.8161939Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:57:08.8895099Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T05:57:08.9035622Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T05:57:08.9044101Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:57:08.9921947Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T05:57:09.0064688Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T05:57:09.0072485Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:57:09.0323238Z Selecting previously unselected package fonts-unifont.
2026-12-23T05:57:09.0465096Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T05:57:09.0473611Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:57:09.1646035Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T05:57:09.1791091Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T05:57:09.1953556Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:57:09.3069779Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:57:09.3104806Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:57:09.3531734Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:57:09.3557846Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:57:09.3975727Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:57:09.4001106Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:57:09.4290590Z Selecting previously unselected package xfonts-encodings.
2026-12-23T05:57:09.4433070Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T05:57:09.4440798Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:57:09.4760798Z Selecting previously unselected package xfonts-utils.
2026-12-23T05:57:09.4902917Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T05:57:09.4911020Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:57:09.5314250Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T05:57:09.5457385Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T05:57:09.5466122Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:57:09.5855036Z Selecting previously unselected package xfonts-scalable.
2026-12-23T05:57:09.6002159Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T05:57:09.6012339Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:57:09.6525072Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:57:09.6548894Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:57:09.6709875Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:57:09.6729669Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:57:09.6748001Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:57:09.6770166Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:57:09.6836224Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T05:57:09.6853630Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:57:09.6872680Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:57:09.6893500Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:57:09.6913736Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:57:09.7002267Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:57:09.7457476Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:57:09.7890293Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:57:09.8185084Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:57:09.8259135Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:57:09.8290491Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:57:10.5728792Z 
2026-12-23T05:57:10.5729785Z Running kernel seems to be up-to-date.
2026-12-23T05:57:10.5730199Z 
2026-12-23T05:57:10.5730725Z Restarting services...
2026-12-23T05:57:10.5827631Z 
2026-12-23T05:57:10.5828508Z Service restarts being deferred:
2026-12-23T05:57:10.5830963Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:57:10.5831511Z 
2026-12-23T05:57:10.5832093Z No containers need to be restarted.
2026-12-23T05:57:10.5832355Z 
2026-12-23T05:57:10.5832837Z No user sessions are running outdated binaries.
2026-12-23T05:57:10.5833223Z 
2026-12-23T05:57:10.5833742Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:57:11.6363022Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T05:57:12.0567941Z |                                                                                |   0% of 207.9 MiB
2026-12-23T05:57:12.2834118Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T05:57:12.4312843Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T05:57:12.6276687Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T05:57:12.7383925Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T05:57:12.8713321Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T05:57:13.0073435Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T05:57:13.1489013Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T05:57:13.2706299Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T05:57:13.3915891Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T05:57:13.5201055Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T05:57:16.3404517Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T05:57:16.3408971Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T05:57:16.7363978Z |                                                                                |   0% of 2.2 MiB
2026-12-23T05:57:16.7589753Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T05:57:16.7695425Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T05:57:16.7710590Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T05:57:16.7765393Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T05:57:16.7809409Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T05:57:16.7819290Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T05:57:16.7841617Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T05:57:16.7869243Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T05:57:16.7882933Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T05:57:16.7901045Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T05:57:16.8607350Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T05:57:16.8620137Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T05:57:17.2956806Z |                                                                                |   0% of 131.6 MiB
2026-12-23T05:57:17.4839139Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T05:57:17.5718975Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T05:57:17.6782560Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T05:57:17.7864851Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T05:57:17.9284703Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T05:57:18.1392801Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T05:57:18.3696218Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T05:57:18.5575281Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T05:57:18.8169185Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T05:57:18.9319222Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T05:57:20.9069424Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T05:57:20.9318580Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T05:57:20.9319076Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T05:57:20.9356628Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:20.9356908Z ##[endgroup]
2026-12-23T05:57:20.9614875Z Reading package lists...
2026-12-23T05:57:21.1672117Z Building dependency tree...
2026-12-23T05:57:21.1679848Z Reading state information...
2026-12-23T05:57:21.2879370Z Solving dependencies...
2026-12-23T05:57:21.3905562Z The following additional packages will be installed:
2026-12-23T05:57:21.3912733Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T05:57:21.3921213Z Suggested packages:
2026-12-23T05:57:21.3922036Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T05:57:21.3922694Z   fonts-arphic-uming fonts-nanum
2026-12-23T05:57:21.4146962Z The following NEW packages will be installed:
2026-12-23T05:57:21.4153442Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T05:57:21.4395947Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T05:57:21.4396731Z Need to get 3607 kB of archives.
2026-12-23T05:57:21.4397477Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T05:57:21.4398571Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:57:21.4591935Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T05:57:21.4918302Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T05:57:21.4940969Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T05:57:21.5024996Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T05:57:21.7875001Z Fetched 3607 kB in 0s (46.0 MB/s)
2026-12-23T05:57:21.8108320Z Selecting previously unselected package poppler-data.
2026-12-23T05:57:21.8162564Z (Reading database ... 
2026-12-23T05:57:21.8163416Z (Reading database ... 5%
2026-12-23T05:57:21.8163958Z (Reading database ... 10%
2026-12-23T05:57:21.8164480Z (Reading database ... 15%
2026-12-23T05:57:21.8164970Z (Reading database ... 20%
2026-12-23T05:57:21.8165490Z (Reading database ... 25%
2026-12-23T05:57:21.8165981Z (Reading database ... 30%
2026-12-23T05:57:21.8166478Z (Reading database ... 35%
2026-12-23T05:57:21.8166958Z (Reading database ... 40%
2026-12-23T05:57:21.8167450Z (Reading database ... 45%
2026-12-23T05:57:21.8167945Z (Reading database ... 50%
2026-12-23T05:57:21.8194244Z (Reading database ... 55%
2026-12-23T05:57:21.8329926Z (Reading database ... 60%
2026-12-23T05:57:21.8358905Z (Reading database ... 65%
2026-12-23T05:57:21.8380084Z (Reading database ... 70%
2026-12-23T05:57:21.8402739Z (Reading database ... 75%
2026-12-23T05:57:21.8464884Z (Reading database ... 80%
2026-12-23T05:57:21.8636187Z (Reading database ... 85%
2026-12-23T05:57:21.8868559Z (Reading database ... 90%
2026-12-23T05:57:21.8974128Z (Reading database ... 95%
2026-12-23T05:57:21.8974572Z (Reading database ... 100%
2026-12-23T05:57:21.8975228Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T05:57:21.9018520Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T05:57:21.9027900Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T05:57:22.0233199Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T05:57:22.0380598Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T05:57:22.0397180Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:57:22.0694720Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T05:57:22.0835632Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:57:22.0845384Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:57:22.1263029Z Selecting previously unselected package poppler-utils.
2026-12-23T05:57:22.1406638Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:57:22.1415037Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:57:22.2075600Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:57:22.2120034Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T05:57:22.2198853Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:57:22.2221702Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:57:22.2251375Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:57:22.2395452Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:57:22.2416993Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:57:22.2433894Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:57:22.8436110Z 
2026-12-23T05:57:22.8436849Z Running kernel seems to be up-to-date.
2026-12-23T05:57:22.8437241Z 
2026-12-23T05:57:22.8524916Z Restarting services...
2026-12-23T05:57:22.8525331Z 
2026-12-23T05:57:22.8525657Z Service restarts being deferred:
2026-12-23T05:57:22.8526353Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:57:22.8526630Z 
2026-12-23T05:57:22.8526795Z No containers need to be restarted.
2026-12-23T05:57:22.8527009Z 
2026-12-23T05:57:22.8527211Z No user sessions are running outdated binaries.
2026-12-23T05:57:22.8527463Z 
2026-12-23T05:57:22.8527790Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:57:24.1113165Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T05:57:24.1113823Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T05:57:24.1152052Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:24.1152337Z env:
2026-12-23T05:57:24.1152630Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T05:57:24.1152988Z ##[endgroup]
2026-12-23T05:57:24.1637839Z TAP version 13
2026-12-23T05:57:24.9957857Z # Subtest: Chromium renders approved coverage
2026-12-23T05:57:24.9969554Z ok 1 - Chromium renders approved coverage
2026-12-23T05:57:24.9970103Z   ---
2026-12-23T05:57:24.9970446Z   duration_ms: 353.258149
2026-12-23T05:57:24.9970846Z   type: 'test'
2026-12-23T05:57:24.9971178Z   ...
2026-12-23T05:57:25.3316853Z # Subtest: Chromium renders unavailable coverage
2026-12-23T05:57:25.3318879Z ok 2 - Chromium renders unavailable coverage
2026-12-23T05:57:25.3319642Z   ---
2026-12-23T05:57:25.3320222Z   duration_ms: 255.12098
2026-12-23T05:57:25.3320793Z   type: 'test'
2026-12-23T05:57:25.3321277Z   ...
2026-12-23T05:57:25.3321895Z # Subtest: financial report rejects foreign site
2026-12-23T05:57:25.3322703Z ok 3 - financial report rejects foreign site
2026-12-23T05:57:25.3323258Z   ---
2026-12-23T05:57:25.3323627Z   duration_ms: 39.990451
2026-12-23T05:57:25.3324144Z   type: 'test'
2026-12-23T05:57:25.3324599Z   ...
2026-12-23T05:57:28.1984686Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T05:57:28.1985823Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T05:57:28.1988950Z   ---
2026-12-23T05:57:28.1989374Z   duration_ms: 1791.562418
2026-12-23T05:57:28.1989776Z   type: 'test'
2026-12-23T05:57:28.1990123Z   ...
2026-12-23T05:57:28.1991235Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:57:28.1993315Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:57:28.1994379Z   ---
2026-12-23T05:57:28.1994837Z   duration_ms: 1113.25185
2026-12-23T05:57:28.1995342Z   type: 'test'
2026-12-23T05:57:28.1995763Z   ...
2026-12-23T05:57:29.5004336Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:57:29.5005572Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:57:29.5006312Z   ---
2026-12-23T05:57:29.5006717Z   duration_ms: 1265.293363
2026-12-23T05:57:29.5007195Z   type: 'test'
2026-12-23T05:57:29.5007583Z   ...
2026-12-23T05:57:29.5008391Z # Subtest: evidence report rejects foreign scope
2026-12-23T05:57:29.5009496Z ok 7 - evidence report rejects foreign scope
2026-12-23T05:57:29.5010061Z   ---
2026-12-23T05:57:29.5010408Z   duration_ms: 38.474211
2026-12-23T05:57:29.5010818Z   type: 'test'
2026-12-23T05:57:29.5011201Z   ...
2026-12-23T05:57:32.2809434Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T05:57:32.2811002Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T05:57:32.2812285Z   ---
2026-12-23T05:57:32.2813033Z   duration_ms: 907.10852
2026-12-23T05:57:32.2813768Z   type: 'test'
2026-12-23T05:57:32.2814412Z   ...
2026-12-23T05:57:32.2815501Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T05:57:32.2816863Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T05:57:32.2817725Z   ---
2026-12-23T05:57:32.2818594Z   duration_ms: 973.738979
2026-12-23T05:57:32.2819271Z   type: 'test'
2026-12-23T05:57:32.2819789Z   ...
2026-12-23T05:57:32.2820702Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T05:57:32.2821906Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T05:57:32.2832909Z   ---
2026-12-23T05:57:32.2833466Z   duration_ms: 889.429264
2026-12-23T05:57:32.2834104Z   type: 'test'
2026-12-23T05:57:32.2834680Z   ...
2026-12-23T05:57:34.7887668Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T05:57:34.7889327Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T05:57:34.7890410Z   ---
2026-12-23T05:57:34.7891069Z   duration_ms: 2511.586314
2026-12-23T05:57:34.7891503Z   type: 'test'
2026-12-23T05:57:34.7891827Z   ...
2026-12-23T05:57:37.2629399Z # Subtest: live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:57:37.2630930Z ok 12 - live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:57:37.2631821Z   ---
2026-12-23T05:57:37.2632206Z   duration_ms: 2475.327917
2026-12-23T05:57:37.2632622Z   type: 'test'
2026-12-23T05:57:37.2632965Z   ...
2026-12-23T05:57:43.4956742Z # Subtest: live guarded Chromium performance runner to client PDF
2026-12-23T05:57:43.4958219Z ok 13 - live guarded Chromium performance runner to client PDF
2026-12-23T05:57:43.4958864Z   ---
2026-12-23T05:57:43.4959161Z   duration_ms: 6279.806318
2026-12-23T05:57:43.4959430Z   type: 'test'
2026-12-23T05:57:43.4959668Z   ...
2026-12-23T05:57:43.5147052Z 1..13
2026-12-23T05:57:43.5147479Z # tests 13
2026-12-23T05:57:43.5147831Z # suites 0
2026-12-23T05:57:43.5148352Z # pass 13
2026-12-23T05:57:43.5151184Z # fail 0
2026-12-23T05:57:43.5151436Z # cancelled 0
2026-12-23T05:57:43.5151688Z # skipped 0
2026-12-23T05:57:43.5151921Z # todo 0
2026-12-23T05:57:43.5152191Z # duration_ms 19363.310115
2026-12-23T05:57:43.5276151Z ##[group]Run actions/upload-artifact@v4
2026-12-23T05:57:43.5276471Z with:
2026-12-23T05:57:43.5276705Z   name: synthetic-financial-visual-proof
2026-12-23T05:57:43.5277017Z   path: /tmp/competitive-financial*
2026-12-23T05:57:43.5277291Z   retention-days: 1
2026-12-23T05:57:43.5277527Z   if-no-files-found: error
2026-12-23T05:57:43.5277772Z   compression-level: 6
2026-12-23T05:57:43.5278000Z   overwrite: false
2026-12-23T05:57:43.5278506Z   include-hidden-files: false
2026-12-23T05:57:43.5278762Z ##[endgroup]
2026-12-23T05:57:43.7111635Z (node:4713) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:57:43.7113173Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:57:43.7252486Z With the provided path, there will be 5 files uploaded
2026-12-23T05:57:43.7253729Z Artifact name is valid!
2026-12-23T05:57:43.7254407Z Root directory input is valid!
2026-12-23T05:57:44.1026677Z Beginning upload of artifact content to blob storage
2026-12-23T05:57:44.1455062Z (node:4713) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T05:57:44.7053890Z Uploaded bytes 412901
2026-12-23T05:57:44.7844078Z Finished uploading artifact content to blob storage!
2026-12-23T05:57:44.7845570Z SHA256 digest of uploaded artifact zip is f79351721f12580138ce94a113e7534dc1990b1b5e42abfc7db60bc73e03bb7c
2026-12-23T05:57:44.7846640Z Finalizing artifact upload
2026-12-23T05:57:45.1829429Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17632891388
2026-12-23T05:57:45.1830832Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 412901 bytes. Artifact ID is 17632891388
2026-12-23T05:57:45.1837013Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51260908386/artifacts/17632891388
2026-12-23T05:57:45.1988467Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T05:57:45.1989089Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T05:57:45.2026241Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:45.2026524Z ##[endgroup]
2026-12-23T05:57:45.2500009Z TAP version 13
2026-12-23T05:57:45.7161252Z # (node:4732) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:57:45.7164059Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:57:47.9723413Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:57:47.9731688Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:57:47.9732773Z   ---
2026-12-23T05:57:47.9733191Z   duration_ms: 2253.514865
2026-12-23T05:57:47.9733623Z   type: 'test'
2026-12-23T05:57:47.9733976Z   ...
2026-12-23T05:57:50.2776876Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T05:57:50.2778601Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T05:57:50.2782940Z   ---
2026-12-23T05:57:50.2783383Z   duration_ms: 2302.859295
2026-12-23T05:57:50.2783893Z   type: 'test'
2026-12-23T05:57:50.2784315Z   ...
2026-12-23T05:57:50.4360051Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T05:57:50.4362199Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T05:57:50.4362811Z   ---
2026-12-23T05:57:50.4363063Z   duration_ms: 165.741005
2026-12-23T05:57:50.4363325Z   type: 'test'
2026-12-23T05:57:50.4363542Z   ...
2026-12-23T05:57:50.5872929Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T05:57:50.5874057Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T05:57:50.5875244Z   ---
2026-12-23T05:57:50.5877766Z   duration_ms: 151.181016
2026-12-23T05:57:50.5879033Z   type: 'test'
2026-12-23T05:57:50.5879595Z   ...
2026-12-23T05:57:50.7355613Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T05:57:50.7356519Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T05:57:50.7357280Z   ---
2026-12-23T05:57:50.7357795Z   duration_ms: 148.364347
2026-12-23T05:57:50.7358565Z   type: 'test'
2026-12-23T05:57:50.7359327Z   ...
2026-12-23T05:57:50.8771441Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T05:57:50.8772158Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T05:57:50.8772500Z   ---
2026-12-23T05:57:50.8772748Z   duration_ms: 140.489177
2026-12-23T05:57:50.8773027Z   type: 'test'
2026-12-23T05:57:50.8773243Z   ...
2026-12-23T05:57:51.0208739Z # Subtest: Chromium adapter generic unknown
2026-12-23T05:57:51.0210988Z ok 7 - Chromium adapter generic unknown
2026-12-23T05:57:51.0240039Z   ---
2026-12-23T05:57:51.0241496Z   duration_ms: 144.06557
2026-12-23T05:57:51.0242331Z   type: 'test'
2026-12-23T05:57:51.0242837Z   ...
2026-12-23T05:57:51.1639079Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T05:57:51.1640123Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T05:57:51.1640842Z   ---
2026-12-23T05:57:51.1641228Z   duration_ms: 142.939295
2026-12-23T05:57:51.1641659Z   type: 'test'
2026-12-23T05:57:51.1641954Z   ...
2026-12-23T05:57:51.3628582Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T05:57:51.3629731Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T05:57:51.3630361Z   ---
2026-12-23T05:57:51.3630771Z   duration_ms: 198.947486
2026-12-23T05:57:51.3631110Z   type: 'test'
2026-12-23T05:57:51.3631333Z   ...
2026-12-23T05:57:51.5376437Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T05:57:51.5377468Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T05:57:51.5378261Z   ---
2026-12-23T05:57:51.5378533Z   duration_ms: 175.013546
2026-12-23T05:57:51.5378789Z   type: 'test'
2026-12-23T05:57:51.5379010Z   ...
2026-12-23T05:57:51.7191058Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T05:57:51.7192233Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T05:57:51.7192906Z   ---
2026-12-23T05:57:51.7193380Z   duration_ms: 181.21248
2026-12-23T05:57:51.7193867Z   type: 'test'
2026-12-23T05:57:51.7194293Z   ...
2026-12-23T05:57:51.9062211Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T05:57:51.9063772Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T05:57:51.9065497Z   ---
2026-12-23T05:57:51.9066153Z   duration_ms: 186.885116
2026-12-23T05:57:51.9066816Z   type: 'test'
2026-12-23T05:57:51.9067489Z   ...
2026-12-23T05:57:52.3648532Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T05:57:52.3651237Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T05:57:52.3652019Z   ---
2026-12-23T05:57:52.3652403Z   duration_ms: 451.787557
2026-12-23T05:57:52.3652887Z   type: 'test'
2026-12-23T05:57:52.3653236Z   ...
2026-12-23T05:57:52.3679609Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T05:57:52.3685581Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T05:57:52.3686326Z   ---
2026-12-23T05:57:52.3686680Z   duration_ms: 0.728641
2026-12-23T05:57:52.3687076Z   type: 'test'
2026-12-23T05:57:52.3687428Z   ...
2026-12-23T05:57:52.3688316Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T05:57:52.3688910Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T05:57:52.3689258Z   ---
2026-12-23T05:57:52.3689594Z   duration_ms: 0.192971
2026-12-23T05:57:52.3690050Z   type: 'test'
2026-12-23T05:57:52.3690411Z   ...
2026-12-23T05:57:52.3691057Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T05:57:52.3692063Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T05:57:52.3692615Z   ---
2026-12-23T05:57:52.3692962Z   duration_ms: 0.21942
2026-12-23T05:57:52.3693379Z   type: 'test'
2026-12-23T05:57:52.3693769Z   ...
2026-12-23T05:57:52.3694520Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T05:57:52.3695616Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T05:57:52.3696348Z   ---
2026-12-23T05:57:52.3696693Z   duration_ms: 0.585222
2026-12-23T05:57:52.3697085Z   type: 'test'
2026-12-23T05:57:52.3697424Z   ...
2026-12-23T05:57:52.3698339Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T05:57:52.3699344Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T05:57:52.3700003Z   ---
2026-12-23T05:57:52.3700350Z   duration_ms: 0.141695
2026-12-23T05:57:52.3700747Z   type: 'test'
2026-12-23T05:57:52.3701094Z   ...
2026-12-23T05:57:52.3702241Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T05:57:52.3703073Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T05:57:52.3703649Z   ---
2026-12-23T05:57:52.3704022Z   duration_ms: 0.209781
2026-12-23T05:57:52.3704433Z   type: 'test'
2026-12-23T05:57:52.3704780Z   ...
2026-12-23T05:57:55.5522951Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:57:55.5524584Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:57:55.5525489Z   ---
2026-12-23T05:57:55.5526003Z   duration_ms: 3187.592542
2026-12-23T05:57:55.5526525Z   type: 'test'
2026-12-23T05:57:55.5527073Z   ...
2026-12-23T05:57:58.5947229Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:57:58.5955274Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:57:58.5956551Z   ---
2026-12-23T05:57:58.5957289Z   duration_ms: 3041.36942
2026-12-23T05:57:58.5958005Z   type: 'test'
2026-12-23T05:57:58.5958620Z   ...
2026-12-23T05:57:58.5959260Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T05:57:58.5960588Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T05:57:58.5961286Z   ---
2026-12-23T05:57:58.5961677Z   duration_ms: 0.714172
2026-12-23T05:57:58.5962114Z   type: 'test'
2026-12-23T05:57:58.5962507Z   ...
2026-12-23T05:58:01.3451467Z # Subtest: functional guarded platform fixture generic
2026-12-23T05:58:01.3453550Z ok 23 - functional guarded platform fixture generic
2026-12-23T05:58:01.3454235Z   ---
2026-12-23T05:58:01.3454713Z   duration_ms: 2750.589163
2026-12-23T05:58:01.3455218Z   type: 'test'
2026-12-23T05:58:01.3455654Z   ...
2026-12-23T05:58:04.0766278Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T05:58:04.0768194Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T05:58:04.0768966Z   ---
2026-12-23T05:58:04.0769298Z   duration_ms: 2731.704177
2026-12-23T05:58:04.0769802Z   type: 'test'
2026-12-23T05:58:04.0770066Z   ...
2026-12-23T05:58:06.8203347Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T05:58:06.8205330Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T05:58:06.8206286Z   ---
2026-12-23T05:58:06.8206612Z   duration_ms: 2743.185084
2026-12-23T05:58:06.8206926Z   type: 'test'
2026-12-23T05:58:06.8207181Z   ...
2026-12-23T05:58:09.5516663Z # Subtest: functional guarded platform fixture Magento
2026-12-23T05:58:09.5517949Z ok 26 - functional guarded platform fixture Magento
2026-12-23T05:58:09.5518779Z   ---
2026-12-23T05:58:09.5519196Z   duration_ms: 2731.561487
2026-12-23T05:58:09.5519773Z   type: 'test'
2026-12-23T05:58:09.5520129Z   ...
2026-12-23T05:58:12.3184577Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T05:58:12.3186343Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T05:58:12.3187100Z   ---
2026-12-23T05:58:12.3202283Z   duration_ms: 2760.677102
2026-12-23T05:58:12.3202816Z   type: 'test'
2026-12-23T05:58:12.3203140Z   ...
2026-12-23T05:58:12.3203660Z # Subtest: financial threshold boundaries after discount
2026-12-23T05:58:12.3204359Z ok 28 - financial threshold boundaries after discount
2026-12-23T05:58:12.3204820Z   ---
2026-12-23T05:58:12.3205122Z   duration_ms: 0.68067
2026-12-23T05:58:12.3205416Z   type: 'test'
2026-12-23T05:58:12.3205630Z   ...
2026-12-23T05:58:12.3206046Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:58:12.3206627Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:58:12.3206993Z   ---
2026-12-23T05:58:12.3207205Z   duration_ms: 0.392943
2026-12-23T05:58:12.3207444Z   type: 'test'
2026-12-23T05:58:12.3207644Z   ...
2026-12-23T05:58:12.3208017Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T05:58:12.3208898Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T05:58:12.3209573Z   ---
2026-12-23T05:58:12.3209780Z   duration_ms: 0.303787
2026-12-23T05:58:12.3210014Z   type: 'test'
2026-12-23T05:58:12.3210224Z   ...
2026-12-23T05:58:12.3210589Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T05:58:12.3211085Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T05:58:12.3211425Z   ---
2026-12-23T05:58:12.3211627Z   duration_ms: 0.188171
2026-12-23T05:58:12.3211855Z   type: 'test'
2026-12-23T05:58:12.3212065Z   ...
2026-12-23T05:58:12.5660023Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:58:12.5661649Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:58:12.5662754Z   ---
2026-12-23T05:58:12.5663402Z   duration_ms: 251.551712
2026-12-23T05:58:12.5663715Z   type: 'test'
2026-12-23T05:58:12.5663945Z   ...
2026-12-23T05:58:13.9369879Z # Subtest: guarded selector recovery approved
2026-12-23T05:58:13.9371415Z ok 33 - guarded selector recovery approved
2026-12-23T05:58:13.9372270Z   ---
2026-12-23T05:58:13.9372851Z   duration_ms: 1371.628972
2026-12-23T05:58:13.9373312Z   type: 'test'
2026-12-23T05:58:13.9373664Z   ...
2026-12-23T05:58:15.2792673Z # Subtest: guarded selector recovery missing
2026-12-23T05:58:15.2793454Z ok 34 - guarded selector recovery missing
2026-12-23T05:58:15.2793961Z   ---
2026-12-23T05:58:15.2794322Z   duration_ms: 1341.274467
2026-12-23T05:58:15.2794747Z   type: 'test'
2026-12-23T05:58:15.2795099Z   ...
2026-12-23T05:58:16.6351823Z # Subtest: guarded selector recovery wrong-path
2026-12-23T05:58:16.6352677Z ok 35 - guarded selector recovery wrong-path
2026-12-23T05:58:16.6353231Z   ---
2026-12-23T05:58:16.6353628Z   duration_ms: 1355.929851
2026-12-23T05:58:16.6354078Z   type: 'test'
2026-12-23T05:58:16.6354458Z   ...
2026-12-23T05:58:17.9687021Z # Subtest: guarded selector recovery ambiguous
2026-12-23T05:58:17.9688955Z ok 36 - guarded selector recovery ambiguous
2026-12-23T05:58:17.9689714Z   ---
2026-12-23T05:58:17.9690148Z   duration_ms: 1333.750563
2026-12-23T05:58:17.9690580Z   type: 'test'
2026-12-23T05:58:17.9690957Z   ...
2026-12-23T05:58:19.3229150Z # Subtest: guarded selector recovery wrong-target
2026-12-23T05:58:19.3231282Z ok 37 - guarded selector recovery wrong-target
2026-12-23T05:58:19.3231667Z   ---
2026-12-23T05:58:19.3231920Z   duration_ms: 1354.144983
2026-12-23T05:58:19.3232436Z   type: 'test'
2026-12-23T05:58:19.3232679Z   ...
2026-12-23T05:58:21.0949846Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T05:58:21.0951322Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T05:58:21.0952214Z   ---
2026-12-23T05:58:21.0952523Z   duration_ms: 1661.323554
2026-12-23T05:58:21.0952896Z   type: 'test'
2026-12-23T05:58:21.0953178Z   ...
2026-12-23T05:58:21.6332036Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:58:21.6333390Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:58:21.6334220Z   ---
2026-12-23T05:58:21.6334465Z   duration_ms: 653.433345
2026-12-23T05:58:21.6334740Z   type: 'test'
2026-12-23T05:58:21.6334966Z   ...
2026-12-23T05:58:21.6565034Z 1..39
2026-12-23T05:58:21.6565571Z # tests 39
2026-12-23T05:58:21.6565969Z # suites 0
2026-12-23T05:58:21.6566384Z # pass 39
2026-12-23T05:58:21.6566774Z # fail 0
2026-12-23T05:58:21.6567161Z # cancelled 0
2026-12-23T05:58:21.6567580Z # skipped 0
2026-12-23T05:58:21.6568637Z # todo 0
2026-12-23T05:58:21.6569503Z # duration_ms 36419.802505
2026-12-23T05:58:21.6679949Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T05:58:21.6680773Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T05:58:21.6722159Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:21.6722465Z ##[endgroup]
2026-12-23T05:58:21.7226895Z TAP version 13
2026-12-23T05:58:22.1953096Z # (node:7402) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:58:22.1957085Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:58:22.2091575Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T05:58:22.2109492Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T05:58:22.2110443Z   ---
2026-12-23T05:58:22.2110974Z   duration_ms: 10.833664
2026-12-23T05:58:22.2111579Z   type: 'test'
2026-12-23T05:58:22.2112112Z   ...
2026-12-23T05:58:22.2113076Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:58:22.2114268Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:58:22.2115014Z   ---
2026-12-23T05:58:22.2115409Z   duration_ms: 1.381437
2026-12-23T05:58:22.2115866Z   type: 'test'
2026-12-23T05:58:22.2116251Z   ...
2026-12-23T05:58:22.2116837Z # Subtest: timeout before commit permits safe retry
2026-12-23T05:58:22.2117641Z ok 3 - timeout before commit permits safe retry
2026-12-23T05:58:22.2118447Z   ---
2026-12-23T05:58:22.2118838Z   duration_ms: 1.087248
2026-12-23T05:58:22.2119290Z   type: 'test'
2026-12-23T05:58:22.2119667Z   ...
2026-12-23T05:58:22.2120349Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T05:58:22.2121325Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T05:58:22.2121966Z   ---
2026-12-23T05:58:22.2122357Z   duration_ms: 0.159468
2026-12-23T05:58:22.2122803Z   type: 'test'
2026-12-23T05:58:22.2123184Z   ...
2026-12-23T05:58:22.2123784Z # Subtest: decline and cancellation never create orders
2026-12-23T05:58:22.2129231Z ok 5 - decline and cancellation never create orders
2026-12-23T05:58:22.2134962Z   ---
2026-12-23T05:58:22.2164859Z   duration_ms: 0.26271
2026-12-23T05:58:22.2178989Z   type: 'test'
2026-12-23T05:58:22.2179368Z   ...
2026-12-23T05:58:22.2180002Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:58:22.2180646Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:58:22.2181056Z   ---
2026-12-23T05:58:22.2181274Z   duration_ms: 8.256976
2026-12-23T05:58:22.2181511Z   type: 'test'
2026-12-23T05:58:22.2181725Z   ...
2026-12-23T05:58:22.7336397Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:58:22.7338008Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:58:22.7339242Z   ---
2026-12-23T05:58:22.7340042Z   duration_ms: 944.422081
2026-12-23T05:58:22.7340613Z   type: 'test'
2026-12-23T05:58:22.7341088Z   ...
2026-12-23T05:58:22.7560897Z 1..7
2026-12-23T05:58:22.7561317Z # tests 7
2026-12-23T05:58:22.7561625Z # suites 0
2026-12-23T05:58:22.7562014Z # pass 7
2026-12-23T05:58:22.7562334Z # fail 0
2026-12-23T05:58:22.7562648Z # cancelled 0
2026-12-23T05:58:22.7563256Z # skipped 0
2026-12-23T05:58:22.7563835Z # todo 0
2026-12-23T05:58:22.7564742Z # duration_ms 1045.804732
2026-12-23T05:58:22.7671467Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T05:58:22.7672175Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T05:58:22.7719876Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:22.7720373Z ##[endgroup]
2026-12-23T05:58:22.8376480Z (node:7482) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:58:22.8377561Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:58:23.6794074Z 
2026-12-23T05:58:23.6809314Z Running 16 tests using 2 workers
2026-12-23T05:58:23.6809704Z 
2026-12-23T05:58:24.2473874Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (60ms)
2026-12-23T05:58:24.2668716Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (63ms)
2026-12-23T05:58:24.2860358Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (27ms)
2026-12-23T05:58:24.3146121Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (22ms)
2026-12-23T05:58:24.3201167Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (43ms)
2026-12-23T05:58:24.3332453Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (10ms)
2026-12-23T05:58:24.3599572Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (19ms)
2026-12-23T05:58:24.3640175Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (31ms)
2026-12-23T05:58:24.3841153Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (17ms)
2026-12-23T05:58:24.9431010Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (478ms)
2026-12-23T05:58:25.0039076Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (494ms)
2026-12-23T05:58:25.3254191Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (375ms)
2026-12-23T05:58:25.5417460Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (522ms)
2026-12-23T05:58:25.7963734Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (459ms)
2026-12-23T05:58:25.9993910Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (451ms)
2026-12-23T05:58:26.1136810Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (311ms)
2026-12-23T05:58:26.1730889Z 
2026-12-23T05:58:26.1735925Z   16 passed (2.7s)
2026-12-23T05:58:26.7908265Z 
2026-12-23T05:58:26.7909063Z Running 16 tests using 2 workers
2026-12-23T05:58:26.7910446Z 
2026-12-23T05:58:27.3901967Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (63ms)
2026-12-23T05:58:27.4290700Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (28ms)
2026-12-23T05:58:27.4350235Z   ✘   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (84ms)
2026-12-23T05:58:27.5121478Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (47ms)
2026-12-23T05:58:28.0610664Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (71ms)
2026-12-23T05:58:28.1662521Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (73ms)
2026-12-23T05:58:28.6536399Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (66ms)
2026-12-23T05:58:28.7323085Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (50ms)
2026-12-23T05:58:28.8541033Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (78ms)
2026-12-23T05:58:29.8930186Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (568ms)
2026-12-23T05:58:30.0275834Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (531ms)
2026-12-23T05:58:30.3190192Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (413ms)
2026-12-23T05:58:30.7005671Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (594ms)
2026-12-23T05:58:30.7398540Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (414ms)
2026-12-23T05:58:31.1529914Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (353ms)
2026-12-23T05:58:31.8104713Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (475ms)
2026-12-23T05:58:31.8838840Z 
2026-12-23T05:58:31.8844435Z 
2026-12-23T05:58:31.8853365Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T05:58:31.8854075Z 
2026-12-23T05:58:31.8854305Z     Error: API-TYPE price
2026-12-23T05:58:31.8854606Z 
2026-12-23T05:58:31.8854942Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:58:31.8855259Z 
2026-12-23T05:58:31.8855415Z     Expected: "number"
2026-12-23T05:58:31.8856283Z     Received: "string"
2026-12-23T05:58:31.8856543Z 
2026-12-23T05:58:31.8856846Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:58:31.8857570Z       38 |             const value=field(body,check.path);
2026-12-23T05:58:31.8858973Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:58:31.8860258Z          |                                                                                                                                            ^
2026-12-23T05:58:31.8861419Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:58:31.8862080Z       41 |           }
2026-12-23T05:58:31.8862361Z       42 |         }
2026-12-23T05:58:31.8863141Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-BUc7Xi/tests/api.spec.ts:39:140
2026-12-23T05:58:31.8863760Z 
2026-12-23T05:58:31.8863891Z     Error: API-VALUE price
2026-12-23T05:58:31.8864096Z 
2026-12-23T05:58:31.8864320Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:58:31.8864680Z 
2026-12-23T05:58:31.8864874Z     Expected: 1200
2026-12-23T05:58:31.8865164Z     Received: "1200"
2026-12-23T05:58:31.8865337Z 
2026-12-23T05:58:31.8865545Z       38 |             const value=field(body,check.path);
2026-12-23T05:58:31.8866349Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:58:31.8867633Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:58:31.8868556Z          |                                                                                             ^
2026-12-23T05:58:31.8868926Z       41 |           }
2026-12-23T05:58:31.8869157Z       42 |         }
2026-12-23T05:58:31.8870189Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:58:31.8871254Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-BUc7Xi/tests/api.spec.ts:40:93
2026-12-23T05:58:31.8871659Z 
2026-12-23T05:58:31.8872659Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T05:58:31.8873091Z 
2026-12-23T05:58:31.8873734Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:31.8874918Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:58:31.8875614Z     Usage:
2026-12-23T05:58:31.8875810Z 
2026-12-23T05:58:31.8877748Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:58:31.8878826Z 
2026-12-23T05:58:31.8879865Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:31.8880380Z 
2026-12-23T05:58:31.8881081Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:58:31.8881849Z 
2026-12-23T05:58:31.8881984Z     Error: API-CONTENT-TYPE
2026-12-23T05:58:31.8882203Z 
2026-12-23T05:58:31.8882353Z     expect(received).toMatch(expected)
2026-12-23T05:58:31.8882558Z 
2026-12-23T05:58:31.8882766Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T05:58:31.8883183Z     Received string:  "application/json-seq"
2026-12-23T05:58:31.8883395Z 
2026-12-23T05:58:31.8883571Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:58:31.8884061Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:58:31.8884743Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:58:31.8885277Z          |                                                 ^
2026-12-23T05:58:31.8885777Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:58:31.8886426Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:58:31.8886943Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:58:31.8887526Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-BUc7Xi/tests/api.spec.ts:34:49
2026-12-23T05:58:31.8887923Z 
2026-12-23T05:58:31.8888739Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:58:31.8889176Z 
2026-12-23T05:58:31.8889601Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:31.8890300Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:58:31.8890779Z     Usage:
2026-12-23T05:58:31.8890900Z 
2026-12-23T05:58:31.8891374Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:58:31.8891804Z 
2026-12-23T05:58:31.8892153Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:31.8892445Z 
2026-12-23T05:58:31.8892838Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T05:58:31.8893195Z 
2026-12-23T05:58:31.8893337Z     Error: API-HEADER X-Stock-Version
2026-12-23T05:58:31.8893534Z 
2026-12-23T05:58:31.8893698Z     expect(received).toContain(expected) // indexOf
2026-12-23T05:58:31.8893928Z 
2026-12-23T05:58:31.8894038Z     Expected substring: "v2"
2026-12-23T05:58:31.8894304Z     Received string:    "v1"
2026-12-23T05:58:31.8894470Z 
2026-12-23T05:58:31.8894845Z       27 |         const headers = r.headers();
2026-12-23T05:58:31.8895285Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:58:31.8895831Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T05:58:31.8896323Z          |                                                                    ^
2026-12-23T05:58:31.8896649Z       30 |         }
2026-12-23T05:58:31.8897086Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T05:58:31.8897605Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:58:31.8898570Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-BUc7Xi/tests/api.spec.ts:29:68
2026-12-23T05:58:31.8898992Z 
2026-12-23T05:58:31.8899450Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T05:58:31.8899956Z 
2026-12-23T05:58:31.8900368Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:31.8901331Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:58:31.8901732Z     Usage:
2026-12-23T05:58:31.8901846Z 
2026-12-23T05:58:31.8902279Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:58:31.8902686Z 
2026-12-23T05:58:31.8903023Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:31.8903313Z 
2026-12-23T05:58:31.8903704Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T05:58:31.8904056Z 
2026-12-23T05:58:31.8904154Z     Error: API-STATUS
2026-12-23T05:58:31.8917635Z 
2026-12-23T05:58:31.8917991Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:58:31.8918606Z 
2026-12-23T05:58:31.8918764Z     Expected: 204
2026-12-23T05:58:31.8919045Z     Received: 200
2026-12-23T05:58:31.8919188Z 
2026-12-23T05:58:31.8919462Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:58:31.8919807Z       24 |         }
2026-12-23T05:58:31.8920173Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:58:31.8920592Z          |                                          ^
2026-12-23T05:58:31.8921217Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:58:31.8921763Z       27 |         const headers = r.headers();
2026-12-23T05:58:31.8922183Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:58:31.8922814Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-BUc7Xi/tests/api.spec.ts:25:42
2026-12-23T05:58:31.8923212Z 
2026-12-23T05:58:31.8923660Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T05:58:31.8924066Z 
2026-12-23T05:58:31.8924501Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:31.8925187Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:58:31.8925591Z     Usage:
2026-12-23T05:58:31.8925711Z 
2026-12-23T05:58:31.8926148Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:58:31.8926562Z 
2026-12-23T05:58:31.8926956Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:31.8927275Z 
2026-12-23T05:58:31.8927693Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T05:58:31.8928263Z 
2026-12-23T05:58:31.8928452Z     Error: API-JSON-PARSE
2026-12-23T05:58:31.8928728Z 
2026-12-23T05:58:31.8929036Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:58:31.8929948Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:58:31.8930759Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:58:31.8931257Z          |                                                           ^
2026-12-23T05:58:31.8931820Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:58:31.8932356Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:58:31.8932752Z       38 |             const value=field(body,check.path);
2026-12-23T05:58:31.8933340Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-BUc7Xi/tests/api.spec.ts:35:59
2026-12-23T05:58:31.8934094Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-BUc7Xi/tests/api.spec.ts:35:24
2026-12-23T05:58:31.8934484Z 
2026-12-23T05:58:31.8934956Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T05:58:31.8935359Z 
2026-12-23T05:58:31.8935762Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:31.8936447Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:58:31.8936856Z     Usage:
2026-12-23T05:58:31.8936979Z 
2026-12-23T05:58:31.8937419Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:58:31.8937839Z 
2026-12-23T05:58:31.8938516Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:31.8938829Z 
2026-12-23T05:58:31.8939240Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T05:58:31.8939603Z 
2026-12-23T05:58:31.8939710Z     Error: API-STATUS
2026-12-23T05:58:31.8939852Z 
2026-12-23T05:58:31.8940044Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:58:31.8940308Z 
2026-12-23T05:58:31.8940403Z     Expected: 404
2026-12-23T05:58:31.8940632Z     Received: 403
2026-12-23T05:58:31.8940770Z 
2026-12-23T05:58:31.8940978Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:58:31.8941280Z       24 |         }
2026-12-23T05:58:31.8941631Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:58:31.8942036Z          |                                          ^
2026-12-23T05:58:31.8942631Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:58:31.8943145Z       27 |         const headers = r.headers();
2026-12-23T05:58:31.8943558Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:58:31.8944180Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-BUc7Xi/tests/api.spec.ts:25:42
2026-12-23T05:58:31.8944575Z 
2026-12-23T05:58:31.8945198Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T05:58:31.8945626Z 
2026-12-23T05:58:31.8946028Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:31.8946721Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:58:31.8947144Z     Usage:
2026-12-23T05:58:31.8947274Z 
2026-12-23T05:58:31.8947732Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:58:31.8948435Z 
2026-12-23T05:58:31.8948801Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:31.8949096Z 
2026-12-23T05:58:31.8949550Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T05:58:31.8949916Z 
2026-12-23T05:58:31.8950053Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T05:58:31.8950231Z 
2026-12-23T05:58:31.8950392Z     expect(received).toHaveLength(expected)
2026-12-23T05:58:31.8950608Z 
2026-12-23T05:58:31.8950710Z     Expected length: 1
2026-12-23T05:58:31.8951119Z     Received length: 2
2026-12-23T05:58:31.8951546Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T05:58:31.8951889Z 
2026-12-23T05:58:31.8952035Z       40 |         const body=await r.json();
2026-12-23T05:58:31.8952449Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T05:58:31.8952984Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T05:58:31.8953452Z          |                                                   ^
2026-12-23T05:58:31.8954165Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T05:58:31.8954777Z       44 |       });
2026-12-23T05:58:31.8955000Z       45 |     }
2026-12-23T05:58:31.8955558Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-BUc7Xi/tests/sandbox.spec.ts:42:51
2026-12-23T05:58:31.8955978Z 
2026-12-23T05:58:31.8956387Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:58:31.8957149Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T05:58:31.8957879Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:31.8958390Z 
2026-12-23T05:58:31.8958789Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:58:31.8959531Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T05:58:31.8960250Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:31.8960533Z 
2026-12-23T05:58:31.8961173Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T05:58:31.8961619Z 
2026-12-23T05:58:31.8962011Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:31.8962735Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:58:31.8963177Z     Usage:
2026-12-23T05:58:31.8963297Z 
2026-12-23T05:58:31.8963784Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:58:31.8964244Z 
2026-12-23T05:58:31.8964582Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:31.8964870Z 
2026-12-23T05:58:31.8965274Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T05:58:31.8965642Z 
2026-12-23T05:58:31.8965777Z     Error: CRM-RECEIPT-MISSING
2026-12-23T05:58:31.8965947Z 
2026-12-23T05:58:31.8966144Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:58:31.8966386Z 
2026-12-23T05:58:31.8966486Z     - Expected  - 6
2026-12-23T05:58:31.8966869Z     + Received  + 1
2026-12-23T05:58:31.8966997Z 
2026-12-23T05:58:31.8967095Z     - Array [
2026-12-23T05:58:31.8967307Z     -   Object {
2026-12-23T05:58:31.8967578Z     -     "email": "qa@example.invalid",
2026-12-23T05:58:31.8967936Z     -     "message": "Synthetic QA fixture message",
2026-12-23T05:58:31.8968509Z     -   },
2026-12-23T05:58:31.8968725Z     - ]
2026-12-23T05:58:31.8968930Z     + Array []
2026-12-23T05:58:31.8969061Z 
2026-12-23T05:58:31.8969255Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T05:58:31.8969651Z       72 |       const body=await r.json();
2026-12-23T05:58:31.8970322Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T05:58:31.8970975Z          |                                                   ^
2026-12-23T05:58:31.8971291Z       74 |     });
2026-12-23T05:58:31.8971508Z       75 |   });
2026-12-23T05:58:31.8971719Z       76 | }
2026-12-23T05:58:31.8972222Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-BUc7Xi/tests/sandbox.spec.ts:73:51
2026-12-23T05:58:31.8972634Z 
2026-12-23T05:58:31.8973051Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:58:31.8973778Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T05:58:31.8974490Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:31.8974785Z 
2026-12-23T05:58:31.8975157Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:58:31.8975828Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T05:58:31.8976514Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:31.8976825Z 
2026-12-23T05:58:31.8977267Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T05:58:31.8977692Z 
2026-12-23T05:58:31.8978362Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:31.8979160Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:58:31.8979585Z     Usage:
2026-12-23T05:58:31.8979701Z 
2026-12-23T05:58:31.8980162Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:58:31.8980594Z 
2026-12-23T05:58:31.8980929Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:31.8981219Z 
2026-12-23T05:58:31.8981312Z   8 failed
2026-12-23T05:58:31.8981811Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T05:58:31.8982721Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:58:31.8983704Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T05:58:31.8984428Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T05:58:31.8985161Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T05:58:31.8985877Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T05:58:31.8986612Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T05:58:31.8987356Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T05:58:31.8987814Z   8 passed (5.1s)
2026-12-23T05:58:32.5038797Z 
2026-12-23T05:58:32.5049584Z Running 16 tests using 2 workers
2026-12-23T05:58:32.5050297Z 
2026-12-23T05:58:33.0947401Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (61ms)
2026-12-23T05:58:33.0950696Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (53ms)
2026-12-23T05:58:33.1460343Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (40ms)
2026-12-23T05:58:33.1827594Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (28ms)
2026-12-23T05:58:33.2004763Z   ✘   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (62ms)
2026-12-23T05:58:33.2049447Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (15ms)
2026-12-23T05:58:33.2317292Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (20ms)
2026-12-23T05:58:33.2643421Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (26ms)
2026-12-23T05:58:33.7780517Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (418ms)
2026-12-23T05:58:33.9941692Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (66ms)
2026-12-23T05:58:34.2024467Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (408ms)
2026-12-23T05:58:34.6120730Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (494ms)
2026-12-23T05:58:34.7550764Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (535ms)
2026-12-23T05:58:35.0812412Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (461ms)
2026-12-23T05:58:35.2335375Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (471ms)
2026-12-23T05:58:35.4125094Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (326ms)
2026-12-23T05:58:35.4822714Z 
2026-12-23T05:58:35.4827914Z 
2026-12-23T05:58:35.4836394Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:58:35.4837531Z 
2026-12-23T05:58:35.4837742Z     Error: API-VALUE items
2026-12-23T05:58:35.4838297Z 
2026-12-23T05:58:35.4838709Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:58:35.4839170Z 
2026-12-23T05:58:35.4839368Z     - Expected  - 1
2026-12-23T05:58:35.4839788Z     + Received  + 1
2026-12-23T05:58:35.4839944Z 
2026-12-23T05:58:35.4840105Z       Array [
2026-12-23T05:58:35.4840489Z         Object {
2026-12-23T05:58:35.4840903Z           "page": 2,
2026-12-23T05:58:35.4841352Z     -     "sku": "T44",
2026-12-23T05:58:35.4841801Z     +     "sku": "T43",
2026-12-23T05:58:35.4842226Z         },
2026-12-23T05:58:35.4842594Z       ]
2026-12-23T05:58:35.4842766Z 
2026-12-23T05:58:35.4843093Z       38 |             const value=field(body,check.path);
2026-12-23T05:58:35.4844538Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:58:35.4846331Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:58:35.4847534Z          |                                                                                             ^
2026-12-23T05:58:35.4848480Z       41 |           }
2026-12-23T05:58:35.4848902Z       42 |         }
2026-12-23T05:58:35.4850317Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:58:35.4852449Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-BUc7Xi/tests/api.spec.ts:40:93
2026-12-23T05:58:35.4852930Z 
2026-12-23T05:58:35.4853747Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:58:35.4854576Z 
2026-12-23T05:58:35.4855267Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:35.4856526Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:58:35.4857312Z     Usage:
2026-12-23T05:58:35.4857534Z 
2026-12-23T05:58:35.4858653Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:58:35.4859504Z 
2026-12-23T05:58:35.4860229Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:35.4860804Z 
2026-12-23T05:58:35.4860974Z   1 failed
2026-12-23T05:58:35.4862030Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:58:35.4862832Z   15 passed (3.0s)
2026-12-23T05:58:35.5010901Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T05:58:35.5180143Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T05:58:35.5181157Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T05:58:35.5235005Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:35.5235312Z ##[endgroup]
2026-12-23T05:58:35.5751208Z TAP version 13
2026-12-23T05:58:35.6187232Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T05:58:35.6194790Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T05:58:35.6195448Z   ---
2026-12-23T05:58:35.6195997Z   duration_ms: 1.177747
2026-12-23T05:58:35.6196598Z   type: 'test'
2026-12-23T05:58:35.6197157Z   ...
2026-12-23T05:58:35.6198751Z # Subtest: API-VALUE price
2026-12-23T05:58:35.6201894Z ok 2 - API-VALUE price
2026-12-23T05:58:35.6208933Z   ---
2026-12-23T05:58:35.6219230Z   duration_ms: 0.403403
2026-12-23T05:58:35.6219772Z   type: 'test'
2026-12-23T05:58:35.6220178Z   ...
2026-12-23T05:58:35.6220590Z # Subtest: ECONNREFUSED
2026-12-23T05:58:35.6221086Z ok 3 - ECONNREFUSED
2026-12-23T05:58:35.6221567Z   ---
2026-12-23T05:58:35.6221939Z   duration_ms: 0.11794
2026-12-23T05:58:35.6223051Z   type: 'test'
2026-12-23T05:58:35.6223455Z   ...
2026-12-23T05:58:35.6223937Z # Subtest: strict mode violation
2026-12-23T05:58:35.6224501Z ok 4 - strict mode violation
2026-12-23T05:58:35.6224972Z   ---
2026-12-23T05:58:35.6225380Z   duration_ms: 0.920828
2026-12-23T05:58:35.6225829Z   type: 'test'
2026-12-23T05:58:35.6226221Z   ...
2026-12-23T05:58:35.6226649Z # Subtest: arbitrary failure
2026-12-23T05:58:35.6227161Z ok 5 - arbitrary failure
2026-12-23T05:58:35.6227600Z   ---
2026-12-23T05:58:35.6227992Z   duration_ms: 0.337169
2026-12-23T05:58:35.6228659Z   type: 'test'
2026-12-23T05:58:35.6229045Z   ...
2026-12-23T05:58:35.6229600Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T05:58:35.6230440Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T05:58:35.6235114Z   ---
2026-12-23T05:58:35.6238947Z   duration_ms: 0.168755
2026-12-23T05:58:35.6239645Z   type: 'test'
2026-12-23T05:58:35.6240052Z   ...
2026-12-23T05:58:35.6240947Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:58:35.6242214Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:58:35.6242988Z   ---
2026-12-23T05:58:35.6243387Z   duration_ms: 1.109781
2026-12-23T05:58:35.6243829Z   type: 'test'
2026-12-23T05:58:35.6244195Z   ...
2026-12-23T05:58:35.6320882Z 1..7
2026-12-23T05:58:35.6321265Z # tests 7
2026-12-23T05:58:35.6321629Z # suites 0
2026-12-23T05:58:35.6321965Z # pass 7
2026-12-23T05:58:35.6322293Z # fail 0
2026-12-23T05:58:35.6322879Z # cancelled 0
2026-12-23T05:58:35.6323463Z # skipped 0
2026-12-23T05:58:35.6323896Z # todo 0
2026-12-23T05:58:35.6324486Z # duration_ms 69.935207
2026-12-23T05:58:35.6422700Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T05:58:35.6423630Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T05:58:35.6463493Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:35.6463799Z ##[endgroup]
2026-12-23T05:58:35.6985769Z TAP version 13
2026-12-23T05:58:36.3319068Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T05:58:36.3325836Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T05:58:36.3326986Z   ---
2026-12-23T05:58:36.3327593Z   duration_ms: 189.17296
2026-12-23T05:58:36.3328484Z   type: 'test'
2026-12-23T05:58:36.3328934Z   ...
2026-12-23T05:58:36.4818666Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T05:58:36.4820118Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T05:58:36.4820639Z   ---
2026-12-23T05:58:36.4820964Z   duration_ms: 149.497236
2026-12-23T05:58:36.4821353Z   type: 'test'
2026-12-23T05:58:36.4821665Z   ...
2026-12-23T05:58:36.6388386Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:58:36.6390718Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:58:36.6391478Z   ---
2026-12-23T05:58:36.6391853Z   duration_ms: 157.689585
2026-12-23T05:58:36.6392271Z   type: 'test'
2026-12-23T05:58:36.6392578Z   ...
2026-12-23T05:58:36.7882249Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:58:36.7883155Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:58:36.7883729Z   ---
2026-12-23T05:58:36.7884209Z   duration_ms: 149.052519
2026-12-23T05:58:36.7884782Z   type: 'test'
2026-12-23T05:58:36.7885283Z   ...
2026-12-23T05:58:36.9278282Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T05:58:36.9279622Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T05:58:36.9280463Z   ---
2026-12-23T05:58:36.9281040Z   duration_ms: 140.241885
2026-12-23T05:58:36.9281857Z   type: 'test'
2026-12-23T05:58:36.9282528Z   ...
2026-12-23T05:58:36.9523737Z 1..5
2026-12-23T05:58:36.9524104Z # tests 5
2026-12-23T05:58:36.9524424Z # suites 0
2026-12-23T05:58:36.9524737Z # pass 5
2026-12-23T05:58:36.9525006Z # fail 0
2026-12-23T05:58:36.9525671Z # cancelled 0
2026-12-23T05:58:36.9526688Z # skipped 0
2026-12-23T05:58:36.9527080Z # todo 0
2026-12-23T05:58:36.9527532Z # duration_ms 1267.566485
2026-12-23T05:58:36.9631388Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T05:58:36.9632308Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T05:58:36.9685773Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:36.9686265Z ##[endgroup]
2026-12-23T05:58:37.0186088Z TAP version 13
2026-12-23T05:58:37.4683361Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T05:58:37.4692278Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T05:58:37.4692937Z   ---
2026-12-23T05:58:37.4693329Z   duration_ms: 1.88141
2026-12-23T05:58:37.4693763Z   type: 'test'
2026-12-23T05:58:37.4694153Z   ...
2026-12-23T05:58:37.4696640Z # Subtest: rejects foreign run and site
2026-12-23T05:58:37.4724887Z ok 2 - rejects foreign run and site
2026-12-23T05:58:37.4725263Z   ---
2026-12-23T05:58:37.4725498Z   duration_ms: 0.352818
2026-12-23T05:58:37.4725780Z   type: 'test'
2026-12-23T05:58:37.4726150Z   ...
2026-12-23T05:58:37.4726794Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T05:58:37.4727599Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T05:58:37.4728325Z   ---
2026-12-23T05:58:37.4728652Z   duration_ms: 0.273641
2026-12-23T05:58:37.4729024Z   type: 'test'
2026-12-23T05:58:37.4729343Z   ...
2026-12-23T05:58:37.7717872Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T05:58:37.7719343Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T05:58:37.7720048Z   ---
2026-12-23T05:58:37.7720439Z   duration_ms: 313.596423
2026-12-23T05:58:37.7720912Z   type: 'test'
2026-12-23T05:58:37.7721294Z   ...
2026-12-23T05:58:37.7932410Z 1..4
2026-12-23T05:58:37.7932916Z # tests 4
2026-12-23T05:58:37.7933774Z # suites 0
2026-12-23T05:58:37.7934207Z # pass 4
2026-12-23T05:58:37.7935120Z # fail 0
2026-12-23T05:58:37.7935629Z # cancelled 0
2026-12-23T05:58:37.7936327Z # skipped 0
2026-12-23T05:58:37.7936916Z # todo 0
2026-12-23T05:58:37.7937629Z # duration_ms 787.207024
2026-12-23T05:58:37.8028818Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T05:58:37.8029434Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T05:58:37.8066777Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:37.8067056Z ##[endgroup]
2026-12-23T05:58:37.8529837Z TAP version 13
2026-12-23T05:58:38.9455427Z # Subtest: Chromium axe and keyboard clean
2026-12-23T05:58:38.9467863Z ok 1 - Chromium axe and keyboard clean
2026-12-23T05:58:38.9470079Z   ---
2026-12-23T05:58:38.9470367Z   duration_ms: 567.028305
2026-12-23T05:58:38.9470686Z   type: 'test'
2026-12-23T05:58:38.9470938Z   ...
2026-12-23T05:58:39.4725863Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T05:58:39.4727452Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T05:58:39.4729814Z   ---
2026-12-23T05:58:39.4730279Z   duration_ms: 527.646
2026-12-23T05:58:39.4730774Z   type: 'test'
2026-12-23T05:58:39.4731204Z   ...
2026-12-23T05:58:39.4989965Z 1..2
2026-12-23T05:58:39.4990366Z # tests 2
2026-12-23T05:58:39.4991864Z # suites 0
2026-12-23T05:58:39.4992640Z # pass 2
2026-12-23T05:58:39.4993447Z # fail 0
2026-12-23T05:58:39.4994150Z # cancelled 0
2026-12-23T05:58:39.4994916Z # skipped 0
2026-12-23T05:58:39.4995619Z # todo 0
2026-12-23T05:58:39.4996385Z # duration_ms 1658.250438
2026-12-23T05:58:39.5089120Z ##[group]Run node --test scripts/check-competitive-performance.test.mjs
2026-12-23T05:58:39.5089752Z [36;1mnode --test scripts/check-competitive-performance.test.mjs[0m
2026-12-23T05:58:39.5126407Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:39.5126694Z ##[endgroup]
2026-12-23T05:58:39.5605515Z TAP version 13
2026-12-23T05:58:40.0239729Z # Subtest: lab median rejects invalid samples and detects regression
2026-12-23T05:58:40.0299335Z ok 1 - lab median rejects invalid samples and detects regression
2026-12-23T05:58:40.0300039Z   ---
2026-12-23T05:58:40.0325207Z   duration_ms: 1.740279
2026-12-23T05:58:40.0325673Z   type: 'test'
2026-12-23T05:58:40.0326049Z   ...
2026-12-23T05:58:41.2473431Z # Subtest: Chromium controlled latency on loopback fixture
2026-12-23T05:58:41.2475974Z ok 2 - Chromium controlled latency on loopback fixture
2026-12-23T05:58:41.2476693Z   ---
2026-12-23T05:58:41.2477168Z   duration_ms: 1239.137498
2026-12-23T05:58:41.2477607Z   type: 'test'
2026-12-23T05:58:41.2478190Z   ...
2026-12-23T05:58:41.2729430Z 1..2
2026-12-23T05:58:41.2730150Z # tests 2
2026-12-23T05:58:41.2731204Z # suites 0
2026-12-23T05:58:41.2732277Z # pass 2
2026-12-23T05:58:41.2732803Z # fail 0
2026-12-23T05:58:41.2734527Z # cancelled 0
2026-12-23T05:58:41.2735059Z # skipped 0
2026-12-23T05:58:41.2735794Z # todo 0
2026-12-23T05:58:41.2736461Z # duration_ms 1724.865457
2026-12-23T05:58:41.2884667Z Post job cleanup.
2026-12-23T05:58:41.4466456Z (node:9292) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:58:41.4467870Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:58:41.4638623Z Post job cleanup.
2026-12-23T05:58:41.5754224Z [command]/usr/bin/git version
2026-12-23T05:58:41.5839561Z git version 2.56.1
2026-12-23T05:58:41.5936796Z Temporarily overriding HOME='/home/runner/work/_temp/473ed40d-328d-401e-b233-506946a1dcbc' before making global git config changes
2026-12-23T05:58:41.5938907Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:58:41.5940786Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:58:41.6021920Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:58:41.6107811Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:58:41.6643499Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:58:41.6681412Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:58:41.7186029Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:58:41.7245339Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:58:41.7726138Z Cleaning up orphan processes
2026-12-23T05:58:41.8122759Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
