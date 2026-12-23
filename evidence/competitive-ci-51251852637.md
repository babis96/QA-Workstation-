2026-12-23T04:59:11.8004442Z Current runner version: '2.338.2'
2026-12-23T04:59:11.8024801Z ##[group]Runner Image Provisioner
2026-12-23T04:59:11.8025522Z Hosted Compute Agent
2026-12-23T04:59:11.8026085Z Version: 20261207.648
2026-12-23T04:59:11.8026592Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T04:59:11.8027196Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T04:59:11.8027755Z Worker ID: {23f124b5-2459-439e-b4f5-03931b38b1a4}
2026-12-23T04:59:11.8028357Z Region: westus3
2026-12-23T04:59:11.8028881Z Cloud: Azure
2026-12-23T04:59:11.8029322Z ##[endgroup]
2026-12-23T04:59:11.8030485Z ##[group]Operating System
2026-12-23T04:59:11.8031012Z Ubuntu
2026-12-23T04:59:11.8031517Z 26.04.1
2026-12-23T04:59:11.8031983Z LTS
2026-12-23T04:59:11.8032406Z ##[endgroup]
2026-12-23T04:59:11.8033122Z ##[group]Runner Image
2026-12-23T04:59:11.8033669Z Image: ubuntu-26.04
2026-12-23T04:59:11.8034460Z Version: 20261214.36.1
2026-12-23T04:59:11.8035525Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T04:59:11.8036736Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T04:59:11.8037584Z ##[endgroup]
2026-12-23T04:59:11.8038511Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T04:59:11.8040356Z Contents: read
2026-12-23T04:59:11.8040845Z Metadata: read
2026-12-23T04:59:11.8041368Z ##[endgroup]
2026-12-23T04:59:11.8043053Z Secret source: Actions
2026-12-23T04:59:11.8044029Z Cache mode: write
2026-12-23T04:59:11.8044686Z Prepare workflow directory
2026-12-23T04:59:11.8310631Z Prepare all required actions
2026-12-23T04:59:11.8367546Z Getting action download info
2026-12-23T04:59:12.2524979Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T04:59:12.3385245Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T04:59:12.4319713Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T04:59:12.6207606Z Complete job name: dashboard
2026-12-23T04:59:12.6956578Z ##[group]Run actions/checkout@v4
2026-12-23T04:59:12.6957328Z with:
2026-12-23T04:59:12.6957727Z   persist-credentials: false
2026-12-23T04:59:12.6958220Z   repository: babis96/QA-Workstation-
2026-12-23T04:59:12.6961564Z   token: ***
2026-12-23T04:59:12.6961966Z   ssh-strict: true
2026-12-23T04:59:12.6962384Z   ssh-user: git
2026-12-23T04:59:12.6962770Z   clean: true
2026-12-23T04:59:12.6963172Z   sparse-checkout-cone-mode: true
2026-12-23T04:59:12.6963654Z   fetch-depth: 1
2026-12-23T04:59:12.6964272Z   fetch-tags: false
2026-12-23T04:59:12.6964688Z   show-progress: true
2026-12-23T04:59:12.6965091Z   lfs: false
2026-12-23T04:59:12.6965459Z   submodules: false
2026-12-23T04:59:12.6965864Z   set-safe-directory: true
2026-12-23T04:59:12.6966317Z   allow-unsafe-pr-checkout: false
2026-12-23T04:59:12.6966952Z ##[endgroup]
2026-12-23T04:59:12.7832070Z Syncing repository: babis96/QA-Workstation-
2026-12-23T04:59:12.7834436Z ##[group]Getting Git version info
2026-12-23T04:59:12.7835591Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:59:12.7837168Z [command]/usr/bin/git version
2026-12-23T04:59:12.7876480Z git version 2.56.1
2026-12-23T04:59:12.7891760Z ##[endgroup]
2026-12-23T04:59:12.7904090Z Temporarily overriding HOME='/home/runner/work/_temp/a50af7f1-4204-40ba-8e74-ddb78e8bed20' before making global git config changes
2026-12-23T04:59:12.7906067Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:59:12.7908407Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:59:12.7971799Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:59:12.7974806Z ##[group]Initializing the repository
2026-12-23T04:59:12.7978595Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:59:12.8087888Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T04:59:12.8090023Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T04:59:12.8091600Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T04:59:12.8092872Z hint: call:
2026-12-23T04:59:12.8093929Z hint:
2026-12-23T04:59:12.8094773Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T04:59:12.8095424Z hint:
2026-12-23T04:59:12.8095952Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T04:59:12.8097211Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T04:59:12.8098434Z hint:
2026-12-23T04:59:12.8099048Z hint: 	git branch -m <name>
2026-12-23T04:59:12.8099745Z hint:
2026-12-23T04:59:12.8100637Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T04:59:12.8102298Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T04:59:12.8112519Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T04:59:12.8162290Z ##[endgroup]
2026-12-23T04:59:12.8163408Z ##[group]Disabling automatic garbage collection
2026-12-23T04:59:12.8166020Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T04:59:12.8212844Z ##[endgroup]
2026-12-23T04:59:12.8214024Z ##[group]Setting up auth
2026-12-23T04:59:12.8217829Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:59:12.8252057Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:59:12.8719986Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:59:12.8752574Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:59:12.9006627Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:59:12.9038592Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:59:12.9270528Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T04:59:12.9305408Z ##[endgroup]
2026-12-23T04:59:12.9312486Z ##[group]Fetching the repository
2026-12-23T04:59:12.9314187Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +6a62a7dd6e7da07f1d06163a5861367c4b499fb8:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:59:13.7934051Z From https://github.com/babis96/QA-Workstation-
2026-12-23T04:59:13.7936038Z  * [new ref]         6a62a7dd6e7da07f1d06163a5861367c4b499fb8 -> origin/design/qa-competitive-advantage
2026-12-23T04:59:13.7939491Z ##[endgroup]
2026-12-23T04:59:13.7940772Z ##[group]Determining the checkout info
2026-12-23T04:59:13.7942035Z ##[endgroup]
2026-12-23T04:59:13.7943399Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T04:59:13.7990773Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T04:59:13.8019624Z ##[group]Checking out the ref
2026-12-23T04:59:13.8021845Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:59:13.8303585Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T04:59:13.8308679Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T04:59:13.8315637Z ##[endgroup]
2026-12-23T04:59:13.8357033Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T04:59:13.8378763Z 6a62a7dd6e7da07f1d06163a5861367c4b499fb8
2026-12-23T04:59:13.8387081Z ##[group]Removing auth
2026-12-23T04:59:13.8389645Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:59:13.8415925Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:59:13.8650803Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:59:13.8669615Z http.https://github.com/.extraheader
2026-12-23T04:59:13.8675540Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T04:59:13.8704404Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:59:13.8928696Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:59:13.8955261Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:59:13.9177151Z ##[endgroup]
2026-12-23T04:59:13.9500248Z ##[group]Run actions/setup-node@v4
2026-12-23T04:59:13.9501220Z with:
2026-12-23T04:59:13.9501932Z   node-version: 22
2026-12-23T04:59:13.9502713Z   always-auth: false
2026-12-23T04:59:13.9503507Z   check-latest: false
2026-12-23T04:59:13.9511246Z   token: ***
2026-12-23T04:59:13.9512016Z ##[endgroup]
2026-12-23T04:59:14.0727909Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T04:59:14.0730736Z (node:2227) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:59:14.0733560Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:59:14.0735700Z ##[group]Environment details
2026-12-23T04:59:14.4095323Z node: v22.24.0
2026-12-23T04:59:14.4096750Z npm: 10.9.9
2026-12-23T04:59:14.4097643Z yarn: 1.22.22
2026-12-23T04:59:14.4099325Z ##[endgroup]
2026-12-23T04:59:14.4248724Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T04:59:14.4250389Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T04:59:14.4297340Z shell: /usr/bin/bash -e {0}
2026-12-23T04:59:14.4298207Z ##[endgroup]
2026-12-23T04:59:14.4738420Z TAP version 13
2026-12-23T04:59:14.6630845Z # Subtest: missing approval never reports coverage
2026-12-23T04:59:14.6637227Z ok 1 - missing approval never reports coverage
2026-12-23T04:59:14.6652480Z   ---
2026-12-23T04:59:14.6653638Z   duration_ms: 32.306255
2026-12-23T04:59:14.6655170Z   type: 'test'
2026-12-23T04:59:14.6656237Z   ...
2026-12-23T04:59:14.6657552Z # Subtest: approved scope retains missing requirements
2026-12-23T04:59:14.6659477Z ok 2 - approved scope retains missing requirements
2026-12-23T04:59:14.6661091Z   ---
2026-12-23T04:59:14.6662143Z   duration_ms: 32.938696
2026-12-23T04:59:14.6663341Z   type: 'test'
2026-12-23T04:59:14.6664619Z   ...
2026-12-23T04:59:14.6665963Z # Subtest: wrong run fails closed
2026-12-23T04:59:14.6667429Z ok 3 - wrong run fails closed
2026-12-23T04:59:14.6668739Z   ---
2026-12-23T04:59:14.6669808Z   duration_ms: 30.111065
2026-12-23T04:59:14.6671053Z   type: 'test'
2026-12-23T04:59:14.6672057Z   ...
2026-12-23T04:59:14.6673205Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:59:14.6675554Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:59:14.6676756Z   ---
2026-12-23T04:59:14.6677466Z   duration_ms: 31.717703
2026-12-23T04:59:14.6678286Z   type: 'test'
2026-12-23T04:59:14.6679016Z   ...
2026-12-23T04:59:14.6679807Z # Subtest: out of scope fails closed
2026-12-23T04:59:14.6680917Z ok 5 - out of scope fails closed
2026-12-23T04:59:14.6681809Z   ---
2026-12-23T04:59:14.6682802Z   duration_ms: 29.546965
2026-12-23T04:59:14.6684053Z   type: 'test'
2026-12-23T04:59:14.6685035Z   ...
2026-12-23T04:59:14.6717447Z 1..5
2026-12-23T04:59:14.6718379Z # tests 5
2026-12-23T04:59:14.6719600Z # suites 0
2026-12-23T04:59:14.6720787Z # pass 5
2026-12-23T04:59:14.6721484Z # fail 0
2026-12-23T04:59:14.6722196Z # cancelled 0
2026-12-23T04:59:14.6722929Z # skipped 0
2026-12-23T04:59:14.6723632Z # todo 0
2026-12-23T04:59:14.6724686Z # duration_ms 208.017106
2026-12-23T04:59:14.6832145Z ##[group]Run npm ci --ignore-scripts
2026-12-23T04:59:14.6833148Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T04:59:14.6870374Z shell: /usr/bin/bash -e {0}
2026-12-23T04:59:14.6871223Z ##[endgroup]
2026-12-23T04:59:15.4999318Z 
2026-12-23T04:59:15.5000483Z added 5 packages, and audited 6 packages in 765ms
2026-12-23T04:59:15.5005274Z 
2026-12-23T04:59:15.5005625Z found 0 vulnerabilities
2026-12-23T04:59:15.5377748Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T04:59:15.5378190Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T04:59:15.5414391Z shell: /usr/bin/bash -e {0}
2026-12-23T04:59:15.5414621Z ##[endgroup]
2026-12-23T04:59:16.1285420Z Installing dependencies...
2026-12-23T04:59:16.1358144Z Switching to root user to install dependencies...
2026-12-23T04:59:16.2516172Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:59:16.2654546Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T04:59:16.2855858Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T04:59:16.2896813Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T04:59:16.2898273Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T04:59:16.3030663Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T04:59:16.3054794Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T04:59:16.3095712Z Get:8 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T04:59:16.3224747Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T04:59:16.3338234Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T04:59:16.3339474Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T04:59:16.3465289Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T04:59:16.3466698Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T04:59:16.3511021Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T04:59:16.3517290Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T04:59:16.3530076Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T04:59:16.3543208Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T04:59:16.3588092Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T04:59:16.4024567Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T04:59:16.4058122Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T04:59:16.4075511Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T04:59:16.4091979Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T04:59:16.4105282Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T04:59:19.0690746Z Fetched 6229 kB in 0s (14.2 MB/s)
2026-12-23T04:59:19.6636067Z Reading package lists...
2026-12-23T04:59:19.6874843Z Reading package lists...
2026-12-23T04:59:19.8375051Z Building dependency tree...
2026-12-23T04:59:19.8381529Z Reading state information...
2026-12-23T04:59:19.8685941Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T04:59:19.8686490Z libasound2t64 set to manually installed.
2026-12-23T04:59:19.8687054Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:59:19.8687633Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T04:59:19.8688159Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:59:19.8688660Z libatk1.0-0t64 set to manually installed.
2026-12-23T04:59:19.8689222Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:59:19.8690325Z libatspi2.0-0t64 set to manually installed.
2026-12-23T04:59:19.8690827Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T04:59:19.8691314Z libcairo2 set to manually installed.
2026-12-23T04:59:19.8691815Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T04:59:19.8692151Z libcups2t64 set to manually installed.
2026-12-23T04:59:19.8692484Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T04:59:19.8692801Z libdbus-1-3 set to manually installed.
2026-12-23T04:59:19.8693140Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T04:59:19.8693456Z libdrm2 set to manually installed.
2026-12-23T04:59:19.8693767Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T04:59:19.8694358Z libgbm1 set to manually installed.
2026-12-23T04:59:19.8694683Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T04:59:19.8695009Z libglib2.0-0t64 set to manually installed.
2026-12-23T04:59:19.8695362Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T04:59:19.8695677Z libnspr4 set to manually installed.
2026-12-23T04:59:19.8695986Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T04:59:19.8696273Z libnss3 set to manually installed.
2026-12-23T04:59:19.8696599Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T04:59:19.8696898Z libx11-6 set to manually installed.
2026-12-23T04:59:19.8697189Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T04:59:19.8697605Z libxcb1 set to manually installed.
2026-12-23T04:59:19.8697931Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T04:59:19.8698267Z libxcomposite1 set to manually installed.
2026-12-23T04:59:19.8698584Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T04:59:19.8698882Z libxdamage1 set to manually installed.
2026-12-23T04:59:19.8699189Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T04:59:19.8699660Z libxext6 set to manually installed.
2026-12-23T04:59:19.8699968Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T04:59:19.8700276Z libxfixes3 set to manually installed.
2026-12-23T04:59:19.8700586Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T04:59:19.8700896Z libxkbcommon0 set to manually installed.
2026-12-23T04:59:19.8701213Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T04:59:19.8701512Z libxrandr2 set to manually installed.
2026-12-23T04:59:19.8701828Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T04:59:19.8702222Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T04:59:19.8702628Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T04:59:19.8702955Z libfontconfig1 set to manually installed.
2026-12-23T04:59:19.8703314Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T04:59:19.8703658Z libfreetype6 set to manually installed.
2026-12-23T04:59:19.8704207Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T04:59:19.8704555Z fonts-liberation set to manually installed.
2026-12-23T04:59:19.9215612Z Solving dependencies...
2026-12-23T04:59:19.9991206Z The following additional packages will be installed:
2026-12-23T04:59:19.9996813Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T04:59:20.0001869Z Recommended packages:
2026-12-23T04:59:20.0002205Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T04:59:20.0200655Z The following NEW packages will be installed:
2026-12-23T04:59:20.0201108Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T04:59:20.0206278Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T04:59:20.0206615Z   xfonts-utils
2026-12-23T04:59:20.0209831Z The following packages will be upgraded:
2026-12-23T04:59:20.0213065Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T04:59:20.0390978Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:59:20.0391540Z Need to get 22.2 MB of archives.
2026-12-23T04:59:20.0392083Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T04:59:20.0392700Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:59:20.0588917Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T04:59:20.0927265Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T04:59:20.1292578Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T04:59:20.1306357Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T04:59:20.1561406Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T04:59:20.2092875Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T04:59:20.2100606Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T04:59:20.2111424Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T04:59:20.2134492Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T04:59:20.2289130Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T04:59:20.2307376Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T04:59:20.2335986Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T04:59:20.8791225Z Fetched 22.2 MB in 0s (107 MB/s)
2026-12-23T04:59:20.8993420Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T04:59:20.9230092Z (Reading database ... 
2026-12-23T04:59:20.9230363Z (Reading database ... 5%
2026-12-23T04:59:20.9230630Z (Reading database ... 10%
2026-12-23T04:59:20.9230846Z (Reading database ... 15%
2026-12-23T04:59:20.9231046Z (Reading database ... 20%
2026-12-23T04:59:20.9231246Z (Reading database ... 25%
2026-12-23T04:59:20.9231456Z (Reading database ... 30%
2026-12-23T04:59:20.9231669Z (Reading database ... 35%
2026-12-23T04:59:20.9231883Z (Reading database ... 40%
2026-12-23T04:59:20.9232240Z (Reading database ... 45%
2026-12-23T04:59:20.9232724Z (Reading database ... 50%
2026-12-23T04:59:20.9850667Z (Reading database ... 55%
2026-12-23T04:59:21.0429902Z (Reading database ... 60%
2026-12-23T04:59:21.0718396Z (Reading database ... 65%
2026-12-23T04:59:21.1041238Z (Reading database ... 70%
2026-12-23T04:59:21.1352533Z (Reading database ... 75%
2026-12-23T04:59:21.1888750Z (Reading database ... 80%
2026-12-23T04:59:21.3346809Z (Reading database ... 85%
2026-12-23T04:59:21.4391860Z (Reading database ... 90%
2026-12-23T04:59:21.5907072Z (Reading database ... 95%
2026-12-23T04:59:21.5907693Z (Reading database ... 100%
2026-12-23T04:59:21.5908063Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T04:59:21.5948469Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T04:59:21.6034159Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:59:21.7004680Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T04:59:21.7127917Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T04:59:21.7134018Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:59:21.8070254Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T04:59:21.8191958Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T04:59:21.8198678Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:59:21.8394983Z Selecting previously unselected package fonts-unifont.
2026-12-23T04:59:21.8514267Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T04:59:21.8520783Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:59:22.0417055Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T04:59:22.0537844Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T04:59:22.0660995Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:59:22.2298617Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:59:22.2327082Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:59:22.2744520Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:59:22.2766679Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:59:22.3096224Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:59:22.3117655Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:59:22.3343445Z Selecting previously unselected package xfonts-encodings.
2026-12-23T04:59:22.3459789Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T04:59:22.3465678Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:59:22.3704228Z Selecting previously unselected package xfonts-utils.
2026-12-23T04:59:22.3818967Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T04:59:22.3825989Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:59:22.4118690Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T04:59:22.4230971Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T04:59:22.4238217Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:59:22.4507850Z Selecting previously unselected package xfonts-scalable.
2026-12-23T04:59:22.4622457Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T04:59:22.4634792Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:59:22.5060411Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:59:22.5079568Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:59:22.5207087Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:59:22.5223506Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:59:22.5238845Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:59:22.5254504Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:59:22.5310631Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T04:59:22.5325541Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:59:22.5342106Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:59:22.5357212Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:59:22.5372165Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:59:22.5418356Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:59:22.5804248Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:59:22.6161601Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:59:22.7968306Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:59:22.7989098Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:59:22.8006087Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:59:23.3999439Z 
2026-12-23T04:59:23.4000293Z Running kernel seems to be up-to-date.
2026-12-23T04:59:23.4000546Z 
2026-12-23T04:59:23.4000943Z Restarting services...
2026-12-23T04:59:23.4081341Z 
2026-12-23T04:59:23.4081725Z Service restarts being deferred:
2026-12-23T04:59:23.4084395Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:59:23.4084697Z 
2026-12-23T04:59:23.4085469Z No containers need to be restarted.
2026-12-23T04:59:23.4085715Z 
2026-12-23T04:59:23.4085912Z No user sessions are running outdated binaries.
2026-12-23T04:59:23.4086100Z 
2026-12-23T04:59:23.4086332Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:59:24.2045504Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T04:59:24.5653963Z |                                                                                |   0% of 207.9 MiB
2026-12-23T04:59:24.9952197Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T04:59:25.2938721Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T04:59:25.6656359Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T04:59:25.9004749Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T04:59:26.0761028Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T04:59:26.2956583Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T04:59:26.4836941Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T04:59:26.6172895Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T04:59:26.7863711Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T04:59:26.9668721Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T04:59:28.9887087Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T04:59:28.9889187Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T04:59:29.2636736Z |                                                                                |   0% of 2.2 MiB
2026-12-23T04:59:29.2685347Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T04:59:29.2715693Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T04:59:29.2726091Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T04:59:29.2736494Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T04:59:29.2757691Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T04:59:29.2784447Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T04:59:29.2794897Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T04:59:29.2808691Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T04:59:29.2815872Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T04:59:29.2823469Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T04:59:29.3329475Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T04:59:29.3332975Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T04:59:29.6711216Z |                                                                                |   0% of 131.6 MiB
2026-12-23T04:59:29.8406281Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T04:59:29.9774403Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T04:59:30.0945708Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T04:59:30.2146783Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T04:59:30.4413663Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T04:59:30.5987579Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T04:59:30.7317206Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T04:59:30.8472527Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T04:59:30.9177364Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T04:59:31.0049683Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T04:59:32.5001845Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T04:59:32.5426804Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T04:59:32.5427314Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T04:59:32.5460862Z shell: /usr/bin/bash -e {0}
2026-12-23T04:59:32.5461089Z ##[endgroup]
2026-12-23T04:59:32.5668040Z Reading package lists...
2026-12-23T04:59:32.7133158Z Building dependency tree...
2026-12-23T04:59:32.7139161Z Reading state information...
2026-12-23T04:59:32.7983730Z Solving dependencies...
2026-12-23T04:59:32.8766840Z The following additional packages will be installed:
2026-12-23T04:59:32.8772268Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T04:59:32.8776693Z Suggested packages:
2026-12-23T04:59:32.8777229Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T04:59:32.8777726Z   fonts-arphic-uming fonts-nanum
2026-12-23T04:59:32.8927389Z The following NEW packages will be installed:
2026-12-23T04:59:32.8930300Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T04:59:32.9098872Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:59:32.9099549Z Need to get 3607 kB of archives.
2026-12-23T04:59:32.9100178Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T04:59:32.9100798Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:59:32.9370856Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T04:59:32.9518149Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T04:59:32.9603388Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T04:59:32.9669430Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T04:59:33.1835688Z Fetched 3607 kB in 0s (52.5 MB/s)
2026-12-23T04:59:33.2054162Z Selecting previously unselected package poppler-data.
2026-12-23T04:59:33.2106478Z (Reading database ... 
2026-12-23T04:59:33.2106841Z (Reading database ... 5%
2026-12-23T04:59:33.2107295Z (Reading database ... 10%
2026-12-23T04:59:33.2107839Z (Reading database ... 15%
2026-12-23T04:59:33.2108330Z (Reading database ... 20%
2026-12-23T04:59:33.2108789Z (Reading database ... 25%
2026-12-23T04:59:33.2109288Z (Reading database ... 30%
2026-12-23T04:59:33.2109790Z (Reading database ... 35%
2026-12-23T04:59:33.2110262Z (Reading database ... 40%
2026-12-23T04:59:33.2110823Z (Reading database ... 45%
2026-12-23T04:59:33.2111299Z (Reading database ... 50%
2026-12-23T04:59:33.2134321Z (Reading database ... 55%
2026-12-23T04:59:33.2233038Z (Reading database ... 60%
2026-12-23T04:59:33.2252617Z (Reading database ... 65%
2026-12-23T04:59:33.2269829Z (Reading database ... 70%
2026-12-23T04:59:33.2288418Z (Reading database ... 75%
2026-12-23T04:59:33.2337623Z (Reading database ... 80%
2026-12-23T04:59:33.2472461Z (Reading database ... 85%
2026-12-23T04:59:33.2649916Z (Reading database ... 90%
2026-12-23T04:59:33.2730352Z (Reading database ... 95%
2026-12-23T04:59:33.2730700Z (Reading database ... 100%
2026-12-23T04:59:33.2731236Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T04:59:33.2767765Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T04:59:33.2776513Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T04:59:33.4097155Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T04:59:33.4220919Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T04:59:33.4234726Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:59:33.4464770Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T04:59:33.4583368Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:59:33.4589917Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:59:33.5042029Z Selecting previously unselected package poppler-utils.
2026-12-23T04:59:33.5163665Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:59:33.5170173Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:59:33.5644671Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:59:33.5664338Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T04:59:33.5784245Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:59:33.5812034Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:59:33.5855669Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:59:33.6360517Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:59:33.6394006Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:59:33.6404251Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:59:34.1579099Z 
2026-12-23T04:59:34.1579699Z Running kernel seems to be up-to-date.
2026-12-23T04:59:34.1580024Z 
2026-12-23T04:59:34.1580172Z Restarting services...
2026-12-23T04:59:34.1650824Z 
2026-12-23T04:59:34.1651413Z Service restarts being deferred:
2026-12-23T04:59:34.1651945Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:59:34.1652256Z 
2026-12-23T04:59:34.1652443Z No containers need to be restarted.
2026-12-23T04:59:34.1652678Z 
2026-12-23T04:59:34.1652903Z No user sessions are running outdated binaries.
2026-12-23T04:59:34.1653161Z 
2026-12-23T04:59:34.1653519Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:59:34.9419044Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T04:59:34.9419553Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T04:59:34.9451959Z shell: /usr/bin/bash -e {0}
2026-12-23T04:59:34.9452180Z env:
2026-12-23T04:59:34.9452412Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T04:59:34.9452708Z ##[endgroup]
2026-12-23T04:59:34.9821057Z TAP version 13
2026-12-23T04:59:35.5711951Z # Subtest: Chromium renders approved coverage
2026-12-23T04:59:35.5715845Z ok 1 - Chromium renders approved coverage
2026-12-23T04:59:35.5716409Z   ---
2026-12-23T04:59:35.5716607Z   duration_ms: 243.796904
2026-12-23T04:59:35.5716822Z   type: 'test'
2026-12-23T04:59:35.8352992Z   ...
2026-12-23T04:59:35.8353478Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:59:35.8354261Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:59:35.8354932Z   ---
2026-12-23T04:59:35.8355287Z   duration_ms: 200.584007
2026-12-23T04:59:35.8355594Z   type: 'test'
2026-12-23T04:59:35.8355845Z   ...
2026-12-23T04:59:35.8363253Z # Subtest: financial report rejects foreign site
2026-12-23T04:59:35.8364059Z ok 3 - financial report rejects foreign site
2026-12-23T04:59:35.8364429Z   ---
2026-12-23T04:59:35.8364724Z   duration_ms: 31.969804
2026-12-23T04:59:35.8365027Z   type: 'test'
2026-12-23T04:59:35.8365263Z   ...
2026-12-23T04:59:37.3845175Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T04:59:37.3846067Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T04:59:37.3846523Z   ---
2026-12-23T04:59:37.3846810Z   duration_ms: 731.780046
2026-12-23T04:59:37.3847136Z   type: 'test'
2026-12-23T04:59:37.3847390Z   ...
2026-12-23T04:59:37.3849104Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:59:37.3850123Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:59:37.3850745Z   ---
2026-12-23T04:59:37.3851008Z   duration_ms: 848.265956
2026-12-23T04:59:37.3851310Z   type: 'test'
2026-12-23T04:59:37.3852129Z   ...
2026-12-23T04:59:38.4623527Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:59:38.4624836Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:59:38.4625592Z   ---
2026-12-23T04:59:38.4626013Z   duration_ms: 1047.084226
2026-12-23T04:59:38.4626469Z   type: 'test'
2026-12-23T04:59:38.4626833Z   ...
2026-12-23T04:59:38.4627329Z # Subtest: evidence report rejects foreign scope
2026-12-23T04:59:38.4632126Z ok 7 - evidence report rejects foreign scope
2026-12-23T04:59:38.4632504Z   ---
2026-12-23T04:59:38.4632744Z   duration_ms: 31.866709
2026-12-23T04:59:38.4633001Z   type: 'test'
2026-12-23T04:59:38.4633234Z   ...
2026-12-23T04:59:41.0899984Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T04:59:41.0901069Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T04:59:41.0901712Z   ---
2026-12-23T04:59:41.0902176Z   duration_ms: 1904.425764
2026-12-23T04:59:41.0902642Z   type: 'test'
2026-12-23T04:59:41.0903084Z   ...
2026-12-23T04:59:41.0903748Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T04:59:41.0905103Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T04:59:41.0905635Z   ---
2026-12-23T04:59:41.0905896Z   duration_ms: 754.853473
2026-12-23T04:59:41.0906204Z   type: 'test'
2026-12-23T04:59:41.0906456Z   ...
2026-12-23T04:59:41.1078242Z 1..9
2026-12-23T04:59:41.1078480Z # tests 9
2026-12-23T04:59:41.1078729Z # suites 0
2026-12-23T04:59:41.1079036Z # pass 9
2026-12-23T04:59:41.1079394Z # fail 0
2026-12-23T04:59:41.1079752Z # cancelled 0
2026-12-23T04:59:41.1080068Z # skipped 0
2026-12-23T04:59:41.1080387Z # todo 0
2026-12-23T04:59:41.1080757Z # duration_ms 6134.606298
2026-12-23T04:59:41.1186355Z ##[group]Run actions/upload-artifact@v4
2026-12-23T04:59:41.1186601Z with:
2026-12-23T04:59:41.1186798Z   name: synthetic-financial-visual-proof
2026-12-23T04:59:41.1187050Z   path: /tmp/competitive-financial*
2026-12-23T04:59:41.1187287Z   retention-days: 1
2026-12-23T04:59:41.1187480Z   if-no-files-found: error
2026-12-23T04:59:41.1187676Z   compression-level: 6
2026-12-23T04:59:41.1187859Z   overwrite: false
2026-12-23T04:59:41.1188040Z   include-hidden-files: false
2026-12-23T04:59:41.1188238Z ##[endgroup]
2026-12-23T04:59:41.2513617Z (node:3846) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:59:41.2514427Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:59:41.2568177Z With the provided path, there will be 5 files uploaded
2026-12-23T04:59:41.2572618Z Artifact name is valid!
2026-12-23T04:59:41.2573022Z Root directory input is valid!
2026-12-23T04:59:41.6013972Z Beginning upload of artifact content to blob storage
2026-12-23T04:59:41.6361713Z (node:3846) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T04:59:42.0851501Z Uploaded bytes 413202
2026-12-23T04:59:42.1438179Z Finished uploading artifact content to blob storage!
2026-12-23T04:59:42.1439112Z SHA256 digest of uploaded artifact zip is 49ec4ecde41bbb7442beaf47acfb1c01cec6f646c5211fdb627fda0d5ac2941f
2026-12-23T04:59:42.1440205Z Finalizing artifact upload
2026-12-23T04:59:42.5059038Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17628677066
2026-12-23T04:59:42.5060287Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 413202 bytes. Artifact ID is 17628677066
2026-12-23T04:59:42.5065165Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51251852637/artifacts/17628677066
2026-12-23T04:59:42.5198364Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T04:59:42.5198818Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T04:59:42.5230915Z shell: /usr/bin/bash -e {0}
2026-12-23T04:59:42.5231135Z ##[endgroup]
2026-12-23T04:59:42.5615327Z TAP version 13
2026-12-23T04:59:42.8914659Z # (node:3867) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:59:42.8915666Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:59:44.7038275Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:59:44.7044002Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:59:44.7044647Z   ---
2026-12-23T04:59:44.7044889Z   duration_ms: 1810.332884
2026-12-23T04:59:44.7045174Z   type: 'test'
2026-12-23T04:59:44.7045406Z   ...
2026-12-23T04:59:46.5584514Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:59:46.5585340Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T04:59:46.5585858Z   ---
2026-12-23T04:59:46.5586352Z   duration_ms: 1852.270525
2026-12-23T04:59:46.5586570Z   type: 'test'
2026-12-23T04:59:46.6774554Z   ...
2026-12-23T04:59:46.6775090Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T04:59:46.6776190Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T04:59:46.6776752Z   ---
2026-12-23T04:59:46.6776942Z   duration_ms: 124.871658
2026-12-23T04:59:46.6777150Z   type: 'test'
2026-12-23T04:59:46.6777323Z   ...
2026-12-23T04:59:46.7898713Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T04:59:46.7900360Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T04:59:46.7901007Z   ---
2026-12-23T04:59:46.7901487Z   duration_ms: 112.289159
2026-12-23T04:59:46.7901985Z   type: 'test'
2026-12-23T04:59:46.7902434Z   ...
2026-12-23T04:59:46.9048616Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T04:59:46.9050019Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T04:59:46.9055729Z   ---
2026-12-23T04:59:46.9057488Z   duration_ms: 115.060706
2026-12-23T04:59:46.9058053Z   type: 'test'
2026-12-23T04:59:46.9058602Z   ...
2026-12-23T04:59:47.0127766Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T04:59:47.0128725Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T04:59:47.0129218Z   ---
2026-12-23T04:59:47.0129491Z   duration_ms: 107.741232
2026-12-23T04:59:47.0129867Z   type: 'test'
2026-12-23T04:59:47.0142361Z   ...
2026-12-23T04:59:47.1276824Z # Subtest: Chromium adapter generic unknown
2026-12-23T04:59:47.1280368Z ok 7 - Chromium adapter generic unknown
2026-12-23T04:59:47.1280946Z   ---
2026-12-23T04:59:47.1281249Z   duration_ms: 113.346836
2026-12-23T04:59:47.1281581Z   type: 'test'
2026-12-23T04:59:47.1281847Z   ...
2026-12-23T04:59:47.2388198Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T04:59:47.2389549Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T04:59:47.2390237Z   ---
2026-12-23T04:59:47.2390748Z   duration_ms: 112.194527
2026-12-23T04:59:47.2391030Z   type: 'test'
2026-12-23T04:59:47.2391253Z   ...
2026-12-23T04:59:47.3857202Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T04:59:47.3858312Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T04:59:47.3858767Z   ---
2026-12-23T04:59:47.3859113Z   duration_ms: 146.785881
2026-12-23T04:59:47.3859495Z   type: 'test'
2026-12-23T04:59:47.3859818Z   ...
2026-12-23T04:59:47.5291869Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T04:59:47.5292665Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T04:59:47.5293185Z   ---
2026-12-23T04:59:47.5293482Z   duration_ms: 143.515492
2026-12-23T04:59:47.5293706Z   type: 'test'
2026-12-23T04:59:47.5294063Z   ...
2026-12-23T04:59:47.6697444Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T04:59:47.6698215Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T04:59:47.6698580Z   ---
2026-12-23T04:59:47.6698797Z   duration_ms: 140.50919
2026-12-23T04:59:47.6699225Z   type: 'test'
2026-12-23T04:59:47.6699411Z   ...
2026-12-23T04:59:47.8154636Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T04:59:47.8155620Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T04:59:47.8164623Z   ---
2026-12-23T04:59:47.8164897Z   duration_ms: 145.717098
2026-12-23T04:59:47.8165185Z   type: 'test'
2026-12-23T04:59:47.8165429Z   ...
2026-12-23T04:59:47.9659576Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T04:59:47.9660759Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T04:59:47.9661535Z   ---
2026-12-23T04:59:47.9661979Z   duration_ms: 145.223028
2026-12-23T04:59:47.9662422Z   type: 'test'
2026-12-23T04:59:47.9662827Z   ...
2026-12-23T04:59:47.9663626Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T04:59:47.9664796Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T04:59:47.9665498Z   ---
2026-12-23T04:59:47.9665928Z   duration_ms: 0.595367
2026-12-23T04:59:47.9666370Z   type: 'test'
2026-12-23T04:59:47.9666782Z   ...
2026-12-23T04:59:47.9667411Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T04:59:47.9668231Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T04:59:47.9668818Z   ---
2026-12-23T04:59:47.9669237Z   duration_ms: 0.161132
2026-12-23T04:59:47.9669693Z   type: 'test'
2026-12-23T04:59:47.9670102Z   ...
2026-12-23T04:59:47.9670695Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T04:59:47.9671385Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T04:59:47.9671918Z   ---
2026-12-23T04:59:47.9672287Z   duration_ms: 0.144017
2026-12-23T04:59:47.9672687Z   type: 'test'
2026-12-23T04:59:47.9673073Z   ...
2026-12-23T04:59:47.9673679Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T04:59:47.9674720Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T04:59:47.9675320Z   ---
2026-12-23T04:59:47.9675616Z   duration_ms: 0.423819
2026-12-23T04:59:47.9675917Z   type: 'test'
2026-12-23T04:59:47.9676189Z   ...
2026-12-23T04:59:47.9676620Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T04:59:47.9677168Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T04:59:47.9677582Z   ---
2026-12-23T04:59:47.9677869Z   duration_ms: 0.100281
2026-12-23T04:59:47.9678165Z   type: 'test'
2026-12-23T04:59:47.9678524Z   ...
2026-12-23T04:59:47.9679067Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T04:59:47.9679682Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T04:59:47.9680089Z   ---
2026-12-23T04:59:47.9680476Z   duration_ms: 0.201854
2026-12-23T04:59:47.9680832Z   type: 'test'
2026-12-23T04:59:47.9681114Z   ...
2026-12-23T04:59:50.4302663Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:59:50.4304762Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:59:50.4305358Z   ---
2026-12-23T04:59:50.4305628Z   duration_ms: 2464.874737
2026-12-23T04:59:50.4305950Z   type: 'test'
2026-12-23T04:59:50.4306204Z   ...
2026-12-23T04:59:52.7557967Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:59:52.7559426Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:59:52.7560212Z   ---
2026-12-23T04:59:52.7560774Z   duration_ms: 2324.796789
2026-12-23T04:59:52.7561137Z   type: 'test'
2026-12-23T04:59:52.7561439Z   ...
2026-12-23T04:59:52.7561949Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T04:59:52.7562957Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T04:59:52.7563435Z   ---
2026-12-23T04:59:52.7563620Z   duration_ms: 0.534034
2026-12-23T04:59:52.7564160Z   type: 'test'
2026-12-23T04:59:52.7564335Z   ...
2026-12-23T04:59:55.0956952Z # Subtest: functional guarded platform fixture generic
2026-12-23T04:59:55.0957679Z ok 23 - functional guarded platform fixture generic
2026-12-23T04:59:55.0958124Z   ---
2026-12-23T04:59:55.0958426Z   duration_ms: 2339.906048
2026-12-23T04:59:55.0958784Z   type: 'test'
2026-12-23T04:59:55.0959008Z   ...
2026-12-23T04:59:57.4682902Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T04:59:57.4683965Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T04:59:57.4684887Z   ---
2026-12-23T04:59:57.4685276Z   duration_ms: 2372.631723
2026-12-23T04:59:57.4685588Z   type: 'test'
2026-12-23T04:59:57.4685775Z   ...
2026-12-23T04:59:59.7991586Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T04:59:59.7992071Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T04:59:59.7992382Z   ---
2026-12-23T04:59:59.7992574Z   duration_ms: 2330.6403
2026-12-23T04:59:59.7992794Z   type: 'test'
2026-12-23T04:59:59.7992972Z   ...
2026-12-23T05:00:02.5210248Z # Subtest: functional guarded platform fixture Magento
2026-12-23T05:00:02.5210950Z ok 26 - functional guarded platform fixture Magento
2026-12-23T05:00:02.5212463Z   ---
2026-12-23T05:00:02.5212679Z   duration_ms: 2722.051509
2026-12-23T05:00:02.5212894Z   type: 'test'
2026-12-23T05:00:02.5213074Z   ...
2026-12-23T05:00:05.4003518Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T05:00:05.4004423Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T05:00:05.4013484Z   ---
2026-12-23T05:00:05.4013950Z   duration_ms: 2874.601369
2026-12-23T05:00:05.4014223Z   type: 'test'
2026-12-23T05:00:05.4014414Z   ...
2026-12-23T05:00:05.4014690Z # Subtest: financial threshold boundaries after discount
2026-12-23T05:00:05.4015086Z ok 28 - financial threshold boundaries after discount
2026-12-23T05:00:05.4015346Z   ---
2026-12-23T05:00:05.4015518Z   duration_ms: 0.554054
2026-12-23T05:00:05.4015710Z   type: 'test'
2026-12-23T05:00:05.4015904Z   ...
2026-12-23T05:00:05.4016230Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:00:05.4016674Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:00:05.4016969Z   ---
2026-12-23T05:00:05.4017155Z   duration_ms: 0.223927
2026-12-23T05:00:05.4017356Z   type: 'test'
2026-12-23T05:00:05.4017528Z   ...
2026-12-23T05:00:05.4017830Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T05:00:05.4018242Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T05:00:05.4018515Z   ---
2026-12-23T05:00:05.4018685Z   duration_ms: 0.21237
2026-12-23T05:00:05.4018872Z   type: 'test'
2026-12-23T05:00:05.4019061Z   ...
2026-12-23T05:00:05.4019338Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T05:00:05.4019728Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T05:00:05.4019988Z   ---
2026-12-23T05:00:05.4020151Z   duration_ms: 0.130466
2026-12-23T05:00:05.4020353Z   type: 'test'
2026-12-23T05:00:05.4020526Z   ...
2026-12-23T05:00:05.6164472Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:00:05.6165791Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:00:05.6166309Z   ---
2026-12-23T05:00:05.6166586Z   duration_ms: 219.133979
2026-12-23T05:00:05.6166911Z   type: 'test'
2026-12-23T05:00:05.6167163Z   ...
2026-12-23T05:00:06.8295461Z # Subtest: guarded selector recovery approved
2026-12-23T05:00:06.8297399Z ok 33 - guarded selector recovery approved
2026-12-23T05:00:06.8297746Z   ---
2026-12-23T05:00:06.8298105Z   duration_ms: 1213.182451
2026-12-23T05:00:06.8298477Z   type: 'test'
2026-12-23T05:00:06.8298776Z   ...
2026-12-23T05:00:08.0881965Z # Subtest: guarded selector recovery missing
2026-12-23T05:00:08.0882985Z ok 34 - guarded selector recovery missing
2026-12-23T05:00:08.0883382Z   ---
2026-12-23T05:00:08.0883654Z   duration_ms: 1258.683891
2026-12-23T05:00:08.0884312Z   type: 'test'
2026-12-23T05:00:08.0884574Z   ...
2026-12-23T05:00:10.4862957Z # Subtest: guarded selector recovery wrong-path
2026-12-23T05:00:10.4864018Z ok 35 - guarded selector recovery wrong-path
2026-12-23T05:00:10.4864661Z   ---
2026-12-23T05:00:10.4865094Z   duration_ms: 2397.52755
2026-12-23T05:00:10.4865554Z   type: 'test'
2026-12-23T05:00:10.4865971Z   ...
2026-12-23T05:00:11.6511047Z # Subtest: guarded selector recovery ambiguous
2026-12-23T05:00:11.6511885Z ok 36 - guarded selector recovery ambiguous
2026-12-23T05:00:11.6512312Z   ---
2026-12-23T05:00:11.6512660Z   duration_ms: 1165.329652
2026-12-23T05:00:11.6512987Z   type: 'test'
2026-12-23T05:00:11.6513243Z   ...
2026-12-23T05:00:12.7942201Z # Subtest: guarded selector recovery wrong-target
2026-12-23T05:00:12.7943097Z ok 37 - guarded selector recovery wrong-target
2026-12-23T05:00:12.7943514Z   ---
2026-12-23T05:00:12.7944007Z   duration_ms: 1142.561644
2026-12-23T05:00:12.7944371Z   type: 'test'
2026-12-23T05:00:12.7944715Z   ...
2026-12-23T05:00:14.3478342Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T05:00:14.3478975Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T05:00:14.3479651Z   ---
2026-12-23T05:00:14.3479870Z   duration_ms: 1400.597998
2026-12-23T05:00:14.3480199Z   type: 'test'
2026-12-23T05:00:14.3480408Z   ...
2026-12-23T05:00:14.7572112Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:00:14.7573116Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:00:14.7573648Z   ---
2026-12-23T05:00:14.7574986Z   duration_ms: 565.54713
2026-12-23T05:00:14.7575456Z   type: 'test'
2026-12-23T05:00:14.7575852Z   ...
2026-12-23T05:00:14.7782394Z 1..39
2026-12-23T05:00:14.7782767Z # tests 39
2026-12-23T05:00:14.7783049Z # suites 0
2026-12-23T05:00:14.7783302Z # pass 39
2026-12-23T05:00:14.7783563Z # fail 0
2026-12-23T05:00:14.7783987Z # cancelled 0
2026-12-23T05:00:14.7784320Z # skipped 0
2026-12-23T05:00:14.7784585Z # todo 0
2026-12-23T05:00:14.7784887Z # duration_ms 32225.662287
2026-12-23T05:00:14.7859053Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T05:00:14.7859428Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T05:00:14.7891610Z shell: /usr/bin/bash -e {0}
2026-12-23T05:00:14.7891833Z ##[endgroup]
2026-12-23T05:00:14.8261019Z TAP version 13
2026-12-23T05:00:15.2095928Z # (node:6590) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:00:15.2096960Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:00:15.2207153Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T05:00:15.2226258Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T05:00:15.2231256Z   ---
2026-12-23T05:00:15.2252826Z   duration_ms: 18.821607
2026-12-23T05:00:15.2253433Z   type: 'test'
2026-12-23T05:00:15.2253991Z   ...
2026-12-23T05:00:15.2254724Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:00:15.2255631Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:00:15.2256256Z   ---
2026-12-23T05:00:15.2256669Z   duration_ms: 0.927546
2026-12-23T05:00:15.2257107Z   type: 'test'
2026-12-23T05:00:15.2257506Z   ...
2026-12-23T05:00:15.2258047Z # Subtest: timeout before commit permits safe retry
2026-12-23T05:00:15.2258719Z ok 3 - timeout before commit permits safe retry
2026-12-23T05:00:15.2259298Z   ---
2026-12-23T05:00:15.2259717Z   duration_ms: 0.781456
2026-12-23T05:00:15.2260159Z   type: 'test'
2026-12-23T05:00:15.2260551Z   ...
2026-12-23T05:00:15.2261160Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T05:00:15.2261926Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T05:00:15.2272461Z   ---
2026-12-23T05:00:15.2302601Z   duration_ms: 0.128884
2026-12-23T05:00:15.2303015Z   type: 'test'
2026-12-23T05:00:15.2310148Z   ...
2026-12-23T05:00:15.2310790Z # Subtest: decline and cancellation never create orders
2026-12-23T05:00:15.2311620Z ok 5 - decline and cancellation never create orders
2026-12-23T05:00:15.2312318Z   ---
2026-12-23T05:00:15.2312714Z   duration_ms: 0.190066
2026-12-23T05:00:15.2313268Z   type: 'test'
2026-12-23T05:00:15.2313660Z   ...
2026-12-23T05:00:15.2314569Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:00:15.2315737Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:00:15.2316498Z   ---
2026-12-23T05:00:15.2316902Z   duration_ms: 7.05454
2026-12-23T05:00:15.2317459Z   type: 'test'
2026-12-23T05:00:15.2317979Z   ...
2026-12-23T05:00:15.7504369Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:00:15.7505319Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:00:15.7505929Z   ---
2026-12-23T05:00:15.7506212Z   duration_ms: 863.364001
2026-12-23T05:00:15.7506524Z   type: 'test'
2026-12-23T05:00:15.7506809Z   ...
2026-12-23T05:00:15.7688700Z 1..7
2026-12-23T05:00:15.7688969Z # tests 7
2026-12-23T05:00:15.7689208Z # suites 0
2026-12-23T05:00:15.7689408Z # pass 7
2026-12-23T05:00:15.7689643Z # fail 0
2026-12-23T05:00:15.7689938Z # cancelled 0
2026-12-23T05:00:15.7690268Z # skipped 0
2026-12-23T05:00:15.7690577Z # todo 0
2026-12-23T05:00:15.7690939Z # duration_ms 951.763114
2026-12-23T05:00:15.7762391Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T05:00:15.7762712Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T05:00:15.7795451Z shell: /usr/bin/bash -e {0}
2026-12-23T05:00:15.7795686Z ##[endgroup]
2026-12-23T05:00:15.8321144Z (node:6670) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:00:15.8322115Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:00:16.4603388Z 
2026-12-23T05:00:16.4604055Z Running 16 tests using 2 workers
2026-12-23T05:00:16.4606771Z 
2026-12-23T05:00:16.8743414Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (40ms)
2026-12-23T05:00:16.8812256Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (52ms)
2026-12-23T05:00:16.9013765Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (22ms)
2026-12-23T05:00:16.9189965Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (29ms)
2026-12-23T05:00:16.9338253Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (21ms)
2026-12-23T05:00:16.9445256Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (19ms)
2026-12-23T05:00:16.9602864Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (22ms)
2026-12-23T05:00:16.9626581Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (10ms)
2026-12-23T05:00:16.9838246Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (19ms)
2026-12-23T05:00:17.4064977Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (357ms)
2026-12-23T05:00:17.4894775Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (432ms)
2026-12-23T05:00:17.7231370Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (312ms)
2026-12-23T05:00:17.9240217Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (425ms)
2026-12-23T05:00:18.0598062Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (331ms)
2026-12-23T05:00:18.4149555Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (486ms)
2026-12-23T05:00:18.4330296Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (370ms)
2026-12-23T05:00:18.4801328Z 
2026-12-23T05:00:18.4805091Z   16 passed (2.1s)
2026-12-23T05:00:18.9354775Z 
2026-12-23T05:00:18.9365405Z Running 16 tests using 2 workers
2026-12-23T05:00:18.9365918Z 
2026-12-23T05:00:19.3632085Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (41ms)
2026-12-23T05:00:19.3896308Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (18ms)
2026-12-23T05:00:19.4266072Z   ✘   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (64ms)
2026-12-23T05:00:19.4497491Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (34ms)
2026-12-23T05:00:19.8622554Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (53ms)
2026-12-23T05:00:19.9236359Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (53ms)
2026-12-23T05:00:20.3045971Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (34ms)
2026-12-23T05:00:20.3624842Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (36ms)
2026-12-23T05:00:20.4081103Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (46ms)
2026-12-23T05:00:21.3850814Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (580ms)
2026-12-23T05:00:21.6536301Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (522ms)
2026-12-23T05:00:21.7370447Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (345ms)
2026-12-23T05:00:22.0903510Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (391ms)
2026-12-23T05:00:22.1400304Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (398ms)
2026-12-23T05:00:22.4765766Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (279ms)
2026-12-23T05:00:22.9189306Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (343ms)
2026-12-23T05:00:22.9723038Z 
2026-12-23T05:00:22.9727292Z 
2026-12-23T05:00:22.9734192Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T05:00:22.9734801Z 
2026-12-23T05:00:22.9735000Z     Error: API-TYPE price
2026-12-23T05:00:22.9735214Z 
2026-12-23T05:00:22.9735520Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:00:22.9735854Z 
2026-12-23T05:00:22.9735991Z     Expected: "number"
2026-12-23T05:00:22.9736308Z     Received: "string"
2026-12-23T05:00:22.9736499Z 
2026-12-23T05:00:22.9736713Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:00:22.9737233Z       38 |             const value=field(body,check.path);
2026-12-23T05:00:22.9738263Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:00:22.9739395Z          |                                                                                                                                            ^
2026-12-23T05:00:22.9740348Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:00:22.9741025Z       41 |           }
2026-12-23T05:00:22.9741317Z       42 |         }
2026-12-23T05:00:22.9742003Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-b3SuFI/tests/api.spec.ts:39:140
2026-12-23T05:00:22.9742540Z 
2026-12-23T05:00:22.9742680Z     Error: API-VALUE price
2026-12-23T05:00:22.9742895Z 
2026-12-23T05:00:22.9743135Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:00:22.9743436Z 
2026-12-23T05:00:22.9743571Z     Expected: 1200
2026-12-23T05:00:22.9744009Z     Received: "1200"
2026-12-23T05:00:22.9744219Z 
2026-12-23T05:00:22.9744433Z       38 |             const value=field(body,check.path);
2026-12-23T05:00:22.9745702Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:00:22.9746914Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:00:22.9747769Z          |                                                                                             ^
2026-12-23T05:00:22.9748234Z       41 |           }
2026-12-23T05:00:22.9748533Z       42 |         }
2026-12-23T05:00:22.9749619Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:00:22.9751006Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-b3SuFI/tests/api.spec.ts:40:93
2026-12-23T05:00:22.9751514Z 
2026-12-23T05:00:22.9752579Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T05:00:22.9753247Z 
2026-12-23T05:00:22.9753710Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:00:22.9754574Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:00:22.9754919Z     Usage:
2026-12-23T05:00:22.9755015Z 
2026-12-23T05:00:22.9755580Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:00:22.9755902Z 
2026-12-23T05:00:22.9756189Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:22.9756408Z 
2026-12-23T05:00:22.9756730Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:00:22.9757024Z 
2026-12-23T05:00:22.9757120Z     Error: API-CONTENT-TYPE
2026-12-23T05:00:22.9757263Z 
2026-12-23T05:00:22.9757381Z     expect(received).toMatch(expected)
2026-12-23T05:00:22.9757549Z 
2026-12-23T05:00:22.9757709Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T05:00:22.9758032Z     Received string:  "application/json-seq"
2026-12-23T05:00:22.9758202Z 
2026-12-23T05:00:22.9758349Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:00:22.9758751Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:00:22.9759273Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:00:22.9759672Z          |                                                 ^
2026-12-23T05:00:22.9760049Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:00:22.9760544Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:00:22.9760938Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:00:22.9761502Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-b3SuFI/tests/api.spec.ts:34:49
2026-12-23T05:00:22.9761838Z 
2026-12-23T05:00:22.9762203Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:00:22.9762514Z 
2026-12-23T05:00:22.9762832Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:00:22.9763366Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:00:22.9763687Z     Usage:
2026-12-23T05:00:22.9763788Z 
2026-12-23T05:00:22.9764305Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:00:22.9764633Z 
2026-12-23T05:00:22.9764907Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:22.9765130Z 
2026-12-23T05:00:22.9765472Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T05:00:22.9765753Z 
2026-12-23T05:00:22.9765876Z     Error: API-HEADER X-Stock-Version
2026-12-23T05:00:22.9766029Z 
2026-12-23T05:00:22.9766170Z     expect(received).toContain(expected) // indexOf
2026-12-23T05:00:22.9766349Z 
2026-12-23T05:00:22.9766445Z     Expected substring: "v2"
2026-12-23T05:00:22.9766662Z     Received string:    "v1"
2026-12-23T05:00:22.9766786Z 
2026-12-23T05:00:22.9767055Z       27 |         const headers = r.headers();
2026-12-23T05:00:22.9767386Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:00:22.9767802Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T05:00:22.9768189Z          |                                                                    ^
2026-12-23T05:00:22.9768443Z       30 |         }
2026-12-23T05:00:22.9768787Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T05:00:22.9769198Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:00:22.9769737Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-b3SuFI/tests/api.spec.ts:29:68
2026-12-23T05:00:22.9770181Z 
2026-12-23T05:00:22.9770706Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T05:00:22.9771202Z 
2026-12-23T05:00:22.9771720Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:00:22.9772532Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:00:22.9773030Z     Usage:
2026-12-23T05:00:22.9773166Z 
2026-12-23T05:00:22.9773713Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:00:22.9774356Z 
2026-12-23T05:00:22.9774804Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:22.9775180Z 
2026-12-23T05:00:22.9775680Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T05:00:22.9776129Z 
2026-12-23T05:00:22.9776245Z     Error: API-STATUS
2026-12-23T05:00:22.9776419Z 
2026-12-23T05:00:22.9776653Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:00:22.9776949Z 
2026-12-23T05:00:22.9777068Z     Expected: 204
2026-12-23T05:00:22.9777351Z     Received: 200
2026-12-23T05:00:22.9777512Z 
2026-12-23T05:00:22.9777775Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:00:22.9778149Z       24 |         }
2026-12-23T05:00:22.9778568Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:00:22.9779055Z          |                                          ^
2026-12-23T05:00:22.9779806Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:00:22.9780461Z       27 |         const headers = r.headers();
2026-12-23T05:00:22.9781160Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:00:22.9781952Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-b3SuFI/tests/api.spec.ts:25:42
2026-12-23T05:00:22.9782464Z 
2026-12-23T05:00:22.9783010Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T05:00:22.9783494Z 
2026-12-23T05:00:22.9784121Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:00:22.9784902Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:00:22.9785371Z     Usage:
2026-12-23T05:00:22.9785502Z 
2026-12-23T05:00:22.9786031Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:00:22.9786519Z 
2026-12-23T05:00:22.9786936Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:22.9787296Z 
2026-12-23T05:00:22.9787776Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T05:00:22.9788201Z 
2026-12-23T05:00:22.9788324Z     Error: API-JSON-PARSE
2026-12-23T05:00:22.9788514Z 
2026-12-23T05:00:22.9788839Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:00:22.9789749Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:00:22.9790531Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:00:22.9791119Z          |                                                           ^
2026-12-23T05:00:22.9791746Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:00:22.9792340Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:00:22.9792800Z       38 |             const value=field(body,check.path);
2026-12-23T05:00:22.9793477Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-b3SuFI/tests/api.spec.ts:35:59
2026-12-23T05:00:22.9794469Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-b3SuFI/tests/api.spec.ts:35:24
2026-12-23T05:00:22.9794938Z 
2026-12-23T05:00:22.9795463Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T05:00:22.9795961Z 
2026-12-23T05:00:22.9796439Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:00:22.9797229Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:00:22.9797698Z     Usage:
2026-12-23T05:00:22.9797838Z 
2026-12-23T05:00:22.9798391Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:00:22.9798896Z 
2026-12-23T05:00:22.9799318Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:22.9799852Z 
2026-12-23T05:00:22.9800319Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T05:00:22.9800800Z 
2026-12-23T05:00:22.9800926Z     Error: API-STATUS
2026-12-23T05:00:22.9801111Z 
2026-12-23T05:00:22.9801338Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:00:22.9801707Z 
2026-12-23T05:00:22.9801899Z     Expected: 404
2026-12-23T05:00:22.9802391Z     Received: 403
2026-12-23T05:00:22.9802604Z 
2026-12-23T05:00:22.9802993Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:00:22.9803490Z       24 |         }
2026-12-23T05:00:22.9815433Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:00:22.9815991Z          |                                          ^
2026-12-23T05:00:22.9816791Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:00:22.9817439Z       27 |         const headers = r.headers();
2026-12-23T05:00:22.9817922Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:00:22.9818666Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-b3SuFI/tests/api.spec.ts:25:42
2026-12-23T05:00:22.9819162Z 
2026-12-23T05:00:22.9819941Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T05:00:22.9820455Z 
2026-12-23T05:00:22.9820947Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:00:22.9821791Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:00:22.9822298Z     Usage:
2026-12-23T05:00:22.9822437Z 
2026-12-23T05:00:22.9823007Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:00:22.9823558Z 
2026-12-23T05:00:22.9824106Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:22.9824455Z 
2026-12-23T05:00:22.9824969Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T05:00:22.9825415Z 
2026-12-23T05:00:22.9825579Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T05:00:22.9825782Z 
2026-12-23T05:00:22.9825977Z     expect(received).toHaveLength(expected)
2026-12-23T05:00:22.9826231Z 
2026-12-23T05:00:22.9826344Z     Expected length: 1
2026-12-23T05:00:22.9826651Z     Received length: 2
2026-12-23T05:00:22.9827175Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T05:00:22.9827594Z 
2026-12-23T05:00:22.9827766Z       40 |         const body=await r.json();
2026-12-23T05:00:22.9828256Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T05:00:22.9828893Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T05:00:22.9829455Z          |                                                   ^
2026-12-23T05:00:22.9830301Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T05:00:22.9831033Z       44 |       });
2026-12-23T05:00:22.9831290Z       45 |     }
2026-12-23T05:00:22.9831902Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-b3SuFI/tests/sandbox.spec.ts:42:51
2026-12-23T05:00:22.9832413Z 
2026-12-23T05:00:22.9832919Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:00:22.9833945Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T05:00:22.9834840Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:22.9835192Z 
2026-12-23T05:00:22.9835657Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:00:22.9836776Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T05:00:22.9837685Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:22.9838030Z 
2026-12-23T05:00:22.9838770Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T05:00:22.9839331Z 
2026-12-23T05:00:22.9839851Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:00:22.9840773Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:00:22.9841336Z     Usage:
2026-12-23T05:00:22.9841488Z 
2026-12-23T05:00:22.9842120Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:00:22.9842690Z 
2026-12-23T05:00:22.9843163Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:22.9843543Z 
2026-12-23T05:00:22.9844220Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T05:00:22.9844689Z 
2026-12-23T05:00:22.9844858Z     Error: CRM-RECEIPT-MISSING
2026-12-23T05:00:22.9845071Z 
2026-12-23T05:00:22.9845322Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:00:22.9845630Z 
2026-12-23T05:00:22.9845771Z     - Expected  - 6
2026-12-23T05:00:22.9846061Z     + Received  + 1
2026-12-23T05:00:22.9846228Z 
2026-12-23T05:00:22.9846336Z     - Array [
2026-12-23T05:00:22.9846602Z     -   Object {
2026-12-23T05:00:22.9846935Z     -     "email": "qa@example.invalid",
2026-12-23T05:00:22.9847370Z     -     "message": "Synthetic QA fixture message",
2026-12-23T05:00:22.9847749Z     -   },
2026-12-23T05:00:22.9848002Z     - ]
2026-12-23T05:00:22.9848242Z     + Array []
2026-12-23T05:00:22.9848413Z 
2026-12-23T05:00:22.9848651Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T05:00:22.9849131Z       72 |       const body=await r.json();
2026-12-23T05:00:22.9849990Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T05:00:22.9850813Z          |                                                   ^
2026-12-23T05:00:22.9851202Z       74 |     });
2026-12-23T05:00:22.9851462Z       75 |   });
2026-12-23T05:00:22.9851713Z       76 | }
2026-12-23T05:00:22.9852346Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-b3SuFI/tests/sandbox.spec.ts:73:51
2026-12-23T05:00:22.9852860Z 
2026-12-23T05:00:22.9853373Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:00:22.9854355Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T05:00:22.9855219Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:22.9855752Z 
2026-12-23T05:00:22.9856215Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:00:22.9857037Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T05:00:22.9857879Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:22.9858227Z 
2026-12-23T05:00:22.9858762Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T05:00:22.9859283Z 
2026-12-23T05:00:22.9859790Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:00:22.9860624Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:00:22.9861134Z     Usage:
2026-12-23T05:00:22.9861270Z 
2026-12-23T05:00:22.9861848Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:00:22.9862397Z 
2026-12-23T05:00:22.9862812Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:22.9863167Z 
2026-12-23T05:00:22.9863273Z   8 failed
2026-12-23T05:00:22.9863983Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T05:00:22.9865052Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:00:22.9865992Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T05:00:22.9866988Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T05:00:22.9867939Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T05:00:22.9868886Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T05:00:22.9869999Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T05:00:22.9870988Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T05:00:22.9871578Z   8 passed (4.1s)
2026-12-23T05:00:23.4272201Z 
2026-12-23T05:00:23.4273012Z Running 16 tests using 2 workers
2026-12-23T05:00:23.4273399Z 
2026-12-23T05:00:23.8546974Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (39ms)
2026-12-23T05:00:23.8579623Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (50ms)
2026-12-23T05:00:23.8788064Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (18ms)
2026-12-23T05:00:23.9123131Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (23ms)
2026-12-23T05:00:23.9209246Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (39ms)
2026-12-23T05:00:23.9241718Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (9ms)
2026-12-23T05:00:23.9496650Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (18ms)
2026-12-23T05:00:23.9707958Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (18ms)
2026-12-23T05:00:24.4029186Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (354ms)
2026-12-23T05:00:24.4399678Z   ✓  10 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (40ms)
2026-12-23T05:00:24.7336797Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (324ms)
2026-12-23T05:00:24.9552423Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (424ms)
2026-12-23T05:00:25.1454443Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (402ms)
2026-12-23T05:00:25.3064392Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (347ms)
2026-12-23T05:00:25.5248286Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (375ms)
2026-12-23T05:00:25.5751020Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (265ms)
2026-12-23T05:00:25.6292804Z 
2026-12-23T05:00:25.6296767Z 
2026-12-23T05:00:25.6302988Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:00:25.6303570Z 
2026-12-23T05:00:25.6303733Z     Error: API-VALUE items
2026-12-23T05:00:25.6304112Z 
2026-12-23T05:00:25.6304377Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:00:25.6304701Z 
2026-12-23T05:00:25.6304819Z     - Expected  - 1
2026-12-23T05:00:25.6305107Z     + Received  + 1
2026-12-23T05:00:25.6305283Z 
2026-12-23T05:00:25.6305433Z       Array [
2026-12-23T05:00:25.6305747Z         Object {
2026-12-23T05:00:25.6306035Z           "page": 2,
2026-12-23T05:00:25.6306343Z     -     "sku": "T44",
2026-12-23T05:00:25.6306657Z     +     "sku": "T43",
2026-12-23T05:00:25.6306921Z         },
2026-12-23T05:00:25.6307170Z       ]
2026-12-23T05:00:25.6307318Z 
2026-12-23T05:00:25.6307544Z       38 |             const value=field(body,check.path);
2026-12-23T05:00:25.6308605Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:00:25.6309834Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:00:25.6310652Z          |                                                                                             ^
2026-12-23T05:00:25.6311177Z       41 |           }
2026-12-23T05:00:25.6311474Z       42 |         }
2026-12-23T05:00:25.6313333Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:00:25.6314421Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-b3SuFI/tests/api.spec.ts:40:93
2026-12-23T05:00:25.6314741Z 
2026-12-23T05:00:25.6315220Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:00:25.6315677Z 
2026-12-23T05:00:25.6316011Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:00:25.6316556Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:00:25.6316896Z     Usage:
2026-12-23T05:00:25.6316991Z 
2026-12-23T05:00:25.6317360Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:00:25.6317693Z 
2026-12-23T05:00:25.6317988Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:25.6318209Z 
2026-12-23T05:00:25.6318294Z   1 failed
2026-12-23T05:00:25.6318701Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:00:25.6319083Z   15 passed (2.2s)
2026-12-23T05:00:25.6423297Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T05:00:25.6577085Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T05:00:25.6577793Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T05:00:25.6613693Z shell: /usr/bin/bash -e {0}
2026-12-23T05:00:25.6614099Z ##[endgroup]
2026-12-23T05:00:25.7008081Z TAP version 13
2026-12-23T05:00:25.7338154Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T05:00:25.7340827Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T05:00:25.7341359Z   ---
2026-12-23T05:00:25.7341703Z   duration_ms: 0.826174
2026-12-23T05:00:25.7342002Z   type: 'test'
2026-12-23T05:00:25.7342269Z   ...
2026-12-23T05:00:25.7354978Z # Subtest: API-VALUE price
2026-12-23T05:00:25.7355394Z ok 2 - API-VALUE price
2026-12-23T05:00:25.7355710Z   ---
2026-12-23T05:00:25.7355986Z   duration_ms: 0.304108
2026-12-23T05:00:25.7356299Z   type: 'test'
2026-12-23T05:00:25.7356571Z   ...
2026-12-23T05:00:25.7356862Z # Subtest: ECONNREFUSED
2026-12-23T05:00:25.7357183Z ok 3 - ECONNREFUSED
2026-12-23T05:00:25.7357528Z   ---
2026-12-23T05:00:25.7357799Z   duration_ms: 0.079149
2026-12-23T05:00:25.7358101Z   type: 'test'
2026-12-23T05:00:25.7358377Z   ...
2026-12-23T05:00:25.7358710Z # Subtest: strict mode violation
2026-12-23T05:00:25.7359092Z ok 4 - strict mode violation
2026-12-23T05:00:25.7359419Z   ---
2026-12-23T05:00:25.7359683Z   duration_ms: 0.720545
2026-12-23T05:00:25.7359981Z   type: 'test'
2026-12-23T05:00:25.7360239Z   ...
2026-12-23T05:00:25.7360528Z # Subtest: arbitrary failure
2026-12-23T05:00:25.7360890Z ok 5 - arbitrary failure
2026-12-23T05:00:25.7361202Z   ---
2026-12-23T05:00:25.7361472Z   duration_ms: 0.228524
2026-12-23T05:00:25.7361763Z   type: 'test'
2026-12-23T05:00:25.7362014Z   ...
2026-12-23T05:00:25.7362399Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T05:00:25.7362916Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T05:00:25.7363295Z   ---
2026-12-23T05:00:25.7363551Z   duration_ms: 0.109655
2026-12-23T05:00:25.7364059Z   type: 'test'
2026-12-23T05:00:25.7364327Z   ...
2026-12-23T05:00:25.7364915Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:00:25.7374957Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:00:25.7375874Z   ---
2026-12-23T05:00:25.7376155Z   duration_ms: 0.769638
2026-12-23T05:00:25.7376389Z   type: 'test'
2026-12-23T05:00:25.7376589Z   ...
2026-12-23T05:00:25.7425512Z 1..7
2026-12-23T05:00:25.7425783Z # tests 7
2026-12-23T05:00:25.7426027Z # suites 0
2026-12-23T05:00:25.7426634Z # pass 7
2026-12-23T05:00:25.7426888Z # fail 0
2026-12-23T05:00:25.7427134Z # cancelled 0
2026-12-23T05:00:25.7427437Z # skipped 0
2026-12-23T05:00:25.7427762Z # todo 0
2026-12-23T05:00:25.7428325Z # duration_ms 50.775452
2026-12-23T05:00:25.7507641Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T05:00:25.7508350Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T05:00:25.7550527Z shell: /usr/bin/bash -e {0}
2026-12-23T05:00:25.7550869Z ##[endgroup]
2026-12-23T05:00:25.7932976Z TAP version 13
2026-12-23T05:00:26.2611642Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T05:00:26.2625017Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T05:00:26.2625462Z   ---
2026-12-23T05:00:26.2625772Z   duration_ms: 150.52296
2026-12-23T05:00:26.2626140Z   type: 'test'
2026-12-23T05:00:26.2626436Z   ...
2026-12-23T05:00:26.7025894Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T05:00:26.7027638Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T05:00:26.7028901Z   ---
2026-12-23T05:00:26.7029102Z   duration_ms: 441.75126
2026-12-23T05:00:26.7029331Z   type: 'test'
2026-12-23T05:00:26.7029508Z   ...
2026-12-23T05:00:26.8421890Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:00:26.8422863Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:00:26.8423708Z   ---
2026-12-23T05:00:26.8424054Z   duration_ms: 139.431861
2026-12-23T05:00:26.8424351Z   type: 'test'
2026-12-23T05:00:26.9658905Z   ...
2026-12-23T05:00:26.9659576Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:00:26.9660636Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:00:26.9661346Z   ---
2026-12-23T05:00:26.9661812Z   duration_ms: 124.104318
2026-12-23T05:00:26.9662064Z   type: 'test'
2026-12-23T05:00:26.9662259Z   ...
2026-12-23T05:00:27.0764788Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T05:00:27.0765496Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T05:00:27.0765925Z   ---
2026-12-23T05:00:27.0766248Z   duration_ms: 110.631414
2026-12-23T05:00:27.0766550Z   type: 'test'
2026-12-23T05:00:27.0766788Z   ...
2026-12-23T05:00:27.0966624Z 1..5
2026-12-23T05:00:27.0966921Z # tests 5
2026-12-23T05:00:27.0967183Z # suites 0
2026-12-23T05:00:27.0967436Z # pass 5
2026-12-23T05:00:27.0967679Z # fail 0
2026-12-23T05:00:27.0967926Z # cancelled 0
2026-12-23T05:00:27.0968207Z # skipped 0
2026-12-23T05:00:27.0968466Z # todo 0
2026-12-23T05:00:27.0968757Z # duration_ms 1312.113412
2026-12-23T05:00:27.1039269Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T05:00:27.1039701Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T05:00:27.1071983Z shell: /usr/bin/bash -e {0}
2026-12-23T05:00:27.1072214Z ##[endgroup]
2026-12-23T05:00:27.1461693Z TAP version 13
2026-12-23T05:00:27.4679729Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T05:00:27.4691975Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T05:00:27.4692468Z   ---
2026-12-23T05:00:27.4692757Z   duration_ms: 1.246757
2026-12-23T05:00:27.4693076Z   type: 'test'
2026-12-23T05:00:27.4693358Z   ...
2026-12-23T05:00:27.4693698Z # Subtest: rejects foreign run and site
2026-12-23T05:00:27.4713992Z ok 2 - rejects foreign run and site
2026-12-23T05:00:27.4714413Z   ---
2026-12-23T05:00:27.4714667Z   duration_ms: 0.281735
2026-12-23T05:00:27.4714953Z   type: 'test'
2026-12-23T05:00:27.4715180Z   ...
2026-12-23T05:00:27.4715648Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T05:00:27.4716289Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T05:00:27.4716692Z   ---
2026-12-23T05:00:27.4716940Z   duration_ms: 0.171388
2026-12-23T05:00:27.4717250Z   type: 'test'
2026-12-23T05:00:27.4717509Z   ...
2026-12-23T05:00:27.7385896Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T05:00:27.7386789Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T05:00:27.7387373Z   ---
2026-12-23T05:00:27.7387656Z   duration_ms: 278.354971
2026-12-23T05:00:27.7387961Z   type: 'test'
2026-12-23T05:00:27.7388212Z   ...
2026-12-23T05:00:27.7547416Z 1..4
2026-12-23T05:00:27.7548103Z # tests 4
2026-12-23T05:00:27.7548739Z # suites 0
2026-12-23T05:00:27.7549045Z # pass 4
2026-12-23T05:00:27.7549361Z # fail 0
2026-12-23T05:00:27.7549765Z # cancelled 0
2026-12-23T05:00:27.7550094Z # skipped 0
2026-12-23T05:00:27.7550492Z # todo 0
2026-12-23T05:00:27.7550902Z # duration_ms 617.406923
2026-12-23T05:00:27.7636906Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T05:00:27.7637636Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T05:00:27.7682973Z shell: /usr/bin/bash -e {0}
2026-12-23T05:00:27.7683322Z ##[endgroup]
2026-12-23T05:00:27.8077430Z TAP version 13
2026-12-23T05:00:28.6280241Z # Subtest: Chromium axe and keyboard clean
2026-12-23T05:00:28.6287758Z ok 1 - Chromium axe and keyboard clean
2026-12-23T05:00:28.6288857Z   ---
2026-12-23T05:00:28.6289171Z   duration_ms: 440.685014
2026-12-23T05:00:28.6289504Z   type: 'test'
2026-12-23T05:00:28.6289760Z   ...
2026-12-23T05:00:29.0211930Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T05:00:29.0213476Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T05:00:29.0215123Z   ---
2026-12-23T05:00:29.0215491Z   duration_ms: 393.290875
2026-12-23T05:00:29.0215860Z   type: 'test'
2026-12-23T05:00:29.0216244Z   ...
2026-12-23T05:00:29.0421299Z 1..2
2026-12-23T05:00:29.0421817Z # tests 2
2026-12-23T05:00:29.0422359Z # suites 0
2026-12-23T05:00:29.0423025Z # pass 2
2026-12-23T05:00:29.0423330Z # fail 0
2026-12-23T05:00:29.0424405Z # cancelled 0
2026-12-23T05:00:29.0425576Z # skipped 0
2026-12-23T05:00:29.0425842Z # todo 0
2026-12-23T05:00:29.0426135Z # duration_ms 1243.399012
2026-12-23T05:00:29.0552220Z Post job cleanup.
2026-12-23T05:00:29.1539874Z (node:8302) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:00:29.1540626Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:00:29.1705262Z Post job cleanup.
2026-12-23T05:00:29.2439957Z [command]/usr/bin/git version
2026-12-23T05:00:29.2477252Z git version 2.56.1
2026-12-23T05:00:29.2507034Z Temporarily overriding HOME='/home/runner/work/_temp/f83805d5-eb11-4fde-807d-f39f3556a7c0' before making global git config changes
2026-12-23T05:00:29.2508331Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:00:29.2510547Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:00:29.2548916Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:00:29.2583252Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:00:29.2869006Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:00:29.2906686Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:00:29.3169708Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:00:29.3202498Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:00:29.4491638Z Cleaning up orphan processes
2026-12-23T05:00:29.4812987Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
