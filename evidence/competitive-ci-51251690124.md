2026-12-23T04:58:06.1241918Z Current runner version: '2.338.2'
2026-12-23T04:58:06.1267919Z ##[group]Runner Image Provisioner
2026-12-23T04:58:06.1268821Z Hosted Compute Agent
2026-12-23T04:58:06.1269568Z Version: 20261207.648
2026-12-23T04:58:06.1270269Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T04:58:06.1271108Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T04:58:06.1271926Z Worker ID: {8d5a18a0-9970-4d62-900f-26e41545688f}
2026-12-23T04:58:06.1272701Z Region: westcentralus
2026-12-23T04:58:06.1273308Z Cloud: Azure
2026-12-23T04:58:06.1273967Z ##[endgroup]
2026-12-23T04:58:06.1275691Z ##[group]Operating System
2026-12-23T04:58:06.1276459Z Ubuntu
2026-12-23T04:58:06.1277048Z 26.04.1
2026-12-23T04:58:06.1277640Z LTS
2026-12-23T04:58:06.1278285Z ##[endgroup]
2026-12-23T04:58:06.1278921Z ##[group]Runner Image
2026-12-23T04:58:06.1279975Z Image: ubuntu-26.04
2026-12-23T04:58:06.1280618Z Version: 20261214.36.1
2026-12-23T04:58:06.1281996Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T04:58:06.1283730Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T04:58:06.1284787Z ##[endgroup]
2026-12-23T04:58:06.1286143Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T04:58:06.1288447Z Contents: read
2026-12-23T04:58:06.1289160Z Metadata: read
2026-12-23T04:58:06.1289777Z ##[endgroup]
2026-12-23T04:58:06.1291928Z Secret source: Actions
2026-12-23T04:58:06.1292967Z Cache mode: write
2026-12-23T04:58:06.1293781Z Prepare workflow directory
2026-12-23T04:58:06.1636930Z Prepare all required actions
2026-12-23T04:58:06.1706255Z Getting action download info
2026-12-23T04:58:06.5389348Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T04:58:06.6376225Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T04:58:06.7067123Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T04:58:06.9044074Z Complete job name: dashboard
2026-12-23T04:58:06.9989291Z ##[group]Run actions/checkout@v4
2026-12-23T04:58:06.9990208Z with:
2026-12-23T04:58:06.9990697Z   persist-credentials: false
2026-12-23T04:58:06.9991318Z   repository: babis96/QA-Workstation-
2026-12-23T04:58:06.9995939Z   token: ***
2026-12-23T04:58:06.9996441Z   ssh-strict: true
2026-12-23T04:58:06.9996940Z   ssh-user: git
2026-12-23T04:58:06.9997416Z   clean: true
2026-12-23T04:58:06.9997914Z   sparse-checkout-cone-mode: true
2026-12-23T04:58:06.9998496Z   fetch-depth: 1
2026-12-23T04:58:06.9998981Z   fetch-tags: false
2026-12-23T04:58:06.9999488Z   show-progress: true
2026-12-23T04:58:06.9999980Z   lfs: false
2026-12-23T04:58:07.0000437Z   submodules: false
2026-12-23T04:58:07.0000935Z   set-safe-directory: true
2026-12-23T04:58:07.0001495Z   allow-unsafe-pr-checkout: false
2026-12-23T04:58:07.0002280Z ##[endgroup]
2026-12-23T04:58:07.1116593Z Syncing repository: babis96/QA-Workstation-
2026-12-23T04:58:07.1119508Z ##[group]Getting Git version info
2026-12-23T04:58:07.1120929Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:58:07.1122258Z [command]/usr/bin/git version
2026-12-23T04:58:07.1122846Z git version 2.56.1
2026-12-23T04:58:07.1141655Z ##[endgroup]
2026-12-23T04:58:07.1161243Z Temporarily overriding HOME='/home/runner/work/_temp/7a62bc4c-5fa6-4884-b588-45225def7173' before making global git config changes
2026-12-23T04:58:07.1164891Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:58:07.1167853Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:58:07.1231731Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:58:07.1235069Z ##[group]Initializing the repository
2026-12-23T04:58:07.1240482Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:58:07.1354185Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T04:58:07.1363815Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T04:58:07.1366844Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T04:58:07.1369705Z hint: call:
2026-12-23T04:58:07.1372029Z hint:
2026-12-23T04:58:07.1373376Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T04:58:07.1374765Z hint:
2026-12-23T04:58:07.1376277Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T04:58:07.1378141Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T04:58:07.1380461Z hint:
2026-12-23T04:58:07.1382018Z hint: 	git branch -m <name>
2026-12-23T04:58:07.1382995Z hint:
2026-12-23T04:58:07.1384221Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T04:58:07.1386443Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T04:58:07.1389770Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T04:58:07.1442637Z ##[endgroup]
2026-12-23T04:58:07.1444177Z ##[group]Disabling automatic garbage collection
2026-12-23T04:58:07.1446758Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T04:58:07.1505619Z ##[endgroup]
2026-12-23T04:58:07.1506957Z ##[group]Setting up auth
2026-12-23T04:58:07.1508471Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:58:07.1534346Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:58:07.2077538Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:58:07.2119390Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:58:07.2451164Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:58:07.2492270Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:58:07.2793562Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T04:58:07.2837157Z ##[endgroup]
2026-12-23T04:58:07.2838518Z ##[group]Fetching the repository
2026-12-23T04:58:07.2847349Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +35d52fcf21021b4f3c7d9a2edeaef5f5532f3585:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:58:07.9318618Z From https://github.com/babis96/QA-Workstation-
2026-12-23T04:58:07.9321260Z  * [new ref]         35d52fcf21021b4f3c7d9a2edeaef5f5532f3585 -> origin/design/qa-competitive-advantage
2026-12-23T04:58:07.9330105Z ##[endgroup]
2026-12-23T04:58:07.9331946Z ##[group]Determining the checkout info
2026-12-23T04:58:07.9334004Z ##[endgroup]
2026-12-23T04:58:07.9340013Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T04:58:07.9395874Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T04:58:07.9430497Z ##[group]Checking out the ref
2026-12-23T04:58:07.9436816Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:58:07.9780856Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T04:58:07.9785162Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T04:58:07.9793224Z ##[endgroup]
2026-12-23T04:58:07.9841690Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T04:58:07.9868966Z 35d52fcf21021b4f3c7d9a2edeaef5f5532f3585
2026-12-23T04:58:07.9880491Z ##[group]Removing auth
2026-12-23T04:58:07.9884409Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:58:07.9919707Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:58:08.0217968Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:58:08.0244728Z http.https://github.com/.extraheader
2026-12-23T04:58:08.0254164Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T04:58:08.0294132Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:58:08.0587938Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:58:08.0623380Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:58:08.0910433Z ##[endgroup]
2026-12-23T04:58:08.1373349Z ##[group]Run actions/setup-node@v4
2026-12-23T04:58:08.1374567Z with:
2026-12-23T04:58:08.1375704Z   node-version: 22
2026-12-23T04:58:08.1376707Z   always-auth: false
2026-12-23T04:58:08.1377744Z   check-latest: false
2026-12-23T04:58:08.1388621Z   token: ***
2026-12-23T04:58:08.1389570Z ##[endgroup]
2026-12-23T04:58:08.2847523Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T04:58:08.2852766Z (node:2472) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:58:08.2857527Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:58:08.2861215Z ##[group]Environment details
2026-12-23T04:58:08.6767463Z node: v22.24.0
2026-12-23T04:58:08.6768864Z npm: 10.9.9
2026-12-23T04:58:08.6776834Z yarn: 1.22.22
2026-12-23T04:58:08.6778931Z ##[endgroup]
2026-12-23T04:58:08.6963993Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T04:58:08.6966448Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T04:58:08.7021355Z shell: /usr/bin/bash -e {0}
2026-12-23T04:58:08.7022459Z ##[endgroup]
2026-12-23T04:58:08.7651802Z TAP version 13
2026-12-23T04:58:09.0449303Z # Subtest: missing approval never reports coverage
2026-12-23T04:58:09.0452905Z ok 1 - missing approval never reports coverage
2026-12-23T04:58:09.0455836Z   ---
2026-12-23T04:58:09.0457923Z   duration_ms: 47.020893
2026-12-23T04:58:09.0460145Z   type: 'test'
2026-12-23T04:58:09.0462171Z   ...
2026-12-23T04:58:09.0464706Z # Subtest: approved scope retains missing requirements
2026-12-23T04:58:09.0468085Z ok 2 - approved scope retains missing requirements
2026-12-23T04:58:09.0470693Z   ---
2026-12-23T04:58:09.0472621Z   duration_ms: 44.247403
2026-12-23T04:58:09.0474903Z   type: 'test'
2026-12-23T04:58:09.0477350Z   ...
2026-12-23T04:58:09.0479572Z # Subtest: wrong run fails closed
2026-12-23T04:58:09.0481760Z ok 3 - wrong run fails closed
2026-12-23T04:58:09.0483620Z   ---
2026-12-23T04:58:09.0485602Z   duration_ms: 49.686221
2026-12-23T04:58:09.0487297Z   type: 'test'
2026-12-23T04:58:09.0488484Z   ...
2026-12-23T04:58:09.0489686Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:58:09.0491350Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:58:09.0492688Z   ---
2026-12-23T04:58:09.0493579Z   duration_ms: 49.142686
2026-12-23T04:58:09.0494674Z   type: 'test'
2026-12-23T04:58:09.0495916Z   ...
2026-12-23T04:58:09.0496999Z # Subtest: out of scope fails closed
2026-12-23T04:58:09.0498504Z ok 5 - out of scope fails closed
2026-12-23T04:58:09.0500170Z   ---
2026-12-23T04:58:09.0501543Z   duration_ms: 40.091457
2026-12-23T04:58:09.0503119Z   type: 'test'
2026-12-23T04:58:09.0504526Z   ...
2026-12-23T04:58:09.0570887Z 1..5
2026-12-23T04:58:09.0572158Z # tests 5
2026-12-23T04:58:09.0573728Z # suites 0
2026-12-23T04:58:09.0574826Z # pass 5
2026-12-23T04:58:09.0576173Z # fail 0
2026-12-23T04:58:09.0577079Z # cancelled 0
2026-12-23T04:58:09.0578015Z # skipped 0
2026-12-23T04:58:09.0578908Z # todo 0
2026-12-23T04:58:09.0579845Z # duration_ms 310.040091
2026-12-23T04:58:09.0859973Z ##[group]Run npm ci --ignore-scripts
2026-12-23T04:58:09.0861731Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T04:58:09.0918106Z shell: /usr/bin/bash -e {0}
2026-12-23T04:58:09.0919181Z ##[endgroup]
2026-12-23T04:58:10.1489111Z 
2026-12-23T04:58:10.1490056Z added 5 packages, and audited 6 packages in 994ms
2026-12-23T04:58:10.1495994Z 
2026-12-23T04:58:10.1496273Z found 0 vulnerabilities
2026-12-23T04:58:10.1950396Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T04:58:10.1950937Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T04:58:10.1996719Z shell: /usr/bin/bash -e {0}
2026-12-23T04:58:10.1997026Z ##[endgroup]
2026-12-23T04:58:10.9705615Z Installing dependencies...
2026-12-23T04:58:10.9799529Z Switching to root user to install dependencies...
2026-12-23T04:58:11.0827861Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:58:11.1230162Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T04:58:11.1370440Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T04:58:11.1414703Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T04:58:11.1547156Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T04:58:11.1769379Z Get:8 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T04:58:12.0863459Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T04:58:13.3585050Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T04:58:13.4656072Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T04:58:17.5601769Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T04:58:18.0429548Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T04:58:21.2166676Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T04:58:21.2418932Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T04:58:24.0769085Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T04:58:24.5230591Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T04:58:24.5313045Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T04:58:24.5344455Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T04:58:26.7529054Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T04:58:27.3729662Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T04:58:30.3799208Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T04:58:30.9835167Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T04:58:31.5879320Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T04:58:31.6614139Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T04:58:34.5098685Z Fetched 6229 kB in 21s (302 kB/s)
2026-12-23T04:58:35.3066397Z Reading package lists...
2026-12-23T04:58:35.3348743Z Reading package lists...
2026-12-23T04:58:35.5295813Z Building dependency tree...
2026-12-23T04:58:35.5302856Z Reading state information...
2026-12-23T04:58:35.5691383Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T04:58:35.5692082Z libasound2t64 set to manually installed.
2026-12-23T04:58:35.5692759Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:58:35.5693425Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T04:58:35.5694077Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:58:35.5694664Z libatk1.0-0t64 set to manually installed.
2026-12-23T04:58:35.5695446Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:58:35.5696667Z libatspi2.0-0t64 set to manually installed.
2026-12-23T04:58:35.5697214Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T04:58:35.5697766Z libcairo2 set to manually installed.
2026-12-23T04:58:35.5698352Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T04:58:35.5698956Z libcups2t64 set to manually installed.
2026-12-23T04:58:35.5699541Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T04:58:35.5700092Z libdbus-1-3 set to manually installed.
2026-12-23T04:58:35.5700675Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T04:58:35.5701244Z libdrm2 set to manually installed.
2026-12-23T04:58:35.5701812Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T04:58:35.5702377Z libgbm1 set to manually installed.
2026-12-23T04:58:35.5702957Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T04:58:35.5703548Z libglib2.0-0t64 set to manually installed.
2026-12-23T04:58:35.5704154Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T04:58:35.5704704Z libnspr4 set to manually installed.
2026-12-23T04:58:35.5705447Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T04:58:35.5705995Z libnss3 set to manually installed.
2026-12-23T04:58:35.5706563Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T04:58:35.5707366Z libx11-6 set to manually installed.
2026-12-23T04:58:35.5707955Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T04:58:35.5708543Z libxcb1 set to manually installed.
2026-12-23T04:58:35.5709134Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T04:58:35.5709730Z libxcomposite1 set to manually installed.
2026-12-23T04:58:35.5710273Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T04:58:35.5710808Z libxdamage1 set to manually installed.
2026-12-23T04:58:35.5711365Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T04:58:35.5711935Z libxext6 set to manually installed.
2026-12-23T04:58:35.5712496Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T04:58:35.5713055Z libxfixes3 set to manually installed.
2026-12-23T04:58:35.5713596Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T04:58:35.5714144Z libxkbcommon0 set to manually installed.
2026-12-23T04:58:35.5714714Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T04:58:35.5715422Z libxrandr2 set to manually installed.
2026-12-23T04:58:35.5715961Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T04:58:35.5716725Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T04:58:35.5717500Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T04:58:35.5718096Z libfontconfig1 set to manually installed.
2026-12-23T04:58:35.5718728Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T04:58:35.5719356Z libfreetype6 set to manually installed.
2026-12-23T04:58:35.5719980Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T04:58:35.5720592Z fonts-liberation set to manually installed.
2026-12-23T04:58:35.6351323Z Solving dependencies...
2026-12-23T04:58:35.7328496Z The following additional packages will be installed:
2026-12-23T04:58:35.7335704Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T04:58:35.7343961Z Recommended packages:
2026-12-23T04:58:35.7344473Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T04:58:35.7594081Z The following NEW packages will be installed:
2026-12-23T04:58:35.7594683Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T04:58:35.7601788Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T04:58:35.7602216Z   xfonts-utils
2026-12-23T04:58:35.7608306Z The following packages will be upgraded:
2026-12-23T04:58:35.7612679Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T04:58:35.7835645Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:58:35.7836392Z Need to get 22.2 MB of archives.
2026-12-23T04:58:35.7837095Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T04:58:35.7837836Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:58:35.9652884Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T04:59:42.7287798Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T05:01:07.9239201Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T05:01:09.4560375Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T05:02:02.2363603Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T05:04:22.3329117Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T05:04:22.9215221Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T05:04:24.0991356Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T05:04:28.2815035Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T05:04:38.1087235Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T05:04:39.7251408Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T05:04:46.7034852Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T05:04:51.7444985Z Fetched 22.2 MB in 6min 16s (59.0 kB/s)
2026-12-23T05:04:51.7680308Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T05:04:51.7925843Z (Reading database ... 
2026-12-23T05:04:51.7926681Z (Reading database ... 5%
2026-12-23T05:04:51.7927152Z (Reading database ... 10%
2026-12-23T05:04:51.7927441Z (Reading database ... 15%
2026-12-23T05:04:51.7927697Z (Reading database ... 20%
2026-12-23T05:04:51.7928058Z (Reading database ... 25%
2026-12-23T05:04:51.7928468Z (Reading database ... 30%
2026-12-23T05:04:51.7928890Z (Reading database ... 35%
2026-12-23T05:04:51.7929294Z (Reading database ... 40%
2026-12-23T05:04:51.7929705Z (Reading database ... 45%
2026-12-23T05:04:51.7930123Z (Reading database ... 50%
2026-12-23T05:04:51.8125747Z (Reading database ... 55%
2026-12-23T05:04:51.8522332Z (Reading database ... 60%
2026-12-23T05:04:51.8806201Z (Reading database ... 65%
2026-12-23T05:04:51.9066837Z (Reading database ... 70%
2026-12-23T05:04:51.9336725Z (Reading database ... 75%
2026-12-23T05:04:51.9648249Z (Reading database ... 80%
2026-12-23T05:04:52.0084538Z (Reading database ... 85%
2026-12-23T05:04:52.0386544Z (Reading database ... 90%
2026-12-23T05:04:52.0963413Z (Reading database ... 95%
2026-12-23T05:04:52.0964326Z (Reading database ... 100%
2026-12-23T05:04:52.0965021Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T05:04:52.1013660Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T05:04:52.1124251Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:04:52.1819033Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T05:04:52.1967912Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T05:04:52.1976227Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:04:52.2844133Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T05:04:52.2994314Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T05:04:52.3001453Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:04:52.3243819Z Selecting previously unselected package fonts-unifont.
2026-12-23T05:04:52.3390369Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T05:04:52.3398145Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:04:52.4550994Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T05:04:52.4700841Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T05:04:52.4858194Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:04:52.5927379Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:04:52.5959824Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:04:52.6372839Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:04:52.6393936Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:04:52.6800107Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:04:52.6831273Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:04:52.7109267Z Selecting previously unselected package xfonts-encodings.
2026-12-23T05:04:52.7257569Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T05:04:52.7265241Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:04:52.7578424Z Selecting previously unselected package xfonts-utils.
2026-12-23T05:04:52.7726921Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T05:04:52.7734365Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:04:52.8098727Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T05:04:52.8247950Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T05:04:52.8256974Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:04:52.8601375Z Selecting previously unselected package xfonts-scalable.
2026-12-23T05:04:52.8751681Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T05:04:52.8760208Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:04:52.9244807Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:04:52.9267189Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:04:52.9427673Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:04:52.9446101Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:04:52.9464615Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:04:52.9482453Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:04:52.9550407Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T05:04:52.9566909Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:04:52.9584934Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:04:52.9604211Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:04:52.9622117Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:04:52.9680247Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:04:53.0148730Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:04:53.0593874Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:04:53.0862128Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:04:53.0883147Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:04:53.0894973Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:04:53.8191156Z 
2026-12-23T05:04:53.8192090Z Running kernel seems to be up-to-date.
2026-12-23T05:04:53.8192465Z 
2026-12-23T05:04:53.8193059Z Restarting services...
2026-12-23T05:04:53.8296603Z 
2026-12-23T05:04:53.8297370Z Service restarts being deferred:
2026-12-23T05:04:53.8299390Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:04:53.8299790Z 
2026-12-23T05:04:53.8300843Z No containers need to be restarted.
2026-12-23T05:04:53.8301178Z 
2026-12-23T05:04:53.8301654Z No user sessions are running outdated binaries.
2026-12-23T05:04:53.8301925Z 
2026-12-23T05:04:53.8302237Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:04:54.8922683Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T05:04:55.3255926Z |                                                                                |   0% of 207.9 MiB
2026-12-23T05:04:55.5205035Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T05:04:55.6150064Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T05:04:55.6838946Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T05:04:55.7549312Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T05:04:55.8224542Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T05:04:55.8915926Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T05:04:55.9515560Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T05:04:56.0137008Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T05:04:56.0722139Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T05:04:56.1377284Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T05:04:58.7370133Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T05:04:58.7373473Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T05:04:59.1915982Z |                                                                                |   0% of 2.2 MiB
2026-12-23T05:04:59.2285072Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T05:04:59.2443410Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T05:04:59.2537796Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T05:04:59.2613905Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T05:04:59.2674082Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T05:04:59.2857331Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T05:04:59.2897184Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T05:04:59.2919869Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T05:04:59.2943649Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T05:04:59.2968015Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T05:04:59.3615672Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T05:04:59.3619940Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T05:04:59.8304482Z |                                                                                |   0% of 131.6 MiB
2026-12-23T05:05:00.0224287Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T05:05:00.0871675Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T05:05:00.1514431Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T05:05:00.2065450Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T05:05:00.2672435Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T05:05:00.3135698Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T05:05:00.3567456Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T05:05:00.4029493Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T05:05:00.4466042Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T05:05:00.4883114Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T05:05:02.4831074Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T05:05:02.5155107Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T05:05:02.5156012Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T05:05:02.5208743Z shell: /usr/bin/bash -e {0}
2026-12-23T05:05:02.5209188Z ##[endgroup]
2026-12-23T05:05:02.5487329Z Reading package lists...
2026-12-23T05:05:02.7566454Z Building dependency tree...
2026-12-23T05:05:02.7574200Z Reading state information...
2026-12-23T05:05:02.8758443Z Solving dependencies...
2026-12-23T05:05:02.9772634Z The following additional packages will be installed:
2026-12-23T05:05:02.9779141Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T05:05:02.9785209Z Suggested packages:
2026-12-23T05:05:02.9786030Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T05:05:02.9786639Z   fonts-arphic-uming fonts-nanum
2026-12-23T05:05:02.9980261Z The following NEW packages will be installed:
2026-12-23T05:05:02.9985596Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T05:05:03.0226149Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T05:05:03.0226908Z Need to get 3607 kB of archives.
2026-12-23T05:05:03.0227665Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T05:05:03.0228498Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:05:03.0536282Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T05:05:05.0042617Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T05:05:05.0136584Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T05:05:07.5600423Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T05:05:08.8509351Z Fetched 3607 kB in 6s (649 kB/s)
2026-12-23T05:05:08.8721382Z Selecting previously unselected package poppler-data.
2026-12-23T05:05:08.8786661Z (Reading database ... 
2026-12-23T05:05:08.8787117Z (Reading database ... 5%
2026-12-23T05:05:08.8787549Z (Reading database ... 10%
2026-12-23T05:05:08.8788395Z (Reading database ... 15%
2026-12-23T05:05:08.8788723Z (Reading database ... 20%
2026-12-23T05:05:08.8789010Z (Reading database ... 25%
2026-12-23T05:05:08.8789280Z (Reading database ... 30%
2026-12-23T05:05:08.8789531Z (Reading database ... 35%
2026-12-23T05:05:08.8789790Z (Reading database ... 40%
2026-12-23T05:05:08.8790039Z (Reading database ... 45%
2026-12-23T05:05:08.8790313Z (Reading database ... 50%
2026-12-23T05:05:08.8821151Z (Reading database ... 55%
2026-12-23T05:05:08.8962318Z (Reading database ... 60%
2026-12-23T05:05:08.8988778Z (Reading database ... 65%
2026-12-23T05:05:08.9011818Z (Reading database ... 70%
2026-12-23T05:05:08.9037257Z (Reading database ... 75%
2026-12-23T05:05:08.9105613Z (Reading database ... 80%
2026-12-23T05:05:08.9293475Z (Reading database ... 85%
2026-12-23T05:05:08.9536734Z (Reading database ... 90%
2026-12-23T05:05:08.9648700Z (Reading database ... 95%
2026-12-23T05:05:08.9649098Z (Reading database ... 100%
2026-12-23T05:05:08.9649546Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T05:05:08.9699655Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T05:05:08.9709876Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T05:05:09.0929894Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T05:05:09.1082536Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T05:05:09.1096831Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:05:09.1380435Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T05:05:09.1531265Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:05:09.1539432Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:05:09.1938978Z Selecting previously unselected package poppler-utils.
2026-12-23T05:05:09.2090967Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:05:09.2098977Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:05:09.2704481Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:05:09.2728270Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T05:05:09.2793526Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:05:09.2810850Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:05:09.2831514Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:05:09.2965791Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:05:09.2983943Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:05:09.2996135Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:05:09.8910066Z 
2026-12-23T05:05:09.8910720Z Running kernel seems to be up-to-date.
2026-12-23T05:05:09.8911052Z 
2026-12-23T05:05:09.8911210Z Restarting services...
2026-12-23T05:05:09.9002356Z 
2026-12-23T05:05:09.9003029Z Service restarts being deferred:
2026-12-23T05:05:09.9003720Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:05:09.9004098Z 
2026-12-23T05:05:09.9004622Z No containers need to be restarted.
2026-12-23T05:05:09.9004955Z 
2026-12-23T05:05:09.9005449Z No user sessions are running outdated binaries.
2026-12-23T05:05:09.9005806Z 
2026-12-23T05:05:09.9006260Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:05:10.9693705Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T05:05:10.9694323Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T05:05:10.9733498Z shell: /usr/bin/bash -e {0}
2026-12-23T05:05:10.9733767Z env:
2026-12-23T05:05:10.9734055Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T05:05:10.9734412Z ##[endgroup]
2026-12-23T05:05:11.0246754Z TAP version 13
2026-12-23T05:05:11.8043147Z # Subtest: Chromium renders approved coverage
2026-12-23T05:05:11.8048263Z ok 1 - Chromium renders approved coverage
2026-12-23T05:05:11.8049587Z   ---
2026-12-23T05:05:11.8049958Z   duration_ms: 327.738982
2026-12-23T05:05:11.8050379Z   type: 'test'
2026-12-23T05:05:11.8050723Z   ...
2026-12-23T05:05:12.1388253Z # Subtest: Chromium renders unavailable coverage
2026-12-23T05:05:12.1389727Z ok 2 - Chromium renders unavailable coverage
2026-12-23T05:05:12.1390605Z   ---
2026-12-23T05:05:12.1391008Z   duration_ms: 250.594464
2026-12-23T05:05:12.1391394Z   type: 'test'
2026-12-23T05:05:12.1391711Z   ...
2026-12-23T05:05:12.1394574Z # Subtest: financial report rejects foreign site
2026-12-23T05:05:12.1397335Z ok 3 - financial report rejects foreign site
2026-12-23T05:05:12.1398769Z   ---
2026-12-23T05:05:12.1399572Z   duration_ms: 43.189222
2026-12-23T05:05:12.1399994Z   type: 'test'
2026-12-23T05:05:12.1400378Z   ...
2026-12-23T05:05:14.1456146Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T05:05:14.1457532Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T05:05:14.1458124Z   ---
2026-12-23T05:05:14.1458513Z   duration_ms: 965.163078
2026-12-23T05:05:14.1458982Z   type: 'test'
2026-12-23T05:05:14.1459400Z   ...
2026-12-23T05:05:14.1462491Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:05:14.1464001Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:05:14.1464526Z   ---
2026-12-23T05:05:14.1472550Z   duration_ms: 1079.799286
2026-12-23T05:05:14.1472844Z   type: 'test'
2026-12-23T05:05:14.1473780Z   ...
2026-12-23T05:05:15.3974164Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:05:15.3975495Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:05:15.3976040Z   ---
2026-12-23T05:05:15.3976434Z   duration_ms: 1212.848449
2026-12-23T05:05:15.3976890Z   type: 'test'
2026-12-23T05:05:15.3977295Z   ...
2026-12-23T05:05:15.3978203Z # Subtest: evidence report rejects foreign scope
2026-12-23T05:05:15.3980740Z ok 7 - evidence report rejects foreign scope
2026-12-23T05:05:15.3981176Z   ---
2026-12-23T05:05:15.3981397Z   duration_ms: 40.226635
2026-12-23T05:05:15.3981730Z   type: 'test'
2026-12-23T05:05:15.3981968Z   ...
2026-12-23T05:05:17.2540071Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T05:05:17.2541167Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T05:05:17.2541805Z   ---
2026-12-23T05:05:17.2542153Z   duration_ms: 930.128305
2026-12-23T05:05:17.2542576Z   type: 'test'
2026-12-23T05:05:17.2542901Z   ...
2026-12-23T05:05:17.2543678Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T05:05:17.2551569Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T05:05:17.2552211Z   ---
2026-12-23T05:05:17.2552540Z   duration_ms: 968.622014
2026-12-23T05:05:17.2552897Z   type: 'test'
2026-12-23T05:05:17.2553210Z   ...
2026-12-23T05:05:17.2804586Z 1..9
2026-12-23T05:05:17.2804859Z # tests 9
2026-12-23T05:05:17.2805093Z # suites 0
2026-12-23T05:05:17.2816484Z # pass 9
2026-12-23T05:05:17.2816845Z # fail 0
2026-12-23T05:05:17.2817170Z # cancelled 0
2026-12-23T05:05:17.2817514Z # skipped 0
2026-12-23T05:05:17.2817827Z # todo 0
2026-12-23T05:05:17.2818168Z # duration_ms 6267.462859
2026-12-23T05:05:17.2936529Z ##[group]Run actions/upload-artifact@v4
2026-12-23T05:05:17.2936837Z with:
2026-12-23T05:05:17.2937081Z   name: synthetic-financial-visual-proof
2026-12-23T05:05:17.2937398Z   path: /tmp/competitive-financial*
2026-12-23T05:05:17.2937693Z   retention-days: 1
2026-12-23T05:05:17.2937930Z   if-no-files-found: error
2026-12-23T05:05:17.2938179Z   compression-level: 6
2026-12-23T05:05:17.2938413Z   overwrite: false
2026-12-23T05:05:17.2938644Z   include-hidden-files: false
2026-12-23T05:05:17.2938911Z ##[endgroup]
2026-12-23T05:05:17.4653508Z (node:4199) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:05:17.4654959Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:05:17.4727521Z With the provided path, there will be 5 files uploaded
2026-12-23T05:05:17.4732132Z Artifact name is valid!
2026-12-23T05:05:17.4732851Z Root directory input is valid!
2026-12-23T05:05:17.7819986Z Beginning upload of artifact content to blob storage
2026-12-23T05:05:17.8212608Z (node:4199) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T05:05:18.2118579Z Uploaded bytes 413062
2026-12-23T05:05:18.2663602Z Finished uploading artifact content to blob storage!
2026-12-23T05:05:18.2664484Z SHA256 digest of uploaded artifact zip is df42d6eec357502d689cd0d969897382d82c8c7f868ab077f880d3534c1fd1bd
2026-12-23T05:05:18.2665984Z Finalizing artifact upload
2026-12-23T05:05:18.6475590Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17629251478
2026-12-23T05:05:18.6476679Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 413062 bytes. Artifact ID is 17629251478
2026-12-23T05:05:18.6482800Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51251690124/artifacts/17629251478
2026-12-23T05:05:18.6629440Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T05:05:18.6630023Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T05:05:18.6669423Z shell: /usr/bin/bash -e {0}
2026-12-23T05:05:18.6669710Z ##[endgroup]
2026-12-23T05:05:18.7150992Z TAP version 13
2026-12-23T05:05:19.1270664Z # (node:4218) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:05:19.1272510Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:05:21.3196580Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:05:21.3203183Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:05:21.3204225Z   ---
2026-12-23T05:05:21.3204685Z   duration_ms: 2189.978326
2026-12-23T05:05:21.3205099Z   type: 'test'
2026-12-23T05:05:21.3205661Z   ...
2026-12-23T05:05:23.5296014Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T05:05:23.5297036Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T05:05:23.5298584Z   ---
2026-12-23T05:05:23.5299043Z   duration_ms: 2206.917317
2026-12-23T05:05:23.5299357Z   type: 'test'
2026-12-23T05:05:23.5299601Z   ...
2026-12-23T05:05:23.6909560Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T05:05:23.6910483Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T05:05:23.6911138Z   ---
2026-12-23T05:05:23.6911646Z   duration_ms: 168.457592
2026-12-23T05:05:23.6912220Z   type: 'test'
2026-12-23T05:05:23.6912713Z   ...
2026-12-23T05:05:23.8250264Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T05:05:23.8253996Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T05:05:23.8254849Z   ---
2026-12-23T05:05:23.8255645Z   duration_ms: 134.343977
2026-12-23T05:05:23.8256223Z   type: 'test'
2026-12-23T05:05:23.8256709Z   ...
2026-12-23T05:05:23.9649462Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T05:05:23.9650326Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T05:05:23.9650869Z   ---
2026-12-23T05:05:23.9651212Z   duration_ms: 139.90982
2026-12-23T05:05:23.9651624Z   type: 'test'
2026-12-23T05:05:23.9651958Z   ...
2026-12-23T05:05:24.0960643Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T05:05:24.0961669Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T05:05:24.0962625Z   ---
2026-12-23T05:05:24.0963031Z   duration_ms: 130.912592
2026-12-23T05:05:24.0963435Z   type: 'test'
2026-12-23T05:05:24.0963799Z   ...
2026-12-23T05:05:24.2356073Z # Subtest: Chromium adapter generic unknown
2026-12-23T05:05:24.2357120Z ok 7 - Chromium adapter generic unknown
2026-12-23T05:05:24.2357889Z   ---
2026-12-23T05:05:24.2358294Z   duration_ms: 138.947244
2026-12-23T05:05:24.2358729Z   type: 'test'
2026-12-23T05:05:24.2359085Z   ...
2026-12-23T05:05:24.3742408Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T05:05:24.3743114Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T05:05:24.3743760Z   ---
2026-12-23T05:05:24.3744049Z   duration_ms: 138.468151
2026-12-23T05:05:24.3744342Z   type: 'test'
2026-12-23T05:05:24.3744606Z   ...
2026-12-23T05:05:24.5556635Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T05:05:24.5557705Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T05:05:24.5558256Z   ---
2026-12-23T05:05:24.5558590Z   duration_ms: 181.619994
2026-12-23T05:05:24.5559082Z   type: 'test'
2026-12-23T05:05:24.5559414Z   ...
2026-12-23T05:05:24.7222099Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T05:05:24.7223412Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T05:05:24.7224206Z   ---
2026-12-23T05:05:24.7224711Z   duration_ms: 166.358827
2026-12-23T05:05:24.7225483Z   type: 'test'
2026-12-23T05:05:24.7225966Z   ...
2026-12-23T05:05:24.9014179Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T05:05:24.9015041Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T05:05:24.9015628Z   ---
2026-12-23T05:05:24.9015886Z   duration_ms: 179.408429
2026-12-23T05:05:24.9016335Z   type: 'test'
2026-12-23T05:05:24.9016565Z   ...
2026-12-23T05:05:25.0771261Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T05:05:25.0772266Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T05:05:25.0772816Z   ---
2026-12-23T05:05:25.0773132Z   duration_ms: 174.979921
2026-12-23T05:05:25.0773499Z   type: 'test'
2026-12-23T05:05:25.0773819Z   ...
2026-12-23T05:05:25.2672940Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T05:05:25.2674304Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T05:05:25.2675218Z   ---
2026-12-23T05:05:25.2676064Z   duration_ms: 184.991286
2026-12-23T05:05:25.2676646Z   type: 'test'
2026-12-23T05:05:25.2677155Z   ...
2026-12-23T05:05:25.2678068Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T05:05:25.2679457Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T05:05:25.2680544Z   ---
2026-12-23T05:05:25.2681052Z   duration_ms: 0.750217
2026-12-23T05:05:25.2681605Z   type: 'test'
2026-12-23T05:05:25.2682111Z   ...
2026-12-23T05:05:25.2682897Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T05:05:25.2683901Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T05:05:25.2684724Z   ---
2026-12-23T05:05:25.2685233Z   duration_ms: 0.193726
2026-12-23T05:05:25.2685961Z   type: 'test'
2026-12-23T05:05:25.2686478Z   ...
2026-12-23T05:05:25.2694174Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T05:05:25.2695590Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T05:05:25.2696274Z   ---
2026-12-23T05:05:25.2696789Z   duration_ms: 0.275838
2026-12-23T05:05:25.2697332Z   type: 'test'
2026-12-23T05:05:25.2697824Z   ...
2026-12-23T05:05:25.2698635Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T05:05:25.2699869Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T05:05:25.2700646Z   ---
2026-12-23T05:05:25.2701074Z   duration_ms: 0.550723
2026-12-23T05:05:25.2701590Z   type: 'test'
2026-12-23T05:05:25.2702058Z   ...
2026-12-23T05:05:25.2702851Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T05:05:25.2703791Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T05:05:25.2704306Z   ---
2026-12-23T05:05:25.2704645Z   duration_ms: 0.120848
2026-12-23T05:05:25.2705013Z   type: 'test'
2026-12-23T05:05:25.2705596Z   ...
2026-12-23T05:05:25.2706301Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T05:05:25.2707130Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T05:05:25.2707480Z   ---
2026-12-23T05:05:25.2707713Z   duration_ms: 0.203941
2026-12-23T05:05:25.2707962Z   type: 'test'
2026-12-23T05:05:25.2708182Z   ...
2026-12-23T05:05:28.3224263Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:05:28.3226030Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:05:28.3226752Z   ---
2026-12-23T05:05:28.3227001Z   duration_ms: 3055.064093
2026-12-23T05:05:28.3227266Z   type: 'test'
2026-12-23T05:05:28.3227494Z   ...
2026-12-23T05:05:31.7990884Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:05:31.7992367Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:05:31.7993369Z   ---
2026-12-23T05:05:31.7993855Z   duration_ms: 3476.040889
2026-12-23T05:05:31.7994262Z   type: 'test'
2026-12-23T05:05:31.7994585Z   ...
2026-12-23T05:05:31.7995160Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T05:05:31.7996545Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T05:05:31.7997092Z   ---
2026-12-23T05:05:31.7997407Z   duration_ms: 0.61612
2026-12-23T05:05:31.7998008Z   type: 'test'
2026-12-23T05:05:31.7998323Z   ...
2026-12-23T05:05:34.5292596Z # Subtest: functional guarded platform fixture generic
2026-12-23T05:05:34.5293695Z ok 23 - functional guarded platform fixture generic
2026-12-23T05:05:34.5294576Z   ---
2026-12-23T05:05:34.5294963Z   duration_ms: 2729.525816
2026-12-23T05:05:34.5295529Z   type: 'test'
2026-12-23T05:05:34.5295858Z   ...
2026-12-23T05:05:37.4716473Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T05:05:37.4717520Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T05:05:37.4718826Z   ---
2026-12-23T05:05:37.4719180Z   duration_ms: 2942.862031
2026-12-23T05:05:37.4719564Z   type: 'test'
2026-12-23T05:05:37.4719887Z   ...
2026-12-23T05:05:40.2131499Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T05:05:40.2132844Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T05:05:40.2134145Z   ---
2026-12-23T05:05:40.2134514Z   duration_ms: 2741.003505
2026-12-23T05:05:40.2134932Z   type: 'test'
2026-12-23T05:05:40.2135464Z   ...
2026-12-23T05:05:42.9579132Z # Subtest: functional guarded platform fixture Magento
2026-12-23T05:05:42.9579977Z ok 26 - functional guarded platform fixture Magento
2026-12-23T05:05:42.9581050Z   ---
2026-12-23T05:05:42.9581416Z   duration_ms: 2744.465298
2026-12-23T05:05:42.9581827Z   type: 'test'
2026-12-23T05:05:42.9582148Z   ...
2026-12-23T05:05:45.7253828Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T05:05:45.7265734Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T05:05:45.7266278Z   ---
2026-12-23T05:05:45.7266572Z   duration_ms: 2761.434904
2026-12-23T05:05:45.7266881Z   type: 'test'
2026-12-23T05:05:45.7267108Z   ...
2026-12-23T05:05:45.7267451Z # Subtest: financial threshold boundaries after discount
2026-12-23T05:05:45.7267950Z ok 28 - financial threshold boundaries after discount
2026-12-23T05:05:45.7268275Z   ---
2026-12-23T05:05:45.7268497Z   duration_ms: 0.733443
2026-12-23T05:05:45.7268768Z   type: 'test'
2026-12-23T05:05:45.7268987Z   ...
2026-12-23T05:05:45.7269400Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:05:45.7269966Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:05:45.7270337Z   ---
2026-12-23T05:05:45.7270558Z   duration_ms: 0.31853
2026-12-23T05:05:45.7270796Z   type: 'test'
2026-12-23T05:05:45.7271022Z   ...
2026-12-23T05:05:45.7271395Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T05:05:45.7271915Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T05:05:45.7272274Z   ---
2026-12-23T05:05:45.7272501Z   duration_ms: 0.321114
2026-12-23T05:05:45.7272746Z   type: 'test'
2026-12-23T05:05:45.7272965Z   ...
2026-12-23T05:05:45.7273342Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T05:05:45.7273830Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T05:05:45.7274166Z   ---
2026-12-23T05:05:45.7274395Z   duration_ms: 0.181858
2026-12-23T05:05:45.7274640Z   type: 'test'
2026-12-23T05:05:45.7274856Z   ...
2026-12-23T05:05:45.9756379Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:05:45.9757561Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:05:45.9758232Z   ---
2026-12-23T05:05:45.9760428Z   duration_ms: 254.317161
2026-12-23T05:05:45.9760853Z   type: 'test'
2026-12-23T05:05:45.9761193Z   ...
2026-12-23T05:05:47.3421011Z # Subtest: guarded selector recovery approved
2026-12-23T05:05:47.3423485Z ok 33 - guarded selector recovery approved
2026-12-23T05:05:47.3424032Z   ---
2026-12-23T05:05:47.3424530Z   duration_ms: 1366.824064
2026-12-23T05:05:47.3424938Z   type: 'test'
2026-12-23T05:05:47.3425766Z   ...
2026-12-23T05:05:48.6716906Z # Subtest: guarded selector recovery missing
2026-12-23T05:05:48.6718189Z ok 34 - guarded selector recovery missing
2026-12-23T05:05:48.6718945Z   ---
2026-12-23T05:05:48.6719428Z   duration_ms: 1329.701625
2026-12-23T05:05:48.6720347Z   type: 'test'
2026-12-23T05:05:48.6720684Z   ...
2026-12-23T05:05:49.9962969Z # Subtest: guarded selector recovery wrong-path
2026-12-23T05:05:49.9963905Z ok 35 - guarded selector recovery wrong-path
2026-12-23T05:05:49.9964525Z   ---
2026-12-23T05:05:49.9964870Z   duration_ms: 1322.829048
2026-12-23T05:05:49.9965426Z   type: 'test'
2026-12-23T05:05:49.9965757Z   ...
2026-12-23T05:05:51.3389780Z # Subtest: guarded selector recovery ambiguous
2026-12-23T05:05:51.3390871Z ok 36 - guarded selector recovery ambiguous
2026-12-23T05:05:51.3391404Z   ---
2026-12-23T05:05:51.3391780Z   duration_ms: 1344.038291
2026-12-23T05:05:51.3392152Z   type: 'test'
2026-12-23T05:05:51.3392481Z   ...
2026-12-23T05:05:52.6817875Z # Subtest: guarded selector recovery wrong-target
2026-12-23T05:05:52.6818983Z ok 37 - guarded selector recovery wrong-target
2026-12-23T05:05:52.6819576Z   ---
2026-12-23T05:05:52.6820221Z   duration_ms: 1342.942845
2026-12-23T05:05:52.6820714Z   type: 'test'
2026-12-23T05:05:52.6821070Z   ...
2026-12-23T05:05:54.4514152Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T05:05:54.4516121Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T05:05:54.4516703Z   ---
2026-12-23T05:05:54.4517058Z   duration_ms: 1654.834706
2026-12-23T05:05:54.4517448Z   type: 'test'
2026-12-23T05:05:54.4517775Z   ...
2026-12-23T05:05:55.0000516Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:05:55.0001678Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:05:55.0002258Z   ---
2026-12-23T05:05:55.0002499Z   duration_ms: 667.056982
2026-12-23T05:05:55.0002776Z   type: 'test'
2026-12-23T05:05:55.0003008Z   ...
2026-12-23T05:05:55.0229019Z 1..39
2026-12-23T05:05:55.0229386Z # tests 39
2026-12-23T05:05:55.0229707Z # suites 0
2026-12-23T05:05:55.0229989Z # pass 39
2026-12-23T05:05:55.0230237Z # fail 0
2026-12-23T05:05:55.0230551Z # cancelled 0
2026-12-23T05:05:55.0230885Z # skipped 0
2026-12-23T05:05:55.0231123Z # todo 0
2026-12-23T05:05:55.0231461Z # duration_ms 36319.043483
2026-12-23T05:05:55.0327753Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T05:05:55.0328225Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T05:05:55.0367625Z shell: /usr/bin/bash -e {0}
2026-12-23T05:05:55.0367918Z ##[endgroup]
2026-12-23T05:05:55.0852658Z TAP version 13
2026-12-23T05:05:55.5699349Z # (node:6868) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:05:55.5701576Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:05:55.5849184Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T05:05:55.5856761Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T05:05:55.5865948Z   ---
2026-12-23T05:05:55.5866311Z   duration_ms: 14.099842
2026-12-23T05:05:55.5866712Z   type: 'test'
2026-12-23T05:05:55.5867114Z   ...
2026-12-23T05:05:55.5867825Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:05:55.5868758Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:05:55.5869303Z   ---
2026-12-23T05:05:55.5869592Z   duration_ms: 1.464541
2026-12-23T05:05:55.5869920Z   type: 'test'
2026-12-23T05:05:55.5870217Z   ...
2026-12-23T05:05:55.5870688Z # Subtest: timeout before commit permits safe retry
2026-12-23T05:05:55.5871342Z ok 3 - timeout before commit permits safe retry
2026-12-23T05:05:55.5896436Z   ---
2026-12-23T05:05:55.5896837Z   duration_ms: 0.287224
2026-12-23T05:05:55.5897232Z   type: 'test'
2026-12-23T05:05:55.5897562Z   ...
2026-12-23T05:05:55.5898161Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T05:05:55.5898980Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T05:05:55.5899675Z   ---
2026-12-23T05:05:55.5899998Z   duration_ms: 0.184833
2026-12-23T05:05:55.5900779Z   type: 'test'
2026-12-23T05:05:55.5901050Z   ...
2026-12-23T05:05:55.5901414Z # Subtest: decline and cancellation never create orders
2026-12-23T05:05:55.5902005Z ok 5 - decline and cancellation never create orders
2026-12-23T05:05:55.5902325Z   ---
2026-12-23T05:05:55.5902646Z   duration_ms: 0.249177
2026-12-23T05:05:55.5903013Z   type: 'test'
2026-12-23T05:05:55.5903341Z   ...
2026-12-23T05:05:55.5903821Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:05:55.5904522Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:05:55.5904921Z   ---
2026-12-23T05:05:55.5905229Z   duration_ms: 10.971053
2026-12-23T05:05:55.5905741Z   type: 'test'
2026-12-23T05:05:55.5906061Z   ...
2026-12-23T05:05:56.1165137Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:05:56.1166362Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:05:56.1167011Z   ---
2026-12-23T05:05:56.1167390Z   duration_ms: 958.892044
2026-12-23T05:05:56.1167744Z   type: 'test'
2026-12-23T05:05:56.1168059Z   ...
2026-12-23T05:05:56.1406671Z 1..7
2026-12-23T05:05:56.1407090Z # tests 7
2026-12-23T05:05:56.1407431Z # suites 0
2026-12-23T05:05:56.1407756Z # pass 7
2026-12-23T05:05:56.1408086Z # fail 0
2026-12-23T05:05:56.1410230Z # cancelled 0
2026-12-23T05:05:56.1410616Z # skipped 0
2026-12-23T05:05:56.1410930Z # todo 0
2026-12-23T05:05:56.1411228Z # duration_ms 1066.907803
2026-12-23T05:05:56.1515974Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T05:05:56.1516615Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T05:05:56.1566805Z shell: /usr/bin/bash -e {0}
2026-12-23T05:05:56.1567238Z ##[endgroup]
2026-12-23T05:05:56.2242026Z (node:6948) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:05:57.0586902Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:05:57.0587524Z 
2026-12-23T05:05:57.0587825Z Running 16 tests using 2 workers
2026-12-23T05:05:57.0588198Z 
2026-12-23T05:05:57.5871666Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (59ms)
2026-12-23T05:05:57.6110655Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (57ms)
2026-12-23T05:05:57.6206417Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (26ms)
2026-12-23T05:05:57.6487090Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (30ms)
2026-12-23T05:05:57.6572307Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (26ms)
2026-12-23T05:05:57.6841798Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (15ms)
2026-12-23T05:05:57.6843293Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (21ms)
2026-12-23T05:05:57.7112032Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (16ms)
2026-12-23T05:05:57.7144648Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (26ms)
2026-12-23T05:05:58.2730722Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (468ms)
2026-12-23T05:05:58.3451017Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (541ms)
2026-12-23T05:05:58.7095628Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (428ms)
2026-12-23T05:05:58.8597807Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (507ms)
2026-12-23T05:05:59.1491781Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (431ms)
2026-12-23T05:05:59.3437503Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (476ms)
2026-12-23T05:05:59.4510246Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (297ms)
2026-12-23T05:05:59.5091301Z 
2026-12-23T05:05:59.5096196Z   16 passed (2.6s)
2026-12-23T05:06:00.1096657Z 
2026-12-23T05:06:00.1106055Z Running 16 tests using 2 workers
2026-12-23T05:06:00.1106520Z 
2026-12-23T05:06:00.6497620Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (53ms)
2026-12-23T05:06:00.6877244Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (30ms)
2026-12-23T05:06:00.7081854Z   ✘   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (76ms)
2026-12-23T05:06:00.7500933Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (31ms)
2026-12-23T05:06:01.3209630Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (80ms)
2026-12-23T05:06:01.3673522Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (69ms)
2026-12-23T05:06:01.8862228Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (46ms)
2026-12-23T05:06:01.9632152Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (42ms)
2026-12-23T05:06:01.9793113Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (80ms)
2026-12-23T05:06:03.1313413Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (526ms)
2026-12-23T05:06:03.1852814Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (602ms)
2026-12-23T05:06:03.5511852Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (415ms)
2026-12-23T05:06:03.8685236Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (583ms)
2026-12-23T05:06:03.9794949Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (422ms)
2026-12-23T05:06:04.4217340Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (355ms)
2026-12-23T05:06:04.9750403Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (462ms)
2026-12-23T05:06:05.0414248Z 
2026-12-23T05:06:05.0419724Z 
2026-12-23T05:06:05.0428867Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T05:06:05.0429558Z 
2026-12-23T05:06:05.0429787Z     Error: API-TYPE price
2026-12-23T05:06:05.0430046Z 
2026-12-23T05:06:05.0430415Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:06:05.0430823Z 
2026-12-23T05:06:05.0430979Z     Expected: "number"
2026-12-23T05:06:05.0431366Z     Received: "string"
2026-12-23T05:06:05.0431583Z 
2026-12-23T05:06:05.0431848Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:06:05.0432482Z       38 |             const value=field(body,check.path);
2026-12-23T05:06:05.0433714Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:06:05.0435076Z          |                                                                                                                                            ^
2026-12-23T05:06:05.0436417Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:06:05.0437229Z       41 |           }
2026-12-23T05:06:05.0437587Z       42 |         }
2026-12-23T05:06:05.0438416Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-ssNpnd/tests/api.spec.ts:39:140
2026-12-23T05:06:05.0439061Z 
2026-12-23T05:06:05.0439233Z     Error: API-VALUE price
2026-12-23T05:06:05.0439486Z 
2026-12-23T05:06:05.0439771Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:06:05.0440145Z 
2026-12-23T05:06:05.0440303Z     Expected: 1200
2026-12-23T05:06:05.0440650Z     Received: "1200"
2026-12-23T05:06:05.0440875Z 
2026-12-23T05:06:05.0441141Z       38 |             const value=field(body,check.path);
2026-12-23T05:06:05.0442735Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:06:05.0444204Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:06:05.0445235Z          |                                                                                             ^
2026-12-23T05:06:05.0445945Z       41 |           }
2026-12-23T05:06:05.0446291Z       42 |         }
2026-12-23T05:06:05.0447287Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:06:05.0448340Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-ssNpnd/tests/api.spec.ts:40:93
2026-12-23T05:06:05.0448741Z 
2026-12-23T05:06:05.0449686Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T05:06:05.0450106Z 
2026-12-23T05:06:05.0450542Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:06:05.0451372Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:06:05.0452085Z     Usage:
2026-12-23T05:06:05.0452260Z 
2026-12-23T05:06:05.0453828Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:06:05.0454512Z 
2026-12-23T05:06:05.0454968Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:06:05.0455567Z 
2026-12-23T05:06:05.0456048Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:06:05.0456407Z 
2026-12-23T05:06:05.0456529Z     Error: API-CONTENT-TYPE
2026-12-23T05:06:05.0456711Z 
2026-12-23T05:06:05.0456890Z     expect(received).toMatch(expected)
2026-12-23T05:06:05.0457093Z 
2026-12-23T05:06:05.0457309Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T05:06:05.0457724Z     Received string:  "application/json-seq"
2026-12-23T05:06:05.0457947Z 
2026-12-23T05:06:05.0458135Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:06:05.0458625Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:06:05.0459285Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:06:05.0459800Z          |                                                 ^
2026-12-23T05:06:05.0460281Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:06:05.0460915Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:06:05.0461424Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:06:05.0462201Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-ssNpnd/tests/api.spec.ts:34:49
2026-12-23T05:06:05.0462601Z 
2026-12-23T05:06:05.0463065Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:06:05.0463496Z 
2026-12-23T05:06:05.0463917Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:06:05.0464624Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:06:05.0465090Z     Usage:
2026-12-23T05:06:05.0465226Z 
2026-12-23T05:06:05.0465907Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:06:05.0466345Z 
2026-12-23T05:06:05.0466707Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:06:05.0466989Z 
2026-12-23T05:06:05.0467486Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T05:06:05.0467856Z 
2026-12-23T05:06:05.0468014Z     Error: API-HEADER X-Stock-Version
2026-12-23T05:06:05.0468220Z 
2026-12-23T05:06:05.0468402Z     expect(received).toContain(expected) // indexOf
2026-12-23T05:06:05.0468632Z 
2026-12-23T05:06:05.0468757Z     Expected substring: "v2"
2026-12-23T05:06:05.0469041Z     Received string:    "v1"
2026-12-23T05:06:05.0469208Z 
2026-12-23T05:06:05.0469554Z       27 |         const headers = r.headers();
2026-12-23T05:06:05.0469982Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:06:05.0470519Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T05:06:05.0471024Z          |                                                                    ^
2026-12-23T05:06:05.0471357Z       30 |         }
2026-12-23T05:06:05.0471801Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T05:06:05.0472332Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:06:05.0472909Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-ssNpnd/tests/api.spec.ts:29:68
2026-12-23T05:06:05.0473298Z 
2026-12-23T05:06:05.0473716Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T05:06:05.0474250Z 
2026-12-23T05:06:05.0474658Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:06:05.0475524Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:06:05.0475940Z     Usage:
2026-12-23T05:06:05.0476064Z 
2026-12-23T05:06:05.0476494Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:06:05.0476891Z 
2026-12-23T05:06:05.0477243Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:06:05.0477541Z 
2026-12-23T05:06:05.0477936Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T05:06:05.0478278Z 
2026-12-23T05:06:05.0478384Z     Error: API-STATUS
2026-12-23T05:06:05.0478541Z 
2026-12-23T05:06:05.0478738Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:06:05.0478990Z 
2026-12-23T05:06:05.0479092Z     Expected: 204
2026-12-23T05:06:05.0479347Z     Received: 200
2026-12-23T05:06:05.0479483Z 
2026-12-23T05:06:05.0479698Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:06:05.0480007Z       24 |         }
2026-12-23T05:06:05.0480356Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:06:05.0480763Z          |                                          ^
2026-12-23T05:06:05.0481366Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:06:05.0482061Z       27 |         const headers = r.headers();
2026-12-23T05:06:05.0482483Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:06:05.0483090Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-ssNpnd/tests/api.spec.ts:25:42
2026-12-23T05:06:05.0483480Z 
2026-12-23T05:06:05.0483902Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T05:06:05.0484276Z 
2026-12-23T05:06:05.0484685Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:06:05.0485593Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:06:05.0486011Z     Usage:
2026-12-23T05:06:05.0486130Z 
2026-12-23T05:06:05.0486562Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:06:05.0486953Z 
2026-12-23T05:06:05.0487291Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:06:05.0487587Z 
2026-12-23T05:06:05.0487984Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T05:06:05.0488324Z 
2026-12-23T05:06:05.0488436Z     Error: API-JSON-PARSE
2026-12-23T05:06:05.0488602Z 
2026-12-23T05:06:05.0488881Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:06:05.0489704Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:06:05.0490351Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:06:05.0490836Z          |                                                           ^
2026-12-23T05:06:05.0491364Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:06:05.0491880Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:06:05.0492275Z       38 |             const value=field(body,check.path);
2026-12-23T05:06:05.0492840Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-ssNpnd/tests/api.spec.ts:35:59
2026-12-23T05:06:05.0493557Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-ssNpnd/tests/api.spec.ts:35:24
2026-12-23T05:06:05.0493923Z 
2026-12-23T05:06:05.0494376Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T05:06:05.0494764Z 
2026-12-23T05:06:05.0495159Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:06:05.0496371Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:06:05.0496782Z     Usage:
2026-12-23T05:06:05.0496912Z 
2026-12-23T05:06:05.0497354Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:06:05.0497755Z 
2026-12-23T05:06:05.0498265Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:06:05.0498561Z 
2026-12-23T05:06:05.0498945Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T05:06:05.0499293Z 
2026-12-23T05:06:05.0499403Z     Error: API-STATUS
2026-12-23T05:06:05.0499551Z 
2026-12-23T05:06:05.0499746Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:06:05.0500003Z 
2026-12-23T05:06:05.0500107Z     Expected: 404
2026-12-23T05:06:05.0500340Z     Received: 403
2026-12-23T05:06:05.0500478Z 
2026-12-23T05:06:05.0500686Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:06:05.0500997Z       24 |         }
2026-12-23T05:06:05.0501347Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:06:05.0501758Z          |                                          ^
2026-12-23T05:06:05.0502377Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:06:05.0502898Z       27 |         const headers = r.headers();
2026-12-23T05:06:05.0503314Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:06:05.0503997Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-ssNpnd/tests/api.spec.ts:25:42
2026-12-23T05:06:05.0504433Z 
2026-12-23T05:06:05.0505047Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T05:06:05.0505664Z 
2026-12-23T05:06:05.0506058Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:06:05.0506749Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:06:05.0507178Z     Usage:
2026-12-23T05:06:05.0507310Z 
2026-12-23T05:06:05.0507773Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:06:05.0508198Z 
2026-12-23T05:06:05.0508550Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:06:05.0508833Z 
2026-12-23T05:06:05.0509232Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T05:06:05.0509605Z 
2026-12-23T05:06:05.0509752Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T05:06:05.0509934Z 
2026-12-23T05:06:05.0510108Z     expect(received).toHaveLength(expected)
2026-12-23T05:06:05.0510326Z 
2026-12-23T05:06:05.0510444Z     Expected length: 1
2026-12-23T05:06:05.0510702Z     Received length: 2
2026-12-23T05:06:05.0511143Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T05:06:05.0511483Z 
2026-12-23T05:06:05.0511635Z       40 |         const body=await r.json();
2026-12-23T05:06:05.0512055Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T05:06:05.0512582Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T05:06:05.0513062Z          |                                                   ^
2026-12-23T05:06:05.0513768Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T05:06:05.0514356Z       44 |       });
2026-12-23T05:06:05.0514597Z       45 |     }
2026-12-23T05:06:05.0515113Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-ssNpnd/tests/sandbox.spec.ts:42:51
2026-12-23T05:06:05.0515695Z 
2026-12-23T05:06:05.0516101Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:06:05.0516874Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T05:06:05.0517610Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:06:05.0517895Z 
2026-12-23T05:06:05.0518467Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:06:05.0519170Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T05:06:05.0519865Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:06:05.0520146Z 
2026-12-23T05:06:05.0520744Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T05:06:05.0521166Z 
2026-12-23T05:06:05.0521560Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:06:05.0522259Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:06:05.0522707Z     Usage:
2026-12-23T05:06:05.0522835Z 
2026-12-23T05:06:05.0523330Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:06:05.0523791Z 
2026-12-23T05:06:05.0524137Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:06:05.0524408Z 
2026-12-23T05:06:05.0524805Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T05:06:05.0525160Z 
2026-12-23T05:06:05.0525452Z     Error: CRM-RECEIPT-MISSING
2026-12-23T05:06:05.0525690Z 
2026-12-23T05:06:05.0525899Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:06:05.0526139Z 
2026-12-23T05:06:05.0526251Z     - Expected  - 6
2026-12-23T05:06:05.0526504Z     + Received  + 1
2026-12-23T05:06:05.0526633Z 
2026-12-23T05:06:05.0526738Z     - Array [
2026-12-23T05:06:05.0526966Z     -   Object {
2026-12-23T05:06:05.0527237Z     -     "email": "qa@example.invalid",
2026-12-23T05:06:05.0527605Z     -     "message": "Synthetic QA fixture message",
2026-12-23T05:06:05.0527916Z     -   },
2026-12-23T05:06:05.0528128Z     - ]
2026-12-23T05:06:05.0528342Z     + Array []
2026-12-23T05:06:05.0528478Z 
2026-12-23T05:06:05.0528681Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T05:06:05.0529069Z       72 |       const body=await r.json();
2026-12-23T05:06:05.0529747Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T05:06:05.0530382Z          |                                                   ^
2026-12-23T05:06:05.0530694Z       74 |     });
2026-12-23T05:06:05.0530936Z       75 |   });
2026-12-23T05:06:05.0531171Z       76 | }
2026-12-23T05:06:05.0531670Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-ssNpnd/tests/sandbox.spec.ts:73:51
2026-12-23T05:06:05.0532071Z 
2026-12-23T05:06:05.0532481Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:06:05.0533193Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T05:06:05.0534073Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:06:05.0534365Z 
2026-12-23T05:06:05.0534745Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:06:05.0535603Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T05:06:05.0536304Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:06:05.0536583Z 
2026-12-23T05:06:05.0537016Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T05:06:05.0537409Z 
2026-12-23T05:06:05.0537800Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:06:05.0538461Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:06:05.0538879Z     Usage:
2026-12-23T05:06:05.0539003Z 
2026-12-23T05:06:05.0539481Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:06:05.0539893Z 
2026-12-23T05:06:05.0540239Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:06:05.0540517Z 
2026-12-23T05:06:05.0540608Z   8 failed
2026-12-23T05:06:05.0541125Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T05:06:05.0542024Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:06:05.0542749Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T05:06:05.0543484Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T05:06:05.0544194Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T05:06:05.0545065Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T05:06:05.0546004Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T05:06:05.0546717Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T05:06:05.0547416Z   8 passed (5.0s)
2026-12-23T05:06:05.6452452Z 
2026-12-23T05:06:05.6463455Z Running 16 tests using 2 workers
2026-12-23T05:06:05.6464056Z 
2026-12-23T05:06:06.1905731Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (55ms)
2026-12-23T05:06:06.2192462Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (53ms)
2026-12-23T05:06:06.2287949Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (26ms)
2026-12-23T05:06:06.2597900Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (23ms)
2026-12-23T05:06:06.2867763Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (21ms)
2026-12-23T05:06:06.3116298Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (19ms)
2026-12-23T05:06:06.3144087Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (55ms)
2026-12-23T05:06:06.3443618Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (25ms)
2026-12-23T05:06:06.8444244Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (399ms)
2026-12-23T05:06:07.0747513Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (62ms)
2026-12-23T05:06:07.2186304Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (368ms)
2026-12-23T05:06:07.6727647Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (491ms)
2026-12-23T05:06:07.7226260Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (497ms)
2026-12-23T05:06:08.1413226Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (459ms)
2026-12-23T05:06:08.1917584Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (459ms)
2026-12-23T05:06:08.4161187Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (267ms)
2026-12-23T05:06:08.4821326Z 
2026-12-23T05:06:08.4826176Z 
2026-12-23T05:06:08.4834252Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:06:08.4834907Z 
2026-12-23T05:06:08.4835122Z     Error: API-VALUE items
2026-12-23T05:06:08.4835516Z 
2026-12-23T05:06:08.4835724Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:06:08.4835982Z 
2026-12-23T05:06:08.4836161Z     - Expected  - 1
2026-12-23T05:06:08.4836493Z     + Received  + 1
2026-12-23T05:06:08.4836669Z 
2026-12-23T05:06:08.4836858Z       Array [
2026-12-23T05:06:08.4837208Z         Object {
2026-12-23T05:06:08.4837455Z           "page": 2,
2026-12-23T05:06:08.4837704Z     -     "sku": "T44",
2026-12-23T05:06:08.4837955Z     +     "sku": "T43",
2026-12-23T05:06:08.4838185Z         },
2026-12-23T05:06:08.4838415Z       ]
2026-12-23T05:06:08.4838540Z 
2026-12-23T05:06:08.4838734Z       38 |             const value=field(body,check.path);
2026-12-23T05:06:08.4839524Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:06:08.4840425Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:06:08.4841071Z          |                                                                                             ^
2026-12-23T05:06:08.4841439Z       41 |           }
2026-12-23T05:06:08.4841682Z       42 |         }
2026-12-23T05:06:08.4842732Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:06:08.4844177Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-ssNpnd/tests/api.spec.ts:40:93
2026-12-23T05:06:08.4844843Z 
2026-12-23T05:06:08.4845978Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:06:08.4846928Z 
2026-12-23T05:06:08.4847632Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:06:08.4848664Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:06:08.4849305Z     Usage:
2026-12-23T05:06:08.4849484Z 
2026-12-23T05:06:08.4850252Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:06:08.4850957Z 
2026-12-23T05:06:08.4851580Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:06:08.4852049Z 
2026-12-23T05:06:08.4852196Z   1 failed
2026-12-23T05:06:08.4853060Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:06:08.4853774Z   15 passed (2.9s)
2026-12-23T05:06:08.5001333Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T05:06:08.5162667Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T05:06:08.5163216Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T05:06:08.5202916Z shell: /usr/bin/bash -e {0}
2026-12-23T05:06:08.5203209Z ##[endgroup]
2026-12-23T05:06:08.5689875Z TAP version 13
2026-12-23T05:06:08.6131564Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T05:06:08.6135987Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T05:06:08.6138161Z   ---
2026-12-23T05:06:08.6138604Z   duration_ms: 1.073031
2026-12-23T05:06:08.6139019Z   type: 'test'
2026-12-23T05:06:08.6139364Z   ...
2026-12-23T05:06:08.6146374Z # Subtest: API-VALUE price
2026-12-23T05:06:08.6147094Z ok 2 - API-VALUE price
2026-12-23T05:06:08.6147479Z   ---
2026-12-23T05:06:08.6147817Z   duration_ms: 0.368413
2026-12-23T05:06:08.6148199Z   type: 'test'
2026-12-23T05:06:08.6148671Z   ...
2026-12-23T05:06:08.6149128Z # Subtest: ECONNREFUSED
2026-12-23T05:06:08.6150158Z ok 3 - ECONNREFUSED
2026-12-23T05:06:08.6151159Z   ---
2026-12-23T05:06:08.6151505Z   duration_ms: 0.103773
2026-12-23T05:06:08.6151873Z   type: 'test'
2026-12-23T05:06:08.6152198Z   ...
2026-12-23T05:06:08.6152849Z # Subtest: strict mode violation
2026-12-23T05:06:08.6154001Z ok 4 - strict mode violation
2026-12-23T05:06:08.6154527Z   ---
2026-12-23T05:06:08.6154866Z   duration_ms: 0.937441
2026-12-23T05:06:08.6155258Z   type: 'test'
2026-12-23T05:06:08.6155820Z   ...
2026-12-23T05:06:08.6156733Z # Subtest: arbitrary failure
2026-12-23T05:06:08.6157683Z ok 5 - arbitrary failure
2026-12-23T05:06:08.6158181Z   ---
2026-12-23T05:06:08.6158517Z   duration_ms: 0.287603
2026-12-23T05:06:08.6158933Z   type: 'test'
2026-12-23T05:06:08.6159272Z   ...
2026-12-23T05:06:08.6159897Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T05:06:08.6161209Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T05:06:08.6161706Z   ---
2026-12-23T05:06:08.6162070Z   duration_ms: 0.141218
2026-12-23T05:06:08.6162470Z   type: 'test'
2026-12-23T05:06:08.6162818Z   ...
2026-12-23T05:06:08.6165216Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:06:08.6171220Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:06:08.6172074Z   ---
2026-12-23T05:06:08.6172625Z   duration_ms: 1.033032
2026-12-23T05:06:08.6173196Z   type: 'test'
2026-12-23T05:06:08.6173699Z   ...
2026-12-23T05:06:08.6251642Z 1..7
2026-12-23T05:06:08.6252037Z # tests 7
2026-12-23T05:06:08.6252372Z # suites 0
2026-12-23T05:06:08.6253297Z # pass 7
2026-12-23T05:06:08.6253778Z # fail 0
2026-12-23T05:06:08.6254116Z # cancelled 0
2026-12-23T05:06:08.6254474Z # skipped 0
2026-12-23T05:06:08.6254820Z # todo 0
2026-12-23T05:06:08.6255935Z # duration_ms 68.094183
2026-12-23T05:06:08.6343907Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T05:06:08.6344470Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T05:06:08.6383705Z shell: /usr/bin/bash -e {0}
2026-12-23T05:06:08.6383997Z ##[endgroup]
2026-12-23T05:06:08.6859585Z TAP version 13
2026-12-23T05:06:09.2835615Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T05:06:09.2842643Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T05:06:09.2844427Z   ---
2026-12-23T05:06:09.2845994Z   duration_ms: 183.194964
2026-12-23T05:06:09.2846321Z   type: 'test'
2026-12-23T05:06:09.2846694Z   ...
2026-12-23T05:06:09.4334372Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T05:06:09.4344326Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T05:06:09.4345179Z   ---
2026-12-23T05:06:09.4345685Z   duration_ms: 150.407683
2026-12-23T05:06:09.4346072Z   type: 'test'
2026-12-23T05:06:09.4346391Z   ...
2026-12-23T05:06:09.6003068Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:06:09.6005058Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:06:09.6006902Z   ---
2026-12-23T05:06:09.6007296Z   duration_ms: 167.076273
2026-12-23T05:06:09.6007703Z   type: 'test'
2026-12-23T05:06:09.6007938Z   ...
2026-12-23T05:06:09.7516942Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:06:09.7518061Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:06:09.7518751Z   ---
2026-12-23T05:06:09.7519092Z   duration_ms: 150.722901
2026-12-23T05:06:09.7519489Z   type: 'test'
2026-12-23T05:06:09.7519820Z   ...
2026-12-23T05:06:09.8956338Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T05:06:09.8957264Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T05:06:09.8958279Z   ---
2026-12-23T05:06:09.8958676Z   duration_ms: 144.833821
2026-12-23T05:06:09.8959071Z   type: 'test'
2026-12-23T05:06:09.8959396Z   ...
2026-12-23T05:06:09.9188387Z 1..5
2026-12-23T05:06:09.9188797Z # tests 5
2026-12-23T05:06:09.9189145Z # suites 0
2026-12-23T05:06:09.9189479Z # pass 5
2026-12-23T05:06:09.9189831Z # fail 0
2026-12-23T05:06:09.9190169Z # cancelled 0
2026-12-23T05:06:09.9190538Z # skipped 0
2026-12-23T05:06:09.9190882Z # todo 0
2026-12-23T05:06:09.9191277Z # duration_ms 1244.562596
2026-12-23T05:06:09.9284275Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T05:06:09.9285173Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T05:06:09.9327591Z shell: /usr/bin/bash -e {0}
2026-12-23T05:06:09.9327996Z ##[endgroup]
2026-12-23T05:06:09.9832608Z TAP version 13
2026-12-23T05:06:10.4225687Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T05:06:10.4233822Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T05:06:10.4236505Z   ---
2026-12-23T05:06:10.4236870Z   duration_ms: 1.614271
2026-12-23T05:06:10.4237264Z   type: 'test'
2026-12-23T05:06:10.4237594Z   ...
2026-12-23T05:06:10.4256125Z # Subtest: rejects foreign run and site
2026-12-23T05:06:10.4256942Z ok 2 - rejects foreign run and site
2026-12-23T05:06:10.4257579Z   ---
2026-12-23T05:06:10.4258044Z   duration_ms: 0.334033
2026-12-23T05:06:10.4258542Z   type: 'test'
2026-12-23T05:06:10.4259009Z   ...
2026-12-23T05:06:10.4261543Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T05:06:10.4272033Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T05:06:10.4272740Z   ---
2026-12-23T05:06:10.4273386Z   duration_ms: 0.224982
2026-12-23T05:06:10.4273748Z   type: 'test'
2026-12-23T05:06:10.4274059Z   ...
2026-12-23T05:06:10.7398492Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T05:06:10.7402161Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T05:06:10.7402773Z   ---
2026-12-23T05:06:10.7403130Z   duration_ms: 326.549338
2026-12-23T05:06:10.7403542Z   type: 'test'
2026-12-23T05:06:10.7403880Z   ...
2026-12-23T05:06:10.7612547Z 1..4
2026-12-23T05:06:10.7612985Z # tests 4
2026-12-23T05:06:10.7613339Z # suites 0
2026-12-23T05:06:10.7613729Z # pass 4
2026-12-23T05:06:10.7614871Z # fail 0
2026-12-23T05:06:10.7615227Z # cancelled 0
2026-12-23T05:06:10.7615799Z # skipped 0
2026-12-23T05:06:10.7626828Z # todo 0
2026-12-23T05:06:10.7627263Z # duration_ms 789.946032
2026-12-23T05:06:10.7712443Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T05:06:10.7713031Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T05:06:10.7752485Z shell: /usr/bin/bash -e {0}
2026-12-23T05:06:10.7752774Z ##[endgroup]
2026-12-23T05:06:10.8228941Z TAP version 13
2026-12-23T05:06:11.8842846Z # Subtest: Chromium axe and keyboard clean
2026-12-23T05:06:11.8849552Z ok 1 - Chromium axe and keyboard clean
2026-12-23T05:06:11.8850492Z   ---
2026-12-23T05:06:11.8850826Z   duration_ms: 563.935197
2026-12-23T05:06:11.8851195Z   type: 'test'
2026-12-23T05:06:11.8851498Z   ...
2026-12-23T05:06:12.3973690Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T05:06:12.3976552Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T05:06:12.3977682Z   ---
2026-12-23T05:06:12.3977930Z   duration_ms: 513.317133
2026-12-23T05:06:12.3978197Z   type: 'test'
2026-12-23T05:06:12.3978424Z   ...
2026-12-23T05:06:12.4243731Z 1..2
2026-12-23T05:06:12.4244280Z # tests 2
2026-12-23T05:06:12.4244927Z # suites 0
2026-12-23T05:06:12.4245676Z # pass 2
2026-12-23T05:06:12.4246308Z # fail 0
2026-12-23T05:06:12.4247482Z # cancelled 0
2026-12-23T05:06:12.4247957Z # skipped 0
2026-12-23T05:06:12.4248446Z # todo 0
2026-12-23T05:06:12.4248963Z # duration_ms 1613.09086
2026-12-23T05:06:12.4391766Z Post job cleanup.
2026-12-23T05:06:12.5715008Z (node:8562) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:06:12.5716059Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:06:12.5922862Z Post job cleanup.
2026-12-23T05:06:12.6905832Z [command]/usr/bin/git version
2026-12-23T05:06:12.6954288Z git version 2.56.1
2026-12-23T05:06:12.6996173Z Temporarily overriding HOME='/home/runner/work/_temp/24688dc4-33bd-49fa-a92f-b95ab99e6259' before making global git config changes
2026-12-23T05:06:12.6997683Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:06:12.7001475Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:06:12.7049910Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:06:12.7091657Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:06:12.7457585Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:06:12.7526264Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:06:12.8020456Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:06:12.8083835Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:06:12.8639498Z Cleaning up orphan processes
2026-12-23T05:06:12.9047190Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
