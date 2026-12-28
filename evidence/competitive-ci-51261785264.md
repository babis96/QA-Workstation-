2026-12-23T06:02:39.5698704Z Current runner version: '2.338.2'
2026-12-23T06:02:39.5719625Z ##[group]Runner Image Provisioner
2026-12-23T06:02:39.5720324Z Hosted Compute Agent
2026-12-23T06:02:39.5720806Z Version: 20261207.648
2026-12-23T06:02:39.5721257Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T06:02:39.5722114Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T06:02:39.5722621Z Worker ID: {f7506831-42e3-4c7d-91ce-304f9dc0d494}
2026-12-23T06:02:39.5723140Z Region: us-west-2
2026-12-23T06:02:39.5723570Z Cloud: AWS
2026-12-23T06:02:39.5723959Z ##[endgroup]
2026-12-23T06:02:39.5725014Z ##[group]Operating System
2026-12-23T06:02:39.5725472Z Ubuntu
2026-12-23T06:02:39.5725842Z 26.04.1
2026-12-23T06:02:39.5726228Z LTS
2026-12-23T06:02:39.5726607Z ##[endgroup]
2026-12-23T06:02:39.5726997Z ##[group]Runner Image
2026-12-23T06:02:39.5727688Z Image: ubuntu-26.04
2026-12-23T06:02:39.5728090Z Version: 20261214.36.1
2026-12-23T06:02:39.5729055Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T06:02:39.5730114Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T06:02:39.5730822Z ##[endgroup]
2026-12-23T06:02:39.5731832Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T06:02:39.5733672Z Contents: read
2026-12-23T06:02:39.5734136Z Metadata: read
2026-12-23T06:02:39.5734539Z ##[endgroup]
2026-12-23T06:02:39.5736187Z Secret source: Actions
2026-12-23T06:02:39.5736873Z Cache mode: write
2026-12-23T06:02:39.5737383Z Prepare workflow directory
2026-12-23T06:02:39.5978899Z Prepare all required actions
2026-12-23T06:02:39.6034162Z Getting action download info
2026-12-23T06:02:40.1157693Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T06:02:41.4100604Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T06:02:41.5764981Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T06:02:41.9069240Z Complete job name: dashboard
2026-12-23T06:02:41.9720635Z ##[group]Run actions/checkout@v4
2026-12-23T06:02:41.9721177Z with:
2026-12-23T06:02:41.9721444Z   persist-credentials: false
2026-12-23T06:02:41.9722089Z   repository: babis96/QA-Workstation-
2026-12-23T06:02:41.9724314Z   token: ***
2026-12-23T06:02:41.9724593Z   ssh-strict: true
2026-12-23T06:02:41.9724881Z   ssh-user: git
2026-12-23T06:02:41.9725132Z   clean: true
2026-12-23T06:02:41.9725435Z   sparse-checkout-cone-mode: true
2026-12-23T06:02:41.9725733Z   fetch-depth: 1
2026-12-23T06:02:41.9725995Z   fetch-tags: false
2026-12-23T06:02:41.9726319Z   show-progress: true
2026-12-23T06:02:41.9726573Z   lfs: false
2026-12-23T06:02:41.9726843Z   submodules: false
2026-12-23T06:02:41.9727155Z   set-safe-directory: true
2026-12-23T06:02:41.9727455Z   allow-unsafe-pr-checkout: false
2026-12-23T06:02:41.9727945Z ##[endgroup]
2026-12-23T06:02:42.0551889Z Syncing repository: babis96/QA-Workstation-
2026-12-23T06:02:42.0554222Z ##[group]Getting Git version info
2026-12-23T06:02:42.0555129Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T06:02:42.0556143Z [command]/usr/bin/git version
2026-12-23T06:02:42.0556521Z git version 2.56.1
2026-12-23T06:02:42.0557890Z ##[endgroup]
2026-12-23T06:02:42.0562340Z Temporarily overriding HOME='/home/runner/work/_temp/55e91417-940d-44ca-ada4-8d1e55fe506e' before making global git config changes
2026-12-23T06:02:42.0563135Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T06:02:42.0564014Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:02:42.0941376Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T06:02:42.0945001Z ##[group]Initializing the repository
2026-12-23T06:02:42.0949995Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:02:42.2133113Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T06:02:42.2134297Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T06:02:42.2134831Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T06:02:42.2135265Z hint: call:
2026-12-23T06:02:42.2135513Z hint:
2026-12-23T06:02:42.2135935Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T06:02:42.2136271Z hint:
2026-12-23T06:02:42.2136590Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T06:02:42.2137080Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T06:02:42.2137469Z hint:
2026-12-23T06:02:42.2137721Z hint: 	git branch -m <name>
2026-12-23T06:02:42.2138016Z hint:
2026-12-23T06:02:42.2138405Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T06:02:42.2152187Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T06:02:42.2161813Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T06:02:42.2224865Z ##[endgroup]
2026-12-23T06:02:42.2225700Z ##[group]Disabling automatic garbage collection
2026-12-23T06:02:42.2227951Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T06:02:42.2253691Z ##[endgroup]
2026-12-23T06:02:42.2254389Z ##[group]Setting up auth
2026-12-23T06:02:42.2259115Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:02:42.2284227Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:02:42.5803071Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:02:42.5828791Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:02:42.6020991Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:02:42.6045669Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:02:42.6248398Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T06:02:42.6840732Z ##[endgroup]
2026-12-23T06:02:42.6849385Z ##[group]Fetching the repository
2026-12-23T06:02:42.6851059Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +0cc14d62c60347187b10549e2834d2975e4c8038:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T06:02:43.6088190Z From https://github.com/babis96/QA-Workstation-
2026-12-23T06:02:43.6089468Z  * [new ref]         0cc14d62c60347187b10549e2834d2975e4c8038 -> origin/design/qa-competitive-advantage
2026-12-23T06:02:43.6091783Z ##[endgroup]
2026-12-23T06:02:43.6099001Z ##[group]Determining the checkout info
2026-12-23T06:02:43.6100024Z ##[endgroup]
2026-12-23T06:02:43.6100686Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T06:02:43.6154222Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T06:02:43.6178521Z ##[group]Checking out the ref
2026-12-23T06:02:43.6182603Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T06:02:43.6492292Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T06:02:43.6499670Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T06:02:43.6506887Z ##[endgroup]
2026-12-23T06:02:43.6554464Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T06:02:43.6574055Z 0cc14d62c60347187b10549e2834d2975e4c8038
2026-12-23T06:02:43.6580638Z ##[group]Removing auth
2026-12-23T06:02:43.6583858Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:02:43.6604963Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:02:43.6796460Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:02:43.6813325Z http.https://github.com/.extraheader
2026-12-23T06:02:43.6817359Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T06:02:43.6838554Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:02:43.7019432Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:02:43.7041383Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:02:43.7219599Z ##[endgroup]
2026-12-23T06:02:43.7406208Z ##[group]Run actions/setup-node@v4
2026-12-23T06:02:43.7406556Z with:
2026-12-23T06:02:43.7406781Z   node-version: 22
2026-12-23T06:02:43.7407015Z   always-auth: false
2026-12-23T06:02:43.7407286Z   check-latest: false
2026-12-23T06:02:43.7409379Z   token: ***
2026-12-23T06:02:43.7409662Z ##[endgroup]
2026-12-23T06:02:43.9905000Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T06:02:43.9910044Z (node:2370) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:02:43.9910822Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:02:43.9913448Z ##[group]Environment details
2026-12-23T06:02:47.8604514Z node: v22.24.0
2026-12-23T06:02:47.8605258Z npm: 10.9.9
2026-12-23T06:02:47.8605665Z yarn: 1.22.22
2026-12-23T06:02:47.8606403Z ##[endgroup]
2026-12-23T06:02:47.8711150Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T06:02:47.8712054Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T06:02:48.4557775Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:48.4558138Z ##[endgroup]
2026-12-23T06:02:48.5019258Z TAP version 13
2026-12-23T06:02:48.6905743Z # Subtest: missing approval never reports coverage
2026-12-23T06:02:48.6912086Z ok 1 - missing approval never reports coverage
2026-12-23T06:02:48.6912942Z   ---
2026-12-23T06:02:48.6913350Z   duration_ms: 31.625595
2026-12-23T06:02:48.6913753Z   type: 'test'
2026-12-23T06:02:48.6914116Z   ...
2026-12-23T06:02:48.6914594Z # Subtest: approved scope retains missing requirements
2026-12-23T06:02:48.6915231Z ok 2 - approved scope retains missing requirements
2026-12-23T06:02:48.6915649Z   ---
2026-12-23T06:02:48.6915964Z   duration_ms: 34.687303
2026-12-23T06:02:48.6916391Z   type: 'test'
2026-12-23T06:02:48.6916832Z   ...
2026-12-23T06:02:48.6917418Z # Subtest: wrong run fails closed
2026-12-23T06:02:48.6918694Z ok 3 - wrong run fails closed
2026-12-23T06:02:48.6919832Z   ---
2026-12-23T06:02:48.6920693Z   duration_ms: 30.413542
2026-12-23T06:02:48.6921163Z   type: 'test'
2026-12-23T06:02:48.6921722Z   ...
2026-12-23T06:02:48.6922197Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T06:02:48.6922769Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T06:02:48.6923193Z   ---
2026-12-23T06:02:48.6923453Z   duration_ms: 30.81714
2026-12-23T06:02:48.6923840Z   type: 'test'
2026-12-23T06:02:48.6924118Z   ...
2026-12-23T06:02:48.6924983Z # Subtest: out of scope fails closed
2026-12-23T06:02:48.6925492Z ok 5 - out of scope fails closed
2026-12-23T06:02:48.6925950Z   ---
2026-12-23T06:02:48.6926304Z   duration_ms: 29.998284
2026-12-23T06:02:48.6926598Z   type: 'test'
2026-12-23T06:02:48.6926928Z   ...
2026-12-23T06:02:48.6970213Z 1..5
2026-12-23T06:02:48.6970621Z # tests 5
2026-12-23T06:02:48.6971248Z # suites 0
2026-12-23T06:02:48.6972038Z # pass 5
2026-12-23T06:02:48.6972358Z # fail 0
2026-12-23T06:02:48.6972583Z # cancelled 0
2026-12-23T06:02:48.6972820Z # skipped 0
2026-12-23T06:02:48.6973037Z # todo 0
2026-12-23T06:02:48.6973300Z # duration_ms 206.713889
2026-12-23T06:02:48.7040907Z ##[group]Run npm ci --ignore-scripts
2026-12-23T06:02:48.7041244Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T06:02:48.7069874Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:48.7070239Z ##[endgroup]
2026-12-23T06:02:50.6732355Z 
2026-12-23T06:02:50.6733514Z added 5 packages, and audited 6 packages in 2s
2026-12-23T06:02:50.6736759Z 
2026-12-23T06:02:50.6737067Z found 0 vulnerabilities
2026-12-23T06:02:50.6930456Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T06:02:50.6930920Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T06:02:50.6961435Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:50.6961947Z ##[endgroup]
2026-12-23T06:02:51.2155239Z Installing dependencies...
2026-12-23T06:02:51.2233129Z Switching to root user to install dependencies...
2026-12-23T06:02:51.3838889Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [152 B]
2026-12-23T06:02:51.4428988Z Hit:2 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T06:02:51.4456483Z Get:3 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T06:02:51.4838730Z Get:4 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T06:02:51.5152572Z Get:5 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T06:02:51.5168230Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T06:02:51.5695891Z Get:7 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T06:02:51.5929913Z Get:8 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T06:02:51.5976031Z Get:9 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T06:02:51.6037200Z Get:22 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T06:02:51.6085906Z Get:10 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T06:02:51.6137135Z Get:11 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T06:02:51.6259247Z Get:12 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T06:02:51.6297108Z Get:13 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T06:02:51.6324572Z Get:14 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T06:02:51.6353322Z Get:15 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T06:02:51.6454659Z Get:16 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T06:02:51.6501746Z Get:17 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T06:02:51.6584466Z Get:18 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T06:02:51.6620637Z Get:19 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T06:02:51.6667561Z Get:20 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T06:02:51.6686047Z Get:23 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T06:02:51.6702360Z Get:21 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T06:03:04.0875545Z Fetched 6229 kB in 1s (11.0 MB/s)
2026-12-23T06:03:04.8097441Z Reading package lists...
2026-12-23T06:03:04.8322029Z Reading package lists...
2026-12-23T06:03:05.0066113Z Building dependency tree...
2026-12-23T06:03:05.0072971Z Reading state information...
2026-12-23T06:03:05.0418071Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T06:03:05.0418869Z libasound2t64 set to manually installed.
2026-12-23T06:03:05.0419711Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:03:05.0420259Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T06:03:05.0420806Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:03:05.0422065Z libatk1.0-0t64 set to manually installed.
2026-12-23T06:03:05.0422659Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:03:05.0423255Z libatspi2.0-0t64 set to manually installed.
2026-12-23T06:03:05.0423713Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T06:03:05.0424180Z libcairo2 set to manually installed.
2026-12-23T06:03:05.0424671Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T06:03:05.0425189Z libcups2t64 set to manually installed.
2026-12-23T06:03:05.0425702Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T06:03:05.0426169Z libdbus-1-3 set to manually installed.
2026-12-23T06:03:05.0426678Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T06:03:05.0427164Z libdrm2 set to manually installed.
2026-12-23T06:03:05.0427655Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T06:03:05.0428165Z libgbm1 set to manually installed.
2026-12-23T06:03:05.0428646Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T06:03:05.0429147Z libglib2.0-0t64 set to manually installed.
2026-12-23T06:03:05.0429646Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T06:03:05.0430067Z libnspr4 set to manually installed.
2026-12-23T06:03:05.0430588Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T06:03:05.0431039Z libnss3 set to manually installed.
2026-12-23T06:03:05.0431722Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T06:03:05.0432203Z libx11-6 set to manually installed.
2026-12-23T06:03:05.0432648Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T06:03:05.0433351Z libxcb1 set to manually installed.
2026-12-23T06:03:05.0433817Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T06:03:05.0434307Z libxcomposite1 set to manually installed.
2026-12-23T06:03:05.0434802Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T06:03:05.0435255Z libxdamage1 set to manually installed.
2026-12-23T06:03:05.0435721Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T06:03:05.0436152Z libxext6 set to manually installed.
2026-12-23T06:03:05.0436553Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T06:03:05.0437033Z libxfixes3 set to manually installed.
2026-12-23T06:03:05.0437484Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T06:03:05.0437900Z libxkbcommon0 set to manually installed.
2026-12-23T06:03:05.0438388Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T06:03:05.0438831Z libxrandr2 set to manually installed.
2026-12-23T06:03:05.0439320Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T06:03:05.0439851Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T06:03:05.0440452Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T06:03:05.0440923Z libfontconfig1 set to manually installed.
2026-12-23T06:03:05.0441829Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T06:03:05.0442384Z libfreetype6 set to manually installed.
2026-12-23T06:03:05.0442874Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T06:03:05.0443427Z fonts-liberation set to manually installed.
2026-12-23T06:03:05.0967728Z Solving dependencies...
2026-12-23T06:03:05.1868818Z The following additional packages will be installed:
2026-12-23T06:03:05.1877276Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T06:03:05.1884367Z Recommended packages:
2026-12-23T06:03:05.1884802Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T06:03:05.4020724Z The following NEW packages will be installed:
2026-12-23T06:03:05.4021262Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T06:03:05.4032144Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T06:03:05.4032584Z   xfonts-utils
2026-12-23T06:03:05.4039031Z The following packages will be upgraded:
2026-12-23T06:03:05.4043898Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T06:03:05.4212765Z 3 upgraded, 9 newly installed, 0 to remove and 86 not upgraded.
2026-12-23T06:03:05.4213198Z Need to get 22.2 MB of archives.
2026-12-23T06:03:05.4213577Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T06:03:05.4214109Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [152 B]
2026-12-23T06:03:05.4359530Z Get:2 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T06:03:05.4915472Z Get:3 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T06:03:05.5828324Z Get:4 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T06:03:05.5864125Z Get:5 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T06:03:05.6543825Z Get:6 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T06:03:06.1597093Z Get:7 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T06:03:06.1627307Z Get:8 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T06:03:06.1662349Z Get:9 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T06:03:06.1718251Z Get:10 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T06:03:06.1777200Z Get:11 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T06:03:06.1821890Z Get:12 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T06:03:06.2142872Z Get:13 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T06:03:07.2158036Z Fetched 22.2 MB in 1s (27.5 MB/s)
2026-12-23T06:03:07.2767613Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T06:03:07.8299014Z (Reading database ... 
2026-12-23T06:03:07.8299711Z (Reading database ... 5%
2026-12-23T06:03:07.8300118Z (Reading database ... 10%
2026-12-23T06:03:07.8300374Z (Reading database ... 15%
2026-12-23T06:03:07.8300721Z (Reading database ... 20%
2026-12-23T06:03:07.8300978Z (Reading database ... 25%
2026-12-23T06:03:07.8301272Z (Reading database ... 30%
2026-12-23T06:03:07.8301746Z (Reading database ... 35%
2026-12-23T06:03:07.8301996Z (Reading database ... 40%
2026-12-23T06:03:07.8302296Z (Reading database ... 45%
2026-12-23T06:03:07.8302602Z (Reading database ... 50%
2026-12-23T06:03:08.4759136Z (Reading database ... 55%
2026-12-23T06:03:08.5400730Z (Reading database ... 60%
2026-12-23T06:03:08.6529187Z (Reading database ... 65%
2026-12-23T06:03:08.7840854Z (Reading database ... 70%
2026-12-23T06:03:08.9118748Z (Reading database ... 75%
2026-12-23T06:03:10.1842154Z (Reading database ... 80%
2026-12-23T06:03:12.0354708Z (Reading database ... 85%
2026-12-23T06:03:12.8143145Z (Reading database ... 90%
2026-12-23T06:03:14.4643847Z (Reading database ... 95%
2026-12-23T06:03:14.4644471Z (Reading database ... 100%
2026-12-23T06:03:14.4645085Z (Reading database ... 214573 files and directories currently installed.)
2026-12-23T06:03:14.4686427Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T06:03:14.4770429Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T06:03:14.6447787Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T06:03:14.6553397Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T06:03:14.6558994Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T06:03:14.7322848Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T06:03:14.7423989Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T06:03:14.7427375Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T06:03:14.7574731Z Selecting previously unselected package fonts-unifont.
2026-12-23T06:03:14.7673486Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T06:03:14.7678273Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T06:03:14.8662822Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T06:03:14.8767042Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T06:03:14.8880647Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T06:03:14.9768461Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:03:15.0107880Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:03:15.0712255Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:03:15.0727536Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:03:15.1003975Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:03:15.1019581Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:03:15.1195460Z Selecting previously unselected package xfonts-encodings.
2026-12-23T06:03:15.1297512Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T06:03:15.1303419Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T06:03:15.1486298Z Selecting previously unselected package xfonts-utils.
2026-12-23T06:03:15.1587243Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T06:03:15.1591808Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T06:03:15.3392410Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T06:03:15.3493363Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T06:03:15.3497939Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T06:03:15.3703369Z Selecting previously unselected package xfonts-scalable.
2026-12-23T06:03:15.3805698Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T06:03:15.3809396Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T06:03:15.4100244Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:03:15.4113140Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T06:03:15.4217559Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T06:03:15.4228073Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T06:03:15.4238704Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T06:03:15.4249706Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T06:03:15.4289775Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T06:03:15.4299591Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:03:15.4310374Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:03:15.4319961Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T06:03:15.4329620Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T06:03:15.4369356Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T06:03:15.6303223Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T06:03:15.6590029Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T06:03:22.5234553Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T06:03:22.5258601Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T06:03:22.5271371Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T06:03:23.4926377Z 
2026-12-23T06:03:23.4927468Z Running kernel seems to be up-to-date.
2026-12-23T06:03:23.4927818Z 
2026-12-23T06:03:23.4927948Z Restarting services...
2026-12-23T06:03:23.4991129Z 
2026-12-23T06:03:23.4992088Z Service restarts being deferred:
2026-12-23T06:03:23.4994525Z  systemctl restart hosted-compute-agent.service
2026-12-23T06:03:23.4994778Z 
2026-12-23T06:03:23.4995264Z No containers need to be restarted.
2026-12-23T06:03:23.4995455Z 
2026-12-23T06:03:23.5022522Z No user sessions are running outdated binaries.
2026-12-23T06:03:23.5022835Z 
2026-12-23T06:03:23.5023087Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T06:03:24.3226484Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T06:03:24.6719701Z |                                                                                |   0% of 207.9 MiB
2026-12-23T06:03:24.8527535Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T06:03:24.9025113Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T06:03:24.9404061Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T06:03:25.0068701Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T06:03:25.0537341Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T06:03:25.0892860Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T06:03:25.1366653Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T06:03:25.1848138Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T06:03:25.2337557Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T06:03:25.2864046Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T06:03:27.5158919Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T06:03:27.5160746Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T06:03:27.9393217Z |                                                                                |   0% of 2.2 MiB
2026-12-23T06:03:27.9897923Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T06:03:28.0143676Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T06:03:28.0300212Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T06:03:28.0384750Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T06:03:28.0461138Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T06:03:28.0527519Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T06:03:28.0582057Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T06:03:28.0628748Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T06:03:28.0667514Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T06:03:28.0707367Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T06:03:28.1125494Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T06:03:28.1127061Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T06:03:28.4605724Z |                                                                                |   0% of 131.6 MiB
2026-12-23T06:03:28.5656723Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T06:03:28.6237088Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T06:03:28.7407347Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T06:03:28.8087593Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T06:03:28.8740811Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T06:03:28.9490753Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T06:03:29.0114354Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T06:03:29.0768347Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T06:03:29.1398170Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T06:03:29.2174233Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T06:03:30.8523476Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T06:03:30.8692119Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T06:03:30.8692576Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T06:03:30.8723749Z shell: /usr/bin/bash -e {0}
2026-12-23T06:03:30.8724052Z ##[endgroup]
2026-12-23T06:03:30.8914279Z Reading package lists...
2026-12-23T06:03:31.0834901Z Building dependency tree...
2026-12-23T06:03:31.0841347Z Reading state information...
2026-12-23T06:03:31.1772790Z Solving dependencies...
2026-12-23T06:03:31.2661960Z The following additional packages will be installed:
2026-12-23T06:03:31.2668493Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T06:03:31.2674552Z Suggested packages:
2026-12-23T06:03:31.2675113Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T06:03:31.2676308Z   fonts-arphic-uming fonts-nanum
2026-12-23T06:03:31.2808085Z The following NEW packages will be installed:
2026-12-23T06:03:31.2812638Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T06:03:31.2977913Z 0 upgraded, 4 newly installed, 0 to remove and 86 not upgraded.
2026-12-23T06:03:31.2978465Z Need to get 3607 kB of archives.
2026-12-23T06:03:31.2979123Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T06:03:31.2979774Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [152 B]
2026-12-23T06:03:31.3142493Z Get:2 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T06:03:31.3367419Z Get:3 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T06:03:31.3423489Z Get:4 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T06:03:31.3546561Z Get:5 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T06:03:31.5723429Z Fetched 3607 kB in 0s (52.9 MB/s)
2026-12-23T06:03:31.5884059Z Selecting previously unselected package poppler-data.
2026-12-23T06:03:31.5895562Z (Reading database ... 
2026-12-23T06:03:31.5896010Z (Reading database ... 5%
2026-12-23T06:03:31.5896439Z (Reading database ... 10%
2026-12-23T06:03:31.5896955Z (Reading database ... 15%
2026-12-23T06:03:31.5897353Z (Reading database ... 20%
2026-12-23T06:03:31.5897661Z (Reading database ... 25%
2026-12-23T06:03:31.5897997Z (Reading database ... 30%
2026-12-23T06:03:31.5898300Z (Reading database ... 35%
2026-12-23T06:03:31.5898597Z (Reading database ... 40%
2026-12-23T06:03:31.5898854Z (Reading database ... 45%
2026-12-23T06:03:31.5899103Z (Reading database ... 50%
2026-12-23T06:03:31.5919768Z (Reading database ... 55%
2026-12-23T06:03:31.5935290Z (Reading database ... 60%
2026-12-23T06:03:31.5951901Z (Reading database ... 65%
2026-12-23T06:03:31.5979454Z (Reading database ... 70%
2026-12-23T06:03:31.6003725Z (Reading database ... 75%
2026-12-23T06:03:31.6160654Z (Reading database ... 80%
2026-12-23T06:03:31.6325608Z (Reading database ... 85%
2026-12-23T06:03:31.6347976Z (Reading database ... 90%
2026-12-23T06:03:31.6638830Z (Reading database ... 95%
2026-12-23T06:03:31.6639361Z (Reading database ... 100%
2026-12-23T06:03:31.6640064Z (Reading database ... 214840 files and directories currently installed.)
2026-12-23T06:03:31.6687609Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T06:03:31.6693249Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T06:03:31.7385672Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T06:03:31.7494166Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T06:03:31.7502960Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T06:03:31.7694395Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T06:03:31.7801938Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T06:03:31.7806103Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T06:03:31.8111852Z Selecting previously unselected package poppler-utils.
2026-12-23T06:03:31.8214635Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T06:03:31.8219271Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T06:03:31.9208478Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T06:03:31.9221216Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T06:03:31.9260720Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T06:03:31.9270553Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T06:03:31.9284693Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T06:03:31.9389203Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T06:03:31.9404358Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T06:03:31.9414832Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T06:03:32.2739833Z 
2026-12-23T06:03:32.2740545Z Running kernel seems to be up-to-date.
2026-12-23T06:03:32.2740843Z 
2026-12-23T06:03:32.2741067Z Restarting services...
2026-12-23T06:03:32.2803337Z 
2026-12-23T06:03:32.2804164Z Service restarts being deferred:
2026-12-23T06:03:32.2804577Z  systemctl restart hosted-compute-agent.service
2026-12-23T06:03:32.2804824Z 
2026-12-23T06:03:32.2805166Z No containers need to be restarted.
2026-12-23T06:03:32.2805398Z 
2026-12-23T06:03:32.2805611Z No user sessions are running outdated binaries.
2026-12-23T06:03:32.2805843Z 
2026-12-23T06:03:32.2806058Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T06:03:33.1655040Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T06:03:33.1655544Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T06:03:33.1685530Z shell: /usr/bin/bash -e {0}
2026-12-23T06:03:33.1685810Z env:
2026-12-23T06:03:33.1686157Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T06:03:33.1686490Z ##[endgroup]
2026-12-23T06:03:33.2052888Z TAP version 13
2026-12-23T06:03:34.0708083Z # Subtest: Chromium renders approved coverage
2026-12-23T06:03:34.0710951Z ok 1 - Chromium renders approved coverage
2026-12-23T06:03:34.0711947Z   ---
2026-12-23T06:03:34.0712376Z   duration_ms: 539.311055
2026-12-23T06:03:34.0713303Z   type: 'test'
2026-12-23T06:03:34.0713593Z   ...
2026-12-23T06:03:34.3227455Z # Subtest: Chromium renders unavailable coverage
2026-12-23T06:03:34.3228093Z ok 2 - Chromium renders unavailable coverage
2026-12-23T06:03:34.3228512Z   ---
2026-12-23T06:03:34.3228911Z   duration_ms: 191.355584
2026-12-23T06:03:34.3229161Z   type: 'test'
2026-12-23T06:03:34.3229407Z   ...
2026-12-23T06:03:34.3229715Z # Subtest: financial report rejects foreign site
2026-12-23T06:03:34.3230067Z ok 3 - financial report rejects foreign site
2026-12-23T06:03:34.3230407Z   ---
2026-12-23T06:03:34.3230642Z   duration_ms: 31.105072
2026-12-23T06:03:34.3230915Z   type: 'test'
2026-12-23T06:03:34.3231157Z   ...
2026-12-23T06:03:35.7935310Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T06:03:35.7936256Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T06:03:35.7936901Z   ---
2026-12-23T06:03:35.7937214Z   duration_ms: 695.608546
2026-12-23T06:03:35.7937536Z   type: 'test'
2026-12-23T06:03:35.7937837Z   ...
2026-12-23T06:03:35.7938425Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T06:03:35.7939769Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T06:03:35.7940372Z   ---
2026-12-23T06:03:35.7940652Z   duration_ms: 806.523483
2026-12-23T06:03:35.7941007Z   type: 'test'
2026-12-23T06:03:35.7941444Z   ...
2026-12-23T06:03:36.7276977Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T06:03:36.7277692Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T06:03:36.7278314Z   ---
2026-12-23T06:03:36.7278602Z   duration_ms: 903.008364
2026-12-23T06:03:36.7278944Z   type: 'test'
2026-12-23T06:03:36.7279214Z   ...
2026-12-23T06:03:36.7279567Z # Subtest: evidence report rejects foreign scope
2026-12-23T06:03:36.7280074Z ok 7 - evidence report rejects foreign scope
2026-12-23T06:03:36.7280414Z   ---
2026-12-23T06:03:36.7280719Z   duration_ms: 30.260115
2026-12-23T06:03:36.7281019Z   type: 'test'
2026-12-23T06:03:36.7281277Z   ...
2026-12-23T06:03:38.6981427Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T06:03:38.6983073Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T06:03:38.6983774Z   ---
2026-12-23T06:03:38.6984176Z   duration_ms: 646.560845
2026-12-23T06:03:38.6994138Z   type: 'test'
2026-12-23T06:03:38.6994692Z   ...
2026-12-23T06:03:38.6995408Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T06:03:38.6996272Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T06:03:38.6996780Z   ---
2026-12-23T06:03:38.6997182Z   duration_ms: 712.008401
2026-12-23T06:03:38.6997579Z   type: 'test'
2026-12-23T06:03:38.6997926Z   ...
2026-12-23T06:03:38.6998475Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T06:03:38.6999197Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T06:03:38.6999727Z   ---
2026-12-23T06:03:38.7000094Z   duration_ms: 604.959326
2026-12-23T06:03:38.7000506Z   type: 'test'
2026-12-23T06:03:38.7000855Z   ...
2026-12-23T06:03:40.6506854Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T06:03:40.6507639Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T06:03:40.6509311Z   ---
2026-12-23T06:03:40.6509763Z   duration_ms: 1959.378143
2026-12-23T06:03:40.6510285Z   type: 'test'
2026-12-23T06:03:40.6510561Z   ...
2026-12-23T06:03:42.5938815Z # Subtest: live reserved Chromium accessibility runner reaches private PDF
2026-12-23T06:03:42.5939630Z ok 12 - live reserved Chromium accessibility runner reaches private PDF
2026-12-23T06:03:42.5939980Z   ---
2026-12-23T06:03:42.5940269Z   duration_ms: 1940.254734
2026-12-23T06:03:42.5940537Z   type: 'test'
2026-12-23T06:03:42.5941022Z   ...
2026-12-23T06:03:47.9673450Z # (node:3069) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:03:47.9674240Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:03:47.9676681Z # Subtest: live guarded Chromium performance runner to client PDF
2026-12-23T06:03:47.9677377Z ok 13 - live guarded Chromium performance runner to client PDF
2026-12-23T06:03:47.9677826Z   ---
2026-12-23T06:03:47.9678110Z   duration_ms: 5374.226327
2026-12-23T06:03:47.9678432Z   type: 'test'
2026-12-23T06:03:47.9678723Z   ...
2026-12-23T06:03:57.4467128Z # Subtest: live reserved desktop/mobile visual discrepancies to client PDF
2026-12-23T06:03:57.4468859Z not ok 14 - live reserved desktop/mobile visual discrepancies to client PDF
2026-12-23T06:03:57.4469366Z   ---
2026-12-23T06:03:57.4469639Z   duration_ms: 9512.044866
2026-12-23T06:03:57.4469954Z   type: 'test'
2026-12-23T06:03:57.4470522Z   location: '/home/runner/work/QA-Workstation-/QA-Workstation-/scripts/check-competitive-dashboard-browser.test.mjs:203:1'
2026-12-23T06:03:57.4471128Z   failureType: 'testCodeFailure'
2026-12-23T06:03:57.4471637Z   error: |-
2026-12-23T06:03:57.4472454Z     Command failed: /opt/hostedtoolcache/node/22.24.0/x64/bin/node /home/runner/work/QA-Workstation-/QA-Workstation-/scripts/discover-site.mjs http://127.0.0.1:36039 --competitive-json --execute-journey browse
2026-12-23T06:03:57.4473717Z     (node:4750) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:03:57.4474300Z     (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:03:57.4474736Z     node:internal/modules/run_main:123
2026-12-23T06:03:57.4475078Z         triggerUncaughtException(
2026-12-23T06:03:57.4475360Z         ^
2026-12-23T06:03:57.4475688Z     
2026-12-23T06:03:57.4476005Z     locator.selectOption: Timeout 8000ms exceeded.
2026-12-23T06:03:57.4476349Z     Call log:
2026-12-23T06:03:57.4476658Z       - waiting for locator('select[name=filter]')
2026-12-23T06:03:57.4476989Z     
2026-12-23T06:03:57.4477520Z         at execute (/home/runner/work/QA-Workstation-/QA-Workstation-/scripts/discover-site.mjs:190:77)
2026-12-23T06:03:57.4478188Z         at async runReservedClient (/home/runner/work/QA-Workstation-/QA-Workstation-/lib/client-scheduler.cjs:116:38)
2026-12-23T06:03:57.4478914Z         at async file:///home/runner/work/QA-Workstation-/QA-Workstation-/scripts/discover-site.mjs:92:15 {
2026-12-23T06:03:57.4479468Z       log: [ "  - waiting for locator('select[name=filter]')" ],
2026-12-23T06:03:57.4479838Z       name: 'TimeoutError'
2026-12-23T06:03:57.4480123Z     }
2026-12-23T06:03:57.4480355Z     
2026-12-23T06:03:57.4480637Z     Node.js v22.24.0
2026-12-23T06:03:57.4480931Z     
2026-12-23T06:03:57.4481196Z   code: 1
2026-12-23T06:03:57.4481596Z   stack: |-
2026-12-23T06:03:57.4482066Z     execute (/home/runner/work/QA-Workstation-/QA-Workstation-/scripts/discover-site.mjs:190:77)
2026-12-23T06:03:57.4482788Z     async runReservedClient (/home/runner/work/QA-Workstation-/QA-Workstation-/lib/client-scheduler.cjs:116:38)
2026-12-23T06:03:57.4483445Z     async file:///home/runner/work/QA-Workstation-/QA-Workstation-/scripts/discover-site.mjs:92:15 {
2026-12-23T06:03:57.4483956Z     genericNodeError (node:internal/errors:983:15)
2026-12-23T06:03:57.4580868Z     wrappedFn (node:internal/errors:537:14)
2026-12-23T06:03:57.4582236Z     ChildProcess.exithandler (node:child_process:417:12)
2026-12-23T06:03:57.4582761Z     ChildProcess.emit (node:events:519:28)
2026-12-23T06:03:57.4583222Z     maybeClose (node:internal/child_process:1101:16)
2026-12-23T06:03:57.4583880Z     ChildProcess._handle.onexit (node:internal/child_process:304:5)
2026-12-23T06:03:57.4584480Z     Process.callbackTrampoline (node:internal/async_hooks:130:17)
2026-12-23T06:03:57.4584985Z   ...
2026-12-23T06:03:57.4585264Z 1..14
2026-12-23T06:03:57.4585533Z # tests 14
2026-12-23T06:03:57.4585860Z # suites 0
2026-12-23T06:03:57.4586137Z # pass 13
2026-12-23T06:03:57.4586376Z # fail 1
2026-12-23T06:03:57.4586725Z # cancelled 0
2026-12-23T06:03:57.4587004Z # skipped 0
2026-12-23T06:03:57.4587338Z # todo 0
2026-12-23T06:03:57.4599510Z # duration_ms 24261.778943
2026-12-23T06:03:57.4630315Z ##[error]Process completed with exit code 1.
2026-12-23T06:03:57.4772624Z Post job cleanup.
2026-12-23T06:03:57.5462951Z [command]/usr/bin/git version
2026-12-23T06:03:57.5493340Z git version 2.56.1
2026-12-23T06:03:57.5517560Z Temporarily overriding HOME='/home/runner/work/_temp/bd0c2639-a8ac-454e-8576-27a04e95130e' before making global git config changes
2026-12-23T06:03:57.5518561Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T06:03:57.5521463Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:03:57.5550861Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:03:57.5574494Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:03:57.5769809Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:03:57.5805738Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:03:57.6011784Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:03:57.6035451Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:03:57.6379400Z Cleaning up orphan processes
2026-12-23T06:03:57.6665576Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
