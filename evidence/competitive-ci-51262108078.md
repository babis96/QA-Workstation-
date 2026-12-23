2026-12-23T06:04:27.6767728Z Current runner version: '2.338.2'
2026-12-23T06:04:27.6790128Z ##[group]Runner Image Provisioner
2026-12-23T06:04:27.6790930Z Hosted Compute Agent
2026-12-23T06:04:27.6791517Z Version: 20261207.648
2026-12-23T06:04:27.6792140Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T06:04:27.6792817Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T06:04:27.6793476Z Worker ID: {ce70da14-9de7-4f69-ba72-9be0d793b0f2}
2026-12-23T06:04:27.6794163Z Region: eastus
2026-12-23T06:04:27.6794860Z Cloud: Azure
2026-12-23T06:04:27.6795657Z ##[endgroup]
2026-12-23T06:04:27.6796982Z ##[group]Operating System
2026-12-23T06:04:27.6797596Z Ubuntu
2026-12-23T06:04:27.6798076Z 26.04.1
2026-12-23T06:04:27.6798882Z LTS
2026-12-23T06:04:27.6799461Z ##[endgroup]
2026-12-23T06:04:27.6799972Z ##[group]Runner Image
2026-12-23T06:04:27.6800647Z Image: ubuntu-26.04
2026-12-23T06:04:27.6801168Z Version: 20261214.36.1
2026-12-23T06:04:27.6802296Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T06:04:27.6803718Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T06:04:27.6804875Z ##[endgroup]
2026-12-23T06:04:27.6805995Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T06:04:27.6808391Z Contents: read
2026-12-23T06:04:27.6809019Z Metadata: read
2026-12-23T06:04:27.6809516Z ##[endgroup]
2026-12-23T06:04:27.6811664Z Secret source: Actions
2026-12-23T06:04:27.6812499Z Cache mode: write
2026-12-23T06:04:27.6813617Z Prepare workflow directory
2026-12-23T06:04:27.7101908Z Prepare all required actions
2026-12-23T06:04:27.7168711Z Getting action download info
2026-12-23T06:04:28.0054298Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T06:04:28.1011616Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T06:04:28.1929032Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T06:04:28.3973267Z Complete job name: dashboard
2026-12-23T06:04:28.4761766Z ##[group]Run actions/checkout@v4
2026-12-23T06:04:28.4762499Z with:
2026-12-23T06:04:28.4763050Z   persist-credentials: false
2026-12-23T06:04:28.4763618Z   repository: babis96/QA-Workstation-
2026-12-23T06:04:28.4767808Z   token: ***
2026-12-23T06:04:28.4768323Z   ssh-strict: true
2026-12-23T06:04:28.4768787Z   ssh-user: git
2026-12-23T06:04:28.4769260Z   clean: true
2026-12-23T06:04:28.4769939Z   sparse-checkout-cone-mode: true
2026-12-23T06:04:28.4770460Z   fetch-depth: 1
2026-12-23T06:04:28.4771009Z   fetch-tags: false
2026-12-23T06:04:28.4771481Z   show-progress: true
2026-12-23T06:04:28.4771959Z   lfs: false
2026-12-23T06:04:28.4772397Z   submodules: false
2026-12-23T06:04:28.4772855Z   set-safe-directory: true
2026-12-23T06:04:28.4773427Z   allow-unsafe-pr-checkout: false
2026-12-23T06:04:28.4774172Z ##[endgroup]
2026-12-23T06:04:28.5717456Z Syncing repository: babis96/QA-Workstation-
2026-12-23T06:04:28.5720073Z ##[group]Getting Git version info
2026-12-23T06:04:28.5721510Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T06:04:28.5723250Z [command]/usr/bin/git version
2026-12-23T06:04:28.5724068Z git version 2.56.1
2026-12-23T06:04:28.5769095Z ##[endgroup]
2026-12-23T06:04:28.5775980Z Temporarily overriding HOME='/home/runner/work/_temp/5eb9aa5d-96f4-44c9-ab35-06243af62c19' before making global git config changes
2026-12-23T06:04:28.5777958Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T06:04:28.5779741Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:04:28.5823075Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T06:04:28.5826289Z ##[group]Initializing the repository
2026-12-23T06:04:28.5831526Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:04:28.5952521Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T06:04:28.5954029Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T06:04:28.5955365Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T06:04:28.5956658Z hint: call:
2026-12-23T06:04:28.5957489Z hint:
2026-12-23T06:04:28.5958107Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T06:04:28.5959093Z hint:
2026-12-23T06:04:28.5959834Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T06:04:28.5960765Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T06:04:28.5961720Z hint:
2026-12-23T06:04:28.5962392Z hint: 	git branch -m <name>
2026-12-23T06:04:28.5963027Z hint:
2026-12-23T06:04:28.5963983Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T06:04:28.5965543Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T06:04:28.5974212Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T06:04:28.6030966Z ##[endgroup]
2026-12-23T06:04:28.6031827Z ##[group]Disabling automatic garbage collection
2026-12-23T06:04:28.6035490Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T06:04:28.6068018Z ##[endgroup]
2026-12-23T06:04:28.6068876Z ##[group]Setting up auth
2026-12-23T06:04:28.6075963Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:04:28.6106409Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:04:28.6538995Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:04:28.6606527Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:04:28.6820439Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:04:28.6848325Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:04:28.7064086Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T06:04:28.7100664Z ##[endgroup]
2026-12-23T06:04:28.7102774Z ##[group]Fetching the repository
2026-12-23T06:04:28.7112140Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +7c3a28c89956951658ca8e565e851535f83e417a:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T06:04:29.4425926Z From https://github.com/babis96/QA-Workstation-
2026-12-23T06:04:29.4428064Z  * [new ref]         7c3a28c89956951658ca8e565e851535f83e417a -> origin/design/qa-competitive-advantage
2026-12-23T06:04:29.4439475Z ##[endgroup]
2026-12-23T06:04:29.4440749Z ##[group]Determining the checkout info
2026-12-23T06:04:29.4442613Z ##[endgroup]
2026-12-23T06:04:29.4447379Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T06:04:29.4505167Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T06:04:29.4535896Z ##[group]Checking out the ref
2026-12-23T06:04:29.4539476Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T06:04:29.4909763Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T06:04:29.4913827Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T06:04:29.4919806Z ##[endgroup]
2026-12-23T06:04:29.4958027Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T06:04:29.4979002Z 7c3a28c89956951658ca8e565e851535f83e417a
2026-12-23T06:04:29.4986780Z ##[group]Removing auth
2026-12-23T06:04:29.4990800Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:04:29.5015109Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:04:29.5223987Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:04:29.5241839Z http.https://github.com/.extraheader
2026-12-23T06:04:29.5247780Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T06:04:29.5275957Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:04:29.5477350Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:04:29.5499164Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:04:29.5694402Z ##[endgroup]
2026-12-23T06:04:29.6020431Z ##[group]Run actions/setup-node@v4
2026-12-23T06:04:29.6021574Z with:
2026-12-23T06:04:29.6022481Z   node-version: 22
2026-12-23T06:04:29.6023457Z   always-auth: false
2026-12-23T06:04:29.6024427Z   check-latest: false
2026-12-23T06:04:29.6032769Z   token: ***
2026-12-23T06:04:29.6033728Z ##[endgroup]
2026-12-23T06:04:29.7395485Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T06:04:29.7397995Z (node:2664) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:04:29.7400790Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:04:29.7402988Z ##[group]Environment details
2026-12-23T06:04:30.1273522Z node: v22.24.0
2026-12-23T06:04:30.1275120Z npm: 10.9.9
2026-12-23T06:04:30.1275573Z yarn: 1.22.22
2026-12-23T06:04:30.1277163Z ##[endgroup]
2026-12-23T06:04:30.1399694Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T06:04:30.1400454Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T06:04:30.1436411Z shell: /usr/bin/bash -e {0}
2026-12-23T06:04:30.1436980Z ##[endgroup]
2026-12-23T06:04:30.1896072Z TAP version 13
2026-12-23T06:04:30.4127583Z # Subtest: missing approval never reports coverage
2026-12-23T06:04:30.4129391Z ok 1 - missing approval never reports coverage
2026-12-23T06:04:30.4130513Z   ---
2026-12-23T06:04:30.4131461Z   duration_ms: 41.030641
2026-12-23T06:04:30.4132284Z   type: 'test'
2026-12-23T06:04:30.4133333Z   ...
2026-12-23T06:04:30.4133932Z # Subtest: approved scope retains missing requirements
2026-12-23T06:04:30.4134905Z ok 2 - approved scope retains missing requirements
2026-12-23T06:04:30.4135980Z   ---
2026-12-23T06:04:30.4136896Z   duration_ms: 36.959697
2026-12-23T06:04:30.4137614Z   type: 'test'
2026-12-23T06:04:30.4138253Z   ...
2026-12-23T06:04:30.4138987Z # Subtest: wrong run fails closed
2026-12-23T06:04:30.4150562Z ok 3 - wrong run fails closed
2026-12-23T06:04:30.4151190Z   ---
2026-12-23T06:04:30.4151710Z   duration_ms: 33.827749
2026-12-23T06:04:30.4152083Z   type: 'test'
2026-12-23T06:04:30.4152413Z   ...
2026-12-23T06:04:30.4152902Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T06:04:30.4153467Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T06:04:30.4154014Z   ---
2026-12-23T06:04:30.4154443Z   duration_ms: 37.497119
2026-12-23T06:04:30.4155109Z   type: 'test'
2026-12-23T06:04:30.4155446Z   ...
2026-12-23T06:04:30.4155801Z # Subtest: out of scope fails closed
2026-12-23T06:04:30.4156329Z ok 5 - out of scope fails closed
2026-12-23T06:04:30.4156686Z   ---
2026-12-23T06:04:30.4156994Z   duration_ms: 31.817927
2026-12-23T06:04:30.4157390Z   type: 'test'
2026-12-23T06:04:30.4157763Z   ...
2026-12-23T06:04:30.4193149Z 1..5
2026-12-23T06:04:30.4193681Z # tests 5
2026-12-23T06:04:30.4194483Z # suites 0
2026-12-23T06:04:30.4195231Z # pass 5
2026-12-23T06:04:30.4195669Z # fail 0
2026-12-23T06:04:30.4196153Z # cancelled 0
2026-12-23T06:04:30.4196642Z # skipped 0
2026-12-23T06:04:30.4197060Z # todo 0
2026-12-23T06:04:30.4197462Z # duration_ms 241.268278
2026-12-23T06:04:30.4281621Z ##[group]Run npm ci --ignore-scripts
2026-12-23T06:04:30.4282097Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T06:04:30.4308451Z shell: /usr/bin/bash -e {0}
2026-12-23T06:04:30.4309247Z ##[endgroup]
2026-12-23T06:04:31.2803440Z 
2026-12-23T06:04:31.2804284Z added 5 packages, and audited 6 packages in 802ms
2026-12-23T06:04:31.2811144Z 
2026-12-23T06:04:31.2811752Z found 0 vulnerabilities
2026-12-23T06:04:31.3050823Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T06:04:31.3051376Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T06:04:31.3077217Z shell: /usr/bin/bash -e {0}
2026-12-23T06:04:31.3077626Z ##[endgroup]
2026-12-23T06:04:31.9355195Z Installing dependencies...
2026-12-23T06:04:31.9437693Z Switching to root user to install dependencies...
2026-12-23T06:04:32.0236963Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:04:32.0668639Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T06:04:32.0796711Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T06:04:32.0818706Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T06:04:32.0906465Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T06:04:32.0976588Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T06:04:32.0991753Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T06:04:32.1321509Z Get:8 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T06:04:32.1523554Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T06:04:32.1616218Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T06:04:32.1704209Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T06:04:32.1779455Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T06:04:32.1876939Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T06:04:32.1962780Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T06:04:32.2163538Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T06:04:32.2355796Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T06:04:32.2370117Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T06:04:32.2458738Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T06:04:32.3011424Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T06:04:32.3073777Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T06:04:32.3157215Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T06:04:32.3262300Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T06:04:32.3358268Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T06:04:35.4316880Z Fetched 6229 kB in 1s (11.1 MB/s)
2026-12-23T06:04:36.1176841Z Reading package lists...
2026-12-23T06:04:36.1409515Z Reading package lists...
2026-12-23T06:04:36.2571299Z Building dependency tree...
2026-12-23T06:04:36.2575863Z Reading state information...
2026-12-23T06:04:36.2903106Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T06:04:36.2903941Z libasound2t64 set to manually installed.
2026-12-23T06:04:36.2904420Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:04:36.2905325Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T06:04:36.2905811Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:04:36.2906361Z libatk1.0-0t64 set to manually installed.
2026-12-23T06:04:36.2906829Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:04:36.2907644Z libatspi2.0-0t64 set to manually installed.
2026-12-23T06:04:36.2908112Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T06:04:36.2908546Z libcairo2 set to manually installed.
2026-12-23T06:04:36.2909040Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T06:04:36.2909491Z libcups2t64 set to manually installed.
2026-12-23T06:04:36.2909916Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T06:04:36.2910367Z libdbus-1-3 set to manually installed.
2026-12-23T06:04:36.2910837Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T06:04:36.2911266Z libdrm2 set to manually installed.
2026-12-23T06:04:36.2911734Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T06:04:36.2912139Z libgbm1 set to manually installed.
2026-12-23T06:04:36.2912595Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T06:04:36.2913062Z libglib2.0-0t64 set to manually installed.
2026-12-23T06:04:36.2913517Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T06:04:36.2913981Z libnspr4 set to manually installed.
2026-12-23T06:04:36.2914381Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T06:04:36.2914965Z libnss3 set to manually installed.
2026-12-23T06:04:36.2915425Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T06:04:36.2915844Z libx11-6 set to manually installed.
2026-12-23T06:04:36.2916273Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T06:04:36.2916693Z libxcb1 set to manually installed.
2026-12-23T06:04:36.2917165Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T06:04:36.2917631Z libxcomposite1 set to manually installed.
2026-12-23T06:04:36.2918060Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T06:04:36.2918481Z libxdamage1 set to manually installed.
2026-12-23T06:04:36.2918928Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T06:04:36.2919390Z libxext6 set to manually installed.
2026-12-23T06:04:36.2919834Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T06:04:36.2920252Z libxfixes3 set to manually installed.
2026-12-23T06:04:36.2920680Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T06:04:36.2921103Z libxkbcommon0 set to manually installed.
2026-12-23T06:04:36.2921614Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T06:04:36.2922025Z libxrandr2 set to manually installed.
2026-12-23T06:04:36.2922449Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T06:04:36.2922974Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T06:04:36.2923501Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T06:04:36.2924014Z libfontconfig1 set to manually installed.
2026-12-23T06:04:36.2924481Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T06:04:36.2925031Z libfreetype6 set to manually installed.
2026-12-23T06:04:36.2925497Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T06:04:36.2925952Z fonts-liberation set to manually installed.
2026-12-23T06:04:36.3365510Z Solving dependencies...
2026-12-23T06:04:36.4259510Z The following additional packages will be installed:
2026-12-23T06:04:36.4265445Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T06:04:36.4272626Z Recommended packages:
2026-12-23T06:04:36.4273182Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T06:04:36.4462929Z The following NEW packages will be installed:
2026-12-23T06:04:36.4464082Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T06:04:36.4469805Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T06:04:36.4470613Z   xfonts-utils
2026-12-23T06:04:36.4475296Z The following packages will be upgraded:
2026-12-23T06:04:36.4479768Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T06:04:36.4725332Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T06:04:36.4726051Z Need to get 22.2 MB of archives.
2026-12-23T06:04:36.4726900Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T06:04:36.4727442Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:04:36.5121833Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T06:04:36.5364117Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T06:04:36.5693985Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T06:04:36.5714380Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T06:04:36.5900504Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T06:04:36.6368533Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T06:04:36.6382698Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T06:04:36.6397791Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T06:04:36.6425094Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T06:04:36.6473611Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T06:04:36.6492335Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T06:04:36.6527523Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T06:04:36.9394483Z Fetched 22.2 MB in 0s (116 MB/s)
2026-12-23T06:04:36.9613290Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T06:04:36.9820177Z (Reading database ... 
2026-12-23T06:04:36.9820587Z (Reading database ... 5%
2026-12-23T06:04:36.9821090Z (Reading database ... 10%
2026-12-23T06:04:36.9821406Z (Reading database ... 15%
2026-12-23T06:04:36.9821755Z (Reading database ... 20%
2026-12-23T06:04:36.9822069Z (Reading database ... 25%
2026-12-23T06:04:36.9822556Z (Reading database ... 30%
2026-12-23T06:04:36.9823012Z (Reading database ... 35%
2026-12-23T06:04:36.9823374Z (Reading database ... 40%
2026-12-23T06:04:36.9823657Z (Reading database ... 45%
2026-12-23T06:04:36.9824020Z (Reading database ... 50%
2026-12-23T06:04:37.0255952Z (Reading database ... 55%
2026-12-23T06:04:37.1007513Z (Reading database ... 60%
2026-12-23T06:04:37.1489526Z (Reading database ... 65%
2026-12-23T06:04:37.1842836Z (Reading database ... 70%
2026-12-23T06:04:37.2190861Z (Reading database ... 75%
2026-12-23T06:04:37.2883706Z (Reading database ... 80%
2026-12-23T06:04:37.4283308Z (Reading database ... 85%
2026-12-23T06:04:37.5328701Z (Reading database ... 90%
2026-12-23T06:04:37.6952398Z (Reading database ... 95%
2026-12-23T06:04:37.6953265Z (Reading database ... 100%
2026-12-23T06:04:37.6953741Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T06:04:37.6998554Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T06:04:37.7076171Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T06:04:37.8159722Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T06:04:37.8281153Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T06:04:37.8293152Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T06:04:37.9365258Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T06:04:37.9485109Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T06:04:37.9495253Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T06:04:37.9668834Z Selecting previously unselected package fonts-unifont.
2026-12-23T06:04:37.9788820Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T06:04:37.9800651Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T06:04:38.5152432Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T06:04:38.5276747Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T06:04:38.5391661Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T06:04:38.7136072Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:04:38.7181545Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:04:38.7518458Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:04:38.7549735Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:04:38.7880314Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:04:38.7912994Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:04:38.8120895Z Selecting previously unselected package xfonts-encodings.
2026-12-23T06:04:38.8236763Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T06:04:38.8249061Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T06:04:38.8451434Z Selecting previously unselected package xfonts-utils.
2026-12-23T06:04:38.8565019Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T06:04:38.8577181Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T06:04:38.9001357Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T06:04:38.9112876Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T06:04:38.9124458Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T06:04:38.9399471Z Selecting previously unselected package xfonts-scalable.
2026-12-23T06:04:38.9520592Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T06:04:38.9530830Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T06:04:38.9906552Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:04:38.9931942Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T06:04:39.0063534Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T06:04:39.0088657Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T06:04:39.0112596Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T06:04:39.0133895Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T06:04:39.0187336Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T06:04:39.0204113Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:04:39.0226070Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:04:39.0248795Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T06:04:39.0272963Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T06:04:39.0325322Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T06:04:39.0682909Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T06:04:39.0998747Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T06:04:39.2991846Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T06:04:39.3015348Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T06:04:39.3032196Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T06:04:39.8979906Z 
2026-12-23T06:04:39.8980845Z Running kernel seems to be up-to-date.
2026-12-23T06:04:39.8981297Z 
2026-12-23T06:04:39.8981777Z Restarting services...
2026-12-23T06:04:39.9051660Z 
2026-12-23T06:04:39.9052585Z Service restarts being deferred:
2026-12-23T06:04:39.9055884Z  systemctl restart hosted-compute-agent.service
2026-12-23T06:04:39.9056332Z 
2026-12-23T06:04:39.9085522Z No containers need to be restarted.
2026-12-23T06:04:39.9085831Z 
2026-12-23T06:04:39.9086186Z No user sessions are running outdated binaries.
2026-12-23T06:04:39.9086407Z 
2026-12-23T06:04:39.9086696Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T06:04:40.6751165Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T06:04:41.0056991Z |                                                                                |   0% of 207.9 MiB
2026-12-23T06:04:41.1542623Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T06:04:41.2377131Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T06:04:41.3000209Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T06:04:41.3582156Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T06:04:41.4107932Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T06:04:41.4742457Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T06:04:41.5369247Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T06:04:41.5925989Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T06:04:41.6457231Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T06:04:41.6955922Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T06:04:44.5782136Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T06:04:44.5784170Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T06:04:44.9323347Z |                                                                                |   0% of 2.2 MiB
2026-12-23T06:04:44.9396686Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T06:04:44.9426032Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T06:04:44.9470224Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T06:04:44.9497539Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T06:04:44.9499760Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T06:04:44.9527476Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T06:04:44.9531379Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T06:04:44.9539132Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T06:04:44.9549059Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T06:04:44.9554876Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T06:04:45.0052405Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T06:04:45.0056370Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T06:04:45.3350392Z |                                                                                |   0% of 131.6 MiB
2026-12-23T06:04:45.4854519Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T06:04:45.5525182Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T06:04:45.6102147Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T06:04:45.6538051Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T06:04:45.6944516Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T06:04:45.7333049Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T06:04:45.7699772Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T06:04:45.8076357Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T06:04:45.8368517Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T06:04:45.8662959Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T06:04:47.9338855Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T06:04:47.9548444Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T06:04:47.9548959Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T06:04:47.9573706Z shell: /usr/bin/bash -e {0}
2026-12-23T06:04:47.9574051Z ##[endgroup]
2026-12-23T06:04:47.9800678Z Reading package lists...
2026-12-23T06:04:48.1167726Z Building dependency tree...
2026-12-23T06:04:48.1173907Z Reading state information...
2026-12-23T06:04:48.2071404Z Solving dependencies...
2026-12-23T06:04:48.2996722Z The following additional packages will be installed:
2026-12-23T06:04:48.3002148Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T06:04:48.3009013Z Suggested packages:
2026-12-23T06:04:48.3009809Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T06:04:48.3010445Z   fonts-arphic-uming fonts-nanum
2026-12-23T06:04:48.3157137Z The following NEW packages will be installed:
2026-12-23T06:04:48.3161072Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T06:04:48.3333221Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T06:04:48.3333896Z Need to get 3607 kB of archives.
2026-12-23T06:04:48.3334443Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T06:04:48.3335299Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:04:48.3866373Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T06:04:48.4565419Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T06:04:48.4627037Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T06:04:48.5525701Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T06:04:48.7964983Z Fetched 3607 kB in 0s (15.1 MB/s)
2026-12-23T06:04:48.8136706Z Selecting previously unselected package poppler-data.
2026-12-23T06:04:48.8166719Z (Reading database ... 
2026-12-23T06:04:48.8167525Z (Reading database ... 5%
2026-12-23T06:04:48.8168016Z (Reading database ... 10%
2026-12-23T06:04:48.8168579Z (Reading database ... 15%
2026-12-23T06:04:48.8169031Z (Reading database ... 20%
2026-12-23T06:04:48.8169456Z (Reading database ... 25%
2026-12-23T06:04:48.8170793Z (Reading database ... 30%
2026-12-23T06:04:48.8171412Z (Reading database ... 35%
2026-12-23T06:04:48.8171974Z (Reading database ... 40%
2026-12-23T06:04:48.8172424Z (Reading database ... 45%
2026-12-23T06:04:48.8172712Z (Reading database ... 50%
2026-12-23T06:04:48.8185232Z (Reading database ... 55%
2026-12-23T06:04:48.8300677Z (Reading database ... 60%
2026-12-23T06:04:48.8319176Z (Reading database ... 65%
2026-12-23T06:04:48.8334461Z (Reading database ... 70%
2026-12-23T06:04:48.8351822Z (Reading database ... 75%
2026-12-23T06:04:48.8405043Z (Reading database ... 80%
2026-12-23T06:04:48.8544818Z (Reading database ... 85%
2026-12-23T06:04:48.8733263Z (Reading database ... 90%
2026-12-23T06:04:48.8826769Z (Reading database ... 95%
2026-12-23T06:04:48.8827211Z (Reading database ... 100%
2026-12-23T06:04:48.8827741Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T06:04:48.8868448Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T06:04:48.8882515Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T06:04:48.9843127Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T06:04:48.9966437Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T06:04:48.9986433Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T06:04:49.0185147Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T06:04:49.0305534Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T06:04:49.0316890Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T06:04:49.1034031Z Selecting previously unselected package poppler-utils.
2026-12-23T06:04:49.1156229Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T06:04:49.1168934Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T06:04:49.1581568Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T06:04:49.1609309Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T06:04:49.1684283Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T06:04:49.1707116Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T06:04:49.1732960Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T06:04:49.1846091Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T06:04:49.1864053Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T06:04:49.1879319Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T06:04:49.6588873Z 
2026-12-23T06:04:49.6589731Z Running kernel seems to be up-to-date.
2026-12-23T06:04:49.6590276Z 
2026-12-23T06:04:49.6590471Z Restarting services...
2026-12-23T06:04:49.6662546Z 
2026-12-23T06:04:49.6663074Z Service restarts being deferred:
2026-12-23T06:04:49.6664036Z  systemctl restart hosted-compute-agent.service
2026-12-23T06:04:49.6664500Z 
2026-12-23T06:04:49.6665160Z No containers need to be restarted.
2026-12-23T06:04:49.6665548Z 
2026-12-23T06:04:49.6665916Z No user sessions are running outdated binaries.
2026-12-23T06:04:49.6666309Z 
2026-12-23T06:04:49.6666735Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T06:04:50.4843043Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T06:04:50.4843627Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T06:04:50.4867196Z shell: /usr/bin/bash -e {0}
2026-12-23T06:04:50.4867601Z env:
2026-12-23T06:04:50.4867980Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T06:04:50.4868392Z ##[endgroup]
2026-12-23T06:04:50.5350196Z TAP version 13
2026-12-23T06:04:51.2259638Z # Subtest: Chromium renders approved coverage
2026-12-23T06:04:51.2264318Z ok 1 - Chromium renders approved coverage
2026-12-23T06:04:51.2265156Z   ---
2026-12-23T06:04:51.2266163Z   duration_ms: 283.820511
2026-12-23T06:04:51.2266511Z   type: 'test'
2026-12-23T06:04:51.2266836Z   ...
2026-12-23T06:04:51.5071065Z # Subtest: Chromium renders unavailable coverage
2026-12-23T06:04:51.5071874Z ok 2 - Chromium renders unavailable coverage
2026-12-23T06:04:51.5072328Z   ---
2026-12-23T06:04:51.5072949Z   duration_ms: 214.927771
2026-12-23T06:04:51.5073377Z   type: 'test'
2026-12-23T06:04:51.5073672Z   ...
2026-12-23T06:04:51.5074079Z # Subtest: financial report rejects foreign site
2026-12-23T06:04:51.5075968Z ok 3 - financial report rejects foreign site
2026-12-23T06:04:51.5076499Z   ---
2026-12-23T06:04:51.5088421Z   duration_ms: 36.202842
2026-12-23T06:04:51.5089357Z   type: 'test'
2026-12-23T06:04:51.5090021Z   ...
2026-12-23T06:04:53.5480824Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T06:04:53.5481631Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T06:04:53.5482340Z   ---
2026-12-23T06:04:53.5482767Z   duration_ms: 813.932143
2026-12-23T06:04:53.5483187Z   type: 'test'
2026-12-23T06:04:53.5484123Z   ...
2026-12-23T06:04:53.5485034Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T06:04:53.5486171Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T06:04:53.5486914Z   ---
2026-12-23T06:04:53.5487231Z   duration_ms: 1256.481272
2026-12-23T06:04:53.5487687Z   type: 'test'
2026-12-23T06:04:53.5488395Z   ...
2026-12-23T06:04:54.6460478Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T06:04:54.6461631Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T06:04:54.6462358Z   ---
2026-12-23T06:04:54.6462931Z   duration_ms: 1064.913843
2026-12-23T06:04:54.6463489Z   type: 'test'
2026-12-23T06:04:54.6465003Z   ...
2026-12-23T06:04:54.6465624Z # Subtest: evidence report rejects foreign scope
2026-12-23T06:04:54.6466186Z ok 7 - evidence report rejects foreign scope
2026-12-23T06:04:54.6466569Z   ---
2026-12-23T06:04:54.6466830Z   duration_ms: 33.185227
2026-12-23T06:04:54.6467194Z   type: 'test'
2026-12-23T06:04:54.6467454Z   ...
2026-12-23T06:04:57.8380125Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T06:04:57.8381409Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T06:04:57.8381854Z   ---
2026-12-23T06:04:57.8382160Z   duration_ms: 728.09238
2026-12-23T06:04:57.8382504Z   type: 'test'
2026-12-23T06:04:57.8382812Z   ...
2026-12-23T06:04:57.8383386Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T06:04:57.8384051Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T06:04:57.8384493Z   ---
2026-12-23T06:04:57.8385042Z   duration_ms: 814.937195
2026-12-23T06:04:57.8385472Z   type: 'test'
2026-12-23T06:04:57.8385852Z   ...
2026-12-23T06:04:57.8386427Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T06:04:57.8387038Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T06:04:57.8387486Z   ---
2026-12-23T06:04:57.8387774Z   duration_ms: 1640.112411
2026-12-23T06:04:57.8388108Z   type: 'test'
2026-12-23T06:04:57.8388426Z   ...
2026-12-23T06:05:00.0160668Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T06:05:00.0163514Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T06:05:00.0164152Z   ---
2026-12-23T06:05:00.0165479Z   duration_ms: 2185.325833
2026-12-23T06:05:00.0165948Z   type: 'test'
2026-12-23T06:05:00.0166312Z   ...
2026-12-23T06:05:02.2093085Z # Subtest: live reserved Chromium accessibility runner reaches private PDF
2026-12-23T06:05:02.2094339Z ok 12 - live reserved Chromium accessibility runner reaches private PDF
2026-12-23T06:05:02.2095187Z   ---
2026-12-23T06:05:02.2095535Z   duration_ms: 2190.760334
2026-12-23T06:05:02.2095914Z   type: 'test'
2026-12-23T06:05:02.2096206Z   ...
2026-12-23T06:05:07.8176626Z # (node:3371) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:05:07.8178160Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:05:07.8179339Z # Subtest: live guarded Chromium performance runner to client PDF
2026-12-23T06:05:07.8180338Z ok 13 - live guarded Chromium performance runner to client PDF
2026-12-23T06:05:07.8181110Z   ---
2026-12-23T06:05:07.8181678Z   duration_ms: 5611.592007
2026-12-23T06:05:07.8182246Z   type: 'test'
2026-12-23T06:05:07.8182763Z   ...
2026-12-23T06:05:10.3236066Z # Subtest: live reserved desktop/mobile visual discrepancies to client PDF
2026-12-23T06:05:10.3238270Z not ok 14 - live reserved desktop/mobile visual discrepancies to client PDF
2026-12-23T06:05:10.3239197Z   ---
2026-12-23T06:05:10.3239632Z   duration_ms: 2540.715007
2026-12-23T06:05:10.3240106Z   type: 'test'
2026-12-23T06:05:10.3241157Z   location: '/home/runner/work/QA-Workstation-/QA-Workstation-/scripts/check-competitive-dashboard-browser.test.mjs:203:1'
2026-12-23T06:05:10.3242172Z   failureType: 'testCodeFailure'
2026-12-23T06:05:10.3242802Z   error: |-
2026-12-23T06:05:10.3243583Z     The input did not match the regular expression /VISUAL_BASELINE_SCOPE_MISMATCH/. Input:
2026-12-23T06:05:10.3244305Z     
2026-12-23T06:05:10.3246179Z     'Error: Command failed: /opt/hostedtoolcache/node/22.24.0/x64/bin/node /home/runner/work/QA-Workstation-/QA-Workstation-/scripts/discover-site.mjs http://127.0.0.1:33339 --competitive-json --execute-journey browse\n' +
2026-12-23T06:05:10.3248491Z       'file:///home/runner/work/QA-Workstation-/QA-Workstation-/scripts/discover-site.mjs:277\n' +
2026-12-23T06:05:10.3249517Z       "if(outcome.status!=='EXECUTED') throw Error('QBE_RESERVATION_DENIED');\n" +
2026-12-23T06:05:10.3250414Z       '                                      ^\n' +
2026-12-23T06:05:10.3250964Z       '\n' +
2026-12-23T06:05:10.3251406Z       'Error: QBE_RESERVATION_DENIED\n' +
2026-12-23T06:05:10.3252318Z       '    at file:///home/runner/work/QA-Workstation-/QA-Workstation-/scripts/discover-site.mjs:277:39\n' +
2026-12-23T06:05:10.3253060Z       '\n' +
2026-12-23T06:05:10.3253456Z       'Node.js v22.24.0\n'
2026-12-23T06:05:10.3253851Z     
2026-12-23T06:05:10.3254229Z   code: 'ERR_ASSERTION'
2026-12-23T06:05:10.3255021Z   name: 'AssertionError'
2026-12-23T06:05:10.3255473Z   expected:
2026-12-23T06:05:10.3255849Z   actual:
2026-12-23T06:05:10.3256230Z   error: |-
2026-12-23T06:05:10.3257713Z     Command failed: /opt/hostedtoolcache/node/22.24.0/x64/bin/node /home/runner/work/QA-Workstation-/QA-Workstation-/scripts/discover-site.mjs http://127.0.0.1:33339 --competitive-json --execute-journey browse
2026-12-23T06:05:10.3259417Z     file:///home/runner/work/QA-Workstation-/QA-Workstation-/scripts/discover-site.mjs:277
2026-12-23T06:05:10.3260508Z     if(outcome.status!=='EXECUTED') throw Error('QBE_RESERVATION_DENIED');
2026-12-23T06:05:10.3261298Z                                           ^
2026-12-23T06:05:10.3261835Z     
2026-12-23T06:05:10.3262390Z     Error: QBE_RESERVATION_DENIED
2026-12-23T06:05:10.3263296Z         at file:///home/runner/work/QA-Workstation-/QA-Workstation-/scripts/discover-site.mjs:277:39
2026-12-23T06:05:10.3264160Z     
2026-12-23T06:05:10.3266469Z     Node.js v22.24.0
2026-12-23T06:05:10.3266990Z     
2026-12-23T06:05:10.3267808Z   stack: |-
2026-12-23T06:05:10.3268626Z     file:///home/runner/work/QA-Workstation-/QA-Workstation-/scripts/discover-site.mjs:277:39
2026-12-23T06:05:10.3269541Z     genericNodeError (node:internal/errors:983:15)
2026-12-23T06:05:10.3270342Z     wrappedFn (node:internal/errors:537:14)
2026-12-23T06:05:10.3271090Z     ChildProcess.exithandler (node:child_process:417:12)
2026-12-23T06:05:10.3271894Z     ChildProcess.emit (node:events:519:28)
2026-12-23T06:05:10.3272589Z     maybeClose (node:internal/child_process:1101:16)
2026-12-23T06:05:10.3273399Z     ChildProcess._handle.onexit (node:internal/child_process:304:5)
2026-12-23T06:05:10.3274424Z     Process.callbackTrampoline (node:internal/async_hooks:130:17)
2026-12-23T06:05:10.3275261Z   operator: 'rejects'
2026-12-23T06:05:10.3275787Z   stack: |-
2026-12-23T06:05:10.3276540Z     process.processTicksAndRejections (node:internal/process/task_queues:103:5)
2026-12-23T06:05:10.3278164Z     async TestContext.<anonymous> (file:///home/runner/work/QA-Workstation-/QA-Workstation-/scripts/check-competitive-dashboard-browser.test.mjs:219:275)
2026-12-23T06:05:10.3279622Z     async Test.run (node:internal/test_runner/test:1054:7)
2026-12-23T06:05:10.3280574Z     async Test.processPendingSubtests (node:internal/test_runner/test:744:7)
2026-12-23T06:05:10.3281361Z   ...
2026-12-23T06:05:10.3370794Z 1..14
2026-12-23T06:05:10.3371340Z # tests 14
2026-12-23T06:05:10.3372042Z # suites 0
2026-12-23T06:05:10.3372601Z # pass 13
2026-12-23T06:05:10.3373006Z # fail 1
2026-12-23T06:05:10.3373353Z # cancelled 0
2026-12-23T06:05:10.3375544Z # skipped 0
2026-12-23T06:05:10.3375967Z # todo 0
2026-12-23T06:05:10.3376390Z # duration_ms 19811.739744
2026-12-23T06:05:10.3424280Z ##[error]Process completed with exit code 1.
2026-12-23T06:05:10.3603556Z Post job cleanup.
2026-12-23T06:05:10.4473987Z [command]/usr/bin/git version
2026-12-23T06:05:10.4514427Z git version 2.56.1
2026-12-23T06:05:10.4548307Z Temporarily overriding HOME='/home/runner/work/_temp/0bf1e271-877a-4343-8a73-f7e721fef760' before making global git config changes
2026-12-23T06:05:10.4549731Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T06:05:10.4552435Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:05:10.4587163Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:05:10.4616381Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:05:10.4867196Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:05:10.4900693Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:05:10.5163600Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:05:10.5190886Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:05:10.5568888Z Cleaning up orphan processes
2026-12-23T06:05:10.5932912Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
