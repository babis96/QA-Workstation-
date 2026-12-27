2026-12-23T04:49:02.6457613Z Current runner version: '2.338.2'
2026-12-23T04:49:02.6497502Z ##[group]Runner Image Provisioner
2026-12-23T04:49:02.6498300Z Hosted Compute Agent
2026-12-23T04:49:02.6498847Z Version: 20261207.648
2026-12-23T04:49:02.6499500Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T04:49:02.6500200Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T04:49:02.6500886Z Worker ID: {3232a621-1c03-44a9-bb5d-9b806b20fa3f}
2026-12-23T04:49:02.6501649Z Region: eastus
2026-12-23T04:49:02.6502195Z Cloud: Azure
2026-12-23T04:49:02.6503000Z ##[endgroup]
2026-12-23T04:49:02.6504655Z ##[group]Operating System
2026-12-23T04:49:02.6505383Z Ubuntu
2026-12-23T04:49:02.6505918Z 26.04.1
2026-12-23T04:49:02.6506487Z LTS
2026-12-23T04:49:02.6507004Z ##[endgroup]
2026-12-23T04:49:02.6507539Z ##[group]Runner Image
2026-12-23T04:49:02.6508442Z Image: ubuntu-26.04
2026-12-23T04:49:02.6509093Z Version: 20261214.36.1
2026-12-23T04:49:02.6510244Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T04:49:02.6511804Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T04:49:02.6513079Z ##[endgroup]
2026-12-23T04:49:02.6514442Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T04:49:02.6516908Z Contents: read
2026-12-23T04:49:02.6517908Z Metadata: read
2026-12-23T04:49:02.6518849Z ##[endgroup]
2026-12-23T04:49:02.6521553Z Secret source: Actions
2026-12-23T04:49:02.6522451Z Cache mode: write
2026-12-23T04:49:02.6524314Z Prepare workflow directory
2026-12-23T04:49:02.6961471Z Prepare all required actions
2026-12-23T04:49:02.7058909Z Getting action download info
2026-12-23T04:49:03.0210136Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T04:49:03.1270121Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T04:49:03.2235612Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T04:49:03.3920165Z Complete job name: dashboard
2026-12-23T04:49:03.4849571Z ##[group]Run actions/checkout@v4
2026-12-23T04:49:03.4850534Z with:
2026-12-23T04:49:03.4851166Z   persist-credentials: false
2026-12-23T04:49:03.4851930Z   repository: babis96/QA-Workstation-
2026-12-23T04:49:03.4856834Z   token: ***
2026-12-23T04:49:03.4857461Z   ssh-strict: true
2026-12-23T04:49:03.4858068Z   ssh-user: git
2026-12-23T04:49:03.4858648Z   clean: true
2026-12-23T04:49:03.4859292Z   sparse-checkout-cone-mode: true
2026-12-23T04:49:03.4860017Z   fetch-depth: 1
2026-12-23T04:49:03.4860655Z   fetch-tags: false
2026-12-23T04:49:03.4861284Z   show-progress: true
2026-12-23T04:49:03.4861893Z   lfs: false
2026-12-23T04:49:03.4862474Z   submodules: false
2026-12-23T04:49:03.4863279Z   set-safe-directory: true
2026-12-23T04:49:03.4863956Z   allow-unsafe-pr-checkout: false
2026-12-23T04:49:03.4864891Z ##[endgroup]
2026-12-23T04:49:03.5830370Z Syncing repository: babis96/QA-Workstation-
2026-12-23T04:49:03.5833038Z ##[group]Getting Git version info
2026-12-23T04:49:03.5834261Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:49:03.5835649Z [command]/usr/bin/git version
2026-12-23T04:49:03.5836348Z git version 2.56.1
2026-12-23T04:49:03.5862407Z ##[endgroup]
2026-12-23T04:49:03.5870295Z Temporarily overriding HOME='/home/runner/work/_temp/9bed801e-5ff5-437d-9556-cc83f7b7e3bb' before making global git config changes
2026-12-23T04:49:03.5872904Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:49:03.5876018Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:49:03.5939659Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:49:03.5943034Z ##[group]Initializing the repository
2026-12-23T04:49:03.5948103Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:49:03.6038407Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T04:49:03.6040364Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T04:49:03.6041404Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T04:49:03.6042472Z hint: call:
2026-12-23T04:49:03.6043356Z hint:
2026-12-23T04:49:03.6044023Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T04:49:03.6044814Z hint:
2026-12-23T04:49:03.6045508Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T04:49:03.6046589Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T04:49:03.6047453Z hint:
2026-12-23T04:49:03.6047964Z hint: 	git branch -m <name>
2026-12-23T04:49:03.6048540Z hint:
2026-12-23T04:49:03.6049334Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T04:49:03.6051687Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T04:49:03.6061818Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T04:49:03.6147384Z ##[endgroup]
2026-12-23T04:49:03.6149515Z ##[group]Disabling automatic garbage collection
2026-12-23T04:49:03.6151116Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T04:49:03.6187620Z ##[endgroup]
2026-12-23T04:49:03.6197108Z ##[group]Setting up auth
2026-12-23T04:49:03.6198854Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:49:03.6239049Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:49:03.6696572Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:49:03.6747508Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:49:03.6980607Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:49:03.7037317Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:49:03.7221808Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T04:49:03.7261008Z ##[endgroup]
2026-12-23T04:49:03.7262948Z ##[group]Fetching the repository
2026-12-23T04:49:03.7271472Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +f5198f884682966a7f4417cda87ea2e856f121a0:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:49:04.0637910Z From https://github.com/babis96/QA-Workstation-
2026-12-23T04:49:04.0640620Z  * [new ref]         f5198f884682966a7f4417cda87ea2e856f121a0 -> origin/design/qa-competitive-advantage
2026-12-23T04:49:04.0645658Z ##[endgroup]
2026-12-23T04:49:04.0647575Z ##[group]Determining the checkout info
2026-12-23T04:49:04.0649343Z ##[endgroup]
2026-12-23T04:49:04.0650257Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T04:49:04.0700230Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T04:49:04.0727801Z ##[group]Checking out the ref
2026-12-23T04:49:04.0740456Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:49:04.0991418Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T04:49:04.0997017Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T04:49:04.1003279Z ##[endgroup]
2026-12-23T04:49:04.1038896Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T04:49:04.1058639Z f5198f884682966a7f4417cda87ea2e856f121a0
2026-12-23T04:49:04.1071168Z ##[group]Removing auth
2026-12-23T04:49:04.1073677Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:49:04.1102355Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:49:04.1314368Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:49:04.1331172Z http.https://github.com/.extraheader
2026-12-23T04:49:04.1337692Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T04:49:04.1366492Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:49:04.1568130Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:49:04.1592279Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:49:04.1792588Z ##[endgroup]
2026-12-23T04:49:04.2106079Z ##[group]Run actions/setup-node@v4
2026-12-23T04:49:04.2107180Z with:
2026-12-23T04:49:04.2108045Z   node-version: 22
2026-12-23T04:49:04.2108956Z   always-auth: false
2026-12-23T04:49:04.2109940Z   check-latest: false
2026-12-23T04:49:04.2118267Z   token: ***
2026-12-23T04:49:04.2119142Z ##[endgroup]
2026-12-23T04:49:04.3513649Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T04:49:04.3516447Z (node:2184) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:49:04.3519525Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:49:04.3521589Z ##[group]Environment details
2026-12-23T04:49:04.7128790Z node: v22.24.0
2026-12-23T04:49:04.7130328Z npm: 10.9.9
2026-12-23T04:49:04.7131894Z yarn: 1.22.22
2026-12-23T04:49:04.7135240Z ##[endgroup]
2026-12-23T04:49:04.7288587Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T04:49:04.7290538Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T04:49:04.7327747Z shell: /usr/bin/bash -e {0}
2026-12-23T04:49:04.7328780Z ##[endgroup]
2026-12-23T04:49:04.7878700Z TAP version 13
2026-12-23T04:49:05.0010002Z # Subtest: missing approval never reports coverage
2026-12-23T04:49:05.0015269Z ok 1 - missing approval never reports coverage
2026-12-23T04:49:05.0017099Z   ---
2026-12-23T04:49:05.0018721Z   duration_ms: 38.545068
2026-12-23T04:49:05.0020341Z   type: 'test'
2026-12-23T04:49:05.0021480Z   ...
2026-12-23T04:49:05.0023099Z # Subtest: approved scope retains missing requirements
2026-12-23T04:49:05.0025169Z ok 2 - approved scope retains missing requirements
2026-12-23T04:49:05.0026875Z   ---
2026-12-23T04:49:05.0028014Z   duration_ms: 37.978618
2026-12-23T04:49:05.0029444Z   type: 'test'
2026-12-23T04:49:05.0030670Z   ...
2026-12-23T04:49:05.0032264Z # Subtest: wrong run fails closed
2026-12-23T04:49:05.0033938Z ok 3 - wrong run fails closed
2026-12-23T04:49:05.0035143Z   ---
2026-12-23T04:49:05.0036281Z   duration_ms: 35.835032
2026-12-23T04:49:05.0037507Z   type: 'test'
2026-12-23T04:49:05.0038467Z   ...
2026-12-23T04:49:05.0039791Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:49:05.0041516Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:49:05.0043696Z   ---
2026-12-23T04:49:05.0045064Z   duration_ms: 33.516762
2026-12-23T04:49:05.0046340Z   type: 'test'
2026-12-23T04:49:05.0047424Z   ...
2026-12-23T04:49:05.0048735Z # Subtest: out of scope fails closed
2026-12-23T04:49:05.0050698Z ok 5 - out of scope fails closed
2026-12-23T04:49:05.0051945Z   ---
2026-12-23T04:49:05.0053252Z   duration_ms: 31.999875
2026-12-23T04:49:05.0054513Z   type: 'test'
2026-12-23T04:49:05.0055327Z   ...
2026-12-23T04:49:05.0096787Z 1..5
2026-12-23T04:49:05.0098361Z # tests 5
2026-12-23T04:49:05.0100017Z # suites 0
2026-12-23T04:49:05.0101380Z # pass 5
2026-12-23T04:49:05.0102576Z # fail 0
2026-12-23T04:49:05.0103952Z # cancelled 0
2026-12-23T04:49:05.0105371Z # skipped 0
2026-12-23T04:49:05.0106624Z # todo 0
2026-12-23T04:49:05.0108036Z # duration_ms 233.005025
2026-12-23T04:49:05.0214829Z ##[group]Run npm ci --ignore-scripts
2026-12-23T04:49:05.0215944Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T04:49:05.0244016Z shell: /usr/bin/bash -e {0}
2026-12-23T04:49:05.0245074Z ##[endgroup]
2026-12-23T04:49:05.8704736Z 
2026-12-23T04:49:05.8706826Z added 5 packages, and audited 6 packages in 797ms
2026-12-23T04:49:05.8713114Z 
2026-12-23T04:49:05.8714031Z found 0 vulnerabilities
2026-12-23T04:49:05.8983598Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T04:49:05.8985102Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T04:49:05.9011927Z shell: /usr/bin/bash -e {0}
2026-12-23T04:49:05.9013213Z ##[endgroup]
2026-12-23T04:49:06.5471616Z Installing dependencies...
2026-12-23T04:49:06.5552581Z Switching to root user to install dependencies...
2026-12-23T04:49:06.6569634Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:49:06.7114690Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T04:49:06.7115903Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T04:49:06.7157835Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T04:49:06.7253828Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T04:49:06.7281259Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T04:49:06.7570716Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T04:49:06.7854462Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T04:49:06.7896568Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T04:49:06.7934166Z Get:16 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T04:49:06.8122351Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T04:49:06.8149444Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T04:49:06.8173483Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T04:49:06.8249460Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T04:49:06.8384561Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T04:49:06.8385814Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T04:49:06.8414006Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T04:49:06.8470250Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T04:49:06.8974153Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T04:49:06.9061228Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T04:49:06.9171203Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T04:49:06.9217269Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T04:49:06.9256537Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T04:49:10.0127241Z Fetched 6229 kB in 1s (10.4 MB/s)
2026-12-23T04:49:10.7296294Z Reading package lists...
2026-12-23T04:49:10.7528684Z Reading package lists...
2026-12-23T04:49:10.8704161Z Building dependency tree...
2026-12-23T04:49:10.8710133Z Reading state information...
2026-12-23T04:49:10.9038254Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T04:49:10.9039680Z libasound2t64 set to manually installed.
2026-12-23T04:49:10.9040686Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:49:10.9041661Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T04:49:10.9042452Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:49:10.9043427Z libatk1.0-0t64 set to manually installed.
2026-12-23T04:49:10.9044188Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:49:10.9045325Z libatspi2.0-0t64 set to manually installed.
2026-12-23T04:49:10.9046048Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T04:49:10.9046705Z libcairo2 set to manually installed.
2026-12-23T04:49:10.9047458Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T04:49:10.9048155Z libcups2t64 set to manually installed.
2026-12-23T04:49:10.9048820Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T04:49:10.9049468Z libdbus-1-3 set to manually installed.
2026-12-23T04:49:10.9050198Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T04:49:10.9050897Z libdrm2 set to manually installed.
2026-12-23T04:49:10.9051646Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T04:49:10.9052331Z libgbm1 set to manually installed.
2026-12-23T04:49:10.9053301Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T04:49:10.9054064Z libglib2.0-0t64 set to manually installed.
2026-12-23T04:49:10.9054778Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T04:49:10.9056162Z libnspr4 set to manually installed.
2026-12-23T04:49:10.9056863Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T04:49:10.9057602Z libnss3 set to manually installed.
2026-12-23T04:49:10.9058340Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T04:49:10.9058992Z libx11-6 set to manually installed.
2026-12-23T04:49:10.9059703Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T04:49:10.9060424Z libxcb1 set to manually installed.
2026-12-23T04:49:10.9061148Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T04:49:10.9061969Z libxcomposite1 set to manually installed.
2026-12-23T04:49:10.9062896Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T04:49:10.9063661Z libxdamage1 set to manually installed.
2026-12-23T04:49:10.9064338Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T04:49:10.9065021Z libxext6 set to manually installed.
2026-12-23T04:49:10.9065800Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T04:49:10.9066469Z libxfixes3 set to manually installed.
2026-12-23T04:49:10.9067211Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T04:49:10.9067914Z libxkbcommon0 set to manually installed.
2026-12-23T04:49:10.9068666Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T04:49:10.9069387Z libxrandr2 set to manually installed.
2026-12-23T04:49:10.9069993Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T04:49:10.9070770Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T04:49:10.9071576Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T04:49:10.9072251Z libfontconfig1 set to manually installed.
2026-12-23T04:49:10.9073155Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T04:49:10.9073816Z libfreetype6 set to manually installed.
2026-12-23T04:49:10.9074413Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T04:49:10.9075095Z fonts-liberation set to manually installed.
2026-12-23T04:49:10.9504282Z Solving dependencies...
2026-12-23T04:49:11.0402036Z The following additional packages will be installed:
2026-12-23T04:49:11.0407531Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T04:49:11.0414810Z Recommended packages:
2026-12-23T04:49:11.0415460Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T04:49:11.0595616Z The following NEW packages will be installed:
2026-12-23T04:49:11.0596729Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T04:49:11.0602132Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T04:49:11.0603171Z   xfonts-utils
2026-12-23T04:49:11.0608230Z The following packages will be upgraded:
2026-12-23T04:49:11.0613543Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T04:49:11.0786737Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:49:11.0787331Z Need to get 22.2 MB of archives.
2026-12-23T04:49:11.0787845Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T04:49:11.0788394Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:49:11.1796657Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T04:49:11.2423675Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T04:49:11.3232547Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T04:49:11.3272209Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T04:49:11.3720893Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T04:49:11.4856534Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T04:49:11.4882581Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T04:49:11.4895448Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T04:49:11.4978450Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T04:49:11.5146214Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T04:49:11.5269782Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T04:49:11.5376373Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T04:49:11.8261652Z Fetched 22.2 MB in 0s (46.7 MB/s)
2026-12-23T04:49:11.8490132Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T04:49:11.8669242Z (Reading database ... 
2026-12-23T04:49:11.8669833Z (Reading database ... 5%
2026-12-23T04:49:11.8670527Z (Reading database ... 10%
2026-12-23T04:49:11.8671219Z (Reading database ... 15%
2026-12-23T04:49:11.8671772Z (Reading database ... 20%
2026-12-23T04:49:11.8672260Z (Reading database ... 25%
2026-12-23T04:49:11.8672827Z (Reading database ... 30%
2026-12-23T04:49:11.8673401Z (Reading database ... 35%
2026-12-23T04:49:11.8674013Z (Reading database ... 40%
2026-12-23T04:49:11.8674485Z (Reading database ... 45%
2026-12-23T04:49:11.8674794Z (Reading database ... 50%
2026-12-23T04:49:11.9257686Z (Reading database ... 55%
2026-12-23T04:49:11.9824409Z (Reading database ... 60%
2026-12-23T04:49:12.0075126Z (Reading database ... 65%
2026-12-23T04:49:12.0331220Z (Reading database ... 70%
2026-12-23T04:49:12.0603091Z (Reading database ... 75%
2026-12-23T04:49:12.1421443Z (Reading database ... 80%
2026-12-23T04:49:12.2355068Z (Reading database ... 85%
2026-12-23T04:49:12.3754739Z (Reading database ... 90%
2026-12-23T04:49:12.5056747Z (Reading database ... 95%
2026-12-23T04:49:12.5057644Z (Reading database ... 100%
2026-12-23T04:49:12.5058199Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T04:49:12.5104012Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T04:49:12.5240505Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:49:12.6323788Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T04:49:12.6447770Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T04:49:12.6459773Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:49:12.7612982Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T04:49:12.7734158Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T04:49:12.7745786Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:49:12.7920459Z Selecting previously unselected package fonts-unifont.
2026-12-23T04:49:12.8038435Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T04:49:12.8051245Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:49:13.0156123Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T04:49:13.0277541Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T04:49:13.0393458Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:49:13.2040876Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:49:13.2088017Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:49:13.2436555Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:49:13.2465341Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:49:13.2788766Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:49:13.2816948Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:49:13.3050321Z Selecting previously unselected package xfonts-encodings.
2026-12-23T04:49:13.3156381Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T04:49:13.3169538Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:49:13.3410673Z Selecting previously unselected package xfonts-utils.
2026-12-23T04:49:13.3521063Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T04:49:13.3533031Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:49:13.3849660Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T04:49:13.3956207Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T04:49:13.3965951Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:49:13.4205000Z Selecting previously unselected package xfonts-scalable.
2026-12-23T04:49:13.4317712Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T04:49:13.4484761Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:49:13.4958963Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:49:13.4987164Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:49:13.5118380Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:49:13.5141503Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:49:13.5165273Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:49:13.5187908Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:49:13.5245368Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T04:49:13.5263792Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:49:13.5285753Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:49:13.5307914Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:49:13.5330249Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:49:13.5378715Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:49:13.5735703Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:49:13.6040215Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:49:13.7997281Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:49:13.8020798Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:49:13.8035021Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:49:14.3943652Z 
2026-12-23T04:49:14.3944766Z Running kernel seems to be up-to-date.
2026-12-23T04:49:14.3945251Z 
2026-12-23T04:49:14.3945803Z Restarting services...
2026-12-23T04:49:14.4017906Z 
2026-12-23T04:49:14.4021925Z Service restarts being deferred:
2026-12-23T04:49:14.4022990Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:49:14.4023322Z 
2026-12-23T04:49:14.4023530Z No containers need to be restarted.
2026-12-23T04:49:14.4023720Z 
2026-12-23T04:49:14.4023965Z No user sessions are running outdated binaries.
2026-12-23T04:49:14.4024275Z 
2026-12-23T04:49:14.4024553Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:49:15.1748652Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T04:49:15.5760773Z |                                                                                |   0% of 207.9 MiB
2026-12-23T04:49:15.7051687Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T04:49:15.7857930Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T04:49:15.8465308Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T04:49:15.9048161Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T04:49:15.9611221Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T04:49:16.0308376Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T04:49:16.0926947Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T04:49:16.1540972Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T04:49:16.2257433Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T04:49:16.2848295Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T04:49:19.1443583Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T04:49:19.1445264Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T04:49:19.4527672Z |                                                                                |   0% of 2.2 MiB
2026-12-23T04:49:19.4593096Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T04:49:19.4608242Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T04:49:19.4638518Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T04:49:19.4646903Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T04:49:19.4661361Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T04:49:19.4669499Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T04:49:19.4677978Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T04:49:19.4687464Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T04:49:19.4695649Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T04:49:19.4704267Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T04:49:19.5259192Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T04:49:19.5263280Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T04:49:19.8708586Z |                                                                                |   0% of 131.6 MiB
2026-12-23T04:49:19.9900858Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T04:49:20.0922257Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T04:49:20.1528965Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T04:49:20.1884933Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T04:49:20.2465613Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T04:49:20.3059311Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T04:49:20.3565683Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T04:49:20.3954835Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T04:49:20.4321648Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T04:49:20.4696698Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T04:49:22.5663777Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T04:49:22.5895170Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T04:49:22.5895667Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T04:49:22.5920169Z shell: /usr/bin/bash -e {0}
2026-12-23T04:49:22.5920561Z ##[endgroup]
2026-12-23T04:49:22.6173314Z Reading package lists...
2026-12-23T04:49:22.7460978Z Building dependency tree...
2026-12-23T04:49:22.7467454Z Reading state information...
2026-12-23T04:49:22.8277711Z Solving dependencies...
2026-12-23T04:49:22.9176958Z The following additional packages will be installed:
2026-12-23T04:49:22.9182134Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T04:49:22.9189331Z Suggested packages:
2026-12-23T04:49:22.9190226Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T04:49:22.9191047Z   fonts-arphic-uming fonts-nanum
2026-12-23T04:49:22.9339594Z The following NEW packages will be installed:
2026-12-23T04:49:22.9343822Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T04:49:22.9510956Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:49:22.9511859Z Need to get 3607 kB of archives.
2026-12-23T04:49:22.9512795Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T04:49:22.9513736Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:49:22.9811381Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T04:49:22.9988343Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T04:49:23.0012021Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T04:49:23.0164692Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T04:49:23.6181653Z Fetched 3607 kB in 0s (47.1 MB/s)
2026-12-23T04:49:23.6414712Z Selecting previously unselected package poppler-data.
2026-12-23T04:49:23.6455487Z (Reading database ... 
2026-12-23T04:49:23.6456588Z (Reading database ... 5%
2026-12-23T04:49:23.6457256Z (Reading database ... 10%
2026-12-23T04:49:23.6458517Z (Reading database ... 15%
2026-12-23T04:49:23.6459005Z (Reading database ... 20%
2026-12-23T04:49:23.6459522Z (Reading database ... 25%
2026-12-23T04:49:23.6460158Z (Reading database ... 30%
2026-12-23T04:49:23.6460581Z (Reading database ... 35%
2026-12-23T04:49:23.6461116Z (Reading database ... 40%
2026-12-23T04:49:23.6461676Z (Reading database ... 45%
2026-12-23T04:49:23.6462207Z (Reading database ... 50%
2026-12-23T04:49:23.6489676Z (Reading database ... 55%
2026-12-23T04:49:23.6605895Z (Reading database ... 60%
2026-12-23T04:49:23.6624110Z (Reading database ... 65%
2026-12-23T04:49:23.6639807Z (Reading database ... 70%
2026-12-23T04:49:23.6655827Z (Reading database ... 75%
2026-12-23T04:49:23.6709810Z (Reading database ... 80%
2026-12-23T04:49:23.6844332Z (Reading database ... 85%
2026-12-23T04:49:23.7033200Z (Reading database ... 90%
2026-12-23T04:49:23.7120843Z (Reading database ... 95%
2026-12-23T04:49:23.7121594Z (Reading database ... 100%
2026-12-23T04:49:23.7122558Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T04:49:23.7159728Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T04:49:23.7172108Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T04:49:23.8200715Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T04:49:23.8325511Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T04:49:23.8343525Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:49:23.8538544Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T04:49:23.8662549Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:49:23.8671787Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:49:23.9169747Z Selecting previously unselected package poppler-utils.
2026-12-23T04:49:23.9296125Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:49:23.9307443Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:49:23.9801617Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:49:23.9831935Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T04:49:23.9910475Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:49:23.9934027Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:49:23.9960404Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:49:24.0069493Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:49:24.0084582Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:49:24.0097455Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:49:24.4668403Z 
2026-12-23T04:49:24.4669356Z Running kernel seems to be up-to-date.
2026-12-23T04:49:24.4669824Z 
2026-12-23T04:49:24.4669972Z Restarting services...
2026-12-23T04:49:24.4734385Z 
2026-12-23T04:49:24.4735006Z Service restarts being deferred:
2026-12-23T04:49:24.4735689Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:49:24.4735983Z 
2026-12-23T04:49:24.4736298Z No containers need to be restarted.
2026-12-23T04:49:24.4736631Z 
2026-12-23T04:49:24.4737038Z No user sessions are running outdated binaries.
2026-12-23T04:49:24.4737413Z 
2026-12-23T04:49:24.4737829Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:49:25.2282090Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T04:49:25.2283019Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T04:49:25.2306379Z shell: /usr/bin/bash -e {0}
2026-12-23T04:49:25.2306753Z env:
2026-12-23T04:49:25.2307132Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T04:49:25.2307591Z ##[endgroup]
2026-12-23T04:49:25.2711207Z TAP version 13
2026-12-23T04:49:25.9751869Z # Subtest: Chromium renders approved coverage
2026-12-23T04:49:25.9757713Z ok 1 - Chromium renders approved coverage
2026-12-23T04:49:25.9758356Z   ---
2026-12-23T04:49:25.9758932Z   duration_ms: 283.646138
2026-12-23T04:49:25.9759431Z   type: 'test'
2026-12-23T04:49:25.9759906Z   ...
2026-12-23T04:49:26.2539169Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:49:26.2540975Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:49:26.2543720Z   ---
2026-12-23T04:49:26.2550592Z   duration_ms: 210.588721
2026-12-23T04:49:26.2551003Z   type: 'test'
2026-12-23T04:49:26.2551384Z   ...
2026-12-23T04:49:26.2551859Z # Subtest: financial report rejects foreign site
2026-12-23T04:49:26.2552755Z ok 3 - financial report rejects foreign site
2026-12-23T04:49:26.2553114Z   ---
2026-12-23T04:49:26.2553354Z   duration_ms: 36.300555
2026-12-23T04:49:26.2553628Z   type: 'test'
2026-12-23T04:49:26.2553875Z   ...
2026-12-23T04:49:27.9155663Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T04:49:27.9156881Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T04:49:27.9157525Z   ---
2026-12-23T04:49:27.9158126Z   duration_ms: 776.100523
2026-12-23T04:49:27.9158604Z   type: 'test'
2026-12-23T04:49:27.9159117Z   ...
2026-12-23T04:49:27.9159976Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:49:27.9160766Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:49:27.9161358Z   ---
2026-12-23T04:49:27.9161648Z   duration_ms: 915.215799
2026-12-23T04:49:27.9162012Z   type: 'test'
2026-12-23T04:49:27.9162908Z   ...
2026-12-23T04:49:29.4232281Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:49:29.4233501Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:49:29.4234314Z   ---
2026-12-23T04:49:29.4234842Z   duration_ms: 1543.437025
2026-12-23T04:49:29.4235364Z   type: 'test'
2026-12-23T04:49:29.4235840Z   ...
2026-12-23T04:49:29.4402997Z 1..6
2026-12-23T04:49:29.4403747Z # tests 6
2026-12-23T04:49:29.4404179Z # suites 0
2026-12-23T04:49:29.4404721Z # pass 6
2026-12-23T04:49:29.4405158Z # fail 0
2026-12-23T04:49:29.4405607Z # cancelled 0
2026-12-23T04:49:29.4406696Z # skipped 0
2026-12-23T04:49:29.4407141Z # todo 0
2026-12-23T04:49:29.4407676Z # duration_ms 4178.820971
2026-12-23T04:49:29.4830004Z ##[group]Run actions/upload-artifact@v4
2026-12-23T04:49:29.4830354Z with:
2026-12-23T04:49:29.4830635Z   name: synthetic-financial-visual-proof
2026-12-23T04:49:29.4830980Z   path: /tmp/competitive-financial*
2026-12-23T04:49:29.4831303Z   retention-days: 1
2026-12-23T04:49:29.4831618Z   if-no-files-found: error
2026-12-23T04:49:29.4831922Z   compression-level: 6
2026-12-23T04:49:29.4832190Z   overwrite: false
2026-12-23T04:49:29.4832463Z   include-hidden-files: false
2026-12-23T04:49:29.4832936Z ##[endgroup]
2026-12-23T04:49:29.6346183Z (node:3519) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:49:29.6347127Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:49:29.6461925Z With the provided path, there will be 5 files uploaded
2026-12-23T04:49:29.6463408Z Artifact name is valid!
2026-12-23T04:49:29.6463911Z Root directory input is valid!
2026-12-23T04:49:29.8561302Z Beginning upload of artifact content to blob storage
2026-12-23T04:49:29.8921783Z (node:3519) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T04:49:29.9766458Z Uploaded bytes 413087
2026-12-23T04:49:29.9923905Z Finished uploading artifact content to blob storage!
2026-12-23T04:49:29.9925968Z SHA256 digest of uploaded artifact zip is 3b484c3d55c1ec80e423ccd8dba3ad5f8ca07ccfe1ad849b0f986008d063a24a
2026-12-23T04:49:29.9927035Z Finalizing artifact upload
2026-12-23T04:49:30.3190932Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17628850819
2026-12-23T04:49:30.3192511Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 413087 bytes. Artifact ID is 17628850819
2026-12-23T04:49:30.3198358Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51250342827/artifacts/17628850819
2026-12-23T04:49:30.3317561Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T04:49:30.3318121Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T04:49:30.3339746Z shell: /usr/bin/bash -e {0}
2026-12-23T04:49:30.3340124Z ##[endgroup]
2026-12-23T04:49:30.3751111Z TAP version 13
2026-12-23T04:49:30.7512226Z # (node:3538) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:49:30.7513586Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:49:32.4585753Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:49:32.4591041Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:49:32.4591779Z   ---
2026-12-23T04:49:32.4592390Z   duration_ms: 1705.098261
2026-12-23T04:49:32.4593128Z   type: 'test'
2026-12-23T04:49:32.4598221Z   ...
2026-12-23T04:49:34.2804169Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:49:34.2805587Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T04:49:34.2806314Z   ---
2026-12-23T04:49:34.2806840Z   duration_ms: 1817.72399
2026-12-23T04:49:34.2807764Z   type: 'test'
2026-12-23T04:49:34.2808189Z   ...
2026-12-23T04:49:34.4103568Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T04:49:34.4104147Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T04:49:34.4104969Z   ---
2026-12-23T04:49:34.4105746Z   duration_ms: 138.235825
2026-12-23T04:49:34.4106582Z   type: 'test'
2026-12-23T04:49:34.4107292Z   ...
2026-12-23T04:49:34.5175580Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T04:49:34.5176674Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T04:49:34.5177253Z   ---
2026-12-23T04:49:34.5177660Z   duration_ms: 106.918026
2026-12-23T04:49:34.5178053Z   type: 'test'
2026-12-23T04:49:34.5178485Z   ...
2026-12-23T04:49:34.6246183Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T04:49:34.6246775Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T04:49:34.6247093Z   ---
2026-12-23T04:49:34.6247400Z   duration_ms: 107.128814
2026-12-23T04:49:34.6247707Z   type: 'test'
2026-12-23T04:49:34.6248008Z   ...
2026-12-23T04:49:34.7306417Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T04:49:34.7307264Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T04:49:34.7308051Z   ---
2026-12-23T04:49:34.7308785Z   duration_ms: 105.795561
2026-12-23T04:49:34.7309670Z   type: 'test'
2026-12-23T04:49:34.7310486Z   ...
2026-12-23T04:49:34.8349586Z # Subtest: Chromium adapter generic unknown
2026-12-23T04:49:34.8350229Z ok 7 - Chromium adapter generic unknown
2026-12-23T04:49:34.8350619Z   ---
2026-12-23T04:49:34.8350975Z   duration_ms: 102.819082
2026-12-23T04:49:34.8351263Z   type: 'test'
2026-12-23T04:49:34.8351636Z   ...
2026-12-23T04:49:34.9409676Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T04:49:34.9410813Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T04:49:34.9411438Z   ---
2026-12-23T04:49:34.9412093Z   duration_ms: 107.056992
2026-12-23T04:49:34.9412838Z   type: 'test'
2026-12-23T04:49:34.9413522Z   ...
2026-12-23T04:49:35.0863208Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T04:49:35.0866194Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T04:49:35.0867403Z   ---
2026-12-23T04:49:35.0868114Z   duration_ms: 145.36226
2026-12-23T04:49:35.0868546Z   type: 'test'
2026-12-23T04:49:35.0868914Z   ...
2026-12-23T04:49:35.2275578Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T04:49:35.2276678Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T04:49:35.2277283Z   ---
2026-12-23T04:49:35.2277676Z   duration_ms: 141.201193
2026-12-23T04:49:35.2278115Z   type: 'test'
2026-12-23T04:49:35.2278525Z   ...
2026-12-23T04:49:35.3718386Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T04:49:35.3719484Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T04:49:35.3720107Z   ---
2026-12-23T04:49:35.3720581Z   duration_ms: 144.07869
2026-12-23T04:49:35.3721018Z   type: 'test'
2026-12-23T04:49:35.3721400Z   ...
2026-12-23T04:49:35.5127213Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T04:49:35.5128731Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T04:49:35.5129497Z   ---
2026-12-23T04:49:35.5130016Z   duration_ms: 141.034824
2026-12-23T04:49:35.5130905Z   type: 'test'
2026-12-23T04:49:35.5131409Z   ...
2026-12-23T04:49:35.6571743Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T04:49:35.6573158Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T04:49:35.6574592Z   ---
2026-12-23T04:49:35.6575207Z   duration_ms: 139.765593
2026-12-23T04:49:35.6575849Z   type: 'test'
2026-12-23T04:49:35.6576409Z   ...
2026-12-23T04:49:35.6577371Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T04:49:35.6578522Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T04:49:35.6579258Z   ---
2026-12-23T04:49:35.6580133Z   duration_ms: 0.603265
2026-12-23T04:49:35.6580685Z   type: 'test'
2026-12-23T04:49:35.6581174Z   ...
2026-12-23T04:49:35.6581997Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T04:49:35.6583162Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T04:49:35.6584079Z   ---
2026-12-23T04:49:35.6584642Z   duration_ms: 0.177074
2026-12-23T04:49:35.6585167Z   type: 'test'
2026-12-23T04:49:35.6585710Z   ...
2026-12-23T04:49:35.6586540Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T04:49:35.6587468Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T04:49:35.6588141Z   ---
2026-12-23T04:49:35.6588673Z   duration_ms: 0.142364
2026-12-23T04:49:35.6589203Z   type: 'test'
2026-12-23T04:49:35.6589867Z   ...
2026-12-23T04:49:35.6590741Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T04:49:35.6591895Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T04:49:35.6592884Z   ---
2026-12-23T04:49:35.6593434Z   duration_ms: 0.450911
2026-12-23T04:49:35.6593971Z   type: 'test'
2026-12-23T04:49:35.6594530Z   ...
2026-12-23T04:49:35.6595294Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T04:49:35.6596407Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T04:49:35.6597202Z   ---
2026-12-23T04:49:35.6597685Z   duration_ms: 0.082353
2026-12-23T04:49:35.6598226Z   type: 'test'
2026-12-23T04:49:35.6598781Z   ...
2026-12-23T04:49:35.6599528Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T04:49:35.6600364Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T04:49:35.6601073Z   ---
2026-12-23T04:49:35.6601572Z   duration_ms: 0.107719
2026-12-23T04:49:35.6602183Z   type: 'test'
2026-12-23T04:49:35.6602843Z   ...
2026-12-23T04:49:37.9113880Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:49:37.9114870Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:49:37.9115502Z   ---
2026-12-23T04:49:37.9115850Z   duration_ms: 2253.925576
2026-12-23T04:49:37.9116226Z   type: 'test'
2026-12-23T04:49:37.9116537Z   ...
2026-12-23T04:49:40.4770620Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:49:40.4771750Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:49:40.4772526Z   ---
2026-12-23T04:49:40.4775239Z   duration_ms: 2565.506376
2026-12-23T04:49:40.4775720Z   type: 'test'
2026-12-23T04:49:40.4776146Z   ...
2026-12-23T04:49:40.4776822Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T04:49:40.4777867Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T04:49:40.4778292Z   ---
2026-12-23T04:49:40.4778646Z   duration_ms: 0.578514
2026-12-23T04:49:40.4778967Z   type: 'test'
2026-12-23T04:49:40.4779258Z   ...
2026-12-23T04:49:42.7399151Z # Subtest: functional guarded platform fixture generic
2026-12-23T04:49:42.7400354Z ok 23 - functional guarded platform fixture generic
2026-12-23T04:49:42.7400982Z   ---
2026-12-23T04:49:42.7401476Z   duration_ms: 2262.64233
2026-12-23T04:49:42.7401965Z   type: 'test'
2026-12-23T04:49:42.7402384Z   ...
2026-12-23T04:49:45.0146703Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T04:49:45.0147828Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T04:49:45.0148699Z   ---
2026-12-23T04:49:45.0149253Z   duration_ms: 2274.730833
2026-12-23T04:49:45.0149630Z   type: 'test'
2026-12-23T04:49:45.0149936Z   ...
2026-12-23T04:49:47.2737552Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T04:49:47.2738746Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T04:49:47.2739553Z   ---
2026-12-23T04:49:47.2740090Z   duration_ms: 2259.386054
2026-12-23T04:49:47.2740491Z   type: 'test'
2026-12-23T04:49:47.2740894Z   ...
2026-12-23T04:49:49.8107483Z # Subtest: functional guarded platform fixture Magento
2026-12-23T04:49:49.8108313Z ok 26 - functional guarded platform fixture Magento
2026-12-23T04:49:49.8108872Z   ---
2026-12-23T04:49:49.8109387Z   duration_ms: 2536.323543
2026-12-23T04:49:49.8109974Z   type: 'test'
2026-12-23T04:49:49.8110288Z   ...
2026-12-23T04:49:52.0675252Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T04:49:52.0676182Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T04:49:52.0683888Z   ---
2026-12-23T04:49:52.0684564Z   duration_ms: 2250.602979
2026-12-23T04:49:52.0685149Z   type: 'test'
2026-12-23T04:49:52.0685536Z   ...
2026-12-23T04:49:52.0685963Z # Subtest: financial threshold boundaries after discount
2026-12-23T04:49:52.0686515Z ok 28 - financial threshold boundaries after discount
2026-12-23T04:49:52.0686984Z   ---
2026-12-23T04:49:52.0687313Z   duration_ms: 0.507709
2026-12-23T04:49:52.0687656Z   type: 'test'
2026-12-23T04:49:52.0687997Z   ...
2026-12-23T04:49:52.0688487Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:49:52.0689126Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:49:52.0689581Z   ---
2026-12-23T04:49:52.0689905Z   duration_ms: 0.215856
2026-12-23T04:49:52.0690227Z   type: 'test'
2026-12-23T04:49:52.0690571Z   ...
2026-12-23T04:49:52.0691040Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T04:49:52.0691597Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T04:49:52.0692078Z   ---
2026-12-23T04:49:52.0692369Z   duration_ms: 0.222846
2026-12-23T04:49:52.0692894Z   type: 'test'
2026-12-23T04:49:52.0693232Z   ...
2026-12-23T04:49:52.0693705Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T04:49:52.0694265Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T04:49:52.0694667Z   ---
2026-12-23T04:49:52.0695034Z   duration_ms: 0.106861
2026-12-23T04:49:52.0695353Z   type: 'test'
2026-12-23T04:49:52.0695641Z   ...
2026-12-23T04:49:52.2503194Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:49:52.2504824Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:49:52.2505528Z   ---
2026-12-23T04:49:52.2506611Z   duration_ms: 188.00725
2026-12-23T04:49:52.2507174Z   type: 'test'
2026-12-23T04:49:52.2507785Z   ...
2026-12-23T04:49:53.6896932Z # Subtest: guarded selector recovery approved
2026-12-23T04:49:53.6899397Z ok 33 - guarded selector recovery approved
2026-12-23T04:49:53.6899965Z   ---
2026-12-23T04:49:53.6900466Z   duration_ms: 1439.090176
2026-12-23T04:49:53.6901028Z   type: 'test'
2026-12-23T04:49:53.6901423Z   ...
2026-12-23T04:49:54.7871787Z # Subtest: guarded selector recovery missing
2026-12-23T04:49:54.7872823Z ok 34 - guarded selector recovery missing
2026-12-23T04:49:54.7873561Z   ---
2026-12-23T04:49:54.7874042Z   duration_ms: 1097.572241
2026-12-23T04:49:54.7874549Z   type: 'test'
2026-12-23T04:49:54.7875036Z   ...
2026-12-23T04:49:55.9078040Z # Subtest: guarded selector recovery wrong-path
2026-12-23T04:49:55.9079320Z ok 35 - guarded selector recovery wrong-path
2026-12-23T04:49:55.9080385Z   ---
2026-12-23T04:49:55.9080998Z   duration_ms: 1119.974461
2026-12-23T04:49:55.9081656Z   type: 'test'
2026-12-23T04:49:55.9082314Z   ...
2026-12-23T04:49:57.0478048Z # Subtest: guarded selector recovery ambiguous
2026-12-23T04:49:57.0479148Z ok 36 - guarded selector recovery ambiguous
2026-12-23T04:49:57.0480450Z   ---
2026-12-23T04:49:57.0481120Z   duration_ms: 1140.555942
2026-12-23T04:49:57.0481716Z   type: 'test'
2026-12-23T04:49:57.0482365Z   ...
2026-12-23T04:49:58.1484798Z # Subtest: guarded selector recovery wrong-target
2026-12-23T04:49:58.1486153Z ok 37 - guarded selector recovery wrong-target
2026-12-23T04:49:58.1486965Z   ---
2026-12-23T04:49:58.1487716Z   duration_ms: 1103.433549
2026-12-23T04:49:58.1488440Z   type: 'test'
2026-12-23T04:49:58.1489544Z   ...
2026-12-23T04:49:58.1614112Z 1..37
2026-12-23T04:49:58.1614770Z # tests 37
2026-12-23T04:49:58.1615225Z # suites 0
2026-12-23T04:49:58.1615651Z # pass 37
2026-12-23T04:49:58.1616218Z # fail 0
2026-12-23T04:49:58.1616628Z # cancelled 0
2026-12-23T04:49:58.1617060Z # skipped 0
2026-12-23T04:49:58.1617480Z # todo 0
2026-12-23T04:49:58.1617998Z # duration_ms 27796.571668
2026-12-23T04:49:58.1692417Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T04:49:58.1693133Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T04:49:58.1714753Z shell: /usr/bin/bash -e {0}
2026-12-23T04:49:58.1715123Z ##[endgroup]
2026-12-23T04:49:58.2137722Z TAP version 13
2026-12-23T04:49:59.0495582Z # (node:6017) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:49:59.0497173Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:49:59.0628860Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T04:49:59.0639289Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T04:49:59.0640112Z   ---
2026-12-23T04:49:59.0640590Z   duration_ms: 426.751512
2026-12-23T04:49:59.0640985Z   type: 'test'
2026-12-23T04:49:59.0641440Z   ...
2026-12-23T04:49:59.0642319Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:49:59.0643413Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:49:59.0644084Z   ---
2026-12-23T04:49:59.0653608Z   duration_ms: 1.108739
2026-12-23T04:49:59.0654105Z   type: 'test'
2026-12-23T04:49:59.0654544Z   ...
2026-12-23T04:49:59.0655078Z # Subtest: timeout before commit permits safe retry
2026-12-23T04:49:59.0655808Z ok 3 - timeout before commit permits safe retry
2026-12-23T04:49:59.0656497Z   ---
2026-12-23T04:49:59.0656786Z   duration_ms: 0.190283
2026-12-23T04:49:59.0657250Z   type: 'test'
2026-12-23T04:49:59.0657741Z   ...
2026-12-23T04:49:59.0658263Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T04:49:59.0659138Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T04:49:59.0659576Z   ---
2026-12-23T04:49:59.0659918Z   duration_ms: 0.178581
2026-12-23T04:49:59.0660246Z   type: 'test'
2026-12-23T04:49:59.0660597Z   ...
2026-12-23T04:49:59.0660999Z # Subtest: decline and cancellation never create orders
2026-12-23T04:49:59.0661489Z ok 5 - decline and cancellation never create orders
2026-12-23T04:49:59.0673864Z   ---
2026-12-23T04:49:59.0674247Z   duration_ms: 0.212403
2026-12-23T04:49:59.0674687Z   type: 'test'
2026-12-23T04:49:59.0675035Z   ...
2026-12-23T04:49:59.0675811Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:49:59.0676580Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:49:59.0677230Z   ---
2026-12-23T04:49:59.0677593Z   duration_ms: 9.511107
2026-12-23T04:49:59.0678002Z   type: 'test'
2026-12-23T04:49:59.0678377Z   ...
2026-12-23T04:49:59.5798046Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:49:59.5799332Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:49:59.5799878Z   ---
2026-12-23T04:49:59.5800250Z   duration_ms: 890.047772
2026-12-23T04:49:59.5800739Z   type: 'test'
2026-12-23T04:49:59.5801202Z   ...
2026-12-23T04:49:59.5956515Z 1..7
2026-12-23T04:49:59.5957252Z # tests 7
2026-12-23T04:49:59.5957701Z # suites 0
2026-12-23T04:49:59.5958222Z # pass 7
2026-12-23T04:49:59.5958585Z # fail 0
2026-12-23T04:49:59.5958934Z # cancelled 0
2026-12-23T04:49:59.5959213Z # skipped 0
2026-12-23T04:49:59.5959501Z # todo 0
2026-12-23T04:49:59.5959790Z # duration_ms 1391.847888
2026-12-23T04:49:59.6036546Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T04:49:59.6037059Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T04:49:59.6061501Z shell: /usr/bin/bash -e {0}
2026-12-23T04:49:59.6061898Z ##[endgroup]
2026-12-23T04:49:59.6627990Z (node:6100) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:49:59.6629262Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:50:00.3694225Z 
2026-12-23T04:50:00.3707229Z Running 16 tests using 2 workers
2026-12-23T04:50:00.8193768Z 
2026-12-23T04:50:00.8195248Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (54ms)
2026-12-23T04:50:00.8507158Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (20ms)
2026-12-23T04:50:00.8510111Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (54ms)
2026-12-23T04:50:00.8803525Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (25ms)
2026-12-23T04:50:00.8823473Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (28ms)
2026-12-23T04:50:00.9044570Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (16ms)
2026-12-23T04:50:00.9069347Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (12ms)
2026-12-23T04:50:00.9267998Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (15ms)
2026-12-23T04:50:00.9331478Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (22ms)
2026-12-23T04:50:02.7330675Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (1.7s)
2026-12-23T04:50:02.7909511Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (1.8s)
2026-12-23T04:50:04.8115384Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (2.1s)
2026-12-23T04:50:04.9885494Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (2.2s)
2026-12-23T04:50:05.1539209Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (338ms)
2026-12-23T04:50:05.3369287Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (342ms)
2026-12-23T04:50:05.4309430Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (273ms)
2026-12-23T04:50:05.4760268Z 
2026-12-23T04:50:05.4765237Z   16 passed (5.3s)
2026-12-23T04:50:05.9701581Z 
2026-12-23T04:50:05.9702998Z Running 16 tests using 2 workers
2026-12-23T04:50:05.9703813Z 
2026-12-23T04:50:06.4484965Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (52ms)
2026-12-23T04:50:06.4773718Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (23ms)
2026-12-23T04:50:06.4904523Z   ✘   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (79ms)
2026-12-23T04:50:06.5469451Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (34ms)
2026-12-23T04:50:06.9674925Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (47ms)
2026-12-23T04:50:07.0587338Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (56ms)
2026-12-23T04:50:07.4356085Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (40ms)
2026-12-23T04:50:07.5016965Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (42ms)
2026-12-23T04:50:07.5861001Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (57ms)
2026-12-23T04:50:08.4510721Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (452ms)
2026-12-23T04:50:08.6015016Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (484ms)
2026-12-23T04:50:08.8007563Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (341ms)
2026-12-23T04:50:09.1459777Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (340ms)
2026-12-23T04:50:09.1594312Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (492ms)
2026-12-23T04:50:09.4868684Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (336ms)
2026-12-23T04:50:10.0684252Z   ✘  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (367ms)
2026-12-23T04:50:10.1062390Z 
2026-12-23T04:50:10.1067154Z 
2026-12-23T04:50:10.1074622Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T04:50:10.1075317Z 
2026-12-23T04:50:10.1075662Z     Error: API-TYPE price
2026-12-23T04:50:10.1075967Z 
2026-12-23T04:50:10.1076351Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:50:10.1076708Z 
2026-12-23T04:50:10.1076950Z     Expected: "number"
2026-12-23T04:50:10.1077541Z     Received: "string"
2026-12-23T04:50:10.1077843Z 
2026-12-23T04:50:10.1078117Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:50:10.1078798Z       38 |             const value=field(body,check.path);
2026-12-23T04:50:10.1079881Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:50:10.1081116Z          |                                                                                                                                            ^
2026-12-23T04:50:10.1082107Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:50:10.1083127Z       41 |           }
2026-12-23T04:50:10.1083547Z       42 |         }
2026-12-23T04:50:10.1084302Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-dtVHHD/tests/api.spec.ts:39:140
2026-12-23T04:50:10.1084798Z 
2026-12-23T04:50:10.1084974Z     Error: API-VALUE price
2026-12-23T04:50:10.1085324Z 
2026-12-23T04:50:10.1085635Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:50:10.1085990Z 
2026-12-23T04:50:10.1086181Z     Expected: 1200
2026-12-23T04:50:10.1086616Z     Received: "1200"
2026-12-23T04:50:10.1086895Z 
2026-12-23T04:50:10.1087139Z       38 |             const value=field(body,check.path);
2026-12-23T04:50:10.1088268Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:50:10.1089515Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:50:10.1090424Z          |                                                                                             ^
2026-12-23T04:50:10.1091056Z       41 |           }
2026-12-23T04:50:10.1091464Z       42 |         }
2026-12-23T04:50:10.1093403Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:50:10.1094683Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-dtVHHD/tests/api.spec.ts:40:93
2026-12-23T04:50:10.1095063Z 
2026-12-23T04:50:10.1095958Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T04:50:10.1096379Z 
2026-12-23T04:50:10.1096777Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:50:10.1097420Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:50:10.1097877Z     Usage:
2026-12-23T04:50:10.1098007Z 
2026-12-23T04:50:10.1098642Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:50:10.1099005Z 
2026-12-23T04:50:10.1099331Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:50:10.1099627Z 
2026-12-23T04:50:10.1100008Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:50:10.1100479Z 
2026-12-23T04:50:10.1100588Z     Error: API-CONTENT-TYPE
2026-12-23T04:50:10.1100815Z 
2026-12-23T04:50:10.1100991Z     expect(received).toMatch(expected)
2026-12-23T04:50:10.1101175Z 
2026-12-23T04:50:10.1101398Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T04:50:10.1101818Z     Received string:  "application/json-seq"
2026-12-23T04:50:10.1102060Z 
2026-12-23T04:50:10.1102264Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:50:10.1103127Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:50:10.1104285Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:50:10.1105071Z          |                                                 ^
2026-12-23T04:50:10.1105645Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:50:10.1106348Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:50:10.1106911Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:50:10.1107503Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-dtVHHD/tests/api.spec.ts:34:49
2026-12-23T04:50:10.1107938Z 
2026-12-23T04:50:10.1108466Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:50:10.1108888Z 
2026-12-23T04:50:10.1109292Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:50:10.1110012Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:50:10.1110501Z     Usage:
2026-12-23T04:50:10.1110682Z 
2026-12-23T04:50:10.1111196Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:50:10.1111644Z 
2026-12-23T04:50:10.1112068Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:50:10.1112379Z 
2026-12-23T04:50:10.1113076Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T04:50:10.1113442Z 
2026-12-23T04:50:10.1113624Z     Error: API-HEADER X-Stock-Version
2026-12-23T04:50:10.1113881Z 
2026-12-23T04:50:10.1114134Z     expect(received).toContain(expected) // indexOf
2026-12-23T04:50:10.1114371Z 
2026-12-23T04:50:10.1114528Z     Expected substring: "v2"
2026-12-23T04:50:10.1114914Z     Received string:    "v1"
2026-12-23T04:50:10.1115125Z 
2026-12-23T04:50:10.1115491Z       27 |         const headers = r.headers();
2026-12-23T04:50:10.1115965Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:50:10.1116546Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T04:50:10.1117115Z          |                                                                    ^
2026-12-23T04:50:10.1117650Z       30 |         }
2026-12-23T04:50:10.1118150Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T04:50:10.1118902Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:50:10.1119745Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-dtVHHD/tests/api.spec.ts:29:68
2026-12-23T04:50:10.1120317Z 
2026-12-23T04:50:10.1120983Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T04:50:10.1121691Z 
2026-12-23T04:50:10.1122223Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:50:10.1123275Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:50:10.1123845Z     Usage:
2026-12-23T04:50:10.1124046Z 
2026-12-23T04:50:10.1124579Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:50:10.1125068Z 
2026-12-23T04:50:10.1125521Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:50:10.1125888Z 
2026-12-23T04:50:10.1126462Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T04:50:10.1126947Z 
2026-12-23T04:50:10.1127211Z     Error: API-STATUS
2026-12-23T04:50:10.1127456Z 
2026-12-23T04:50:10.1127703Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:50:10.1128056Z 
2026-12-23T04:50:10.1128231Z     Expected: 204
2026-12-23T04:50:10.1128621Z     Received: 200
2026-12-23T04:50:10.1128831Z 
2026-12-23T04:50:10.1129114Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:50:10.1129606Z       24 |         }
2026-12-23T04:50:10.1130073Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:50:10.1130614Z          |                                          ^
2026-12-23T04:50:10.1131390Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:50:10.1132010Z       27 |         const headers = r.headers();
2026-12-23T04:50:10.1132587Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:50:10.1133569Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-dtVHHD/tests/api.spec.ts:25:42
2026-12-23T04:50:10.1134073Z 
2026-12-23T04:50:10.1134615Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T04:50:10.1135091Z 
2026-12-23T04:50:10.1135588Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:50:10.1136374Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:50:10.1136873Z     Usage:
2026-12-23T04:50:10.1137062Z 
2026-12-23T04:50:10.1137555Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:50:10.1138205Z 
2026-12-23T04:50:10.1138629Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:50:10.1138985Z 
2026-12-23T04:50:10.1139489Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T04:50:10.1139980Z 
2026-12-23T04:50:10.1140226Z     Error: API-JSON-PARSE
2026-12-23T04:50:10.1140495Z 
2026-12-23T04:50:10.1140830Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:50:10.1141880Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:50:10.1143222Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:50:10.1143955Z          |                                                           ^
2026-12-23T04:50:10.1144688Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:50:10.1145326Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:50:10.1145905Z       38 |             const value=field(body,check.path);
2026-12-23T04:50:10.1146737Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-dtVHHD/tests/api.spec.ts:35:59
2026-12-23T04:50:10.1147761Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-dtVHHD/tests/api.spec.ts:35:24
2026-12-23T04:50:10.1148307Z 
2026-12-23T04:50:10.1148876Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T04:50:10.1149367Z 
2026-12-23T04:50:10.1149822Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:50:10.1150667Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:50:10.1151247Z     Usage:
2026-12-23T04:50:10.1151440Z 
2026-12-23T04:50:10.1152003Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:50:10.1152556Z 
2026-12-23T04:50:10.1153138Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:50:10.1153515Z 
2026-12-23T04:50:10.1153960Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T04:50:10.1154450Z 
2026-12-23T04:50:10.1154638Z     Error: API-STATUS
2026-12-23T04:50:10.1154823Z 
2026-12-23T04:50:10.1155107Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:50:10.1155481Z 
2026-12-23T04:50:10.1155661Z     Expected: 404
2026-12-23T04:50:10.1155988Z     Received: 403
2026-12-23T04:50:10.1156173Z 
2026-12-23T04:50:10.1156432Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:50:10.1156909Z       24 |         }
2026-12-23T04:50:10.1157324Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:50:10.1157877Z          |                                          ^
2026-12-23T04:50:10.1158602Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:50:10.1159236Z       27 |         const headers = r.headers();
2026-12-23T04:50:10.1159730Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:50:10.1160462Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-dtVHHD/tests/api.spec.ts:25:42
2026-12-23T04:50:10.1160897Z 
2026-12-23T04:50:10.1161546Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T04:50:10.1162033Z 
2026-12-23T04:50:10.1162472Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:50:10.1163492Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:50:10.1164104Z     Usage:
2026-12-23T04:50:10.1164272Z 
2026-12-23T04:50:10.1164834Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:50:10.1165290Z 
2026-12-23T04:50:10.1165688Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:50:10.1166065Z 
2026-12-23T04:50:10.1166535Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T04:50:10.1166947Z 
2026-12-23T04:50:10.1167141Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T04:50:10.1167385Z 
2026-12-23T04:50:10.1167573Z     expect(received).toHaveLength(expected)
2026-12-23T04:50:10.1167862Z 
2026-12-23T04:50:10.1168036Z     Expected length: 1
2026-12-23T04:50:10.1168364Z     Received length: 2
2026-12-23T04:50:10.1168929Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T04:50:10.1169460Z 
2026-12-23T04:50:10.1169722Z       40 |         const body=await r.json();
2026-12-23T04:50:10.1170278Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T04:50:10.1171020Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T04:50:10.1171615Z          |                                                   ^
2026-12-23T04:50:10.1172460Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T04:50:10.1173372Z       44 |       });
2026-12-23T04:50:10.1173726Z       45 |     }
2026-12-23T04:50:10.1174421Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-dtVHHD/tests/sandbox.spec.ts:42:51
2026-12-23T04:50:10.1174977Z 
2026-12-23T04:50:10.1175521Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:50:10.1176424Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T04:50:10.1177268Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:50:10.1177554Z 
2026-12-23T04:50:10.1178024Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:50:10.1178962Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T04:50:10.1179913Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:50:10.1180284Z 
2026-12-23T04:50:10.1180965Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T04:50:10.1181481Z 
2026-12-23T04:50:10.1181934Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:50:10.1182907Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:50:10.1183671Z     Usage:
2026-12-23T04:50:10.1183863Z 
2026-12-23T04:50:10.1184557Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:50:10.1185133Z 
2026-12-23T04:50:10.1185489Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:50:10.1185828Z 
2026-12-23T04:50:10.1186306Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T04:50:10.1186737Z 
2026-12-23T04:50:10.1186927Z     Error: CRM-RECEIPT-MISSING
2026-12-23T04:50:10.1187171Z 
2026-12-23T04:50:10.1187399Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:50:10.1187709Z 
2026-12-23T04:50:10.1187896Z     - Expected  - 6
2026-12-23T04:50:10.1188258Z     + Received  + 1
2026-12-23T04:50:10.1188462Z 
2026-12-23T04:50:10.1188698Z     - Array [
2026-12-23T04:50:10.1189038Z     -   Object {
2026-12-23T04:50:10.1189434Z     -     "email": "qa@example.invalid",
2026-12-23T04:50:10.1189990Z     -     "message": "Synthetic QA fixture message",
2026-12-23T04:50:10.1190418Z     -   },
2026-12-23T04:50:10.1190748Z     - ]
2026-12-23T04:50:10.1191041Z     + Array []
2026-12-23T04:50:10.1191230Z 
2026-12-23T04:50:10.1191497Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T04:50:10.1191995Z       72 |       const body=await r.json();
2026-12-23T04:50:10.1192911Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T04:50:10.1193743Z          |                                                   ^
2026-12-23T04:50:10.1194142Z       74 |     });
2026-12-23T04:50:10.1194504Z       75 |   });
2026-12-23T04:50:10.1194805Z       76 | }
2026-12-23T04:50:10.1195379Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-dtVHHD/tests/sandbox.spec.ts:73:51
2026-12-23T04:50:10.1195916Z 
2026-12-23T04:50:10.1196421Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:50:10.1197274Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T04:50:10.1198102Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:50:10.1198466Z 
2026-12-23T04:50:10.1198919Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:50:10.1329930Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T04:50:10.1331102Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:50:10.1331478Z 
2026-12-23T04:50:10.1332044Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T04:50:10.1332514Z 
2026-12-23T04:50:10.1333171Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:50:10.1334192Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:50:10.1334653Z     Usage:
2026-12-23T04:50:10.1334790Z 
2026-12-23T04:50:10.1335235Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:50:10.1335659Z 
2026-12-23T04:50:10.1336015Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:50:10.1336319Z 
2026-12-23T04:50:10.1336409Z   8 failed
2026-12-23T04:50:10.1336971Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T04:50:10.1337918Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:50:10.1338665Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T04:50:10.1339480Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T04:50:10.1340364Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T04:50:10.1341205Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T04:50:10.1342149Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T04:50:10.1343289Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T04:50:10.1343861Z   8 passed (4.2s)
2026-12-23T04:50:10.6113951Z 
2026-12-23T04:50:10.6122532Z Running 16 tests using 2 workers
2026-12-23T04:50:10.6123488Z 
2026-12-23T04:50:11.0971727Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (60ms)
2026-12-23T04:50:11.1077617Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (54ms)
2026-12-23T04:50:11.1462583Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (35ms)
2026-12-23T04:50:11.1781496Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (46ms)
2026-12-23T04:50:11.1860775Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (28ms)
2026-12-23T04:50:11.2013294Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (12ms)
2026-12-23T04:50:11.2185448Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (13ms)
2026-12-23T04:50:11.2332588Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (10ms)
2026-12-23T04:50:11.6651862Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (352ms)
2026-12-23T04:50:11.8175531Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (49ms)
2026-12-23T04:50:11.9990935Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (325ms)
2026-12-23T04:50:12.3199353Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (413ms)
2026-12-23T04:50:12.4634722Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (460ms)
2026-12-23T04:50:12.7215997Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (396ms)
2026-12-23T04:50:12.8932394Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (426ms)
2026-12-23T04:50:12.9826512Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (256ms)
2026-12-23T04:50:13.0348200Z 
2026-12-23T04:50:13.0351650Z 
2026-12-23T04:50:13.0358505Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:50:13.0359040Z 
2026-12-23T04:50:13.0359191Z     Error: API-VALUE items
2026-12-23T04:50:13.0359396Z 
2026-12-23T04:50:13.0359635Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:50:13.0359983Z 
2026-12-23T04:50:13.0360112Z     - Expected  - 1
2026-12-23T04:50:13.0360423Z     + Received  + 1
2026-12-23T04:50:13.0360543Z 
2026-12-23T04:50:13.0360636Z       Array [
2026-12-23T04:50:13.0360831Z         Object {
2026-12-23T04:50:13.0361038Z           "page": 2,
2026-12-23T04:50:13.0361274Z     -     "sku": "T44",
2026-12-23T04:50:13.0361479Z     +     "sku": "T43",
2026-12-23T04:50:13.0361686Z         },
2026-12-23T04:50:13.0361877Z       ]
2026-12-23T04:50:13.0361979Z 
2026-12-23T04:50:13.0362124Z       38 |             const value=field(body,check.path);
2026-12-23T04:50:13.0363070Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:50:13.0363954Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:50:13.0364535Z          |                                                                                             ^
2026-12-23T04:50:13.0364817Z       41 |           }
2026-12-23T04:50:13.0365012Z       42 |         }
2026-12-23T04:50:13.0365655Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:50:13.0366444Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-dtVHHD/tests/api.spec.ts:40:93
2026-12-23T04:50:13.0366742Z 
2026-12-23T04:50:13.0367138Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:50:13.0367578Z 
2026-12-23T04:50:13.0367905Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:50:13.0368445Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:50:13.0368782Z     Usage:
2026-12-23T04:50:13.0368890Z 
2026-12-23T04:50:13.0369259Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:50:13.0369587Z 
2026-12-23T04:50:13.0369860Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:50:13.0370083Z 
2026-12-23T04:50:13.0370163Z   1 failed
2026-12-23T04:50:13.0370568Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:50:13.0370916Z   15 passed (2.5s)
2026-12-23T04:50:13.0480261Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T04:50:13.0614478Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T04:50:13.0614967Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T04:50:13.0636067Z shell: /usr/bin/bash -e {0}
2026-12-23T04:50:13.0636318Z ##[endgroup]
2026-12-23T04:50:13.1018822Z TAP version 13
2026-12-23T04:50:13.1401425Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T04:50:13.1407779Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T04:50:13.1408612Z   ---
2026-12-23T04:50:13.1423543Z   duration_ms: 0.932458
2026-12-23T04:50:13.1433399Z   type: 'test'
2026-12-23T04:50:13.1433679Z   ...
2026-12-23T04:50:13.1434109Z # Subtest: API-VALUE price
2026-12-23T04:50:13.1434535Z ok 2 - API-VALUE price
2026-12-23T04:50:13.1434847Z   ---
2026-12-23T04:50:13.1435145Z   duration_ms: 0.305555
2026-12-23T04:50:13.1435504Z   type: 'test'
2026-12-23T04:50:13.1435772Z   ...
2026-12-23T04:50:13.1436145Z # Subtest: ECONNREFUSED
2026-12-23T04:50:13.1436399Z ok 3 - ECONNREFUSED
2026-12-23T04:50:13.1436682Z   ---
2026-12-23T04:50:13.1437037Z   duration_ms: 0.07784
2026-12-23T04:50:13.1437303Z   type: 'test'
2026-12-23T04:50:13.1437607Z   ...
2026-12-23T04:50:13.1437956Z # Subtest: strict mode violation
2026-12-23T04:50:13.1438353Z ok 4 - strict mode violation
2026-12-23T04:50:13.1438613Z   ---
2026-12-23T04:50:13.1438910Z   duration_ms: 0.838956
2026-12-23T04:50:13.1439296Z   type: 'test'
2026-12-23T04:50:13.1439649Z   ...
2026-12-23T04:50:13.1440022Z # Subtest: arbitrary failure
2026-12-23T04:50:13.1440471Z ok 5 - arbitrary failure
2026-12-23T04:50:13.1440849Z   ---
2026-12-23T04:50:13.1441190Z   duration_ms: 0.342067
2026-12-23T04:50:13.1441576Z   type: 'test'
2026-12-23T04:50:13.1441931Z   ...
2026-12-23T04:50:13.1442448Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T04:50:13.1443260Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T04:50:13.1443748Z   ---
2026-12-23T04:50:13.1444110Z   duration_ms: 0.138599
2026-12-23T04:50:13.1444454Z   type: 'test'
2026-12-23T04:50:13.1444720Z   ...
2026-12-23T04:50:13.1445331Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:50:13.1445911Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:50:13.1446376Z   ---
2026-12-23T04:50:13.1446557Z   duration_ms: 1.005475
2026-12-23T04:50:13.1446774Z   type: 'test'
2026-12-23T04:50:13.1446949Z   ...
2026-12-23T04:50:13.1497295Z 1..7
2026-12-23T04:50:13.1497769Z # tests 7
2026-12-23T04:50:13.1498129Z # suites 0
2026-12-23T04:50:13.1498486Z # pass 7
2026-12-23T04:50:13.1498810Z # fail 0
2026-12-23T04:50:13.1499161Z # cancelled 0
2026-12-23T04:50:13.1499534Z # skipped 0
2026-12-23T04:50:13.1499868Z # todo 0
2026-12-23T04:50:13.1500285Z # duration_ms 56.588205
2026-12-23T04:50:13.1565142Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T04:50:13.1565677Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T04:50:13.1587107Z shell: /usr/bin/bash -e {0}
2026-12-23T04:50:13.1587377Z ##[endgroup]
2026-12-23T04:50:13.1966396Z TAP version 13
2026-12-23T04:50:13.7363236Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T04:50:13.7363882Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T04:50:13.7364175Z   ---
2026-12-23T04:50:13.7364423Z   duration_ms: 161.586911
2026-12-23T04:50:13.7364646Z   type: 'test'
2026-12-23T04:50:13.7364831Z   ...
2026-12-23T04:50:13.8489284Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T04:50:13.8490788Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T04:50:13.8494257Z   ---
2026-12-23T04:50:13.8494940Z   duration_ms: 115.582378
2026-12-23T04:50:13.8495519Z   type: 'test'
2026-12-23T04:50:13.8495828Z   ...
2026-12-23T04:50:13.9856414Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T04:50:13.9858627Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T04:50:13.9870399Z   ---
2026-12-23T04:50:13.9871003Z   duration_ms: 136.550718
2026-12-23T04:50:13.9871438Z   type: 'test'
2026-12-23T04:50:13.9871750Z   ...
2026-12-23T04:50:14.0969620Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T04:50:14.0970312Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T04:50:14.0971020Z   ---
2026-12-23T04:50:14.0971304Z   duration_ms: 110.842505
2026-12-23T04:50:14.0971621Z   type: 'test'
2026-12-23T04:50:14.0971881Z   ...
2026-12-23T04:50:14.2073492Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T04:50:14.2074330Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T04:50:14.2076710Z   ---
2026-12-23T04:50:14.2077124Z   duration_ms: 111.134821
2026-12-23T04:50:14.2077482Z   type: 'test'
2026-12-23T04:50:14.2077788Z   ...
2026-12-23T04:50:14.2234603Z 1..5
2026-12-23T04:50:14.2234961Z # tests 5
2026-12-23T04:50:14.2235261Z # suites 0
2026-12-23T04:50:14.2235537Z # pass 5
2026-12-23T04:50:14.2253385Z # fail 0
2026-12-23T04:50:14.2256305Z # cancelled 0
2026-12-23T04:50:14.2256652Z # skipped 0
2026-12-23T04:50:14.2256942Z # todo 0
2026-12-23T04:50:14.2257201Z # duration_ms 1036.435832
2026-12-23T04:50:14.2348934Z Post job cleanup.
2026-12-23T04:50:14.3467992Z (node:7462) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:50:14.3469194Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:50:14.3635718Z Post job cleanup.
2026-12-23T04:50:14.4502459Z [command]/usr/bin/git version
2026-12-23T04:50:14.4547182Z git version 2.56.1
2026-12-23T04:50:14.4586590Z Temporarily overriding HOME='/home/runner/work/_temp/8f155abf-239a-45ef-bf5e-0a78295379d2' before making global git config changes
2026-12-23T04:50:14.4587759Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:50:14.4592491Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:50:14.4630133Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:50:14.4659590Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:50:14.4899645Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:50:14.4930468Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:50:14.5178457Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:50:14.5206673Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:50:14.5579289Z Cleaning up orphan processes
2026-12-23T04:50:14.5908438Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
