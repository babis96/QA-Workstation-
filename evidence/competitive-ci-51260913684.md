2026-12-23T05:56:57.5833279Z Current runner version: '2.338.2'
2026-12-23T05:56:57.5857629Z ##[group]Runner Image Provisioner
2026-12-23T05:56:57.5858465Z Hosted Compute Agent
2026-12-23T05:56:57.5859058Z Version: 20261207.648
2026-12-23T05:56:57.5859718Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T05:56:57.5860456Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T05:56:57.5861455Z Worker ID: {1df5b8a5-ae36-450b-9922-f9344d003e7a}
2026-12-23T05:56:57.5862208Z Region: eastus
2026-12-23T05:56:57.5862738Z Cloud: Azure
2026-12-23T05:56:57.5863287Z ##[endgroup]
2026-12-23T05:56:57.5864697Z ##[group]Operating System
2026-12-23T05:56:57.5865351Z Ubuntu
2026-12-23T05:56:57.5865908Z 26.04.1
2026-12-23T05:56:57.5866450Z LTS
2026-12-23T05:56:57.5867323Z ##[endgroup]
2026-12-23T05:56:57.5867894Z ##[group]Runner Image
2026-12-23T05:56:57.5868472Z Image: ubuntu-26.04
2026-12-23T05:56:57.5869043Z Version: 20261214.36.1
2026-12-23T05:56:57.5870231Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T05:56:57.5872139Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T05:56:57.5873073Z ##[endgroup]
2026-12-23T05:56:57.5874193Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T05:56:57.5876526Z Contents: read
2026-12-23T05:56:57.5877174Z Metadata: read
2026-12-23T05:56:57.5877716Z ##[endgroup]
2026-12-23T05:56:57.5880286Z Secret source: Actions
2026-12-23T05:56:57.5881545Z Cache mode: write
2026-12-23T05:56:57.5882498Z Prepare workflow directory
2026-12-23T05:56:57.6191418Z Prepare all required actions
2026-12-23T05:56:57.6258934Z Getting action download info
2026-12-23T05:56:57.8662112Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T05:56:57.9920756Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T05:56:58.1529359Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T05:56:58.3291767Z Complete job name: dashboard
2026-12-23T05:56:58.4150249Z ##[group]Run actions/checkout@v4
2026-12-23T05:56:58.4151041Z with:
2026-12-23T05:56:58.4151943Z   persist-credentials: false
2026-12-23T05:56:58.4152634Z   repository: babis96/QA-Workstation-
2026-12-23T05:56:58.4156664Z   token: ***
2026-12-23T05:56:58.4157203Z   ssh-strict: true
2026-12-23T05:56:58.4157710Z   ssh-user: git
2026-12-23T05:56:58.4158205Z   clean: true
2026-12-23T05:56:58.4158765Z   sparse-checkout-cone-mode: true
2026-12-23T05:56:58.4159384Z   fetch-depth: 1
2026-12-23T05:56:58.4159915Z   fetch-tags: false
2026-12-23T05:56:58.4160431Z   show-progress: true
2026-12-23T05:56:58.4160950Z   lfs: false
2026-12-23T05:56:58.4161621Z   submodules: false
2026-12-23T05:56:58.4162144Z   set-safe-directory: true
2026-12-23T05:56:58.4162735Z   allow-unsafe-pr-checkout: false
2026-12-23T05:56:58.4163860Z ##[endgroup]
2026-12-23T05:56:58.5209674Z Syncing repository: babis96/QA-Workstation-
2026-12-23T05:56:58.5212830Z ##[group]Getting Git version info
2026-12-23T05:56:58.5214307Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:56:58.5216170Z [command]/usr/bin/git version
2026-12-23T05:56:58.5217041Z git version 2.56.1
2026-12-23T05:56:58.5219605Z ##[endgroup]
2026-12-23T05:56:58.5228477Z Temporarily overriding HOME='/home/runner/work/_temp/0b9a92a4-527b-4e10-b643-97a84196b3ad' before making global git config changes
2026-12-23T05:56:58.5230496Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:56:58.5232733Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:56:58.5288893Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:56:58.5290992Z ##[group]Initializing the repository
2026-12-23T05:56:58.5295983Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:56:58.5399416Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T05:56:58.5401846Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T05:56:58.5403480Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T05:56:58.5404571Z hint: call:
2026-12-23T05:56:58.5405459Z hint:
2026-12-23T05:56:58.5406276Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T05:56:58.5407317Z hint:
2026-12-23T05:56:58.5408432Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T05:56:58.5410102Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T05:56:58.5411744Z hint:
2026-12-23T05:56:58.5412614Z hint: 	git branch -m <name>
2026-12-23T05:56:58.5413549Z hint:
2026-12-23T05:56:58.5414734Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T05:56:58.5417167Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T05:56:58.5422080Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T05:56:58.5474446Z ##[endgroup]
2026-12-23T05:56:58.5475986Z ##[group]Disabling automatic garbage collection
2026-12-23T05:56:58.5477793Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T05:56:58.5507050Z ##[endgroup]
2026-12-23T05:56:58.5508429Z ##[group]Setting up auth
2026-12-23T05:56:58.5513508Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:56:58.5568628Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:56:58.6003731Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:56:58.6042107Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:56:58.6382368Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:56:58.6412044Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:56:58.6631477Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T05:56:58.6667653Z ##[endgroup]
2026-12-23T05:56:58.6669259Z ##[group]Fetching the repository
2026-12-23T05:56:58.6678397Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +8f3fbf6254813d81724e34bcaab7fe326339e599:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:56:59.2126241Z From https://github.com/babis96/QA-Workstation-
2026-12-23T05:56:59.2128209Z  * [new ref]         8f3fbf6254813d81724e34bcaab7fe326339e599 -> origin/design/qa-competitive-advantage
2026-12-23T05:56:59.2148265Z ##[endgroup]
2026-12-23T05:56:59.2149901Z ##[group]Determining the checkout info
2026-12-23T05:56:59.2151699Z ##[endgroup]
2026-12-23T05:56:59.2153017Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T05:56:59.2204744Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T05:56:59.2255694Z ##[group]Checking out the ref
2026-12-23T05:56:59.2259080Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:56:59.2657264Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T05:56:59.2660847Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T05:56:59.2668926Z ##[endgroup]
2026-12-23T05:56:59.2708064Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T05:56:59.2728210Z 8f3fbf6254813d81724e34bcaab7fe326339e599
2026-12-23T05:56:59.2735980Z ##[group]Removing auth
2026-12-23T05:56:59.2739638Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:56:59.2765919Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:56:59.2987360Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:56:59.3005700Z http.https://github.com/.extraheader
2026-12-23T05:56:59.3012178Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T05:56:59.3041802Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:56:59.3250780Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:56:59.3275800Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:56:59.3485740Z ##[endgroup]
2026-12-23T05:56:59.3832422Z ##[group]Run actions/setup-node@v4
2026-12-23T05:56:59.3833769Z with:
2026-12-23T05:56:59.3834770Z   node-version: 22
2026-12-23T05:56:59.3835867Z   always-auth: false
2026-12-23T05:56:59.3836944Z   check-latest: false
2026-12-23T05:56:59.3846151Z   token: ***
2026-12-23T05:56:59.3847270Z ##[endgroup]
2026-12-23T05:56:59.5311825Z (node:2192) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:56:59.5315485Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:56:59.5317400Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T05:56:59.5319827Z ##[group]Environment details
2026-12-23T05:56:59.9226995Z node: v22.24.0
2026-12-23T05:56:59.9227815Z npm: 10.9.9
2026-12-23T05:56:59.9228259Z yarn: 1.22.22
2026-12-23T05:56:59.9229298Z ##[endgroup]
2026-12-23T05:56:59.9356481Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T05:56:59.9357355Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T05:56:59.9394477Z shell: /usr/bin/bash -e {0}
2026-12-23T05:56:59.9394989Z ##[endgroup]
2026-12-23T05:56:59.9880830Z TAP version 13
2026-12-23T05:57:00.2195649Z # Subtest: missing approval never reports coverage
2026-12-23T05:57:00.2198742Z ok 1 - missing approval never reports coverage
2026-12-23T05:57:00.2200091Z   ---
2026-12-23T05:57:00.2200669Z   duration_ms: 41.217558
2026-12-23T05:57:00.2201408Z   type: 'test'
2026-12-23T05:57:00.2202014Z   ...
2026-12-23T05:57:00.2206390Z # Subtest: approved scope retains missing requirements
2026-12-23T05:57:00.2208310Z ok 2 - approved scope retains missing requirements
2026-12-23T05:57:00.2209322Z   ---
2026-12-23T05:57:00.2210089Z   duration_ms: 41.001579
2026-12-23T05:57:00.2210921Z   type: 'test'
2026-12-23T05:57:00.2211970Z   ...
2026-12-23T05:57:00.2213018Z # Subtest: wrong run fails closed
2026-12-23T05:57:00.2213968Z ok 3 - wrong run fails closed
2026-12-23T05:57:00.2214747Z   ---
2026-12-23T05:57:00.2215394Z   duration_ms: 36.345373
2026-12-23T05:57:00.2216100Z   type: 'test'
2026-12-23T05:57:00.2216775Z   ...
2026-12-23T05:57:00.2217633Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T05:57:00.2218687Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T05:57:00.2219549Z   ---
2026-12-23T05:57:00.2220232Z   duration_ms: 39.012526
2026-12-23T05:57:00.2221037Z   type: 'test'
2026-12-23T05:57:00.2222030Z   ...
2026-12-23T05:57:00.2222952Z # Subtest: out of scope fails closed
2026-12-23T05:57:00.2223920Z ok 5 - out of scope fails closed
2026-12-23T05:57:00.2224666Z   ---
2026-12-23T05:57:00.2225371Z   duration_ms: 35.825803
2026-12-23T05:57:00.2226096Z   type: 'test'
2026-12-23T05:57:00.2226868Z   ...
2026-12-23T05:57:00.2290934Z 1..5
2026-12-23T05:57:00.2291933Z # tests 5
2026-12-23T05:57:00.2293132Z # suites 0
2026-12-23T05:57:00.2293517Z # pass 5
2026-12-23T05:57:00.2293861Z # fail 0
2026-12-23T05:57:00.2294227Z # cancelled 0
2026-12-23T05:57:00.2294628Z # skipped 0
2026-12-23T05:57:00.2295053Z # todo 0
2026-12-23T05:57:00.2295441Z # duration_ms 252.868488
2026-12-23T05:57:00.2381596Z ##[group]Run npm ci --ignore-scripts
2026-12-23T05:57:00.2382262Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T05:57:00.2406629Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:00.2407134Z ##[endgroup]
2026-12-23T05:57:01.1488098Z 
2026-12-23T05:57:01.1489053Z added 5 packages, and audited 6 packages in 855ms
2026-12-23T05:57:01.1495875Z 
2026-12-23T05:57:01.1496491Z found 0 vulnerabilities
2026-12-23T05:57:01.1879631Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T05:57:01.1880329Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T05:57:01.1906467Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:01.1906891Z ##[endgroup]
2026-12-23T05:57:01.9553203Z Installing dependencies...
2026-12-23T05:57:01.9635592Z Switching to root user to install dependencies...
2026-12-23T05:57:02.0574166Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:57:02.0957833Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T05:57:02.1317468Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T05:57:02.1493685Z Get:8 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T05:57:02.1865045Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T05:57:02.1893280Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T05:57:02.1923470Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T05:57:02.1979867Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T05:57:02.2102993Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T05:57:02.2222884Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T05:57:02.2280266Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T05:57:02.2283472Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T05:57:02.2311548Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T05:57:02.2356767Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T05:57:02.2375071Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T05:57:02.2385230Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T05:57:02.2393410Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T05:57:02.2442126Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T05:57:02.2904823Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T05:57:02.2939703Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T05:57:02.2952981Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T05:57:02.2969458Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T05:57:02.2978317Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T05:57:05.8011693Z Fetched 6229 kB in 1s (10.1 MB/s)
2026-12-23T05:57:06.5768979Z Reading package lists...
2026-12-23T05:57:06.6019103Z Reading package lists...
2026-12-23T05:57:06.7357729Z Building dependency tree...
2026-12-23T05:57:06.7365586Z Reading state information...
2026-12-23T05:57:06.7715150Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T05:57:06.7716320Z libasound2t64 set to manually installed.
2026-12-23T05:57:06.7717096Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:57:06.7718005Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T05:57:06.7718799Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:57:06.7719562Z libatk1.0-0t64 set to manually installed.
2026-12-23T05:57:06.7720399Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:57:06.7721944Z libatspi2.0-0t64 set to manually installed.
2026-12-23T05:57:06.7723356Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T05:57:06.7723912Z libcairo2 set to manually installed.
2026-12-23T05:57:06.7724710Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T05:57:06.7725598Z libcups2t64 set to manually installed.
2026-12-23T05:57:06.7726433Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T05:57:06.7727270Z libdbus-1-3 set to manually installed.
2026-12-23T05:57:06.7727962Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T05:57:06.7728663Z libdrm2 set to manually installed.
2026-12-23T05:57:06.7729263Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T05:57:06.7730018Z libgbm1 set to manually installed.
2026-12-23T05:57:06.7730728Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T05:57:06.7731676Z libglib2.0-0t64 set to manually installed.
2026-12-23T05:57:06.7732467Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T05:57:06.7733174Z libnspr4 set to manually installed.
2026-12-23T05:57:06.7733928Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T05:57:06.7734649Z libnss3 set to manually installed.
2026-12-23T05:57:06.7735365Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T05:57:06.7736052Z libx11-6 set to manually installed.
2026-12-23T05:57:06.7736740Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T05:57:06.7737449Z libxcb1 set to manually installed.
2026-12-23T05:57:06.7738251Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T05:57:06.7738988Z libxcomposite1 set to manually installed.
2026-12-23T05:57:06.7739705Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T05:57:06.7740405Z libxdamage1 set to manually installed.
2026-12-23T05:57:06.7741287Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T05:57:06.7742101Z libxext6 set to manually installed.
2026-12-23T05:57:06.7742803Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T05:57:06.7743503Z libxfixes3 set to manually installed.
2026-12-23T05:57:06.7744222Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T05:57:06.7744931Z libxkbcommon0 set to manually installed.
2026-12-23T05:57:06.7745730Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T05:57:06.7746412Z libxrandr2 set to manually installed.
2026-12-23T05:57:06.7747131Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T05:57:06.7748050Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T05:57:06.7748961Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T05:57:06.7749722Z libfontconfig1 set to manually installed.
2026-12-23T05:57:06.7750576Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T05:57:06.7751537Z libfreetype6 set to manually installed.
2026-12-23T05:57:06.7752301Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T05:57:06.7753063Z fonts-liberation set to manually installed.
2026-12-23T05:57:06.8227875Z Solving dependencies...
2026-12-23T05:57:06.9184986Z The following additional packages will be installed:
2026-12-23T05:57:06.9190326Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T05:57:06.9197639Z Recommended packages:
2026-12-23T05:57:06.9198318Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T05:57:06.9387301Z The following NEW packages will be installed:
2026-12-23T05:57:06.9388610Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T05:57:06.9393972Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T05:57:06.9394808Z   xfonts-utils
2026-12-23T05:57:06.9399772Z The following packages will be upgraded:
2026-12-23T05:57:06.9404787Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T05:57:06.9577026Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T05:57:06.9577580Z Need to get 22.2 MB of archives.
2026-12-23T05:57:06.9578183Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T05:57:06.9578746Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:57:06.9818880Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T05:57:07.0303978Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T05:57:07.1135931Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T05:57:07.1155019Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T05:57:07.1603478Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T05:57:07.2315552Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T05:57:07.2326687Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T05:57:07.2339311Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T05:57:07.2361412Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T05:57:07.2406459Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T05:57:07.2420087Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T05:57:07.2454650Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T05:57:07.5630291Z Fetched 22.2 MB in 0s (74.1 MB/s)
2026-12-23T05:57:07.5868693Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T05:57:07.6071757Z (Reading database ... 
2026-12-23T05:57:07.6072262Z (Reading database ... 5%
2026-12-23T05:57:07.6072817Z (Reading database ... 10%
2026-12-23T05:57:07.6073300Z (Reading database ... 15%
2026-12-23T05:57:07.6073781Z (Reading database ... 20%
2026-12-23T05:57:07.6074255Z (Reading database ... 25%
2026-12-23T05:57:07.6074647Z (Reading database ... 30%
2026-12-23T05:57:07.6075013Z (Reading database ... 35%
2026-12-23T05:57:07.6075381Z (Reading database ... 40%
2026-12-23T05:57:07.6075721Z (Reading database ... 45%
2026-12-23T05:57:07.6076074Z (Reading database ... 50%
2026-12-23T05:57:07.6772638Z (Reading database ... 55%
2026-12-23T05:57:07.7959569Z (Reading database ... 60%
2026-12-23T05:57:07.8240603Z (Reading database ... 65%
2026-12-23T05:57:07.8523963Z (Reading database ... 70%
2026-12-23T05:57:07.8841331Z (Reading database ... 75%
2026-12-23T05:57:07.9833665Z (Reading database ... 80%
2026-12-23T05:57:08.1809497Z (Reading database ... 85%
2026-12-23T05:57:08.3449919Z (Reading database ... 90%
2026-12-23T05:57:08.5418508Z (Reading database ... 95%
2026-12-23T05:57:08.5419624Z (Reading database ... 100%
2026-12-23T05:57:08.5420502Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T05:57:08.5467286Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T05:57:08.5634020Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:57:08.6724435Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T05:57:08.6856577Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T05:57:08.6946935Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:57:08.7976368Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T05:57:08.8106775Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T05:57:08.8117395Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:57:08.8305602Z Selecting previously unselected package fonts-unifont.
2026-12-23T05:57:08.8435136Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T05:57:08.8444996Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:57:09.0758448Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T05:57:09.0887647Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T05:57:09.1033582Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:57:09.2808680Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:57:09.2859442Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:57:09.3227657Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:57:09.3349777Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:57:09.3714944Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:57:09.3749809Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:57:09.4009660Z Selecting previously unselected package xfonts-encodings.
2026-12-23T05:57:09.4140567Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T05:57:09.4153267Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:57:09.4422510Z Selecting previously unselected package xfonts-utils.
2026-12-23T05:57:09.4553640Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T05:57:09.4566091Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:57:09.4914719Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T05:57:09.5045231Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T05:57:09.5055490Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:57:09.5587627Z Selecting previously unselected package xfonts-scalable.
2026-12-23T05:57:09.5718389Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T05:57:09.5730473Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:57:09.6256441Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:57:09.6289409Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:57:09.6438002Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:57:09.6463419Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:57:09.6490214Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:57:09.6515909Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:57:09.6579749Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T05:57:09.6597741Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:57:09.6626601Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:57:09.6655173Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:57:09.6681967Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:57:09.6743118Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:57:09.7144592Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:57:09.7488840Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:57:09.9797020Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:57:09.9820765Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:57:09.9835668Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:57:10.6220815Z 
2026-12-23T05:57:10.6221735Z Running kernel seems to be up-to-date.
2026-12-23T05:57:10.6222061Z 
2026-12-23T05:57:10.6222680Z Restarting services...
2026-12-23T05:57:10.6296706Z 
2026-12-23T05:57:10.6297336Z Service restarts being deferred:
2026-12-23T05:57:10.6299921Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:57:10.6301354Z 
2026-12-23T05:57:10.6301621Z No containers need to be restarted.
2026-12-23T05:57:10.6301965Z 
2026-12-23T05:57:10.6302333Z No user sessions are running outdated binaries.
2026-12-23T05:57:10.6302625Z 
2026-12-23T05:57:10.6303004Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:57:11.5294919Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T05:57:11.9300430Z |                                                                                |   0% of 207.9 MiB
2026-12-23T05:57:12.0459914Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T05:57:12.1280433Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T05:57:12.1855901Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T05:57:12.2368382Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T05:57:12.2906716Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T05:57:12.3494264Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T05:57:12.4057757Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T05:57:12.4580935Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T05:57:12.5153647Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T05:57:12.5663619Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T05:57:15.5340785Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T05:57:15.5342769Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T05:57:15.8883222Z |                                                                                |   0% of 2.2 MiB
2026-12-23T05:57:15.8922100Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T05:57:15.8961383Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T05:57:15.9037019Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T05:57:15.9057166Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T05:57:15.9074400Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T05:57:15.9092257Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T05:57:15.9112485Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T05:57:15.9165651Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T05:57:15.9177796Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T05:57:15.9188419Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T05:57:15.9916606Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T05:57:15.9924864Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T05:57:16.3813061Z |                                                                                |   0% of 131.6 MiB
2026-12-23T05:57:16.5217938Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T05:57:16.5739487Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T05:57:16.6259200Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T05:57:16.6639906Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T05:57:16.7085350Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T05:57:16.7551732Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T05:57:16.8036689Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T05:57:16.8522089Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T05:57:16.8981650Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T05:57:16.9384466Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T05:57:19.0784381Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T05:57:19.0971000Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T05:57:19.0971799Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T05:57:19.0998063Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:19.0998420Z ##[endgroup]
2026-12-23T05:57:19.1230506Z Reading package lists...
2026-12-23T05:57:19.2747196Z Building dependency tree...
2026-12-23T05:57:19.2752030Z Reading state information...
2026-12-23T05:57:19.3669062Z Solving dependencies...
2026-12-23T05:57:19.4631544Z The following additional packages will be installed:
2026-12-23T05:57:19.4638727Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T05:57:19.4645960Z Suggested packages:
2026-12-23T05:57:19.4646709Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T05:57:19.4647497Z   fonts-arphic-uming fonts-nanum
2026-12-23T05:57:19.4797599Z The following NEW packages will be installed:
2026-12-23T05:57:19.4802385Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T05:57:19.4983206Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T05:57:19.4984202Z Need to get 3607 kB of archives.
2026-12-23T05:57:19.4985334Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T05:57:19.4986246Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:57:19.5548096Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T05:57:19.5954602Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T05:57:19.5985003Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T05:57:19.6195269Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T05:57:19.8739103Z Fetched 3607 kB in 0s (27.1 MB/s)
2026-12-23T05:57:19.9008624Z Selecting previously unselected package poppler-data.
2026-12-23T05:57:19.9039356Z (Reading database ... 
2026-12-23T05:57:19.9040436Z (Reading database ... 5%
2026-12-23T05:57:19.9041248Z (Reading database ... 10%
2026-12-23T05:57:19.9041761Z (Reading database ... 15%
2026-12-23T05:57:19.9042807Z (Reading database ... 20%
2026-12-23T05:57:19.9043359Z (Reading database ... 25%
2026-12-23T05:57:19.9043859Z (Reading database ... 30%
2026-12-23T05:57:19.9044358Z (Reading database ... 35%
2026-12-23T05:57:19.9044811Z (Reading database ... 40%
2026-12-23T05:57:19.9045272Z (Reading database ... 45%
2026-12-23T05:57:19.9045772Z (Reading database ... 50%
2026-12-23T05:57:19.9060810Z (Reading database ... 55%
2026-12-23T05:57:19.9178339Z (Reading database ... 60%
2026-12-23T05:57:19.9198458Z (Reading database ... 65%
2026-12-23T05:57:19.9216716Z (Reading database ... 70%
2026-12-23T05:57:19.9239510Z (Reading database ... 75%
2026-12-23T05:57:19.9295067Z (Reading database ... 80%
2026-12-23T05:57:19.9443539Z (Reading database ... 85%
2026-12-23T05:57:19.9654345Z (Reading database ... 90%
2026-12-23T05:57:19.9755231Z (Reading database ... 95%
2026-12-23T05:57:19.9755669Z (Reading database ... 100%
2026-12-23T05:57:19.9756250Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T05:57:19.9800058Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T05:57:19.9813009Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T05:57:20.1500571Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T05:57:20.1630858Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T05:57:20.1649050Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:57:20.1862193Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T05:57:20.1992915Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:57:20.2003698Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:57:20.2707499Z Selecting previously unselected package poppler-utils.
2026-12-23T05:57:20.2841497Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:57:20.2854462Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:57:20.3408604Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:57:20.3438719Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T05:57:20.3516512Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:57:20.3541655Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:57:20.3570539Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:57:20.3680377Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:57:20.3697125Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:57:20.3709728Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:57:20.8612673Z 
2026-12-23T05:57:20.8613521Z Running kernel seems to be up-to-date.
2026-12-23T05:57:20.8614122Z 
2026-12-23T05:57:20.8614401Z Restarting services...
2026-12-23T05:57:20.8684360Z 
2026-12-23T05:57:20.8685006Z Service restarts being deferred:
2026-12-23T05:57:20.8685864Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:57:20.8686241Z 
2026-12-23T05:57:20.8686793Z No containers need to be restarted.
2026-12-23T05:57:20.8687144Z 
2026-12-23T05:57:20.8687488Z No user sessions are running outdated binaries.
2026-12-23T05:57:20.8687817Z 
2026-12-23T05:57:20.8688170Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:57:21.7064258Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T05:57:21.7064979Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T05:57:21.7090366Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:21.7090734Z env:
2026-12-23T05:57:21.7091428Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T05:57:21.7091866Z ##[endgroup]
2026-12-23T05:57:21.7526030Z TAP version 13
2026-12-23T05:57:22.7550777Z # Subtest: Chromium renders approved coverage
2026-12-23T05:57:22.7566503Z ok 1 - Chromium renders approved coverage
2026-12-23T05:57:22.7567066Z   ---
2026-12-23T05:57:22.7567387Z   duration_ms: 573.979292
2026-12-23T05:57:22.7567768Z   type: 'test'
2026-12-23T05:57:22.7568083Z   ...
2026-12-23T05:57:23.0427963Z # Subtest: Chromium renders unavailable coverage
2026-12-23T05:57:23.0428688Z ok 2 - Chromium renders unavailable coverage
2026-12-23T05:57:23.0429239Z   ---
2026-12-23T05:57:23.0430071Z   duration_ms: 218.930296
2026-12-23T05:57:23.0430461Z   type: 'test'
2026-12-23T05:57:23.0430920Z   ...
2026-12-23T05:57:23.0431599Z # Subtest: financial report rejects foreign site
2026-12-23T05:57:23.0432508Z ok 3 - financial report rejects foreign site
2026-12-23T05:57:23.0433471Z   ---
2026-12-23T05:57:23.0433873Z   duration_ms: 35.609917
2026-12-23T05:57:23.0434386Z   type: 'test'
2026-12-23T05:57:23.0434813Z   ...
2026-12-23T05:57:25.6937979Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T05:57:25.6939112Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T05:57:25.6939885Z   ---
2026-12-23T05:57:25.6940306Z   duration_ms: 843.776469
2026-12-23T05:57:25.6940811Z   type: 'test'
2026-12-23T05:57:25.6941410Z   ...
2026-12-23T05:57:25.6942354Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:57:25.6943650Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:57:25.6944388Z   ---
2026-12-23T05:57:25.6945340Z   duration_ms: 1839.090558
2026-12-23T05:57:25.6945839Z   type: 'test'
2026-12-23T05:57:25.6946565Z   ...
2026-12-23T05:57:27.6372465Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:57:27.6373804Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:57:27.6374573Z   ---
2026-12-23T05:57:27.6375067Z   duration_ms: 1904.251743
2026-12-23T05:57:27.6375557Z   type: 'test'
2026-12-23T05:57:27.6375996Z   ...
2026-12-23T05:57:27.6376608Z # Subtest: evidence report rejects foreign scope
2026-12-23T05:57:27.6377434Z ok 7 - evidence report rejects foreign scope
2026-12-23T05:57:27.6377832Z   ---
2026-12-23T05:57:27.6378150Z   duration_ms: 36.708656
2026-12-23T05:57:27.6378473Z   type: 'test'
2026-12-23T05:57:27.6378777Z   ...
2026-12-23T05:57:30.0832464Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T05:57:30.0833709Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T05:57:30.0834322Z   ---
2026-12-23T05:57:30.0834825Z   duration_ms: 806.487947
2026-12-23T05:57:30.0835274Z   type: 'test'
2026-12-23T05:57:30.0835683Z   ...
2026-12-23T05:57:30.0836454Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T05:57:30.0837410Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T05:57:30.0838065Z   ---
2026-12-23T05:57:30.0838500Z   duration_ms: 860.13667
2026-12-23T05:57:30.0838908Z   type: 'test'
2026-12-23T05:57:30.0839267Z   ...
2026-12-23T05:57:30.0839932Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T05:57:30.0840923Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T05:57:30.0841977Z   ---
2026-12-23T05:57:30.0842349Z   duration_ms: 775.001073
2026-12-23T05:57:30.0842795Z   type: 'test'
2026-12-23T05:57:30.0843160Z   ...
2026-12-23T05:57:32.7665226Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T05:57:32.7670762Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T05:57:32.7671986Z   ---
2026-12-23T05:57:32.7672516Z   duration_ms: 2685.187791
2026-12-23T05:57:32.7672979Z   type: 'test'
2026-12-23T05:57:32.7673450Z   ...
2026-12-23T05:57:35.0675989Z # Subtest: live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:57:35.0677187Z ok 12 - live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:57:35.0677746Z   ---
2026-12-23T05:57:35.0678308Z   duration_ms: 2306.08028
2026-12-23T05:57:35.0678824Z   type: 'test'
2026-12-23T05:57:35.0679415Z   ...
2026-12-23T05:57:41.7267537Z # Subtest: live guarded Chromium performance runner to client PDF
2026-12-23T05:57:41.7268539Z ok 13 - live guarded Chromium performance runner to client PDF
2026-12-23T05:57:41.7269091Z   ---
2026-12-23T05:57:41.7269650Z   duration_ms: 6697.33399
2026-12-23T05:57:41.7270111Z   type: 'test'
2026-12-23T05:57:41.7270604Z   ...
2026-12-23T05:57:41.7401051Z 1..13
2026-12-23T05:57:41.7401901Z # tests 13
2026-12-23T05:57:41.7402446Z # suites 0
2026-12-23T05:57:41.7402818Z # pass 13
2026-12-23T05:57:41.7403186Z # fail 0
2026-12-23T05:57:41.7403521Z # cancelled 0
2026-12-23T05:57:41.7412436Z # skipped 0
2026-12-23T05:57:41.7413049Z # todo 0
2026-12-23T05:57:41.7413512Z # duration_ms 19997.907706
2026-12-23T05:57:41.7516646Z ##[group]Run actions/upload-artifact@v4
2026-12-23T05:57:41.7517091Z with:
2026-12-23T05:57:41.7517474Z   name: synthetic-financial-visual-proof
2026-12-23T05:57:41.7517866Z   path: /tmp/competitive-financial*
2026-12-23T05:57:41.7518355Z   retention-days: 1
2026-12-23T05:57:41.7518681Z   if-no-files-found: error
2026-12-23T05:57:41.7519047Z   compression-level: 6
2026-12-23T05:57:41.7519371Z   overwrite: false
2026-12-23T05:57:41.7519689Z   include-hidden-files: false
2026-12-23T05:57:41.7520043Z ##[endgroup]
2026-12-23T05:57:41.9190410Z (node:4501) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:57:41.9191554Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:57:41.9267897Z With the provided path, there will be 5 files uploaded
2026-12-23T05:57:41.9269153Z Artifact name is valid!
2026-12-23T05:57:41.9269857Z Root directory input is valid!
2026-12-23T05:57:42.1373780Z Beginning upload of artifact content to blob storage
2026-12-23T05:57:42.1758828Z (node:4501) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T05:57:42.2982363Z Uploaded bytes 413105
2026-12-23T05:57:42.3179730Z Finished uploading artifact content to blob storage!
2026-12-23T05:57:42.3181298Z SHA256 digest of uploaded artifact zip is 55ba7fb52f2b0dbdcd469fe54772548c8115b15bb576c9289e4ff5991466a9a5
2026-12-23T05:57:42.3182488Z Finalizing artifact upload
2026-12-23T05:57:42.6509919Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17631309175
2026-12-23T05:57:42.6510993Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 413105 bytes. Artifact ID is 17631309175
2026-12-23T05:57:42.6516892Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51260913684/artifacts/17631309175
2026-12-23T05:57:42.6644661Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T05:57:42.6645331Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T05:57:42.6669618Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:42.6669998Z ##[endgroup]
2026-12-23T05:57:42.7111966Z TAP version 13
2026-12-23T05:57:43.1202994Z # (node:4520) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:57:43.1204251Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:57:45.2074000Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:57:45.2080447Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:57:45.2081593Z   ---
2026-12-23T05:57:45.2082122Z   duration_ms: 2084.995627
2026-12-23T05:57:45.2082639Z   type: 'test'
2026-12-23T05:57:45.2083006Z   ...
2026-12-23T05:57:47.2959553Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T05:57:47.2960978Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T05:57:47.2961762Z   ---
2026-12-23T05:57:47.2962207Z   duration_ms: 2083.939842
2026-12-23T05:57:47.2962582Z   type: 'test'
2026-12-23T05:57:47.2962933Z   ...
2026-12-23T05:57:47.4309561Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T05:57:47.4310997Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T05:57:47.4312507Z   ---
2026-12-23T05:57:47.4312947Z   duration_ms: 143.669847
2026-12-23T05:57:47.4313367Z   type: 'test'
2026-12-23T05:57:47.4313908Z   ...
2026-12-23T05:57:47.5520492Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T05:57:47.5521852Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T05:57:47.5522677Z   ---
2026-12-23T05:57:47.5523308Z   duration_ms: 120.548509
2026-12-23T05:57:47.5523996Z   type: 'test'
2026-12-23T05:57:47.5524543Z   ...
2026-12-23T05:57:47.6760452Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T05:57:47.6761555Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T05:57:47.6762865Z   ---
2026-12-23T05:57:47.6763373Z   duration_ms: 124.362447
2026-12-23T05:57:47.6764030Z   type: 'test'
2026-12-23T05:57:47.6764414Z   ...
2026-12-23T05:57:47.7883912Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T05:57:47.7884792Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T05:57:47.7885559Z   ---
2026-12-23T05:57:47.7886014Z   duration_ms: 112.136152
2026-12-23T05:57:47.7886470Z   type: 'test'
2026-12-23T05:57:47.7886905Z   ...
2026-12-23T05:57:47.9104737Z # Subtest: Chromium adapter generic unknown
2026-12-23T05:57:47.9105696Z ok 7 - Chromium adapter generic unknown
2026-12-23T05:57:47.9106274Z   ---
2026-12-23T05:57:47.9107130Z   duration_ms: 121.556535
2026-12-23T05:57:47.9107610Z   type: 'test'
2026-12-23T05:57:47.9107993Z   ...
2026-12-23T05:57:48.0312675Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T05:57:48.0313757Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T05:57:48.0314389Z   ---
2026-12-23T05:57:48.0314839Z   duration_ms: 120.594939
2026-12-23T05:57:48.0315366Z   type: 'test'
2026-12-23T05:57:48.0315859Z   ...
2026-12-23T05:57:48.2063200Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T05:57:48.2064164Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T05:57:48.2064767Z   ---
2026-12-23T05:57:48.2065094Z   duration_ms: 175.402612
2026-12-23T05:57:48.2065450Z   type: 'test'
2026-12-23T05:57:48.2065813Z   ...
2026-12-23T05:57:48.3583974Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T05:57:48.3585038Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T05:57:48.3585742Z   ---
2026-12-23T05:57:48.3586207Z   duration_ms: 151.452737
2026-12-23T05:57:48.3586713Z   type: 'test'
2026-12-23T05:57:48.3587132Z   ...
2026-12-23T05:57:48.5194926Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T05:57:48.5196014Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T05:57:48.5197227Z   ---
2026-12-23T05:57:48.5197757Z   duration_ms: 161.653484
2026-12-23T05:57:48.5198261Z   type: 'test'
2026-12-23T05:57:48.5198689Z   ...
2026-12-23T05:57:48.6681648Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T05:57:48.6682735Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T05:57:48.6683688Z   ---
2026-12-23T05:57:48.6684183Z   duration_ms: 148.390601
2026-12-23T05:57:48.6684664Z   type: 'test'
2026-12-23T05:57:48.6686212Z   ...
2026-12-23T05:57:48.8301058Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T05:57:48.8302671Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T05:57:48.8303550Z   ---
2026-12-23T05:57:48.8304094Z   duration_ms: 157.376041
2026-12-23T05:57:48.8304705Z   type: 'test'
2026-12-23T05:57:48.8305280Z   ...
2026-12-23T05:57:48.8306140Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T05:57:48.8307865Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T05:57:48.8308535Z   ---
2026-12-23T05:57:48.8309076Z   duration_ms: 0.628878
2026-12-23T05:57:48.8309645Z   type: 'test'
2026-12-23T05:57:48.8310141Z   ...
2026-12-23T05:57:48.8310897Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T05:57:48.8311993Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T05:57:48.8312790Z   ---
2026-12-23T05:57:48.8313320Z   duration_ms: 0.179332
2026-12-23T05:57:48.8313881Z   type: 'test'
2026-12-23T05:57:48.8314473Z   ...
2026-12-23T05:57:48.8315206Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T05:57:48.8316120Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T05:57:48.8316859Z   ---
2026-12-23T05:57:48.8317349Z   duration_ms: 0.140318
2026-12-23T05:57:48.8317943Z   type: 'test'
2026-12-23T05:57:48.8318518Z   ...
2026-12-23T05:57:48.8319293Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T05:57:48.8320340Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T05:57:48.8321378Z   ---
2026-12-23T05:57:48.8321970Z   duration_ms: 0.457956
2026-12-23T05:57:48.8322579Z   type: 'test'
2026-12-23T05:57:48.8323132Z   ...
2026-12-23T05:57:48.8323875Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T05:57:48.8324910Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T05:57:48.8325690Z   ---
2026-12-23T05:57:48.8326258Z   duration_ms: 0.088218
2026-12-23T05:57:48.8326874Z   type: 'test'
2026-12-23T05:57:48.8327772Z   ...
2026-12-23T05:57:48.8328555Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T05:57:48.8329556Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T05:57:48.8330275Z   ---
2026-12-23T05:57:48.8330789Z   duration_ms: 0.119308
2026-12-23T05:57:48.8331543Z   type: 'test'
2026-12-23T05:57:48.8332092Z   ...
2026-12-23T05:57:51.6706910Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:57:51.6708114Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:57:51.6708996Z   ---
2026-12-23T05:57:51.6709348Z   duration_ms: 2840.384542
2026-12-23T05:57:51.6709721Z   type: 'test'
2026-12-23T05:57:51.6710024Z   ...
2026-12-23T05:57:54.2177275Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:57:54.2178545Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:57:54.2179395Z   ---
2026-12-23T05:57:54.2179807Z   duration_ms: 2546.680868
2026-12-23T05:57:54.2180316Z   type: 'test'
2026-12-23T05:57:54.2180692Z   ...
2026-12-23T05:57:54.2181768Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T05:57:54.2182744Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T05:57:54.2183343Z   ---
2026-12-23T05:57:54.2183775Z   duration_ms: 0.573382
2026-12-23T05:57:54.2184261Z   type: 'test'
2026-12-23T05:57:54.2184595Z   ...
2026-12-23T05:57:57.1414315Z # Subtest: functional guarded platform fixture generic
2026-12-23T05:57:57.1415374Z ok 23 - functional guarded platform fixture generic
2026-12-23T05:57:57.1415963Z   ---
2026-12-23T05:57:57.1416388Z   duration_ms: 2923.722379
2026-12-23T05:57:57.1416788Z   type: 'test'
2026-12-23T05:57:57.1417082Z   ...
2026-12-23T05:58:01.2313569Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T05:58:01.2314975Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T05:58:01.2315781Z   ---
2026-12-23T05:58:01.2316434Z   duration_ms: 4089.331797
2026-12-23T05:58:01.2317113Z   type: 'test'
2026-12-23T05:58:01.2317740Z   ...
2026-12-23T05:58:04.0608678Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T05:58:04.0609810Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T05:58:04.0610455Z   ---
2026-12-23T05:58:04.0610897Z   duration_ms: 2828.191912
2026-12-23T05:58:04.0611778Z   type: 'test'
2026-12-23T05:58:04.0612171Z   ...
2026-12-23T05:58:06.6270654Z # Subtest: functional guarded platform fixture Magento
2026-12-23T05:58:06.6272614Z ok 26 - functional guarded platform fixture Magento
2026-12-23T05:58:06.6273247Z   ---
2026-12-23T05:58:06.6273684Z   duration_ms: 2567.395663
2026-12-23T05:58:06.6274266Z   type: 'test'
2026-12-23T05:58:06.6274670Z   ...
2026-12-23T05:58:09.2148609Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T05:58:09.2149761Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T05:58:09.2150738Z   ---
2026-12-23T05:58:09.2151508Z   duration_ms: 2581.438536
2026-12-23T05:58:09.2152114Z   type: 'test'
2026-12-23T05:58:09.2152683Z   ...
2026-12-23T05:58:09.2159117Z # Subtest: financial threshold boundaries after discount
2026-12-23T05:58:09.2160041Z ok 28 - financial threshold boundaries after discount
2026-12-23T05:58:09.2160657Z   ---
2026-12-23T05:58:09.2161217Z   duration_ms: 0.571727
2026-12-23T05:58:09.2161730Z   type: 'test'
2026-12-23T05:58:09.2162127Z   ...
2026-12-23T05:58:09.2162866Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:58:09.2163597Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:58:09.2164038Z   ---
2026-12-23T05:58:09.2164414Z   duration_ms: 0.325024
2026-12-23T05:58:09.2164726Z   type: 'test'
2026-12-23T05:58:09.2165056Z   ...
2026-12-23T05:58:09.2165539Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T05:58:09.2166143Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T05:58:09.2167034Z   ---
2026-12-23T05:58:09.2167560Z   duration_ms: 0.233322
2026-12-23T05:58:09.2167903Z   type: 'test'
2026-12-23T05:58:09.2168198Z   ...
2026-12-23T05:58:09.2168918Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T05:58:09.2169487Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T05:58:09.2169901Z   ---
2026-12-23T05:58:09.2170245Z   duration_ms: 0.132081
2026-12-23T05:58:09.2170551Z   type: 'test'
2026-12-23T05:58:09.2170907Z   ...
2026-12-23T05:58:09.4335261Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:58:09.4336222Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:58:09.4337008Z   ---
2026-12-23T05:58:09.4337353Z   duration_ms: 223.830501
2026-12-23T05:58:09.4337727Z   type: 'test'
2026-12-23T05:58:09.4338086Z   ...
2026-12-23T05:58:10.7090440Z # Subtest: guarded selector recovery approved
2026-12-23T05:58:10.7092476Z ok 33 - guarded selector recovery approved
2026-12-23T05:58:10.7093375Z   ---
2026-12-23T05:58:10.7094017Z   duration_ms: 1275.601967
2026-12-23T05:58:10.7094652Z   type: 'test'
2026-12-23T05:58:10.7095183Z   ...
2026-12-23T05:58:11.9619121Z # Subtest: guarded selector recovery missing
2026-12-23T05:58:11.9620290Z ok 34 - guarded selector recovery missing
2026-12-23T05:58:11.9621233Z   ---
2026-12-23T05:58:11.9621818Z   duration_ms: 1252.953642
2026-12-23T05:58:11.9622530Z   type: 'test'
2026-12-23T05:58:11.9623125Z   ...
2026-12-23T05:58:13.2132883Z # Subtest: guarded selector recovery wrong-path
2026-12-23T05:58:13.2134136Z ok 35 - guarded selector recovery wrong-path
2026-12-23T05:58:13.2134806Z   ---
2026-12-23T05:58:13.2135403Z   duration_ms: 1250.502502
2026-12-23T05:58:13.2136019Z   type: 'test'
2026-12-23T05:58:13.2136555Z   ...
2026-12-23T05:58:14.4696977Z # Subtest: guarded selector recovery ambiguous
2026-12-23T05:58:14.4697959Z ok 36 - guarded selector recovery ambiguous
2026-12-23T05:58:14.4698590Z   ---
2026-12-23T05:58:14.4699089Z   duration_ms: 1256.932648
2026-12-23T05:58:14.4699566Z   type: 'test'
2026-12-23T05:58:14.4699923Z   ...
2026-12-23T05:58:15.7117029Z # Subtest: guarded selector recovery wrong-target
2026-12-23T05:58:15.7118241Z ok 37 - guarded selector recovery wrong-target
2026-12-23T05:58:15.7120187Z   ---
2026-12-23T05:58:15.7121445Z   duration_ms: 1241.653313
2026-12-23T05:58:15.7122225Z   type: 'test'
2026-12-23T05:58:15.7122665Z   ...
2026-12-23T05:58:17.7932106Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T05:58:17.7933252Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T05:58:17.7934216Z   ---
2026-12-23T05:58:17.7934850Z   duration_ms: 1569.32285
2026-12-23T05:58:17.7935414Z   type: 'test'
2026-12-23T05:58:17.7935815Z   ...
2026-12-23T05:58:18.2847665Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:58:18.2849496Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:58:18.2850793Z   ---
2026-12-23T05:58:18.2851351Z   duration_ms: 1006.811393
2026-12-23T05:58:18.2851760Z   type: 'test'
2026-12-23T05:58:18.2852316Z   ...
2026-12-23T05:58:18.3000333Z 1..39
2026-12-23T05:58:18.3000877Z # tests 39
2026-12-23T05:58:18.3001549Z # suites 0
2026-12-23T05:58:18.3002083Z # pass 39
2026-12-23T05:58:18.3002505Z # fail 0
2026-12-23T05:58:18.3002943Z # cancelled 0
2026-12-23T05:58:18.3003419Z # skipped 0
2026-12-23T05:58:18.3003837Z # todo 0
2026-12-23T05:58:18.3004338Z # duration_ms 35599.714543
2026-12-23T05:58:18.3080079Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T05:58:18.3080608Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T05:58:18.3104567Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:18.3104954Z ##[endgroup]
2026-12-23T05:58:18.3518566Z TAP version 13
2026-12-23T05:58:18.7923388Z # (node:7214) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:58:18.7925106Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:58:18.8064386Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T05:58:18.8069567Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T05:58:18.8070741Z   ---
2026-12-23T05:58:18.8071568Z   duration_ms: 12.748837
2026-12-23T05:58:18.8072308Z   type: 'test'
2026-12-23T05:58:18.8073459Z   ...
2026-12-23T05:58:18.8074474Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:58:18.8076356Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:58:18.8077127Z   ---
2026-12-23T05:58:18.8077681Z   duration_ms: 1.112244
2026-12-23T05:58:18.8078161Z   type: 'test'
2026-12-23T05:58:18.8078660Z   ...
2026-12-23T05:58:18.8079406Z # Subtest: timeout before commit permits safe retry
2026-12-23T05:58:18.8081047Z ok 3 - timeout before commit permits safe retry
2026-12-23T05:58:18.8082060Z   ---
2026-12-23T05:58:18.8095965Z   duration_ms: 0.208515
2026-12-23T05:58:18.8098759Z   type: 'test'
2026-12-23T05:58:18.8099256Z   ...
2026-12-23T05:58:18.8100239Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T05:58:18.8101249Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T05:58:18.8101991Z   ---
2026-12-23T05:58:18.8102590Z   duration_ms: 0.195909
2026-12-23T05:58:18.8103190Z   type: 'test'
2026-12-23T05:58:18.8103642Z   ...
2026-12-23T05:58:18.8104223Z # Subtest: decline and cancellation never create orders
2026-12-23T05:58:18.8105032Z ok 5 - decline and cancellation never create orders
2026-12-23T05:58:18.8105579Z   ---
2026-12-23T05:58:18.8105960Z   duration_ms: 0.233546
2026-12-23T05:58:18.8106354Z   type: 'test'
2026-12-23T05:58:18.8106738Z   ...
2026-12-23T05:58:18.8107318Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:58:18.8108142Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:58:18.8108719Z   ---
2026-12-23T05:58:18.8109107Z   duration_ms: 10.336308
2026-12-23T05:58:18.8109479Z   type: 'test'
2026-12-23T05:58:18.8109862Z   ...
2026-12-23T05:58:19.2976556Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:58:19.2977750Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:58:19.2978593Z   ---
2026-12-23T05:58:19.2979142Z   duration_ms: 881.363089
2026-12-23T05:58:19.2979686Z   type: 'test'
2026-12-23T05:58:19.2980258Z   ...
2026-12-23T05:58:19.3141482Z 1..7
2026-12-23T05:58:19.3142015Z # tests 7
2026-12-23T05:58:19.3142512Z # suites 0
2026-12-23T05:58:19.3142879Z # pass 7
2026-12-23T05:58:19.3143308Z # fail 0
2026-12-23T05:58:19.3143678Z # cancelled 0
2026-12-23T05:58:19.3143991Z # skipped 0
2026-12-23T05:58:19.3144333Z # todo 0
2026-12-23T05:58:19.3144670Z # duration_ms 972.631474
2026-12-23T05:58:19.3219415Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T05:58:19.3219866Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T05:58:19.3244439Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:19.3244852Z ##[endgroup]
2026-12-23T05:58:19.3830726Z (node:7294) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:58:19.3831795Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:58:20.1425718Z 
2026-12-23T05:58:20.1426966Z Running 16 tests using 2 workers
2026-12-23T05:58:20.1428695Z 
2026-12-23T05:58:20.6518788Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (58ms)
2026-12-23T05:58:20.6859604Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (54ms)
2026-12-23T05:58:20.6917666Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (27ms)
2026-12-23T05:58:20.7153677Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (25ms)
2026-12-23T05:58:20.7242845Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (32ms)
2026-12-23T05:58:20.7457244Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (19ms)
2026-12-23T05:58:20.7483858Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (17ms)
2026-12-23T05:58:20.7606796Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (14ms)
2026-12-23T05:58:20.7703069Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (16ms)
2026-12-23T05:58:21.2788687Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (443ms)
2026-12-23T05:58:21.2938239Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (437ms)
2026-12-23T05:58:21.6213526Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (336ms)
2026-12-23T05:58:21.7438565Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (442ms)
2026-12-23T05:58:22.0454672Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (416ms)
2026-12-23T05:58:22.1908601Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (440ms)
2026-12-23T05:58:22.3355905Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (284ms)
2026-12-23T05:58:22.3845572Z 
2026-12-23T05:58:22.3850586Z   16 passed (2.4s)
2026-12-23T05:58:22.9065432Z 
2026-12-23T05:58:22.9066747Z Running 16 tests using 2 workers
2026-12-23T05:58:22.9067537Z 
2026-12-23T05:58:23.4213510Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (58ms)
2026-12-23T05:58:23.4543355Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (26ms)
2026-12-23T05:58:23.4660053Z   ✘   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (72ms)
2026-12-23T05:58:23.5247740Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (36ms)
2026-12-23T05:58:24.0239165Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (66ms)
2026-12-23T05:58:24.0955986Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (70ms)
2026-12-23T05:58:24.5503485Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (44ms)
2026-12-23T05:58:24.6134130Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (32ms)
2026-12-23T05:58:24.6584638Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (64ms)
2026-12-23T05:58:25.6232145Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (474ms)
2026-12-23T05:58:25.7302126Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (498ms)
2026-12-23T05:58:25.9933644Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (357ms)
2026-12-23T05:58:26.3667937Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (554ms)
2026-12-23T05:58:26.4354629Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (435ms)
2026-12-23T05:58:26.8764259Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (370ms)
2026-12-23T05:58:27.3894730Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (402ms)
2026-12-23T05:58:27.4515572Z 
2026-12-23T05:58:27.4520851Z 
2026-12-23T05:58:27.4529753Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T05:58:27.4530378Z 
2026-12-23T05:58:27.4530723Z     Error: API-TYPE price
2026-12-23T05:58:27.4531026Z 
2026-12-23T05:58:27.4531611Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:58:27.4531997Z 
2026-12-23T05:58:27.4532224Z     Expected: "number"
2026-12-23T05:58:27.4532907Z     Received: "string"
2026-12-23T05:58:27.4533239Z 
2026-12-23T05:58:27.4533556Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:58:27.4534316Z       38 |             const value=field(body,check.path);
2026-12-23T05:58:27.4535541Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:58:27.4536915Z          |                                                                                                                                            ^
2026-12-23T05:58:27.4538101Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:58:27.4538942Z       41 |           }
2026-12-23T05:58:27.4539365Z       42 |         }
2026-12-23T05:58:27.4540258Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-8tE3Cr/tests/api.spec.ts:39:140
2026-12-23T05:58:27.4540878Z 
2026-12-23T05:58:27.4541230Z     Error: API-VALUE price
2026-12-23T05:58:27.4541552Z 
2026-12-23T05:58:27.4541767Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:58:27.4542067Z 
2026-12-23T05:58:27.4542238Z     Expected: 1200
2026-12-23T05:58:27.4542550Z     Received: "1200"
2026-12-23T05:58:27.4542748Z 
2026-12-23T05:58:27.4542959Z       38 |             const value=field(body,check.path);
2026-12-23T05:58:27.4543804Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:58:27.4544687Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:58:27.4545424Z          |                                                                                             ^
2026-12-23T05:58:27.4545843Z       41 |           }
2026-12-23T05:58:27.4546171Z       42 |         }
2026-12-23T05:58:27.4547355Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:58:27.4549210Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-8tE3Cr/tests/api.spec.ts:40:93
2026-12-23T05:58:27.4549826Z 
2026-12-23T05:58:27.4552554Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T05:58:27.4553020Z 
2026-12-23T05:58:27.4553495Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:27.4554302Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:58:27.4554814Z     Usage:
2026-12-23T05:58:27.4554946Z 
2026-12-23T05:58:27.4555680Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:58:27.4556211Z 
2026-12-23T05:58:27.4556615Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:27.4556905Z 
2026-12-23T05:58:27.4557450Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:58:27.4557850Z 
2026-12-23T05:58:27.4557990Z     Error: API-CONTENT-TYPE
2026-12-23T05:58:27.4558211Z 
2026-12-23T05:58:27.4558398Z     expect(received).toMatch(expected)
2026-12-23T05:58:27.4558676Z 
2026-12-23T05:58:27.4558900Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T05:58:27.4559397Z     Received string:  "application/json-seq"
2026-12-23T05:58:27.4559626Z 
2026-12-23T05:58:27.4559885Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:58:27.4560436Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:58:27.4561344Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:58:27.4561959Z          |                                                 ^
2026-12-23T05:58:27.4562537Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:58:27.4563277Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:58:27.4563844Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:58:27.4564541Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-8tE3Cr/tests/api.spec.ts:34:49
2026-12-23T05:58:27.4565057Z 
2026-12-23T05:58:27.4565691Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:58:27.4566327Z 
2026-12-23T05:58:27.4566850Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:27.4567907Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:58:27.4568562Z     Usage:
2026-12-23T05:58:27.4568793Z 
2026-12-23T05:58:27.4569449Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:58:27.4570008Z 
2026-12-23T05:58:27.4570538Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:27.4570955Z 
2026-12-23T05:58:27.4571784Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T05:58:27.4572323Z 
2026-12-23T05:58:27.4572533Z     Error: API-HEADER X-Stock-Version
2026-12-23T05:58:27.4572946Z 
2026-12-23T05:58:27.4573257Z     expect(received).toContain(expected) // indexOf
2026-12-23T05:58:27.4573672Z 
2026-12-23T05:58:27.4573851Z     Expected substring: "v2"
2026-12-23T05:58:27.4574390Z     Received string:    "v1"
2026-12-23T05:58:27.4574665Z 
2026-12-23T05:58:27.4575131Z       27 |         const headers = r.headers();
2026-12-23T05:58:27.4575811Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:58:27.4576641Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T05:58:27.4577402Z          |                                                                    ^
2026-12-23T05:58:27.4577883Z       30 |         }
2026-12-23T05:58:27.4578602Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T05:58:27.4579324Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:58:27.4580146Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-8tE3Cr/tests/api.spec.ts:29:68
2026-12-23T05:58:27.4580729Z 
2026-12-23T05:58:27.4581510Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T05:58:27.4582251Z 
2026-12-23T05:58:27.4582871Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:27.4584046Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:58:27.4584633Z     Usage:
2026-12-23T05:58:27.4584924Z 
2026-12-23T05:58:27.4585523Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:58:27.4586037Z 
2026-12-23T05:58:27.4586517Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:27.4586940Z 
2026-12-23T05:58:27.4587589Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T05:58:27.4588133Z 
2026-12-23T05:58:27.4588348Z     Error: API-STATUS
2026-12-23T05:58:27.4588605Z 
2026-12-23T05:58:27.4588925Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:58:27.4589401Z 
2026-12-23T05:58:27.4589605Z     Expected: 204
2026-12-23T05:58:27.4590028Z     Received: 200
2026-12-23T05:58:27.4590307Z 
2026-12-23T05:58:27.4590618Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:58:27.4591297Z       24 |         }
2026-12-23T05:58:27.4591896Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:58:27.4592545Z          |                                          ^
2026-12-23T05:58:27.4593505Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:58:27.4594317Z       27 |         const headers = r.headers();
2026-12-23T05:58:27.4594957Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:58:27.4595877Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-8tE3Cr/tests/api.spec.ts:25:42
2026-12-23T05:58:27.4596434Z 
2026-12-23T05:58:27.4596979Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T05:58:27.4597555Z 
2026-12-23T05:58:27.4598243Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:27.4599238Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:58:27.4599915Z     Usage:
2026-12-23T05:58:27.4600112Z 
2026-12-23T05:58:27.4600694Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:58:27.4601399Z 
2026-12-23T05:58:27.4601848Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:27.4602258Z 
2026-12-23T05:58:27.4602891Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T05:58:27.4603434Z 
2026-12-23T05:58:27.4603613Z     Error: API-JSON-PARSE
2026-12-23T05:58:27.4603913Z 
2026-12-23T05:58:27.4604406Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:58:27.4605551Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:58:27.4607167Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:58:27.4753866Z          |                                                           ^
2026-12-23T05:58:27.4754775Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:58:27.4755548Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:58:27.4756085Z       38 |             const value=field(body,check.path);
2026-12-23T05:58:27.4756653Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-8tE3Cr/tests/api.spec.ts:35:59
2026-12-23T05:58:27.4757347Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-8tE3Cr/tests/api.spec.ts:35:24
2026-12-23T05:58:27.4757703Z 
2026-12-23T05:58:27.4758294Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T05:58:27.4758670Z 
2026-12-23T05:58:27.4759057Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:27.4759716Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:58:27.4760108Z     Usage:
2026-12-23T05:58:27.4760242Z 
2026-12-23T05:58:27.4760694Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:58:27.4761259Z 
2026-12-23T05:58:27.4761707Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:27.4762157Z 
2026-12-23T05:58:27.4762656Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T05:58:27.4762998Z 
2026-12-23T05:58:27.4763116Z     Error: API-STATUS
2026-12-23T05:58:27.4763264Z 
2026-12-23T05:58:27.4763466Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:58:27.4763729Z 
2026-12-23T05:58:27.4763831Z     Expected: 404
2026-12-23T05:58:27.4764073Z     Received: 403
2026-12-23T05:58:27.4764216Z 
2026-12-23T05:58:27.4764432Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:58:27.4764731Z       24 |         }
2026-12-23T05:58:27.4765086Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:58:27.4765478Z          |                                          ^
2026-12-23T05:58:27.4766045Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:58:27.4766528Z       27 |         const headers = r.headers();
2026-12-23T05:58:27.4766921Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:58:27.4767495Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-8tE3Cr/tests/api.spec.ts:25:42
2026-12-23T05:58:27.4767864Z 
2026-12-23T05:58:27.4768510Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T05:58:27.4768891Z 
2026-12-23T05:58:27.4769275Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:27.4769922Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:58:27.4770322Z     Usage:
2026-12-23T05:58:27.4770449Z 
2026-12-23T05:58:27.4770874Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:58:27.4771655Z 
2026-12-23T05:58:27.4772013Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:27.4772287Z 
2026-12-23T05:58:27.4772668Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T05:58:27.4773008Z 
2026-12-23T05:58:27.4773151Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T05:58:27.4773322Z 
2026-12-23T05:58:27.4773496Z     expect(received).toHaveLength(expected)
2026-12-23T05:58:27.4773701Z 
2026-12-23T05:58:27.4773802Z     Expected length: 1
2026-12-23T05:58:27.4774158Z     Received length: 2
2026-12-23T05:58:27.4774583Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T05:58:27.4774897Z 
2026-12-23T05:58:27.4775039Z       40 |         const body=await r.json();
2026-12-23T05:58:27.4775444Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T05:58:27.4775933Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T05:58:27.4776363Z          |                                                   ^
2026-12-23T05:58:27.4777026Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T05:58:27.4777620Z       44 |       });
2026-12-23T05:58:27.4777887Z       45 |     }
2026-12-23T05:58:27.4778378Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-8tE3Cr/tests/sandbox.spec.ts:42:51
2026-12-23T05:58:27.4778756Z 
2026-12-23T05:58:27.4779150Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:58:27.4779864Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T05:58:27.4780560Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:27.4780829Z 
2026-12-23T05:58:27.4781415Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:58:27.4782096Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T05:58:27.4782791Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:27.4783071Z 
2026-12-23T05:58:27.4783678Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T05:58:27.4784071Z 
2026-12-23T05:58:27.4784466Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:27.4785130Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:58:27.4785550Z     Usage:
2026-12-23T05:58:27.4785665Z 
2026-12-23T05:58:27.4786129Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:58:27.4786542Z 
2026-12-23T05:58:27.4786885Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:27.4787142Z 
2026-12-23T05:58:27.4787519Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T05:58:27.4787839Z 
2026-12-23T05:58:27.4787968Z     Error: CRM-RECEIPT-MISSING
2026-12-23T05:58:27.4788143Z 
2026-12-23T05:58:27.4788342Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:58:27.4788562Z 
2026-12-23T05:58:27.4788673Z     - Expected  - 6
2026-12-23T05:58:27.4788989Z     + Received  + 1
2026-12-23T05:58:27.4789132Z 
2026-12-23T05:58:27.4789228Z     - Array [
2026-12-23T05:58:27.4789441Z     -   Object {
2026-12-23T05:58:27.4789707Z     -     "email": "qa@example.invalid",
2026-12-23T05:58:27.4790062Z     -     "message": "Synthetic QA fixture message",
2026-12-23T05:58:27.4790353Z     -   },
2026-12-23T05:58:27.4790558Z     - ]
2026-12-23T05:58:27.4790773Z     + Array []
2026-12-23T05:58:27.4790894Z 
2026-12-23T05:58:27.4791220Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T05:58:27.4791803Z       72 |       const body=await r.json();
2026-12-23T05:58:27.4792441Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T05:58:27.4793037Z          |                                                   ^
2026-12-23T05:58:27.4793331Z       74 |     });
2026-12-23T05:58:27.4793563Z       75 |   });
2026-12-23T05:58:27.4793782Z       76 | }
2026-12-23T05:58:27.4794249Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-8tE3Cr/tests/sandbox.spec.ts:73:51
2026-12-23T05:58:27.4794624Z 
2026-12-23T05:58:27.4795023Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:58:27.4795702Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T05:58:27.4796368Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:27.4796634Z 
2026-12-23T05:58:27.4796992Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:58:27.4797602Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T05:58:27.4798258Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:27.4798513Z 
2026-12-23T05:58:27.4798914Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T05:58:27.4799296Z 
2026-12-23T05:58:27.4799659Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:27.4800292Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:58:27.4800676Z     Usage:
2026-12-23T05:58:27.4800800Z 
2026-12-23T05:58:27.4801396Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:58:27.4801790Z 
2026-12-23T05:58:27.4802143Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:27.4802405Z 
2026-12-23T05:58:27.4802493Z   8 failed
2026-12-23T05:58:27.4802991Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T05:58:27.4803762Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:58:27.4804539Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T05:58:27.4805216Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T05:58:27.4805876Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T05:58:27.4806547Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T05:58:27.4807223Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T05:58:27.4807900Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T05:58:27.4808333Z   8 passed (4.6s)
2026-12-23T05:58:27.9987533Z 
2026-12-23T05:58:28.0003016Z Running 16 tests using 2 workers
2026-12-23T05:58:28.0003581Z 
2026-12-23T05:58:28.4893989Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (43ms)
2026-12-23T05:58:28.5123059Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (54ms)
2026-12-23T05:58:28.5243238Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (26ms)
2026-12-23T05:58:28.5557521Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (23ms)
2026-12-23T05:58:28.5788050Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (18ms)
2026-12-23T05:58:28.5969727Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (52ms)
2026-12-23T05:58:28.6017610Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (18ms)
2026-12-23T05:58:28.6201444Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (12ms)
2026-12-23T05:58:29.1071671Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (397ms)
2026-12-23T05:58:29.2268211Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (49ms)
2026-12-23T05:58:29.4733188Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (362ms)
2026-12-23T05:58:29.7603165Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (445ms)
2026-12-23T05:58:29.9245926Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (441ms)
2026-12-23T05:58:30.1995504Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (432ms)
2026-12-23T05:58:30.3678147Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (438ms)
2026-12-23T05:58:30.4888132Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (281ms)
2026-12-23T05:58:30.5600125Z 
2026-12-23T05:58:30.5604505Z 
2026-12-23T05:58:30.5611869Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:58:30.5612621Z 
2026-12-23T05:58:30.5612829Z     Error: API-VALUE items
2026-12-23T05:58:30.5613068Z 
2026-12-23T05:58:30.5613354Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:58:30.5613710Z 
2026-12-23T05:58:30.5613860Z     - Expected  - 1
2026-12-23T05:58:30.5614209Z     + Received  + 1
2026-12-23T05:58:30.5614372Z 
2026-12-23T05:58:30.5614530Z       Array [
2026-12-23T05:58:30.5614844Z         Object {
2026-12-23T05:58:30.5615082Z           "page": 2,
2026-12-23T05:58:30.5615435Z     -     "sku": "T44",
2026-12-23T05:58:30.5615679Z     +     "sku": "T43",
2026-12-23T05:58:30.5615908Z         },
2026-12-23T05:58:30.5616127Z       ]
2026-12-23T05:58:30.5616237Z 
2026-12-23T05:58:30.5616427Z       38 |             const value=field(body,check.path);
2026-12-23T05:58:30.5617167Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:58:30.5618041Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:58:30.5618633Z          |                                                                                             ^
2026-12-23T05:58:30.5618967Z       41 |           }
2026-12-23T05:58:30.5619194Z       42 |         }
2026-12-23T05:58:30.5619973Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:58:30.5621163Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-8tE3Cr/tests/api.spec.ts:40:93
2026-12-23T05:58:30.5621797Z 
2026-12-23T05:58:30.5622634Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:58:30.5623493Z 
2026-12-23T05:58:30.5624147Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:30.5625127Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:58:30.5625691Z     Usage:
2026-12-23T05:58:30.5625855Z 
2026-12-23T05:58:30.5626547Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:58:30.5627170Z 
2026-12-23T05:58:30.5627684Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:30.5628154Z 
2026-12-23T05:58:30.5628289Z   1 failed
2026-12-23T05:58:30.5629072Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:58:30.5629783Z   15 passed (2.6s)
2026-12-23T05:58:30.5730068Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T05:58:30.5888795Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T05:58:30.5889341Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T05:58:30.5912724Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:30.5913011Z ##[endgroup]
2026-12-23T05:58:30.6344838Z TAP version 13
2026-12-23T05:58:30.6737165Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T05:58:30.6741547Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T05:58:30.6743346Z   ---
2026-12-23T05:58:30.6743889Z   duration_ms: 0.971567
2026-12-23T05:58:30.6744525Z   type: 'test'
2026-12-23T05:58:30.6744997Z   ...
2026-12-23T05:58:30.6745492Z # Subtest: API-VALUE price
2026-12-23T05:58:30.6747106Z ok 2 - API-VALUE price
2026-12-23T05:58:30.6748515Z   ---
2026-12-23T05:58:30.6748802Z   duration_ms: 0.359402
2026-12-23T05:58:30.6749149Z   type: 'test'
2026-12-23T05:58:30.6749581Z   ...
2026-12-23T05:58:30.6753606Z # Subtest: ECONNREFUSED
2026-12-23T05:58:30.6754872Z ok 3 - ECONNREFUSED
2026-12-23T05:58:30.6755520Z   ---
2026-12-23T05:58:30.6755829Z   duration_ms: 0.095243
2026-12-23T05:58:30.6756637Z   type: 'test'
2026-12-23T05:58:30.6757056Z   ...
2026-12-23T05:58:30.6757528Z # Subtest: strict mode violation
2026-12-23T05:58:30.6758067Z ok 4 - strict mode violation
2026-12-23T05:58:30.6758539Z   ---
2026-12-23T05:58:30.6758937Z   duration_ms: 0.918633
2026-12-23T05:58:30.6759395Z   type: 'test'
2026-12-23T05:58:30.6759816Z   ...
2026-12-23T05:58:30.6760265Z # Subtest: arbitrary failure
2026-12-23T05:58:30.6760715Z ok 5 - arbitrary failure
2026-12-23T05:58:30.6761642Z   ---
2026-12-23T05:58:30.6761971Z   duration_ms: 0.28645
2026-12-23T05:58:30.6762309Z   type: 'test'
2026-12-23T05:58:30.6762617Z   ...
2026-12-23T05:58:30.6763091Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T05:58:30.6769721Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T05:58:30.6770332Z   ---
2026-12-23T05:58:30.6770862Z   duration_ms: 0.177075
2026-12-23T05:58:30.6771843Z   type: 'test'
2026-12-23T05:58:30.6772321Z   ...
2026-12-23T05:58:30.6773158Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:58:30.6774307Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:58:30.6775062Z   ---
2026-12-23T05:58:30.6775520Z   duration_ms: 0.966032
2026-12-23T05:58:30.6775988Z   type: 'test'
2026-12-23T05:58:30.6776434Z   ...
2026-12-23T05:58:30.6839075Z 1..7
2026-12-23T05:58:30.6839394Z # tests 7
2026-12-23T05:58:30.6839690Z # suites 0
2026-12-23T05:58:30.6839967Z # pass 7
2026-12-23T05:58:30.6840227Z # fail 0
2026-12-23T05:58:30.6840490Z # cancelled 0
2026-12-23T05:58:30.6840787Z # skipped 0
2026-12-23T05:58:30.6841374Z # todo 0
2026-12-23T05:58:30.6842037Z # duration_ms 59.846453
2026-12-23T05:58:30.6918926Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T05:58:30.6919771Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T05:58:30.6953340Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:30.6953746Z ##[endgroup]
2026-12-23T05:58:30.7395355Z TAP version 13
2026-12-23T05:58:31.2996507Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T05:58:31.2997075Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T05:58:31.2997496Z   ---
2026-12-23T05:58:31.2997868Z   duration_ms: 162.816848
2026-12-23T05:58:31.2998346Z   type: 'test'
2026-12-23T05:58:31.2998743Z   ...
2026-12-23T05:58:31.4307360Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T05:58:31.4310414Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T05:58:31.4311020Z   ---
2026-12-23T05:58:31.4311614Z   duration_ms: 132.342741
2026-12-23T05:58:31.4312055Z   type: 'test'
2026-12-23T05:58:31.4312472Z   ...
2026-12-23T05:58:31.5797031Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:58:31.5798204Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:58:31.5800346Z   ---
2026-12-23T05:58:31.5800885Z   duration_ms: 148.77548
2026-12-23T05:58:31.5801865Z   type: 'test'
2026-12-23T05:58:31.5802238Z   ...
2026-12-23T05:58:31.7054189Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:58:31.7055215Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:58:31.7055998Z   ---
2026-12-23T05:58:31.7056328Z   duration_ms: 126.110671
2026-12-23T05:58:31.7056673Z   type: 'test'
2026-12-23T05:58:31.7056958Z   ...
2026-12-23T05:58:31.8193515Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T05:58:31.8215626Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T05:58:31.8221937Z   ---
2026-12-23T05:58:31.8222481Z   duration_ms: 111.011271
2026-12-23T05:58:31.8223047Z   type: 'test'
2026-12-23T05:58:31.8223472Z   ...
2026-12-23T05:58:31.8351907Z 1..5
2026-12-23T05:58:31.8352268Z # tests 5
2026-12-23T05:58:31.8352555Z # suites 0
2026-12-23T05:58:31.8352826Z # pass 5
2026-12-23T05:58:31.8353106Z # fail 0
2026-12-23T05:58:31.8353370Z # cancelled 0
2026-12-23T05:58:31.8353981Z # skipped 0
2026-12-23T05:58:31.8354243Z # todo 0
2026-12-23T05:58:31.8354492Z # duration_ms 1106.110543
2026-12-23T05:58:31.8428758Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T05:58:31.8429535Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T05:58:31.8457156Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:31.8457461Z ##[endgroup]
2026-12-23T05:58:31.8912777Z TAP version 13
2026-12-23T05:58:32.2977645Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T05:58:32.3023015Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T05:58:32.3030053Z   ---
2026-12-23T05:58:32.3030594Z   duration_ms: 1.472661
2026-12-23T05:58:32.3031501Z   type: 'test'
2026-12-23T05:58:32.3032278Z   ...
2026-12-23T05:58:32.3032778Z # Subtest: rejects foreign run and site
2026-12-23T05:58:32.3033375Z ok 2 - rejects foreign run and site
2026-12-23T05:58:32.3033856Z   ---
2026-12-23T05:58:32.3034594Z   duration_ms: 0.301888
2026-12-23T05:58:32.3035098Z   type: 'test'
2026-12-23T05:58:32.3035779Z   ...
2026-12-23T05:58:32.3036472Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T05:58:32.3037355Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T05:58:32.3037950Z   ---
2026-12-23T05:58:32.3038351Z   duration_ms: 0.193988
2026-12-23T05:58:32.3038784Z   type: 'test'
2026-12-23T05:58:32.3039173Z   ...
2026-12-23T05:58:32.8158455Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T05:58:32.8159576Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T05:58:32.8160063Z   ---
2026-12-23T05:58:32.8160512Z   duration_ms: 528.776892
2026-12-23T05:58:32.8161037Z   type: 'test'
2026-12-23T05:58:32.8161607Z   ...
2026-12-23T05:58:32.8316943Z 1..4
2026-12-23T05:58:32.8317427Z # tests 4
2026-12-23T05:58:32.8317744Z # suites 0
2026-12-23T05:58:32.8318563Z # pass 4
2026-12-23T05:58:32.8318945Z # fail 0
2026-12-23T05:58:32.8319264Z # cancelled 0
2026-12-23T05:58:32.8319639Z # skipped 0
2026-12-23T05:58:32.8319954Z # todo 0
2026-12-23T05:58:32.8320316Z # duration_ms 951.308681
2026-12-23T05:58:32.8404985Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T05:58:32.8405844Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T05:58:32.8439440Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:32.8439862Z ##[endgroup]
2026-12-23T05:58:32.8888476Z TAP version 13
2026-12-23T05:58:33.8744014Z # Subtest: Chromium axe and keyboard clean
2026-12-23T05:58:33.8751732Z ok 1 - Chromium axe and keyboard clean
2026-12-23T05:58:33.8753369Z   ---
2026-12-23T05:58:33.8753690Z   duration_ms: 516.707913
2026-12-23T05:58:33.8754048Z   type: 'test'
2026-12-23T05:58:33.8754345Z   ...
2026-12-23T05:58:34.3463794Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T05:58:34.3464731Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T05:58:34.3465398Z   ---
2026-12-23T05:58:34.3470572Z   duration_ms: 472.512649
2026-12-23T05:58:34.3470953Z   type: 'test'
2026-12-23T05:58:34.3471366Z   ...
2026-12-23T05:58:34.3629325Z 1..2
2026-12-23T05:58:34.3630060Z # tests 2
2026-12-23T05:58:34.3630438Z # suites 0
2026-12-23T05:58:34.3630943Z # pass 2
2026-12-23T05:58:34.3632309Z # fail 0
2026-12-23T05:58:34.3632814Z # cancelled 0
2026-12-23T05:58:34.3633125Z # skipped 0
2026-12-23T05:58:34.3633591Z # todo 0
2026-12-23T05:58:34.3634228Z # duration_ms 1484.902605
2026-12-23T05:58:34.3701755Z ##[group]Run node --test scripts/check-competitive-performance.test.mjs
2026-12-23T05:58:34.3702323Z [36;1mnode --test scripts/check-competitive-performance.test.mjs[0m
2026-12-23T05:58:34.3726375Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:34.3726675Z ##[endgroup]
2026-12-23T05:58:34.4154356Z TAP version 13
2026-12-23T05:58:34.8532922Z # Subtest: lab median rejects invalid samples and detects regression
2026-12-23T05:58:34.8542130Z ok 1 - lab median rejects invalid samples and detects regression
2026-12-23T05:58:34.8591786Z   ---
2026-12-23T05:58:34.8592524Z   duration_ms: 1.448366
2026-12-23T05:58:34.8592931Z   type: 'test'
2026-12-23T05:58:34.8593159Z   ...
2026-12-23T05:58:36.0160787Z # Subtest: Chromium controlled latency on loopback fixture
2026-12-23T05:58:36.0162306Z ok 2 - Chromium controlled latency on loopback fixture
2026-12-23T05:58:36.0163128Z   ---
2026-12-23T05:58:36.0164013Z   duration_ms: 1183.21218
2026-12-23T05:58:36.0164460Z   type: 'test'
2026-12-23T05:58:36.0164839Z   ...
2026-12-23T05:58:36.0336019Z 1..2
2026-12-23T05:58:36.0336392Z # tests 2
2026-12-23T05:58:36.0336718Z # suites 0
2026-12-23T05:58:36.0338473Z # pass 2
2026-12-23T05:58:36.0338802Z # fail 0
2026-12-23T05:58:36.0339088Z # cancelled 0
2026-12-23T05:58:36.0339418Z # skipped 0
2026-12-23T05:58:36.0339709Z # todo 0
2026-12-23T05:58:36.0340040Z # duration_ms 1628.37794
2026-12-23T05:58:36.0462808Z Post job cleanup.
2026-12-23T05:58:36.1710270Z (node:9082) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:58:36.1711047Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:58:36.1908233Z Post job cleanup.
2026-12-23T05:58:36.2843584Z [command]/usr/bin/git version
2026-12-23T05:58:36.2886514Z git version 2.56.1
2026-12-23T05:58:36.2920824Z Temporarily overriding HOME='/home/runner/work/_temp/9ca5735c-88c3-4918-adf6-f0f4b42a3618' before making global git config changes
2026-12-23T05:58:36.2922445Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:58:36.2925324Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:58:36.2961360Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:58:36.2994781Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:58:36.3240274Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:58:36.3272631Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:58:36.3551824Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:58:36.3603793Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:58:36.4110764Z Cleaning up orphan processes
2026-12-23T05:58:36.4450145Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
