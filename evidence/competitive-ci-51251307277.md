2026-12-23T04:55:25.0268196Z Current runner version: '2.338.2'
2026-12-23T04:55:25.0284320Z ##[group]Runner Image Provisioner
2026-12-23T04:55:25.0284853Z Hosted Compute Agent
2026-12-23T04:55:25.0285266Z Version: 20261207.648
2026-12-23T04:55:25.0285636Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T04:55:25.0286261Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T04:55:25.0286736Z Worker ID: {eed6d248-3198-4be3-b999-113b7fd8ab38}
2026-12-23T04:55:25.0287150Z Region: eastus2
2026-12-23T04:55:25.0287512Z Cloud: Azure
2026-12-23T04:55:25.0287841Z ##[endgroup]
2026-12-23T04:55:25.0288620Z ##[group]Operating System
2026-12-23T04:55:25.0289077Z Ubuntu
2026-12-23T04:55:25.0289388Z 26.04.1
2026-12-23T04:55:25.0289713Z LTS
2026-12-23T04:55:25.0290027Z ##[endgroup]
2026-12-23T04:55:25.0290343Z ##[group]Runner Image
2026-12-23T04:55:25.0291113Z Image: ubuntu-26.04
2026-12-23T04:55:25.0291448Z Version: 20261214.36.1
2026-12-23T04:55:25.0292193Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T04:55:25.0293066Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T04:55:25.0293672Z ##[endgroup]
2026-12-23T04:55:25.0294337Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T04:55:25.0295696Z Contents: read
2026-12-23T04:55:25.0296249Z Metadata: read
2026-12-23T04:55:25.0296599Z ##[endgroup]
2026-12-23T04:55:25.0297946Z Secret source: Actions
2026-12-23T04:55:25.0298482Z Cache mode: write
2026-12-23T04:55:25.0299163Z Prepare workflow directory
2026-12-23T04:55:25.0526102Z Prepare all required actions
2026-12-23T04:55:25.0586105Z Getting action download info
2026-12-23T04:55:25.3438144Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T04:55:25.4519458Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T04:55:25.5286965Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T04:55:25.6591989Z Complete job name: dashboard
2026-12-23T04:55:25.7110450Z ##[group]Run actions/checkout@v4
2026-12-23T04:55:25.7110867Z with:
2026-12-23T04:55:25.7111113Z   persist-credentials: false
2026-12-23T04:55:25.7111403Z   repository: babis96/QA-Workstation-
2026-12-23T04:55:25.7113686Z   token: ***
2026-12-23T04:55:25.7113916Z   ssh-strict: true
2026-12-23T04:55:25.7114157Z   ssh-user: git
2026-12-23T04:55:25.7114385Z   clean: true
2026-12-23T04:55:25.7114624Z   sparse-checkout-cone-mode: true
2026-12-23T04:55:25.7114904Z   fetch-depth: 1
2026-12-23T04:55:25.7115138Z   fetch-tags: false
2026-12-23T04:55:25.7115384Z   show-progress: true
2026-12-23T04:55:25.7115626Z   lfs: false
2026-12-23T04:55:25.7116061Z   submodules: false
2026-12-23T04:55:25.7116309Z   set-safe-directory: true
2026-12-23T04:55:25.7116585Z   allow-unsafe-pr-checkout: false
2026-12-23T04:55:25.7116958Z ##[endgroup]
2026-12-23T04:55:25.7778413Z Syncing repository: babis96/QA-Workstation-
2026-12-23T04:55:25.7780048Z ##[group]Getting Git version info
2026-12-23T04:55:25.7780727Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:55:25.7781572Z [command]/usr/bin/git version
2026-12-23T04:55:25.7797569Z git version 2.56.1
2026-12-23T04:55:25.7816321Z ##[endgroup]
2026-12-23T04:55:25.7824902Z Temporarily overriding HOME='/home/runner/work/_temp/5bdaaf56-1acc-486c-8f1e-6d13377717f7' before making global git config changes
2026-12-23T04:55:25.7826290Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:55:25.7829194Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:55:25.7880417Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:55:25.7882493Z ##[group]Initializing the repository
2026-12-23T04:55:25.7885432Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:55:25.7978538Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T04:55:25.7979773Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T04:55:25.7980511Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T04:55:25.7980959Z hint: call:
2026-12-23T04:55:25.7981292Z hint:
2026-12-23T04:55:25.7981750Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T04:55:25.7982269Z hint:
2026-12-23T04:55:25.7982746Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T04:55:25.7983542Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T04:55:25.7984228Z hint:
2026-12-23T04:55:25.7984692Z hint: 	git branch -m <name>
2026-12-23T04:55:25.7985207Z hint:
2026-12-23T04:55:25.7985912Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T04:55:25.7991153Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T04:55:25.7998435Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T04:55:25.8044217Z ##[endgroup]
2026-12-23T04:55:25.8044772Z ##[group]Disabling automatic garbage collection
2026-12-23T04:55:25.8046275Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T04:55:25.8072529Z ##[endgroup]
2026-12-23T04:55:25.8072927Z ##[group]Setting up auth
2026-12-23T04:55:25.8077914Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:55:25.8110182Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:55:25.8435579Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:55:25.8462314Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:55:25.8661438Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:55:25.8686199Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:55:25.8882950Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T04:55:25.8912508Z ##[endgroup]
2026-12-23T04:55:25.8913177Z ##[group]Fetching the repository
2026-12-23T04:55:25.8919406Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +e94859eb20c21727b96c7acbf204d3bcafd19a37:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:55:26.2803374Z From https://github.com/babis96/QA-Workstation-
2026-12-23T04:55:26.2804409Z  * [new ref]         e94859eb20c21727b96c7acbf204d3bcafd19a37 -> origin/design/qa-competitive-advantage
2026-12-23T04:55:26.2808029Z ##[endgroup]
2026-12-23T04:55:26.2808817Z ##[group]Determining the checkout info
2026-12-23T04:55:26.2810238Z ##[endgroup]
2026-12-23T04:55:26.2815131Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T04:55:26.2853995Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T04:55:26.2877464Z ##[group]Checking out the ref
2026-12-23T04:55:26.2880204Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:55:26.3108502Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T04:55:26.3112834Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T04:55:26.3118191Z ##[endgroup]
2026-12-23T04:55:26.3150626Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T04:55:26.3169198Z e94859eb20c21727b96c7acbf204d3bcafd19a37
2026-12-23T04:55:26.3175713Z ##[group]Removing auth
2026-12-23T04:55:26.3177910Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:55:26.3200902Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:55:26.3404425Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:55:26.3422744Z http.https://github.com/.extraheader
2026-12-23T04:55:26.3427466Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T04:55:26.3451334Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:55:26.3645060Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:55:26.3667115Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:55:26.3857510Z ##[endgroup]
2026-12-23T04:55:26.4091950Z ##[group]Run actions/setup-node@v4
2026-12-23T04:55:26.4092267Z with:
2026-12-23T04:55:26.4092511Z   node-version: 22
2026-12-23T04:55:26.4092767Z   always-auth: false
2026-12-23T04:55:26.4093033Z   check-latest: false
2026-12-23T04:55:26.4095027Z   token: ***
2026-12-23T04:55:26.4095294Z ##[endgroup]
2026-12-23T04:55:26.4933814Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T04:55:26.4936313Z (node:2200) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:55:26.4936968Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:55:26.4938115Z ##[group]Environment details
2026-12-23T04:55:26.7563172Z node: v22.24.0
2026-12-23T04:55:26.7563732Z npm: 10.9.9
2026-12-23T04:55:26.7564188Z yarn: 1.22.22
2026-12-23T04:55:26.7565267Z ##[endgroup]
2026-12-23T04:55:26.7680409Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T04:55:26.7681023Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T04:55:26.7721069Z shell: /usr/bin/bash -e {0}
2026-12-23T04:55:26.7721409Z ##[endgroup]
2026-12-23T04:55:26.8054346Z TAP version 13
2026-12-23T04:55:26.9538499Z # Subtest: missing approval never reports coverage
2026-12-23T04:55:26.9539967Z ok 1 - missing approval never reports coverage
2026-12-23T04:55:26.9541224Z   ---
2026-12-23T04:55:26.9541717Z   duration_ms: 25.881917
2026-12-23T04:55:26.9542233Z   type: 'test'
2026-12-23T04:55:26.9542670Z   ...
2026-12-23T04:55:26.9543767Z # Subtest: approved scope retains missing requirements
2026-12-23T04:55:26.9545154Z ok 2 - approved scope retains missing requirements
2026-12-23T04:55:26.9545915Z   ---
2026-12-23T04:55:26.9546350Z   duration_ms: 24.954408
2026-12-23T04:55:26.9546823Z   type: 'test'
2026-12-23T04:55:26.9547307Z   ...
2026-12-23T04:55:26.9547867Z # Subtest: wrong run fails closed
2026-12-23T04:55:26.9548463Z ok 3 - wrong run fails closed
2026-12-23T04:55:26.9553674Z   ---
2026-12-23T04:55:26.9554134Z   duration_ms: 24.001607
2026-12-23T04:55:26.9554619Z   type: 'test'
2026-12-23T04:55:26.9555035Z   ...
2026-12-23T04:55:26.9555610Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:55:26.9556493Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:55:26.9557063Z   ---
2026-12-23T04:55:26.9557446Z   duration_ms: 24.537172
2026-12-23T04:55:26.9557895Z   type: 'test'
2026-12-23T04:55:26.9558292Z   ...
2026-12-23T04:55:26.9558797Z # Subtest: out of scope fails closed
2026-12-23T04:55:26.9559467Z ok 5 - out of scope fails closed
2026-12-23T04:55:26.9559994Z   ---
2026-12-23T04:55:26.9560433Z   duration_ms: 23.70042
2026-12-23T04:55:26.9560927Z   type: 'test'
2026-12-23T04:55:26.9561352Z   ...
2026-12-23T04:55:26.9606350Z 1..5
2026-12-23T04:55:26.9606823Z # tests 5
2026-12-23T04:55:26.9607532Z # suites 0
2026-12-23T04:55:26.9607959Z # pass 5
2026-12-23T04:55:26.9608414Z # fail 0
2026-12-23T04:55:26.9608839Z # cancelled 0
2026-12-23T04:55:26.9609262Z # skipped 0
2026-12-23T04:55:26.9609669Z # todo 0
2026-12-23T04:55:26.9610105Z # duration_ms 162.6943
2026-12-23T04:55:26.9690508Z ##[group]Run npm ci --ignore-scripts
2026-12-23T04:55:26.9690946Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T04:55:26.9724471Z shell: /usr/bin/bash -e {0}
2026-12-23T04:55:26.9724871Z ##[endgroup]
2026-12-23T04:55:27.5480322Z 
2026-12-23T04:55:27.5482160Z added 5 packages, and audited 6 packages in 538ms
2026-12-23T04:55:27.5485448Z 
2026-12-23T04:55:27.5486003Z found 0 vulnerabilities
2026-12-23T04:55:27.5837480Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T04:55:27.5838638Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T04:55:27.5873077Z shell: /usr/bin/bash -e {0}
2026-12-23T04:55:27.5873714Z ##[endgroup]
2026-12-23T04:55:28.0189630Z Installing dependencies...
2026-12-23T04:55:28.0253173Z Switching to root user to install dependencies...
2026-12-23T04:55:28.0977504Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:55:28.1488040Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T04:55:28.1504939Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T04:55:28.1567240Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T04:55:28.1580563Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T04:55:28.1597414Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T04:55:28.1808795Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T04:55:28.1962565Z Get:15 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T04:55:28.1998185Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T04:55:28.2017804Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T04:55:28.2153809Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T04:55:28.2156964Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T04:55:28.2157771Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T04:55:28.2158675Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T04:55:28.2159461Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T04:55:28.2160147Z Get:16 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T04:55:28.2166088Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T04:55:28.2202028Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T04:55:28.2701975Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T04:55:28.2728998Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T04:55:28.2745150Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T04:55:28.2752247Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T04:55:28.2756771Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T04:55:30.0703415Z Fetched 6229 kB in 0s (16.4 MB/s)
2026-12-23T04:55:30.4922293Z Reading package lists...
2026-12-23T04:55:30.5132226Z Reading package lists...
2026-12-23T04:55:30.6255023Z Building dependency tree...
2026-12-23T04:55:30.6260254Z Reading state information...
2026-12-23T04:55:30.6492736Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T04:55:30.6493167Z libasound2t64 set to manually installed.
2026-12-23T04:55:30.6493557Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:55:30.6493956Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T04:55:30.6494324Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:55:30.6494654Z libatk1.0-0t64 set to manually installed.
2026-12-23T04:55:30.6495014Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:55:30.6496178Z libatspi2.0-0t64 set to manually installed.
2026-12-23T04:55:30.6496499Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T04:55:30.6496807Z libcairo2 set to manually installed.
2026-12-23T04:55:30.6497141Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T04:55:30.6497494Z libcups2t64 set to manually installed.
2026-12-23T04:55:30.6497831Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T04:55:30.6498151Z libdbus-1-3 set to manually installed.
2026-12-23T04:55:30.6498495Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T04:55:30.6498818Z libdrm2 set to manually installed.
2026-12-23T04:55:30.6499144Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T04:55:30.6499457Z libgbm1 set to manually installed.
2026-12-23T04:55:30.6499792Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T04:55:30.6500150Z libglib2.0-0t64 set to manually installed.
2026-12-23T04:55:30.6500510Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T04:55:30.6500818Z libnspr4 set to manually installed.
2026-12-23T04:55:30.6501134Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T04:55:30.6501444Z libnss3 set to manually installed.
2026-12-23T04:55:30.6501834Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T04:55:30.6502141Z libx11-6 set to manually installed.
2026-12-23T04:55:30.6502445Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T04:55:30.6502742Z libxcb1 set to manually installed.
2026-12-23T04:55:30.6503071Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T04:55:30.6503413Z libxcomposite1 set to manually installed.
2026-12-23T04:55:30.6503739Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T04:55:30.6504038Z libxdamage1 set to manually installed.
2026-12-23T04:55:30.6504357Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T04:55:30.6504662Z libxext6 set to manually installed.
2026-12-23T04:55:30.6504983Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T04:55:30.6505297Z libxfixes3 set to manually installed.
2026-12-23T04:55:30.6505611Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T04:55:30.6506036Z libxkbcommon0 set to manually installed.
2026-12-23T04:55:30.6506367Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T04:55:30.6506676Z libxrandr2 set to manually installed.
2026-12-23T04:55:30.6506992Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T04:55:30.6507392Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T04:55:30.6507815Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T04:55:30.6508146Z libfontconfig1 set to manually installed.
2026-12-23T04:55:30.6508507Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T04:55:30.6508850Z libfreetype6 set to manually installed.
2026-12-23T04:55:30.6509200Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T04:55:30.6509551Z fonts-liberation set to manually installed.
2026-12-23T04:55:30.6856003Z Solving dependencies...
2026-12-23T04:55:30.7509941Z The following additional packages will be installed:
2026-12-23T04:55:30.7513750Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T04:55:30.7517306Z Recommended packages:
2026-12-23T04:55:30.7517820Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T04:55:30.7682888Z The following NEW packages will be installed:
2026-12-23T04:55:30.7683433Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T04:55:30.7686149Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T04:55:30.7686501Z   xfonts-utils
2026-12-23T04:55:30.7688542Z The following packages will be upgraded:
2026-12-23T04:55:30.7690789Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T04:55:30.7844400Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:55:30.7844699Z Need to get 22.2 MB of archives.
2026-12-23T04:55:30.7844925Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T04:55:30.7845186Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:55:30.8075531Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T04:55:30.8281697Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T04:55:31.1180758Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T04:55:31.1275393Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T04:55:31.2480300Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T04:55:31.4845857Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T04:55:31.5174666Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T04:55:31.5186109Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T04:55:31.5278123Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T04:55:31.5478107Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T04:55:31.5575603Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T04:55:31.5676164Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T04:55:31.8049747Z Fetched 22.2 MB in 1s (27.6 MB/s)
2026-12-23T04:55:31.8889214Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T04:55:31.9527089Z (Reading database ... 
2026-12-23T04:55:31.9527264Z (Reading database ... 5%
2026-12-23T04:55:31.9527443Z (Reading database ... 10%
2026-12-23T04:55:31.9527587Z (Reading database ... 15%
2026-12-23T04:55:31.9527718Z (Reading database ... 20%
2026-12-23T04:55:31.9527848Z (Reading database ... 25%
2026-12-23T04:55:31.9527976Z (Reading database ... 30%
2026-12-23T04:55:31.9528107Z (Reading database ... 35%
2026-12-23T04:55:31.9528240Z (Reading database ... 40%
2026-12-23T04:55:31.9528557Z (Reading database ... 45%
2026-12-23T04:55:31.9528688Z (Reading database ... 50%
2026-12-23T04:55:32.0759722Z (Reading database ... 55%
2026-12-23T04:55:32.1687115Z (Reading database ... 60%
2026-12-23T04:55:32.1911495Z (Reading database ... 65%
2026-12-23T04:55:32.2109884Z (Reading database ... 70%
2026-12-23T04:55:32.2290474Z (Reading database ... 75%
2026-12-23T04:55:32.2956661Z (Reading database ... 80%
2026-12-23T04:55:32.3793315Z (Reading database ... 85%
2026-12-23T04:55:32.5388143Z (Reading database ... 90%
2026-12-23T04:55:32.6937806Z (Reading database ... 95%
2026-12-23T04:55:32.6938306Z (Reading database ... 100%
2026-12-23T04:55:32.6938575Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T04:55:32.6970826Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T04:55:32.7342792Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:55:32.8620166Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T04:55:32.8724237Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T04:55:32.8729705Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:55:32.9810781Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T04:55:32.9914016Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T04:55:32.9919268Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:55:33.0101329Z Selecting previously unselected package fonts-unifont.
2026-12-23T04:55:33.0201451Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T04:55:33.0207545Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:55:33.2437229Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T04:55:33.2540170Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T04:55:33.2653055Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:55:33.4306466Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:55:33.4339158Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:55:33.4660400Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:55:33.4679262Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:55:33.5152325Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:55:33.5171802Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:55:33.5382111Z Selecting previously unselected package xfonts-encodings.
2026-12-23T04:55:33.5479920Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T04:55:33.5485359Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:55:33.5704188Z Selecting previously unselected package xfonts-utils.
2026-12-23T04:55:33.5801032Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T04:55:33.5806837Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:55:33.6215699Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T04:55:33.6311158Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T04:55:33.6316632Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:55:33.6562675Z Selecting previously unselected package xfonts-scalable.
2026-12-23T04:55:33.6658372Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T04:55:33.6664976Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:55:33.7212010Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:55:33.7229150Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:55:33.7342013Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:55:33.7357395Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:55:33.7371854Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:55:33.7386729Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:55:33.7432211Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T04:55:33.7444426Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:55:33.7460791Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:55:33.7476543Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:55:33.7492953Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:55:33.7535372Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:55:33.7863118Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:55:33.8169812Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:55:33.9743231Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:55:33.9759399Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:55:33.9767421Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:55:34.4297651Z 
2026-12-23T04:55:34.4298187Z Running kernel seems to be up-to-date.
2026-12-23T04:55:34.4298435Z 
2026-12-23T04:55:34.4298834Z Restarting services...
2026-12-23T04:55:34.4363186Z 
2026-12-23T04:55:34.4363716Z Service restarts being deferred:
2026-12-23T04:55:34.4366013Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:55:34.4366224Z 
2026-12-23T04:55:34.4367062Z No containers need to be restarted.
2026-12-23T04:55:34.4367211Z 
2026-12-23T04:55:34.4367380Z No user sessions are running outdated binaries.
2026-12-23T04:55:34.4367555Z 
2026-12-23T04:55:34.4367779Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:55:35.0194031Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T04:55:35.2826147Z |                                                                                |   0% of 207.9 MiB
2026-12-23T04:55:35.4148843Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T04:55:35.5030343Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T04:55:35.5511606Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T04:55:35.6006421Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T04:55:35.6547518Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T04:55:35.7036732Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T04:55:35.7563057Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T04:55:35.7983155Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T04:55:35.8787310Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T04:55:35.9807442Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T04:55:37.5996443Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T04:55:37.5998145Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T04:55:37.8307493Z |                                                                                |   0% of 2.2 MiB
2026-12-23T04:55:37.8421238Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T04:55:37.8478964Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T04:55:37.8510278Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T04:55:37.8530478Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T04:55:37.8549275Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T04:55:37.8566149Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T04:55:37.8577259Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T04:55:37.8593748Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T04:55:37.8603381Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T04:55:37.8606563Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T04:55:37.8944023Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T04:55:37.8946627Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T04:55:38.1376504Z |                                                                                |   0% of 131.6 MiB
2026-12-23T04:55:38.2375453Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T04:55:38.2770452Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T04:55:38.3155061Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T04:55:38.3453148Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T04:55:38.3782225Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T04:55:38.4144027Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T04:55:38.4497088Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T04:55:38.4851193Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T04:55:38.5311100Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T04:55:38.5724336Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T04:55:39.7334121Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T04:55:39.7531449Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T04:55:39.7531679Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T04:55:39.7561615Z shell: /usr/bin/bash -e {0}
2026-12-23T04:55:39.7561762Z ##[endgroup]
2026-12-23T04:55:39.7739715Z Reading package lists...
2026-12-23T04:55:39.8846809Z Building dependency tree...
2026-12-23T04:55:39.8851898Z Reading state information...
2026-12-23T04:55:39.9475123Z Solving dependencies...
2026-12-23T04:55:40.0118791Z The following additional packages will be installed:
2026-12-23T04:55:40.0124093Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T04:55:40.0129524Z Suggested packages:
2026-12-23T04:55:40.0129866Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T04:55:40.0130253Z   fonts-arphic-uming fonts-nanum
2026-12-23T04:55:40.0255586Z The following NEW packages will be installed:
2026-12-23T04:55:40.0257943Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T04:55:40.0411695Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:55:40.0412325Z Need to get 3607 kB of archives.
2026-12-23T04:55:40.0412888Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T04:55:40.0413183Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:55:40.0690336Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T04:55:40.0812990Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T04:55:40.0826925Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T04:55:40.0915233Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T04:55:40.2610574Z Fetched 3607 kB in 0s (58.6 MB/s)
2026-12-23T04:55:40.2753537Z Selecting previously unselected package poppler-data.
2026-12-23T04:55:40.2797253Z (Reading database ... 
2026-12-23T04:55:40.2797523Z (Reading database ... 5%
2026-12-23T04:55:40.2797725Z (Reading database ... 10%
2026-12-23T04:55:40.2797919Z (Reading database ... 15%
2026-12-23T04:55:40.2798137Z (Reading database ... 20%
2026-12-23T04:55:40.2798317Z (Reading database ... 25%
2026-12-23T04:55:40.2798491Z (Reading database ... 30%
2026-12-23T04:55:40.2798656Z (Reading database ... 35%
2026-12-23T04:55:40.2798858Z (Reading database ... 40%
2026-12-23T04:55:40.2799036Z (Reading database ... 45%
2026-12-23T04:55:40.2799358Z (Reading database ... 50%
2026-12-23T04:55:40.2819043Z (Reading database ... 55%
2026-12-23T04:55:40.2890929Z (Reading database ... 60%
2026-12-23T04:55:40.2905421Z (Reading database ... 65%
2026-12-23T04:55:40.2918301Z (Reading database ... 70%
2026-12-23T04:55:40.2932113Z (Reading database ... 75%
2026-12-23T04:55:40.2968759Z (Reading database ... 80%
2026-12-23T04:55:40.3065885Z (Reading database ... 85%
2026-12-23T04:55:40.3199185Z (Reading database ... 90%
2026-12-23T04:55:40.3267478Z (Reading database ... 95%
2026-12-23T04:55:40.3267691Z (Reading database ... 100%
2026-12-23T04:55:40.3268050Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T04:55:40.3299696Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T04:55:40.3307096Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T04:55:40.4661783Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T04:55:40.4768519Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T04:55:40.4855136Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:55:40.5082785Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T04:55:40.5183892Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:55:40.5190091Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:55:40.5622097Z Selecting previously unselected package poppler-utils.
2026-12-23T04:55:40.5724013Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:55:40.5887747Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:55:40.6251591Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:55:40.6270641Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T04:55:40.6336398Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:55:40.6351222Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:55:40.6357432Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:55:40.6452404Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:55:40.6466554Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:55:40.6477455Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:55:41.0137400Z 
2026-12-23T04:55:41.0137944Z Running kernel seems to be up-to-date.
2026-12-23T04:55:41.0138123Z 
2026-12-23T04:55:41.0138191Z Restarting services...
2026-12-23T04:55:41.0194821Z 
2026-12-23T04:55:41.0195047Z Service restarts being deferred:
2026-12-23T04:55:41.0195378Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:55:41.0195569Z 
2026-12-23T04:55:41.0196159Z No containers need to be restarted.
2026-12-23T04:55:41.0196299Z 
2026-12-23T04:55:41.0196414Z No user sessions are running outdated binaries.
2026-12-23T04:55:41.0196552Z 
2026-12-23T04:55:41.0196706Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:55:41.5991400Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T04:55:41.5991734Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T04:55:41.6020846Z shell: /usr/bin/bash -e {0}
2026-12-23T04:55:41.6020979Z env:
2026-12-23T04:55:41.6021176Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T04:55:41.6021430Z ##[endgroup]
2026-12-23T04:55:41.6315446Z TAP version 13
2026-12-23T04:55:42.0973157Z # Subtest: Chromium renders approved coverage
2026-12-23T04:55:42.0975206Z ok 1 - Chromium renders approved coverage
2026-12-23T04:55:42.0975539Z   ---
2026-12-23T04:55:42.0975723Z   duration_ms: 217.650866
2026-12-23T04:55:42.0976074Z   type: 'test'
2026-12-23T04:55:42.0976249Z   ...
2026-12-23T04:55:42.3209772Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:55:42.3210317Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:55:42.3210624Z   ---
2026-12-23T04:55:42.3210986Z   duration_ms: 171.452349
2026-12-23T04:55:42.3211248Z   type: 'test'
2026-12-23T04:55:42.3211428Z   ...
2026-12-23T04:55:42.3211683Z # Subtest: financial report rejects foreign site
2026-12-23T04:55:42.3212570Z ok 3 - financial report rejects foreign site
2026-12-23T04:55:42.3213427Z   ---
2026-12-23T04:55:42.3213606Z   duration_ms: 27.62698
2026-12-23T04:55:42.3213801Z   type: 'test'
2026-12-23T04:55:42.3213966Z   ...
2026-12-23T04:55:43.5599722Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T04:55:43.5600272Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T04:55:43.5600568Z   ---
2026-12-23T04:55:43.5600770Z   duration_ms: 606.986127
2026-12-23T04:55:43.5600975Z   type: 'test'
2026-12-23T04:55:43.5601147Z   ...
2026-12-23T04:55:43.5602593Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:55:43.5603246Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:55:43.5603674Z   ---
2026-12-23T04:55:43.5603870Z   duration_ms: 655.983368
2026-12-23T04:55:43.5604076Z   type: 'test'
2026-12-23T04:55:43.5604239Z   ...
2026-12-23T04:55:44.3319821Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:55:44.3320592Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:55:44.3321226Z   ---
2026-12-23T04:55:44.3321576Z   duration_ms: 745.70928
2026-12-23T04:55:44.3321912Z   type: 'test'
2026-12-23T04:55:44.3322203Z   ...
2026-12-23T04:55:44.3322590Z # Subtest: evidence report rejects foreign scope
2026-12-23T04:55:44.3332715Z ok 7 - evidence report rejects foreign scope
2026-12-23T04:55:44.3332981Z   ---
2026-12-23T04:55:44.3333156Z   duration_ms: 26.271732
2026-12-23T04:55:44.3333349Z   type: 'test'
2026-12-23T04:55:44.3333512Z   ...
2026-12-23T04:55:45.4512970Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T04:55:45.4519649Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T04:55:45.4520632Z   ---
2026-12-23T04:55:45.4520913Z   duration_ms: 566.473109
2026-12-23T04:55:45.4521164Z   type: 'test'
2026-12-23T04:55:45.4521381Z   ...
2026-12-23T04:55:45.4521732Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T04:55:45.4522248Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T04:55:45.4522567Z   ---
2026-12-23T04:55:45.4522737Z   duration_ms: 578.946834
2026-12-23T04:55:45.4522923Z   type: 'test'
2026-12-23T04:55:45.4523083Z   ...
2026-12-23T04:55:45.4702034Z 1..9
2026-12-23T04:55:45.4702242Z # tests 9
2026-12-23T04:55:45.4702418Z # suites 0
2026-12-23T04:55:45.4706490Z # pass 9
2026-12-23T04:55:45.4706675Z # fail 0
2026-12-23T04:55:45.4706843Z # cancelled 0
2026-12-23T04:55:45.4707018Z # skipped 0
2026-12-23T04:55:45.4707176Z # todo 0
2026-12-23T04:55:45.4707358Z # duration_ms 3845.249971
2026-12-23T04:55:45.4788690Z ##[group]Run actions/upload-artifact@v4
2026-12-23T04:55:45.4788837Z with:
2026-12-23T04:55:45.4788962Z   name: synthetic-financial-visual-proof
2026-12-23T04:55:45.4789129Z   path: /tmp/competitive-financial*
2026-12-23T04:55:45.4789280Z   retention-days: 1
2026-12-23T04:55:45.4789400Z   if-no-files-found: error
2026-12-23T04:55:45.4789528Z   compression-level: 6
2026-12-23T04:55:45.4789645Z   overwrite: false
2026-12-23T04:55:45.4789763Z   include-hidden-files: false
2026-12-23T04:55:45.4789897Z ##[endgroup]
2026-12-23T04:55:45.5820236Z (node:3804) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:55:45.5820927Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:55:45.5865969Z With the provided path, there will be 5 files uploaded
2026-12-23T04:55:45.5896323Z Artifact name is valid!
2026-12-23T04:55:45.5896718Z Root directory input is valid!
2026-12-23T04:55:45.7869118Z Beginning upload of artifact content to blob storage
2026-12-23T04:55:45.8099968Z (node:3804) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T04:55:45.8536394Z Uploaded bytes 412970
2026-12-23T04:55:45.8659047Z Finished uploading artifact content to blob storage!
2026-12-23T04:55:45.8659656Z SHA256 digest of uploaded artifact zip is aee627c4dbc502153dd606338e2a38afe2985d43f56df6b04a7ed0179f42f826
2026-12-23T04:55:45.8660697Z Finalizing artifact upload
2026-12-23T04:55:46.1885020Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17628501428
2026-12-23T04:55:46.1885529Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 412970 bytes. Artifact ID is 17628501428
2026-12-23T04:55:46.1889216Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51251307277/artifacts/17628501428
2026-12-23T04:55:46.1997933Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T04:55:46.1998249Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T04:55:46.2027543Z shell: /usr/bin/bash -e {0}
2026-12-23T04:55:46.2027683Z ##[endgroup]
2026-12-23T04:55:46.2323812Z TAP version 13
2026-12-23T04:55:46.4625066Z # (node:3823) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:55:46.4625906Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:55:47.7991750Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:55:47.7997122Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:55:47.7997565Z   ---
2026-12-23T04:55:47.7997776Z   duration_ms: 1334.735482
2026-12-23T04:55:47.7998026Z   type: 'test'
2026-12-23T04:55:47.7998211Z   ...
2026-12-23T04:55:49.1415923Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:55:49.1416596Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T04:55:49.1416942Z   ---
2026-12-23T04:55:49.1417165Z   duration_ms: 1341.110194
2026-12-23T04:55:49.1417302Z   type: 'test'
2026-12-23T04:55:49.1417415Z   ...
2026-12-23T04:55:49.2541857Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T04:55:49.2542573Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T04:55:49.2543120Z   ---
2026-12-23T04:55:49.2543347Z   duration_ms: 116.943404
2026-12-23T04:55:49.2543485Z   type: 'test'
2026-12-23T04:55:49.2543596Z   ...
2026-12-23T04:55:49.3460955Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T04:55:49.3462219Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T04:55:49.3467943Z   ---
2026-12-23T04:55:49.3468273Z   duration_ms: 91.890447
2026-12-23T04:55:49.3468568Z   type: 'test'
2026-12-23T04:55:49.3468757Z   ...
2026-12-23T04:55:49.4364319Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T04:55:49.4376471Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T04:55:49.4376684Z   ---
2026-12-23T04:55:49.4376811Z   duration_ms: 90.095946
2026-12-23T04:55:49.4376961Z   type: 'test'
2026-12-23T04:55:49.4377078Z   ...
2026-12-23T04:55:49.5328152Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T04:55:49.5328886Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T04:55:49.5329157Z   ---
2026-12-23T04:55:49.5329348Z   duration_ms: 96.307835
2026-12-23T04:55:49.5329551Z   type: 'test'
2026-12-23T04:55:49.5329726Z   ...
2026-12-23T04:55:49.6321449Z # Subtest: Chromium adapter generic unknown
2026-12-23T04:55:49.6322164Z ok 7 - Chromium adapter generic unknown
2026-12-23T04:55:49.6322614Z   ---
2026-12-23T04:55:49.6322957Z   duration_ms: 98.483863
2026-12-23T04:55:49.6323296Z   type: 'test'
2026-12-23T04:55:49.6323607Z   ...
2026-12-23T04:55:49.7335069Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T04:55:49.7335639Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T04:55:49.7336683Z   ---
2026-12-23T04:55:49.7337123Z   duration_ms: 101.820871
2026-12-23T04:55:49.7337377Z   type: 'test'
2026-12-23T04:55:49.7337843Z   ...
2026-12-23T04:55:49.8553499Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T04:55:49.8554370Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T04:55:49.8554822Z   ---
2026-12-23T04:55:49.8555182Z   duration_ms: 121.938225
2026-12-23T04:55:49.8555501Z   type: 'test'
2026-12-23T04:55:49.8556044Z   ...
2026-12-23T04:55:49.9722644Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T04:55:49.9786734Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T04:55:49.9787163Z   ---
2026-12-23T04:55:49.9787346Z   duration_ms: 116.920919
2026-12-23T04:55:49.9787490Z   type: 'test'
2026-12-23T04:55:49.9787601Z   ...
2026-12-23T04:55:50.0889136Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T04:55:50.0889785Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T04:55:50.0890132Z   ---
2026-12-23T04:55:50.0890337Z   duration_ms: 116.59776
2026-12-23T04:55:50.0890714Z   type: 'test'
2026-12-23T04:55:50.0890945Z   ...
2026-12-23T04:55:50.2148212Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T04:55:50.2148860Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T04:55:50.2149126Z   ---
2026-12-23T04:55:50.2149340Z   duration_ms: 125.946654
2026-12-23T04:55:50.2149614Z   type: 'test'
2026-12-23T04:55:50.2149809Z   ...
2026-12-23T04:55:50.3391637Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T04:55:50.3392516Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T04:55:50.3393210Z   ---
2026-12-23T04:55:50.3393663Z   duration_ms: 120.428357
2026-12-23T04:55:50.3394072Z   type: 'test'
2026-12-23T04:55:50.3394389Z   ...
2026-12-23T04:55:50.3394949Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T04:55:50.3395629Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T04:55:50.3396329Z   ---
2026-12-23T04:55:50.3396661Z   duration_ms: 0.559081
2026-12-23T04:55:50.3397005Z   type: 'test'
2026-12-23T04:55:50.3397317Z   ...
2026-12-23T04:55:50.3397765Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T04:55:50.3398266Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T04:55:50.3398552Z   ---
2026-12-23T04:55:50.3398779Z   duration_ms: 0.100721
2026-12-23T04:55:50.3399016Z   type: 'test'
2026-12-23T04:55:50.3399237Z   ...
2026-12-23T04:55:50.3399543Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T04:55:50.3399901Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T04:55:50.3400183Z   ---
2026-12-23T04:55:50.3400404Z   duration_ms: 0.094072
2026-12-23T04:55:50.3400637Z   type: 'test'
2026-12-23T04:55:50.3400861Z   ...
2026-12-23T04:55:50.3401192Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T04:55:50.3401609Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T04:55:50.3401926Z   ---
2026-12-23T04:55:50.3402150Z   duration_ms: 0.298809
2026-12-23T04:55:50.3402388Z   type: 'test'
2026-12-23T04:55:50.3402607Z   ...
2026-12-23T04:55:50.3402922Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T04:55:50.3403319Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T04:55:50.3403625Z   ---
2026-12-23T04:55:50.3403903Z   duration_ms: 0.094021
2026-12-23T04:55:50.3404163Z   type: 'test'
2026-12-23T04:55:50.3404393Z   ...
2026-12-23T04:55:50.3404691Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T04:55:50.3405055Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T04:55:50.3405338Z   ---
2026-12-23T04:55:50.3405556Z   duration_ms: 0.075884
2026-12-23T04:55:50.3405974Z   type: 'test'
2026-12-23T04:55:50.3406241Z   ...
2026-12-23T04:55:52.0666019Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:55:52.0667124Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:55:52.0667509Z   ---
2026-12-23T04:55:52.0667694Z   duration_ms: 1727.216502
2026-12-23T04:55:52.0667904Z   type: 'test'
2026-12-23T04:55:52.0668080Z   ...
2026-12-23T04:55:53.9673728Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:55:53.9674476Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:55:53.9674911Z   ---
2026-12-23T04:55:53.9675103Z   duration_ms: 1900.535144
2026-12-23T04:55:53.9675310Z   type: 'test'
2026-12-23T04:55:53.9675483Z   ...
2026-12-23T04:55:53.9675901Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T04:55:53.9676853Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T04:55:53.9677131Z   ---
2026-12-23T04:55:53.9677305Z   duration_ms: 0.408645
2026-12-23T04:55:53.9677647Z   type: 'test'
2026-12-23T04:55:53.9677819Z   ...
2026-12-23T04:55:55.8600185Z # Subtest: functional guarded platform fixture generic
2026-12-23T04:55:55.8600864Z ok 23 - functional guarded platform fixture generic
2026-12-23T04:55:55.8601189Z   ---
2026-12-23T04:55:55.8601383Z   duration_ms: 1892.660043
2026-12-23T04:55:55.8601644Z   type: 'test'
2026-12-23T04:55:55.8601814Z   ...
2026-12-23T04:55:57.7455442Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T04:55:57.7456026Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T04:55:57.7456340Z   ---
2026-12-23T04:55:57.7456535Z   duration_ms: 1885.56154
2026-12-23T04:55:57.7456793Z   type: 'test'
2026-12-23T04:55:57.7456975Z   ...
2026-12-23T04:55:59.6559218Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T04:55:59.6559950Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T04:55:59.6560235Z   ---
2026-12-23T04:55:59.6560423Z   duration_ms: 1910.262511
2026-12-23T04:55:59.6560629Z   type: 'test'
2026-12-23T04:55:59.6560812Z   ...
2026-12-23T04:56:01.6188457Z # Subtest: functional guarded platform fixture Magento
2026-12-23T04:56:01.6189025Z ok 26 - functional guarded platform fixture Magento
2026-12-23T04:56:01.6189287Z   ---
2026-12-23T04:56:01.6189501Z   duration_ms: 1962.728444
2026-12-23T04:56:01.6189711Z   type: 'test'
2026-12-23T04:56:01.6189894Z   ...
2026-12-23T04:56:03.5398711Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T04:56:03.5399419Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T04:56:03.5399798Z   ---
2026-12-23T04:56:03.5400072Z   duration_ms: 1917.781656
2026-12-23T04:56:03.5400360Z   type: 'test'
2026-12-23T04:56:03.5400610Z   ...
2026-12-23T04:56:03.5400978Z # Subtest: financial threshold boundaries after discount
2026-12-23T04:56:03.5401463Z ok 28 - financial threshold boundaries after discount
2026-12-23T04:56:03.5401804Z   ---
2026-12-23T04:56:03.5402059Z   duration_ms: 0.443908
2026-12-23T04:56:03.5402331Z   type: 'test'
2026-12-23T04:56:03.5402585Z   ...
2026-12-23T04:56:03.5403014Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:56:03.5403566Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:56:03.5403959Z   ---
2026-12-23T04:56:03.5404206Z   duration_ms: 0.168443
2026-12-23T04:56:03.5405181Z   type: 'test'
2026-12-23T04:56:03.5405438Z   ...
2026-12-23T04:56:03.5405985Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T04:56:03.5406537Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T04:56:03.5406928Z   ---
2026-12-23T04:56:03.5407100Z   duration_ms: 0.136205
2026-12-23T04:56:03.5407358Z   type: 'test'
2026-12-23T04:56:03.5407530Z   ...
2026-12-23T04:56:03.5407832Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T04:56:03.5408233Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T04:56:03.5408519Z   ---
2026-12-23T04:56:03.5408695Z   duration_ms: 0.082434
2026-12-23T04:56:03.5408933Z   type: 'test'
2026-12-23T04:56:03.5409102Z   ...
2026-12-23T04:56:03.6987028Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:56:03.6988121Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:56:03.6988600Z   ---
2026-12-23T04:56:03.6988787Z   duration_ms: 161.009008
2026-12-23T04:56:03.6989002Z   type: 'test'
2026-12-23T04:56:03.6989173Z   ...
2026-12-23T04:56:05.4910250Z # Subtest: guarded selector recovery approved
2026-12-23T04:56:05.4910996Z ok 33 - guarded selector recovery approved
2026-12-23T04:56:05.4911264Z   ---
2026-12-23T04:56:05.4911522Z   duration_ms: 1792.439814
2026-12-23T04:56:05.4911808Z   type: 'test'
2026-12-23T04:56:05.4912027Z   ...
2026-12-23T04:56:06.6829136Z # Subtest: guarded selector recovery missing
2026-12-23T04:56:06.6829851Z ok 34 - guarded selector recovery missing
2026-12-23T04:56:06.6830321Z   ---
2026-12-23T04:56:06.6830547Z   duration_ms: 1191.648664
2026-12-23T04:56:06.6831017Z   type: 'test'
2026-12-23T04:56:06.6831189Z   ...
2026-12-23T04:56:07.6182113Z # Subtest: guarded selector recovery wrong-path
2026-12-23T04:56:07.6182562Z ok 35 - guarded selector recovery wrong-path
2026-12-23T04:56:07.6183037Z   ---
2026-12-23T04:56:07.6183223Z   duration_ms: 935.523332
2026-12-23T04:56:07.6183424Z   type: 'test'
2026-12-23T04:56:07.6183592Z   ...
2026-12-23T04:56:08.5574874Z # Subtest: guarded selector recovery ambiguous
2026-12-23T04:56:08.5575325Z ok 36 - guarded selector recovery ambiguous
2026-12-23T04:56:08.5576344Z   ---
2026-12-23T04:56:08.5576534Z   duration_ms: 939.166635
2026-12-23T04:56:08.5576787Z   type: 'test'
2026-12-23T04:56:08.5576965Z   ...
2026-12-23T04:56:09.5139606Z # Subtest: guarded selector recovery wrong-target
2026-12-23T04:56:09.5140131Z ok 37 - guarded selector recovery wrong-target
2026-12-23T04:56:09.5140440Z   ---
2026-12-23T04:56:09.5140690Z   duration_ms: 958.865962
2026-12-23T04:56:09.5140893Z   type: 'test'
2026-12-23T04:56:09.5141080Z   ...
2026-12-23T04:56:09.5259500Z 1..37
2026-12-23T04:56:09.5259739Z # tests 37
2026-12-23T04:56:09.5259925Z # suites 0
2026-12-23T04:56:09.5263864Z # pass 37
2026-12-23T04:56:09.5269243Z # fail 0
2026-12-23T04:56:09.5269447Z # cancelled 0
2026-12-23T04:56:09.5269630Z # skipped 0
2026-12-23T04:56:09.5269795Z # todo 0
2026-12-23T04:56:09.5269960Z # duration_ms 23300.069445
2026-12-23T04:56:09.5327626Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T04:56:09.5327872Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T04:56:09.5357795Z shell: /usr/bin/bash -e {0}
2026-12-23T04:56:09.5357935Z ##[endgroup]
2026-12-23T04:56:09.5655344Z TAP version 13
2026-12-23T04:56:09.8313023Z # (node:6325) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:56:09.8314006Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:56:09.8392452Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T04:56:09.8399051Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T04:56:09.8399381Z   ---
2026-12-23T04:56:09.8399571Z   duration_ms: 7.968461
2026-12-23T04:56:09.8399766Z   type: 'test'
2026-12-23T04:56:09.8399935Z   ...
2026-12-23T04:56:09.8400618Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:56:09.8416484Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:56:09.8416880Z   ---
2026-12-23T04:56:09.8417186Z   duration_ms: 0.676488
2026-12-23T04:56:09.8417491Z   type: 'test'
2026-12-23T04:56:09.8417721Z   ...
2026-12-23T04:56:09.8418061Z # Subtest: timeout before commit permits safe retry
2026-12-23T04:56:09.8418552Z ok 3 - timeout before commit permits safe retry
2026-12-23T04:56:09.8418790Z   ---
2026-12-23T04:56:09.8418954Z   duration_ms: 0.583167
2026-12-23T04:56:09.8419144Z   type: 'test'
2026-12-23T04:56:09.8419309Z   ...
2026-12-23T04:56:09.8419485Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T04:56:09.8419828Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T04:56:09.8420090Z   ---
2026-12-23T04:56:09.8420246Z   duration_ms: 0.086701
2026-12-23T04:56:09.8420372Z   type: 'test'
2026-12-23T04:56:09.8420478Z   ...
2026-12-23T04:56:09.8420643Z # Subtest: decline and cancellation never create orders
2026-12-23T04:56:09.8420920Z ok 5 - decline and cancellation never create orders
2026-12-23T04:56:09.8421171Z   ---
2026-12-23T04:56:09.8421275Z   duration_ms: 0.137197
2026-12-23T04:56:09.8421447Z   type: 'test'
2026-12-23T04:56:09.8421617Z   ...
2026-12-23T04:56:09.8421912Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:56:09.8422372Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:56:09.8422658Z   ---
2026-12-23T04:56:09.8422818Z   duration_ms: 5.636321
2026-12-23T04:56:09.8423003Z   type: 'test'
2026-12-23T04:56:09.8423168Z   ...
2026-12-23T04:56:10.2969521Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:56:10.2970177Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:56:10.2970545Z   ---
2026-12-23T04:56:10.2970761Z   duration_ms: 691.009119
2026-12-23T04:56:10.2970971Z   type: 'test'
2026-12-23T04:56:10.2971091Z   ...
2026-12-23T04:56:10.3139158Z 1..7
2026-12-23T04:56:10.3139387Z # tests 7
2026-12-23T04:56:10.3139586Z # suites 0
2026-12-23T04:56:10.3139775Z # pass 7
2026-12-23T04:56:10.3139956Z # fail 0
2026-12-23T04:56:10.3140148Z # cancelled 0
2026-12-23T04:56:10.3140353Z # skipped 0
2026-12-23T04:56:10.3140534Z # todo 0
2026-12-23T04:56:10.3140743Z # duration_ms 754.992402
2026-12-23T04:56:10.3202650Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T04:56:10.3202862Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T04:56:10.3233664Z shell: /usr/bin/bash -e {0}
2026-12-23T04:56:10.3233810Z ##[endgroup]
2026-12-23T04:56:10.3648249Z (node:6409) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:56:10.3648922Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:56:10.8314198Z 
2026-12-23T04:56:10.8314638Z Running 16 tests using 2 workers
2026-12-23T04:56:10.8315064Z 
2026-12-23T04:56:11.1621852Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (35ms)
2026-12-23T04:56:11.1675922Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (34ms)
2026-12-23T04:56:11.1781672Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (12ms)
2026-12-23T04:56:11.1962200Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (20ms)
2026-12-23T04:56:11.1984212Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (12ms)
2026-12-23T04:56:11.2085016Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (10ms)
2026-12-23T04:56:11.2108641Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (12ms)
2026-12-23T04:56:11.2247963Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (13ms)
2026-12-23T04:56:11.2271574Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (9ms)
2026-12-23T04:56:12.3519846Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (1.1s)
2026-12-23T04:56:12.3808909Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (1.1s)
2026-12-23T04:56:12.5774238Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (222ms)
2026-12-23T04:56:13.9683677Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (1.6s)
2026-12-23T04:56:15.2169116Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (2.6s)
2026-12-23T04:56:15.2392718Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (1.3s)
2026-12-23T04:56:15.4264041Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (204ms)
2026-12-23T04:56:15.4694961Z 
2026-12-23T04:56:15.4698075Z   16 passed (4.8s)
2026-12-23T04:56:15.7956214Z 
2026-12-23T04:56:15.7957050Z Running 16 tests using 2 workers
2026-12-23T04:56:15.7957729Z 
2026-12-23T04:56:16.1163558Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (26ms)
2026-12-23T04:56:16.1374082Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (17ms)
2026-12-23T04:56:16.1396040Z   ✘   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (43ms)
2026-12-23T04:56:16.1746957Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (19ms)
2026-12-23T04:56:16.4780432Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (51ms)
2026-12-23T04:56:16.5257545Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (33ms)
2026-12-23T04:56:16.7997292Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (41ms)
2026-12-23T04:56:16.8527542Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (33ms)
2026-12-23T04:56:16.8953322Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (43ms)
2026-12-23T04:56:17.5316653Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (340ms)
2026-12-23T04:56:17.6530992Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (372ms)
2026-12-23T04:56:17.8101243Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (266ms)
2026-12-23T04:56:18.0940081Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (402ms)
2026-12-23T04:56:18.1323720Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (315ms)
2026-12-23T04:56:18.4192112Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (233ms)
2026-12-23T04:56:18.7776382Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (313ms)
2026-12-23T04:56:18.8223352Z 
2026-12-23T04:56:18.8226129Z 
2026-12-23T04:56:18.8231436Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T04:56:18.8231769Z 
2026-12-23T04:56:18.8231898Z     Error: API-TYPE price
2026-12-23T04:56:18.8231991Z 
2026-12-23T04:56:18.8232141Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:56:18.8232276Z 
2026-12-23T04:56:18.8232334Z     Expected: "number"
2026-12-23T04:56:18.8232477Z     Received: "string"
2026-12-23T04:56:18.8232554Z 
2026-12-23T04:56:18.8232647Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:56:18.8232873Z       38 |             const value=field(body,check.path);
2026-12-23T04:56:18.8233443Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:56:18.8234111Z          |                                                                                                                                            ^
2026-12-23T04:56:18.8234681Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:56:18.8235082Z       41 |           }
2026-12-23T04:56:18.8235268Z       42 |         }
2026-12-23T04:56:18.8235707Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-NWfPAZ/tests/api.spec.ts:39:140
2026-12-23T04:56:18.8236151Z 
2026-12-23T04:56:18.8236240Z     Error: API-VALUE price
2026-12-23T04:56:18.8236371Z 
2026-12-23T04:56:18.8236499Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:56:18.8236626Z 
2026-12-23T04:56:18.8236719Z     Expected: 1200
2026-12-23T04:56:18.8236901Z     Received: "1200"
2026-12-23T04:56:18.8237013Z 
2026-12-23T04:56:18.8237142Z       38 |             const value=field(body,check.path);
2026-12-23T04:56:18.8237634Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:56:18.8238181Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:56:18.8238507Z          |                                                                                             ^
2026-12-23T04:56:18.8238684Z       41 |           }
2026-12-23T04:56:18.8238802Z       42 |         }
2026-12-23T04:56:18.8239262Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:56:18.8240196Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-NWfPAZ/tests/api.spec.ts:40:93
2026-12-23T04:56:18.8240503Z 
2026-12-23T04:56:18.8241121Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T04:56:18.8241379Z 
2026-12-23T04:56:18.8241591Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:56:18.8241945Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:56:18.8242156Z     Usage:
2026-12-23T04:56:18.8242222Z 
2026-12-23T04:56:18.8242740Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:56:18.8243039Z 
2026-12-23T04:56:18.8243346Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:56:18.8243578Z 
2026-12-23T04:56:18.8243847Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:56:18.8244029Z 
2026-12-23T04:56:18.8244091Z     Error: API-CONTENT-TYPE
2026-12-23T04:56:18.8244178Z 
2026-12-23T04:56:18.8244255Z     expect(received).toMatch(expected)
2026-12-23T04:56:18.8244361Z 
2026-12-23T04:56:18.8244464Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T04:56:18.8244672Z     Received string:  "application/json-seq"
2026-12-23T04:56:18.8244777Z 
2026-12-23T04:56:18.8244873Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:56:18.8245127Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:56:18.8245460Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:56:18.8245726Z          |                                                 ^
2026-12-23T04:56:18.8246352Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:56:18.8246871Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:56:18.8247195Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:56:18.8247520Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-NWfPAZ/tests/api.spec.ts:34:49
2026-12-23T04:56:18.8247737Z 
2026-12-23T04:56:18.8248066Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:56:18.8248271Z 
2026-12-23T04:56:18.8248482Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:56:18.8248832Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:56:18.8249044Z     Usage:
2026-12-23T04:56:18.8249111Z 
2026-12-23T04:56:18.8249345Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:56:18.8249674Z 
2026-12-23T04:56:18.8249856Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:56:18.8249997Z 
2026-12-23T04:56:18.8250194Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T04:56:18.8250369Z 
2026-12-23T04:56:18.8250443Z     Error: API-HEADER X-Stock-Version
2026-12-23T04:56:18.8250546Z 
2026-12-23T04:56:18.8250630Z     expect(received).toContain(expected) // indexOf
2026-12-23T04:56:18.8250748Z 
2026-12-23T04:56:18.8250808Z     Expected substring: "v2"
2026-12-23T04:56:18.8250948Z     Received string:    "v1"
2026-12-23T04:56:18.8251031Z 
2026-12-23T04:56:18.8251189Z       27 |         const headers = r.headers();
2026-12-23T04:56:18.8251402Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:56:18.8251672Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T04:56:18.8251930Z          |                                                                    ^
2026-12-23T04:56:18.8252098Z       30 |         }
2026-12-23T04:56:18.8252323Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T04:56:18.8252580Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:56:18.8252870Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-NWfPAZ/tests/api.spec.ts:29:68
2026-12-23T04:56:18.8253060Z 
2026-12-23T04:56:18.8253271Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T04:56:18.8253607Z 
2026-12-23T04:56:18.8253815Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:56:18.8254195Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:56:18.8254399Z     Usage:
2026-12-23T04:56:18.8254458Z 
2026-12-23T04:56:18.8254679Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:56:18.8254877Z 
2026-12-23T04:56:18.8255052Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:56:18.8255196Z 
2026-12-23T04:56:18.8255394Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T04:56:18.8255572Z 
2026-12-23T04:56:18.8255625Z     Error: API-STATUS
2026-12-23T04:56:18.8255704Z 
2026-12-23T04:56:18.8255926Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:56:18.8256047Z 
2026-12-23T04:56:18.8256103Z     Expected: 204
2026-12-23T04:56:18.8256229Z     Received: 200
2026-12-23T04:56:18.8256301Z 
2026-12-23T04:56:18.8256416Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:56:18.8256570Z       24 |         }
2026-12-23T04:56:18.8256749Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:56:18.8256967Z          |                                          ^
2026-12-23T04:56:18.8257273Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:56:18.8257538Z       27 |         const headers = r.headers();
2026-12-23T04:56:18.8257748Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:56:18.8258048Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-NWfPAZ/tests/api.spec.ts:25:42
2026-12-23T04:56:18.8258243Z 
2026-12-23T04:56:18.8258449Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T04:56:18.8258639Z 
2026-12-23T04:56:18.8258849Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:56:18.8259172Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:56:18.8259372Z     Usage:
2026-12-23T04:56:18.8259431Z 
2026-12-23T04:56:18.8259788Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:56:18.8259984Z 
2026-12-23T04:56:18.8260162Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:56:18.8260307Z 
2026-12-23T04:56:18.8260506Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T04:56:18.8260678Z 
2026-12-23T04:56:18.8260740Z     Error: API-JSON-PARSE
2026-12-23T04:56:18.8260824Z 
2026-12-23T04:56:18.8260960Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:56:18.8261490Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:56:18.8261814Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:56:18.8262063Z          |                                                           ^
2026-12-23T04:56:18.8262338Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:56:18.8262597Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:56:18.8262797Z       38 |             const value=field(body,check.path);
2026-12-23T04:56:18.8263081Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-NWfPAZ/tests/api.spec.ts:35:59
2026-12-23T04:56:18.8263440Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-NWfPAZ/tests/api.spec.ts:35:24
2026-12-23T04:56:18.8263632Z 
2026-12-23T04:56:18.8263850Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T04:56:18.8264049Z 
2026-12-23T04:56:18.8264252Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:56:18.8264582Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:56:18.8264791Z     Usage:
2026-12-23T04:56:18.8264856Z 
2026-12-23T04:56:18.8265075Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:56:18.8265277Z 
2026-12-23T04:56:18.8265457Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:56:18.8265600Z 
2026-12-23T04:56:18.8265927Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T04:56:18.8266108Z 
2026-12-23T04:56:18.8266164Z     Error: API-STATUS
2026-12-23T04:56:18.8266239Z 
2026-12-23T04:56:18.8266335Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:56:18.8266468Z 
2026-12-23T04:56:18.8266518Z     Expected: 404
2026-12-23T04:56:18.8266640Z     Received: 403
2026-12-23T04:56:18.8266707Z 
2026-12-23T04:56:18.8266813Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:56:18.8266966Z       24 |         }
2026-12-23T04:56:18.8267238Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:56:18.8267443Z          |                                          ^
2026-12-23T04:56:18.8267742Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:56:18.8267996Z       27 |         const headers = r.headers();
2026-12-23T04:56:18.8268201Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:56:18.8268498Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-NWfPAZ/tests/api.spec.ts:25:42
2026-12-23T04:56:18.8268693Z 
2026-12-23T04:56:18.8269009Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T04:56:18.8269238Z 
2026-12-23T04:56:18.8269470Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:56:18.8269819Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:56:18.8270038Z     Usage:
2026-12-23T04:56:18.8270102Z 
2026-12-23T04:56:18.8270329Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:56:18.8270542Z 
2026-12-23T04:56:18.8270724Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:56:18.8270868Z 
2026-12-23T04:56:18.8271069Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T04:56:18.8271251Z 
2026-12-23T04:56:18.8271321Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T04:56:18.8271410Z 
2026-12-23T04:56:18.8271496Z     expect(received).toHaveLength(expected)
2026-12-23T04:56:18.8271603Z 
2026-12-23T04:56:18.8271653Z     Expected length: 1
2026-12-23T04:56:18.8271783Z     Received length: 2
2026-12-23T04:56:18.8272008Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T04:56:18.8272186Z 
2026-12-23T04:56:18.8272257Z       40 |         const body=await r.json();
2026-12-23T04:56:18.8272466Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T04:56:18.8272727Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T04:56:18.8272964Z          |                                                   ^
2026-12-23T04:56:18.8273320Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T04:56:18.8273620Z       44 |       });
2026-12-23T04:56:18.8273736Z       45 |     }
2026-12-23T04:56:18.8273991Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-NWfPAZ/tests/sandbox.spec.ts:42:51
2026-12-23T04:56:18.8274194Z 
2026-12-23T04:56:18.8274397Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:56:18.8274779Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T04:56:18.8275216Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:56:18.8275360Z 
2026-12-23T04:56:18.8275555Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:56:18.8276093Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T04:56:18.8276449Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:56:18.8276593Z 
2026-12-23T04:56:18.8276939Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T04:56:18.8277150Z 
2026-12-23T04:56:18.8277353Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:56:18.8277732Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:56:18.8288308Z     Usage:
2026-12-23T04:56:18.8288384Z 
2026-12-23T04:56:18.8288689Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:56:18.8288932Z 
2026-12-23T04:56:18.8289120Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:56:18.8289270Z 
2026-12-23T04:56:18.8289486Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T04:56:18.8289669Z 
2026-12-23T04:56:18.8289743Z     Error: CRM-RECEIPT-MISSING
2026-12-23T04:56:18.8289841Z 
2026-12-23T04:56:18.8289961Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:56:18.8290084Z 
2026-12-23T04:56:18.8290146Z     - Expected  - 6
2026-12-23T04:56:18.8290274Z     + Received  + 1
2026-12-23T04:56:18.8290348Z 
2026-12-23T04:56:18.8290399Z     - Array [
2026-12-23T04:56:18.8290515Z     -   Object {
2026-12-23T04:56:18.8290666Z     -     "email": "qa@example.invalid",
2026-12-23T04:56:18.8290857Z     -     "message": "Synthetic QA fixture message",
2026-12-23T04:56:18.8291016Z     -   },
2026-12-23T04:56:18.8291128Z     - ]
2026-12-23T04:56:18.8291233Z     + Array []
2026-12-23T04:56:18.8291302Z 
2026-12-23T04:56:18.8291412Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T04:56:18.8291611Z       72 |       const body=await r.json();
2026-12-23T04:56:18.8291962Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T04:56:18.8292289Z          |                                                   ^
2026-12-23T04:56:18.8292449Z       74 |     });
2026-12-23T04:56:18.8292569Z       75 |   });
2026-12-23T04:56:18.8292680Z       76 | }
2026-12-23T04:56:18.8292931Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-NWfPAZ/tests/sandbox.spec.ts:73:51
2026-12-23T04:56:18.8293136Z 
2026-12-23T04:56:18.8293352Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:56:18.8293719Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T04:56:18.8294086Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:56:18.8294231Z 
2026-12-23T04:56:18.8294433Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:56:18.8294770Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T04:56:18.8295126Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:56:18.8295271Z 
2026-12-23T04:56:18.8295489Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T04:56:18.8295693Z 
2026-12-23T04:56:18.8296026Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:56:18.8296508Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:56:18.8296721Z     Usage:
2026-12-23T04:56:18.8296786Z 
2026-12-23T04:56:18.8297014Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:56:18.8297228Z 
2026-12-23T04:56:18.8297412Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:56:18.8297558Z 
2026-12-23T04:56:18.8297604Z   8 failed
2026-12-23T04:56:18.8297871Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T04:56:18.8298327Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:56:18.8298702Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T04:56:18.8299070Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T04:56:18.8299446Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T04:56:18.8299810Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T04:56:18.8300194Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T04:56:18.8300564Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T04:56:18.8300798Z   8 passed (3.1s)
2026-12-23T04:56:19.1635032Z 
2026-12-23T04:56:19.1643986Z Running 16 tests using 2 workers
2026-12-23T04:56:19.1644271Z 
2026-12-23T04:56:19.4857836Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (32ms)
2026-12-23T04:56:19.4858821Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (27ms)
2026-12-23T04:56:19.5098683Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (18ms)
2026-12-23T04:56:19.5247647Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (9ms)
2026-12-23T04:56:19.5367995Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (10ms)
2026-12-23T04:56:19.5408703Z   ✘   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (33ms)
2026-12-23T04:56:19.5496383Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (10ms)
2026-12-23T04:56:19.5615425Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (8ms)
2026-12-23T04:56:19.9282289Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (301ms)
2026-12-23T04:56:19.9597971Z   ✓  10 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (33ms)
2026-12-23T04:56:20.2417569Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (305ms)
2026-12-23T04:56:20.3577644Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (333ms)
2026-12-23T04:56:20.5774447Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (329ms)
2026-12-23T04:56:20.6721344Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (310ms)
2026-12-23T04:56:20.9246607Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (342ms)
2026-12-23T04:56:20.9515462Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (275ms)
2026-12-23T04:56:20.9981725Z 
2026-12-23T04:56:20.9984080Z 
2026-12-23T04:56:20.9989096Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:56:20.9989383Z 
2026-12-23T04:56:20.9989459Z     Error: API-VALUE items
2026-12-23T04:56:20.9989597Z 
2026-12-23T04:56:20.9989780Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:56:20.9989971Z 
2026-12-23T04:56:20.9990053Z     - Expected  - 1
2026-12-23T04:56:20.9990249Z     + Received  + 1
2026-12-23T04:56:20.9990351Z 
2026-12-23T04:56:20.9990428Z       Array [
2026-12-23T04:56:20.9990598Z         Object {
2026-12-23T04:56:20.9990790Z           "page": 2,
2026-12-23T04:56:20.9990985Z     -     "sku": "T44",
2026-12-23T04:56:20.9991180Z     +     "sku": "T43",
2026-12-23T04:56:20.9991361Z         },
2026-12-23T04:56:20.9991530Z       ]
2026-12-23T04:56:20.9991617Z 
2026-12-23T04:56:20.9991777Z       38 |             const value=field(body,check.path);
2026-12-23T04:56:20.9992403Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:56:20.9993140Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:56:20.9993552Z          |                                                                                             ^
2026-12-23T04:56:20.9993744Z       41 |           }
2026-12-23T04:56:20.9993864Z       42 |         }
2026-12-23T04:56:20.9994283Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:56:20.9994809Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-NWfPAZ/tests/api.spec.ts:40:93
2026-12-23T04:56:20.9995002Z 
2026-12-23T04:56:20.9995294Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:56:20.9995706Z 
2026-12-23T04:56:20.9996122Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:56:20.9996645Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:56:20.9997151Z     Usage:
2026-12-23T04:56:20.9997250Z 
2026-12-23T04:56:20.9997635Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:56:20.9997961Z 
2026-12-23T04:56:20.9998272Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:56:20.9998521Z 
2026-12-23T04:56:20.9998592Z   1 failed
2026-12-23T04:56:20.9999055Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:56:20.9999412Z   15 passed (1.9s)
2026-12-23T04:56:21.0109961Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T04:56:21.0297285Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T04:56:21.0297572Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T04:56:21.0326613Z shell: /usr/bin/bash -e {0}
2026-12-23T04:56:21.0326765Z ##[endgroup]
2026-12-23T04:56:21.0607983Z TAP version 13
2026-12-23T04:56:21.0855417Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T04:56:21.0858234Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T04:56:21.0858642Z   ---
2026-12-23T04:56:21.0859099Z   duration_ms: 0.580344
2026-12-23T04:56:21.0859651Z   type: 'test'
2026-12-23T04:56:21.0859964Z   ...
2026-12-23T04:56:21.0862165Z # Subtest: API-VALUE price
2026-12-23T04:56:21.0863104Z ok 2 - API-VALUE price
2026-12-23T04:56:21.0863425Z   ---
2026-12-23T04:56:21.0863616Z   duration_ms: 0.216987
2026-12-23T04:56:21.0863896Z   type: 'test'
2026-12-23T04:56:21.0864082Z   ...
2026-12-23T04:56:21.0864283Z # Subtest: ECONNREFUSED
2026-12-23T04:56:21.0865165Z ok 3 - ECONNREFUSED
2026-12-23T04:56:21.0865592Z   ---
2026-12-23T04:56:21.0866002Z   duration_ms: 0.05302
2026-12-23T04:56:21.0866208Z   type: 'test'
2026-12-23T04:56:21.0866429Z   ...
2026-12-23T04:56:21.0866658Z # Subtest: strict mode violation
2026-12-23T04:56:21.0867148Z ok 4 - strict mode violation
2026-12-23T04:56:21.0867370Z   ---
2026-12-23T04:56:21.0867541Z   duration_ms: 0.468585
2026-12-23T04:56:21.0867739Z   type: 'test'
2026-12-23T04:56:21.0867907Z   ...
2026-12-23T04:56:21.0868274Z # Subtest: arbitrary failure
2026-12-23T04:56:21.0868677Z ok 5 - arbitrary failure
2026-12-23T04:56:21.0868908Z   ---
2026-12-23T04:56:21.0869086Z   duration_ms: 0.168434
2026-12-23T04:56:21.0869347Z   type: 'test'
2026-12-23T04:56:21.0869524Z   ...
2026-12-23T04:56:21.0869775Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T04:56:21.0870955Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T04:56:21.0871218Z   ---
2026-12-23T04:56:21.0871396Z   duration_ms: 0.075864
2026-12-23T04:56:21.0871683Z   type: 'test'
2026-12-23T04:56:21.0871871Z   ...
2026-12-23T04:56:21.0872262Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:56:21.0872858Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:56:21.0873239Z   ---
2026-12-23T04:56:21.0873418Z   duration_ms: 0.571089
2026-12-23T04:56:21.0873655Z   type: 'test'
2026-12-23T04:56:21.0873842Z   ...
2026-12-23T04:56:21.0922344Z 1..7
2026-12-23T04:56:21.0922524Z # tests 7
2026-12-23T04:56:21.0922705Z # suites 0
2026-12-23T04:56:21.0922870Z # pass 7
2026-12-23T04:56:21.0923026Z # fail 0
2026-12-23T04:56:21.0923197Z # cancelled 0
2026-12-23T04:56:21.0923376Z # skipped 0
2026-12-23T04:56:21.0923542Z # todo 0
2026-12-23T04:56:21.0926292Z # duration_ms 38.041942
2026-12-23T04:56:21.0981613Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T04:56:21.0981899Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T04:56:21.1010637Z shell: /usr/bin/bash -e {0}
2026-12-23T04:56:21.1010777Z ##[endgroup]
2026-12-23T04:56:21.1302861Z TAP version 13
2026-12-23T04:56:21.4791452Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T04:56:21.4794280Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T04:56:21.4795404Z   ---
2026-12-23T04:56:21.4795616Z   duration_ms: 121.697131
2026-12-23T04:56:21.4795994Z   type: 'test'
2026-12-23T04:56:21.4796184Z   ...
2026-12-23T04:56:21.5710385Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T04:56:21.5711135Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T04:56:21.5711405Z   ---
2026-12-23T04:56:21.5711590Z   duration_ms: 91.902478
2026-12-23T04:56:21.5711794Z   type: 'test'
2026-12-23T04:56:21.5711966Z   ...
2026-12-23T04:56:21.6873045Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T04:56:21.6873890Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T04:56:21.6874458Z   ---
2026-12-23T04:56:21.6874778Z   duration_ms: 116.463934
2026-12-23T04:56:21.6875065Z   type: 'test'
2026-12-23T04:56:21.6875237Z   ...
2026-12-23T04:56:21.7917496Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T04:56:21.7918137Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T04:56:21.7918487Z   ---
2026-12-23T04:56:21.7918686Z   duration_ms: 104.167498
2026-12-23T04:56:21.7918906Z   type: 'test'
2026-12-23T04:56:21.7919086Z   ...
2026-12-23T04:56:21.8938933Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T04:56:21.8956660Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T04:56:21.8975470Z   ---
2026-12-23T04:56:21.8976248Z   duration_ms: 102.395779
2026-12-23T04:56:21.8976697Z   type: 'test'
2026-12-23T04:56:21.8976965Z   ...
2026-12-23T04:56:21.9144542Z 1..5
2026-12-23T04:56:21.9144746Z # tests 5
2026-12-23T04:56:21.9144923Z # suites 0
2026-12-23T04:56:21.9145106Z # pass 5
2026-12-23T04:56:21.9145272Z # fail 0
2026-12-23T04:56:21.9145438Z # cancelled 0
2026-12-23T04:56:21.9145625Z # skipped 0
2026-12-23T04:56:21.9145891Z # todo 0
2026-12-23T04:56:21.9146225Z # duration_ms 791.313441
2026-12-23T04:56:21.9208923Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T04:56:21.9209229Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T04:56:21.9241797Z shell: /usr/bin/bash -e {0}
2026-12-23T04:56:21.9241949Z ##[endgroup]
2026-12-23T04:56:21.9540761Z TAP version 13
2026-12-23T04:56:22.1857509Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T04:56:22.1875692Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T04:56:22.1876163Z   ---
2026-12-23T04:56:22.1876358Z   duration_ms: 0.946925
2026-12-23T04:56:22.1876566Z   type: 'test'
2026-12-23T04:56:22.1876750Z   ...
2026-12-23T04:56:22.1876978Z # Subtest: rejects foreign run and site
2026-12-23T04:56:22.1877270Z ok 2 - rejects foreign run and site
2026-12-23T04:56:22.1906201Z   ---
2026-12-23T04:56:22.1906843Z   duration_ms: 0.186871
2026-12-23T04:56:22.1907348Z   type: 'test'
2026-12-23T04:56:22.1936527Z   ...
2026-12-23T04:56:22.1943072Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T04:56:22.1943508Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T04:56:22.1943801Z   ---
2026-12-23T04:56:22.1944034Z   duration_ms: 0.10587
2026-12-23T04:56:22.1944271Z   type: 'test'
2026-12-23T04:56:22.1944586Z   ...
2026-12-23T04:56:22.3923215Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T04:56:22.3928779Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T04:56:22.3929136Z   ---
2026-12-23T04:56:22.3929394Z   duration_ms: 211.943477
2026-12-23T04:56:22.3929721Z   type: 'test'
2026-12-23T04:56:22.3929912Z   ...
2026-12-23T04:56:22.4085655Z 1..4
2026-12-23T04:56:22.4086286Z # tests 4
2026-12-23T04:56:22.4086558Z # suites 0
2026-12-23T04:56:22.4086823Z # pass 4
2026-12-23T04:56:22.4087113Z # fail 0
2026-12-23T04:56:22.4087542Z # cancelled 0
2026-12-23T04:56:22.4096501Z # skipped 0
2026-12-23T04:56:22.4096733Z # todo 0
2026-12-23T04:56:22.4097093Z # duration_ms 461.324491
2026-12-23T04:56:22.4160197Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T04:56:22.4160860Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T04:56:22.4200418Z shell: /usr/bin/bash -e {0}
2026-12-23T04:56:22.4200651Z ##[endgroup]
2026-12-23T04:56:22.4502048Z TAP version 13
2026-12-23T04:56:23.1138443Z # Subtest: Chromium axe and keyboard clean
2026-12-23T04:56:23.1144750Z ok 1 - Chromium axe and keyboard clean
2026-12-23T04:56:23.1144999Z   ---
2026-12-23T04:56:23.1145206Z   duration_ms: 370.573548
2026-12-23T04:56:23.1145426Z   type: 'test'
2026-12-23T04:56:23.1145606Z   ...
2026-12-23T04:56:23.4334114Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T04:56:23.4334855Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T04:56:23.4335522Z   ---
2026-12-23T04:56:23.4336071Z   duration_ms: 319.934562
2026-12-23T04:56:23.4336443Z   type: 'test'
2026-12-23T04:56:23.4336764Z   ...
2026-12-23T04:56:23.4509088Z 1..2
2026-12-23T04:56:23.4509472Z # tests 2
2026-12-23T04:56:23.4516665Z # suites 0
2026-12-23T04:56:23.4526625Z # pass 2
2026-12-23T04:56:23.4526870Z # fail 0
2026-12-23T04:56:23.4527047Z # cancelled 0
2026-12-23T04:56:23.4527256Z # skipped 0
2026-12-23T04:56:23.4527436Z # todo 0
2026-12-23T04:56:23.4527657Z # duration_ms 1007.225253
2026-12-23T04:56:23.4622252Z Post job cleanup.
2026-12-23T04:56:23.5370415Z (node:8048) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:56:23.5370934Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:56:23.5535738Z Post job cleanup.
2026-12-23T04:56:23.6114903Z [command]/usr/bin/git version
2026-12-23T04:56:23.6148667Z git version 2.56.1
2026-12-23T04:56:23.6173767Z Temporarily overriding HOME='/home/runner/work/_temp/5afecd57-d02d-4884-bc2a-43e39e76c8a9' before making global git config changes
2026-12-23T04:56:23.6174325Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:56:23.6177642Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:56:23.6210880Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:56:23.6239998Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:56:23.6498893Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:56:23.6538038Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:56:23.6830741Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:56:23.6864834Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:56:23.7228580Z Cleaning up orphan processes
2026-12-23T04:56:23.7487275Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
