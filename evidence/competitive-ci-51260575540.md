2026-12-23T05:54:48.1278534Z Current runner version: '2.338.2'
2026-12-23T05:54:48.1305100Z ##[group]Runner Image Provisioner
2026-12-23T05:54:48.1306006Z Hosted Compute Agent
2026-12-23T05:54:48.1306676Z Version: 20261207.648
2026-12-23T05:54:48.1307377Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T05:54:48.1308125Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T05:54:48.1308878Z Worker ID: {5285aa3a-059f-476c-8216-5a74de8397d0}
2026-12-23T05:54:48.1309577Z Region: westus
2026-12-23T05:54:48.1310150Z Cloud: Azure
2026-12-23T05:54:48.1310737Z ##[endgroup]
2026-12-23T05:54:48.1312501Z ##[group]Operating System
2026-12-23T05:54:48.1313261Z Ubuntu
2026-12-23T05:54:48.1313787Z 26.04.1
2026-12-23T05:54:48.1314278Z LTS
2026-12-23T05:54:48.1314889Z ##[endgroup]
2026-12-23T05:54:48.1315438Z ##[group]Runner Image
2026-12-23T05:54:48.1316548Z Image: ubuntu-26.04
2026-12-23T05:54:48.1317134Z Version: 20261214.36.1
2026-12-23T05:54:48.1318479Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T05:54:48.1320014Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T05:54:48.1321028Z ##[endgroup]
2026-12-23T05:54:48.1322293Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T05:54:48.1324599Z Contents: read
2026-12-23T05:54:48.1325317Z Metadata: read
2026-12-23T05:54:48.1325862Z ##[endgroup]
2026-12-23T05:54:48.1328173Z Secret source: Actions
2026-12-23T05:54:48.1329137Z Cache mode: write
2026-12-23T05:54:48.1330002Z Prepare workflow directory
2026-12-23T05:54:48.1669537Z Prepare all required actions
2026-12-23T05:54:48.1745851Z Getting action download info
2026-12-23T05:54:48.6301030Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T05:54:48.7683128Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T05:54:48.8374985Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T05:54:49.0387539Z Complete job name: dashboard
2026-12-23T05:54:49.1405741Z ##[group]Run actions/checkout@v4
2026-12-23T05:54:49.1406767Z with:
2026-12-23T05:54:49.1407317Z   persist-credentials: false
2026-12-23T05:54:49.1407910Z   repository: babis96/QA-Workstation-
2026-12-23T05:54:49.1412261Z   token: ***
2026-12-23T05:54:49.1412768Z   ssh-strict: true
2026-12-23T05:54:49.1413249Z   ssh-user: git
2026-12-23T05:54:49.1413714Z   clean: true
2026-12-23T05:54:49.1414193Z   sparse-checkout-cone-mode: true
2026-12-23T05:54:49.1414775Z   fetch-depth: 1
2026-12-23T05:54:49.1415249Z   fetch-tags: false
2026-12-23T05:54:49.1415745Z   show-progress: true
2026-12-23T05:54:49.1416246Z   lfs: false
2026-12-23T05:54:49.1416692Z   submodules: false
2026-12-23T05:54:49.1417181Z   set-safe-directory: true
2026-12-23T05:54:49.1417747Z   allow-unsafe-pr-checkout: false
2026-12-23T05:54:49.1418588Z ##[endgroup]
2026-12-23T05:54:49.2552231Z Syncing repository: babis96/QA-Workstation-
2026-12-23T05:54:49.2555255Z ##[group]Getting Git version info
2026-12-23T05:54:49.2556725Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:54:49.2558782Z [command]/usr/bin/git version
2026-12-23T05:54:49.2574389Z git version 2.56.1
2026-12-23T05:54:49.2600238Z ##[endgroup]
2026-12-23T05:54:49.2616289Z Temporarily overriding HOME='/home/runner/work/_temp/12a1f510-c9e0-4c29-95d1-1c247eca3777' before making global git config changes
2026-12-23T05:54:49.2619218Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:54:49.2622242Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:54:49.2696287Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:54:49.2700622Z ##[group]Initializing the repository
2026-12-23T05:54:49.2705734Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:54:49.2843861Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T05:54:49.2846963Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T05:54:49.2849276Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T05:54:49.2851188Z hint: call:
2026-12-23T05:54:49.2852443Z hint:
2026-12-23T05:54:49.2853870Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T05:54:49.2855552Z hint:
2026-12-23T05:54:49.2857085Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T05:54:49.2858448Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T05:54:49.2859458Z hint:
2026-12-23T05:54:49.2860112Z hint: 	git branch -m <name>
2026-12-23T05:54:49.2860796Z hint:
2026-12-23T05:54:49.2861662Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T05:54:49.2863794Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T05:54:49.2865968Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T05:54:49.2944465Z ##[endgroup]
2026-12-23T05:54:49.2945861Z ##[group]Disabling automatic garbage collection
2026-12-23T05:54:49.2946974Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T05:54:49.2976074Z ##[endgroup]
2026-12-23T05:54:49.2978010Z ##[group]Setting up auth
2026-12-23T05:54:49.2986325Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:54:49.3026293Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:54:49.3532781Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:54:49.3571768Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:54:49.3858145Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:54:49.3897399Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:54:49.4182014Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T05:54:49.4223581Z ##[endgroup]
2026-12-23T05:54:49.4225407Z ##[group]Fetching the repository
2026-12-23T05:54:49.4235993Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +0cf11a149d5e9d9e9f7a16938280a7f112d12b0d:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:54:50.1095126Z From https://github.com/babis96/QA-Workstation-
2026-12-23T05:54:50.1097014Z  * [new ref]         0cf11a149d5e9d9e9f7a16938280a7f112d12b0d -> origin/design/qa-competitive-advantage
2026-12-23T05:54:50.1107053Z ##[endgroup]
2026-12-23T05:54:50.1108511Z ##[group]Determining the checkout info
2026-12-23T05:54:50.1109854Z ##[endgroup]
2026-12-23T05:54:50.1115967Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T05:54:50.1171798Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T05:54:50.1208346Z ##[group]Checking out the ref
2026-12-23T05:54:50.1210708Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:54:50.1591885Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T05:54:50.1598652Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T05:54:50.1607632Z ##[endgroup]
2026-12-23T05:54:50.1657712Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T05:54:50.1684690Z 0cf11a149d5e9d9e9f7a16938280a7f112d12b0d
2026-12-23T05:54:50.1695306Z ##[group]Removing auth
2026-12-23T05:54:50.1698917Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:54:50.1732635Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:54:50.2013270Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:54:50.2037866Z http.https://github.com/.extraheader
2026-12-23T05:54:50.2046238Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T05:54:50.2166026Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:54:50.2369011Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:54:50.2403295Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:54:50.2676624Z ##[endgroup]
2026-12-23T05:54:50.3046359Z ##[group]Run actions/setup-node@v4
2026-12-23T05:54:50.3047579Z with:
2026-12-23T05:54:50.3048427Z   node-version: 22
2026-12-23T05:54:50.3049370Z   always-auth: false
2026-12-23T05:54:50.3050365Z   check-latest: false
2026-12-23T05:54:50.3060114Z   token: ***
2026-12-23T05:54:50.3061020Z ##[endgroup]
2026-12-23T05:54:50.4595051Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T05:54:50.4599741Z (node:2445) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:54:50.4604471Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:54:50.4606858Z ##[group]Environment details
2026-12-23T05:54:50.8745447Z node: v22.24.0
2026-12-23T05:54:50.8747050Z npm: 10.9.9
2026-12-23T05:54:50.8748562Z yarn: 1.22.22
2026-12-23T05:54:50.8750707Z ##[endgroup]
2026-12-23T05:54:50.8927533Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T05:54:50.8929732Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T05:54:50.8981771Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:50.8983059Z ##[endgroup]
2026-12-23T05:54:50.9519139Z TAP version 13
2026-12-23T05:54:51.1930561Z # Subtest: missing approval never reports coverage
2026-12-23T05:54:51.1938479Z ok 1 - missing approval never reports coverage
2026-12-23T05:54:51.1940861Z   ---
2026-12-23T05:54:51.1942668Z   duration_ms: 43.142996
2026-12-23T05:54:51.1944579Z   type: 'test'
2026-12-23T05:54:51.1946231Z   ...
2026-12-23T05:54:51.1948432Z # Subtest: approved scope retains missing requirements
2026-12-23T05:54:51.1951383Z ok 2 - approved scope retains missing requirements
2026-12-23T05:54:51.1953972Z   ---
2026-12-23T05:54:51.1955568Z   duration_ms: 41.852677
2026-12-23T05:54:51.1957430Z   type: 'test'
2026-12-23T05:54:51.1959089Z   ...
2026-12-23T05:54:51.1960922Z # Subtest: wrong run fails closed
2026-12-23T05:54:51.1963355Z ok 3 - wrong run fails closed
2026-12-23T05:54:51.1965301Z   ---
2026-12-23T05:54:51.1966923Z   duration_ms: 37.805977
2026-12-23T05:54:51.1968786Z   type: 'test'
2026-12-23T05:54:51.1970378Z   ...
2026-12-23T05:54:51.1972723Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T05:54:51.1975637Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T05:54:51.1977789Z   ---
2026-12-23T05:54:51.1979259Z   duration_ms: 39.903606
2026-12-23T05:54:51.1981078Z   type: 'test'
2026-12-23T05:54:51.1982872Z   ...
2026-12-23T05:54:51.1984596Z # Subtest: out of scope fails closed
2026-12-23T05:54:51.1986981Z ok 5 - out of scope fails closed
2026-12-23T05:54:51.1988941Z   ---
2026-12-23T05:54:51.1990475Z   duration_ms: 38.541832
2026-12-23T05:54:51.1992500Z   type: 'test'
2026-12-23T05:54:51.1994129Z   ...
2026-12-23T05:54:51.2049995Z 1..5
2026-12-23T05:54:51.2051176Z # tests 5
2026-12-23T05:54:51.2053111Z # suites 0
2026-12-23T05:54:51.2054289Z # pass 5
2026-12-23T05:54:51.2055159Z # fail 0
2026-12-23T05:54:51.2056012Z # cancelled 0
2026-12-23T05:54:51.2056909Z # skipped 0
2026-12-23T05:54:51.2057766Z # todo 0
2026-12-23T05:54:51.2058681Z # duration_ms 266.978629
2026-12-23T05:54:51.2192380Z ##[group]Run npm ci --ignore-scripts
2026-12-23T05:54:51.2193715Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T05:54:51.2235531Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:51.2236583Z ##[endgroup]
2026-12-23T05:54:52.7285609Z 
2026-12-23T05:54:52.7286455Z added 5 packages, and audited 6 packages in 1s
2026-12-23T05:54:52.7293505Z 
2026-12-23T05:54:52.7293864Z found 0 vulnerabilities
2026-12-23T05:54:52.7739606Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T05:54:52.7740179Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T05:54:52.7778343Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:52.7778619Z ##[endgroup]
2026-12-23T05:54:53.5612713Z Installing dependencies...
2026-12-23T05:54:53.5708996Z Switching to root user to install dependencies...
2026-12-23T05:54:53.6724351Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:54:53.6954111Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T05:54:53.7454153Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T05:54:53.7626744Z Get:8 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T05:54:53.8392431Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T05:54:53.8414854Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T05:54:53.8442533Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T05:54:53.8461510Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T05:54:53.8639400Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T05:54:53.8723861Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T05:54:53.8770502Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T05:54:53.8778694Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T05:54:53.8799645Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T05:54:53.8845736Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T05:54:53.8893053Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T05:54:53.8894886Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T05:54:53.8904715Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T05:54:53.8973619Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T05:54:53.9419411Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T05:54:53.9447266Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T05:54:53.9457330Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T05:54:53.9472565Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T05:54:53.9482702Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T05:54:57.1223479Z Fetched 6229 kB in 1s (10.6 MB/s)
2026-12-23T05:54:57.9270076Z Reading package lists...
2026-12-23T05:54:57.9559891Z Reading package lists...
2026-12-23T05:54:58.1625416Z Building dependency tree...
2026-12-23T05:54:58.1633587Z Reading state information...
2026-12-23T05:54:58.2030930Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T05:54:58.2031922Z libasound2t64 set to manually installed.
2026-12-23T05:54:58.2032886Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:54:58.2033604Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T05:54:58.2034340Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:54:58.2034989Z libatk1.0-0t64 set to manually installed.
2026-12-23T05:54:58.2035651Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:54:58.2036884Z libatspi2.0-0t64 set to manually installed.
2026-12-23T05:54:58.2037543Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T05:54:58.2038104Z libcairo2 set to manually installed.
2026-12-23T05:54:58.2038762Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T05:54:58.2039415Z libcups2t64 set to manually installed.
2026-12-23T05:54:58.2040042Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T05:54:58.2040647Z libdbus-1-3 set to manually installed.
2026-12-23T05:54:58.2041294Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T05:54:58.2041906Z libdrm2 set to manually installed.
2026-12-23T05:54:58.2042792Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T05:54:58.2043402Z libgbm1 set to manually installed.
2026-12-23T05:54:58.2044071Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T05:54:58.2044708Z libglib2.0-0t64 set to manually installed.
2026-12-23T05:54:58.2045358Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T05:54:58.2045952Z libnspr4 set to manually installed.
2026-12-23T05:54:58.2046553Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T05:54:58.2047125Z libnss3 set to manually installed.
2026-12-23T05:54:58.2047754Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T05:54:58.2048365Z libx11-6 set to manually installed.
2026-12-23T05:54:58.2048934Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T05:54:58.2049586Z libxcb1 set to manually installed.
2026-12-23T05:54:58.2050218Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T05:54:58.2050860Z libxcomposite1 set to manually installed.
2026-12-23T05:54:58.2051466Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T05:54:58.2052337Z libxdamage1 set to manually installed.
2026-12-23T05:54:58.2052988Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T05:54:58.2053568Z libxext6 set to manually installed.
2026-12-23T05:54:58.2054190Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T05:54:58.2054801Z libxfixes3 set to manually installed.
2026-12-23T05:54:58.2055386Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T05:54:58.2055971Z libxkbcommon0 set to manually installed.
2026-12-23T05:54:58.2056605Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T05:54:58.2057207Z libxrandr2 set to manually installed.
2026-12-23T05:54:58.2057896Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T05:54:58.2058735Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T05:54:58.2059608Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T05:54:58.2060248Z libfontconfig1 set to manually installed.
2026-12-23T05:54:58.2060935Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T05:54:58.2061602Z libfreetype6 set to manually installed.
2026-12-23T05:54:58.2062454Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T05:54:58.2063155Z fonts-liberation set to manually installed.
2026-12-23T05:54:58.2737965Z Solving dependencies...
2026-12-23T05:54:58.3627887Z The following additional packages will be installed:
2026-12-23T05:54:58.3633855Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T05:54:58.3640757Z Recommended packages:
2026-12-23T05:54:58.3641278Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T05:54:58.3902570Z The following NEW packages will be installed:
2026-12-23T05:54:58.3903286Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T05:54:58.3910703Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T05:54:58.3911236Z   xfonts-utils
2026-12-23T05:54:58.3917748Z The following packages will be upgraded:
2026-12-23T05:54:58.3922806Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T05:54:58.4155505Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T05:54:58.4156076Z Need to get 22.2 MB of archives.
2026-12-23T05:54:58.4156602Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T05:54:58.4157204Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:54:58.4343351Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T05:54:58.4600919Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T05:54:58.5090250Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T05:54:58.5105150Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T05:54:58.5360679Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T05:54:58.5932929Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T05:54:58.5940472Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T05:54:58.5952997Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T05:54:58.5977686Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T05:54:58.6024999Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T05:54:58.6042897Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T05:54:58.6076659Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T05:54:58.9472512Z Fetched 22.2 MB in 0s (106 MB/s)
2026-12-23T05:54:58.9720103Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T05:54:58.9995166Z (Reading database ... 
2026-12-23T05:54:58.9995858Z (Reading database ... 5%
2026-12-23T05:54:58.9996899Z (Reading database ... 10%
2026-12-23T05:54:58.9997587Z (Reading database ... 15%
2026-12-23T05:54:58.9998220Z (Reading database ... 20%
2026-12-23T05:54:58.9998862Z (Reading database ... 25%
2026-12-23T05:54:58.9999600Z (Reading database ... 30%
2026-12-23T05:54:59.0000229Z (Reading database ... 35%
2026-12-23T05:54:59.0000900Z (Reading database ... 40%
2026-12-23T05:54:59.0001561Z (Reading database ... 45%
2026-12-23T05:54:59.0002632Z (Reading database ... 50%
2026-12-23T05:54:59.0921387Z (Reading database ... 55%
2026-12-23T05:54:59.1945080Z (Reading database ... 60%
2026-12-23T05:54:59.2276824Z (Reading database ... 65%
2026-12-23T05:54:59.2613337Z (Reading database ... 70%
2026-12-23T05:54:59.2977000Z (Reading database ... 75%
2026-12-23T05:54:59.3985242Z (Reading database ... 80%
2026-12-23T05:54:59.5989839Z (Reading database ... 85%
2026-12-23T05:54:59.7861958Z (Reading database ... 90%
2026-12-23T05:54:59.9593239Z (Reading database ... 95%
2026-12-23T05:54:59.9593875Z (Reading database ... 100%
2026-12-23T05:54:59.9595093Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T05:54:59.9639106Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T05:54:59.9742772Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:55:00.0452473Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T05:55:00.0598751Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T05:55:00.0607985Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:55:00.1517163Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T05:55:00.1657693Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T05:55:00.1666398Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:55:00.1912385Z Selecting previously unselected package fonts-unifont.
2026-12-23T05:55:00.2053658Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T05:55:00.2064851Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:55:00.3299036Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T05:55:00.3440070Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T05:55:00.3593458Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:55:00.4697712Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:55:00.4748860Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:55:00.5195730Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:55:00.5224460Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:55:00.5624918Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:55:00.5651464Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:55:00.5962812Z Selecting previously unselected package xfonts-encodings.
2026-12-23T05:55:00.6105459Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T05:55:00.6114315Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:55:00.6439189Z Selecting previously unselected package xfonts-utils.
2026-12-23T05:55:00.6583442Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T05:55:00.6603698Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:55:00.6997207Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T05:55:00.7138481Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T05:55:00.7149132Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:55:00.7548582Z Selecting previously unselected package xfonts-scalable.
2026-12-23T05:55:00.7688771Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T05:55:00.7699676Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:55:00.8166123Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:55:00.8194878Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:55:00.8350695Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:55:00.8371693Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:55:00.8394766Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:55:00.8416044Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:55:00.8480405Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T05:55:00.8500842Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:55:00.8524901Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:55:00.8547753Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:55:00.8569559Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:55:00.8627691Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:55:00.9078637Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:55:00.9500000Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:55:00.9797239Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:55:00.9823255Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:55:00.9849649Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:55:01.7680791Z 
2026-12-23T05:55:01.7681918Z Running kernel seems to be up-to-date.
2026-12-23T05:55:01.7682559Z 
2026-12-23T05:55:01.7683116Z Restarting services...
2026-12-23T05:55:01.7806264Z 
2026-12-23T05:55:01.7806948Z Service restarts being deferred:
2026-12-23T05:55:01.7822458Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:55:01.7822907Z 
2026-12-23T05:55:01.7823541Z No containers need to be restarted.
2026-12-23T05:55:01.7823873Z 
2026-12-23T05:55:01.7824238Z No user sessions are running outdated binaries.
2026-12-23T05:55:01.7824618Z 
2026-12-23T05:55:01.7825094Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:55:02.8916242Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T05:55:03.3060789Z |                                                                                |   0% of 207.9 MiB
2026-12-23T05:55:03.5055358Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T05:55:03.6101808Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T05:55:03.7107241Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T05:55:03.8255435Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T05:55:03.9315431Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T05:55:04.0495636Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T05:55:04.1716029Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T05:55:04.2930414Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T05:55:04.4083889Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T05:55:04.5152670Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T05:55:07.1480437Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T05:55:07.1483776Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T05:55:07.5152905Z |                                                                                |   0% of 2.2 MiB
2026-12-23T05:55:07.5352362Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T05:55:07.5443663Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T05:55:07.5497903Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T05:55:07.5525702Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T05:55:07.5542686Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T05:55:07.5593481Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T05:55:07.5608508Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T05:55:07.5623238Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T05:55:07.5637764Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T05:55:07.5648748Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T05:55:07.6313720Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T05:55:07.6316923Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T05:55:08.0289959Z |                                                                                |   0% of 131.6 MiB
2026-12-23T05:55:08.2021186Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T05:55:08.2978035Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T05:55:08.3739994Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T05:55:08.4450720Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T05:55:08.5351320Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T05:55:08.6308485Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T05:55:08.7675570Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T05:55:08.8700811Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T05:55:08.9453353Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T05:55:09.0222719Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T05:55:10.9713689Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T05:55:10.9983493Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T05:55:10.9984197Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T05:55:11.0033935Z shell: /usr/bin/bash -e {0}
2026-12-23T05:55:11.0034387Z ##[endgroup]
2026-12-23T05:55:11.0300971Z Reading package lists...
2026-12-23T05:55:11.2089115Z Building dependency tree...
2026-12-23T05:55:11.2096142Z Reading state information...
2026-12-23T05:55:11.3091338Z Solving dependencies...
2026-12-23T05:55:11.4000639Z The following additional packages will be installed:
2026-12-23T05:55:11.4007936Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T05:55:11.4014780Z Suggested packages:
2026-12-23T05:55:11.4015526Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T05:55:11.4016452Z   fonts-arphic-uming fonts-nanum
2026-12-23T05:55:11.4195058Z The following NEW packages will be installed:
2026-12-23T05:55:11.4199067Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T05:55:11.4408764Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T05:55:11.4409517Z Need to get 3607 kB of archives.
2026-12-23T05:55:11.4410286Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T05:55:11.4411163Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:55:11.4593637Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T05:55:11.4748803Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T05:55:11.4786148Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T05:55:11.5004151Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T05:55:11.8075741Z Fetched 3607 kB in 0s (48.8 MB/s)
2026-12-23T05:55:11.8290274Z Selecting previously unselected package poppler-data.
2026-12-23T05:55:11.8346134Z (Reading database ... 
2026-12-23T05:55:11.8346618Z (Reading database ... 5%
2026-12-23T05:55:11.8347081Z (Reading database ... 10%
2026-12-23T05:55:11.8347534Z (Reading database ... 15%
2026-12-23T05:55:11.8347975Z (Reading database ... 20%
2026-12-23T05:55:11.8348419Z (Reading database ... 25%
2026-12-23T05:55:11.8348877Z (Reading database ... 30%
2026-12-23T05:55:11.8349318Z (Reading database ... 35%
2026-12-23T05:55:11.8349757Z (Reading database ... 40%
2026-12-23T05:55:11.8350196Z (Reading database ... 45%
2026-12-23T05:55:11.8350636Z (Reading database ... 50%
2026-12-23T05:55:11.8371634Z (Reading database ... 55%
2026-12-23T05:55:11.8495453Z (Reading database ... 60%
2026-12-23T05:55:11.8518565Z (Reading database ... 65%
2026-12-23T05:55:11.8538172Z (Reading database ... 70%
2026-12-23T05:55:11.8559352Z (Reading database ... 75%
2026-12-23T05:55:11.8617083Z (Reading database ... 80%
2026-12-23T05:55:11.8773298Z (Reading database ... 85%
2026-12-23T05:55:11.8981167Z (Reading database ... 90%
2026-12-23T05:55:11.9090410Z (Reading database ... 95%
2026-12-23T05:55:11.9091102Z (Reading database ... 100%
2026-12-23T05:55:11.9091974Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T05:55:11.9153539Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T05:55:11.9164403Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T05:55:12.0403674Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T05:55:12.0548128Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T05:55:12.0565795Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:55:12.0868393Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T05:55:12.1011222Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:55:12.1021351Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:55:12.1433839Z Selecting previously unselected package poppler-utils.
2026-12-23T05:55:12.1576587Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:55:12.1584289Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:55:12.2095883Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:55:12.2124848Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T05:55:12.2196448Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:55:12.2217404Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:55:12.2257376Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:55:12.2387816Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:55:12.2408100Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:55:12.2420105Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:55:12.8312393Z 
2026-12-23T05:55:12.8313210Z Running kernel seems to be up-to-date.
2026-12-23T05:55:12.8313656Z 
2026-12-23T05:55:12.8313862Z Restarting services...
2026-12-23T05:55:12.8405537Z 
2026-12-23T05:55:12.8406121Z Service restarts being deferred:
2026-12-23T05:55:12.8407087Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:55:12.8407908Z 
2026-12-23T05:55:12.8408417Z No containers need to be restarted.
2026-12-23T05:55:12.8408935Z 
2026-12-23T05:55:12.8409357Z No user sessions are running outdated binaries.
2026-12-23T05:55:12.8409779Z 
2026-12-23T05:55:12.8410303Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:55:13.7474600Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T05:55:13.7475661Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T05:55:13.7524044Z shell: /usr/bin/bash -e {0}
2026-12-23T05:55:13.7524478Z env:
2026-12-23T05:55:13.7524945Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T05:55:13.7525548Z ##[endgroup]
2026-12-23T05:55:13.8013634Z TAP version 13
2026-12-23T05:55:14.6207969Z # Subtest: Chromium renders approved coverage
2026-12-23T05:55:14.6214072Z ok 1 - Chromium renders approved coverage
2026-12-23T05:55:14.6215491Z   ---
2026-12-23T05:55:14.6215874Z   duration_ms: 331.929868
2026-12-23T05:55:14.6216305Z   type: 'test'
2026-12-23T05:55:14.6216636Z   ...
2026-12-23T05:55:14.9607973Z # Subtest: Chromium renders unavailable coverage
2026-12-23T05:55:14.9609209Z ok 2 - Chromium renders unavailable coverage
2026-12-23T05:55:14.9609760Z   ---
2026-12-23T05:55:14.9610433Z   duration_ms: 265.287075
2026-12-23T05:55:14.9611035Z   type: 'test'
2026-12-23T05:55:14.9611540Z   ...
2026-12-23T05:55:14.9613710Z # Subtest: financial report rejects foreign site
2026-12-23T05:55:14.9615781Z ok 3 - financial report rejects foreign site
2026-12-23T05:55:14.9616657Z   ---
2026-12-23T05:55:14.9616872Z   duration_ms: 40.485416
2026-12-23T05:55:14.9617212Z   type: 'test'
2026-12-23T05:55:14.9617432Z   ...
2026-12-23T05:55:16.9280667Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T05:55:16.9281718Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T05:55:16.9283105Z   ---
2026-12-23T05:55:16.9283471Z   duration_ms: 921.933838
2026-12-23T05:55:16.9283894Z   type: 'test'
2026-12-23T05:55:16.9284197Z   ...
2026-12-23T05:55:16.9287801Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:55:16.9288906Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:55:16.9289582Z   ---
2026-12-23T05:55:16.9290117Z   duration_ms: 1080.317014
2026-12-23T05:55:16.9290695Z   type: 'test'
2026-12-23T05:55:16.9291054Z   ...
2026-12-23T05:55:18.1612342Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:55:18.1613910Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:55:18.1621107Z   ---
2026-12-23T05:55:18.1640221Z   duration_ms: 1191.293061
2026-12-23T05:55:18.1640693Z   type: 'test'
2026-12-23T05:55:18.1641051Z   ...
2026-12-23T05:55:18.1641553Z # Subtest: evidence report rejects foreign scope
2026-12-23T05:55:18.1642376Z ok 7 - evidence report rejects foreign scope
2026-12-23T05:55:18.1642786Z   ---
2026-12-23T05:55:18.1643072Z   duration_ms: 40.281792
2026-12-23T05:55:18.1643436Z   type: 'test'
2026-12-23T05:55:18.1643769Z   ...
2026-12-23T05:55:20.8874059Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T05:55:20.8879653Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T05:55:20.8880647Z   ---
2026-12-23T05:55:20.8881176Z   duration_ms: 900.882301
2026-12-23T05:55:20.8881899Z   type: 'test'
2026-12-23T05:55:20.8893101Z   ...
2026-12-23T05:55:20.8894174Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T05:55:20.8895661Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T05:55:20.8896573Z   ---
2026-12-23T05:55:20.8897137Z   duration_ms: 948.665766
2026-12-23T05:55:20.8897716Z   type: 'test'
2026-12-23T05:55:20.8898223Z   ...
2026-12-23T05:55:20.8899264Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T05:55:20.8900612Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T05:55:20.8901512Z   ---
2026-12-23T05:55:20.8902267Z   duration_ms: 865.496951
2026-12-23T05:55:20.8902864Z   type: 'test'
2026-12-23T05:55:20.8903370Z   ...
2026-12-23T05:55:23.4919532Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T05:55:23.4920625Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T05:55:23.4921481Z   ---
2026-12-23T05:55:23.4922241Z   duration_ms: 2610.856924
2026-12-23T05:55:23.4922881Z   type: 'test'
2026-12-23T05:55:23.4923415Z   ...
2026-12-23T05:55:25.9115822Z # Subtest: live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:55:25.9117205Z ok 12 - live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:55:25.9117885Z   ---
2026-12-23T05:55:25.9118458Z   duration_ms: 2423.202987
2026-12-23T05:55:25.9118890Z   type: 'test'
2026-12-23T05:55:25.9119251Z   ...
2026-12-23T05:55:30.3243683Z # Subtest: live guarded Chromium performance runner to client PDF
2026-12-23T05:55:30.3247447Z not ok 13 - live guarded Chromium performance runner to client PDF
2026-12-23T05:55:30.3248250Z   ---
2026-12-23T05:55:30.3248682Z   duration_ms: 4454.229317
2026-12-23T05:55:30.3249304Z   type: 'test'
2026-12-23T05:55:30.3251120Z   location: '/home/runner/work/QA-Workstation-/QA-Workstation-/scripts/check-competitive-dashboard-browser.test.mjs:185:1'
2026-12-23T05:55:30.3253048Z   failureType: 'testCodeFailure'
2026-12-23T05:55:30.3253704Z   error: |-
2026-12-23T05:55:30.3254230Z     The expression evaluated to a falsy value:
2026-12-23T05:55:30.3254656Z     
2026-12-23T05:55:30.3254995Z       assert.ok(lab.medians.ttfb>100)
2026-12-23T05:55:30.3255373Z     
2026-12-23T05:55:30.3255650Z   code: 'ERR_ASSERTION'
2026-12-23T05:55:30.3255993Z   name: 'AssertionError'
2026-12-23T05:55:30.3256329Z   expected: true
2026-12-23T05:55:30.3256629Z   actual: false
2026-12-23T05:55:30.3256932Z   operator: '=='
2026-12-23T05:55:30.3257227Z   stack: |-
2026-12-23T05:55:30.3258236Z     TestContext.<anonymous> (file:///home/runner/work/QA-Workstation-/QA-Workstation-/scripts/check-competitive-dashboard-browser.test.mjs:196:215)
2026-12-23T05:55:30.3259510Z     process.processTicksAndRejections (node:internal/process/task_queues:103:5)
2026-12-23T05:55:30.3260298Z     async Test.run (node:internal/test_runner/test:1054:7)
2026-12-23T05:55:30.3261020Z     async Test.processPendingSubtests (node:internal/test_runner/test:744:7)
2026-12-23T05:55:30.3261898Z   ...
2026-12-23T05:55:30.3455102Z 1..13
2026-12-23T05:55:30.3455543Z # tests 13
2026-12-23T05:55:30.3455932Z # suites 0
2026-12-23T05:55:30.3456466Z # pass 12
2026-12-23T05:55:30.3456943Z # fail 1
2026-12-23T05:55:30.3457654Z # cancelled 0
2026-12-23T05:55:30.3458344Z # skipped 0
2026-12-23T05:55:30.3458939Z # todo 0
2026-12-23T05:55:30.3459626Z # duration_ms 16557.206483
2026-12-23T05:55:30.3530194Z ##[error]Process completed with exit code 1.
2026-12-23T05:55:30.3705562Z Post job cleanup.
2026-12-23T05:55:30.4591253Z [command]/usr/bin/git version
2026-12-23T05:55:30.4638837Z git version 2.56.1
2026-12-23T05:55:30.4684593Z Temporarily overriding HOME='/home/runner/work/_temp/0523c8ce-d765-41b0-98cb-d83a0c7b5b19' before making global git config changes
2026-12-23T05:55:30.4686240Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:55:30.4690625Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:55:30.4733986Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:55:30.4777943Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:55:30.5119757Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:55:30.5158517Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:55:30.5507351Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:55:30.5542717Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:55:30.5980208Z Cleaning up orphan processes
2026-12-23T05:55:30.6389656Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
