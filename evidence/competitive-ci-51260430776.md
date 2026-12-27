2026-12-23T05:54:06.0129310Z Current runner version: '2.338.2'
2026-12-23T05:54:06.0148752Z ##[group]Runner Image Provisioner
2026-12-23T05:54:06.0149423Z Hosted Compute Agent
2026-12-23T05:54:06.0149869Z Version: 20261207.648
2026-12-23T05:54:06.0150322Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T05:54:06.0150895Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T05:54:06.0151412Z Worker ID: {5a9250d3-1680-4bdb-ab08-45f17742880e}
2026-12-23T05:54:06.0151909Z Region: us-west-2
2026-12-23T05:54:06.0152293Z Cloud: AWS
2026-12-23T05:54:06.0152677Z ##[endgroup]
2026-12-23T05:54:06.0153559Z ##[group]Operating System
2026-12-23T05:54:06.0154015Z Ubuntu
2026-12-23T05:54:06.0154378Z 26.04.1
2026-12-23T05:54:06.0154718Z LTS
2026-12-23T05:54:06.0155094Z ##[endgroup]
2026-12-23T05:54:06.0155475Z ##[group]Runner Image
2026-12-23T05:54:06.0156110Z Image: ubuntu-26.04
2026-12-23T05:54:06.0156495Z Version: 20261214.36.1
2026-12-23T05:54:06.0157385Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T05:54:06.0158697Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T05:54:06.0159401Z ##[endgroup]
2026-12-23T05:54:06.0160157Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T05:54:06.0161950Z Contents: read
2026-12-23T05:54:06.0162348Z Metadata: read
2026-12-23T05:54:06.0162735Z ##[endgroup]
2026-12-23T05:54:06.0164265Z Secret source: Actions
2026-12-23T05:54:06.0164896Z Cache mode: write
2026-12-23T05:54:06.0165399Z Prepare workflow directory
2026-12-23T05:54:06.0401028Z Prepare all required actions
2026-12-23T05:54:06.0453233Z Getting action download info
2026-12-23T05:54:06.4816418Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T05:54:07.6182979Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T05:54:07.7361202Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T05:54:08.0206667Z Complete job name: dashboard
2026-12-23T05:54:08.1030874Z ##[group]Run actions/checkout@v4
2026-12-23T05:54:08.1032030Z with:
2026-12-23T05:54:08.1032810Z   persist-credentials: false
2026-12-23T05:54:08.1033733Z   repository: babis96/QA-Workstation-
2026-12-23T05:54:08.1040646Z   token: ***
2026-12-23T05:54:08.1041376Z   ssh-strict: true
2026-12-23T05:54:08.1042152Z   ssh-user: git
2026-12-23T05:54:08.1042860Z   clean: true
2026-12-23T05:54:08.1043642Z   sparse-checkout-cone-mode: true
2026-12-23T05:54:08.1044494Z   fetch-depth: 1
2026-12-23T05:54:08.1045212Z   fetch-tags: false
2026-12-23T05:54:08.1046004Z   show-progress: true
2026-12-23T05:54:08.1046773Z   lfs: false
2026-12-23T05:54:08.1047657Z   submodules: false
2026-12-23T05:54:08.1048469Z   set-safe-directory: true
2026-12-23T05:54:08.1049305Z   allow-unsafe-pr-checkout: false
2026-12-23T05:54:08.1050464Z ##[endgroup]
2026-12-23T05:54:08.1863086Z Syncing repository: babis96/QA-Workstation-
2026-12-23T05:54:08.1866994Z ##[group]Getting Git version info
2026-12-23T05:54:08.1869429Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:54:08.1872071Z [command]/usr/bin/git version
2026-12-23T05:54:08.1873365Z git version 2.56.1
2026-12-23T05:54:08.1877152Z ##[endgroup]
2026-12-23T05:54:08.1884517Z Temporarily overriding HOME='/home/runner/work/_temp/fddc1670-ea3c-4aff-84f5-2cf1cbf0efdb' before making global git config changes
2026-12-23T05:54:08.1888078Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:54:08.1890932Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:54:08.2247770Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:54:08.2250478Z ##[group]Initializing the repository
2026-12-23T05:54:08.2259584Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:54:08.3806996Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T05:54:08.3809152Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T05:54:08.3810782Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T05:54:08.3812006Z hint: call:
2026-12-23T05:54:08.3812795Z hint:
2026-12-23T05:54:08.3813687Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T05:54:08.3814658Z hint:
2026-12-23T05:54:08.3815651Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T05:54:08.3817110Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T05:54:08.3818602Z hint:
2026-12-23T05:54:08.3819358Z hint: 	git branch -m <name>
2026-12-23T05:54:08.3820141Z hint:
2026-12-23T05:54:08.3821209Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T05:54:08.3833679Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T05:54:08.3843496Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T05:54:08.3912296Z ##[endgroup]
2026-12-23T05:54:08.3913843Z ##[group]Disabling automatic garbage collection
2026-12-23T05:54:08.3914971Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T05:54:08.3937155Z ##[endgroup]
2026-12-23T05:54:08.3939108Z ##[group]Setting up auth
2026-12-23T05:54:08.3941897Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:54:08.3966791Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:54:08.6807255Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:54:08.6831420Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:54:08.7014314Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:54:08.7037184Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:54:08.7213010Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T05:54:08.7241527Z ##[endgroup]
2026-12-23T05:54:08.7242122Z ##[group]Fetching the repository
2026-12-23T05:54:08.7246846Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +83bb29d2070eab5a6880b2edfd2e18d882fd52c2:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:54:09.7339138Z From https://github.com/babis96/QA-Workstation-
2026-12-23T05:54:09.7339970Z  * [new ref]         83bb29d2070eab5a6880b2edfd2e18d882fd52c2 -> origin/design/qa-competitive-advantage
2026-12-23T05:54:09.7342186Z ##[endgroup]
2026-12-23T05:54:09.7342673Z ##[group]Determining the checkout info
2026-12-23T05:54:09.7344262Z ##[endgroup]
2026-12-23T05:54:09.7349002Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T05:54:09.7405373Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T05:54:09.7428270Z ##[group]Checking out the ref
2026-12-23T05:54:09.7431356Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:54:09.7714501Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T05:54:09.7724580Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T05:54:09.7730477Z ##[endgroup]
2026-12-23T05:54:09.7775508Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T05:54:09.7793597Z 83bb29d2070eab5a6880b2edfd2e18d882fd52c2
2026-12-23T05:54:09.7801312Z ##[group]Removing auth
2026-12-23T05:54:09.7804631Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:54:09.7826789Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:54:09.8009431Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:54:09.8026024Z http.https://github.com/.extraheader
2026-12-23T05:54:09.8033232Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T05:54:09.8055855Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:54:09.8225346Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:54:09.8245055Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:54:09.8415302Z ##[endgroup]
2026-12-23T05:54:09.8602143Z ##[group]Run actions/setup-node@v4
2026-12-23T05:54:09.8602429Z with:
2026-12-23T05:54:09.8602659Z   node-version: 22
2026-12-23T05:54:09.8602915Z   always-auth: false
2026-12-23T05:54:09.8603149Z   check-latest: false
2026-12-23T05:54:09.8605072Z   token: ***
2026-12-23T05:54:09.8605340Z ##[endgroup]
2026-12-23T05:54:10.1552168Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T05:54:10.1559148Z (node:2381) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:54:10.1559857Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:54:10.1560573Z ##[group]Environment details
2026-12-23T05:54:14.9239809Z node: v22.24.0
2026-12-23T05:54:14.9240225Z npm: 10.9.9
2026-12-23T05:54:14.9240702Z yarn: 1.22.22
2026-12-23T05:54:14.9241914Z ##[endgroup]
2026-12-23T05:54:14.9338543Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T05:54:14.9339155Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T05:54:15.3885534Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:15.3886104Z ##[endgroup]
2026-12-23T05:54:15.4656654Z TAP version 13
2026-12-23T05:54:15.6475769Z # Subtest: missing approval never reports coverage
2026-12-23T05:54:15.6480467Z ok 1 - missing approval never reports coverage
2026-12-23T05:54:15.6481186Z   ---
2026-12-23T05:54:15.6481739Z   duration_ms: 34.732436
2026-12-23T05:54:15.6482320Z   type: 'test'
2026-12-23T05:54:15.6482855Z   ...
2026-12-23T05:54:15.6486056Z # Subtest: approved scope retains missing requirements
2026-12-23T05:54:15.6488178Z ok 2 - approved scope retains missing requirements
2026-12-23T05:54:15.6489441Z   ---
2026-12-23T05:54:15.6489778Z   duration_ms: 30.109359
2026-12-23T05:54:15.6490220Z   type: 'test'
2026-12-23T05:54:15.6502120Z   ...
2026-12-23T05:54:15.6502852Z # Subtest: wrong run fails closed
2026-12-23T05:54:15.6503357Z ok 3 - wrong run fails closed
2026-12-23T05:54:15.6503813Z   ---
2026-12-23T05:54:15.6504197Z   duration_ms: 28.67229
2026-12-23T05:54:15.6504564Z   type: 'test'
2026-12-23T05:54:15.6504943Z   ...
2026-12-23T05:54:15.6505421Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T05:54:15.6505943Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T05:54:15.6506421Z   ---
2026-12-23T05:54:15.6506750Z   duration_ms: 29.646829
2026-12-23T05:54:15.6507339Z   type: 'test'
2026-12-23T05:54:15.6507965Z   ...
2026-12-23T05:54:15.6508391Z # Subtest: out of scope fails closed
2026-12-23T05:54:15.6508985Z ok 5 - out of scope fails closed
2026-12-23T05:54:15.6509383Z   ---
2026-12-23T05:54:15.6509807Z   duration_ms: 26.496087
2026-12-23T05:54:15.6510233Z   type: 'test'
2026-12-23T05:54:15.6510793Z   ...
2026-12-23T05:54:15.6548437Z 1..5
2026-12-23T05:54:15.6548872Z # tests 5
2026-12-23T05:54:15.6549678Z # suites 0
2026-12-23T05:54:15.6550268Z # pass 5
2026-12-23T05:54:15.6550827Z # fail 0
2026-12-23T05:54:15.6551153Z # cancelled 0
2026-12-23T05:54:15.6551530Z # skipped 0
2026-12-23T05:54:15.6551895Z # todo 0
2026-12-23T05:54:15.6552243Z # duration_ms 230.589786
2026-12-23T05:54:15.6617748Z ##[group]Run npm ci --ignore-scripts
2026-12-23T05:54:15.6618117Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T05:54:15.6647052Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:15.6647343Z ##[endgroup]
2026-12-23T05:54:17.5275976Z 
2026-12-23T05:54:17.5276804Z added 5 packages, and audited 6 packages in 2s
2026-12-23T05:54:17.5281174Z 
2026-12-23T05:54:17.5281293Z found 0 vulnerabilities
2026-12-23T05:54:17.5474704Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T05:54:17.5475157Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T05:54:17.5503472Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:17.5503764Z ##[endgroup]
2026-12-23T05:54:18.0890793Z Installing dependencies...
2026-12-23T05:54:18.0971021Z Switching to root user to install dependencies...
2026-12-23T05:54:18.2390179Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [152 B]
2026-12-23T05:54:18.2979542Z Hit:2 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T05:54:18.3003580Z Get:3 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T05:54:18.3399069Z Get:4 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T05:54:18.3692513Z Get:5 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T05:54:18.3709950Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T05:54:18.4171891Z Get:7 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T05:54:18.4398745Z Get:8 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T05:54:18.4435537Z Get:9 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T05:54:18.4554923Z Get:10 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T05:54:18.4595366Z Get:11 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T05:54:18.4615294Z Get:22 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T05:54:18.4705949Z Get:12 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T05:54:18.4757869Z Get:13 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T05:54:18.4787364Z Get:14 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T05:54:18.4810596Z Get:15 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T05:54:18.4894230Z Get:16 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T05:54:18.4948222Z Get:17 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T05:54:18.5028784Z Get:18 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T05:54:18.5071406Z Get:19 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T05:54:18.5160486Z Get:20 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T05:54:18.5199149Z Get:21 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T05:54:18.5224792Z Get:23 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T05:54:30.0688327Z Fetched 6229 kB in 1s (11.2 MB/s)
2026-12-23T05:54:30.6963576Z Reading package lists...
2026-12-23T05:54:30.7189888Z Reading package lists...
2026-12-23T05:54:30.8738713Z Building dependency tree...
2026-12-23T05:54:30.8745816Z Reading state information...
2026-12-23T05:54:30.9068945Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T05:54:30.9069560Z libasound2t64 set to manually installed.
2026-12-23T05:54:30.9070056Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:54:30.9070553Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T05:54:30.9071031Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:54:30.9072056Z libatk1.0-0t64 set to manually installed.
2026-12-23T05:54:30.9072494Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:54:30.9072940Z libatspi2.0-0t64 set to manually installed.
2026-12-23T05:54:30.9073308Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T05:54:30.9073674Z libcairo2 set to manually installed.
2026-12-23T05:54:30.9074016Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T05:54:30.9074415Z libcups2t64 set to manually installed.
2026-12-23T05:54:30.9074775Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T05:54:30.9075133Z libdbus-1-3 set to manually installed.
2026-12-23T05:54:30.9075562Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T05:54:30.9075949Z libdrm2 set to manually installed.
2026-12-23T05:54:30.9076309Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T05:54:30.9076643Z libgbm1 set to manually installed.
2026-12-23T05:54:30.9077003Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T05:54:30.9077372Z libglib2.0-0t64 set to manually installed.
2026-12-23T05:54:30.9078017Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T05:54:30.9078408Z libnspr4 set to manually installed.
2026-12-23T05:54:30.9078756Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T05:54:30.9079113Z libnss3 set to manually installed.
2026-12-23T05:54:30.9079452Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T05:54:30.9079774Z libx11-6 set to manually installed.
2026-12-23T05:54:30.9080154Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T05:54:30.9080480Z libxcb1 set to manually installed.
2026-12-23T05:54:30.9080860Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T05:54:30.9081216Z libxcomposite1 set to manually installed.
2026-12-23T05:54:30.9081545Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T05:54:30.9081903Z libxdamage1 set to manually installed.
2026-12-23T05:54:30.9082271Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T05:54:30.9082632Z libxext6 set to manually installed.
2026-12-23T05:54:30.9082965Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T05:54:30.9083289Z libxfixes3 set to manually installed.
2026-12-23T05:54:30.9083645Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T05:54:30.9084005Z libxkbcommon0 set to manually installed.
2026-12-23T05:54:30.9084383Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T05:54:30.9084761Z libxrandr2 set to manually installed.
2026-12-23T05:54:30.9085086Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T05:54:30.9085517Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T05:54:30.9085978Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T05:54:30.9086361Z libfontconfig1 set to manually installed.
2026-12-23T05:54:30.9086743Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T05:54:30.9087103Z libfreetype6 set to manually installed.
2026-12-23T05:54:30.9087641Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T05:54:30.9088026Z fonts-liberation set to manually installed.
2026-12-23T05:54:30.9550456Z Solving dependencies...
2026-12-23T05:54:31.0426997Z The following additional packages will be installed:
2026-12-23T05:54:31.0432396Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T05:54:31.0443688Z Recommended packages:
2026-12-23T05:54:31.0444025Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T05:54:31.0940422Z The following NEW packages will be installed:
2026-12-23T05:54:31.0941120Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T05:54:31.0950162Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T05:54:31.0950679Z   xfonts-utils
2026-12-23T05:54:31.0957325Z The following packages will be upgraded:
2026-12-23T05:54:31.0962256Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T05:54:31.1143950Z 3 upgraded, 9 newly installed, 0 to remove and 86 not upgraded.
2026-12-23T05:54:31.1144600Z Need to get 22.2 MB of archives.
2026-12-23T05:54:31.1145109Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T05:54:31.1145795Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [152 B]
2026-12-23T05:54:31.1293003Z Get:2 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T05:54:31.1681557Z Get:3 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T05:54:31.2273104Z Get:4 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T05:54:31.2322445Z Get:5 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T05:54:31.2625593Z Get:6 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T05:54:31.3324899Z Get:7 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T05:54:31.3342366Z Get:8 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T05:54:31.3374578Z Get:9 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T05:54:31.3430164Z Get:10 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T05:54:31.3513899Z Get:11 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T05:54:31.3555926Z Get:12 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T05:54:31.3634472Z Get:13 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T05:54:32.5974388Z Fetched 22.2 MB in 0s (84.7 MB/s)
2026-12-23T05:54:32.6583097Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T05:54:32.9693011Z (Reading database ... 
2026-12-23T05:54:32.9693604Z (Reading database ... 5%
2026-12-23T05:54:32.9693955Z (Reading database ... 10%
2026-12-23T05:54:32.9694369Z (Reading database ... 15%
2026-12-23T05:54:32.9694693Z (Reading database ... 20%
2026-12-23T05:54:32.9694976Z (Reading database ... 25%
2026-12-23T05:54:32.9695272Z (Reading database ... 30%
2026-12-23T05:54:32.9695561Z (Reading database ... 35%
2026-12-23T05:54:32.9695880Z (Reading database ... 40%
2026-12-23T05:54:32.9696132Z (Reading database ... 45%
2026-12-23T05:54:32.9696411Z (Reading database ... 50%
2026-12-23T05:54:33.5652258Z (Reading database ... 55%
2026-12-23T05:54:33.6594556Z (Reading database ... 60%
2026-12-23T05:54:33.7876066Z (Reading database ... 65%
2026-12-23T05:54:33.9668287Z (Reading database ... 70%
2026-12-23T05:54:34.1143499Z (Reading database ... 75%
2026-12-23T05:54:34.8478229Z (Reading database ... 80%
2026-12-23T05:54:35.3952164Z (Reading database ... 85%
2026-12-23T05:54:36.2024364Z (Reading database ... 90%
2026-12-23T05:54:37.1629147Z (Reading database ... 95%
2026-12-23T05:54:37.1629758Z (Reading database ... 100%
2026-12-23T05:54:37.1630631Z (Reading database ... 214573 files and directories currently installed.)
2026-12-23T05:54:37.1674696Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T05:54:37.1751137Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:54:37.2958763Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T05:54:37.3059590Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T05:54:37.3063453Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:54:37.3755478Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T05:54:37.3856610Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T05:54:37.3860008Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:54:37.3997655Z Selecting previously unselected package fonts-unifont.
2026-12-23T05:54:37.4096708Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T05:54:37.4102347Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:54:37.5031355Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T05:54:37.5132851Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T05:54:37.5238711Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:54:37.6092150Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:54:37.6591118Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:54:37.7179529Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:54:37.7194987Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:54:37.7453855Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:54:37.7469403Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:54:37.7627976Z Selecting previously unselected package xfonts-encodings.
2026-12-23T05:54:37.7728868Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T05:54:37.7732864Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:54:37.7903701Z Selecting previously unselected package xfonts-utils.
2026-12-23T05:54:37.8005522Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T05:54:37.8009454Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:54:37.8726888Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T05:54:37.8829718Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T05:54:37.8833564Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:54:37.9022678Z Selecting previously unselected package xfonts-scalable.
2026-12-23T05:54:37.9125507Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T05:54:37.9129072Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:54:37.9397784Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:54:37.9409517Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:54:37.9508577Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:54:37.9517634Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:54:37.9527623Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:54:37.9538448Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:54:37.9579514Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T05:54:37.9588471Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:54:37.9602069Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:54:37.9611975Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:54:37.9621711Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:54:37.9658721Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:54:38.0581475Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:54:38.0873172Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:54:42.3435934Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:54:42.3459822Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:54:42.3472075Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:54:43.2263765Z 
2026-12-23T05:54:43.2265230Z Running kernel seems to be up-to-date.
2026-12-23T05:54:43.2265589Z 
2026-12-23T05:54:43.2265722Z Restarting services...
2026-12-23T05:54:43.2327873Z 
2026-12-23T05:54:43.2328332Z Service restarts being deferred:
2026-12-23T05:54:43.2334326Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:54:43.2334549Z 
2026-12-23T05:54:43.2335069Z No containers need to be restarted.
2026-12-23T05:54:43.2335326Z 
2026-12-23T05:54:43.2335478Z No user sessions are running outdated binaries.
2026-12-23T05:54:43.2335688Z 
2026-12-23T05:54:43.2335919Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:54:43.9572000Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T05:54:44.2941635Z |                                                                                |   0% of 207.9 MiB
2026-12-23T05:54:44.5019366Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T05:54:44.6152714Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T05:54:44.7217956Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T05:54:44.8842242Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T05:54:45.0227077Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T05:54:45.1328745Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T05:54:45.2617776Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T05:54:45.3716106Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T05:54:45.4699000Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T05:54:45.5794085Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T05:54:47.8078697Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T05:54:47.8080156Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T05:54:48.1330642Z |                                                                                |   0% of 2.2 MiB
2026-12-23T05:54:48.1556879Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T05:54:48.1630877Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T05:54:48.1651245Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T05:54:48.1710553Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T05:54:48.1724303Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T05:54:48.1736736Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T05:54:48.1748111Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T05:54:48.1788994Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T05:54:48.1798122Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T05:54:48.1802945Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T05:54:48.2197026Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T05:54:48.2199199Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T05:54:48.5538291Z |                                                                                |   0% of 131.6 MiB
2026-12-23T05:54:48.6589438Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T05:54:48.7274892Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T05:54:48.8008076Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T05:54:48.8812289Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T05:54:48.9514677Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T05:54:49.0294715Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T05:54:49.1051226Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T05:54:49.1976533Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T05:54:49.2648237Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T05:54:49.3430590Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T05:54:50.9789353Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T05:54:50.9946484Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T05:54:50.9946847Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T05:54:50.9976407Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:50.9976747Z ##[endgroup]
2026-12-23T05:54:51.0168268Z Reading package lists...
2026-12-23T05:54:51.1790240Z Building dependency tree...
2026-12-23T05:54:51.1795465Z Reading state information...
2026-12-23T05:54:51.2650495Z Solving dependencies...
2026-12-23T05:54:51.3542836Z The following additional packages will be installed:
2026-12-23T05:54:51.3551505Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T05:54:51.3559452Z Suggested packages:
2026-12-23T05:54:51.3560102Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T05:54:51.3560665Z   fonts-arphic-uming fonts-nanum
2026-12-23T05:54:51.3689862Z The following NEW packages will be installed:
2026-12-23T05:54:51.3694756Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T05:54:51.3863323Z 0 upgraded, 4 newly installed, 0 to remove and 86 not upgraded.
2026-12-23T05:54:51.3863973Z Need to get 3607 kB of archives.
2026-12-23T05:54:51.3864461Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T05:54:51.3865014Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [152 B]
2026-12-23T05:54:51.4032073Z Get:2 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T05:54:51.4515321Z Get:3 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T05:54:51.4582178Z Get:4 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T05:54:51.4822743Z Get:5 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T05:54:51.6905436Z Fetched 3607 kB in 0s (33.2 MB/s)
2026-12-23T05:54:51.7046315Z Selecting previously unselected package poppler-data.
2026-12-23T05:54:51.7073225Z (Reading database ... 
2026-12-23T05:54:51.7073582Z (Reading database ... 5%
2026-12-23T05:54:51.7073928Z (Reading database ... 10%
2026-12-23T05:54:51.7074287Z (Reading database ... 15%
2026-12-23T05:54:51.7074611Z (Reading database ... 20%
2026-12-23T05:54:51.7074938Z (Reading database ... 25%
2026-12-23T05:54:51.7075347Z (Reading database ... 30%
2026-12-23T05:54:51.7075712Z (Reading database ... 35%
2026-12-23T05:54:51.7076046Z (Reading database ... 40%
2026-12-23T05:54:51.7076346Z (Reading database ... 45%
2026-12-23T05:54:51.7076686Z (Reading database ... 50%
2026-12-23T05:54:51.7097738Z (Reading database ... 55%
2026-12-23T05:54:51.7113597Z (Reading database ... 60%
2026-12-23T05:54:51.7129161Z (Reading database ... 65%
2026-12-23T05:54:51.7154976Z (Reading database ... 70%
2026-12-23T05:54:51.7177875Z (Reading database ... 75%
2026-12-23T05:54:51.7323062Z (Reading database ... 80%
2026-12-23T05:54:51.7480612Z (Reading database ... 85%
2026-12-23T05:54:51.7505073Z (Reading database ... 90%
2026-12-23T05:54:51.7779871Z (Reading database ... 95%
2026-12-23T05:54:51.7780451Z (Reading database ... 100%
2026-12-23T05:54:51.7780860Z (Reading database ... 214840 files and directories currently installed.)
2026-12-23T05:54:51.7822646Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T05:54:51.7828554Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T05:54:51.8486851Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T05:54:51.8592676Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T05:54:51.8601131Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:54:51.8781092Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T05:54:51.8883478Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:54:51.8887954Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:54:51.9163436Z Selecting previously unselected package poppler-utils.
2026-12-23T05:54:51.9264526Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:54:51.9270191Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:54:51.9608588Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:54:51.9621172Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T05:54:51.9660367Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:54:51.9670562Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:54:51.9683957Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:54:51.9765882Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:54:51.9778658Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:54:51.9786234Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:54:52.3010306Z 
2026-12-23T05:54:52.3011147Z Running kernel seems to be up-to-date.
2026-12-23T05:54:52.3011619Z 
2026-12-23T05:54:52.3011828Z Restarting services...
2026-12-23T05:54:52.3067344Z 
2026-12-23T05:54:52.3068543Z Service restarts being deferred:
2026-12-23T05:54:52.3069072Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:54:52.3069309Z 
2026-12-23T05:54:52.3069482Z No containers need to be restarted.
2026-12-23T05:54:52.3069633Z 
2026-12-23T05:54:52.3069791Z No user sessions are running outdated binaries.
2026-12-23T05:54:52.3069999Z 
2026-12-23T05:54:52.3070241Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:54:53.0963095Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T05:54:53.0963638Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T05:54:53.0993403Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:53.0993767Z env:
2026-12-23T05:54:53.0994038Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T05:54:53.0994347Z ##[endgroup]
2026-12-23T05:54:53.1358726Z TAP version 13
2026-12-23T05:54:53.9074031Z # Subtest: Chromium renders approved coverage
2026-12-23T05:54:53.9075851Z ok 1 - Chromium renders approved coverage
2026-12-23T05:54:53.9076391Z   ---
2026-12-23T05:54:53.9076816Z   duration_ms: 436.285388
2026-12-23T05:54:53.9077193Z   type: 'test'
2026-12-23T05:54:53.9077882Z   ...
2026-12-23T05:54:54.1449438Z # Subtest: Chromium renders unavailable coverage
2026-12-23T05:54:54.1450529Z ok 2 - Chromium renders unavailable coverage
2026-12-23T05:54:54.1451076Z   ---
2026-12-23T05:54:54.1452677Z   duration_ms: 182.681773
2026-12-23T05:54:54.1453062Z   type: 'test'
2026-12-23T05:54:54.1453282Z   ...
2026-12-23T05:54:54.1453585Z # Subtest: financial report rejects foreign site
2026-12-23T05:54:54.1453968Z ok 3 - financial report rejects foreign site
2026-12-23T05:54:54.1454256Z   ---
2026-12-23T05:54:54.1454477Z   duration_ms: 32.099097
2026-12-23T05:54:54.1454734Z   type: 'test'
2026-12-23T05:54:54.1454965Z   ...
2026-12-23T05:54:55.5936741Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T05:54:55.5937309Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T05:54:55.5937891Z   ---
2026-12-23T05:54:55.5938194Z   duration_ms: 680.842356
2026-12-23T05:54:55.5938460Z   type: 'test'
2026-12-23T05:54:55.5938677Z   ...
2026-12-23T05:54:55.5939124Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:54:55.5939962Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:54:55.5940369Z   ---
2026-12-23T05:54:55.5940575Z   duration_ms: 793.979016
2026-12-23T05:54:55.5940795Z   type: 'test'
2026-12-23T05:54:55.5941072Z   ...
2026-12-23T05:54:56.4825155Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:54:56.4825900Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:54:56.4826438Z   ---
2026-12-23T05:54:56.4826861Z   duration_ms: 856.5331
2026-12-23T05:54:56.4827329Z   type: 'test'
2026-12-23T05:54:56.4828035Z   ...
2026-12-23T05:54:56.4828452Z # Subtest: evidence report rejects foreign scope
2026-12-23T05:54:56.4828884Z ok 7 - evidence report rejects foreign scope
2026-12-23T05:54:56.4829218Z   ---
2026-12-23T05:54:56.4829480Z   duration_ms: 30.195512
2026-12-23T05:54:56.4829744Z   type: 'test'
2026-12-23T05:54:56.4829960Z   ...
2026-12-23T05:54:58.3720518Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T05:54:58.3726535Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T05:54:58.3727355Z   ---
2026-12-23T05:54:58.3728384Z   duration_ms: 612.097193
2026-12-23T05:54:58.3728756Z   type: 'test'
2026-12-23T05:54:58.3729170Z   ...
2026-12-23T05:54:58.3729665Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T05:54:58.3730381Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T05:54:58.3730879Z   ---
2026-12-23T05:54:58.3731152Z   duration_ms: 678.916106
2026-12-23T05:54:58.3731513Z   type: 'test'
2026-12-23T05:54:58.3731798Z   ...
2026-12-23T05:54:58.3732266Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T05:54:58.3732862Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T05:54:58.3733282Z   ---
2026-12-23T05:54:58.3733585Z   duration_ms: 593.922266
2026-12-23T05:54:58.3733916Z   type: 'test'
2026-12-23T05:54:58.3734183Z   ...
2026-12-23T05:55:00.4327419Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T05:55:00.4328592Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T05:55:00.4330705Z   ---
2026-12-23T05:55:00.4331206Z   duration_ms: 2062.422625
2026-12-23T05:55:00.4331727Z   type: 'test'
2026-12-23T05:55:00.4332293Z   ...
2026-12-23T05:55:02.3298322Z # Subtest: live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:55:02.3299144Z ok 12 - live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:55:02.3299558Z   ---
2026-12-23T05:55:02.3299840Z   duration_ms: 1899.213774
2026-12-23T05:55:02.3300134Z   type: 'test'
2026-12-23T05:55:02.3300346Z   ...
2026-12-23T05:55:06.4873017Z # Subtest: live guarded Chromium performance runner to client PDF
2026-12-23T05:55:06.4874249Z not ok 13 - live guarded Chromium performance runner to client PDF
2026-12-23T05:55:06.4874678Z   ---
2026-12-23T05:55:06.4875038Z   duration_ms: 4188.604183
2026-12-23T05:55:06.4875407Z   type: 'test'
2026-12-23T05:55:06.4876151Z   location: '/home/runner/work/QA-Workstation-/QA-Workstation-/scripts/check-competitive-dashboard-browser.test.mjs:185:1'
2026-12-23T05:55:06.4876679Z   failureType: 'testCodeFailure'
2026-12-23T05:55:06.4877048Z   error: |-
2026-12-23T05:55:06.4877397Z     The expression evaluated to a falsy value:
2026-12-23T05:55:06.4878096Z     
2026-12-23T05:55:06.4878356Z       assert.ok(lab.medians.ttfb>100)
2026-12-23T05:55:06.4878647Z     
2026-12-23T05:55:06.4878855Z   code: 'ERR_ASSERTION'
2026-12-23T05:55:06.4879081Z   name: 'AssertionError'
2026-12-23T05:55:06.4879361Z   expected: true
2026-12-23T05:55:06.4879976Z   actual: false
2026-12-23T05:55:06.4880229Z   operator: '=='
2026-12-23T05:55:06.4880436Z   stack: |-
2026-12-23T05:55:06.4880975Z     TestContext.<anonymous> (file:///home/runner/work/QA-Workstation-/QA-Workstation-/scripts/check-competitive-dashboard-browser.test.mjs:196:215)
2026-12-23T05:55:06.4881916Z     process.processTicksAndRejections (node:internal/process/task_queues:103:5)
2026-12-23T05:55:06.4882339Z     async Test.run (node:internal/test_runner/test:1054:7)
2026-12-23T05:55:06.4882784Z     async Test.processPendingSubtests (node:internal/test_runner/test:744:7)
2026-12-23T05:55:06.4883116Z   ...
2026-12-23T05:55:06.4998367Z 1..13
2026-12-23T05:55:06.4998956Z # tests 13
2026-12-23T05:55:06.4999218Z # suites 0
2026-12-23T05:55:06.4999503Z # pass 12
2026-12-23T05:55:06.4999826Z # fail 1
2026-12-23T05:55:06.5000094Z # cancelled 0
2026-12-23T05:55:06.5000450Z # skipped 0
2026-12-23T05:55:06.5000711Z # todo 0
2026-12-23T05:55:06.5001016Z # duration_ms 13372.516865
2026-12-23T05:55:06.5043932Z ##[error]Process completed with exit code 1.
2026-12-23T05:55:06.5180507Z Post job cleanup.
2026-12-23T05:55:06.5828123Z [command]/usr/bin/git version
2026-12-23T05:55:06.5860253Z git version 2.56.1
2026-12-23T05:55:06.5885586Z Temporarily overriding HOME='/home/runner/work/_temp/6f390d5b-4656-40ee-a86c-45f4eef30527' before making global git config changes
2026-12-23T05:55:06.5886794Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:55:06.5889760Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:55:06.5920420Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:55:06.5945285Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:55:06.6133979Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:55:06.6163212Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:55:06.6363224Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:55:06.6384253Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:55:06.6700937Z Cleaning up orphan processes
2026-12-23T05:55:06.6983184Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
