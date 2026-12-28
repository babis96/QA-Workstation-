2026-12-23T04:45:54.5013025Z Current runner version: '2.338.2'
2026-12-23T04:45:54.5032959Z ##[group]Runner Image Provisioner
2026-12-23T04:45:54.5033645Z Hosted Compute Agent
2026-12-23T04:45:54.5034165Z Version: 20261207.648
2026-12-23T04:45:54.5034685Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T04:45:54.5035267Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T04:45:54.5035887Z Worker ID: {b15f70b5-d3c7-475e-94eb-fa9348989611}
2026-12-23T04:45:54.5036470Z Region: westus2
2026-12-23T04:45:54.5036979Z Cloud: Azure
2026-12-23T04:45:54.5037438Z ##[endgroup]
2026-12-23T04:45:54.5038787Z ##[group]Operating System
2026-12-23T04:45:54.5039401Z Ubuntu
2026-12-23T04:45:54.5039834Z 26.04.1
2026-12-23T04:45:54.5040331Z LTS
2026-12-23T04:45:54.5040819Z ##[endgroup]
2026-12-23T04:45:54.5041268Z ##[group]Runner Image
2026-12-23T04:45:54.5041809Z Image: ubuntu-26.04
2026-12-23T04:45:54.5042284Z Version: 20261214.36.1
2026-12-23T04:45:54.5043667Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T04:45:54.5044883Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T04:45:54.5045699Z ##[endgroup]
2026-12-23T04:45:54.5046571Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T04:45:54.5048452Z Contents: read
2026-12-23T04:45:54.5048951Z Metadata: read
2026-12-23T04:45:54.5049425Z ##[endgroup]
2026-12-23T04:45:54.5051105Z Secret source: Actions
2026-12-23T04:45:54.5051856Z Cache mode: write
2026-12-23T04:45:54.5052488Z Prepare workflow directory
2026-12-23T04:45:54.5304463Z Prepare all required actions
2026-12-23T04:45:54.5359234Z Getting action download info
2026-12-23T04:45:54.9692852Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T04:45:55.0785781Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T04:45:55.6153837Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T04:45:55.7709702Z Complete job name: dashboard
2026-12-23T04:45:55.8426393Z ##[group]Run actions/checkout@v4
2026-12-23T04:45:55.8427071Z with:
2026-12-23T04:45:55.8427433Z   persist-credentials: false
2026-12-23T04:45:55.8428022Z   repository: babis96/QA-Workstation-
2026-12-23T04:45:55.8431368Z   token: ***
2026-12-23T04:45:55.8431724Z   ssh-strict: true
2026-12-23T04:45:55.8432083Z   ssh-user: git
2026-12-23T04:45:55.8432432Z   clean: true
2026-12-23T04:45:55.8432798Z   sparse-checkout-cone-mode: true
2026-12-23T04:45:55.8433234Z   fetch-depth: 1
2026-12-23T04:45:55.8433586Z   fetch-tags: false
2026-12-23T04:45:55.8433952Z   show-progress: true
2026-12-23T04:45:55.8434322Z   lfs: false
2026-12-23T04:45:55.8434670Z   submodules: false
2026-12-23T04:45:55.8435048Z   set-safe-directory: true
2026-12-23T04:45:55.8435466Z   allow-unsafe-pr-checkout: false
2026-12-23T04:45:55.8436042Z ##[endgroup]
2026-12-23T04:45:55.9238542Z Syncing repository: babis96/QA-Workstation-
2026-12-23T04:45:55.9240668Z ##[group]Getting Git version info
2026-12-23T04:45:55.9241702Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:45:56.0906201Z [command]/usr/bin/git version
2026-12-23T04:45:56.0942794Z git version 2.56.1
2026-12-23T04:45:56.0958546Z ##[endgroup]
2026-12-23T04:45:56.0971552Z Temporarily overriding HOME='/home/runner/work/_temp/0f6f4597-58e9-4d12-bc8e-8bc90e6a82cb' before making global git config changes
2026-12-23T04:45:56.0973569Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:45:56.0975421Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:45:56.1035823Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:45:56.1038426Z ##[group]Initializing the repository
2026-12-23T04:45:56.1042033Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:45:56.1142264Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T04:45:56.1143779Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T04:45:56.1144831Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T04:45:56.1145481Z hint: call:
2026-12-23T04:45:56.1145827Z hint:
2026-12-23T04:45:56.1146263Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T04:45:56.1146880Z hint:
2026-12-23T04:45:56.1147445Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T04:45:56.1148421Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T04:45:56.1149151Z hint:
2026-12-23T04:45:56.1149537Z hint: 	git branch -m <name>
2026-12-23T04:45:56.1149950Z hint:
2026-12-23T04:45:56.1150498Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T04:45:56.1153587Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T04:45:56.1162057Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T04:45:56.1206182Z ##[endgroup]
2026-12-23T04:45:56.1209749Z ##[group]Disabling automatic garbage collection
2026-12-23T04:45:56.1210447Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T04:45:56.1235302Z ##[endgroup]
2026-12-23T04:45:56.1235920Z ##[group]Setting up auth
2026-12-23T04:45:56.1240419Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:45:56.1266586Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:45:56.3192829Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:45:56.3221409Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:45:56.3449906Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:45:56.3478033Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:45:56.3702860Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T04:45:56.3737114Z ##[endgroup]
2026-12-23T04:45:56.3738036Z ##[group]Fetching the repository
2026-12-23T04:45:56.3745930Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +29b56ec50f5869694c899298fc21e07feeb72db1:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:45:56.9163121Z From https://github.com/babis96/QA-Workstation-
2026-12-23T04:45:56.9165204Z  * [new ref]         29b56ec50f5869694c899298fc21e07feeb72db1 -> origin/design/qa-competitive-advantage
2026-12-23T04:45:56.9169336Z ##[endgroup]
2026-12-23T04:45:56.9170815Z ##[group]Determining the checkout info
2026-12-23T04:45:56.9172539Z ##[endgroup]
2026-12-23T04:45:56.9177170Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T04:45:56.9224994Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T04:45:56.9250107Z ##[group]Checking out the ref
2026-12-23T04:45:56.9253908Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:45:57.0492373Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T04:45:57.2466185Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T04:45:57.2473974Z ##[endgroup]
2026-12-23T04:45:57.2515217Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T04:45:57.2536710Z 29b56ec50f5869694c899298fc21e07feeb72db1
2026-12-23T04:45:57.2545260Z ##[group]Removing auth
2026-12-23T04:45:57.2548011Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:45:57.2573903Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:45:57.2803816Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:45:57.2823549Z http.https://github.com/.extraheader
2026-12-23T04:45:57.2829472Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T04:45:57.2859147Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:45:57.3085237Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:45:57.3112133Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:45:57.3347536Z ##[endgroup]
2026-12-23T04:45:57.3776646Z ##[group]Run actions/setup-node@v4
2026-12-23T04:45:57.3777575Z with:
2026-12-23T04:45:57.3778380Z   node-version: 22
2026-12-23T04:45:57.3779119Z   always-auth: false
2026-12-23T04:45:57.3779886Z   check-latest: false
2026-12-23T04:45:57.3786935Z   token: ***
2026-12-23T04:45:57.3787636Z ##[endgroup]
2026-12-23T04:45:57.5126929Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T04:45:57.5129752Z (node:2201) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:45:57.5132296Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:45:57.5134155Z ##[group]Environment details
2026-12-23T04:45:59.9973120Z node: v22.24.0
2026-12-23T04:45:59.9973523Z npm: 10.9.9
2026-12-23T04:45:59.9973814Z yarn: 1.22.22
2026-12-23T04:45:59.9974871Z ##[endgroup]
2026-12-23T04:46:00.0173531Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T04:46:00.0174000Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T04:46:00.0220221Z shell: /usr/bin/bash -e {0}
2026-12-23T04:46:00.0220461Z ##[endgroup]
2026-12-23T04:46:00.0700478Z TAP version 13
2026-12-23T04:46:00.4514264Z # Subtest: missing approval never reports coverage
2026-12-23T04:46:00.4520352Z ok 1 - missing approval never reports coverage
2026-12-23T04:46:00.4528858Z   ---
2026-12-23T04:46:00.4529281Z   duration_ms: 32.648342
2026-12-23T04:46:00.4529654Z   type: 'test'
2026-12-23T04:46:00.4530014Z   ...
2026-12-23T04:46:00.4530446Z # Subtest: approved scope retains missing requirements
2026-12-23T04:46:00.4530991Z ok 2 - approved scope retains missing requirements
2026-12-23T04:46:00.4531420Z   ---
2026-12-23T04:46:00.4531759Z   duration_ms: 30.905108
2026-12-23T04:46:00.4532093Z   type: 'test'
2026-12-23T04:46:00.4532419Z   ...
2026-12-23T04:46:00.4532804Z # Subtest: wrong run fails closed
2026-12-23T04:46:00.4533208Z ok 3 - wrong run fails closed
2026-12-23T04:46:00.4533902Z   ---
2026-12-23T04:46:00.4534154Z   duration_ms: 223.166002
2026-12-23T04:46:00.4534369Z   type: 'test'
2026-12-23T04:46:00.4534719Z   ...
2026-12-23T04:46:00.4535830Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:46:00.4545041Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:46:00.4546605Z   ---
2026-12-23T04:46:00.4546913Z   duration_ms: 31.800018
2026-12-23T04:46:00.4547211Z   type: 'test'
2026-12-23T04:46:00.4547464Z   ...
2026-12-23T04:46:00.4547979Z # Subtest: out of scope fails closed
2026-12-23T04:46:00.4548427Z ok 5 - out of scope fails closed
2026-12-23T04:46:00.4548731Z   ---
2026-12-23T04:46:00.4548978Z   duration_ms: 29.669031
2026-12-23T04:46:00.4549289Z   type: 'test'
2026-12-23T04:46:00.4549575Z   ...
2026-12-23T04:46:00.4607156Z 1..5
2026-12-23T04:46:00.4607433Z # tests 5
2026-12-23T04:46:00.4608129Z # suites 0
2026-12-23T04:46:00.4628399Z # pass 5
2026-12-23T04:46:00.4628740Z # fail 0
2026-12-23T04:46:00.4629011Z # cancelled 0
2026-12-23T04:46:00.4629329Z # skipped 0
2026-12-23T04:46:00.4629582Z # todo 0
2026-12-23T04:46:00.4629799Z # duration_ms 401.078029
2026-12-23T04:46:00.4735538Z ##[group]Run npm ci --ignore-scripts
2026-12-23T04:46:00.4735953Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T04:46:00.4773410Z shell: /usr/bin/bash -e {0}
2026-12-23T04:46:00.4773644Z ##[endgroup]
2026-12-23T04:46:02.0752183Z 
2026-12-23T04:46:02.0752899Z added 5 packages, and audited 6 packages in 1s
2026-12-23T04:46:02.0759087Z 
2026-12-23T04:46:02.0759247Z found 0 vulnerabilities
2026-12-23T04:46:02.1110226Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T04:46:02.1110632Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T04:46:02.1146040Z shell: /usr/bin/bash -e {0}
2026-12-23T04:46:02.1146254Z ##[endgroup]
2026-12-23T04:46:02.7091895Z Installing dependencies...
2026-12-23T04:46:02.7172155Z Switching to root user to install dependencies...
2026-12-23T04:46:02.8059139Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:46:02.8654560Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T04:46:02.8666137Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T04:46:02.8693123Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T04:46:02.8743115Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T04:46:02.8779247Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T04:46:02.9179846Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T04:46:02.9578647Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T04:46:02.9598908Z Get:16 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T04:46:02.9632634Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T04:46:03.2091241Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T04:46:03.2163395Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T04:46:03.2192651Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T04:46:03.2220703Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T04:46:03.2244022Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T04:46:03.2256353Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T04:46:03.2267140Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T04:46:03.2311372Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T04:46:03.2764335Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T04:46:03.2804669Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T04:46:03.2819089Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T04:46:03.2841471Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T04:46:03.2853282Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T04:46:06.8511653Z Fetched 6229 kB in 1s (9278 kB/s)
2026-12-23T04:46:07.4887989Z Reading package lists...
2026-12-23T04:46:07.7321692Z Reading package lists...
2026-12-23T04:46:07.8716249Z Building dependency tree...
2026-12-23T04:46:07.8723138Z Reading state information...
2026-12-23T04:46:07.9018955Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T04:46:07.9019528Z libasound2t64 set to manually installed.
2026-12-23T04:46:07.9020060Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:46:07.9020601Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T04:46:07.9021115Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:46:07.9021573Z libatk1.0-0t64 set to manually installed.
2026-12-23T04:46:07.9022055Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:46:07.9023100Z libatspi2.0-0t64 set to manually installed.
2026-12-23T04:46:07.9023556Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T04:46:07.9023969Z libcairo2 set to manually installed.
2026-12-23T04:46:07.9024428Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T04:46:07.9024900Z libcups2t64 set to manually installed.
2026-12-23T04:46:07.9025360Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T04:46:07.9025792Z libdbus-1-3 set to manually installed.
2026-12-23T04:46:07.9026264Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T04:46:07.9026717Z libdrm2 set to manually installed.
2026-12-23T04:46:07.9027162Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T04:46:07.9027594Z libgbm1 set to manually installed.
2026-12-23T04:46:07.9028220Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T04:46:07.9028734Z libglib2.0-0t64 set to manually installed.
2026-12-23T04:46:07.9029246Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T04:46:07.9029683Z libnspr4 set to manually installed.
2026-12-23T04:46:07.9030109Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T04:46:07.9030522Z libnss3 set to manually installed.
2026-12-23T04:46:07.9030963Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T04:46:07.9031372Z libx11-6 set to manually installed.
2026-12-23T04:46:07.9031792Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T04:46:07.9032198Z libxcb1 set to manually installed.
2026-12-23T04:46:07.9032652Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T04:46:07.9033140Z libxcomposite1 set to manually installed.
2026-12-23T04:46:07.9033590Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T04:46:07.9033998Z libxdamage1 set to manually installed.
2026-12-23T04:46:07.9034436Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T04:46:07.9034851Z libxext6 set to manually installed.
2026-12-23T04:46:07.9035277Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T04:46:07.9035750Z libxfixes3 set to manually installed.
2026-12-23T04:46:07.9036198Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T04:46:07.9036625Z libxkbcommon0 set to manually installed.
2026-12-23T04:46:07.9037075Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T04:46:07.9037506Z libxrandr2 set to manually installed.
2026-12-23T04:46:07.9038071Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T04:46:07.9038624Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T04:46:07.9039203Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T04:46:07.9039663Z libfontconfig1 set to manually installed.
2026-12-23T04:46:07.9040172Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T04:46:07.9040653Z libfreetype6 set to manually installed.
2026-12-23T04:46:07.9041132Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T04:46:07.9041620Z fonts-liberation set to manually installed.
2026-12-23T04:46:07.9535029Z Solving dependencies...
2026-12-23T04:46:08.0292817Z The following additional packages will be installed:
2026-12-23T04:46:08.0296968Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T04:46:08.0302091Z Recommended packages:
2026-12-23T04:46:08.0302465Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T04:46:08.0505659Z The following NEW packages will be installed:
2026-12-23T04:46:08.0506308Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T04:46:08.0511699Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T04:46:08.0512317Z   xfonts-utils
2026-12-23T04:46:08.0516065Z The following packages will be upgraded:
2026-12-23T04:46:08.0519657Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T04:46:08.0691099Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:46:08.0691477Z Need to get 22.2 MB of archives.
2026-12-23T04:46:08.0691832Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T04:46:08.0692232Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:46:08.0878904Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T04:46:08.1079160Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T04:46:08.1478315Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T04:46:08.1497010Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T04:46:08.1681340Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T04:46:08.2414790Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T04:46:08.2454757Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T04:46:08.2470592Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T04:46:08.2496369Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T04:46:08.2540686Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T04:46:08.2560109Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T04:46:08.2595615Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T04:46:08.6352035Z Fetched 22.2 MB in 0s (109 MB/s)
2026-12-23T04:46:08.6555466Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T04:46:08.6821760Z (Reading database ... 
2026-12-23T04:46:08.6822102Z (Reading database ... 5%
2026-12-23T04:46:08.6822353Z (Reading database ... 10%
2026-12-23T04:46:08.6822552Z (Reading database ... 15%
2026-12-23T04:46:08.6822744Z (Reading database ... 20%
2026-12-23T04:46:08.6823379Z (Reading database ... 25%
2026-12-23T04:46:08.6823729Z (Reading database ... 30%
2026-12-23T04:46:08.6824053Z (Reading database ... 35%
2026-12-23T04:46:08.6824281Z (Reading database ... 40%
2026-12-23T04:46:08.6824482Z (Reading database ... 45%
2026-12-23T04:46:08.6824675Z (Reading database ... 50%
2026-12-23T04:46:08.9939474Z (Reading database ... 55%
2026-12-23T04:46:09.0893771Z (Reading database ... 60%
2026-12-23T04:46:09.1184001Z (Reading database ... 65%
2026-12-23T04:46:09.1451998Z (Reading database ... 70%
2026-12-23T04:46:09.1739082Z (Reading database ... 75%
2026-12-23T04:46:09.2783460Z (Reading database ... 80%
2026-12-23T04:46:09.4812927Z (Reading database ... 85%
2026-12-23T04:46:09.6869641Z (Reading database ... 90%
2026-12-23T04:46:09.8822245Z (Reading database ... 95%
2026-12-23T04:46:09.8822839Z (Reading database ... 100%
2026-12-23T04:46:09.8823196Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T04:46:09.8864948Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T04:46:09.9151270Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:46:10.0588058Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T04:46:10.0711016Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T04:46:10.0717841Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:46:10.3483448Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T04:46:10.3605965Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T04:46:10.3611380Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:46:10.3799151Z Selecting previously unselected package fonts-unifont.
2026-12-23T04:46:10.3914636Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T04:46:10.3920885Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:46:11.3654522Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T04:46:11.3776468Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T04:46:11.4158692Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:46:12.0510569Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:46:12.0728866Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:46:12.1197911Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:46:12.1217643Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:46:12.1703897Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:46:12.1723319Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:46:12.8379260Z Selecting previously unselected package xfonts-encodings.
2026-12-23T04:46:12.8501625Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T04:46:12.8507662Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:46:12.8744780Z Selecting previously unselected package xfonts-utils.
2026-12-23T04:46:12.8861142Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T04:46:12.8867960Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:46:13.0144607Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T04:46:13.0264452Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T04:46:13.0271253Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:46:13.3315086Z Selecting previously unselected package xfonts-scalable.
2026-12-23T04:46:13.3436073Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T04:46:13.3442922Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:46:13.3856736Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:46:13.3876850Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:46:13.4001308Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:46:13.4016860Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:46:13.4032323Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:46:13.4048514Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:46:13.4103078Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T04:46:13.4117975Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:46:13.4135203Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:46:13.4152372Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:46:13.4170212Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:46:13.4218702Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:46:13.4895678Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:46:13.5246774Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:46:17.0399633Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:46:17.0420623Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:46:17.0430664Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:46:19.1476462Z 
2026-12-23T04:46:19.1477044Z Running kernel seems to be up-to-date.
2026-12-23T04:46:19.1477343Z 
2026-12-23T04:46:19.1477967Z Restarting services...
2026-12-23T04:46:19.1562550Z 
2026-12-23T04:46:19.1563131Z Service restarts being deferred:
2026-12-23T04:46:19.1565810Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:46:19.1566045Z 
2026-12-23T04:46:19.1566963Z No containers need to be restarted.
2026-12-23T04:46:19.1567234Z 
2026-12-23T04:46:19.1567543Z No user sessions are running outdated binaries.
2026-12-23T04:46:19.1567933Z 
2026-12-23T04:46:19.1568299Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:46:19.9126139Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T04:46:20.2573869Z |                                                                                |   0% of 207.9 MiB
2026-12-23T04:46:20.4235887Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T04:46:20.4903660Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T04:46:20.5430996Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T04:46:20.5921372Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T04:46:20.6499426Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T04:46:20.7043673Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T04:46:20.7642603Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T04:46:20.8217888Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T04:46:20.8681252Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T04:46:20.9242238Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T04:46:22.9136401Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T04:46:22.9138458Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T04:46:23.2753206Z |                                                                                |   0% of 2.2 MiB
2026-12-23T04:46:23.3248971Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T04:46:23.3475101Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T04:46:23.3605913Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T04:46:23.3701462Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T04:46:23.3778316Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T04:46:23.3843609Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T04:46:23.3895438Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T04:46:23.3942192Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T04:46:23.3988147Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T04:46:23.4019364Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T04:46:23.4465251Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T04:46:23.4467979Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T04:46:23.7696729Z |                                                                                |   0% of 131.6 MiB
2026-12-23T04:46:23.9083384Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T04:46:23.9565369Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T04:46:24.0059912Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T04:46:24.0631185Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T04:46:24.1127502Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T04:46:24.1675313Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T04:46:24.2353593Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T04:46:24.3059337Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T04:46:24.3623370Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T04:46:24.4092964Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T04:46:25.8548896Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T04:46:25.8751955Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T04:46:25.8752276Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T04:46:25.8785438Z shell: /usr/bin/bash -e {0}
2026-12-23T04:46:25.8785656Z ##[endgroup]
2026-12-23T04:46:25.8989702Z Reading package lists...
2026-12-23T04:46:26.0368376Z Building dependency tree...
2026-12-23T04:46:26.0374271Z Reading state information...
2026-12-23T04:46:26.1190558Z Solving dependencies...
2026-12-23T04:46:26.1933492Z The following additional packages will be installed:
2026-12-23T04:46:26.1939563Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T04:46:26.1944646Z Suggested packages:
2026-12-23T04:46:26.1945184Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T04:46:26.1945784Z   fonts-arphic-uming fonts-nanum
2026-12-23T04:46:26.2139270Z The following NEW packages will be installed:
2026-12-23T04:46:26.2142408Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T04:46:26.2313132Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:46:26.2313607Z Need to get 3607 kB of archives.
2026-12-23T04:46:26.2313975Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T04:46:26.2314393Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:46:26.2545934Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T04:46:26.2683662Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T04:46:26.2707091Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T04:46:26.2908574Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T04:46:26.5034856Z Fetched 3607 kB in 0s (49.1 MB/s)
2026-12-23T04:46:26.6078260Z Selecting previously unselected package poppler-data.
2026-12-23T04:46:26.6130251Z (Reading database ... 
2026-12-23T04:46:26.6130590Z (Reading database ... 5%
2026-12-23T04:46:26.6130912Z (Reading database ... 10%
2026-12-23T04:46:26.6131218Z (Reading database ... 15%
2026-12-23T04:46:26.6131821Z (Reading database ... 20%
2026-12-23T04:46:26.6132119Z (Reading database ... 25%
2026-12-23T04:46:26.6132413Z (Reading database ... 30%
2026-12-23T04:46:26.6132707Z (Reading database ... 35%
2026-12-23T04:46:26.6133003Z (Reading database ... 40%
2026-12-23T04:46:26.6133292Z (Reading database ... 45%
2026-12-23T04:46:26.6133582Z (Reading database ... 50%
2026-12-23T04:46:26.6151980Z (Reading database ... 55%
2026-12-23T04:46:26.6251215Z (Reading database ... 60%
2026-12-23T04:46:26.6270646Z (Reading database ... 65%
2026-12-23T04:46:26.6287509Z (Reading database ... 70%
2026-12-23T04:46:26.6306217Z (Reading database ... 75%
2026-12-23T04:46:26.6355390Z (Reading database ... 80%
2026-12-23T04:46:26.6483732Z (Reading database ... 85%
2026-12-23T04:46:26.6658238Z (Reading database ... 90%
2026-12-23T04:46:26.6739335Z (Reading database ... 95%
2026-12-23T04:46:26.6739672Z (Reading database ... 100%
2026-12-23T04:46:26.6740206Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T04:46:26.6779614Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T04:46:26.6786669Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T04:46:26.8172744Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T04:46:26.8296113Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T04:46:26.8309283Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:46:26.8669696Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T04:46:26.8789299Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:46:27.1384442Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:46:27.1851166Z Selecting previously unselected package poppler-utils.
2026-12-23T04:46:27.1974173Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:46:27.1980732Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:46:27.2844925Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:46:27.2877371Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T04:46:27.2932198Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:46:27.2947857Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:46:27.2966449Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:46:27.3072396Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:46:27.3085751Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:46:27.3095602Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:46:27.7664787Z 
2026-12-23T04:46:27.7665342Z Running kernel seems to be up-to-date.
2026-12-23T04:46:27.7665649Z 
2026-12-23T04:46:27.7665756Z Restarting services...
2026-12-23T04:46:27.7735937Z 
2026-12-23T04:46:27.7736302Z Service restarts being deferred:
2026-12-23T04:46:27.7736757Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:46:27.7736975Z 
2026-12-23T04:46:27.7737630Z No containers need to be restarted.
2026-12-23T04:46:27.7737949Z 
2026-12-23T04:46:27.7738105Z No user sessions are running outdated binaries.
2026-12-23T04:46:27.7738275Z 
2026-12-23T04:46:27.7738592Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:46:28.5312840Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T04:46:28.5313316Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T04:46:28.5346082Z shell: /usr/bin/bash -e {0}
2026-12-23T04:46:28.5346293Z env:
2026-12-23T04:46:28.5346519Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T04:46:28.5346794Z ##[endgroup]
2026-12-23T04:46:28.5706463Z TAP version 13
2026-12-23T04:46:29.6429242Z # Subtest: Chromium renders approved coverage
2026-12-23T04:46:29.6442852Z ok 1 - Chromium renders approved coverage
2026-12-23T04:46:29.6443169Z   ---
2026-12-23T04:46:29.6443361Z   duration_ms: 700.025218
2026-12-23T04:46:29.6443567Z   type: 'test'
2026-12-23T04:46:29.6443738Z   ...
2026-12-23T04:46:30.4934090Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:46:30.4935756Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:46:30.4936374Z   ---
2026-12-23T04:46:30.4936762Z   duration_ms: 791.393402
2026-12-23T04:46:30.4936973Z   type: 'test'
2026-12-23T04:46:30.4937154Z   ...
2026-12-23T04:46:30.4939403Z # Subtest: financial report rejects foreign site
2026-12-23T04:46:30.4941541Z ok 3 - financial report rejects foreign site
2026-12-23T04:46:30.4942292Z   ---
2026-12-23T04:46:30.4942468Z   duration_ms: 32.404834
2026-12-23T04:46:30.4942674Z   type: 'test'
2026-12-23T04:46:30.4948503Z   ...
2026-12-23T04:46:32.1756754Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T04:46:32.1757498Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T04:46:32.1758111Z   ---
2026-12-23T04:46:32.1758387Z   duration_ms: 769.549779
2026-12-23T04:46:32.1758694Z   type: 'test'
2026-12-23T04:46:32.1758955Z   ...
2026-12-23T04:46:32.1760503Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:46:32.1761681Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:46:32.1762649Z   ---
2026-12-23T04:46:32.1762843Z   duration_ms: 942.009709
2026-12-23T04:46:32.1763048Z   type: 'test'
2026-12-23T04:46:32.1763213Z   ...
2026-12-23T04:46:33.1093295Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:46:33.1094212Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:46:33.1094717Z   ---
2026-12-23T04:46:33.1094985Z   duration_ms: 965.749556
2026-12-23T04:46:33.1095324Z   type: 'test'
2026-12-23T04:46:33.1095587Z   ...
2026-12-23T04:46:33.1276075Z 1..6
2026-12-23T04:46:33.1276361Z # tests 6
2026-12-23T04:46:33.1276613Z # suites 0
2026-12-23T04:46:33.1276860Z # pass 6
2026-12-23T04:46:33.1277101Z # fail 0
2026-12-23T04:46:33.1277342Z # cancelled 0
2026-12-23T04:46:33.1277620Z # skipped 0
2026-12-23T04:46:33.1278237Z # todo 0
2026-12-23T04:46:33.1278699Z # duration_ms 4565.769273
2026-12-23T04:46:33.1395356Z ##[group]Run actions/upload-artifact@v4
2026-12-23T04:46:33.1395735Z with:
2026-12-23T04:46:33.1396040Z   name: synthetic-financial-visual-proof
2026-12-23T04:46:33.1396417Z   path: /tmp/competitive-financial*
2026-12-23T04:46:33.1396752Z   retention-days: 1
2026-12-23T04:46:33.1397046Z   if-no-files-found: error
2026-12-23T04:46:33.1397352Z   compression-level: 6
2026-12-23T04:46:33.1397638Z   overwrite: false
2026-12-23T04:46:33.1398106Z   include-hidden-files: false
2026-12-23T04:46:33.1398430Z ##[endgroup]
2026-12-23T04:46:33.2733426Z (node:3531) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:46:33.2734112Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:46:33.2799470Z With the provided path, there will be 5 files uploaded
2026-12-23T04:46:33.2808310Z Artifact name is valid!
2026-12-23T04:46:33.2808908Z Root directory input is valid!
2026-12-23T04:46:33.6177238Z Beginning upload of artifact content to blob storage
2026-12-23T04:46:33.6480052Z (node:3531) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T04:46:34.2195813Z Uploaded bytes 413197
2026-12-23T04:46:34.3014746Z Finished uploading artifact content to blob storage!
2026-12-23T04:46:34.3015664Z SHA256 digest of uploaded artifact zip is 805f9485c68825a9ff7f1d53d691bbffb8362440d6fc50497c7db6bb963cc4b9
2026-12-23T04:46:34.3016399Z Finalizing artifact upload
2026-12-23T04:46:34.7009963Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17627047883
2026-12-23T04:46:34.7010762Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 413197 bytes. Artifact ID is 17627047883
2026-12-23T04:46:34.7016315Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51249873342/artifacts/17627047883
2026-12-23T04:46:34.7139639Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T04:46:34.7140076Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T04:46:34.7173355Z shell: /usr/bin/bash -e {0}
2026-12-23T04:46:34.7173587Z ##[endgroup]
2026-12-23T04:46:34.7544450Z TAP version 13
2026-12-23T04:46:35.0855817Z # (node:3550) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:46:35.0856842Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:46:36.7282870Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:46:36.7289913Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:46:36.7290459Z   ---
2026-12-23T04:46:36.7290728Z   duration_ms: 1640.59016
2026-12-23T04:46:36.7291082Z   type: 'test'
2026-12-23T04:46:36.7291382Z   ...
2026-12-23T04:46:38.4106286Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:46:38.4107063Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T04:46:38.4107514Z   ---
2026-12-23T04:46:38.4107949Z   duration_ms: 1680.098842
2026-12-23T04:46:38.4108629Z   type: 'test'
2026-12-23T04:46:38.4108875Z   ...
2026-12-23T04:46:38.5414166Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T04:46:38.5415605Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T04:46:38.5416117Z   ---
2026-12-23T04:46:38.5416366Z   duration_ms: 136.529247
2026-12-23T04:46:38.5416724Z   type: 'test'
2026-12-23T04:46:38.5417036Z   ...
2026-12-23T04:46:38.7189895Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T04:46:38.7190721Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T04:46:38.7191183Z   ---
2026-12-23T04:46:38.7191482Z   duration_ms: 177.606438
2026-12-23T04:46:38.7191803Z   type: 'test'
2026-12-23T04:46:38.7192161Z   ...
2026-12-23T04:46:38.8239437Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T04:46:38.8240359Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T04:46:38.8240871Z   ---
2026-12-23T04:46:38.8241163Z   duration_ms: 104.947366
2026-12-23T04:46:38.8241494Z   type: 'test'
2026-12-23T04:46:38.8241774Z   ...
2026-12-23T04:46:38.9391106Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T04:46:38.9393417Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T04:46:38.9393814Z   ---
2026-12-23T04:46:38.9394074Z   duration_ms: 114.864634
2026-12-23T04:46:38.9394394Z   type: 'test'
2026-12-23T04:46:38.9394647Z   ...
2026-12-23T04:46:39.0414710Z # Subtest: Chromium adapter generic unknown
2026-12-23T04:46:39.0415295Z ok 7 - Chromium adapter generic unknown
2026-12-23T04:46:39.0415649Z   ---
2026-12-23T04:46:39.0415932Z   duration_ms: 102.049676
2026-12-23T04:46:39.0416237Z   type: 'test'
2026-12-23T04:46:39.0416495Z   ...
2026-12-23T04:46:39.4651995Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T04:46:39.4653102Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T04:46:39.4653736Z   ---
2026-12-23T04:46:39.4654111Z   duration_ms: 423.385833
2026-12-23T04:46:39.4654518Z   type: 'test'
2026-12-23T04:46:39.4654872Z   ...
2026-12-23T04:46:39.6052402Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T04:46:39.6053196Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T04:46:39.6053646Z   ---
2026-12-23T04:46:39.6053929Z   duration_ms: 140.362807
2026-12-23T04:46:39.6054247Z   type: 'test'
2026-12-23T04:46:39.6054521Z   ...
2026-12-23T04:46:39.7388521Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T04:46:39.7389375Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T04:46:39.7389707Z   ---
2026-12-23T04:46:39.7389890Z   duration_ms: 133.623411
2026-12-23T04:46:39.7390090Z   type: 'test'
2026-12-23T04:46:39.7390260Z   ...
2026-12-23T04:46:39.8663928Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T04:46:39.8664991Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T04:46:39.8666319Z   ---
2026-12-23T04:46:39.8666818Z   duration_ms: 127.47398
2026-12-23T04:46:39.8667284Z   type: 'test'
2026-12-23T04:46:39.8667655Z   ...
2026-12-23T04:46:40.0033769Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T04:46:40.0034677Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T04:46:40.0035289Z   ---
2026-12-23T04:46:40.0035709Z   duration_ms: 137.030968
2026-12-23T04:46:40.0046484Z   type: 'test'
2026-12-23T04:46:40.0046761Z   ...
2026-12-23T04:46:40.2714956Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T04:46:40.2715911Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T04:46:40.2716508Z   ---
2026-12-23T04:46:40.2716873Z   duration_ms: 262.563625
2026-12-23T04:46:40.2717261Z   type: 'test'
2026-12-23T04:46:40.2717597Z   ...
2026-12-23T04:46:40.2718588Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T04:46:40.2719425Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T04:46:40.2720017Z   ---
2026-12-23T04:46:40.2720362Z   duration_ms: 0.574348
2026-12-23T04:46:40.2721197Z   type: 'test'
2026-12-23T04:46:40.2721503Z   ...
2026-12-23T04:46:40.2721993Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T04:46:40.2722644Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T04:46:40.2723077Z   ---
2026-12-23T04:46:40.2723335Z   duration_ms: 0.180095
2026-12-23T04:46:40.2723628Z   type: 'test'
2026-12-23T04:46:40.2723897Z   ...
2026-12-23T04:46:40.2724345Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T04:46:40.2724967Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T04:46:40.2725409Z   ---
2026-12-23T04:46:40.2725658Z   duration_ms: 0.1394
2026-12-23T04:46:40.2725925Z   type: 'test'
2026-12-23T04:46:40.2726172Z   ...
2026-12-23T04:46:40.2726715Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T04:46:40.2727461Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T04:46:40.2728067Z   ---
2026-12-23T04:46:40.2728298Z   duration_ms: 0.408436
2026-12-23T04:46:40.2728573Z   type: 'test'
2026-12-23T04:46:40.2728806Z   ...
2026-12-23T04:46:40.2729312Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T04:46:40.2730011Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T04:46:40.2730497Z   ---
2026-12-23T04:46:40.2730756Z   duration_ms: 0.097183
2026-12-23T04:46:40.2731043Z   type: 'test'
2026-12-23T04:46:40.2731295Z   ...
2026-12-23T04:46:40.2731757Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T04:46:40.2732295Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T04:46:40.2732559Z   ---
2026-12-23T04:46:40.2732740Z   duration_ms: 0.124657
2026-12-23T04:46:40.2732934Z   type: 'test'
2026-12-23T04:46:40.2733102Z   ...
2026-12-23T04:46:42.3797198Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:46:42.3801989Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:46:42.3802751Z   ---
2026-12-23T04:46:42.3803248Z   duration_ms: 2109.144736
2026-12-23T04:46:42.3803515Z   type: 'test'
2026-12-23T04:46:42.3803710Z   ...
2026-12-23T04:46:44.5531222Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:46:44.5532610Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:46:44.5533190Z   ---
2026-12-23T04:46:44.5536502Z   duration_ms: 2173.038801
2026-12-23T04:46:44.5536810Z   type: 'test'
2026-12-23T04:46:44.5537063Z   ...
2026-12-23T04:46:44.5537507Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T04:46:44.5538582Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T04:46:44.5538998Z   ---
2026-12-23T04:46:44.5539241Z   duration_ms: 0.464215
2026-12-23T04:46:44.5539550Z   type: 'test'
2026-12-23T04:46:44.5539819Z   ...
2026-12-23T04:46:46.7253895Z # Subtest: functional guarded platform fixture generic
2026-12-23T04:46:46.7254865Z ok 23 - functional guarded platform fixture generic
2026-12-23T04:46:46.7255674Z   ---
2026-12-23T04:46:46.7256098Z   duration_ms: 2172.211226
2026-12-23T04:46:46.7256406Z   type: 'test'
2026-12-23T04:46:46.7256659Z   ...
2026-12-23T04:46:48.8913991Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T04:46:48.8914868Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T04:46:48.8915514Z   ---
2026-12-23T04:46:48.8915812Z   duration_ms: 2165.873938
2026-12-23T04:46:48.8916036Z   type: 'test'
2026-12-23T04:46:48.8916221Z   ...
2026-12-23T04:46:51.0328426Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T04:46:51.0328914Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T04:46:51.0329188Z   ---
2026-12-23T04:46:51.0329375Z   duration_ms: 2141.04088
2026-12-23T04:46:51.0329574Z   type: 'test'
2026-12-23T04:46:51.0329743Z   ...
2026-12-23T04:46:53.1764037Z # Subtest: functional guarded platform fixture Magento
2026-12-23T04:46:53.1764857Z ok 26 - functional guarded platform fixture Magento
2026-12-23T04:46:53.1765318Z   ---
2026-12-23T04:46:53.1765526Z   duration_ms: 2143.57725
2026-12-23T04:46:53.1765778Z   type: 'test'
2026-12-23T04:46:53.1765963Z   ...
2026-12-23T04:46:55.3242405Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T04:46:55.3243078Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T04:46:55.3244703Z   ---
2026-12-23T04:46:55.3245028Z   duration_ms: 2141.521865
2026-12-23T04:46:55.3245360Z   type: 'test'
2026-12-23T04:46:55.3245624Z   ...
2026-12-23T04:46:55.3246170Z # Subtest: financial threshold boundaries after discount
2026-12-23T04:46:55.3246836Z ok 28 - financial threshold boundaries after discount
2026-12-23T04:46:55.3247470Z   ---
2026-12-23T04:46:55.3248086Z   duration_ms: 0.505731
2026-12-23T04:46:55.3248842Z   type: 'test'
2026-12-23T04:46:55.3249260Z   ...
2026-12-23T04:46:55.3249990Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:46:55.3250753Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:46:55.3251174Z   ---
2026-12-23T04:46:55.3251464Z   duration_ms: 0.256927
2026-12-23T04:46:55.3251780Z   type: 'test'
2026-12-23T04:46:55.3252074Z   ...
2026-12-23T04:46:55.3252500Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T04:46:55.3253051Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T04:46:55.3253463Z   ---
2026-12-23T04:46:55.3253747Z   duration_ms: 0.196936
2026-12-23T04:46:55.3254061Z   type: 'test'
2026-12-23T04:46:55.3254343Z   ...
2026-12-23T04:46:55.3254760Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T04:46:55.3255283Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T04:46:55.3255672Z   ---
2026-12-23T04:46:55.3255950Z   duration_ms: 0.196015
2026-12-23T04:46:55.3256257Z   type: 'test'
2026-12-23T04:46:55.3256542Z   ...
2026-12-23T04:46:55.5004089Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:46:55.5004882Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:46:55.5008042Z   ---
2026-12-23T04:46:55.5008267Z   duration_ms: 183.937232
2026-12-23T04:46:55.5008488Z   type: 'test'
2026-12-23T04:46:55.5008671Z   ...
2026-12-23T04:46:55.5161372Z 1..32
2026-12-23T04:46:55.5161636Z # tests 32
2026-12-23T04:46:55.5161872Z # suites 0
2026-12-23T04:46:55.5162136Z # pass 32
2026-12-23T04:46:55.5162513Z # fail 0
2026-12-23T04:46:55.5162868Z # cancelled 0
2026-12-23T04:46:55.5163183Z # skipped 0
2026-12-23T04:46:55.5163500Z # todo 0
2026-12-23T04:46:55.5164190Z # duration_ms 20770.394574
2026-12-23T04:46:55.5237533Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T04:46:55.5238116Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T04:46:55.5271044Z shell: /usr/bin/bash -e {0}
2026-12-23T04:46:55.5271263Z ##[endgroup]
2026-12-23T04:46:55.5633692Z TAP version 13
2026-12-23T04:46:55.9215144Z # (node:5666) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:46:55.9216231Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:46:55.9316709Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T04:46:55.9321694Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T04:46:55.9322367Z   ---
2026-12-23T04:46:55.9322656Z   duration_ms: 8.698289
2026-12-23T04:46:55.9323051Z   type: 'test'
2026-12-23T04:46:55.9323337Z   ...
2026-12-23T04:46:55.9325678Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:46:55.9326604Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:46:55.9327123Z   ---
2026-12-23T04:46:55.9327387Z   duration_ms: 0.920596
2026-12-23T04:46:55.9327928Z   type: 'test'
2026-12-23T04:46:55.9328572Z   ...
2026-12-23T04:46:55.9329275Z # Subtest: timeout before commit permits safe retry
2026-12-23T04:46:55.9330618Z ok 3 - timeout before commit permits safe retry
2026-12-23T04:46:55.9331667Z   ---
2026-12-23T04:46:55.9331934Z   duration_ms: 0.176786
2026-12-23T04:46:55.9332239Z   type: 'test'
2026-12-23T04:46:55.9332492Z   ...
2026-12-23T04:46:55.9333090Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T04:46:55.9333857Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T04:46:55.9334354Z   ---
2026-12-23T04:46:55.9334631Z   duration_ms: 0.726964
2026-12-23T04:46:55.9335010Z   type: 'test'
2026-12-23T04:46:55.9335304Z   ...
2026-12-23T04:46:55.9335767Z # Subtest: decline and cancellation never create orders
2026-12-23T04:46:55.9336416Z ok 5 - decline and cancellation never create orders
2026-12-23T04:46:55.9336882Z   ---
2026-12-23T04:46:55.9337143Z   duration_ms: 0.204247
2026-12-23T04:46:55.9337549Z   type: 'test'
2026-12-23T04:46:55.9338208Z   ...
2026-12-23T04:46:55.9338866Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:46:55.9346718Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:46:55.9347290Z   ---
2026-12-23T04:46:55.9347864Z   duration_ms: 6.424995
2026-12-23T04:46:55.9353763Z   type: 'test'
2026-12-23T04:46:55.9354250Z   ...
2026-12-23T04:46:56.4998352Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:46:56.4999243Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:46:56.4999790Z   ---
2026-12-23T04:46:56.5000092Z   duration_ms: 885.987703
2026-12-23T04:46:56.5000443Z   type: 'test'
2026-12-23T04:46:56.5000726Z   ...
2026-12-23T04:46:56.5186874Z 1..7
2026-12-23T04:46:56.5187157Z # tests 7
2026-12-23T04:46:56.5187421Z # suites 0
2026-12-23T04:46:56.5187867Z # pass 7
2026-12-23T04:46:56.5188118Z # fail 0
2026-12-23T04:46:56.5188363Z # cancelled 0
2026-12-23T04:46:56.5188650Z # skipped 0
2026-12-23T04:46:56.5189063Z # todo 0
2026-12-23T04:46:56.5189364Z # duration_ms 964.131658
2026-12-23T04:46:56.6146947Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T04:46:56.6147359Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T04:46:56.6181388Z shell: /usr/bin/bash -e {0}
2026-12-23T04:46:56.6181606Z ##[endgroup]
2026-12-23T04:46:57.0966908Z (node:5746) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:46:57.0967512Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:46:57.8370203Z 
2026-12-23T04:46:57.8370765Z Running 16 tests using 2 workers
2026-12-23T04:46:57.8373407Z 
2026-12-23T04:46:58.2455535Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (39ms)
2026-12-23T04:46:58.2512288Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (40ms)
2026-12-23T04:46:58.2699366Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (17ms)
2026-12-23T04:46:58.2829811Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (24ms)
2026-12-23T04:46:58.2887666Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (12ms)
2026-12-23T04:46:58.3051274Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (14ms)
2026-12-23T04:46:58.3064726Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (9ms)
2026-12-23T04:46:58.3209641Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (11ms)
2026-12-23T04:46:58.3313156Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (22ms)
2026-12-23T04:46:58.7736055Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (364ms)
2026-12-23T04:46:58.7990671Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (396ms)
2026-12-23T04:46:59.0772188Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (299ms)
2026-12-23T04:46:59.1713661Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (363ms)
2026-12-23T04:46:59.4672840Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (386ms)
2026-12-23T04:46:59.5922395Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (414ms)
2026-12-23T04:46:59.7335326Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (263ms)
2026-12-23T04:46:59.7831554Z 
2026-12-23T04:46:59.7835342Z   16 passed (2.1s)
2026-12-23T04:47:00.2298252Z 
2026-12-23T04:47:00.2299106Z Running 16 tests using 2 workers
2026-12-23T04:47:00.2299593Z 
2026-12-23T04:47:00.6670112Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (42ms)
2026-12-23T04:47:00.6914235Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (19ms)
2026-12-23T04:47:00.7121733Z   ✘   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (67ms)
2026-12-23T04:47:00.7619496Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (33ms)
2026-12-23T04:47:01.1643736Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (56ms)
2026-12-23T04:47:01.2078467Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (45ms)
2026-12-23T04:47:01.5917947Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (34ms)
2026-12-23T04:47:01.6393966Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (28ms)
2026-12-23T04:47:01.6655681Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (54ms)
2026-12-23T04:47:02.5213838Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (383ms)
2026-12-23T04:47:02.5416224Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (429ms)
2026-12-23T04:47:02.8320100Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (304ms)
2026-12-23T04:47:03.0675563Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (459ms)
2026-12-23T04:47:03.1551496Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (319ms)
2026-12-23T04:47:04.4114038Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (863ms)
2026-12-23T04:47:05.2042372Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (1.7s)
2026-12-23T04:47:05.7751676Z 
2026-12-23T04:47:05.7757935Z 
2026-12-23T04:47:05.7765872Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T04:47:05.7766349Z 
2026-12-23T04:47:05.7766548Z     Error: API-TYPE price
2026-12-23T04:47:05.7766779Z 
2026-12-23T04:47:05.7767015Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:47:05.7767286Z 
2026-12-23T04:47:05.7767407Z     Expected: "number"
2026-12-23T04:47:05.7767835Z     Received: "string"
2026-12-23T04:47:05.7768002Z 
2026-12-23T04:47:05.7768176Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:47:05.7768662Z       38 |             const value=field(body,check.path);
2026-12-23T04:47:05.7769612Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:47:05.7770650Z          |                                                                                                                                            ^
2026-12-23T04:47:05.7771533Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:47:05.7772505Z       41 |           }
2026-12-23T04:47:05.7772772Z       42 |         }
2026-12-23T04:47:05.7773387Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-nqSs89/tests/api.spec.ts:39:140
2026-12-23T04:47:05.7773886Z 
2026-12-23T04:47:05.7774003Z     Error: API-VALUE price
2026-12-23T04:47:05.7774191Z 
2026-12-23T04:47:05.7774343Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:47:05.7774637Z 
2026-12-23T04:47:05.7774722Z     Expected: 1200
2026-12-23T04:47:05.7774898Z     Received: "1200"
2026-12-23T04:47:05.7775012Z 
2026-12-23T04:47:05.7775148Z       38 |             const value=field(body,check.path);
2026-12-23T04:47:05.7775720Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:47:05.7776649Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:47:05.7777181Z          |                                                                                             ^
2026-12-23T04:47:05.7777471Z       41 |           }
2026-12-23T04:47:05.7777662Z       42 |         }
2026-12-23T04:47:05.7778496Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:47:05.7779394Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-nqSs89/tests/api.spec.ts:40:93
2026-12-23T04:47:05.7779704Z 
2026-12-23T04:47:05.7781697Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T04:47:05.7782052Z 
2026-12-23T04:47:05.7782425Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:47:05.7782969Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:47:05.7783333Z     Usage:
2026-12-23T04:47:05.7783428Z 
2026-12-23T04:47:05.7784108Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:47:05.7784522Z 
2026-12-23T04:47:05.7784962Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:47:05.7785326Z 
2026-12-23T04:47:05.7785794Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:47:05.7786260Z 
2026-12-23T04:47:05.7786389Z     Error: API-CONTENT-TYPE
2026-12-23T04:47:05.7786629Z 
2026-12-23T04:47:05.7786772Z     expect(received).toMatch(expected)
2026-12-23T04:47:05.7786946Z 
2026-12-23T04:47:05.7787159Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T04:47:05.7787519Z     Received string:  "application/json-seq"
2026-12-23T04:47:05.7787953Z 
2026-12-23T04:47:05.7788121Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:47:05.7788680Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:47:05.7789201Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:47:05.7789599Z          |                                                 ^
2026-12-23T04:47:05.7789973Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:47:05.7790462Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:47:05.7790854Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:47:05.7791296Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-nqSs89/tests/api.spec.ts:34:49
2026-12-23T04:47:05.7791591Z 
2026-12-23T04:47:05.7792009Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:47:05.7792332Z 
2026-12-23T04:47:05.7792658Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:47:05.7793184Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:47:05.7793512Z     Usage:
2026-12-23T04:47:05.7793602Z 
2026-12-23T04:47:05.7793952Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:47:05.7794269Z 
2026-12-23T04:47:05.7794533Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:47:05.7794756Z 
2026-12-23T04:47:05.7795058Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T04:47:05.7795328Z 
2026-12-23T04:47:05.7795441Z     Error: API-HEADER X-Stock-Version
2026-12-23T04:47:05.7795600Z 
2026-12-23T04:47:05.7795735Z     expect(received).toContain(expected) // indexOf
2026-12-23T04:47:05.7795908Z 
2026-12-23T04:47:05.7796030Z     Expected substring: "v2"
2026-12-23T04:47:05.7796261Z     Received string:    "v1"
2026-12-23T04:47:05.7796388Z 
2026-12-23T04:47:05.7796632Z       27 |         const headers = r.headers();
2026-12-23T04:47:05.7796954Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:47:05.7797361Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T04:47:05.7797896Z          |                                                                    ^
2026-12-23T04:47:05.7798158Z       30 |         }
2026-12-23T04:47:05.7798503Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T04:47:05.7798896Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:47:05.7799335Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-nqSs89/tests/api.spec.ts:29:68
2026-12-23T04:47:05.7799633Z 
2026-12-23T04:47:05.7799963Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T04:47:05.7800271Z 
2026-12-23T04:47:05.7800601Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:47:05.7801136Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:47:05.7801452Z     Usage:
2026-12-23T04:47:05.7801550Z 
2026-12-23T04:47:05.7801876Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:47:05.7802181Z 
2026-12-23T04:47:05.7802450Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:47:05.7802661Z 
2026-12-23T04:47:05.7802969Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T04:47:05.7803250Z 
2026-12-23T04:47:05.7803337Z     Error: API-STATUS
2026-12-23T04:47:05.7803447Z 
2026-12-23T04:47:05.7803599Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:47:05.7803938Z 
2026-12-23T04:47:05.7804011Z     Expected: 204
2026-12-23T04:47:05.7804206Z     Received: 200
2026-12-23T04:47:05.7804300Z 
2026-12-23T04:47:05.7804568Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:47:05.7804881Z       24 |         }
2026-12-23T04:47:05.7805287Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:47:05.7805763Z          |                                          ^
2026-12-23T04:47:05.7806447Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:47:05.7807037Z       27 |         const headers = r.headers();
2026-12-23T04:47:05.7807507Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:47:05.7808355Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-nqSs89/tests/api.spec.ts:25:42
2026-12-23T04:47:05.7808827Z 
2026-12-23T04:47:05.7809346Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T04:47:05.7809816Z 
2026-12-23T04:47:05.7810300Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:47:05.7811098Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:47:05.7811561Z     Usage:
2026-12-23T04:47:05.7811701Z 
2026-12-23T04:47:05.7812216Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:47:05.7812702Z 
2026-12-23T04:47:05.7813131Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:47:05.7813464Z 
2026-12-23T04:47:05.7813952Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T04:47:05.7814380Z 
2026-12-23T04:47:05.7814496Z     Error: API-JSON-PARSE
2026-12-23T04:47:05.7814687Z 
2026-12-23T04:47:05.7815018Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:47:05.7815998Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:47:05.7816865Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:47:05.7817511Z          |                                                           ^
2026-12-23T04:47:05.7818305Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:47:05.7818950Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:47:05.7819419Z       38 |             const value=field(body,check.path);
2026-12-23T04:47:05.7820126Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-nqSs89/tests/api.spec.ts:35:59
2026-12-23T04:47:05.7821028Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-nqSs89/tests/api.spec.ts:35:24
2026-12-23T04:47:05.7821653Z 
2026-12-23T04:47:05.7822200Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T04:47:05.7822670Z 
2026-12-23T04:47:05.7823160Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:47:05.7823943Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:47:05.7824406Z     Usage:
2026-12-23T04:47:05.7824544Z 
2026-12-23T04:47:05.7825072Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:47:05.7825546Z 
2026-12-23T04:47:05.7825958Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:47:05.7826302Z 
2026-12-23T04:47:05.7826770Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T04:47:05.7827188Z 
2026-12-23T04:47:05.7827304Z     Error: API-STATUS
2026-12-23T04:47:05.7827490Z 
2026-12-23T04:47:05.7827807Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:47:05.7828103Z 
2026-12-23T04:47:05.7828207Z     Expected: 404
2026-12-23T04:47:05.7828446Z     Received: 403
2026-12-23T04:47:05.7828586Z 
2026-12-23T04:47:05.7828809Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:47:05.7829157Z       24 |         }
2026-12-23T04:47:05.7829539Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:47:05.7829994Z          |                                          ^
2026-12-23T04:47:05.7830689Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:47:05.7831275Z       27 |         const headers = r.headers();
2026-12-23T04:47:05.7831737Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:47:05.7832477Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-nqSs89/tests/api.spec.ts:25:42
2026-12-23T04:47:05.7832948Z 
2026-12-23T04:47:05.7833615Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T04:47:05.7834119Z 
2026-12-23T04:47:05.7834606Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:47:05.7835424Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:47:05.7835905Z     Usage:
2026-12-23T04:47:05.7836039Z 
2026-12-23T04:47:05.7836602Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:47:05.7837111Z 
2026-12-23T04:47:05.7837530Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:47:05.7838005Z 
2026-12-23T04:47:05.7838481Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T04:47:05.7838913Z 
2026-12-23T04:47:05.7839082Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T04:47:05.7839283Z 
2026-12-23T04:47:05.7839462Z     expect(received).toHaveLength(expected)
2026-12-23T04:47:05.7839765Z 
2026-12-23T04:47:05.7839884Z     Expected length: 1
2026-12-23T04:47:05.7840173Z     Received length: 2
2026-12-23T04:47:05.7840695Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T04:47:05.7841051Z 
2026-12-23T04:47:05.7841197Z       40 |         const body=await r.json();
2026-12-23T04:47:05.7841629Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T04:47:05.7842293Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T04:47:05.7842803Z          |                                                   ^
2026-12-23T04:47:05.7843545Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T04:47:05.7844197Z       44 |       });
2026-12-23T04:47:05.7844614Z       45 |     }
2026-12-23T04:47:05.7845232Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-nqSs89/tests/sandbox.spec.ts:42:51
2026-12-23T04:47:05.7845761Z 
2026-12-23T04:47:05.7846234Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:47:05.7847057Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T04:47:05.7847980Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:47:05.7848319Z 
2026-12-23T04:47:05.7848753Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:47:05.7849659Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T04:47:05.7850543Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:47:05.7850941Z 
2026-12-23T04:47:05.7851698Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T04:47:05.7852243Z 
2026-12-23T04:47:05.7852690Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:47:05.7853472Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:47:05.7853942Z     Usage:
2026-12-23T04:47:05.7854065Z 
2026-12-23T04:47:05.7854594Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:47:05.7855087Z 
2026-12-23T04:47:05.7855528Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:47:05.7855877Z 
2026-12-23T04:47:05.7856391Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T04:47:05.7856863Z 
2026-12-23T04:47:05.7857020Z     Error: CRM-RECEIPT-MISSING
2026-12-23T04:47:05.7857243Z 
2026-12-23T04:47:05.7857488Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:47:05.7857911Z 
2026-12-23T04:47:05.7858030Z     - Expected  - 6
2026-12-23T04:47:05.7858312Z     + Received  + 1
2026-12-23T04:47:05.7858465Z 
2026-12-23T04:47:05.7858576Z     - Array [
2026-12-23T04:47:05.7858810Z     -   Object {
2026-12-23T04:47:05.7859091Z     -     "email": "qa@example.invalid",
2026-12-23T04:47:05.7859466Z     -     "message": "Synthetic QA fixture message",
2026-12-23T04:47:05.7859795Z     -   },
2026-12-23T04:47:05.7860005Z     - ]
2026-12-23T04:47:05.7860201Z     + Array []
2026-12-23T04:47:05.7860330Z 
2026-12-23T04:47:05.7860538Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T04:47:05.7860948Z       72 |       const body=await r.json();
2026-12-23T04:47:05.7861672Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T04:47:05.7862624Z          |                                                   ^
2026-12-23T04:47:05.7862996Z       74 |     });
2026-12-23T04:47:05.7863248Z       75 |   });
2026-12-23T04:47:05.7863494Z       76 | }
2026-12-23T04:47:05.7864106Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-nqSs89/tests/sandbox.spec.ts:73:51
2026-12-23T04:47:05.7864617Z 
2026-12-23T04:47:05.7865126Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:47:05.7865986Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T04:47:05.7866843Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:47:05.7867177Z 
2026-12-23T04:47:05.7867633Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:47:05.7868541Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T04:47:05.7869374Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:47:05.7869717Z 
2026-12-23T04:47:05.7870227Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T04:47:05.7870714Z 
2026-12-23T04:47:05.7871182Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:47:05.7871982Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:47:05.7872454Z     Usage:
2026-12-23T04:47:05.7872587Z 
2026-12-23T04:47:05.7873149Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:47:05.7873667Z 
2026-12-23T04:47:05.7874072Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:47:05.7874418Z 
2026-12-23T04:47:05.7874517Z   8 failed
2026-12-23T04:47:05.7875124Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T04:47:05.7876148Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:47:05.7877044Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T04:47:05.7878051Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T04:47:05.7878954Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T04:47:05.7879828Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T04:47:05.7880718Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T04:47:05.7881621Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T04:47:05.7882309Z   8 passed (5.2s)
2026-12-23T04:47:06.2393893Z 
2026-12-23T04:47:06.2408883Z Running 16 tests using 2 workers
2026-12-23T04:47:06.2412048Z 
2026-12-23T04:47:06.6979961Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (38ms)
2026-12-23T04:47:06.7215545Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (20ms)
2026-12-23T04:47:06.7331378Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (42ms)
2026-12-23T04:47:06.7562126Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (15ms)
2026-12-23T04:47:06.7825556Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (16ms)
2026-12-23T04:47:06.7913973Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (40ms)
2026-12-23T04:47:06.7969132Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (11ms)
2026-12-23T04:47:06.8171299Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (14ms)
2026-12-23T04:47:07.1929408Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (305ms)
2026-12-23T04:47:07.3359382Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (47ms)
2026-12-23T04:47:07.5512812Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (351ms)
2026-12-23T04:47:07.7788085Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (356ms)
2026-12-23T04:47:07.9555979Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (394ms)
2026-12-23T04:47:08.1612624Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (378ms)
2026-12-23T04:47:08.2912437Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (330ms)
2026-12-23T04:47:08.4179903Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (252ms)
2026-12-23T04:47:08.4701254Z 
2026-12-23T04:47:08.4704674Z 
2026-12-23T04:47:08.4710938Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:47:08.4711441Z 
2026-12-23T04:47:08.4711576Z     Error: API-VALUE items
2026-12-23T04:47:08.4711769Z 
2026-12-23T04:47:08.4711960Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:47:08.4712160Z 
2026-12-23T04:47:08.4712253Z     - Expected  - 1
2026-12-23T04:47:08.4712567Z     + Received  + 1
2026-12-23T04:47:08.4712725Z 
2026-12-23T04:47:08.4712843Z       Array [
2026-12-23T04:47:08.4713121Z         Object {
2026-12-23T04:47:08.4713362Z           "page": 2,
2026-12-23T04:47:08.4713651Z     -     "sku": "T44",
2026-12-23T04:47:08.4713958Z     +     "sku": "T43",
2026-12-23T04:47:08.4714239Z         },
2026-12-23T04:47:08.4714492Z       ]
2026-12-23T04:47:08.4714628Z 
2026-12-23T04:47:08.4715141Z       38 |             const value=field(body,check.path);
2026-12-23T04:47:08.4716156Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:47:08.4717367Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:47:08.4718372Z          |                                                                                             ^
2026-12-23T04:47:08.4718836Z       41 |           }
2026-12-23T04:47:08.4719116Z       42 |         }
2026-12-23T04:47:08.4720195Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:47:08.4721557Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-nqSs89/tests/api.spec.ts:40:93
2026-12-23T04:47:08.4722136Z 
2026-12-23T04:47:08.4722593Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:47:08.4723183Z 
2026-12-23T04:47:08.4723633Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:47:08.4724408Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:47:08.4724882Z     Usage:
2026-12-23T04:47:08.4725014Z 
2026-12-23T04:47:08.4725593Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:47:08.4726122Z 
2026-12-23T04:47:08.4726571Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:47:08.4726940Z 
2026-12-23T04:47:08.4727057Z   1 failed
2026-12-23T04:47:08.4727910Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:47:08.4728507Z   15 passed (2.3s)
2026-12-23T04:47:08.4849909Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T04:47:08.4992044Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T04:47:08.4992450Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T04:47:08.5025779Z shell: /usr/bin/bash -e {0}
2026-12-23T04:47:08.5026000Z ##[endgroup]
2026-12-23T04:47:08.5393138Z TAP version 13
2026-12-23T04:47:08.5737351Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T04:47:08.5742723Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T04:47:08.5743430Z   ---
2026-12-23T04:47:08.5744069Z   duration_ms: 0.820185
2026-12-23T04:47:08.5744706Z   type: 'test'
2026-12-23T04:47:08.5745120Z   ...
2026-12-23T04:47:08.5745773Z # Subtest: API-VALUE price
2026-12-23T04:47:08.5746850Z ok 2 - API-VALUE price
2026-12-23T04:47:08.5747484Z   ---
2026-12-23T04:47:08.5747916Z   duration_ms: 0.2854
2026-12-23T04:47:08.5748196Z   type: 'test'
2026-12-23T04:47:08.5748490Z   ...
2026-12-23T04:47:08.5749043Z # Subtest: ECONNREFUSED
2026-12-23T04:47:08.5751127Z ok 3 - ECONNREFUSED
2026-12-23T04:47:08.5752004Z   ---
2026-12-23T04:47:08.5759416Z   duration_ms: 0.078328
2026-12-23T04:47:08.5759972Z   type: 'test'
2026-12-23T04:47:08.5760402Z   ...
2026-12-23T04:47:08.5761140Z # Subtest: strict mode violation
2026-12-23T04:47:08.5761710Z ok 4 - strict mode violation
2026-12-23T04:47:08.5762325Z   ---
2026-12-23T04:47:08.5762756Z   duration_ms: 0.613664
2026-12-23T04:47:08.5763200Z   type: 'test'
2026-12-23T04:47:08.5763597Z   ...
2026-12-23T04:47:08.5764012Z # Subtest: arbitrary failure
2026-12-23T04:47:08.5764508Z ok 5 - arbitrary failure
2026-12-23T04:47:08.5764955Z   ---
2026-12-23T04:47:08.5765350Z   duration_ms: 0.221283
2026-12-23T04:47:08.5765784Z   type: 'test'
2026-12-23T04:47:08.5766180Z   ...
2026-12-23T04:47:08.5766725Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T04:47:08.5767383Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T04:47:08.5768539Z   ---
2026-12-23T04:47:08.5768934Z   duration_ms: 0.108653
2026-12-23T04:47:08.5769377Z   type: 'test'
2026-12-23T04:47:08.5769782Z   ...
2026-12-23T04:47:08.5770505Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:47:08.5771505Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:47:08.5772186Z   ---
2026-12-23T04:47:08.5772579Z   duration_ms: 0.765312
2026-12-23T04:47:08.5773009Z   type: 'test'
2026-12-23T04:47:08.5773408Z   ...
2026-12-23T04:47:08.5830373Z 1..7
2026-12-23T04:47:08.5830643Z # tests 7
2026-12-23T04:47:08.5830914Z # suites 0
2026-12-23T04:47:08.5831163Z # pass 7
2026-12-23T04:47:08.5831407Z # fail 0
2026-12-23T04:47:08.5831667Z # cancelled 0
2026-12-23T04:47:08.5831943Z # skipped 0
2026-12-23T04:47:08.5832196Z # todo 0
2026-12-23T04:47:08.5832598Z # duration_ms 52.489186
2026-12-23T04:47:08.5942056Z Post job cleanup.
2026-12-23T04:47:08.6898925Z (node:6747) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:47:08.6899694Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:47:08.7063255Z Post job cleanup.
2026-12-23T04:47:08.7826836Z [command]/usr/bin/git version
2026-12-23T04:47:08.7864496Z git version 2.56.1
2026-12-23T04:47:08.7893566Z Temporarily overriding HOME='/home/runner/work/_temp/fb73aa9e-49ff-4d28-beed-028dd717bca4' before making global git config changes
2026-12-23T04:47:08.7894724Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:47:08.7898181Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:47:08.7931700Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:47:08.7961676Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:47:08.8224503Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:47:08.8265090Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:47:08.8533755Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:47:08.8569491Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:47:08.8943526Z Cleaning up orphan processes
2026-12-23T04:47:08.9259862Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
