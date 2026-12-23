2026-12-23T04:41:23.5558344Z Current runner version: '2.338.2'
2026-12-23T04:41:23.5584893Z ##[group]Runner Image Provisioner
2026-12-23T04:41:23.5585766Z Hosted Compute Agent
2026-12-23T04:41:23.5586524Z Version: 20261207.648
2026-12-23T04:41:23.5587189Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T04:41:23.5587998Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T04:41:23.5588738Z Worker ID: {75c7f76c-df2a-41ef-8816-b8788fdc9ee1}
2026-12-23T04:41:23.5589514Z Region: westcentralus
2026-12-23T04:41:23.5590246Z Cloud: Azure
2026-12-23T04:41:23.5590820Z ##[endgroup]
2026-12-23T04:41:23.5592465Z ##[group]Operating System
2026-12-23T04:41:23.5593136Z Ubuntu
2026-12-23T04:41:23.5593690Z 26.04.1
2026-12-23T04:41:23.5594319Z LTS
2026-12-23T04:41:23.5594871Z ##[endgroup]
2026-12-23T04:41:23.5595438Z ##[group]Runner Image
2026-12-23T04:41:23.5596139Z Image: ubuntu-26.04
2026-12-23T04:41:23.5596879Z Version: 20261214.36.1
2026-12-23T04:41:23.5598615Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T04:41:23.5600159Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T04:41:23.5601645Z ##[endgroup]
2026-12-23T04:41:23.5602742Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T04:41:23.5605072Z Contents: read
2026-12-23T04:41:23.5605699Z Metadata: read
2026-12-23T04:41:23.5606360Z ##[endgroup]
2026-12-23T04:41:23.5608441Z Secret source: Actions
2026-12-23T04:41:23.5609550Z Cache mode: write
2026-12-23T04:41:23.5610257Z Prepare workflow directory
2026-12-23T04:41:23.5993625Z Prepare all required actions
2026-12-23T04:41:23.6062478Z Getting action download info
2026-12-23T04:41:24.0176671Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T04:41:24.1195173Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T04:41:24.1893733Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T04:41:24.3907281Z Complete job name: dashboard
2026-12-23T04:41:24.4841324Z ##[group]Run actions/checkout@v4
2026-12-23T04:41:24.4842557Z with:
2026-12-23T04:41:24.4843070Z   persist-credentials: false
2026-12-23T04:41:24.4843697Z   repository: babis96/QA-Workstation-
2026-12-23T04:41:24.4847833Z   token: ***
2026-12-23T04:41:24.4848331Z   ssh-strict: true
2026-12-23T04:41:24.4848835Z   ssh-user: git
2026-12-23T04:41:24.4849315Z   clean: true
2026-12-23T04:41:24.4849826Z   sparse-checkout-cone-mode: true
2026-12-23T04:41:24.4850420Z   fetch-depth: 1
2026-12-23T04:41:24.4851144Z   fetch-tags: false
2026-12-23T04:41:24.4851706Z   show-progress: true
2026-12-23T04:41:24.4852216Z   lfs: false
2026-12-23T04:41:24.4852677Z   submodules: false
2026-12-23T04:41:24.4853184Z   set-safe-directory: true
2026-12-23T04:41:24.4853746Z   allow-unsafe-pr-checkout: false
2026-12-23T04:41:24.4854622Z ##[endgroup]
2026-12-23T04:41:24.5921747Z Syncing repository: babis96/QA-Workstation-
2026-12-23T04:41:24.5924970Z ##[group]Getting Git version info
2026-12-23T04:41:24.5926658Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:41:24.5957312Z [command]/usr/bin/git version
2026-12-23T04:41:24.6071986Z git version 2.56.1
2026-12-23T04:41:24.6078605Z ##[endgroup]
2026-12-23T04:41:24.6092883Z Temporarily overriding HOME='/home/runner/work/_temp/52d127d5-33d1-43f4-861f-a6b368cf6575' before making global git config changes
2026-12-23T04:41:24.6095821Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:41:24.6105054Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:41:24.6193333Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:41:24.6198227Z ##[group]Initializing the repository
2026-12-23T04:41:24.6214048Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:41:24.6358520Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T04:41:24.6363899Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T04:41:24.6366267Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T04:41:24.6368058Z hint: call:
2026-12-23T04:41:24.6369100Z hint:
2026-12-23T04:41:24.6370402Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T04:41:24.6372259Z hint:
2026-12-23T04:41:24.6373762Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T04:41:24.6376069Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T04:41:24.6379189Z hint:
2026-12-23T04:41:24.6380480Z hint: 	git branch -m <name>
2026-12-23T04:41:24.6381949Z hint:
2026-12-23T04:41:24.6383435Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T04:41:24.6386068Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T04:41:24.6390830Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T04:41:24.6455025Z ##[endgroup]
2026-12-23T04:41:24.6456681Z ##[group]Disabling automatic garbage collection
2026-12-23T04:41:24.6463317Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T04:41:24.6506660Z ##[endgroup]
2026-12-23T04:41:24.6508451Z ##[group]Setting up auth
2026-12-23T04:41:24.6514466Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:41:24.6566700Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:41:24.7089288Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:41:24.7137868Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:41:24.7436297Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:41:24.7474519Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:41:24.7786664Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T04:41:24.7829587Z ##[endgroup]
2026-12-23T04:41:24.7838939Z ##[group]Fetching the repository
2026-12-23T04:41:24.7841080Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +d7f5542648b4123d2ca876e875332edf6a0c45c7:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:41:25.2539336Z From https://github.com/babis96/QA-Workstation-
2026-12-23T04:41:25.2542086Z  * [new ref]         d7f5542648b4123d2ca876e875332edf6a0c45c7 -> origin/design/qa-competitive-advantage
2026-12-23T04:41:25.2545932Z ##[endgroup]
2026-12-23T04:41:25.2547249Z ##[group]Determining the checkout info
2026-12-23T04:41:25.2549448Z ##[endgroup]
2026-12-23T04:41:25.2558414Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T04:41:25.2623343Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T04:41:25.2664304Z ##[group]Checking out the ref
2026-12-23T04:41:25.2671999Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:41:25.2987848Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T04:41:25.2992888Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T04:41:25.3003620Z ##[endgroup]
2026-12-23T04:41:25.3062545Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T04:41:25.3091912Z d7f5542648b4123d2ca876e875332edf6a0c45c7
2026-12-23T04:41:25.3104030Z ##[group]Removing auth
2026-12-23T04:41:25.3108448Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:41:25.3145202Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:41:25.3452362Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:41:25.3478434Z http.https://github.com/.extraheader
2026-12-23T04:41:25.3488808Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T04:41:25.3527972Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:41:25.3823381Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:41:25.3858626Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:41:25.4151587Z ##[endgroup]
2026-12-23T04:41:25.4605397Z ##[group]Run actions/setup-node@v4
2026-12-23T04:41:25.4606576Z with:
2026-12-23T04:41:25.4607445Z   node-version: 22
2026-12-23T04:41:25.4608403Z   always-auth: false
2026-12-23T04:41:25.4609379Z   check-latest: false
2026-12-23T04:41:25.4618990Z   token: ***
2026-12-23T04:41:25.4619909Z ##[endgroup]
2026-12-23T04:41:25.6146133Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T04:41:25.6152275Z (node:2505) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:41:25.6155547Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:41:25.6157925Z ##[group]Environment details
2026-12-23T04:41:26.0343219Z node: v22.24.0
2026-12-23T04:41:26.0344350Z npm: 10.9.9
2026-12-23T04:41:26.0345366Z yarn: 1.22.22
2026-12-23T04:41:26.0347300Z ##[endgroup]
2026-12-23T04:41:26.0539996Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T04:41:26.0542430Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T04:41:26.0600721Z shell: /usr/bin/bash -e {0}
2026-12-23T04:41:26.0602152Z ##[endgroup]
2026-12-23T04:41:26.1165016Z TAP version 13
2026-12-23T04:41:26.3718090Z # Subtest: missing approval never reports coverage
2026-12-23T04:41:26.3722311Z ok 1 - missing approval never reports coverage
2026-12-23T04:41:26.3724295Z   ---
2026-12-23T04:41:26.3725685Z   duration_ms: 45.641309
2026-12-23T04:41:26.3727216Z   type: 'test'
2026-12-23T04:41:26.3728503Z   ...
2026-12-23T04:41:26.3730276Z # Subtest: approved scope retains missing requirements
2026-12-23T04:41:26.3733092Z ok 2 - approved scope retains missing requirements
2026-12-23T04:41:26.3735192Z   ---
2026-12-23T04:41:26.3736506Z   duration_ms: 43.481772
2026-12-23T04:41:26.3745612Z   type: 'test'
2026-12-23T04:41:26.3747128Z   ...
2026-12-23T04:41:26.3748721Z # Subtest: wrong run fails closed
2026-12-23T04:41:26.3750608Z ok 3 - wrong run fails closed
2026-12-23T04:41:26.3752569Z   ---
2026-12-23T04:41:26.3753855Z   duration_ms: 42.128394
2026-12-23T04:41:26.3755386Z   type: 'test'
2026-12-23T04:41:26.3756689Z   ...
2026-12-23T04:41:26.3758403Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:41:26.3760605Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:41:26.3762782Z   ---
2026-12-23T04:41:26.3764084Z   duration_ms: 42.182138
2026-12-23T04:41:26.3765592Z   type: 'test'
2026-12-23T04:41:26.3766858Z   ...
2026-12-23T04:41:26.3768345Z # Subtest: out of scope fails closed
2026-12-23T04:41:26.3770417Z ok 5 - out of scope fails closed
2026-12-23T04:41:26.3772246Z   ---
2026-12-23T04:41:26.3773589Z   duration_ms: 39.470187
2026-12-23T04:41:26.3775118Z   type: 'test'
2026-12-23T04:41:26.3776536Z   ...
2026-12-23T04:41:26.3835468Z 1..5
2026-12-23T04:41:26.3836565Z # tests 5
2026-12-23T04:41:26.3838263Z # suites 0
2026-12-23T04:41:26.3839144Z # pass 5
2026-12-23T04:41:26.3839995Z # fail 0
2026-12-23T04:41:26.3840830Z # cancelled 0
2026-12-23T04:41:26.3842457Z # skipped 0
2026-12-23T04:41:26.3843310Z # todo 0
2026-12-23T04:41:26.3844195Z # duration_ms 280.098427
2026-12-23T04:41:26.3982967Z ##[group]Run npm ci --ignore-scripts
2026-12-23T04:41:26.3984199Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T04:41:26.4030053Z shell: /usr/bin/bash -e {0}
2026-12-23T04:41:26.4031329Z ##[endgroup]
2026-12-23T04:41:27.4099458Z 
2026-12-23T04:41:27.4100574Z added 5 packages, and audited 6 packages in 947ms
2026-12-23T04:41:27.4107241Z 
2026-12-23T04:41:27.4107720Z found 0 vulnerabilities
2026-12-23T04:41:27.4562862Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T04:41:27.4563426Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T04:41:27.4612737Z shell: /usr/bin/bash -e {0}
2026-12-23T04:41:27.4613063Z ##[endgroup]
2026-12-23T04:41:28.5945017Z Installing dependencies...
2026-12-23T04:41:28.6032663Z Switching to root user to install dependencies...
2026-12-23T04:41:28.7060857Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:41:28.7446645Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T04:41:28.7630154Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T04:41:28.7682844Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T04:41:28.7923748Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T04:41:28.8174358Z Get:8 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T04:41:29.6109874Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T04:41:30.6753829Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T04:41:31.3209078Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T04:41:36.1722500Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T04:41:37.8547781Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T04:41:42.5089148Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T04:41:43.6109606Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T04:41:47.2079573Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T04:41:47.9133279Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T04:41:48.0790068Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T04:41:48.0876880Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T04:41:52.1477399Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T04:41:52.9106777Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T04:41:55.6889012Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T04:41:56.3050363Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T04:41:56.9767940Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T04:41:57.1824486Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T04:42:00.0982106Z Fetched 6229 kB in 29s (218 kB/s)
2026-12-23T04:42:00.8730118Z Reading package lists...
2026-12-23T04:42:00.9011320Z Reading package lists...
2026-12-23T04:42:01.0817930Z Building dependency tree...
2026-12-23T04:42:01.0826796Z Reading state information...
2026-12-23T04:42:01.1193012Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T04:42:01.1193710Z libasound2t64 set to manually installed.
2026-12-23T04:42:01.1194374Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:42:01.1195047Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T04:42:01.1195682Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:42:01.1196286Z libatk1.0-0t64 set to manually installed.
2026-12-23T04:42:01.1196983Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:42:01.1198128Z libatspi2.0-0t64 set to manually installed.
2026-12-23T04:42:01.1198522Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T04:42:01.1198901Z libcairo2 set to manually installed.
2026-12-23T04:42:01.1199325Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T04:42:01.1199748Z libcups2t64 set to manually installed.
2026-12-23T04:42:01.1200166Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T04:42:01.1200564Z libdbus-1-3 set to manually installed.
2026-12-23T04:42:01.1201276Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T04:42:01.1201736Z libdrm2 set to manually installed.
2026-12-23T04:42:01.1202151Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T04:42:01.1202569Z libgbm1 set to manually installed.
2026-12-23T04:42:01.1202972Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T04:42:01.1203390Z libglib2.0-0t64 set to manually installed.
2026-12-23T04:42:01.1203843Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T04:42:01.1204255Z libnspr4 set to manually installed.
2026-12-23T04:42:01.1204643Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T04:42:01.1205015Z libnss3 set to manually installed.
2026-12-23T04:42:01.1205410Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T04:42:01.1205786Z libx11-6 set to manually installed.
2026-12-23T04:42:01.1206158Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T04:42:01.1206531Z libxcb1 set to manually installed.
2026-12-23T04:42:01.1206939Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T04:42:01.1207353Z libxcomposite1 set to manually installed.
2026-12-23T04:42:01.1208109Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T04:42:01.1208487Z libxdamage1 set to manually installed.
2026-12-23T04:42:01.1208888Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T04:42:01.1209286Z libxext6 set to manually installed.
2026-12-23T04:42:01.1209681Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T04:42:01.1210069Z libxfixes3 set to manually installed.
2026-12-23T04:42:01.1210451Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T04:42:01.1210841Z libxkbcommon0 set to manually installed.
2026-12-23T04:42:01.1211449Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T04:42:01.1211824Z libxrandr2 set to manually installed.
2026-12-23T04:42:01.1212220Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T04:42:01.1212721Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T04:42:01.1213253Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T04:42:01.1213670Z libfontconfig1 set to manually installed.
2026-12-23T04:42:01.1214130Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T04:42:01.1214563Z libfreetype6 set to manually installed.
2026-12-23T04:42:01.1215009Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T04:42:01.1215434Z fonts-liberation set to manually installed.
2026-12-23T04:42:01.1868127Z Solving dependencies...
2026-12-23T04:42:01.2831770Z The following additional packages will be installed:
2026-12-23T04:42:01.2838249Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T04:42:01.2845187Z Recommended packages:
2026-12-23T04:42:01.2845685Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T04:42:01.3079534Z The following NEW packages will be installed:
2026-12-23T04:42:01.3080426Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T04:42:01.3086052Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T04:42:01.3086745Z   xfonts-utils
2026-12-23T04:42:01.3091406Z The following packages will be upgraded:
2026-12-23T04:42:01.3095672Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T04:42:01.3317828Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:42:01.3318376Z Need to get 22.2 MB of archives.
2026-12-23T04:42:01.3318828Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T04:42:01.3319350Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:42:01.3654080Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T04:42:01.4316566Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T04:42:01.5051413Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T04:42:01.5975187Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T04:42:02.0153052Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T04:42:17.7776251Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T04:42:20.0628381Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T04:42:22.1392385Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T04:42:28.6535427Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T04:42:40.0611823Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T04:42:41.7958720Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T04:42:46.9616252Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T04:42:50.7745991Z Fetched 22.2 MB in 49s (452 kB/s)
2026-12-23T04:42:50.8011782Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T04:42:50.8335959Z (Reading database ... 
2026-12-23T04:42:50.8336486Z (Reading database ... 5%
2026-12-23T04:42:50.8337058Z (Reading database ... 10%
2026-12-23T04:42:50.8337609Z (Reading database ... 15%
2026-12-23T04:42:50.8338043Z (Reading database ... 20%
2026-12-23T04:42:50.8338524Z (Reading database ... 25%
2026-12-23T04:42:50.8352395Z (Reading database ... 30%
2026-12-23T04:42:50.8353094Z (Reading database ... 35%
2026-12-23T04:42:50.8353529Z (Reading database ... 40%
2026-12-23T04:42:50.8353955Z (Reading database ... 45%
2026-12-23T04:42:50.8354379Z (Reading database ... 50%
2026-12-23T04:42:50.8571515Z (Reading database ... 55%
2026-12-23T04:42:50.9019875Z (Reading database ... 60%
2026-12-23T04:42:50.9320230Z (Reading database ... 65%
2026-12-23T04:42:50.9606650Z (Reading database ... 70%
2026-12-23T04:42:50.9885975Z (Reading database ... 75%
2026-12-23T04:42:51.0265991Z (Reading database ... 80%
2026-12-23T04:42:51.0789652Z (Reading database ... 85%
2026-12-23T04:42:51.1150431Z (Reading database ... 90%
2026-12-23T04:42:51.1821721Z (Reading database ... 95%
2026-12-23T04:42:51.1822530Z (Reading database ... 100%
2026-12-23T04:42:51.1822998Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T04:42:51.1875827Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T04:42:51.1984262Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:42:51.2689481Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T04:42:51.2853017Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T04:42:51.2860485Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:42:51.3763399Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T04:42:51.3928484Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T04:42:51.3935420Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:42:51.4181823Z Selecting previously unselected package fonts-unifont.
2026-12-23T04:42:51.4333266Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T04:42:51.4341095Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:42:51.5517201Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T04:42:51.5669343Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T04:42:51.5828815Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:42:51.6925906Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:42:51.6957513Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:42:51.7488532Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:42:51.7510399Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:42:51.7945566Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:42:51.7967377Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:42:51.8247072Z Selecting previously unselected package xfonts-encodings.
2026-12-23T04:42:51.8412469Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T04:42:51.8422449Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:42:51.8745535Z Selecting previously unselected package xfonts-utils.
2026-12-23T04:42:51.8897640Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T04:42:51.8906312Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:42:51.9327657Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T04:42:51.9492758Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T04:42:51.9499789Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:42:51.9858453Z Selecting previously unselected package xfonts-scalable.
2026-12-23T04:42:52.0010010Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T04:42:52.0017944Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:42:52.0502906Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:42:52.0523265Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:42:52.0685991Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:42:52.0703498Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:42:52.0719969Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:42:52.0736740Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:42:52.0804519Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T04:42:52.0820569Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:42:52.0836505Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:42:52.0854274Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:42:52.0870540Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:42:52.0931545Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:42:52.1464567Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:42:52.1919865Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:42:52.2221394Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:42:52.2244121Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:42:52.2256583Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:42:53.0572134Z 
2026-12-23T04:42:53.0572858Z Running kernel seems to be up-to-date.
2026-12-23T04:42:53.0573250Z 
2026-12-23T04:42:53.0573863Z Restarting services...
2026-12-23T04:42:53.0679181Z 
2026-12-23T04:42:53.0679908Z Service restarts being deferred:
2026-12-23T04:42:53.0683059Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:42:53.0683469Z 
2026-12-23T04:42:53.0684203Z No containers need to be restarted.
2026-12-23T04:42:53.0684550Z 
2026-12-23T04:42:53.0684851Z No user sessions are running outdated binaries.
2026-12-23T04:42:53.0685200Z 
2026-12-23T04:42:53.0692008Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:42:54.1893636Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T04:42:54.6326845Z |                                                                                |   0% of 207.9 MiB
2026-12-23T04:42:54.8362411Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T04:42:54.9332977Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T04:42:55.0041494Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T04:42:55.0836404Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T04:42:55.1575140Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T04:42:55.2236077Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T04:42:55.3018109Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T04:42:55.3623610Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T04:42:55.4283215Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T04:42:55.4829934Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T04:42:58.0550106Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T04:42:58.0553647Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T04:42:58.4998366Z |                                                                                |   0% of 2.2 MiB
2026-12-23T04:42:58.5368627Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T04:42:58.5542551Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T04:42:58.5644665Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T04:42:58.5713909Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T04:42:58.5769536Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T04:42:58.5815749Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T04:42:58.5860481Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T04:42:58.5902550Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T04:42:58.5927149Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T04:42:58.5955641Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T04:42:58.6522759Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T04:42:58.6526315Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T04:42:59.0890558Z |                                                                                |   0% of 131.6 MiB
2026-12-23T04:42:59.2513031Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T04:42:59.3022361Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T04:42:59.3553286Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T04:42:59.3981950Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T04:42:59.4433352Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T04:42:59.4845091Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T04:42:59.5336401Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T04:42:59.5766472Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T04:42:59.6150357Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T04:42:59.6515538Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T04:43:01.5799124Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T04:43:01.6116703Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T04:43:01.6117150Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T04:43:01.6158148Z shell: /usr/bin/bash -e {0}
2026-12-23T04:43:01.6158443Z ##[endgroup]
2026-12-23T04:43:01.6428006Z Reading package lists...
2026-12-23T04:43:01.8549884Z Building dependency tree...
2026-12-23T04:43:01.8557835Z Reading state information...
2026-12-23T04:43:01.9891091Z Solving dependencies...
2026-12-23T04:43:02.0942918Z The following additional packages will be installed:
2026-12-23T04:43:02.0954172Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T04:43:02.0957092Z Suggested packages:
2026-12-23T04:43:02.0957862Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T04:43:02.0958657Z   fonts-arphic-uming fonts-nanum
2026-12-23T04:43:02.1156080Z The following NEW packages will be installed:
2026-12-23T04:43:02.1161167Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T04:43:02.1400370Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:43:02.1401501Z Need to get 3607 kB of archives.
2026-12-23T04:43:02.1402530Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T04:43:02.1403433Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:43:02.6630185Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T04:43:33.7364409Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T04:43:36.3004260Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T04:44:00.1036472Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T04:44:02.9619932Z Fetched 3607 kB in 1min 1s (59.6 kB/s)
2026-12-23T04:44:02.9827583Z Selecting previously unselected package poppler-data.
2026-12-23T04:44:02.9892603Z (Reading database ... 
2026-12-23T04:44:02.9893223Z (Reading database ... 5%
2026-12-23T04:44:02.9893679Z (Reading database ... 10%
2026-12-23T04:44:02.9894007Z (Reading database ... 15%
2026-12-23T04:44:02.9894327Z (Reading database ... 20%
2026-12-23T04:44:02.9894718Z (Reading database ... 25%
2026-12-23T04:44:02.9895165Z (Reading database ... 30%
2026-12-23T04:44:02.9895571Z (Reading database ... 35%
2026-12-23T04:44:02.9895984Z (Reading database ... 40%
2026-12-23T04:44:02.9896374Z (Reading database ... 45%
2026-12-23T04:44:02.9896765Z (Reading database ... 50%
2026-12-23T04:44:02.9921174Z (Reading database ... 55%
2026-12-23T04:44:03.0052297Z (Reading database ... 60%
2026-12-23T04:44:03.0077495Z (Reading database ... 65%
2026-12-23T04:44:03.0099884Z (Reading database ... 70%
2026-12-23T04:44:03.0124141Z (Reading database ... 75%
2026-12-23T04:44:03.0188932Z (Reading database ... 80%
2026-12-23T04:44:03.0356829Z (Reading database ... 85%
2026-12-23T04:44:03.0579913Z (Reading database ... 90%
2026-12-23T04:44:03.0686704Z (Reading database ... 95%
2026-12-23T04:44:03.0687184Z (Reading database ... 100%
2026-12-23T04:44:03.0687878Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T04:44:03.0734623Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T04:44:03.0743024Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T04:44:03.1883501Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T04:44:03.2038706Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T04:44:03.2050214Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:44:03.2316027Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T04:44:03.2464044Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:44:03.2471520Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:44:03.2857595Z Selecting previously unselected package poppler-utils.
2026-12-23T04:44:03.3007358Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:44:03.3014233Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:44:03.3527569Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:44:03.3546108Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T04:44:03.3605680Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:44:03.3622281Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:44:03.3641866Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:44:03.3772393Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:44:03.3788726Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:44:03.3800188Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:44:03.9648166Z 
2026-12-23T04:44:03.9648922Z Running kernel seems to be up-to-date.
2026-12-23T04:44:03.9649292Z 
2026-12-23T04:44:03.9649480Z Restarting services...
2026-12-23T04:44:03.9743374Z 
2026-12-23T04:44:03.9743913Z Service restarts being deferred:
2026-12-23T04:44:03.9744540Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:44:03.9744923Z 
2026-12-23T04:44:03.9745238Z No containers need to be restarted.
2026-12-23T04:44:03.9745474Z 
2026-12-23T04:44:03.9745857Z No user sessions are running outdated binaries.
2026-12-23T04:44:03.9746214Z 
2026-12-23T04:44:03.9746701Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:44:05.0149735Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T04:44:05.0150518Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T04:44:05.0193438Z shell: /usr/bin/bash -e {0}
2026-12-23T04:44:05.0193749Z env:
2026-12-23T04:44:05.0194059Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T04:44:05.0194435Z ##[endgroup]
2026-12-23T04:44:05.0678189Z TAP version 13
2026-12-23T04:44:05.8888038Z # Subtest: Chromium renders approved coverage
2026-12-23T04:44:05.8894516Z ok 1 - Chromium renders approved coverage
2026-12-23T04:44:05.8895073Z   ---
2026-12-23T04:44:05.8895414Z   duration_ms: 368.084463
2026-12-23T04:44:05.8895888Z   type: 'test'
2026-12-23T04:44:05.8896261Z   ...
2026-12-23T04:44:06.2325946Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:44:06.2331616Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:44:06.2332114Z   ---
2026-12-23T04:44:06.2332448Z   duration_ms: 259.995627
2026-12-23T04:44:06.2332729Z   type: 'test'
2026-12-23T04:44:06.2332950Z   ...
2026-12-23T04:44:06.2333270Z # Subtest: financial report rejects foreign site
2026-12-23T04:44:06.2335180Z ok 3 - financial report rejects foreign site
2026-12-23T04:44:06.2335508Z   ---
2026-12-23T04:44:06.2335742Z   duration_ms: 47.476325
2026-12-23T04:44:06.2336000Z   type: 'test'
2026-12-23T04:44:06.2336221Z   ...
2026-12-23T04:44:08.1862134Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T04:44:08.1863231Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T04:44:08.1863911Z   ---
2026-12-23T04:44:08.1864316Z   duration_ms: 918.095025
2026-12-23T04:44:08.1864718Z   type: 'test'
2026-12-23T04:44:08.1865050Z   ...
2026-12-23T04:44:08.1867683Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:44:08.1869052Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:44:08.1870216Z   ---
2026-12-23T04:44:08.1870547Z   duration_ms: 1074.604145
2026-12-23T04:44:08.1871146Z   type: 'test'
2026-12-23T04:44:08.1871947Z   ...
2026-12-23T04:44:09.3622333Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:44:09.3623587Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:44:09.3624329Z   ---
2026-12-23T04:44:09.3624692Z   duration_ms: 1217.424256
2026-12-23T04:44:09.3625154Z   type: 'test'
2026-12-23T04:44:09.3625495Z   ...
2026-12-23T04:44:09.3844854Z 1..6
2026-12-23T04:44:09.3845155Z # tests 6
2026-12-23T04:44:09.3846662Z # suites 0
2026-12-23T04:44:09.3847007Z # pass 6
2026-12-23T04:44:09.3847259Z # fail 0
2026-12-23T04:44:09.3847566Z # cancelled 0
2026-12-23T04:44:09.3847827Z # skipped 0
2026-12-23T04:44:09.3848046Z # todo 0
2026-12-23T04:44:09.3848301Z # duration_ms 4328.106467
2026-12-23T04:44:09.3965949Z ##[group]Run actions/upload-artifact@v4
2026-12-23T04:44:09.3966262Z with:
2026-12-23T04:44:09.3966516Z   name: synthetic-financial-visual-proof
2026-12-23T04:44:09.3966846Z   path: /tmp/competitive-financial*
2026-12-23T04:44:09.3967149Z   retention-days: 1
2026-12-23T04:44:09.3967393Z   if-no-files-found: error
2026-12-23T04:44:09.3967647Z   compression-level: 6
2026-12-23T04:44:09.3967889Z   overwrite: false
2026-12-23T04:44:09.3968129Z   include-hidden-files: false
2026-12-23T04:44:09.3968401Z ##[endgroup]
2026-12-23T04:44:09.5726671Z (node:3850) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:44:09.5728391Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:44:09.5831227Z With the provided path, there will be 5 files uploaded
2026-12-23T04:44:09.5838559Z Artifact name is valid!
2026-12-23T04:44:09.5839485Z Root directory input is valid!
2026-12-23T04:44:09.9096556Z Beginning upload of artifact content to blob storage
2026-12-23T04:44:09.9492719Z (node:3850) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T04:44:10.3954271Z Uploaded bytes 396984
2026-12-23T04:44:10.4599304Z Finished uploading artifact content to blob storage!
2026-12-23T04:44:10.4600525Z SHA256 digest of uploaded artifact zip is 471709f12b24349314c13f89038ee0090d9a09a03dc5d73f7b773664de206f38
2026-12-23T04:44:10.4601980Z Finalizing artifact upload
2026-12-23T04:44:10.8516294Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17626709752
2026-12-23T04:44:10.8517395Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 396984 bytes. Artifact ID is 17626709752
2026-12-23T04:44:10.8524591Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51249184068/artifacts/17626709752
2026-12-23T04:44:10.8676763Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T04:44:10.8677364Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T04:44:10.8718247Z shell: /usr/bin/bash -e {0}
2026-12-23T04:44:10.8718540Z ##[endgroup]
2026-12-23T04:44:10.9226278Z TAP version 13
2026-12-23T04:44:11.3653326Z # (node:3869) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:44:11.3655250Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:44:13.2886929Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:44:13.2894034Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:44:13.2894678Z   ---
2026-12-23T04:44:13.2895105Z   duration_ms: 1920.823388
2026-12-23T04:44:13.2895564Z   type: 'test'
2026-12-23T04:44:13.2896045Z   ...
2026-12-23T04:44:15.2418496Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:44:15.2419501Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T04:44:15.2420077Z   ---
2026-12-23T04:44:15.2420442Z   duration_ms: 1949.787429
2026-12-23T04:44:15.2422014Z   type: 'test'
2026-12-23T04:44:15.2422244Z   ...
2026-12-23T04:44:15.4114362Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T04:44:15.4115119Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T04:44:15.4115632Z   ---
2026-12-23T04:44:15.4115980Z   duration_ms: 177.154845
2026-12-23T04:44:15.4116360Z   type: 'test'
2026-12-23T04:44:15.4116686Z   ...
2026-12-23T04:44:15.5560653Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T04:44:15.5563170Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T04:44:15.5563946Z   ---
2026-12-23T04:44:15.5564520Z   duration_ms: 144.564809
2026-12-23T04:44:15.5565043Z   type: 'test'
2026-12-23T04:44:15.5565642Z   ...
2026-12-23T04:44:15.7039591Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T04:44:15.7041246Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T04:44:15.7042043Z   ---
2026-12-23T04:44:15.7042791Z   duration_ms: 147.949093
2026-12-23T04:44:15.7057381Z   type: 'test'
2026-12-23T04:44:15.7057745Z   ...
2026-12-23T04:44:15.8404764Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T04:44:15.8405645Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T04:44:15.8406199Z   ---
2026-12-23T04:44:15.8406567Z   duration_ms: 135.779959
2026-12-23T04:44:15.8407004Z   type: 'test'
2026-12-23T04:44:15.8407373Z   ...
2026-12-23T04:44:15.9823126Z # Subtest: Chromium adapter generic unknown
2026-12-23T04:44:15.9824164Z ok 7 - Chromium adapter generic unknown
2026-12-23T04:44:15.9824972Z   ---
2026-12-23T04:44:15.9825548Z   duration_ms: 141.897226
2026-12-23T04:44:15.9826100Z   type: 'test'
2026-12-23T04:44:15.9826433Z   ...
2026-12-23T04:44:16.1256061Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T04:44:16.1257182Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T04:44:16.1257671Z   ---
2026-12-23T04:44:16.1258008Z   duration_ms: 143.38654
2026-12-23T04:44:16.1258405Z   type: 'test'
2026-12-23T04:44:16.1258751Z   ...
2026-12-23T04:44:16.3143902Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T04:44:16.3145561Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T04:44:16.3146236Z   ---
2026-12-23T04:44:16.3146609Z   duration_ms: 188.640819
2026-12-23T04:44:16.3146972Z   type: 'test'
2026-12-23T04:44:16.3147265Z   ...
2026-12-23T04:44:16.4916140Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T04:44:16.4917211Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T04:44:16.4918131Z   ---
2026-12-23T04:44:16.4918887Z   duration_ms: 177.457551
2026-12-23T04:44:16.4919229Z   type: 'test'
2026-12-23T04:44:16.4919477Z   ...
2026-12-23T04:44:16.6808560Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T04:44:16.6809605Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T04:44:16.6810092Z   ---
2026-12-23T04:44:16.6810341Z   duration_ms: 188.996629
2026-12-23T04:44:16.6810639Z   type: 'test'
2026-12-23T04:44:16.6811085Z   ...
2026-12-23T04:44:16.8553593Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T04:44:16.8554582Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T04:44:16.8555152Z   ---
2026-12-23T04:44:16.8555398Z   duration_ms: 174.491914
2026-12-23T04:44:16.8555667Z   type: 'test'
2026-12-23T04:44:16.8555934Z   ...
2026-12-23T04:44:17.0391784Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T04:44:17.0393176Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T04:44:17.0394378Z   ---
2026-12-23T04:44:17.0395041Z   duration_ms: 178.232202
2026-12-23T04:44:17.0395677Z   type: 'test'
2026-12-23T04:44:17.0396261Z   ...
2026-12-23T04:44:17.0397285Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T04:44:17.0398602Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T04:44:17.0399469Z   ---
2026-12-23T04:44:17.0400531Z   duration_ms: 0.75441
2026-12-23T04:44:17.0401359Z   type: 'test'
2026-12-23T04:44:17.0401920Z   ...
2026-12-23T04:44:17.0402766Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T04:44:17.0403853Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T04:44:17.0404643Z   ---
2026-12-23T04:44:17.0405204Z   duration_ms: 0.18303
2026-12-23T04:44:17.0405808Z   type: 'test'
2026-12-23T04:44:17.0406341Z   ...
2026-12-23T04:44:17.0407135Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T04:44:17.0408049Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T04:44:17.0408728Z   ---
2026-12-23T04:44:17.0409211Z   duration_ms: 0.168208
2026-12-23T04:44:17.0409757Z   type: 'test'
2026-12-23T04:44:17.0410243Z   ...
2026-12-23T04:44:17.0411252Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T04:44:17.0412363Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T04:44:17.0412969Z   ---
2026-12-23T04:44:17.0413474Z   duration_ms: 0.569368
2026-12-23T04:44:17.0413997Z   type: 'test'
2026-12-23T04:44:17.0414534Z   ...
2026-12-23T04:44:17.0415077Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T04:44:17.0415897Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T04:44:17.0416525Z   ---
2026-12-23T04:44:17.0416891Z   duration_ms: 0.126587
2026-12-23T04:44:17.0417266Z   type: 'test'
2026-12-23T04:44:17.0417590Z   ...
2026-12-23T04:44:17.0422760Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T04:44:17.0423375Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T04:44:17.0423880Z   ---
2026-12-23T04:44:17.0424190Z   duration_ms: 0.148119
2026-12-23T04:44:17.0424575Z   type: 'test'
2026-12-23T04:44:17.0424981Z   ...
2026-12-23T04:44:19.6943104Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:44:19.6944725Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:44:19.6945450Z   ---
2026-12-23T04:44:19.6945790Z   duration_ms: 2654.996733
2026-12-23T04:44:19.6946181Z   type: 'test'
2026-12-23T04:44:19.6946520Z   ...
2026-12-23T04:44:22.1698275Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:44:22.1699566Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:44:22.1700258Z   ---
2026-12-23T04:44:22.1700603Z   duration_ms: 2474.735306
2026-12-23T04:44:22.1701171Z   type: 'test'
2026-12-23T04:44:22.1701499Z   ...
2026-12-23T04:44:22.1703638Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T04:44:22.1704862Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T04:44:22.1705406Z   ---
2026-12-23T04:44:22.1705741Z   duration_ms: 0.607715
2026-12-23T04:44:22.1705994Z   type: 'test'
2026-12-23T04:44:22.1706247Z   ...
2026-12-23T04:44:24.6520169Z # Subtest: functional guarded platform fixture generic
2026-12-23T04:44:24.6521256Z ok 23 - functional guarded platform fixture generic
2026-12-23T04:44:24.6522920Z   ---
2026-12-23T04:44:24.6523269Z   duration_ms: 2482.285287
2026-12-23T04:44:24.6523553Z   type: 'test'
2026-12-23T04:44:24.6523793Z   ...
2026-12-23T04:44:27.1332522Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T04:44:27.1333674Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T04:44:27.1334488Z   ---
2026-12-23T04:44:27.1334808Z   duration_ms: 2481.239501
2026-12-23T04:44:27.1335113Z   type: 'test'
2026-12-23T04:44:27.1335348Z   ...
2026-12-23T04:44:29.6390237Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T04:44:29.6391477Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T04:44:29.6392022Z   ---
2026-12-23T04:44:29.6392358Z   duration_ms: 2505.700964
2026-12-23T04:44:29.6392745Z   type: 'test'
2026-12-23T04:44:29.6393305Z   ...
2026-12-23T04:44:32.1222736Z # Subtest: functional guarded platform fixture Magento
2026-12-23T04:44:32.1223848Z ok 26 - functional guarded platform fixture Magento
2026-12-23T04:44:32.1224673Z   ---
2026-12-23T04:44:32.1225004Z   duration_ms: 2482.892662
2026-12-23T04:44:32.1225321Z   type: 'test'
2026-12-23T04:44:32.1225560Z   ...
2026-12-23T04:44:34.5972784Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T04:44:34.5974142Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T04:44:34.5974848Z   ---
2026-12-23T04:44:34.5975435Z   duration_ms: 2467.665322
2026-12-23T04:44:34.5976260Z   type: 'test'
2026-12-23T04:44:34.5976807Z   ...
2026-12-23T04:44:34.5977571Z # Subtest: financial threshold boundaries after discount
2026-12-23T04:44:34.5978576Z ok 28 - financial threshold boundaries after discount
2026-12-23T04:44:34.5979294Z   ---
2026-12-23T04:44:34.5979818Z   duration_ms: 0.605341
2026-12-23T04:44:34.5980372Z   type: 'test'
2026-12-23T04:44:34.5980890Z   ...
2026-12-23T04:44:34.5981959Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:44:34.5982850Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:44:34.5983345Z   ---
2026-12-23T04:44:34.5983561Z   duration_ms: 0.36694
2026-12-23T04:44:34.5983809Z   type: 'test'
2026-12-23T04:44:34.5984032Z   ...
2026-12-23T04:44:34.5984409Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T04:44:34.5984941Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T04:44:34.5985297Z   ---
2026-12-23T04:44:34.5985512Z   duration_ms: 0.27896
2026-12-23T04:44:34.5985766Z   type: 'test'
2026-12-23T04:44:34.5985977Z   ...
2026-12-23T04:44:34.5986365Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T04:44:34.5986924Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T04:44:34.5987266Z   ---
2026-12-23T04:44:34.5987489Z   duration_ms: 0.174257
2026-12-23T04:44:34.5987744Z   type: 'test'
2026-12-23T04:44:34.5987967Z   ...
2026-12-23T04:44:34.8275472Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:44:34.8276657Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:44:34.8277308Z   ---
2026-12-23T04:44:34.8277654Z   duration_ms: 239.523441
2026-12-23T04:44:34.8278037Z   type: 'test'
2026-12-23T04:44:34.8278356Z   ...
2026-12-23T04:44:34.8480021Z 1..32
2026-12-23T04:44:34.8480423Z # tests 32
2026-12-23T04:44:34.8482053Z # suites 0
2026-12-23T04:44:34.8482416Z # pass 32
2026-12-23T04:44:34.8482754Z # fail 0
2026-12-23T04:44:34.8483102Z # cancelled 0
2026-12-23T04:44:34.8483476Z # skipped 0
2026-12-23T04:44:34.8483832Z # todo 0
2026-12-23T04:44:34.8484643Z # duration_ms 23937.017449
2026-12-23T04:44:34.8574952Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T04:44:34.8575421Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T04:44:34.8615687Z shell: /usr/bin/bash -e {0}
2026-12-23T04:44:34.8615998Z ##[endgroup]
2026-12-23T04:44:34.9116554Z TAP version 13
2026-12-23T04:44:35.3546119Z # (node:5970) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:44:35.3548402Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:44:35.3693001Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T04:44:35.3700718Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T04:44:35.3701512Z   ---
2026-12-23T04:44:35.3711674Z   duration_ms: 9.759315
2026-12-23T04:44:35.3712002Z   type: 'test'
2026-12-23T04:44:35.3712239Z   ...
2026-12-23T04:44:35.3713022Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:44:35.3713869Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:44:35.3714373Z   ---
2026-12-23T04:44:35.3714779Z   duration_ms: 1.261377
2026-12-23T04:44:35.3715616Z   type: 'test'
2026-12-23T04:44:35.3716008Z   ...
2026-12-23T04:44:35.3716499Z # Subtest: timeout before commit permits safe retry
2026-12-23T04:44:35.3717137Z ok 3 - timeout before commit permits safe retry
2026-12-23T04:44:35.3717616Z   ---
2026-12-23T04:44:35.3717930Z   duration_ms: 0.228737
2026-12-23T04:44:35.3718284Z   type: 'test'
2026-12-23T04:44:35.3718597Z   ...
2026-12-23T04:44:35.3719156Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T04:44:35.3719937Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T04:44:35.3720447Z   ---
2026-12-23T04:44:35.3720761Z   duration_ms: 0.171612
2026-12-23T04:44:35.3721252Z   type: 'test'
2026-12-23T04:44:35.3721560Z   ...
2026-12-23T04:44:35.3725140Z # Subtest: decline and cancellation never create orders
2026-12-23T04:44:35.3726393Z ok 5 - decline and cancellation never create orders
2026-12-23T04:44:35.3740581Z   ---
2026-12-23T04:44:35.3741126Z   duration_ms: 0.24425
2026-12-23T04:44:35.3741511Z   type: 'test'
2026-12-23T04:44:35.3741907Z   ...
2026-12-23T04:44:35.3742552Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:44:35.3743436Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:44:35.3743977Z   ---
2026-12-23T04:44:35.3744290Z   duration_ms: 7.815956
2026-12-23T04:44:35.3744576Z   type: 'test'
2026-12-23T04:44:35.3744794Z   ...
2026-12-23T04:44:35.8946074Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:44:35.8947275Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:44:35.8947971Z   ---
2026-12-23T04:44:35.8948377Z   duration_ms: 919.65304
2026-12-23T04:44:35.8948837Z   type: 'test'
2026-12-23T04:44:35.8949177Z   ...
2026-12-23T04:44:35.9165038Z 1..7
2026-12-23T04:44:35.9165397Z # tests 7
2026-12-23T04:44:35.9165726Z # suites 0
2026-12-23T04:44:35.9166038Z # pass 7
2026-12-23T04:44:35.9166351Z # fail 0
2026-12-23T04:44:35.9166659Z # cancelled 0
2026-12-23T04:44:35.9167022Z # skipped 0
2026-12-23T04:44:35.9167349Z # todo 0
2026-12-23T04:44:35.9167778Z # duration_ms 1016.215992
2026-12-23T04:44:35.9257727Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T04:44:35.9258126Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T04:44:35.9298422Z shell: /usr/bin/bash -e {0}
2026-12-23T04:44:35.9298716Z ##[endgroup]
2026-12-23T04:44:35.9944002Z (node:6050) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:44:35.9945236Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:44:36.8034718Z 
2026-12-23T04:44:36.8035417Z Running 16 tests using 2 workers
2026-12-23T04:44:36.8035878Z 
2026-12-23T04:44:37.3423614Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (52ms)
2026-12-23T04:44:37.3555677Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (72ms)
2026-12-23T04:44:37.3783251Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (27ms)
2026-12-23T04:44:37.3954457Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (28ms)
2026-12-23T04:44:37.4017993Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (18ms)
2026-12-23T04:44:37.4283744Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (18ms)
2026-12-23T04:44:37.4312341Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (15ms)
2026-12-23T04:44:37.4573498Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (20ms)
2026-12-23T04:44:37.4600779Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (26ms)
2026-12-23T04:44:38.0082320Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (448ms)
2026-12-23T04:44:38.0302378Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (470ms)
2026-12-23T04:44:38.3741204Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (358ms)
2026-12-23T04:44:38.5149018Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (472ms)
2026-12-23T04:44:38.8652309Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (485ms)
2026-12-23T04:44:38.9854137Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (462ms)
2026-12-23T04:44:39.1674993Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (297ms)
2026-12-23T04:44:39.2250130Z 
2026-12-23T04:44:39.2254924Z   16 passed (2.6s)
2026-12-23T04:44:39.8021721Z 
2026-12-23T04:44:39.8026509Z Running 16 tests using 2 workers
2026-12-23T04:44:39.8027298Z 
2026-12-23T04:44:40.3303069Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (55ms)
2026-12-23T04:44:40.3651287Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (29ms)
2026-12-23T04:44:40.4220865Z   ✘   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (81ms)
2026-12-23T04:44:40.4454094Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (42ms)
2026-12-23T04:44:40.9988621Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (68ms)
2026-12-23T04:44:41.0403140Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (60ms)
2026-12-23T04:44:41.5647624Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (46ms)
2026-12-23T04:44:41.6269969Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (32ms)
2026-12-23T04:44:41.6613107Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (66ms)
2026-12-23T04:44:42.7489818Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (557ms)
2026-12-23T04:44:42.7903788Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (521ms)
2026-12-23T04:44:43.1533158Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (395ms)
2026-12-23T04:44:43.4550832Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (580ms)
2026-12-23T04:44:43.5760138Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (415ms)
2026-12-23T04:44:43.9763600Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (325ms)
2026-12-23T04:44:44.5104567Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (433ms)
2026-12-23T04:44:44.5795459Z 
2026-12-23T04:44:44.5800383Z 
2026-12-23T04:44:44.5808645Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T04:44:44.5809334Z 
2026-12-23T04:44:44.5809591Z     Error: API-TYPE price
2026-12-23T04:44:44.5809852Z 
2026-12-23T04:44:44.5810181Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:44:44.5810516Z 
2026-12-23T04:44:44.5810634Z     Expected: "number"
2026-12-23T04:44:44.5811095Z     Received: "string"
2026-12-23T04:44:44.5811302Z 
2026-12-23T04:44:44.5811573Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:44:44.5812207Z       38 |             const value=field(body,check.path);
2026-12-23T04:44:44.5813309Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:44:44.5814357Z          |                                                                                                                                            ^
2026-12-23T04:44:44.5815521Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:44:44.5816599Z       41 |           }
2026-12-23T04:44:44.5816917Z       42 |         }
2026-12-23T04:44:44.5817625Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-nBCquI/tests/api.spec.ts:39:140
2026-12-23T04:44:44.5818226Z 
2026-12-23T04:44:44.5818368Z     Error: API-VALUE price
2026-12-23T04:44:44.5818606Z 
2026-12-23T04:44:44.5818867Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:44:44.5819212Z 
2026-12-23T04:44:44.5819343Z     Expected: 1200
2026-12-23T04:44:44.5819683Z     Received: "1200"
2026-12-23T04:44:44.5819892Z 
2026-12-23T04:44:44.5820148Z       38 |             const value=field(body,check.path);
2026-12-23T04:44:44.5821495Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:44:44.5822813Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:44:44.5823745Z          |                                                                                             ^
2026-12-23T04:44:44.5824307Z       41 |           }
2026-12-23T04:44:44.5824657Z       42 |         }
2026-12-23T04:44:44.5825486Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:44:44.5826494Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-nBCquI/tests/api.spec.ts:40:93
2026-12-23T04:44:44.5826886Z 
2026-12-23T04:44:44.5827912Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T04:44:44.5828524Z 
2026-12-23T04:44:44.5829193Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:44:44.5830293Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:44:44.5831526Z     Usage:
2026-12-23T04:44:44.5831748Z 
2026-12-23T04:44:44.5833716Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:44:44.5834599Z 
2026-12-23T04:44:44.5835266Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:44.5835783Z 
2026-12-23T04:44:44.5836465Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:44:44.5837065Z 
2026-12-23T04:44:44.5837251Z     Error: API-CONTENT-TYPE
2026-12-23T04:44:44.5837522Z 
2026-12-23T04:44:44.5837761Z     expect(received).toMatch(expected)
2026-12-23T04:44:44.5838087Z 
2026-12-23T04:44:44.5838391Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T04:44:44.5839047Z     Received string:  "application/json-seq"
2026-12-23T04:44:44.5839389Z 
2026-12-23T04:44:44.5839663Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:44:44.5840667Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:44:44.5841581Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:44:44.5842116Z          |                                                 ^
2026-12-23T04:44:44.5842629Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:44:44.5843279Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:44:44.5843811Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:44:44.5844477Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-nBCquI/tests/api.spec.ts:34:49
2026-12-23T04:44:44.5844872Z 
2026-12-23T04:44:44.5845411Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:44:44.5845848Z 
2026-12-23T04:44:44.5846277Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:44:44.5846973Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:44:44.5847418Z     Usage:
2026-12-23T04:44:44.5847545Z 
2026-12-23T04:44:44.5848035Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:44:44.5848464Z 
2026-12-23T04:44:44.5848820Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:44.5849114Z 
2026-12-23T04:44:44.5849580Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T04:44:44.5849936Z 
2026-12-23T04:44:44.5850077Z     Error: API-HEADER X-Stock-Version
2026-12-23T04:44:44.5850278Z 
2026-12-23T04:44:44.5850460Z     expect(received).toContain(expected) // indexOf
2026-12-23T04:44:44.5850694Z 
2026-12-23T04:44:44.5850823Z     Expected substring: "v2"
2026-12-23T04:44:44.5851280Z     Received string:    "v1"
2026-12-23T04:44:44.5851442Z 
2026-12-23T04:44:44.5851778Z       27 |         const headers = r.headers();
2026-12-23T04:44:44.5852208Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:44:44.5852747Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T04:44:44.5853238Z          |                                                                    ^
2026-12-23T04:44:44.5853561Z       30 |         }
2026-12-23T04:44:44.5854018Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T04:44:44.5854565Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:44:44.5855143Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-nBCquI/tests/api.spec.ts:29:68
2026-12-23T04:44:44.5855531Z 
2026-12-23T04:44:44.5855968Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T04:44:44.5856441Z 
2026-12-23T04:44:44.5856849Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:44:44.5857548Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:44:44.5857954Z     Usage:
2026-12-23T04:44:44.5858084Z 
2026-12-23T04:44:44.5858505Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:44:44.5858908Z 
2026-12-23T04:44:44.5859265Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:44.5859557Z 
2026-12-23T04:44:44.5859954Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T04:44:44.5860304Z 
2026-12-23T04:44:44.5860415Z     Error: API-STATUS
2026-12-23T04:44:44.5860561Z 
2026-12-23T04:44:44.5860755Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:44:44.5861328Z 
2026-12-23T04:44:44.5861428Z     Expected: 204
2026-12-23T04:44:44.5861690Z     Received: 200
2026-12-23T04:44:44.5861818Z 
2026-12-23T04:44:44.5862047Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:44:44.5862359Z       24 |         }
2026-12-23T04:44:44.5862718Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:44:44.5863168Z          |                                          ^
2026-12-23T04:44:44.5863815Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:44:44.5864376Z       27 |         const headers = r.headers();
2026-12-23T04:44:44.5864791Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:44:44.5865404Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-nBCquI/tests/api.spec.ts:25:42
2026-12-23T04:44:44.5865788Z 
2026-12-23T04:44:44.5866213Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T04:44:44.5866604Z 
2026-12-23T04:44:44.5867009Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:44:44.5867666Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:44:44.5868057Z     Usage:
2026-12-23T04:44:44.5868183Z 
2026-12-23T04:44:44.5868606Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:44:44.5869009Z 
2026-12-23T04:44:44.5869363Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:44.5869664Z 
2026-12-23T04:44:44.5870065Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T04:44:44.5870422Z 
2026-12-23T04:44:44.5870550Z     Error: API-JSON-PARSE
2026-12-23T04:44:44.5870719Z 
2026-12-23T04:44:44.5871157Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:44:44.5871996Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:44:44.5872656Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:44:44.5873138Z          |                                                           ^
2026-12-23T04:44:44.5873675Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:44:44.5874179Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:44:44.5874555Z       38 |             const value=field(body,check.path);
2026-12-23T04:44:44.5875125Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-nBCquI/tests/api.spec.ts:35:59
2026-12-23T04:44:44.5875828Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-nBCquI/tests/api.spec.ts:35:24
2026-12-23T04:44:44.5876344Z 
2026-12-23T04:44:44.5876780Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T04:44:44.5877168Z 
2026-12-23T04:44:44.5877574Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:44:44.5878228Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:44:44.5878642Z     Usage:
2026-12-23T04:44:44.5878760Z 
2026-12-23T04:44:44.5879202Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:44:44.5879605Z 
2026-12-23T04:44:44.5879948Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:44.5880275Z 
2026-12-23T04:44:44.5880694Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T04:44:44.5881231Z 
2026-12-23T04:44:44.5881336Z     Error: API-STATUS
2026-12-23T04:44:44.5881508Z 
2026-12-23T04:44:44.5881706Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:44:44.5881959Z 
2026-12-23T04:44:44.5882066Z     Expected: 404
2026-12-23T04:44:44.5882302Z     Received: 403
2026-12-23T04:44:44.5882436Z 
2026-12-23T04:44:44.5882653Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:44:44.5882958Z       24 |         }
2026-12-23T04:44:44.5883301Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:44:44.5883706Z          |                                          ^
2026-12-23T04:44:44.5884307Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:44:44.5884806Z       27 |         const headers = r.headers();
2026-12-23T04:44:44.5885217Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:44:44.5885815Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-nBCquI/tests/api.spec.ts:25:42
2026-12-23T04:44:44.5886219Z 
2026-12-23T04:44:44.5886807Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T04:44:44.5887229Z 
2026-12-23T04:44:44.5887629Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:44:44.5888313Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:44:44.5888743Z     Usage:
2026-12-23T04:44:44.5888861Z 
2026-12-23T04:44:44.5889324Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:44:44.5889749Z 
2026-12-23T04:44:44.5890096Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:44.5890386Z 
2026-12-23T04:44:44.5890786Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T04:44:44.5891315Z 
2026-12-23T04:44:44.5891467Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T04:44:44.5891649Z 
2026-12-23T04:44:44.5891816Z     expect(received).toHaveLength(expected)
2026-12-23T04:44:44.5892020Z 
2026-12-23T04:44:44.5892128Z     Expected length: 1
2026-12-23T04:44:44.5892376Z     Received length: 2
2026-12-23T04:44:44.5892813Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T04:44:44.5893142Z 
2026-12-23T04:44:44.5893293Z       40 |         const body=await r.json();
2026-12-23T04:44:44.5893707Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T04:44:44.5894224Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T04:44:44.5894680Z          |                                                   ^
2026-12-23T04:44:44.5895368Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T04:44:44.5896118Z       44 |       });
2026-12-23T04:44:44.5896350Z       45 |     }
2026-12-23T04:44:44.5896858Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-nBCquI/tests/sandbox.spec.ts:42:51
2026-12-23T04:44:44.5897263Z 
2026-12-23T04:44:44.5897721Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:44:44.5898479Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T04:44:44.5899240Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:44.5899524Z 
2026-12-23T04:44:44.5899906Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:44:44.5900589Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T04:44:44.5901454Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:44.5901761Z 
2026-12-23T04:44:44.5902383Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T04:44:44.5902811Z 
2026-12-23T04:44:44.5903201Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:44:44.5903894Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:44:44.5904335Z     Usage:
2026-12-23T04:44:44.5904555Z 
2026-12-23T04:44:44.5905130Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:44:44.5905605Z 
2026-12-23T04:44:44.5906082Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:44.5906402Z 
2026-12-23T04:44:44.5907016Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T04:44:44.5907444Z 
2026-12-23T04:44:44.5907685Z     Error: CRM-RECEIPT-MISSING
2026-12-23T04:44:44.5907911Z 
2026-12-23T04:44:44.5908225Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:44:44.5908562Z 
2026-12-23T04:44:44.5908712Z     - Expected  - 6
2026-12-23T04:44:44.5920836Z     + Received  + 1
2026-12-23T04:44:44.5921228Z 
2026-12-23T04:44:44.5921384Z     - Array [
2026-12-23T04:44:44.5921716Z     -   Object {
2026-12-23T04:44:44.5922067Z     -     "email": "qa@example.invalid",
2026-12-23T04:44:44.5922451Z     -     "message": "Synthetic QA fixture message",
2026-12-23T04:44:44.5922766Z     -   },
2026-12-23T04:44:44.5922987Z     - ]
2026-12-23T04:44:44.5923225Z     + Array []
2026-12-23T04:44:44.5923367Z 
2026-12-23T04:44:44.5923575Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T04:44:44.5923980Z       72 |       const body=await r.json();
2026-12-23T04:44:44.5924653Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T04:44:44.5925505Z          |                                                   ^
2026-12-23T04:44:44.5925829Z       74 |     });
2026-12-23T04:44:44.5926059Z       75 |   });
2026-12-23T04:44:44.5926278Z       76 | }
2026-12-23T04:44:44.5926781Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-nBCquI/tests/sandbox.spec.ts:73:51
2026-12-23T04:44:44.5927175Z 
2026-12-23T04:44:44.5927650Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:44:44.5928399Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T04:44:44.5929129Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:44.5929419Z 
2026-12-23T04:44:44.5929795Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:44:44.5930458Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T04:44:44.5931366Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:44.5931647Z 
2026-12-23T04:44:44.5932069Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T04:44:44.5932463Z 
2026-12-23T04:44:44.5932866Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:44:44.5933562Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:44:44.5933981Z     Usage:
2026-12-23T04:44:44.5934109Z 
2026-12-23T04:44:44.5934571Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:44:44.5934989Z 
2026-12-23T04:44:44.5935343Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:44.5935642Z 
2026-12-23T04:44:44.5935743Z   8 failed
2026-12-23T04:44:44.5936292Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T04:44:44.5937221Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:44:44.5937947Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T04:44:44.5938643Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T04:44:44.5939356Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T04:44:44.5940048Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T04:44:44.5940754Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T04:44:44.5941681Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T04:44:44.5942273Z   8 passed (4.8s)
2026-12-23T04:44:45.1581781Z 
2026-12-23T04:44:45.1582803Z Running 16 tests using 2 workers
2026-12-23T04:44:45.1583231Z 
2026-12-23T04:44:45.6879973Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (48ms)
2026-12-23T04:44:45.7098483Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (54ms)
2026-12-23T04:44:45.7163984Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (20ms)
2026-12-23T04:44:45.7484074Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (21ms)
2026-12-23T04:44:45.7757046Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (22ms)
2026-12-23T04:44:45.7970241Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (16ms)
2026-12-23T04:44:45.8044762Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (52ms)
2026-12-23T04:44:45.8183189Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (16ms)
2026-12-23T04:44:46.2973742Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (399ms)
2026-12-23T04:44:46.4918110Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (54ms)
2026-12-23T04:44:46.6784429Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (369ms)
2026-12-23T04:44:47.0961249Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (486ms)
2026-12-23T04:44:47.1293355Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (444ms)
2026-12-23T04:44:47.5415957Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (437ms)
2026-12-23T04:44:47.5502464Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (416ms)
2026-12-23T04:44:47.8025369Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (256ms)
2026-12-23T04:44:47.8722616Z 
2026-12-23T04:44:47.8726978Z 
2026-12-23T04:44:47.8734790Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:44:47.8735262Z 
2026-12-23T04:44:47.8735461Z     Error: API-VALUE items
2026-12-23T04:44:47.8735716Z 
2026-12-23T04:44:47.8736049Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:44:47.8736430Z 
2026-12-23T04:44:47.8736634Z     - Expected  - 1
2026-12-23T04:44:47.8737006Z     + Received  + 1
2026-12-23T04:44:47.8737217Z 
2026-12-23T04:44:47.8737345Z       Array [
2026-12-23T04:44:47.8737677Z         Object {
2026-12-23T04:44:47.8738021Z           "page": 2,
2026-12-23T04:44:47.8738385Z     -     "sku": "T44",
2026-12-23T04:44:47.8738762Z     +     "sku": "T43",
2026-12-23T04:44:47.8739099Z         },
2026-12-23T04:44:47.8739419Z       ]
2026-12-23T04:44:47.8739606Z 
2026-12-23T04:44:47.8740166Z       38 |             const value=field(body,check.path);
2026-12-23T04:44:47.8741194Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:44:47.8742685Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:44:47.8743665Z          |                                                                                             ^
2026-12-23T04:44:47.8744032Z       41 |           }
2026-12-23T04:44:47.8744267Z       42 |         }
2026-12-23T04:44:47.8745100Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:44:47.8746108Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-nBCquI/tests/api.spec.ts:40:93
2026-12-23T04:44:47.8746606Z 
2026-12-23T04:44:47.8747414Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:44:47.8748259Z 
2026-12-23T04:44:47.8748958Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:44:47.8750049Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:44:47.8750631Z     Usage:
2026-12-23T04:44:47.8750794Z 
2026-12-23T04:44:47.8751646Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:44:47.8752282Z 
2026-12-23T04:44:47.8752829Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:47.8753295Z 
2026-12-23T04:44:47.8753450Z   1 failed
2026-12-23T04:44:47.8754268Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:44:47.8755069Z   15 passed (2.8s)
2026-12-23T04:44:47.8914518Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T04:44:47.9080578Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T04:44:47.9081386Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T04:44:47.9120778Z shell: /usr/bin/bash -e {0}
2026-12-23T04:44:47.9121319Z ##[endgroup]
2026-12-23T04:44:47.9599947Z TAP version 13
2026-12-23T04:44:48.0010785Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T04:44:48.0017959Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T04:44:48.0018412Z   ---
2026-12-23T04:44:48.0018779Z   duration_ms: 1.082333
2026-12-23T04:44:48.0019178Z   type: 'test'
2026-12-23T04:44:48.0019519Z   ...
2026-12-23T04:44:48.0021140Z # Subtest: API-VALUE price
2026-12-23T04:44:48.0032047Z ok 2 - API-VALUE price
2026-12-23T04:44:48.0032475Z   ---
2026-12-23T04:44:48.0032841Z   duration_ms: 0.366759
2026-12-23T04:44:48.0033284Z   type: 'test'
2026-12-23T04:44:48.0033623Z   ...
2026-12-23T04:44:48.0033989Z # Subtest: ECONNREFUSED
2026-12-23T04:44:48.0034416Z ok 3 - ECONNREFUSED
2026-12-23T04:44:48.0034836Z   ---
2026-12-23T04:44:48.0035185Z   duration_ms: 0.102441
2026-12-23T04:44:48.0035577Z   type: 'test'
2026-12-23T04:44:48.0035927Z   ...
2026-12-23T04:44:48.0036353Z # Subtest: strict mode violation
2026-12-23T04:44:48.0036851Z ok 4 - strict mode violation
2026-12-23T04:44:48.0037279Z   ---
2026-12-23T04:44:48.0037612Z   duration_ms: 0.811804
2026-12-23T04:44:48.0037999Z   type: 'test'
2026-12-23T04:44:48.0038342Z   ...
2026-12-23T04:44:48.0038870Z # Subtest: arbitrary failure
2026-12-23T04:44:48.0039315Z ok 5 - arbitrary failure
2026-12-23T04:44:48.0039690Z   ---
2026-12-23T04:44:48.0040043Z   duration_ms: 0.31899
2026-12-23T04:44:48.0040437Z   type: 'test'
2026-12-23T04:44:48.0040777Z   ...
2026-12-23T04:44:48.0041496Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T04:44:48.0042165Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T04:44:48.0043106Z   ---
2026-12-23T04:44:48.0043449Z   duration_ms: 0.141498
2026-12-23T04:44:48.0043847Z   type: 'test'
2026-12-23T04:44:48.0044182Z   ...
2026-12-23T04:44:48.0044926Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:44:48.0045999Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:44:48.0046652Z   ---
2026-12-23T04:44:48.0046994Z   duration_ms: 0.995886
2026-12-23T04:44:48.0047391Z   type: 'test'
2026-12-23T04:44:48.0047724Z   ...
2026-12-23T04:44:48.0126745Z 1..7
2026-12-23T04:44:48.0127118Z # tests 7
2026-12-23T04:44:48.0127459Z # suites 0
2026-12-23T04:44:48.0127800Z # pass 7
2026-12-23T04:44:48.0128139Z # fail 0
2026-12-23T04:44:48.0128492Z # cancelled 0
2026-12-23T04:44:48.0128859Z # skipped 0
2026-12-23T04:44:48.0129201Z # todo 0
2026-12-23T04:44:48.0129860Z # duration_ms 64.030948
2026-12-23T04:44:48.0266447Z Post job cleanup.
2026-12-23T04:44:48.1537690Z (node:7048) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:44:48.1538602Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:44:48.1731291Z Post job cleanup.
2026-12-23T04:44:48.2697061Z [command]/usr/bin/git version
2026-12-23T04:44:48.2744802Z git version 2.56.1
2026-12-23T04:44:48.2784571Z Temporarily overriding HOME='/home/runner/work/_temp/f71b892d-df30-4e1f-8f0f-0402f38b33e4' before making global git config changes
2026-12-23T04:44:48.2785771Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:44:48.2790554Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:44:48.2833878Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:44:48.2874186Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:44:48.3230473Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:44:48.3281425Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:44:48.3623692Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:44:48.3679122Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:44:48.4169379Z Cleaning up orphan processes
2026-12-23T04:44:48.4578680Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
