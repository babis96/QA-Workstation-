2026-12-23T06:09:33.3043586Z Current runner version: '2.338.2'
2026-12-23T06:09:33.3064858Z ##[group]Runner Image Provisioner
2026-12-23T06:09:33.3065571Z Hosted Compute Agent
2026-12-23T06:09:33.3066147Z Version: 20261207.648
2026-12-23T06:09:33.3066665Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T06:09:33.3067309Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T06:09:33.3067870Z Worker ID: {b5078520-4c5f-43f0-a272-c084dae86e5d}
2026-12-23T06:09:33.3068603Z Region: westus2
2026-12-23T06:09:33.3069164Z Cloud: Azure
2026-12-23T06:09:33.3069605Z ##[endgroup]
2026-12-23T06:09:33.3070748Z ##[group]Operating System
2026-12-23T06:09:33.3071328Z Ubuntu
2026-12-23T06:09:33.3071759Z 26.04.1
2026-12-23T06:09:33.3072557Z LTS
2026-12-23T06:09:33.3072982Z ##[endgroup]
2026-12-23T06:09:33.3073448Z ##[group]Runner Image
2026-12-23T06:09:33.3073996Z Image: ubuntu-26.04
2026-12-23T06:09:33.3074462Z Version: 20261214.36.1
2026-12-23T06:09:33.3075509Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T06:09:33.3076746Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T06:09:33.3077585Z ##[endgroup]
2026-12-23T06:09:33.3078712Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T06:09:33.3080505Z Contents: read
2026-12-23T06:09:33.3081037Z Metadata: read
2026-12-23T06:09:33.3081550Z ##[endgroup]
2026-12-23T06:09:33.3083285Z Secret source: Actions
2026-12-23T06:09:33.3084098Z Cache mode: write
2026-12-23T06:09:33.3084706Z Prepare workflow directory
2026-12-23T06:09:33.3344056Z Prepare all required actions
2026-12-23T06:09:33.3399026Z Getting action download info
2026-12-23T06:09:33.7655132Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T06:09:33.9705601Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T06:09:34.0842226Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T06:09:34.2610965Z Complete job name: dashboard
2026-12-23T06:09:34.3388658Z ##[group]Run actions/checkout@v4
2026-12-23T06:09:34.3389435Z with:
2026-12-23T06:09:34.3389812Z   persist-credentials: false
2026-12-23T06:09:34.3390308Z   repository: babis96/QA-Workstation-
2026-12-23T06:09:34.3394597Z   token: ***
2026-12-23T06:09:34.3394971Z   ssh-strict: true
2026-12-23T06:09:34.3395372Z   ssh-user: git
2026-12-23T06:09:34.3395734Z   clean: true
2026-12-23T06:09:34.3396122Z   sparse-checkout-cone-mode: true
2026-12-23T06:09:34.3396885Z   fetch-depth: 1
2026-12-23T06:09:34.3397331Z   fetch-tags: false
2026-12-23T06:09:34.3397764Z   show-progress: true
2026-12-23T06:09:34.3398292Z   lfs: false
2026-12-23T06:09:34.3398770Z   submodules: false
2026-12-23T06:09:34.3399178Z   set-safe-directory: true
2026-12-23T06:09:34.3399645Z   allow-unsafe-pr-checkout: false
2026-12-23T06:09:34.3400306Z ##[endgroup]
2026-12-23T06:09:34.4217593Z Syncing repository: babis96/QA-Workstation-
2026-12-23T06:09:34.4220113Z ##[group]Getting Git version info
2026-12-23T06:09:34.4221314Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T06:09:34.4222952Z [command]/usr/bin/git version
2026-12-23T06:09:34.4223635Z git version 2.56.1
2026-12-23T06:09:34.4225717Z ##[endgroup]
2026-12-23T06:09:34.4231323Z Temporarily overriding HOME='/home/runner/work/_temp/fb3c8031-d75c-463a-b3b7-1d1561a5a88d' before making global git config changes
2026-12-23T06:09:34.4233863Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T06:09:34.4238049Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:09:34.4291450Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T06:09:34.4295782Z ##[group]Initializing the repository
2026-12-23T06:09:34.4300216Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:09:34.4379538Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T06:09:34.4380999Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T06:09:34.4381981Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T06:09:34.4382743Z hint: call:
2026-12-23T06:09:34.4383403Z hint:
2026-12-23T06:09:34.4383903Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T06:09:34.4384520Z hint:
2026-12-23T06:09:34.4385068Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T06:09:34.4386038Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T06:09:34.4386778Z hint:
2026-12-23T06:09:34.4387134Z hint: 	git branch -m <name>
2026-12-23T06:09:34.4387570Z hint:
2026-12-23T06:09:34.4388165Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T06:09:34.4396471Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T06:09:34.4410306Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T06:09:34.4472145Z ##[endgroup]
2026-12-23T06:09:34.4473198Z ##[group]Disabling automatic garbage collection
2026-12-23T06:09:34.4474556Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T06:09:34.4505022Z ##[endgroup]
2026-12-23T06:09:34.4505975Z ##[group]Setting up auth
2026-12-23T06:09:34.4510917Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:09:34.4542583Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:09:34.4940704Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:09:34.4974173Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:09:34.5213970Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:09:34.5243500Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:09:34.5475693Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T06:09:34.5509982Z ##[endgroup]
2026-12-23T06:09:34.5510902Z ##[group]Fetching the repository
2026-12-23T06:09:34.5517952Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +5ee4c65dcdadf63198421ac96f8f41e065ee898c:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T06:09:35.3278097Z From https://github.com/babis96/QA-Workstation-
2026-12-23T06:09:35.3279995Z  * [new ref]         5ee4c65dcdadf63198421ac96f8f41e065ee898c -> origin/design/qa-competitive-advantage
2026-12-23T06:09:35.3284124Z ##[endgroup]
2026-12-23T06:09:35.3285632Z ##[group]Determining the checkout info
2026-12-23T06:09:35.3287270Z ##[endgroup]
2026-12-23T06:09:35.3289737Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T06:09:35.3337586Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T06:09:35.3366036Z ##[group]Checking out the ref
2026-12-23T06:09:35.3370634Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T06:09:35.3723237Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T06:09:35.3733734Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T06:09:35.3739813Z ##[endgroup]
2026-12-23T06:09:35.3787291Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T06:09:35.3814148Z 5ee4c65dcdadf63198421ac96f8f41e065ee898c
2026-12-23T06:09:35.3904257Z ##[group]Removing auth
2026-12-23T06:09:35.3908318Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:09:35.3914533Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:09:35.4143092Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:09:35.4165919Z http.https://github.com/.extraheader
2026-12-23T06:09:35.4174847Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T06:09:35.4207190Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:09:35.4450932Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:09:35.4481166Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:09:35.4723095Z ##[endgroup]
2026-12-23T06:09:35.5033587Z ##[group]Run actions/setup-node@v4
2026-12-23T06:09:35.5034548Z with:
2026-12-23T06:09:35.5035249Z   node-version: 22
2026-12-23T06:09:35.5036007Z   always-auth: false
2026-12-23T06:09:35.5036793Z   check-latest: false
2026-12-23T06:09:35.5044142Z   token: ***
2026-12-23T06:09:35.5044897Z ##[endgroup]
2026-12-23T06:09:35.7637148Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T06:09:35.7641064Z (node:2285) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:09:35.7644297Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:09:35.7647110Z ##[group]Environment details
2026-12-23T06:09:36.3401946Z node: v22.24.0
2026-12-23T06:09:36.3402305Z npm: 10.9.9
2026-12-23T06:09:36.3402605Z yarn: 1.22.22
2026-12-23T06:09:36.3403614Z ##[endgroup]
2026-12-23T06:09:36.3520965Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T06:09:36.3521431Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T06:09:36.3566268Z shell: /usr/bin/bash -e {0}
2026-12-23T06:09:36.3566501Z ##[endgroup]
2026-12-23T06:09:36.6434847Z TAP version 13
2026-12-23T06:09:36.8460032Z # Subtest: missing approval never reports coverage
2026-12-23T06:09:36.8460846Z ok 1 - missing approval never reports coverage
2026-12-23T06:09:36.8461547Z   ---
2026-12-23T06:09:36.8462180Z   duration_ms: 35.413728
2026-12-23T06:09:36.8462719Z   type: 'test'
2026-12-23T06:09:36.8463181Z   ...
2026-12-23T06:09:36.8463852Z # Subtest: approved scope retains missing requirements
2026-12-23T06:09:36.8464640Z ok 2 - approved scope retains missing requirements
2026-12-23T06:09:36.8465246Z   ---
2026-12-23T06:09:36.8465706Z   duration_ms: 32.091665
2026-12-23T06:09:36.8466215Z   type: 'test'
2026-12-23T06:09:36.8466645Z   ...
2026-12-23T06:09:36.8467182Z # Subtest: wrong run fails closed
2026-12-23T06:09:36.8467726Z ok 3 - wrong run fails closed
2026-12-23T06:09:36.8468156Z   ---
2026-12-23T06:09:36.8468712Z   duration_ms: 33.37934
2026-12-23T06:09:36.8469137Z   type: 'test'
2026-12-23T06:09:36.8469608Z   ...
2026-12-23T06:09:36.8470238Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T06:09:36.8470983Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T06:09:36.8471571Z   ---
2026-12-23T06:09:36.8472098Z   duration_ms: 31.826789
2026-12-23T06:09:36.8472572Z   type: 'test'
2026-12-23T06:09:36.8473027Z   ...
2026-12-23T06:09:36.8473532Z # Subtest: out of scope fails closed
2026-12-23T06:09:36.8474213Z ok 5 - out of scope fails closed
2026-12-23T06:09:36.8474765Z   ---
2026-12-23T06:09:36.8475269Z   duration_ms: 34.224925
2026-12-23T06:09:36.8475790Z   type: 'test'
2026-12-23T06:09:36.8476449Z   ...
2026-12-23T06:09:36.8529510Z 1..5
2026-12-23T06:09:36.8529768Z # tests 5
2026-12-23T06:09:36.8530277Z # suites 0
2026-12-23T06:09:36.8530609Z # pass 5
2026-12-23T06:09:36.8530889Z # fail 0
2026-12-23T06:09:36.8531254Z # cancelled 0
2026-12-23T06:09:36.8531601Z # skipped 0
2026-12-23T06:09:36.8531937Z # todo 0
2026-12-23T06:09:36.8532331Z # duration_ms 465.035096
2026-12-23T06:09:36.9465950Z ##[group]Run npm ci --ignore-scripts
2026-12-23T06:09:36.9466241Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T06:09:36.9499588Z shell: /usr/bin/bash -e {0}
2026-12-23T06:09:36.9499802Z ##[endgroup]
2026-12-23T06:09:37.9688112Z 
2026-12-23T06:09:37.9689057Z added 5 packages, and audited 6 packages in 974ms
2026-12-23T06:09:37.9694594Z 
2026-12-23T06:09:37.9694866Z found 0 vulnerabilities
2026-12-23T06:09:38.0042237Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T06:09:38.0042631Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T06:09:38.0076490Z shell: /usr/bin/bash -e {0}
2026-12-23T06:09:38.0076709Z ##[endgroup]
2026-12-23T06:09:38.6393532Z Installing dependencies...
2026-12-23T06:09:38.7439121Z Switching to root user to install dependencies...
2026-12-23T06:09:38.8430860Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:09:38.8722459Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T06:09:38.8840392Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T06:09:38.8859635Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T06:09:38.8894046Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T06:09:38.8912292Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T06:09:38.9022225Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T06:09:38.9290199Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T06:09:38.9291023Z Get:16 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T06:09:38.9356443Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T06:09:38.9369730Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T06:09:38.9379695Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T06:09:38.9397109Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T06:09:38.9432793Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T06:09:38.9466328Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T06:09:38.9469262Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T06:09:38.9484276Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T06:09:38.9559270Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T06:09:38.9970478Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T06:09:39.0167281Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T06:09:39.0185255Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T06:09:39.0208752Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T06:09:39.0221836Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T06:09:42.8346877Z Fetched 6229 kB in 0s (14.6 MB/s)
2026-12-23T06:09:43.4352140Z Reading package lists...
2026-12-23T06:09:43.4580998Z Reading package lists...
2026-12-23T06:09:43.6029963Z Building dependency tree...
2026-12-23T06:09:43.6035959Z Reading state information...
2026-12-23T06:09:43.6326186Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T06:09:43.6326600Z libasound2t64 set to manually installed.
2026-12-23T06:09:43.6326974Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:09:43.6327338Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T06:09:43.6327694Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:09:43.6328004Z libatk1.0-0t64 set to manually installed.
2026-12-23T06:09:43.6328566Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:09:43.6329614Z libatspi2.0-0t64 set to manually installed.
2026-12-23T06:09:43.6330031Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T06:09:43.6330422Z libcairo2 set to manually installed.
2026-12-23T06:09:43.6330855Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T06:09:43.6331286Z libcups2t64 set to manually installed.
2026-12-23T06:09:43.6331715Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T06:09:43.6332107Z libdbus-1-3 set to manually installed.
2026-12-23T06:09:43.6332559Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T06:09:43.6332868Z libdrm2 set to manually installed.
2026-12-23T06:09:43.6333170Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T06:09:43.6333464Z libgbm1 set to manually installed.
2026-12-23T06:09:43.6333782Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T06:09:43.6334100Z libglib2.0-0t64 set to manually installed.
2026-12-23T06:09:43.6334439Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T06:09:43.6334742Z libnspr4 set to manually installed.
2026-12-23T06:09:43.6335046Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T06:09:43.6335338Z libnss3 set to manually installed.
2026-12-23T06:09:43.6335645Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T06:09:43.6335936Z libx11-6 set to manually installed.
2026-12-23T06:09:43.6336224Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T06:09:43.6336506Z libxcb1 set to manually installed.
2026-12-23T06:09:43.6336819Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T06:09:43.6337144Z libxcomposite1 set to manually installed.
2026-12-23T06:09:43.6337446Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T06:09:43.6337736Z libxdamage1 set to manually installed.
2026-12-23T06:09:43.6338039Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T06:09:43.6338325Z libxext6 set to manually installed.
2026-12-23T06:09:43.6338941Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T06:09:43.6339265Z libxfixes3 set to manually installed.
2026-12-23T06:09:43.6339572Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T06:09:43.6339874Z libxkbcommon0 set to manually installed.
2026-12-23T06:09:43.6340187Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T06:09:43.6340484Z libxrandr2 set to manually installed.
2026-12-23T06:09:43.6340783Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T06:09:43.6341168Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T06:09:43.6341560Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T06:09:43.6341877Z libfontconfig1 set to manually installed.
2026-12-23T06:09:43.6342218Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T06:09:43.6342552Z libfreetype6 set to manually installed.
2026-12-23T06:09:43.6342889Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T06:09:43.6343223Z fonts-liberation set to manually installed.
2026-12-23T06:09:43.6862485Z Solving dependencies...
2026-12-23T06:09:43.7620264Z The following additional packages will be installed:
2026-12-23T06:09:43.7625509Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T06:09:43.7630533Z Recommended packages:
2026-12-23T06:09:43.7630837Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T06:09:43.7825303Z The following NEW packages will be installed:
2026-12-23T06:09:43.7825959Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T06:09:43.7830860Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T06:09:43.7831191Z   xfonts-utils
2026-12-23T06:09:43.7834538Z The following packages will be upgraded:
2026-12-23T06:09:43.7837721Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T06:09:43.8010974Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T06:09:43.8011378Z Need to get 22.2 MB of archives.
2026-12-23T06:09:43.8011720Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T06:09:43.8012106Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:09:43.8313910Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T06:09:43.8922264Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T06:09:43.9914524Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T06:09:43.9947113Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T06:09:44.0778279Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T06:09:44.3567990Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T06:09:44.3605012Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T06:09:44.3646788Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T06:09:44.3795659Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T06:09:44.4140285Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T06:09:44.4210729Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T06:09:44.4446247Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T06:09:44.7994274Z Fetched 22.2 MB in 1s (33.1 MB/s)
2026-12-23T06:09:44.8198628Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T06:09:44.8656049Z (Reading database ... 
2026-12-23T06:09:44.8656373Z (Reading database ... 5%
2026-12-23T06:09:44.8656695Z (Reading database ... 10%
2026-12-23T06:09:44.8656963Z (Reading database ... 15%
2026-12-23T06:09:44.8657239Z (Reading database ... 20%
2026-12-23T06:09:44.8657450Z (Reading database ... 25%
2026-12-23T06:09:44.8657690Z (Reading database ... 30%
2026-12-23T06:09:44.8657919Z (Reading database ... 35%
2026-12-23T06:09:44.8658150Z (Reading database ... 40%
2026-12-23T06:09:44.8658503Z (Reading database ... 45%
2026-12-23T06:09:44.8659119Z (Reading database ... 50%
2026-12-23T06:09:45.0454083Z (Reading database ... 55%
2026-12-23T06:09:45.1448123Z (Reading database ... 60%
2026-12-23T06:09:45.2189834Z (Reading database ... 65%
2026-12-23T06:09:45.2418044Z (Reading database ... 70%
2026-12-23T06:09:45.2834263Z (Reading database ... 75%
2026-12-23T06:09:45.3858797Z (Reading database ... 80%
2026-12-23T06:09:45.5948754Z (Reading database ... 85%
2026-12-23T06:09:45.8106295Z (Reading database ... 90%
2026-12-23T06:09:45.9695714Z (Reading database ... 95%
2026-12-23T06:09:45.9696457Z (Reading database ... 100%
2026-12-23T06:09:45.9696968Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T06:09:45.9740610Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T06:09:45.9877843Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T06:09:46.1021871Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T06:09:46.1153773Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T06:09:46.1199805Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T06:09:46.2105871Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T06:09:46.2229458Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T06:09:46.2235272Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T06:09:46.2586701Z Selecting previously unselected package fonts-unifont.
2026-12-23T06:09:46.2712130Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T06:09:46.2718747Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T06:09:46.4673612Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T06:09:46.4797686Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T06:09:46.4922543Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T06:09:46.6714073Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:09:46.6747323Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:09:46.7114910Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:09:46.7135787Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:09:46.7483040Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:09:46.8004865Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:09:46.8471209Z Selecting previously unselected package xfonts-encodings.
2026-12-23T06:09:46.8595019Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T06:09:46.8735541Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T06:09:46.9068141Z Selecting previously unselected package xfonts-utils.
2026-12-23T06:09:46.9192109Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T06:09:46.9199674Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T06:09:46.9733212Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T06:09:46.9880806Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T06:09:46.9881479Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T06:09:47.0150413Z Selecting previously unselected package xfonts-scalable.
2026-12-23T06:09:47.0272680Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T06:09:47.0279465Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T06:09:47.1249714Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:09:47.1334012Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T06:09:47.2047065Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T06:09:47.2062156Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T06:09:47.2143430Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T06:09:47.2160213Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T06:09:47.2232955Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T06:09:47.2246730Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:09:47.2263647Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:09:47.2280371Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T06:09:47.2296575Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T06:09:47.2344883Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T06:09:47.2729172Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T06:09:47.3235025Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T06:09:47.5502193Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T06:09:47.5521080Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T06:09:47.5530910Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T06:09:48.4933194Z 
2026-12-23T06:09:48.4933945Z Running kernel seems to be up-to-date.
2026-12-23T06:09:48.4934182Z 
2026-12-23T06:09:48.4934598Z Restarting services...
2026-12-23T06:09:48.5017462Z 
2026-12-23T06:09:48.5018028Z Service restarts being deferred:
2026-12-23T06:09:48.5019292Z  systemctl restart hosted-compute-agent.service
2026-12-23T06:09:48.5019586Z 
2026-12-23T06:09:48.5020237Z No containers need to be restarted.
2026-12-23T06:09:48.5020472Z 
2026-12-23T06:09:48.5020805Z No user sessions are running outdated binaries.
2026-12-23T06:09:48.5021094Z 
2026-12-23T06:09:48.5021465Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T06:09:49.4351958Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T06:09:49.7729598Z |                                                                                |   0% of 207.9 MiB
2026-12-23T06:09:49.8931153Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T06:09:49.9976032Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T06:09:50.1074053Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T06:09:50.2114050Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T06:09:50.3139314Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T06:09:50.4190648Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T06:09:50.5219548Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T06:09:50.6261015Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T06:09:50.8120481Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T06:09:50.9457213Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T06:09:52.9749080Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T06:09:52.9752766Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T06:09:53.3677537Z |                                                                                |   0% of 2.2 MiB
2026-12-23T06:09:53.4188563Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T06:09:53.4420271Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T06:09:53.4559240Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T06:09:53.4654048Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T06:09:53.4722039Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T06:09:53.4791632Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T06:09:53.4844202Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T06:09:53.4895932Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T06:09:53.4935907Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T06:09:53.4969808Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T06:09:53.5405137Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T06:09:53.5407443Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T06:09:53.8583814Z |                                                                                |   0% of 131.6 MiB
2026-12-23T06:09:53.9690082Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T06:09:54.0640888Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T06:09:54.1560525Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T06:09:54.2614039Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T06:09:54.3580913Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T06:09:54.4379943Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T06:09:54.5069426Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T06:09:54.5967514Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T06:09:54.6854496Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T06:09:54.7765218Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T06:09:56.2832803Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T06:09:56.3120971Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T06:09:56.3121477Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T06:09:56.3156625Z shell: /usr/bin/bash -e {0}
2026-12-23T06:09:56.3156841Z ##[endgroup]
2026-12-23T06:09:56.4322524Z Reading package lists...
2026-12-23T06:09:56.6034116Z Building dependency tree...
2026-12-23T06:09:56.6040436Z Reading state information...
2026-12-23T06:09:56.6996550Z Solving dependencies...
2026-12-23T06:09:56.7819791Z The following additional packages will be installed:
2026-12-23T06:09:56.7825672Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T06:09:56.7831170Z Suggested packages:
2026-12-23T06:09:56.7831713Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T06:09:56.7832303Z   fonts-arphic-uming fonts-nanum
2026-12-23T06:09:56.7990566Z The following NEW packages will be installed:
2026-12-23T06:09:56.7994101Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T06:09:56.8169423Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T06:09:56.8169848Z Need to get 3607 kB of archives.
2026-12-23T06:09:56.8170191Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T06:09:56.8170584Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:09:56.8409757Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T06:09:57.0397152Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T06:09:57.0510465Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T06:09:57.1435830Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T06:09:57.4259785Z Fetched 3607 kB in 0s (10.1 MB/s)
2026-12-23T06:09:58.0325138Z Selecting previously unselected package poppler-data.
2026-12-23T06:09:58.0379346Z (Reading database ... 
2026-12-23T06:09:58.0379594Z (Reading database ... 5%
2026-12-23T06:09:58.0379814Z (Reading database ... 10%
2026-12-23T06:09:58.0380029Z (Reading database ... 15%
2026-12-23T06:09:58.0380769Z (Reading database ... 20%
2026-12-23T06:09:58.0381233Z (Reading database ... 25%
2026-12-23T06:09:58.0381656Z (Reading database ... 30%
2026-12-23T06:09:58.0382067Z (Reading database ... 35%
2026-12-23T06:09:58.0382495Z (Reading database ... 40%
2026-12-23T06:09:58.0382915Z (Reading database ... 45%
2026-12-23T06:09:58.0383311Z (Reading database ... 50%
2026-12-23T06:09:58.0407525Z (Reading database ... 55%
2026-12-23T06:09:58.0509146Z (Reading database ... 60%
2026-12-23T06:09:58.0528898Z (Reading database ... 65%
2026-12-23T06:09:58.0545894Z (Reading database ... 70%
2026-12-23T06:09:58.0564588Z (Reading database ... 75%
2026-12-23T06:09:58.0613914Z (Reading database ... 80%
2026-12-23T06:09:58.0740240Z (Reading database ... 85%
2026-12-23T06:09:58.0912117Z (Reading database ... 90%
2026-12-23T06:09:58.0994387Z (Reading database ... 95%
2026-12-23T06:09:58.0994744Z (Reading database ... 100%
2026-12-23T06:09:58.0995264Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T06:09:58.1043508Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T06:09:58.1815486Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T06:09:58.6256293Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T06:09:58.6380504Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T06:09:58.6394869Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T06:09:58.6864202Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T06:09:58.6984669Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T06:09:58.6992635Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T06:09:58.7501935Z Selecting previously unselected package poppler-utils.
2026-12-23T06:09:58.7623502Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T06:09:58.7629350Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T06:09:58.9015409Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T06:09:58.9035802Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T06:09:58.9100515Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T06:09:58.9177677Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T06:09:58.9198174Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T06:09:58.9305540Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T06:09:58.9319732Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T06:09:58.9329608Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T06:09:59.4248105Z 
2026-12-23T06:09:59.4248890Z Running kernel seems to be up-to-date.
2026-12-23T06:09:59.4249196Z 
2026-12-23T06:09:59.4249338Z Restarting services...
2026-12-23T06:09:59.4320767Z 
2026-12-23T06:09:59.4321260Z Service restarts being deferred:
2026-12-23T06:09:59.4321665Z  systemctl restart hosted-compute-agent.service
2026-12-23T06:09:59.4321847Z 
2026-12-23T06:09:59.4322428Z No containers need to be restarted.
2026-12-23T06:09:59.4322674Z 
2026-12-23T06:09:59.4322838Z No user sessions are running outdated binaries.
2026-12-23T06:09:59.4323011Z 
2026-12-23T06:09:59.4323226Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T06:10:00.2302608Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T06:10:00.2303091Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T06:10:00.2336116Z shell: /usr/bin/bash -e {0}
2026-12-23T06:10:00.2336327Z env:
2026-12-23T06:10:00.2336549Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T06:10:00.2336819Z ##[endgroup]
2026-12-23T06:10:00.2727929Z TAP version 13
2026-12-23T06:10:01.0225573Z # Subtest: Chromium renders approved coverage
2026-12-23T06:10:01.0231655Z ok 1 - Chromium renders approved coverage
2026-12-23T06:10:01.0232802Z   ---
2026-12-23T06:10:01.0233042Z   duration_ms: 382.904153
2026-12-23T06:10:01.0233333Z   type: 'test'
2026-12-23T06:10:01.0233583Z   ...
2026-12-23T06:10:01.2843700Z # Subtest: Chromium renders unavailable coverage
2026-12-23T06:10:01.2844428Z ok 2 - Chromium renders unavailable coverage
2026-12-23T06:10:01.2844821Z   ---
2026-12-23T06:10:01.2845192Z   duration_ms: 200.623647
2026-12-23T06:10:01.2845499Z   type: 'test'
2026-12-23T06:10:01.2845754Z   ...
2026-12-23T06:10:01.2847606Z # Subtest: financial report rejects foreign site
2026-12-23T06:10:01.2849225Z ok 3 - financial report rejects foreign site
2026-12-23T06:10:01.2849719Z   ---
2026-12-23T06:10:01.2850069Z   duration_ms: 33.445052
2026-12-23T06:10:01.2850432Z   type: 'test'
2026-12-23T06:10:01.2850734Z   ...
2026-12-23T06:10:03.2882454Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T06:10:03.2883134Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T06:10:03.2883549Z   ---
2026-12-23T06:10:03.2883802Z   duration_ms: 855.671759
2026-12-23T06:10:03.2884073Z   type: 'test'
2026-12-23T06:10:03.2884308Z   ...
2026-12-23T06:10:03.2886386Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T06:10:03.2887191Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T06:10:03.2887670Z   ---
2026-12-23T06:10:03.2887983Z   duration_ms: 1177.046648
2026-12-23T06:10:03.2888286Z   type: 'test'
2026-12-23T06:10:03.2889111Z   ...
2026-12-23T06:10:04.3209283Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T06:10:04.3210374Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T06:10:04.3211041Z   ---
2026-12-23T06:10:04.3211379Z   duration_ms: 995.386189
2026-12-23T06:10:04.3211789Z   type: 'test'
2026-12-23T06:10:04.3212134Z   ...
2026-12-23T06:10:04.3212613Z # Subtest: evidence report rejects foreign scope
2026-12-23T06:10:04.3213157Z ok 7 - evidence report rejects foreign scope
2026-12-23T06:10:04.3213590Z   ---
2026-12-23T06:10:04.3213886Z   duration_ms: 33.029388
2026-12-23T06:10:04.3214325Z   type: 'test'
2026-12-23T06:10:04.3214758Z   ...
2026-12-23T06:10:06.4944466Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T06:10:06.4952245Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T06:10:06.4952887Z   ---
2026-12-23T06:10:06.4953283Z   duration_ms: 699.578356
2026-12-23T06:10:06.4953735Z   type: 'test'
2026-12-23T06:10:06.4954110Z   ...
2026-12-23T06:10:06.4954751Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T06:10:06.4955650Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T06:10:06.4956256Z   ---
2026-12-23T06:10:06.4956619Z   duration_ms: 803.570898
2026-12-23T06:10:06.4957036Z   type: 'test'
2026-12-23T06:10:06.4957395Z   ...
2026-12-23T06:10:06.4958006Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T06:10:06.4959019Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T06:10:06.4959594Z   ---
2026-12-23T06:10:06.4959956Z   duration_ms: 667.317936
2026-12-23T06:10:06.4960365Z   type: 'test'
2026-12-23T06:10:06.4960742Z   ...
2026-12-23T06:10:08.5947945Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T06:10:08.5949373Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T06:10:08.5950003Z   ---
2026-12-23T06:10:08.5950379Z   duration_ms: 2102.318431
2026-12-23T06:10:08.5950776Z   type: 'test'
2026-12-23T06:10:08.5951138Z   ...
2026-12-23T06:10:10.6301870Z # Subtest: live reserved Chromium accessibility runner reaches private PDF
2026-12-23T06:10:10.6302833Z ok 12 - live reserved Chromium accessibility runner reaches private PDF
2026-12-23T06:10:10.6303355Z   ---
2026-12-23T06:10:10.6303706Z   duration_ms: 2036.268478
2026-12-23T06:10:10.6304040Z   type: 'test'
2026-12-23T06:10:10.6304340Z   ...
2026-12-23T06:10:16.1339886Z # (node:2983) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:10:16.1341117Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:10:16.1342017Z # Subtest: live guarded Chromium performance runner to client PDF
2026-12-23T06:10:16.1343018Z ok 13 - live guarded Chromium performance runner to client PDF
2026-12-23T06:10:16.1343775Z   ---
2026-12-23T06:10:16.1344063Z   duration_ms: 5502.989203
2026-12-23T06:10:16.1344402Z   type: 'test'
2026-12-23T06:10:16.1344656Z   ...
2026-12-23T06:10:19.9381059Z # Subtest: live reserved desktop/mobile visual discrepancies to client PDF
2026-12-23T06:10:19.9382000Z ok 14 - live reserved desktop/mobile visual discrepancies to client PDF
2026-12-23T06:10:19.9382722Z   ---
2026-12-23T06:10:19.9383171Z   duration_ms: 3841.817532
2026-12-23T06:10:19.9383640Z   type: 'test'
2026-12-23T06:10:19.9384051Z   ...
2026-12-23T06:10:19.9515034Z 1..14
2026-12-23T06:10:19.9515301Z # tests 14
2026-12-23T06:10:19.9515536Z # suites 0
2026-12-23T06:10:19.9515775Z # pass 14
2026-12-23T06:10:19.9516381Z # fail 0
2026-12-23T06:10:19.9519074Z # cancelled 0
2026-12-23T06:10:19.9529097Z # skipped 0
2026-12-23T06:10:19.9529353Z # todo 0
2026-12-23T06:10:19.9529660Z # duration_ms 19687.603323
2026-12-23T06:10:19.9617978Z ##[group]Run actions/upload-artifact@v4
2026-12-23T06:10:19.9618209Z with:
2026-12-23T06:10:19.9618582Z   name: synthetic-financial-visual-proof
2026-12-23T06:10:19.9619128Z   path: /tmp/competitive-financial*
2026-12-23T06:10:19.9619343Z   retention-days: 1
2026-12-23T06:10:19.9619524Z   if-no-files-found: error
2026-12-23T06:10:19.9619716Z   compression-level: 6
2026-12-23T06:10:19.9619896Z   overwrite: false
2026-12-23T06:10:19.9620071Z   include-hidden-files: false
2026-12-23T06:10:19.9620274Z ##[endgroup]
2026-12-23T06:10:20.0976253Z (node:4973) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:10:20.0977278Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:10:20.1044904Z With the provided path, there will be 5 files uploaded
2026-12-23T06:10:20.1045910Z Artifact name is valid!
2026-12-23T06:10:20.1046380Z Root directory input is valid!
2026-12-23T06:10:20.4501191Z Beginning upload of artifact content to blob storage
2026-12-23T06:10:20.4810315Z (node:4973) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T06:10:21.0583738Z Uploaded bytes 412884
2026-12-23T06:10:21.1309368Z Finished uploading artifact content to blob storage!
2026-12-23T06:10:21.1310257Z SHA256 digest of uploaded artifact zip is b6319de40fdfde968757ecb0e669dc85c59a5f83363eab5cdfd5b84d185f8ea0
2026-12-23T06:10:21.1311266Z Finalizing artifact upload
2026-12-23T06:10:21.5158539Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17633096710
2026-12-23T06:10:21.5159578Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 412884 bytes. Artifact ID is 17633096710
2026-12-23T06:10:21.5164473Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51262952041/artifacts/17633096710
2026-12-23T06:10:21.5301283Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T06:10:21.5301994Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T06:10:21.5347232Z shell: /usr/bin/bash -e {0}
2026-12-23T06:10:21.5347564Z ##[endgroup]
2026-12-23T06:10:21.5741207Z TAP version 13
2026-12-23T06:10:21.8867860Z # (node:4992) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:10:21.8869639Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:10:23.7038025Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T06:10:23.7042715Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T06:10:23.7043296Z   ---
2026-12-23T06:10:23.7043558Z   duration_ms: 1815.131612
2026-12-23T06:10:23.7043846Z   type: 'test'
2026-12-23T06:10:23.7044086Z   ...
2026-12-23T06:10:25.6768234Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T06:10:25.6769446Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T06:10:25.6770127Z   ---
2026-12-23T06:10:25.6770386Z   duration_ms: 1970.509255
2026-12-23T06:10:25.6770693Z   type: 'test'
2026-12-23T06:10:25.6770940Z   ...
2026-12-23T06:10:25.8038214Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T06:10:25.8039024Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T06:10:25.8039384Z   ---
2026-12-23T06:10:25.8039643Z   duration_ms: 132.976407
2026-12-23T06:10:25.8039946Z   type: 'test'
2026-12-23T06:10:25.8040186Z   ...
2026-12-23T06:10:25.9899673Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T06:10:25.9919068Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T06:10:25.9919480Z   ---
2026-12-23T06:10:25.9919735Z   duration_ms: 186.158752
2026-12-23T06:10:25.9920044Z   type: 'test'
2026-12-23T06:10:25.9920226Z   ...
2026-12-23T06:10:26.1169956Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T06:10:26.1170859Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T06:10:26.1171410Z   ---
2026-12-23T06:10:26.1171945Z   duration_ms: 126.956189
2026-12-23T06:10:26.1172665Z   type: 'test'
2026-12-23T06:10:26.1172930Z   ...
2026-12-23T06:10:26.3408686Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T06:10:26.3409342Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T06:10:26.3409736Z   ---
2026-12-23T06:10:26.3410007Z   duration_ms: 223.243622
2026-12-23T06:10:26.3410315Z   type: 'test'
2026-12-23T06:10:26.3410546Z   ...
2026-12-23T06:10:26.4509200Z # Subtest: Chromium adapter generic unknown
2026-12-23T06:10:26.4512784Z ok 7 - Chromium adapter generic unknown
2026-12-23T06:10:26.4513409Z   ---
2026-12-23T06:10:26.4529278Z   duration_ms: 110.334694
2026-12-23T06:10:26.4529868Z   type: 'test'
2026-12-23T06:10:26.4530252Z   ...
2026-12-23T06:10:26.5656810Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T06:10:26.5657622Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T06:10:26.5658145Z   ---
2026-12-23T06:10:26.5658602Z   duration_ms: 114.474843
2026-12-23T06:10:26.5658901Z   type: 'test'
2026-12-23T06:10:26.5659172Z   ...
2026-12-23T06:10:26.7146323Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T06:10:26.7147079Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T06:10:26.7147466Z   ---
2026-12-23T06:10:26.7147671Z   duration_ms: 149.06237
2026-12-23T06:10:26.7147879Z   type: 'test'
2026-12-23T06:10:26.7148045Z   ...
2026-12-23T06:10:26.8488984Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T06:10:26.8489676Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T06:10:26.8489975Z   ---
2026-12-23T06:10:26.8490158Z   duration_ms: 134.26248
2026-12-23T06:10:26.8490357Z   type: 'test'
2026-12-23T06:10:26.8490534Z   ...
2026-12-23T06:10:26.9894210Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T06:10:26.9895158Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T06:10:26.9895474Z   ---
2026-12-23T06:10:26.9895669Z   duration_ms: 140.572973
2026-12-23T06:10:26.9895891Z   type: 'test'
2026-12-23T06:10:26.9896063Z   ...
2026-12-23T06:10:27.1414511Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T06:10:27.1415256Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T06:10:27.1415563Z   ---
2026-12-23T06:10:27.1415770Z   duration_ms: 151.914543
2026-12-23T06:10:27.1415978Z   type: 'test'
2026-12-23T06:10:27.1416150Z   ...
2026-12-23T06:10:27.2903681Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T06:10:27.2904864Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T06:10:27.2905439Z   ---
2026-12-23T06:10:27.2905791Z   duration_ms: 144.296155
2026-12-23T06:10:27.2906165Z   type: 'test'
2026-12-23T06:10:27.2906489Z   ...
2026-12-23T06:10:27.2907929Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T06:10:27.2908902Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T06:10:27.2909514Z   ---
2026-12-23T06:10:27.2909829Z   duration_ms: 0.572346
2026-12-23T06:10:27.2910175Z   type: 'test'
2026-12-23T06:10:27.2910485Z   ...
2026-12-23T06:10:27.2911724Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T06:10:27.2912593Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T06:10:27.2913085Z   ---
2026-12-23T06:10:27.2913422Z   duration_ms: 0.138966
2026-12-23T06:10:27.2913827Z   type: 'test'
2026-12-23T06:10:27.2914140Z   ...
2026-12-23T06:10:27.2914684Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T06:10:27.2921606Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T06:10:27.2922612Z   ---
2026-12-23T06:10:27.2923082Z   duration_ms: 0.138314
2026-12-23T06:10:27.2923481Z   type: 'test'
2026-12-23T06:10:27.2923849Z   ...
2026-12-23T06:10:27.2924491Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T06:10:27.2925659Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T06:10:27.2926228Z   ---
2026-12-23T06:10:27.2926592Z   duration_ms: 0.460951
2026-12-23T06:10:27.2926976Z   type: 'test'
2026-12-23T06:10:27.2927320Z   ...
2026-12-23T06:10:27.2927939Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T06:10:27.2928902Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T06:10:27.2929476Z   ---
2026-12-23T06:10:27.2929836Z   duration_ms: 0.102261
2026-12-23T06:10:27.2930242Z   type: 'test'
2026-12-23T06:10:27.2930624Z   ...
2026-12-23T06:10:27.2931166Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T06:10:27.2931876Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T06:10:27.2932418Z   ---
2026-12-23T06:10:27.2932795Z   duration_ms: 0.113167
2026-12-23T06:10:27.2933197Z   type: 'test'
2026-12-23T06:10:27.2933552Z   ...
2026-12-23T06:10:29.9059258Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T06:10:29.9059955Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T06:10:29.9060320Z   ---
2026-12-23T06:10:29.9060502Z   duration_ms: 2614.92284
2026-12-23T06:10:29.9060715Z   type: 'test'
2026-12-23T06:10:29.9060884Z   ...
2026-12-23T06:10:35.3226249Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T06:10:35.3227211Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T06:10:35.3227708Z   ---
2026-12-23T06:10:35.3227904Z   duration_ms: 5416.392128
2026-12-23T06:10:35.3228113Z   type: 'test'
2026-12-23T06:10:35.3228274Z   ...
2026-12-23T06:10:35.3228752Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T06:10:35.3229434Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T06:10:35.3229728Z   ---
2026-12-23T06:10:35.3229899Z   duration_ms: 0.546178
2026-12-23T06:10:35.3230112Z   type: 'test'
2026-12-23T06:10:35.3230286Z   ...
2026-12-23T06:10:37.9396871Z # Subtest: functional guarded platform fixture generic
2026-12-23T06:10:37.9397757Z ok 23 - functional guarded platform fixture generic
2026-12-23T06:10:37.9398691Z   ---
2026-12-23T06:10:37.9399178Z   duration_ms: 2617.659675
2026-12-23T06:10:37.9399623Z   type: 'test'
2026-12-23T06:10:37.9400002Z   ...
2026-12-23T06:10:40.2879334Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T06:10:40.2880479Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T06:10:40.2881216Z   ---
2026-12-23T06:10:40.2881474Z   duration_ms: 2348.123822
2026-12-23T06:10:40.2881814Z   type: 'test'
2026-12-23T06:10:40.2882059Z   ...
2026-12-23T06:10:42.6195813Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T06:10:42.6197287Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T06:10:42.6197841Z   ---
2026-12-23T06:10:42.6198211Z   duration_ms: 2330.112431
2026-12-23T06:10:42.6199098Z   type: 'test'
2026-12-23T06:10:42.6199477Z   ...
2026-12-23T06:10:45.0553796Z # Subtest: functional guarded platform fixture Magento
2026-12-23T06:10:45.0554609Z ok 26 - functional guarded platform fixture Magento
2026-12-23T06:10:45.0555211Z   ---
2026-12-23T06:10:45.0555625Z   duration_ms: 2437.057081
2026-12-23T06:10:45.0556083Z   type: 'test'
2026-12-23T06:10:45.0556465Z   ...
2026-12-23T06:10:47.6336079Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T06:10:47.6337219Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T06:10:47.6337492Z   ---
2026-12-23T06:10:47.6337691Z   duration_ms: 2350.105571
2026-12-23T06:10:47.6337904Z   type: 'test'
2026-12-23T06:10:47.6338073Z   ...
2026-12-23T06:10:47.6342428Z # Subtest: financial threshold boundaries after discount
2026-12-23T06:10:47.6343521Z ok 28 - financial threshold boundaries after discount
2026-12-23T06:10:47.6343954Z   ---
2026-12-23T06:10:47.6344306Z   duration_ms: 0.50113
2026-12-23T06:10:47.6345117Z   type: 'test'
2026-12-23T06:10:47.6345400Z   ...
2026-12-23T06:10:47.6353029Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T06:10:47.6359308Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T06:10:47.6359938Z   ---
2026-12-23T06:10:47.6360495Z   duration_ms: 0.226885
2026-12-23T06:10:47.6360990Z   type: 'test'
2026-12-23T06:10:47.6361414Z   ...
2026-12-23T06:10:47.6362053Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T06:10:47.6362903Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T06:10:47.6363498Z   ---
2026-12-23T06:10:47.6363911Z   duration_ms: 0.257851
2026-12-23T06:10:47.6364355Z   type: 'test'
2026-12-23T06:10:47.6364762Z   ...
2026-12-23T06:10:47.6365372Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T06:10:47.6366154Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T06:10:47.6366722Z   ---
2026-12-23T06:10:47.6367133Z   duration_ms: 0.173947
2026-12-23T06:10:47.6367571Z   type: 'test'
2026-12-23T06:10:47.6367977Z   ...
2026-12-23T06:10:48.1941936Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T06:10:48.1943011Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T06:10:48.1944430Z   ---
2026-12-23T06:10:48.1944916Z   duration_ms: 786.942613
2026-12-23T06:10:48.1945258Z   type: 'test'
2026-12-23T06:10:48.1945519Z   ...
2026-12-23T06:10:49.3480781Z # Subtest: guarded selector recovery approved
2026-12-23T06:10:49.3482562Z ok 33 - guarded selector recovery approved
2026-12-23T06:10:49.3482938Z   ---
2026-12-23T06:10:49.3483264Z   duration_ms: 1154.162602
2026-12-23T06:10:49.3483627Z   type: 'test'
2026-12-23T06:10:49.3483885Z   ...
2026-12-23T06:10:50.5180695Z # Subtest: guarded selector recovery missing
2026-12-23T06:10:50.5181432Z ok 34 - guarded selector recovery missing
2026-12-23T06:10:50.5181884Z   ---
2026-12-23T06:10:50.5182168Z   duration_ms: 1169.873749
2026-12-23T06:10:50.5182469Z   type: 'test'
2026-12-23T06:10:50.5182705Z   ...
2026-12-23T06:10:51.6490621Z # Subtest: guarded selector recovery wrong-path
2026-12-23T06:10:51.6491567Z ok 35 - guarded selector recovery wrong-path
2026-12-23T06:10:51.6492154Z   ---
2026-12-23T06:10:51.6492416Z   duration_ms: 1130.291568
2026-12-23T06:10:51.6492723Z   type: 'test'
2026-12-23T06:10:51.6492961Z   ...
2026-12-23T06:10:52.7940430Z # Subtest: guarded selector recovery ambiguous
2026-12-23T06:10:52.7943006Z ok 36 - guarded selector recovery ambiguous
2026-12-23T06:10:52.7943733Z   ---
2026-12-23T06:10:52.7944021Z   duration_ms: 1145.69476
2026-12-23T06:10:52.7944361Z   type: 'test'
2026-12-23T06:10:52.7944617Z   ...
2026-12-23T06:10:53.9379281Z # Subtest: guarded selector recovery wrong-target
2026-12-23T06:10:53.9380158Z ok 37 - guarded selector recovery wrong-target
2026-12-23T06:10:53.9380604Z   ---
2026-12-23T06:10:53.9380885Z   duration_ms: 1143.653131
2026-12-23T06:10:53.9381201Z   type: 'test'
2026-12-23T06:10:53.9381447Z   ...
2026-12-23T06:10:55.4501905Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T06:10:55.4502591Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T06:10:55.4503017Z   ---
2026-12-23T06:10:55.4503266Z   duration_ms: 1417.640273
2026-12-23T06:10:55.4503576Z   type: 'test'
2026-12-23T06:10:55.4503822Z   ...
2026-12-23T06:10:55.8735258Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T06:10:55.8736161Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T06:10:55.8736667Z   ---
2026-12-23T06:10:55.8736938Z   duration_ms: 520.6789
2026-12-23T06:10:55.8737236Z   type: 'test'
2026-12-23T06:10:55.8737491Z   ...
2026-12-23T06:10:55.8910683Z 1..39
2026-12-23T06:10:55.8911047Z # tests 39
2026-12-23T06:10:55.8911290Z # suites 0
2026-12-23T06:10:55.8911516Z # pass 39
2026-12-23T06:10:55.8911751Z # fail 0
2026-12-23T06:10:55.8911981Z # cancelled 0
2026-12-23T06:10:55.8912663Z # skipped 0
2026-12-23T06:10:55.8912910Z # todo 0
2026-12-23T06:10:55.8913177Z # duration_ms 34325.805237
2026-12-23T06:10:55.8989470Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T06:10:55.8989854Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T06:10:55.9022731Z shell: /usr/bin/bash -e {0}
2026-12-23T06:10:55.9022952Z ##[endgroup]
2026-12-23T06:10:55.9429777Z TAP version 13
2026-12-23T06:10:56.2996495Z # (node:7677) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:10:56.2997994Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:10:56.3110979Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T06:10:56.3119237Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T06:10:56.3119666Z   ---
2026-12-23T06:10:56.3119940Z   duration_ms: 9.030628
2026-12-23T06:10:56.3120313Z   type: 'test'
2026-12-23T06:10:56.3120679Z   ...
2026-12-23T06:10:56.3121393Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T06:10:56.3125909Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T06:10:56.3127218Z   ---
2026-12-23T06:10:56.3127460Z   duration_ms: 0.979268
2026-12-23T06:10:56.3127764Z   type: 'test'
2026-12-23T06:10:56.3128055Z   ...
2026-12-23T06:10:56.3128995Z # Subtest: timeout before commit permits safe retry
2026-12-23T06:10:56.3130902Z ok 3 - timeout before commit permits safe retry
2026-12-23T06:10:56.3131318Z   ---
2026-12-23T06:10:56.3131560Z   duration_ms: 0.839502
2026-12-23T06:10:56.3131864Z   type: 'test'
2026-12-23T06:10:56.3132165Z   ...
2026-12-23T06:10:56.3132770Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T06:10:56.3134055Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T06:10:56.3134609Z   ---
2026-12-23T06:10:56.3134841Z   duration_ms: 0.127628
2026-12-23T06:10:56.3135375Z   type: 'test'
2026-12-23T06:10:56.3135750Z   ...
2026-12-23T06:10:56.3136129Z # Subtest: decline and cancellation never create orders
2026-12-23T06:10:56.3139784Z ok 5 - decline and cancellation never create orders
2026-12-23T06:10:56.3140234Z   ---
2026-12-23T06:10:56.3140475Z   duration_ms: 0.22333
2026-12-23T06:10:56.3140753Z   type: 'test'
2026-12-23T06:10:56.3140988Z   ...
2026-12-23T06:10:56.3142085Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T06:10:56.3151105Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T06:10:56.3152044Z   ---
2026-12-23T06:10:56.3152614Z   duration_ms: 6.959621
2026-12-23T06:10:56.3153053Z   type: 'test'
2026-12-23T06:10:56.3153441Z   ...
2026-12-23T06:10:56.8048298Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T06:10:56.8049162Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T06:10:56.8049635Z   ---
2026-12-23T06:10:56.8049927Z   duration_ms: 809.789626
2026-12-23T06:10:56.8050210Z   type: 'test'
2026-12-23T06:10:56.8050400Z   ...
2026-12-23T06:10:56.8255248Z 1..7
2026-12-23T06:10:56.8255526Z # tests 7
2026-12-23T06:10:56.8256018Z # suites 0
2026-12-23T06:10:56.8256631Z # pass 7
2026-12-23T06:10:56.8257102Z # fail 0
2026-12-23T06:10:56.8257612Z # cancelled 0
2026-12-23T06:10:56.8258092Z # skipped 0
2026-12-23T06:10:56.8259004Z # todo 0
2026-12-23T06:10:56.8259675Z # duration_ms 892.507986
2026-12-23T06:10:56.8340515Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T06:10:56.8340819Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T06:10:56.8373753Z shell: /usr/bin/bash -e {0}
2026-12-23T06:10:56.8373984Z ##[endgroup]
2026-12-23T06:10:56.9559974Z (node:7755) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:10:56.9560921Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:10:57.5816068Z 
2026-12-23T06:10:57.5816663Z Running 16 tests using 2 workers
2026-12-23T06:10:57.5817350Z 
2026-12-23T06:10:58.0043161Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (47ms)
2026-12-23T06:10:58.0219945Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (50ms)
2026-12-23T06:10:58.0390180Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (30ms)
2026-12-23T06:10:58.0446657Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (21ms)
2026-12-23T06:10:58.0670744Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (17ms)
2026-12-23T06:10:58.0699135Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (16ms)
2026-12-23T06:10:58.0871409Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (17ms)
2026-12-23T06:10:58.0889556Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (10ms)
2026-12-23T06:10:58.1062029Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (15ms)
2026-12-23T06:10:58.5300918Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (369ms)
2026-12-23T06:10:58.5854919Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (381ms)
2026-12-23T06:10:58.8536587Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (318ms)
2026-12-23T06:10:58.9899678Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (398ms)
2026-12-23T06:10:59.2160604Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (357ms)
2026-12-23T06:10:59.3274786Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (333ms)
2026-12-23T06:10:59.4767584Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (257ms)
2026-12-23T06:10:59.5221222Z 
2026-12-23T06:10:59.5224942Z   16 passed (2.1s)
2026-12-23T06:10:59.9770033Z 
2026-12-23T06:10:59.9770996Z Running 16 tests using 2 workers
2026-12-23T06:10:59.9771676Z 
2026-12-23T06:11:00.4353131Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (42ms)
2026-12-23T06:11:00.4532903Z   ✘   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (52ms)
2026-12-23T06:11:00.4603718Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (20ms)
2026-12-23T06:11:00.5270704Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (36ms)
2026-12-23T06:11:00.9155114Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (51ms)
2026-12-23T06:11:01.0102624Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (47ms)
2026-12-23T06:11:01.3500721Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (36ms)
2026-12-23T06:11:01.4075126Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (36ms)
2026-12-23T06:11:01.5280472Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (54ms)
2026-12-23T06:11:02.3296931Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (471ms)
2026-12-23T06:11:02.4376481Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (410ms)
2026-12-23T06:11:02.6590223Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (322ms)
2026-12-23T06:11:02.9345288Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (447ms)
2026-12-23T06:11:03.0178009Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (350ms)
2026-12-23T06:11:03.3636682Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (293ms)
2026-12-23T06:11:03.9423334Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (522ms)
2026-12-23T06:11:03.9969018Z 
2026-12-23T06:11:03.9973042Z 
2026-12-23T06:11:03.9979994Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T06:11:03.9980549Z 
2026-12-23T06:11:03.9980732Z     Error: API-TYPE price
2026-12-23T06:11:03.9980944Z 
2026-12-23T06:11:03.9981247Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T06:11:03.9981617Z 
2026-12-23T06:11:03.9981746Z     Expected: "number"
2026-12-23T06:11:03.9982067Z     Received: "string"
2026-12-23T06:11:03.9982233Z 
2026-12-23T06:11:03.9982447Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T06:11:03.9982943Z       38 |             const value=field(body,check.path);
2026-12-23T06:11:03.9983928Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T06:11:03.9984998Z          |                                                                                                                                            ^
2026-12-23T06:11:03.9985898Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T06:11:03.9986547Z       41 |           }
2026-12-23T06:11:03.9986833Z       42 |         }
2026-12-23T06:11:03.9987449Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-wl2oZV/tests/api.spec.ts:39:140
2026-12-23T06:11:03.9987950Z 
2026-12-23T06:11:03.9988091Z     Error: API-VALUE price
2026-12-23T06:11:03.9988290Z 
2026-12-23T06:11:03.9988704Z     expect(received).toEqual(expected) // deep equality
2026-12-23T06:11:03.9989001Z 
2026-12-23T06:11:03.9989126Z     Expected: 1200
2026-12-23T06:11:03.9989400Z     Received: "1200"
2026-12-23T06:11:03.9989568Z 
2026-12-23T06:11:03.9989775Z       38 |             const value=field(body,check.path);
2026-12-23T06:11:03.9990591Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T06:11:03.9991707Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T06:11:03.9992501Z          |                                                                                             ^
2026-12-23T06:11:03.9992942Z       41 |           }
2026-12-23T06:11:03.9993202Z       42 |         }
2026-12-23T06:11:03.9994227Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T06:11:03.9995495Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-wl2oZV/tests/api.spec.ts:40:93
2026-12-23T06:11:03.9995987Z 
2026-12-23T06:11:03.9997016Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T06:11:03.9997516Z 
2026-12-23T06:11:03.9997905Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:11:03.9998639Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T06:11:03.9999117Z     Usage:
2026-12-23T06:11:03.9999262Z 
2026-12-23T06:11:04.0000104Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T06:11:04.0000703Z 
2026-12-23T06:11:04.0001205Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:11:04.0001648Z 
2026-12-23T06:11:04.0002203Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T06:11:04.0002602Z 
2026-12-23T06:11:04.0002726Z     Error: API-CONTENT-TYPE
2026-12-23T06:11:04.0002911Z 
2026-12-23T06:11:04.0003294Z     expect(received).toMatch(expected)
2026-12-23T06:11:04.0003520Z 
2026-12-23T06:11:04.0003747Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T06:11:04.0004191Z     Received string:  "application/json-seq"
2026-12-23T06:11:04.0004431Z 
2026-12-23T06:11:04.0004635Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T06:11:04.0005222Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T06:11:04.0006012Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T06:11:04.0006645Z          |                                                 ^
2026-12-23T06:11:04.0007219Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T06:11:04.0007972Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T06:11:04.0008707Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T06:11:04.0009391Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-wl2oZV/tests/api.spec.ts:34:49
2026-12-23T06:11:04.0009853Z 
2026-12-23T06:11:04.0010410Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T06:11:04.0010896Z 
2026-12-23T06:11:04.0011396Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:11:04.0012220Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:11:04.0012725Z     Usage:
2026-12-23T06:11:04.0012890Z 
2026-12-23T06:11:04.0013427Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:11:04.0013908Z 
2026-12-23T06:11:04.0014316Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:11:04.0014722Z 
2026-12-23T06:11:04.0026917Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T06:11:04.0027370Z 
2026-12-23T06:11:04.0027547Z     Error: API-HEADER X-Stock-Version
2026-12-23T06:11:04.0027779Z 
2026-12-23T06:11:04.0027967Z     expect(received).toContain(expected) // indexOf
2026-12-23T06:11:04.0028223Z 
2026-12-23T06:11:04.0028486Z     Expected substring: "v2"
2026-12-23T06:11:04.0028787Z     Received string:    "v1"
2026-12-23T06:11:04.0028968Z 
2026-12-23T06:11:04.0029384Z       27 |         const headers = r.headers();
2026-12-23T06:11:04.0029874Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T06:11:04.0030498Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T06:11:04.0031055Z          |                                                                    ^
2026-12-23T06:11:04.0031435Z       30 |         }
2026-12-23T06:11:04.0031951Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T06:11:04.0032678Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T06:11:04.0033366Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-wl2oZV/tests/api.spec.ts:29:68
2026-12-23T06:11:04.0033836Z 
2026-12-23T06:11:04.0034358Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T06:11:04.0034924Z 
2026-12-23T06:11:04.0035485Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:11:04.0036340Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T06:11:04.0036817Z     Usage:
2026-12-23T06:11:04.0036950Z 
2026-12-23T06:11:04.0037463Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T06:11:04.0037941Z 
2026-12-23T06:11:04.0038493Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:11:04.0038873Z 
2026-12-23T06:11:04.0039352Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T06:11:04.0039761Z 
2026-12-23T06:11:04.0039880Z     Error: API-STATUS
2026-12-23T06:11:04.0040048Z 
2026-12-23T06:11:04.0040268Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T06:11:04.0040545Z 
2026-12-23T06:11:04.0040654Z     Expected: 204
2026-12-23T06:11:04.0040920Z     Received: 200
2026-12-23T06:11:04.0041071Z 
2026-12-23T06:11:04.0041314Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T06:11:04.0041675Z       24 |         }
2026-12-23T06:11:04.0042085Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T06:11:04.0042575Z          |                                          ^
2026-12-23T06:11:04.0043276Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T06:11:04.0043882Z       27 |         const headers = r.headers();
2026-12-23T06:11:04.0044350Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T06:11:04.0045063Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-wl2oZV/tests/api.spec.ts:25:42
2026-12-23T06:11:04.0045529Z 
2026-12-23T06:11:04.0046007Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T06:11:04.0046463Z 
2026-12-23T06:11:04.0046942Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:11:04.0047709Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T06:11:04.0048151Z     Usage:
2026-12-23T06:11:04.0048286Z 
2026-12-23T06:11:04.0048917Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T06:11:04.0049383Z 
2026-12-23T06:11:04.0049785Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:11:04.0050279Z 
2026-12-23T06:11:04.0050775Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T06:11:04.0051184Z 
2026-12-23T06:11:04.0051310Z     Error: API-JSON-PARSE
2026-12-23T06:11:04.0051496Z 
2026-12-23T06:11:04.0051821Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T06:11:04.0052820Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T06:11:04.0053628Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T06:11:04.0054232Z          |                                                           ^
2026-12-23T06:11:04.0054886Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T06:11:04.0055477Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T06:11:04.0055963Z       38 |             const value=field(body,check.path);
2026-12-23T06:11:04.0056671Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-wl2oZV/tests/api.spec.ts:35:59
2026-12-23T06:11:04.0057608Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-wl2oZV/tests/api.spec.ts:35:24
2026-12-23T06:11:04.0058079Z 
2026-12-23T06:11:04.0058740Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T06:11:04.0059244Z 
2026-12-23T06:11:04.0059763Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:11:04.0060606Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T06:11:04.0061095Z     Usage:
2026-12-23T06:11:04.0061237Z 
2026-12-23T06:11:04.0061803Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T06:11:04.0062321Z 
2026-12-23T06:11:04.0062791Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:11:04.0063159Z 
2026-12-23T06:11:04.0063654Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T06:11:04.0064105Z 
2026-12-23T06:11:04.0064232Z     Error: API-STATUS
2026-12-23T06:11:04.0064412Z 
2026-12-23T06:11:04.0064638Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T06:11:04.0064945Z 
2026-12-23T06:11:04.0065060Z     Expected: 404
2026-12-23T06:11:04.0065318Z     Received: 403
2026-12-23T06:11:04.0065468Z 
2026-12-23T06:11:04.0065705Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T06:11:04.0066058Z       24 |         }
2026-12-23T06:11:04.0066436Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T06:11:04.0066885Z          |                                          ^
2026-12-23T06:11:04.0067591Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T06:11:04.0068180Z       27 |         const headers = r.headers();
2026-12-23T06:11:04.0068761Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T06:11:04.0069483Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-wl2oZV/tests/api.spec.ts:25:42
2026-12-23T06:11:04.0069944Z 
2026-12-23T06:11:04.0070624Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T06:11:04.0071129Z 
2026-12-23T06:11:04.0071613Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:11:04.0072414Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T06:11:04.0072896Z     Usage:
2026-12-23T06:11:04.0073026Z 
2026-12-23T06:11:04.0073586Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T06:11:04.0074221Z 
2026-12-23T06:11:04.0074662Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:11:04.0075019Z 
2026-12-23T06:11:04.0075496Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T06:11:04.0075924Z 
2026-12-23T06:11:04.0076074Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T06:11:04.0076274Z 
2026-12-23T06:11:04.0076463Z     expect(received).toHaveLength(expected)
2026-12-23T06:11:04.0076708Z 
2026-12-23T06:11:04.0076822Z     Expected length: 1
2026-12-23T06:11:04.0077089Z     Received length: 2
2026-12-23T06:11:04.0077590Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T06:11:04.0077989Z 
2026-12-23T06:11:04.0078150Z       40 |         const body=await r.json();
2026-12-23T06:11:04.0078739Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T06:11:04.0079359Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T06:11:04.0079921Z          |                                                   ^
2026-12-23T06:11:04.0080744Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T06:11:04.0081513Z       44 |       });
2026-12-23T06:11:04.0081778Z       45 |     }
2026-12-23T06:11:04.0082364Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-wl2oZV/tests/sandbox.spec.ts:42:51
2026-12-23T06:11:04.0082856Z 
2026-12-23T06:11:04.0083354Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T06:11:04.0084344Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T06:11:04.0085214Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:11:04.0085531Z 
2026-12-23T06:11:04.0085951Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T06:11:04.0086672Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T06:11:04.0087416Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:11:04.0087721Z 
2026-12-23T06:11:04.0088480Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T06:11:04.0089031Z 
2026-12-23T06:11:04.0089542Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:11:04.0090441Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T06:11:04.0090983Z     Usage:
2026-12-23T06:11:04.0091124Z 
2026-12-23T06:11:04.0091742Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T06:11:04.0092343Z 
2026-12-23T06:11:04.0092720Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:11:04.0093013Z 
2026-12-23T06:11:04.0093450Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T06:11:04.0093876Z 
2026-12-23T06:11:04.0094017Z     Error: CRM-RECEIPT-MISSING
2026-12-23T06:11:04.0094193Z 
2026-12-23T06:11:04.0094405Z     expect(received).toEqual(expected) // deep equality
2026-12-23T06:11:04.0094694Z 
2026-12-23T06:11:04.0094811Z     - Expected  - 6
2026-12-23T06:11:04.0095085Z     + Received  + 1
2026-12-23T06:11:04.0095236Z 
2026-12-23T06:11:04.0095347Z     - Array [
2026-12-23T06:11:04.0095592Z     -   Object {
2026-12-23T06:11:04.0095908Z     -     "email": "qa@example.invalid",
2026-12-23T06:11:04.0096333Z     -     "message": "Synthetic QA fixture message",
2026-12-23T06:11:04.0096689Z     -   },
2026-12-23T06:11:04.0096911Z     - ]
2026-12-23T06:11:04.0097146Z     + Array []
2026-12-23T06:11:04.0097299Z 
2026-12-23T06:11:04.0097547Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T06:11:04.0097951Z       72 |       const body=await r.json();
2026-12-23T06:11:04.0098785Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T06:11:04.0099451Z          |                                                   ^
2026-12-23T06:11:04.0099762Z       74 |     });
2026-12-23T06:11:04.0099975Z       75 |   });
2026-12-23T06:11:04.0100183Z       76 | }
2026-12-23T06:11:04.0100698Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-wl2oZV/tests/sandbox.spec.ts:73:51
2026-12-23T06:11:04.0101110Z 
2026-12-23T06:11:04.0101573Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T06:11:04.0102477Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T06:11:04.0103394Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:11:04.0103748Z 
2026-12-23T06:11:04.0104239Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T06:11:04.0105013Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T06:11:04.0105749Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:11:04.0106053Z 
2026-12-23T06:11:04.0106502Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T06:11:04.0106916Z 
2026-12-23T06:11:04.0107337Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:11:04.0108075Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T06:11:04.0108685Z     Usage:
2026-12-23T06:11:04.0108831Z 
2026-12-23T06:11:04.0109597Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T06:11:04.0110120Z 
2026-12-23T06:11:04.0110575Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:11:04.0110947Z 
2026-12-23T06:11:04.0111050Z   8 failed
2026-12-23T06:11:04.0111625Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T06:11:04.0112516Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T06:11:04.0113274Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T06:11:04.0114021Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T06:11:04.0114781Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T06:11:04.0115718Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T06:11:04.0116612Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T06:11:04.0117504Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T06:11:04.0118037Z   8 passed (4.1s)
2026-12-23T06:11:04.4588781Z 
2026-12-23T06:11:04.4589636Z Running 16 tests using 2 workers
2026-12-23T06:11:04.4590156Z 
2026-12-23T06:11:04.8890245Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (47ms)
2026-12-23T06:11:04.9126310Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (42ms)
2026-12-23T06:11:04.9182752Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (22ms)
2026-12-23T06:11:04.9480099Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (21ms)
2026-12-23T06:11:04.9637521Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (10ms)
2026-12-23T06:11:04.9737137Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (35ms)
2026-12-23T06:11:04.9847251Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (16ms)
2026-12-23T06:11:05.0043006Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (15ms)
2026-12-23T06:11:05.4230775Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (345ms)
2026-12-23T06:11:05.5193924Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (44ms)
2026-12-23T06:11:05.7234359Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (293ms)
2026-12-23T06:11:05.9706867Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (364ms)
2026-12-23T06:11:06.1816634Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (449ms)
2026-12-23T06:11:06.3260904Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (351ms)
2026-12-23T06:11:06.5374115Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (348ms)
2026-12-23T06:11:06.5987041Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (266ms)
2026-12-23T06:11:06.6544046Z 
2026-12-23T06:11:06.6547587Z 
2026-12-23T06:11:06.6554463Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T06:11:06.6555007Z 
2026-12-23T06:11:06.6555154Z     Error: API-VALUE items
2026-12-23T06:11:06.6555364Z 
2026-12-23T06:11:06.6555601Z     expect(received).toEqual(expected) // deep equality
2026-12-23T06:11:06.6555891Z 
2026-12-23T06:11:06.6556023Z     - Expected  - 1
2026-12-23T06:11:06.6556306Z     + Received  + 1
2026-12-23T06:11:06.6556492Z 
2026-12-23T06:11:06.6556640Z       Array [
2026-12-23T06:11:06.6556896Z         Object {
2026-12-23T06:11:06.6557187Z           "page": 2,
2026-12-23T06:11:06.6557480Z     -     "sku": "T44",
2026-12-23T06:11:06.6557775Z     +     "sku": "T43",
2026-12-23T06:11:06.6558050Z         },
2026-12-23T06:11:06.6558291Z       ]
2026-12-23T06:11:06.6558600Z 
2026-12-23T06:11:06.6558823Z       38 |             const value=field(body,check.path);
2026-12-23T06:11:06.6559803Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T06:11:06.6560983Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T06:11:06.6561763Z          |                                                                                             ^
2026-12-23T06:11:06.6562175Z       41 |           }
2026-12-23T06:11:06.6562445Z       42 |         }
2026-12-23T06:11:06.6563471Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T06:11:06.6564653Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-wl2oZV/tests/api.spec.ts:40:93
2026-12-23T06:11:06.6564955Z 
2026-12-23T06:11:06.6566453Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T06:11:06.6566896Z 
2026-12-23T06:11:06.6567283Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:11:06.6567832Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:11:06.6568187Z     Usage:
2026-12-23T06:11:06.6568281Z 
2026-12-23T06:11:06.6568884Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:11:06.6569219Z 
2026-12-23T06:11:06.6569501Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:11:06.6569719Z 
2026-12-23T06:11:06.6569800Z   1 failed
2026-12-23T06:11:06.6570203Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T06:11:06.6570561Z   15 passed (2.2s)
2026-12-23T06:11:06.6677858Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T06:11:06.6832282Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T06:11:06.6832698Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T06:11:06.6865369Z shell: /usr/bin/bash -e {0}
2026-12-23T06:11:06.6865585Z ##[endgroup]
2026-12-23T06:11:06.7252358Z TAP version 13
2026-12-23T06:11:06.7569258Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T06:11:06.7572756Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T06:11:06.7573261Z   ---
2026-12-23T06:11:06.7574541Z   duration_ms: 0.808999
2026-12-23T06:11:06.7574944Z   type: 'test'
2026-12-23T06:11:06.7575213Z   ...
2026-12-23T06:11:06.7581343Z # Subtest: API-VALUE price
2026-12-23T06:11:06.7581785Z ok 2 - API-VALUE price
2026-12-23T06:11:06.7582153Z   ---
2026-12-23T06:11:06.7582437Z   duration_ms: 0.29941
2026-12-23T06:11:06.7582725Z   type: 'test'
2026-12-23T06:11:06.7583079Z   ...
2026-12-23T06:11:06.7583656Z # Subtest: ECONNREFUSED
2026-12-23T06:11:06.7584236Z ok 3 - ECONNREFUSED
2026-12-23T06:11:06.7584822Z   ---
2026-12-23T06:11:06.7585112Z   duration_ms: 0.08109
2026-12-23T06:11:06.7585420Z   type: 'test'
2026-12-23T06:11:06.7585687Z   ...
2026-12-23T06:11:06.7586017Z # Subtest: strict mode violation
2026-12-23T06:11:06.7586891Z ok 4 - strict mode violation
2026-12-23T06:11:06.7587315Z   ---
2026-12-23T06:11:06.7587574Z   duration_ms: 0.647823
2026-12-23T06:11:06.7587889Z   type: 'test'
2026-12-23T06:11:06.7588144Z   ...
2026-12-23T06:11:06.7589396Z # Subtest: arbitrary failure
2026-12-23T06:11:06.7590065Z ok 5 - arbitrary failure
2026-12-23T06:11:06.7590513Z   ---
2026-12-23T06:11:06.7590865Z   duration_ms: 0.252481
2026-12-23T06:11:06.7591220Z   type: 'test'
2026-12-23T06:11:06.7591503Z   ...
2026-12-23T06:11:06.7591930Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T06:11:06.7592617Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T06:11:06.7593016Z   ---
2026-12-23T06:11:06.7593383Z   duration_ms: 0.111053
2026-12-23T06:11:06.7593743Z   type: 'test'
2026-12-23T06:11:06.7594016Z   ...
2026-12-23T06:11:06.7595972Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T06:11:06.7596788Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T06:11:06.7597395Z   ---
2026-12-23T06:11:06.7597695Z   duration_ms: 0.778835
2026-12-23T06:11:06.7598065Z   type: 'test'
2026-12-23T06:11:06.7598528Z   ...
2026-12-23T06:11:06.7662473Z 1..7
2026-12-23T06:11:06.7662736Z # tests 7
2026-12-23T06:11:06.7662983Z # suites 0
2026-12-23T06:11:06.7663210Z # pass 7
2026-12-23T06:11:06.7663483Z # fail 0
2026-12-23T06:11:06.7663850Z # cancelled 0
2026-12-23T06:11:06.7664156Z # skipped 0
2026-12-23T06:11:06.7664460Z # todo 0
2026-12-23T06:11:06.7664800Z # duration_ms 50.083241
2026-12-23T06:11:06.7734079Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T06:11:06.7734489Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T06:11:06.7767382Z shell: /usr/bin/bash -e {0}
2026-12-23T06:11:06.7767597Z ##[endgroup]
2026-12-23T06:11:06.8140310Z TAP version 13
2026-12-23T06:11:07.2922677Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T06:11:07.2928073Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T06:11:07.2929265Z   ---
2026-12-23T06:11:07.2929541Z   duration_ms: 151.519964
2026-12-23T06:11:07.2929833Z   type: 'test'
2026-12-23T06:11:07.2930079Z   ...
2026-12-23T06:11:07.4143464Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T06:11:07.4144853Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T06:11:07.4145416Z   ---
2026-12-23T06:11:07.4145892Z   duration_ms: 122.10268
2026-12-23T06:11:07.4146318Z   type: 'test'
2026-12-23T06:11:07.4146696Z   ...
2026-12-23T06:11:07.5490117Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T06:11:07.5491370Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T06:11:07.5493607Z   ---
2026-12-23T06:11:07.5493898Z   duration_ms: 134.910233
2026-12-23T06:11:07.5494195Z   type: 'test'
2026-12-23T06:11:07.5494435Z   ...
2026-12-23T06:11:07.6593480Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T06:11:07.6594572Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T06:11:07.6595069Z   ---
2026-12-23T06:11:07.6595381Z   duration_ms: 110.484326
2026-12-23T06:11:07.6595713Z   type: 'test'
2026-12-23T06:11:07.6596290Z   ...
2026-12-23T06:11:07.8743724Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T06:11:07.8744546Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T06:11:07.8745068Z   ---
2026-12-23T06:11:07.8745405Z   duration_ms: 215.250323
2026-12-23T06:11:07.8745708Z   type: 'test'
2026-12-23T06:11:07.8745961Z   ...
2026-12-23T06:11:07.8940596Z 1..5
2026-12-23T06:11:07.8940901Z # tests 5
2026-12-23T06:11:07.8941161Z # suites 0
2026-12-23T06:11:07.8941419Z # pass 5
2026-12-23T06:11:07.8941654Z # fail 0
2026-12-23T06:11:07.8941898Z # cancelled 0
2026-12-23T06:11:07.8959029Z # skipped 0
2026-12-23T06:11:07.8959275Z # todo 0
2026-12-23T06:11:07.8959479Z # duration_ms 1088.753734
2026-12-23T06:11:07.9023340Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T06:11:07.9023988Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T06:11:07.9061706Z shell: /usr/bin/bash -e {0}
2026-12-23T06:11:07.9061943Z ##[endgroup]
2026-12-23T06:11:07.9450803Z TAP version 13
2026-12-23T06:11:08.2809729Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T06:11:08.2813128Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T06:11:08.2813583Z   ---
2026-12-23T06:11:08.2813856Z   duration_ms: 1.241796
2026-12-23T06:11:08.2814162Z   type: 'test'
2026-12-23T06:11:08.2814416Z   ...
2026-12-23T06:11:08.2835059Z # Subtest: rejects foreign run and site
2026-12-23T06:11:08.2836157Z ok 2 - rejects foreign run and site
2026-12-23T06:11:08.2837421Z   ---
2026-12-23T06:11:08.2837694Z   duration_ms: 0.256278
2026-12-23T06:11:08.2837996Z   type: 'test'
2026-12-23T06:11:08.2838254Z   ...
2026-12-23T06:11:08.2839207Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T06:11:08.2841322Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T06:11:08.2842520Z   ---
2026-12-23T06:11:08.2842724Z   duration_ms: 0.170612
2026-12-23T06:11:08.2842929Z   type: 'test'
2026-12-23T06:11:08.2843102Z   ...
2026-12-23T06:11:08.5177023Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T06:11:08.5177784Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T06:11:08.5178235Z   ---
2026-12-23T06:11:08.5178704Z   duration_ms: 244.310589
2026-12-23T06:11:08.5179006Z   type: 'test'
2026-12-23T06:11:08.5179251Z   ...
2026-12-23T06:11:08.5351840Z 1..4
2026-12-23T06:11:08.5352132Z # tests 4
2026-12-23T06:11:08.5352391Z # suites 0
2026-12-23T06:11:08.5352640Z # pass 4
2026-12-23T06:11:08.5352882Z # fail 0
2026-12-23T06:11:08.5353233Z # cancelled 0
2026-12-23T06:11:08.5353603Z # skipped 0
2026-12-23T06:11:08.5353996Z # todo 0
2026-12-23T06:11:08.5354531Z # duration_ms 599.16184
2026-12-23T06:11:08.5439242Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T06:11:08.5439976Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T06:11:08.5486663Z shell: /usr/bin/bash -e {0}
2026-12-23T06:11:08.5487006Z ##[endgroup]
2026-12-23T06:11:08.5884848Z TAP version 13
2026-12-23T06:11:09.4334496Z # Subtest: Chromium axe and keyboard clean
2026-12-23T06:11:09.4339565Z ok 1 - Chromium axe and keyboard clean
2026-12-23T06:11:09.4340616Z   ---
2026-12-23T06:11:09.4340850Z   duration_ms: 445.516647
2026-12-23T06:11:09.4341112Z   type: 'test'
2026-12-23T06:11:09.4341429Z   ...
2026-12-23T06:11:09.8153880Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T06:11:09.8154578Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T06:11:09.8155085Z   ---
2026-12-23T06:11:09.8155363Z   duration_ms: 382.117023
2026-12-23T06:11:09.8155675Z   type: 'test'
2026-12-23T06:11:09.8155932Z   ...
2026-12-23T06:11:09.8372549Z 1..2
2026-12-23T06:11:09.8373169Z # tests 2
2026-12-23T06:11:09.8373478Z # suites 0
2026-12-23T06:11:09.8374027Z # pass 2
2026-12-23T06:11:09.8374441Z # fail 0
2026-12-23T06:11:09.8375451Z # cancelled 0
2026-12-23T06:11:09.8375815Z # skipped 0
2026-12-23T06:11:09.8376232Z # todo 0
2026-12-23T06:11:09.8376633Z # duration_ms 1257.616225
2026-12-23T06:11:09.8457062Z ##[group]Run node --test scripts/check-competitive-performance.test.mjs
2026-12-23T06:11:09.8457746Z [36;1mnode --test scripts/check-competitive-performance.test.mjs[0m
2026-12-23T06:11:09.8491662Z shell: /usr/bin/bash -e {0}
2026-12-23T06:11:09.8491891Z ##[endgroup]
2026-12-23T06:11:09.8858257Z TAP version 13
2026-12-23T06:11:10.2240060Z # Subtest: lab median rejects invalid samples and detects regression
2026-12-23T06:11:10.2241414Z ok 1 - lab median rejects invalid samples and detects regression
2026-12-23T06:11:10.2269923Z   ---
2026-12-23T06:11:10.2299289Z   duration_ms: 1.208937
2026-12-23T06:11:10.2323630Z   type: 'test'
2026-12-23T06:11:10.2324082Z   ...
2026-12-23T06:11:11.2974702Z # Subtest: Chromium controlled latency on loopback fixture
2026-12-23T06:11:11.2975742Z ok 2 - Chromium controlled latency on loopback fixture
2026-12-23T06:11:11.2976193Z   ---
2026-12-23T06:11:11.2976469Z   duration_ms: 1086.374823
2026-12-23T06:11:11.2976911Z   type: 'test'
2026-12-23T06:11:11.2977462Z   ...
2026-12-23T06:11:11.3154226Z 1..2
2026-12-23T06:11:11.3154491Z # tests 2
2026-12-23T06:11:11.3155344Z # suites 0
2026-12-23T06:11:11.3155823Z # pass 2
2026-12-23T06:11:11.3156137Z # fail 0
2026-12-23T06:11:11.3156526Z # cancelled 0
2026-12-23T06:11:11.3156904Z # skipped 0
2026-12-23T06:11:11.3157275Z # todo 0
2026-12-23T06:11:11.3157678Z # duration_ms 1438.252846
2026-12-23T06:11:11.3227472Z ##[group]Run node --test scripts/check-competitive-visual.test.mjs
2026-12-23T06:11:11.3227869Z [36;1mnode --test scripts/check-competitive-visual.test.mjs[0m
2026-12-23T06:11:11.3261548Z shell: /usr/bin/bash -e {0}
2026-12-23T06:11:11.3261767Z ##[endgroup]
2026-12-23T06:11:11.3632474Z TAP version 13
2026-12-23T06:11:12.1315690Z # Subtest: guarded visual desktop
2026-12-23T06:11:12.1316023Z ok 1 - guarded visual desktop
2026-12-23T06:11:12.1316238Z   ---
2026-12-23T06:11:12.1316419Z   duration_ms: 452.761822
2026-12-23T06:11:12.1316620Z   type: 'test'
2026-12-23T06:11:12.1316802Z   ...
2026-12-23T06:11:12.4255852Z # Subtest: guarded visual mobile
2026-12-23T06:11:12.4256604Z ok 2 - guarded visual mobile
2026-12-23T06:11:12.4260865Z   ---
2026-12-23T06:11:12.4261179Z   duration_ms: 296.068014
2026-12-23T06:11:12.4261504Z   type: 'test'
2026-12-23T06:11:12.4261767Z   ...
2026-12-23T06:11:12.4425788Z 1..2
2026-12-23T06:11:12.4426612Z # tests 2
2026-12-23T06:11:12.4427204Z # suites 0
2026-12-23T06:11:12.4427654Z # pass 2
2026-12-23T06:11:12.4428016Z # fail 0
2026-12-23T06:11:12.4429145Z # cancelled 0
2026-12-23T06:11:12.4429642Z # skipped 0
2026-12-23T06:11:12.4429981Z # todo 0
2026-12-23T06:11:12.4430426Z # duration_ms 1088.160953
2026-12-23T06:11:12.4502452Z ##[group]Run node --test scripts/check-competitive-localization.test.mjs
2026-12-23T06:11:12.4502884Z [36;1mnode --test scripts/check-competitive-localization.test.mjs[0m
2026-12-23T06:11:12.4535851Z shell: /usr/bin/bash -e {0}
2026-12-23T06:11:12.4536074Z ##[endgroup]
2026-12-23T06:11:12.4924167Z TAP version 13
2026-12-23T06:11:13.1331542Z # Subtest: localization el-GR
2026-12-23T06:11:13.1335888Z ok 1 - localization el-GR
2026-12-23T06:11:13.1336473Z   ---
2026-12-23T06:11:13.1336784Z   duration_ms: 328.388952
2026-12-23T06:11:13.1337124Z   type: 'test'
2026-12-23T06:11:13.1337390Z   ...
2026-12-23T06:11:13.2574567Z # Subtest: localization en-US
2026-12-23T06:11:13.2589249Z ok 2 - localization en-US
2026-12-23T06:11:13.2589567Z   ---
2026-12-23T06:11:13.2589836Z   duration_ms: 124.755663
2026-12-23T06:11:13.2590126Z   type: 'test'
2026-12-23T06:11:13.2590370Z   ...
2026-12-23T06:11:13.3950323Z # Subtest: localization it-IT
2026-12-23T06:11:13.3951113Z ok 3 - localization it-IT
2026-12-23T06:11:13.3951633Z   ---
2026-12-23T06:11:13.3952052Z   duration_ms: 137.079379
2026-12-23T06:11:13.3952512Z   type: 'test'
2026-12-23T06:11:13.3952899Z   ...
2026-12-23T06:11:13.5127166Z # Subtest: localization ar-SA
2026-12-23T06:11:13.5127883Z ok 4 - localization ar-SA
2026-12-23T06:11:13.5128582Z   ---
2026-12-23T06:11:13.5128975Z   duration_ms: 118.347234
2026-12-23T06:11:13.5129823Z   type: 'test'
2026-12-23T06:11:13.5130225Z   ...
2026-12-23T06:11:13.5327004Z 1..4
2026-12-23T06:11:13.5327690Z # tests 4
2026-12-23T06:11:13.5328073Z # suites 0
2026-12-23T06:11:13.5328561Z # pass 4
2026-12-23T06:11:13.5329206Z # fail 0
2026-12-23T06:11:13.5329577Z # cancelled 0
2026-12-23T06:11:13.5329898Z # skipped 0
2026-12-23T06:11:13.5330214Z # todo 0
2026-12-23T06:11:13.5330591Z # duration_ms 1049.218574
2026-12-23T06:11:13.5451924Z Post job cleanup.
2026-12-23T06:11:13.6413852Z (node:10009) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:11:13.6414882Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:11:13.6578240Z Post job cleanup.
2026-12-23T06:11:13.7342660Z [command]/usr/bin/git version
2026-12-23T06:11:13.7381027Z git version 2.56.1
2026-12-23T06:11:13.7413742Z Temporarily overriding HOME='/home/runner/work/_temp/b961acb1-34f6-4546-921d-8fade27b849a' before making global git config changes
2026-12-23T06:11:13.7429359Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T06:11:13.7430698Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:11:13.7455652Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:11:13.7487828Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:11:13.7749308Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:11:13.7792517Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:11:13.8078991Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:11:13.8110168Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:11:13.8473674Z Cleaning up orphan processes
2026-12-23T06:11:13.8809454Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
