2026-12-23T06:01:16.1562674Z Current runner version: '2.338.2'
2026-12-23T06:01:16.1584368Z ##[group]Runner Image Provisioner
2026-12-23T06:01:16.1585184Z Hosted Compute Agent
2026-12-23T06:01:16.1585674Z Version: 20261207.648
2026-12-23T06:01:16.1586274Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T06:01:16.1586870Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T06:01:16.1587409Z Worker ID: {c019856a-3757-46de-a8f1-6937a55fcb9a}
2026-12-23T06:01:16.1588041Z Region: eastus2
2026-12-23T06:01:16.1588499Z Cloud: Azure
2026-12-23T06:01:16.1588997Z ##[endgroup]
2026-12-23T06:01:16.1590502Z ##[group]Operating System
2026-12-23T06:01:16.1591051Z Ubuntu
2026-12-23T06:01:16.1591569Z 26.04.1
2026-12-23T06:01:16.1591988Z LTS
2026-12-23T06:01:16.1592786Z ##[endgroup]
2026-12-23T06:01:16.1593252Z ##[group]Runner Image
2026-12-23T06:01:16.1593756Z Image: ubuntu-26.04
2026-12-23T06:01:16.1594265Z Version: 20261214.36.1
2026-12-23T06:01:16.1595327Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T06:01:16.1596593Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T06:01:16.1597365Z ##[endgroup]
2026-12-23T06:01:16.1598310Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T06:01:16.1600259Z Contents: read
2026-12-23T06:01:16.1600820Z Metadata: read
2026-12-23T06:01:16.1601395Z ##[endgroup]
2026-12-23T06:01:16.1603394Z Secret source: Actions
2026-12-23T06:01:16.1604189Z Cache mode: write
2026-12-23T06:01:16.1604928Z Prepare workflow directory
2026-12-23T06:01:16.1880851Z Prepare all required actions
2026-12-23T06:01:16.1937524Z Getting action download info
2026-12-23T06:01:16.5023069Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T06:01:16.7114119Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T06:01:16.9156926Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T06:01:17.1075445Z Complete job name: dashboard
2026-12-23T06:01:17.1904592Z ##[group]Run actions/checkout@v4
2026-12-23T06:01:17.1905577Z with:
2026-12-23T06:01:17.1906221Z   persist-credentials: false
2026-12-23T06:01:17.1906962Z   repository: babis96/QA-Workstation-
2026-12-23T06:01:17.1910573Z   token: ***
2026-12-23T06:01:17.1911178Z   ssh-strict: true
2026-12-23T06:01:17.1911846Z   ssh-user: git
2026-12-23T06:01:17.1912439Z   clean: true
2026-12-23T06:01:17.1913036Z   sparse-checkout-cone-mode: true
2026-12-23T06:01:17.1913688Z   fetch-depth: 1
2026-12-23T06:01:17.1914268Z   fetch-tags: false
2026-12-23T06:01:17.1914849Z   show-progress: true
2026-12-23T06:01:17.1915439Z   lfs: false
2026-12-23T06:01:17.1916182Z   submodules: false
2026-12-23T06:01:17.1917073Z   set-safe-directory: true
2026-12-23T06:01:17.1917746Z   allow-unsafe-pr-checkout: false
2026-12-23T06:01:17.1918891Z ##[endgroup]
2026-12-23T06:01:17.2780888Z Syncing repository: babis96/QA-Workstation-
2026-12-23T06:01:17.2783796Z ##[group]Getting Git version info
2026-12-23T06:01:17.2785224Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T06:01:17.2787230Z [command]/usr/bin/git version
2026-12-23T06:01:17.2788232Z git version 2.56.1
2026-12-23T06:01:17.2793308Z ##[endgroup]
2026-12-23T06:01:17.2805659Z Temporarily overriding HOME='/home/runner/work/_temp/1d110c78-105a-4b93-8afd-a89e898673cf' before making global git config changes
2026-12-23T06:01:17.2808135Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T06:01:17.2810271Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:01:17.3137548Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T06:01:17.3141308Z ##[group]Initializing the repository
2026-12-23T06:01:17.3146362Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:01:17.3237224Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T06:01:17.3240168Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T06:01:17.3242021Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T06:01:17.3243664Z hint: call:
2026-12-23T06:01:17.3245201Z hint:
2026-12-23T06:01:17.3246606Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T06:01:17.3247988Z hint:
2026-12-23T06:01:17.3249351Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T06:01:17.3251348Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T06:01:17.3252947Z hint:
2026-12-23T06:01:17.3254060Z hint: 	git branch -m <name>
2026-12-23T06:01:17.3255275Z hint:
2026-12-23T06:01:17.3256469Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T06:01:17.3258072Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T06:01:17.3261896Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T06:01:17.3303714Z ##[endgroup]
2026-12-23T06:01:17.3305245Z ##[group]Disabling automatic garbage collection
2026-12-23T06:01:17.3307010Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T06:01:17.3353177Z ##[endgroup]
2026-12-23T06:01:17.3354915Z ##[group]Setting up auth
2026-12-23T06:01:17.3358248Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:01:17.3402441Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:01:17.4548661Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:01:17.4620235Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:01:17.4869388Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:01:17.4903344Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:01:17.5152981Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T06:01:17.5209386Z ##[endgroup]
2026-12-23T06:01:17.5210571Z ##[group]Fetching the repository
2026-12-23T06:01:17.5212069Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +7906ee669f75afb4f7ffcfd5016945b66e5c4b2c:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T06:01:18.2852235Z From https://github.com/babis96/QA-Workstation-
2026-12-23T06:01:18.2853544Z  * [new ref]         7906ee669f75afb4f7ffcfd5016945b66e5c4b2c -> origin/design/qa-competitive-advantage
2026-12-23T06:01:18.2861009Z ##[endgroup]
2026-12-23T06:01:18.2862115Z ##[group]Determining the checkout info
2026-12-23T06:01:18.2863267Z ##[endgroup]
2026-12-23T06:01:18.2863925Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T06:01:18.2910316Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T06:01:18.2938280Z ##[group]Checking out the ref
2026-12-23T06:01:18.2943709Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T06:01:18.3268148Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T06:01:18.3271224Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T06:01:18.3279389Z ##[endgroup]
2026-12-23T06:01:18.3322140Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T06:01:18.3344501Z 7906ee669f75afb4f7ffcfd5016945b66e5c4b2c
2026-12-23T06:01:18.3433217Z ##[group]Removing auth
2026-12-23T06:01:18.3435224Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:01:18.3439145Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:01:18.3623302Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:01:18.3643303Z http.https://github.com/.extraheader
2026-12-23T06:01:18.3649269Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T06:01:18.3678409Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:01:18.3912867Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:01:18.3942512Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:01:18.4177527Z ##[endgroup]
2026-12-23T06:01:18.4459178Z ##[group]Run actions/setup-node@v4
2026-12-23T06:01:18.4459941Z with:
2026-12-23T06:01:18.4460328Z   node-version: 22
2026-12-23T06:01:18.4460759Z   always-auth: false
2026-12-23T06:01:18.4461250Z   check-latest: false
2026-12-23T06:01:18.4468113Z   token: ***
2026-12-23T06:01:18.4468544Z ##[endgroup]
2026-12-23T06:01:18.5687659Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T06:01:18.5691213Z (node:2199) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:01:18.5693232Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:01:18.5694776Z ##[group]Environment details
2026-12-23T06:01:22.8364370Z node: v22.24.0
2026-12-23T06:01:22.8364687Z npm: 10.9.9
2026-12-23T06:01:22.8364966Z yarn: 1.22.22
2026-12-23T06:01:22.8365904Z ##[endgroup]
2026-12-23T06:01:22.8535708Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T06:01:22.8536212Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T06:01:22.8687198Z shell: /usr/bin/bash -e {0}
2026-12-23T06:01:22.8687438Z ##[endgroup]
2026-12-23T06:01:22.9738593Z TAP version 13
2026-12-23T06:01:23.5387919Z # Subtest: missing approval never reports coverage
2026-12-23T06:01:23.5397827Z ok 1 - missing approval never reports coverage
2026-12-23T06:01:23.5410486Z   ---
2026-12-23T06:01:23.5426150Z   duration_ms: 35.779905
2026-12-23T06:01:23.5426604Z   type: 'test'
2026-12-23T06:01:23.5426868Z   ...
2026-12-23T06:01:23.5427252Z # Subtest: approved scope retains missing requirements
2026-12-23T06:01:23.5427795Z ok 2 - approved scope retains missing requirements
2026-12-23T06:01:23.5428178Z   ---
2026-12-23T06:01:23.5428429Z   duration_ms: 37.303492
2026-12-23T06:01:23.5428721Z   type: 'test'
2026-12-23T06:01:23.5429012Z   ...
2026-12-23T06:01:23.5429401Z # Subtest: wrong run fails closed
2026-12-23T06:01:23.5429958Z ok 3 - wrong run fails closed
2026-12-23T06:01:23.5430270Z   ---
2026-12-23T06:01:23.5430531Z   duration_ms: 384.165449
2026-12-23T06:01:23.5430826Z   type: 'test'
2026-12-23T06:01:23.5431090Z   ...
2026-12-23T06:01:23.5431482Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T06:01:23.5432021Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T06:01:23.5432401Z   ---
2026-12-23T06:01:23.5432688Z   duration_ms: 35.579873
2026-12-23T06:01:23.5432983Z   type: 'test'
2026-12-23T06:01:23.5433247Z   ...
2026-12-23T06:01:23.5433589Z # Subtest: out of scope fails closed
2026-12-23T06:01:23.5434070Z ok 5 - out of scope fails closed
2026-12-23T06:01:23.5434396Z   ---
2026-12-23T06:01:23.5434651Z   duration_ms: 33.694399
2026-12-23T06:01:23.5434956Z   type: 'test'
2026-12-23T06:01:23.5435262Z   ...
2026-12-23T06:01:23.5435700Z 1..5
2026-12-23T06:01:23.5435954Z # tests 5
2026-12-23T06:01:23.5436712Z # suites 0
2026-12-23T06:01:23.5437003Z # pass 5
2026-12-23T06:01:23.5437254Z # fail 0
2026-12-23T06:01:23.5437503Z # cancelled 0
2026-12-23T06:01:23.5437777Z # skipped 0
2026-12-23T06:01:23.5438033Z # todo 0
2026-12-23T06:01:23.5438312Z # duration_ms 614.184535
2026-12-23T06:01:23.5533885Z ##[group]Run npm ci --ignore-scripts
2026-12-23T06:01:23.5534180Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T06:01:23.5568037Z shell: /usr/bin/bash -e {0}
2026-12-23T06:01:23.5568251Z ##[endgroup]
2026-12-23T06:01:25.9316656Z 
2026-12-23T06:01:25.9317826Z added 5 packages, and audited 6 packages in 2s
2026-12-23T06:01:25.9323034Z 
2026-12-23T06:01:25.9323561Z found 0 vulnerabilities
2026-12-23T06:01:25.9682439Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T06:01:25.9682930Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T06:01:25.9716707Z shell: /usr/bin/bash -e {0}
2026-12-23T06:01:25.9716923Z ##[endgroup]
2026-12-23T06:01:26.6421837Z Installing dependencies...
2026-12-23T06:01:26.6550601Z Switching to root user to install dependencies...
2026-12-23T06:01:26.8891819Z Get:1 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T06:01:26.9463423Z Get:2 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:01:27.0221511Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T06:01:27.0467466Z Get:8 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T06:01:27.0544911Z Hit:3 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T06:01:27.0558437Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T06:01:27.0705987Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T06:01:27.0827829Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T06:01:27.1166207Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T06:01:27.1222681Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T06:01:27.1250886Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T06:01:27.1272717Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T06:01:27.1274159Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T06:01:27.1314220Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T06:01:27.1341015Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T06:01:27.1346220Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T06:01:27.1410814Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T06:01:27.1432852Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T06:01:27.1870809Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T06:01:27.1894629Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T06:01:27.1902306Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T06:01:27.1939037Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T06:01:27.1945299Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T06:01:35.4454861Z Fetched 6229 kB in 1s (10.3 MB/s)
2026-12-23T06:01:36.0815158Z Reading package lists...
2026-12-23T06:01:36.1060265Z Reading package lists...
2026-12-23T06:01:36.2898840Z Building dependency tree...
2026-12-23T06:01:36.2904634Z Reading state information...
2026-12-23T06:01:36.3211671Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T06:01:36.3212214Z libasound2t64 set to manually installed.
2026-12-23T06:01:36.3212735Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:01:36.3213236Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T06:01:36.3213715Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:01:36.3214155Z libatk1.0-0t64 set to manually installed.
2026-12-23T06:01:36.3214616Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:01:36.3215741Z libatspi2.0-0t64 set to manually installed.
2026-12-23T06:01:36.3216225Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T06:01:36.3216669Z libcairo2 set to manually installed.
2026-12-23T06:01:36.3217178Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T06:01:36.3217686Z libcups2t64 set to manually installed.
2026-12-23T06:01:36.3218042Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T06:01:36.3218373Z libdbus-1-3 set to manually installed.
2026-12-23T06:01:36.3218717Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T06:01:36.3219039Z libdrm2 set to manually installed.
2026-12-23T06:01:36.3219353Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T06:01:36.3219823Z libgbm1 set to manually installed.
2026-12-23T06:01:36.3220182Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T06:01:36.3220516Z libglib2.0-0t64 set to manually installed.
2026-12-23T06:01:36.3220863Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T06:01:36.3221171Z libnspr4 set to manually installed.
2026-12-23T06:01:36.3221472Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T06:01:36.3221763Z libnss3 set to manually installed.
2026-12-23T06:01:36.3222076Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T06:01:36.3222379Z libx11-6 set to manually installed.
2026-12-23T06:01:36.3222663Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T06:01:36.3222949Z libxcb1 set to manually installed.
2026-12-23T06:01:36.3223256Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T06:01:36.3223574Z libxcomposite1 set to manually installed.
2026-12-23T06:01:36.3223878Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T06:01:36.3224169Z libxdamage1 set to manually installed.
2026-12-23T06:01:36.3224467Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T06:01:36.3224757Z libxext6 set to manually installed.
2026-12-23T06:01:36.3225049Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T06:01:36.3225338Z libxfixes3 set to manually installed.
2026-12-23T06:01:36.3225641Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T06:01:36.3225943Z libxkbcommon0 set to manually installed.
2026-12-23T06:01:36.3226250Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T06:01:36.3226540Z libxrandr2 set to manually installed.
2026-12-23T06:01:36.3226834Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T06:01:36.3227210Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T06:01:36.3227610Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T06:01:36.3227929Z libfontconfig1 set to manually installed.
2026-12-23T06:01:36.3228278Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T06:01:36.3228613Z libfreetype6 set to manually installed.
2026-12-23T06:01:36.3228944Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T06:01:36.3229273Z fonts-liberation set to manually installed.
2026-12-23T06:01:36.3815674Z Solving dependencies...
2026-12-23T06:01:36.4653527Z The following additional packages will be installed:
2026-12-23T06:01:36.4660227Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T06:01:36.4665491Z Recommended packages:
2026-12-23T06:01:36.4665879Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T06:01:36.5165261Z The following NEW packages will be installed:
2026-12-23T06:01:36.5165779Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T06:01:36.5172627Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T06:01:36.5173093Z   xfonts-utils
2026-12-23T06:01:36.5176887Z The following packages will be upgraded:
2026-12-23T06:01:36.5179997Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T06:01:36.5526825Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T06:01:36.5527212Z Need to get 22.2 MB of archives.
2026-12-23T06:01:36.5527557Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T06:01:36.5527947Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:01:36.5764245Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T06:01:36.6415540Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T06:01:36.7133436Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T06:01:36.7155138Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T06:01:36.7597549Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T06:01:36.8732834Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T06:01:36.8742472Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T06:01:36.8755139Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T06:01:36.8791023Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T06:01:36.8897813Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T06:01:36.8929246Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T06:01:36.9040464Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T06:01:38.1382098Z Fetched 22.2 MB in 0s (59.8 MB/s)
2026-12-23T06:01:38.1606900Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T06:01:38.1813422Z (Reading database ... 
2026-12-23T06:01:38.1813955Z (Reading database ... 5%
2026-12-23T06:01:38.1814321Z (Reading database ... 10%
2026-12-23T06:01:38.1814608Z (Reading database ... 15%
2026-12-23T06:01:38.1815068Z (Reading database ... 20%
2026-12-23T06:01:38.1815441Z (Reading database ... 25%
2026-12-23T06:01:38.1815832Z (Reading database ... 30%
2026-12-23T06:01:38.1816318Z (Reading database ... 35%
2026-12-23T06:01:38.1816779Z (Reading database ... 40%
2026-12-23T06:01:38.1817149Z (Reading database ... 45%
2026-12-23T06:01:38.1817519Z (Reading database ... 50%
2026-12-23T06:01:38.2605198Z (Reading database ... 55%
2026-12-23T06:01:38.3755955Z (Reading database ... 60%
2026-12-23T06:01:38.3953279Z (Reading database ... 65%
2026-12-23T06:01:38.4134181Z (Reading database ... 70%
2026-12-23T06:01:38.4306589Z (Reading database ... 75%
2026-12-23T06:01:38.5597745Z (Reading database ... 80%
2026-12-23T06:01:38.7198857Z (Reading database ... 85%
2026-12-23T06:01:38.9246750Z (Reading database ... 90%
2026-12-23T06:01:39.0802202Z (Reading database ... 95%
2026-12-23T06:01:39.0802806Z (Reading database ... 100%
2026-12-23T06:01:39.0803165Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T06:01:39.0847485Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T06:01:39.1000556Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T06:01:39.2315208Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T06:01:39.2440785Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T06:01:39.2448452Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T06:01:39.3454635Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T06:01:39.3579128Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T06:01:39.3585405Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T06:01:39.3781494Z Selecting previously unselected package fonts-unifont.
2026-12-23T06:01:39.3905729Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T06:01:39.3913479Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T06:01:39.6202361Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T06:01:39.6326228Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T06:01:39.6593827Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T06:01:39.8584476Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:01:39.8741559Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:01:39.9803182Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:01:40.0064883Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:01:40.0427156Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:01:40.0448970Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:01:40.0704223Z Selecting previously unselected package xfonts-encodings.
2026-12-23T06:01:40.0828261Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T06:01:40.0835868Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T06:01:40.1124602Z Selecting previously unselected package xfonts-utils.
2026-12-23T06:01:40.1259431Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T06:01:40.1266164Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T06:01:40.2292677Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T06:01:40.2427847Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T06:01:40.2434433Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T06:01:40.2714589Z Selecting previously unselected package xfonts-scalable.
2026-12-23T06:01:40.2848868Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T06:01:40.2855432Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T06:01:40.4127297Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:01:40.5612360Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T06:01:40.8026927Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T06:01:40.8044775Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T06:01:40.8062663Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T06:01:40.8080344Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T06:01:40.8278857Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T06:01:40.8293099Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:01:40.8310748Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:01:40.8328340Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T06:01:40.8345549Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T06:01:40.8555719Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T06:01:40.9001685Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T06:01:40.9373849Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T06:01:41.1492528Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T06:01:41.1512998Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T06:01:41.1522970Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T06:01:43.0764282Z 
2026-12-23T06:01:43.0765073Z Running kernel seems to be up-to-date.
2026-12-23T06:01:43.0765385Z 
2026-12-23T06:01:43.0765829Z Restarting services...
2026-12-23T06:01:43.0849056Z 
2026-12-23T06:01:43.0849440Z Service restarts being deferred:
2026-12-23T06:01:43.0851441Z  systemctl restart hosted-compute-agent.service
2026-12-23T06:01:43.0851704Z 
2026-12-23T06:01:43.0852513Z No containers need to be restarted.
2026-12-23T06:01:43.0852776Z 
2026-12-23T06:01:43.0853047Z No user sessions are running outdated binaries.
2026-12-23T06:01:43.0853314Z 
2026-12-23T06:01:43.0853663Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T06:01:44.0331586Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T06:01:44.3395169Z |                                                                                |   0% of 207.9 MiB
2026-12-23T06:01:44.4782109Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T06:01:44.5470371Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T06:01:44.6008014Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T06:01:44.6494651Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T06:01:44.7010260Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T06:01:44.7562994Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T06:01:44.8050688Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T06:01:44.8496527Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T06:01:44.9004846Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T06:01:44.9492015Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T06:01:46.9606086Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T06:01:46.9609376Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T06:01:47.2609087Z |                                                                                |   0% of 2.2 MiB
2026-12-23T06:01:47.2726215Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T06:01:47.2787071Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T06:01:47.2823914Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T06:01:47.2853423Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T06:01:47.2867158Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T06:01:47.2897237Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T06:01:47.2914339Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T06:01:47.2932965Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T06:01:47.2945331Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T06:01:47.2951784Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T06:01:47.3387690Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T06:01:47.3390470Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T06:01:47.6448197Z |                                                                                |   0% of 131.6 MiB
2026-12-23T06:01:47.7708194Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T06:01:47.8116745Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T06:01:47.8553758Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T06:01:47.8871271Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T06:01:47.9150813Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T06:01:47.9502649Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T06:01:47.9900686Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T06:01:48.0351606Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T06:01:48.0798309Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T06:01:48.1229998Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T06:01:49.5885133Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T06:01:49.6102023Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T06:01:49.6102365Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T06:01:49.6136991Z shell: /usr/bin/bash -e {0}
2026-12-23T06:01:49.6137214Z ##[endgroup]
2026-12-23T06:01:49.6358397Z Reading package lists...
2026-12-23T06:01:49.8253953Z Building dependency tree...
2026-12-23T06:01:49.8260476Z Reading state information...
2026-12-23T06:01:49.9288232Z Solving dependencies...
2026-12-23T06:01:50.0221596Z The following additional packages will be installed:
2026-12-23T06:01:50.0227796Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T06:01:50.0233292Z Suggested packages:
2026-12-23T06:01:50.0233761Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T06:01:50.0234143Z   fonts-arphic-uming fonts-nanum
2026-12-23T06:01:50.0412593Z The following NEW packages will be installed:
2026-12-23T06:01:50.0421297Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T06:01:50.0624955Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T06:01:50.0625519Z Need to get 3607 kB of archives.
2026-12-23T06:01:50.0626039Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T06:01:50.0626652Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:01:50.0827988Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T06:01:50.1417724Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T06:01:50.2614369Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T06:01:50.2825494Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T06:01:50.5166992Z Fetched 3607 kB in 0s (15.4 MB/s)
2026-12-23T06:01:50.5387863Z Selecting previously unselected package poppler-data.
2026-12-23T06:01:50.5440494Z (Reading database ... 
2026-12-23T06:01:50.5441496Z (Reading database ... 5%
2026-12-23T06:01:50.5442343Z (Reading database ... 10%
2026-12-23T06:01:50.5442669Z (Reading database ... 15%
2026-12-23T06:01:50.5442938Z (Reading database ... 20%
2026-12-23T06:01:50.5443203Z (Reading database ... 25%
2026-12-23T06:01:50.5443472Z (Reading database ... 30%
2026-12-23T06:01:50.5443760Z (Reading database ... 35%
2026-12-23T06:01:50.5444029Z (Reading database ... 40%
2026-12-23T06:01:50.5444294Z (Reading database ... 45%
2026-12-23T06:01:50.5444545Z (Reading database ... 50%
2026-12-23T06:01:50.5468450Z (Reading database ... 55%
2026-12-23T06:01:50.5577610Z (Reading database ... 60%
2026-12-23T06:01:50.5599504Z (Reading database ... 65%
2026-12-23T06:01:50.5618817Z (Reading database ... 70%
2026-12-23T06:01:50.5639483Z (Reading database ... 75%
2026-12-23T06:01:50.5694898Z (Reading database ... 80%
2026-12-23T06:01:50.5845803Z (Reading database ... 85%
2026-12-23T06:01:50.6054005Z (Reading database ... 90%
2026-12-23T06:01:50.6153276Z (Reading database ... 95%
2026-12-23T06:01:50.6153548Z (Reading database ... 100%
2026-12-23T06:01:50.6153915Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T06:01:50.6198813Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T06:01:50.6207326Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T06:01:50.7719940Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T06:01:50.7846214Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T06:01:50.7859979Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T06:01:50.8095109Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T06:01:50.8221775Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T06:01:50.8229483Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T06:01:50.8757302Z Selecting previously unselected package poppler-utils.
2026-12-23T06:01:50.8882381Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T06:01:50.8947361Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T06:01:50.9478820Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T06:01:50.9497339Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T06:01:50.9757834Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T06:01:50.9774092Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T06:01:50.9796471Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T06:01:50.9912480Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T06:01:50.9927953Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T06:01:50.9937989Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T06:01:51.4684192Z 
2026-12-23T06:01:51.4684725Z Running kernel seems to be up-to-date.
2026-12-23T06:01:51.4684951Z 
2026-12-23T06:01:51.4685058Z Restarting services...
2026-12-23T06:01:51.4760069Z 
2026-12-23T06:01:51.4760675Z Service restarts being deferred:
2026-12-23T06:01:51.4761276Z  systemctl restart hosted-compute-agent.service
2026-12-23T06:01:51.4761622Z 
2026-12-23T06:01:51.4761986Z No containers need to be restarted.
2026-12-23T06:01:51.4762208Z 
2026-12-23T06:01:51.4762431Z No user sessions are running outdated binaries.
2026-12-23T06:01:51.4762672Z 
2026-12-23T06:01:51.4762995Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T06:01:52.5453114Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T06:01:52.5453586Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T06:01:52.5486558Z shell: /usr/bin/bash -e {0}
2026-12-23T06:01:52.5486768Z env:
2026-12-23T06:01:52.5486986Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T06:01:52.5487257Z ##[endgroup]
2026-12-23T06:01:52.5861145Z TAP version 13
2026-12-23T06:01:53.4351248Z # Subtest: Chromium renders approved coverage
2026-12-23T06:01:53.4355868Z ok 1 - Chromium renders approved coverage
2026-12-23T06:01:53.4356341Z   ---
2026-12-23T06:01:53.4356536Z   duration_ms: 481.642116
2026-12-23T06:01:53.4356744Z   type: 'test'
2026-12-23T06:01:53.4356912Z   ...
2026-12-23T06:01:53.7047915Z # Subtest: Chromium renders unavailable coverage
2026-12-23T06:01:53.7049371Z ok 2 - Chromium renders unavailable coverage
2026-12-23T06:01:53.7057141Z   ---
2026-12-23T06:01:53.7057512Z   duration_ms: 203.723642
2026-12-23T06:01:53.7057796Z   type: 'test'
2026-12-23T06:01:53.7058026Z   ...
2026-12-23T06:01:53.7058290Z # Subtest: financial report rejects foreign site
2026-12-23T06:01:53.7058617Z ok 3 - financial report rejects foreign site
2026-12-23T06:01:53.7058855Z   ---
2026-12-23T06:01:53.7059037Z   duration_ms: 34.071772
2026-12-23T06:01:53.7059229Z   type: 'test'
2026-12-23T06:01:53.7059396Z   ...
2026-12-23T06:01:55.3864816Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T06:01:55.3865686Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T06:01:55.3866094Z   ---
2026-12-23T06:01:55.3866343Z   duration_ms: 826.449508
2026-12-23T06:01:55.3866613Z   type: 'test'
2026-12-23T06:01:55.3866850Z   ...
2026-12-23T06:01:55.3868821Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T06:01:55.3871024Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T06:01:55.3871618Z   ---
2026-12-23T06:01:56.4495106Z   duration_ms: 888.462801
2026-12-23T06:01:56.4495482Z   type: 'test'
2026-12-23T06:01:56.4496430Z   ...
2026-12-23T06:01:56.4496931Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T06:01:56.4497755Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T06:01:56.4498620Z   ---
2026-12-23T06:01:56.4498875Z   duration_ms: 1030.560129
2026-12-23T06:01:56.4499169Z   type: 'test'
2026-12-23T06:01:56.4499359Z   ...
2026-12-23T06:01:56.4499797Z # Subtest: evidence report rejects foreign scope
2026-12-23T06:01:56.4500314Z ok 7 - evidence report rejects foreign scope
2026-12-23T06:01:56.4500774Z   ---
2026-12-23T06:01:56.4501081Z   duration_ms: 32.374319
2026-12-23T06:01:56.4501419Z   type: 'test'
2026-12-23T06:01:56.4501719Z   ...
2026-12-23T06:02:00.1702271Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T06:02:00.1703361Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T06:02:00.1704194Z   ---
2026-12-23T06:02:00.1704662Z   duration_ms: 2255.281063
2026-12-23T06:02:00.1705117Z   type: 'test'
2026-12-23T06:02:00.1705503Z   ...
2026-12-23T06:02:00.1706180Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T06:02:00.1707889Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T06:02:00.1708369Z   ---
2026-12-23T06:02:00.1708607Z   duration_ms: 778.722239
2026-12-23T06:02:00.1708885Z   type: 'test'
2026-12-23T06:02:00.1720378Z   ...
2026-12-23T06:02:00.1720981Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T06:02:00.1721776Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T06:02:00.1722292Z   ---
2026-12-23T06:02:00.1722604Z   duration_ms: 677.452802
2026-12-23T06:02:00.1722947Z   type: 'test'
2026-12-23T06:02:00.1723241Z   ...
2026-12-23T06:02:02.4702470Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T06:02:02.4705237Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T06:02:02.4705817Z   ---
2026-12-23T06:02:02.4706218Z   duration_ms: 2308.205747
2026-12-23T06:02:02.4706635Z   type: 'test'
2026-12-23T06:02:02.4706988Z   ...
2026-12-23T06:02:04.5113477Z # Subtest: live reserved Chromium accessibility runner reaches private PDF
2026-12-23T06:02:04.5114862Z ok 12 - live reserved Chromium accessibility runner reaches private PDF
2026-12-23T06:02:04.5115319Z   ---
2026-12-23T06:02:04.5115575Z   duration_ms: 2041.607344
2026-12-23T06:02:04.5115777Z   type: 'test'
2026-12-23T06:02:04.5115948Z   ...
2026-12-23T06:02:09.9667308Z # Subtest: live guarded Chromium performance runner to client PDF
2026-12-23T06:02:09.9668107Z ok 13 - live guarded Chromium performance runner to client PDF
2026-12-23T06:02:09.9668536Z   ---
2026-12-23T06:02:09.9668784Z   duration_ms: 5490.150122
2026-12-23T06:02:09.9669072Z   type: 'test'
2026-12-23T06:02:09.9669350Z   ...
2026-12-23T06:02:09.9876343Z 1..13
2026-12-23T06:02:09.9876680Z # tests 13
2026-12-23T06:02:09.9876920Z # suites 0
2026-12-23T06:02:09.9877177Z # pass 13
2026-12-23T06:02:09.9880896Z # fail 0
2026-12-23T06:02:09.9890614Z # cancelled 0
2026-12-23T06:02:09.9890928Z # skipped 0
2026-12-23T06:02:09.9891170Z # todo 0
2026-12-23T06:02:09.9891420Z # duration_ms 17410.604459
2026-12-23T06:02:10.0004418Z ##[group]Run actions/upload-artifact@v4
2026-12-23T06:02:10.0004796Z with:
2026-12-23T06:02:10.0005084Z   name: synthetic-financial-visual-proof
2026-12-23T06:02:10.0005475Z   path: /tmp/competitive-financial*
2026-12-23T06:02:10.0005817Z   retention-days: 1
2026-12-23T06:02:10.0006104Z   if-no-files-found: error
2026-12-23T06:02:10.0006419Z   compression-level: 6
2026-12-23T06:02:10.0006726Z   overwrite: false
2026-12-23T06:02:10.0007007Z   include-hidden-files: false
2026-12-23T06:02:10.0007331Z ##[endgroup]
2026-12-23T06:02:10.1412161Z (node:4514) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:02:10.1412847Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:02:10.1510791Z With the provided path, there will be 5 files uploaded
2026-12-23T06:02:10.1511477Z Artifact name is valid!
2026-12-23T06:02:10.1511819Z Root directory input is valid!
2026-12-23T06:02:10.3579790Z Beginning upload of artifact content to blob storage
2026-12-23T06:02:10.3893246Z (node:4514) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T06:02:10.4783422Z Uploaded bytes 413119
2026-12-23T06:02:10.4971482Z Finished uploading artifact content to blob storage!
2026-12-23T06:02:10.4972456Z SHA256 digest of uploaded artifact zip is 751acf9d61aa8ec13d8c24ff3381d6ddc0086ff0dfd3b957b6a6511f8d0a6578
2026-12-23T06:02:10.4973305Z Finalizing artifact upload
2026-12-23T06:02:10.8468281Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17632990866
2026-12-23T06:02:10.8469477Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 413119 bytes. Artifact ID is 17632990866
2026-12-23T06:02:10.8473956Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51261597006/artifacts/17632990866
2026-12-23T06:02:10.8896521Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T06:02:10.8897272Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T06:02:10.8951886Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:10.8952234Z ##[endgroup]
2026-12-23T06:02:10.9368900Z TAP version 13
2026-12-23T06:02:11.2993632Z # (node:4533) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:02:11.2995148Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:02:13.1829160Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T06:02:13.1837854Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T06:02:13.1838606Z   ---
2026-12-23T06:02:13.1838904Z   duration_ms: 1881.639366
2026-12-23T06:02:13.1839214Z   type: 'test'
2026-12-23T06:02:13.1839463Z   ...
2026-12-23T06:02:15.0544791Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T06:02:15.0545692Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T06:02:15.0546225Z   ---
2026-12-23T06:02:15.0546541Z   duration_ms: 1869.259628
2026-12-23T06:02:15.0546824Z   type: 'test'
2026-12-23T06:02:15.0547027Z   ...
2026-12-23T06:02:15.1832030Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T06:02:15.1832701Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T06:02:15.1833118Z   ---
2026-12-23T06:02:15.1850370Z   duration_ms: 134.620267
2026-12-23T06:02:15.1850918Z   type: 'test'
2026-12-23T06:02:15.1851540Z   ...
2026-12-23T06:02:15.3035050Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T06:02:15.3039594Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T06:02:15.3040491Z   ---
2026-12-23T06:02:15.3040973Z   duration_ms: 120.057198
2026-12-23T06:02:15.3041448Z   type: 'test'
2026-12-23T06:02:15.3041884Z   ...
2026-12-23T06:02:15.4200694Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T06:02:15.4201560Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T06:02:15.4202131Z   ---
2026-12-23T06:02:15.4202573Z   duration_ms: 116.80231
2026-12-23T06:02:15.4202822Z   type: 'test'
2026-12-23T06:02:15.4203009Z   ...
2026-12-23T06:02:15.5387047Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T06:02:15.5410774Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T06:02:15.5411507Z   ---
2026-12-23T06:02:15.5412033Z   duration_ms: 118.234767
2026-12-23T06:02:15.5412364Z   type: 'test'
2026-12-23T06:02:15.5412620Z   ...
2026-12-23T06:02:15.6505594Z # Subtest: Chromium adapter generic unknown
2026-12-23T06:02:15.6506152Z ok 7 - Chromium adapter generic unknown
2026-12-23T06:02:15.6506494Z   ---
2026-12-23T06:02:15.6507030Z   duration_ms: 110.892773
2026-12-23T06:02:15.6507238Z   type: 'test'
2026-12-23T06:02:15.6507429Z   ...
2026-12-23T06:02:15.7605893Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T06:02:15.7606560Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T06:02:15.7606859Z   ---
2026-12-23T06:02:15.7607059Z   duration_ms: 110.765879
2026-12-23T06:02:15.7607266Z   type: 'test'
2026-12-23T06:02:15.7607440Z   ...
2026-12-23T06:02:15.9041102Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T06:02:15.9041777Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T06:02:15.9042164Z   ---
2026-12-23T06:02:15.9042411Z   duration_ms: 142.344052
2026-12-23T06:02:15.9042676Z   type: 'test'
2026-12-23T06:02:15.9042898Z   ...
2026-12-23T06:02:16.0446276Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T06:02:16.0447384Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T06:02:16.0447946Z   ---
2026-12-23T06:02:16.0451259Z   duration_ms: 141.671114
2026-12-23T06:02:16.0451604Z   type: 'test'
2026-12-23T06:02:16.0451873Z   ...
2026-12-23T06:02:16.1928842Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T06:02:16.1946230Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T06:02:16.1946676Z   ---
2026-12-23T06:02:16.1946945Z   duration_ms: 148.179654
2026-12-23T06:02:16.1947237Z   type: 'test'
2026-12-23T06:02:16.1947488Z   ...
2026-12-23T06:02:16.3442135Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T06:02:16.3442857Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T06:02:16.3443283Z   ---
2026-12-23T06:02:16.3443537Z   duration_ms: 151.426751
2026-12-23T06:02:16.3443828Z   type: 'test'
2026-12-23T06:02:16.3444048Z   ...
2026-12-23T06:02:16.4854402Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T06:02:16.4860644Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T06:02:16.4861252Z   ---
2026-12-23T06:02:16.4861645Z   duration_ms: 136.088983
2026-12-23T06:02:16.4862068Z   type: 'test'
2026-12-23T06:02:16.4862440Z   ...
2026-12-23T06:02:16.4863140Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T06:02:16.4863993Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T06:02:16.4864626Z   ---
2026-12-23T06:02:16.4864983Z   duration_ms: 0.677275
2026-12-23T06:02:16.4865374Z   type: 'test'
2026-12-23T06:02:16.4865754Z   ...
2026-12-23T06:02:16.4866321Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T06:02:16.4867100Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T06:02:16.4867651Z   ---
2026-12-23T06:02:16.4868028Z   duration_ms: 0.14161
2026-12-23T06:02:16.4868417Z   type: 'test'
2026-12-23T06:02:16.4868786Z   ...
2026-12-23T06:02:16.4869316Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T06:02:16.4870187Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T06:02:16.4870734Z   ---
2026-12-23T06:02:16.4871111Z   duration_ms: 0.143022
2026-12-23T06:02:16.4871524Z   type: 'test'
2026-12-23T06:02:16.4871899Z   ...
2026-12-23T06:02:16.4872725Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T06:02:16.4873495Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T06:02:16.4874013Z   ---
2026-12-23T06:02:16.4874525Z   duration_ms: 0.413314
2026-12-23T06:02:16.4874824Z   type: 'test'
2026-12-23T06:02:16.4875189Z   ...
2026-12-23T06:02:16.4875745Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T06:02:16.4876391Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T06:02:16.4876856Z   ---
2026-12-23T06:02:16.4877200Z   duration_ms: 0.129012
2026-12-23T06:02:16.4877485Z   type: 'test'
2026-12-23T06:02:16.4878021Z   ...
2026-12-23T06:02:16.4878466Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T06:02:16.4879066Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T06:02:16.4879468Z   ---
2026-12-23T06:02:16.4879870Z   duration_ms: 0.126317
2026-12-23T06:02:16.4880154Z   type: 'test'
2026-12-23T06:02:16.4880400Z   ...
2026-12-23T06:02:19.0153516Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T06:02:19.0154758Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T06:02:19.0155488Z   ---
2026-12-23T06:02:19.0156015Z   duration_ms: 2529.992521
2026-12-23T06:02:19.0156270Z   type: 'test'
2026-12-23T06:02:19.0156459Z   ...
2026-12-23T06:02:21.3631443Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T06:02:21.3632412Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T06:02:21.3632963Z   ---
2026-12-23T06:02:21.3633224Z   duration_ms: 2346.218542
2026-12-23T06:02:21.3633542Z   type: 'test'
2026-12-23T06:02:21.3633788Z   ...
2026-12-23T06:02:21.3634253Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T06:02:21.3635226Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T06:02:21.3635645Z   ---
2026-12-23T06:02:21.3635887Z   duration_ms: 0.607602
2026-12-23T06:02:21.3636159Z   type: 'test'
2026-12-23T06:02:21.3636392Z   ...
2026-12-23T06:02:23.7039944Z # Subtest: functional guarded platform fixture generic
2026-12-23T06:02:23.7041688Z ok 23 - functional guarded platform fixture generic
2026-12-23T06:02:23.7041989Z   ---
2026-12-23T06:02:23.7042186Z   duration_ms: 2341.894339
2026-12-23T06:02:23.7042397Z   type: 'test'
2026-12-23T06:02:23.7042578Z   ...
2026-12-23T06:02:26.0929384Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T06:02:26.0930818Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T06:02:26.0931376Z   ---
2026-12-23T06:02:26.0931691Z   duration_ms: 2388.764137
2026-12-23T06:02:26.0931958Z   type: 'test'
2026-12-23T06:02:26.0932143Z   ...
2026-12-23T06:02:28.5410389Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T06:02:28.5411428Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T06:02:28.5412238Z   ---
2026-12-23T06:02:28.5412782Z   duration_ms: 2448.24906
2026-12-23T06:02:28.5413128Z   type: 'test'
2026-12-23T06:02:28.5413383Z   ...
2026-12-23T06:02:32.6803004Z # Subtest: functional guarded platform fixture Magento
2026-12-23T06:02:32.6803831Z ok 26 - functional guarded platform fixture Magento
2026-12-23T06:02:32.6804448Z   ---
2026-12-23T06:02:32.6804845Z   duration_ms: 4138.92231
2026-12-23T06:02:32.6805288Z   type: 'test'
2026-12-23T06:02:32.6805675Z   ...
2026-12-23T06:02:35.6120268Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T06:02:35.6122039Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T06:02:35.6122423Z   ---
2026-12-23T06:02:35.6122693Z   duration_ms: 2923.956106
2026-12-23T06:02:35.6123047Z   type: 'test'
2026-12-23T06:02:35.6123297Z   ...
2026-12-23T06:02:35.6127509Z # Subtest: financial threshold boundaries after discount
2026-12-23T06:02:35.6128264Z ok 28 - financial threshold boundaries after discount
2026-12-23T06:02:35.6128860Z   ---
2026-12-23T06:02:35.6129347Z   duration_ms: 0.637266
2026-12-23T06:02:35.6129943Z   type: 'test'
2026-12-23T06:02:35.6130365Z   ...
2026-12-23T06:02:35.6131081Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T06:02:35.6131971Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T06:02:35.6133392Z   ---
2026-12-23T06:02:35.6133836Z   duration_ms: 0.263051
2026-12-23T06:02:35.6134300Z   type: 'test'
2026-12-23T06:02:35.6134691Z   ...
2026-12-23T06:02:35.6135349Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T06:02:35.6136187Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T06:02:35.6137090Z   ---
2026-12-23T06:02:35.6137500Z   duration_ms: 0.209792
2026-12-23T06:02:35.6137937Z   type: 'test'
2026-12-23T06:02:35.6138331Z   ...
2026-12-23T06:02:35.6138970Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T06:02:35.6140004Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T06:02:35.6140580Z   ---
2026-12-23T06:02:35.6140980Z   duration_ms: 0.129783
2026-12-23T06:02:35.6141412Z   type: 'test'
2026-12-23T06:02:35.6141808Z   ...
2026-12-23T06:02:35.9052973Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T06:02:35.9053853Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T06:02:35.9054295Z   ---
2026-12-23T06:02:35.9054582Z   duration_ms: 299.413227
2026-12-23T06:02:35.9054814Z   type: 'test'
2026-12-23T06:02:35.9054993Z   ...
2026-12-23T06:02:37.1261182Z # Subtest: guarded selector recovery approved
2026-12-23T06:02:37.1263174Z ok 33 - guarded selector recovery approved
2026-12-23T06:02:37.1263632Z   ---
2026-12-23T06:02:37.1263822Z   duration_ms: 1220.914216
2026-12-23T06:02:37.1264032Z   type: 'test'
2026-12-23T06:02:37.1264204Z   ...
2026-12-23T06:02:38.2706502Z # Subtest: guarded selector recovery missing
2026-12-23T06:02:38.2707285Z ok 34 - guarded selector recovery missing
2026-12-23T06:02:38.2707838Z   ---
2026-12-23T06:02:38.2708232Z   duration_ms: 1145.013585
2026-12-23T06:02:38.2708668Z   type: 'test'
2026-12-23T06:02:38.2709050Z   ...
2026-12-23T06:02:39.4814089Z # Subtest: guarded selector recovery wrong-path
2026-12-23T06:02:39.4814774Z ok 35 - guarded selector recovery wrong-path
2026-12-23T06:02:39.4815121Z   ---
2026-12-23T06:02:39.4815433Z   duration_ms: 1210.244848
2026-12-23T06:02:39.4815709Z   type: 'test'
2026-12-23T06:02:39.4815887Z   ...
2026-12-23T06:02:40.6575269Z # Subtest: guarded selector recovery ambiguous
2026-12-23T06:02:40.6576010Z ok 36 - guarded selector recovery ambiguous
2026-12-23T06:02:40.6576874Z   ---
2026-12-23T06:02:40.6577135Z   duration_ms: 1176.109561
2026-12-23T06:02:40.6577436Z   type: 'test'
2026-12-23T06:02:40.6577678Z   ...
2026-12-23T06:02:41.8976308Z # Subtest: guarded selector recovery wrong-target
2026-12-23T06:02:41.8977180Z ok 37 - guarded selector recovery wrong-target
2026-12-23T06:02:41.8977580Z   ---
2026-12-23T06:02:41.8987531Z   duration_ms: 1239.703976
2026-12-23T06:02:41.8987911Z   type: 'test'
2026-12-23T06:02:41.8988182Z   ...
2026-12-23T06:02:43.5259099Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T06:02:43.5260150Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T06:02:43.5260646Z   ---
2026-12-23T06:02:43.5261162Z   duration_ms: 1501.024089
2026-12-23T06:02:43.5261435Z   type: 'test'
2026-12-23T06:02:43.5261776Z   ...
2026-12-23T06:02:43.9745936Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T06:02:43.9750534Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T06:02:43.9751317Z   ---
2026-12-23T06:02:43.9751585Z   duration_ms: 579.077299
2026-12-23T06:02:43.9751881Z   type: 'test'
2026-12-23T06:02:43.9752121Z   ...
2026-12-23T06:02:43.9934493Z 1..39
2026-12-23T06:02:43.9934840Z # tests 39
2026-12-23T06:02:43.9935092Z # suites 0
2026-12-23T06:02:43.9935323Z # pass 39
2026-12-23T06:02:43.9935552Z # fail 0
2026-12-23T06:02:43.9935798Z # cancelled 0
2026-12-23T06:02:43.9936054Z # skipped 0
2026-12-23T06:02:43.9936293Z # todo 0
2026-12-23T06:02:43.9936562Z # duration_ms 33065.453805
2026-12-23T06:02:44.0017169Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T06:02:44.0017536Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T06:02:44.0051234Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:44.0051462Z ##[endgroup]
2026-12-23T06:02:44.0445204Z TAP version 13
2026-12-23T06:02:44.4345526Z # (node:7242) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:02:44.4346719Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:02:44.4451086Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T06:02:44.4455686Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T06:02:44.4456232Z   ---
2026-12-23T06:02:44.4457709Z   duration_ms: 9.847093
2026-12-23T06:02:44.4458052Z   type: 'test'
2026-12-23T06:02:44.4458303Z   ...
2026-12-23T06:02:44.4459472Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T06:02:44.4460741Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T06:02:44.4461564Z   ---
2026-12-23T06:02:44.4461828Z   duration_ms: 0.996199
2026-12-23T06:02:44.4462120Z   type: 'test'
2026-12-23T06:02:44.4462506Z   ...
2026-12-23T06:02:44.4462998Z # Subtest: timeout before commit permits safe retry
2026-12-23T06:02:44.4464401Z ok 3 - timeout before commit permits safe retry
2026-12-23T06:02:44.4464833Z   ---
2026-12-23T06:02:44.4465091Z   duration_ms: 0.905123
2026-12-23T06:02:44.4465372Z   type: 'test'
2026-12-23T06:02:44.4465625Z   ...
2026-12-23T06:02:44.4466210Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T06:02:44.4467072Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T06:02:44.4470032Z   ---
2026-12-23T06:02:44.4470330Z   duration_ms: 0.125215
2026-12-23T06:02:44.4470639Z   type: 'test'
2026-12-23T06:02:44.4470887Z   ...
2026-12-23T06:02:44.4471299Z # Subtest: decline and cancellation never create orders
2026-12-23T06:02:44.4471874Z ok 5 - decline and cancellation never create orders
2026-12-23T06:02:44.4472269Z   ---
2026-12-23T06:02:44.4472517Z   duration_ms: 0.188049
2026-12-23T06:02:44.4472824Z   type: 'test'
2026-12-23T06:02:44.4473077Z   ...
2026-12-23T06:02:44.4473578Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T06:02:44.4474495Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T06:02:44.4475275Z   ---
2026-12-23T06:02:44.4475732Z   duration_ms: 28.294088
2026-12-23T06:02:44.4476492Z   type: 'test'
2026-12-23T06:02:44.4476887Z   ...
2026-12-23T06:02:44.9363045Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T06:02:44.9363913Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T06:02:44.9364609Z   ---
2026-12-23T06:02:44.9364911Z   duration_ms: 816.820201
2026-12-23T06:02:44.9365224Z   type: 'test'
2026-12-23T06:02:44.9365462Z   ...
2026-12-23T06:02:44.9580370Z 1..7
2026-12-23T06:02:44.9580828Z # tests 7
2026-12-23T06:02:44.9581116Z # suites 0
2026-12-23T06:02:44.9581422Z # pass 7
2026-12-23T06:02:44.9581680Z # fail 0
2026-12-23T06:02:44.9581983Z # cancelled 0
2026-12-23T06:02:44.9582300Z # skipped 0
2026-12-23T06:02:44.9582865Z # todo 0
2026-12-23T06:02:44.9583160Z # duration_ms 922.649662
2026-12-23T06:02:44.9664156Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T06:02:44.9664495Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T06:02:44.9699042Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:44.9699279Z ##[endgroup]
2026-12-23T06:02:45.0247319Z (node:7323) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:02:45.0247896Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:02:45.6772985Z 
2026-12-23T06:02:45.6773702Z Running 16 tests using 2 workers
2026-12-23T06:02:45.6773989Z 
2026-12-23T06:02:46.1085630Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (43ms)
2026-12-23T06:02:46.1105204Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (43ms)
2026-12-23T06:02:46.1359844Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (20ms)
2026-12-23T06:02:46.1391057Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (23ms)
2026-12-23T06:02:46.1623982Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (17ms)
2026-12-23T06:02:46.1711595Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (21ms)
2026-12-23T06:02:46.1821739Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (15ms)
2026-12-23T06:02:46.1855374Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (10ms)
2026-12-23T06:02:46.1991392Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (11ms)
2026-12-23T06:02:46.6515000Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (350ms)
2026-12-23T06:02:46.6537955Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (385ms)
2026-12-23T06:02:46.9772177Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (318ms)
2026-12-23T06:02:47.1001501Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (440ms)
2026-12-23T06:02:47.3163872Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (333ms)
2026-12-23T06:02:47.4472356Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (340ms)
2026-12-23T06:02:47.5893445Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (269ms)
2026-12-23T06:02:47.6373632Z 
2026-12-23T06:02:47.6377527Z   16 passed (2.1s)
2026-12-23T06:02:48.0938763Z 
2026-12-23T06:02:48.0940575Z Running 16 tests using 2 workers
2026-12-23T06:02:48.0940918Z 
2026-12-23T06:02:48.5099204Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (37ms)
2026-12-23T06:02:48.5344262Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (21ms)
2026-12-23T06:02:48.5642189Z   ✘   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (61ms)
2026-12-23T06:02:48.5952941Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (30ms)
2026-12-23T06:02:49.0434449Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (56ms)
2026-12-23T06:02:49.0500819Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (48ms)
2026-12-23T06:02:49.4650511Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (35ms)
2026-12-23T06:02:49.5073342Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (57ms)
2026-12-23T06:02:49.5119244Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (27ms)
2026-12-23T06:02:50.3871297Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (411ms)
2026-12-23T06:02:50.4182108Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (460ms)
2026-12-23T06:02:50.7286057Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (336ms)
2026-12-23T06:02:50.9753753Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (485ms)
2026-12-23T06:02:51.0583298Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (326ms)
2026-12-23T06:02:51.4216568Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (304ms)
2026-12-23T06:02:51.9024447Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (435ms)
2026-12-23T06:02:51.9560377Z 
2026-12-23T06:02:51.9564286Z 
2026-12-23T06:02:51.9571997Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T06:02:51.9572552Z 
2026-12-23T06:02:51.9572699Z     Error: API-TYPE price
2026-12-23T06:02:51.9572906Z 
2026-12-23T06:02:51.9573241Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T06:02:51.9573554Z 
2026-12-23T06:02:51.9573700Z     Expected: "number"
2026-12-23T06:02:51.9574335Z     Received: "string"
2026-12-23T06:02:51.9574519Z 
2026-12-23T06:02:51.9574736Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T06:02:51.9575239Z       38 |             const value=field(body,check.path);
2026-12-23T06:02:51.9576219Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T06:02:51.9577293Z          |                                                                                                                                            ^
2026-12-23T06:02:51.9578207Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T06:02:51.9578879Z       41 |           }
2026-12-23T06:02:51.9579165Z       42 |         }
2026-12-23T06:02:51.9579996Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-B46FKx/tests/api.spec.ts:39:140
2026-12-23T06:02:51.9580539Z 
2026-12-23T06:02:51.9580682Z     Error: API-VALUE price
2026-12-23T06:02:51.9580883Z 
2026-12-23T06:02:51.9581119Z     expect(received).toEqual(expected) // deep equality
2026-12-23T06:02:51.9581426Z 
2026-12-23T06:02:51.9581542Z     Expected: 1200
2026-12-23T06:02:51.9581832Z     Received: "1200"
2026-12-23T06:02:51.9582000Z 
2026-12-23T06:02:51.9582243Z       38 |             const value=field(body,check.path);
2026-12-23T06:02:51.9583152Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T06:02:51.9584358Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T06:02:51.9585162Z          |                                                                                             ^
2026-12-23T06:02:51.9585617Z       41 |           }
2026-12-23T06:02:51.9585888Z       42 |         }
2026-12-23T06:02:51.9586984Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T06:02:51.9588310Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-B46FKx/tests/api.spec.ts:40:93
2026-12-23T06:02:51.9588784Z 
2026-12-23T06:02:51.9590163Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T06:02:51.9590735Z 
2026-12-23T06:02:51.9591387Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:51.9592190Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T06:02:51.9592534Z     Usage:
2026-12-23T06:02:51.9592653Z 
2026-12-23T06:02:51.9593239Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T06:02:51.9593687Z 
2026-12-23T06:02:51.9593971Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:51.9594199Z 
2026-12-23T06:02:51.9594524Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T06:02:51.9594796Z 
2026-12-23T06:02:51.9594894Z     Error: API-CONTENT-TYPE
2026-12-23T06:02:51.9595033Z 
2026-12-23T06:02:51.9595142Z     expect(received).toMatch(expected)
2026-12-23T06:02:51.9595299Z 
2026-12-23T06:02:51.9595457Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T06:02:51.9595777Z     Received string:  "application/json-seq"
2026-12-23T06:02:51.9595937Z 
2026-12-23T06:02:51.9596114Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T06:02:51.9596575Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T06:02:51.9597178Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T06:02:51.9597594Z          |                                                 ^
2026-12-23T06:02:51.9598068Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T06:02:51.9598618Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T06:02:51.9599072Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T06:02:51.9599600Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-B46FKx/tests/api.spec.ts:34:49
2026-12-23T06:02:51.9600096Z 
2026-12-23T06:02:51.9600451Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T06:02:51.9600893Z 
2026-12-23T06:02:51.9601221Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:51.9601837Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:02:51.9602241Z     Usage:
2026-12-23T06:02:51.9602342Z 
2026-12-23T06:02:51.9602790Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:02:51.9603268Z 
2026-12-23T06:02:51.9603600Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:51.9603867Z 
2026-12-23T06:02:51.9604235Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T06:02:51.9604500Z 
2026-12-23T06:02:51.9604616Z     Error: API-HEADER X-Stock-Version
2026-12-23T06:02:51.9604760Z 
2026-12-23T06:02:51.9604898Z     expect(received).toContain(expected) // indexOf
2026-12-23T06:02:51.9605089Z 
2026-12-23T06:02:51.9605175Z     Expected substring: "v2"
2026-12-23T06:02:51.9605411Z     Received string:    "v1"
2026-12-23T06:02:51.9605536Z 
2026-12-23T06:02:51.9605810Z       27 |         const headers = r.headers();
2026-12-23T06:02:51.9606149Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T06:02:51.9606564Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T06:02:51.9606951Z          |                                                                    ^
2026-12-23T06:02:51.9607197Z       30 |         }
2026-12-23T06:02:51.9607550Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T06:02:51.9607946Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T06:02:51.9608502Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-B46FKx/tests/api.spec.ts:29:68
2026-12-23T06:02:51.9608862Z 
2026-12-23T06:02:51.9609213Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T06:02:51.9609885Z 
2026-12-23T06:02:51.9610265Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:51.9620864Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T06:02:51.9621216Z     Usage:
2026-12-23T06:02:51.9621321Z 
2026-12-23T06:02:51.9621682Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T06:02:51.9621990Z 
2026-12-23T06:02:51.9622274Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:51.9622498Z 
2026-12-23T06:02:51.9622803Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T06:02:51.9623070Z 
2026-12-23T06:02:51.9623150Z     Error: API-STATUS
2026-12-23T06:02:51.9623258Z 
2026-12-23T06:02:51.9623412Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T06:02:51.9623604Z 
2026-12-23T06:02:51.9623690Z     Expected: 204
2026-12-23T06:02:51.9623890Z     Received: 200
2026-12-23T06:02:51.9623988Z 
2026-12-23T06:02:51.9624165Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T06:02:51.9624421Z       24 |         }
2026-12-23T06:02:51.9624699Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T06:02:51.9625010Z          |                                          ^
2026-12-23T06:02:51.9625479Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T06:02:51.9625872Z       27 |         const headers = r.headers();
2026-12-23T06:02:51.9626181Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T06:02:51.9626654Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-B46FKx/tests/api.spec.ts:25:42
2026-12-23T06:02:51.9626947Z 
2026-12-23T06:02:51.9627276Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T06:02:51.9627576Z 
2026-12-23T06:02:51.9627894Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:51.9628410Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T06:02:51.9628708Z     Usage:
2026-12-23T06:02:51.9628808Z 
2026-12-23T06:02:51.9629131Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T06:02:51.9629434Z 
2026-12-23T06:02:51.9629868Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:51.9630092Z 
2026-12-23T06:02:51.9630402Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T06:02:51.9630672Z 
2026-12-23T06:02:51.9630761Z     Error: API-JSON-PARSE
2026-12-23T06:02:51.9630884Z 
2026-12-23T06:02:51.9631100Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T06:02:51.9631768Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T06:02:51.9632467Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T06:02:51.9632839Z          |                                                           ^
2026-12-23T06:02:51.9633261Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T06:02:51.9633647Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T06:02:51.9633936Z       38 |             const value=field(body,check.path);
2026-12-23T06:02:51.9634370Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-B46FKx/tests/api.spec.ts:35:59
2026-12-23T06:02:51.9634910Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-B46FKx/tests/api.spec.ts:35:24
2026-12-23T06:02:51.9635223Z 
2026-12-23T06:02:51.9635567Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T06:02:51.9635868Z 
2026-12-23T06:02:51.9636189Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:51.9636709Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T06:02:51.9637024Z     Usage:
2026-12-23T06:02:51.9637114Z 
2026-12-23T06:02:51.9637455Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T06:02:51.9637763Z 
2026-12-23T06:02:51.9638026Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:51.9638246Z 
2026-12-23T06:02:51.9638560Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T06:02:51.9638830Z 
2026-12-23T06:02:51.9638911Z     Error: API-STATUS
2026-12-23T06:02:51.9639031Z 
2026-12-23T06:02:51.9639182Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T06:02:51.9639378Z 
2026-12-23T06:02:51.9639462Z     Expected: 404
2026-12-23T06:02:51.9639763Z     Received: 403
2026-12-23T06:02:51.9639909Z 
2026-12-23T06:02:51.9640071Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T06:02:51.9640305Z       24 |         }
2026-12-23T06:02:51.9640568Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T06:02:51.9640878Z          |                                          ^
2026-12-23T06:02:51.9641333Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T06:02:51.9641709Z       27 |         const headers = r.headers();
2026-12-23T06:02:51.9642033Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T06:02:51.9642504Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-B46FKx/tests/api.spec.ts:25:42
2026-12-23T06:02:51.9642806Z 
2026-12-23T06:02:51.9643268Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T06:02:51.9643594Z 
2026-12-23T06:02:51.9643912Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:51.9644432Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T06:02:51.9644763Z     Usage:
2026-12-23T06:02:51.9644854Z 
2026-12-23T06:02:51.9645206Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T06:02:51.9645523Z 
2026-12-23T06:02:51.9645789Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:51.9646012Z 
2026-12-23T06:02:51.9646322Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T06:02:51.9646596Z 
2026-12-23T06:02:51.9646699Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T06:02:51.9646840Z 
2026-12-23T06:02:51.9646972Z     expect(received).toHaveLength(expected)
2026-12-23T06:02:51.9647129Z 
2026-12-23T06:02:51.9647213Z     Expected length: 1
2026-12-23T06:02:51.9647511Z     Received length: 2
2026-12-23T06:02:51.9647853Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T06:02:51.9648104Z 
2026-12-23T06:02:51.9648218Z       40 |         const body=await r.json();
2026-12-23T06:02:51.9648529Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T06:02:51.9648941Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T06:02:51.9649304Z          |                                                   ^
2026-12-23T06:02:51.9650072Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T06:02:51.9650625Z       44 |       });
2026-12-23T06:02:51.9650810Z       45 |     }
2026-12-23T06:02:51.9651212Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-B46FKx/tests/sandbox.spec.ts:42:51
2026-12-23T06:02:51.9651532Z 
2026-12-23T06:02:51.9651866Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T06:02:51.9652456Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T06:02:51.9653042Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:51.9653267Z 
2026-12-23T06:02:51.9653572Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T06:02:51.9654098Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T06:02:51.9654638Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:51.9654854Z 
2026-12-23T06:02:51.9655340Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T06:02:51.9655681Z 
2026-12-23T06:02:51.9655988Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:51.9656548Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T06:02:51.9656885Z     Usage:
2026-12-23T06:02:51.9656984Z 
2026-12-23T06:02:51.9657353Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T06:02:51.9657683Z 
2026-12-23T06:02:51.9657958Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:51.9658179Z 
2026-12-23T06:02:51.9658494Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T06:02:51.9658760Z 
2026-12-23T06:02:51.9658869Z     Error: CRM-RECEIPT-MISSING
2026-12-23T06:02:51.9659011Z 
2026-12-23T06:02:51.9659163Z     expect(received).toEqual(expected) // deep equality
2026-12-23T06:02:51.9659347Z 
2026-12-23T06:02:51.9659431Z     - Expected  - 6
2026-12-23T06:02:51.9659880Z     + Received  + 1
2026-12-23T06:02:51.9659988Z 
2026-12-23T06:02:51.9660061Z     - Array [
2026-12-23T06:02:51.9660238Z     -   Object {
2026-12-23T06:02:51.9660445Z     -     "email": "qa@example.invalid",
2026-12-23T06:02:51.9660721Z     -     "message": "Synthetic QA fixture message",
2026-12-23T06:02:51.9660962Z     -   },
2026-12-23T06:02:51.9661119Z     - ]
2026-12-23T06:02:51.9661278Z     + Array []
2026-12-23T06:02:51.9661380Z 
2026-12-23T06:02:51.9661542Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T06:02:51.9661866Z       72 |       const body=await r.json();
2026-12-23T06:02:51.9662373Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T06:02:51.9662869Z          |                                                   ^
2026-12-23T06:02:51.9663112Z       74 |     });
2026-12-23T06:02:51.9663279Z       75 |   });
2026-12-23T06:02:51.9663450Z       76 | }
2026-12-23T06:02:51.9663833Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-B46FKx/tests/sandbox.spec.ts:73:51
2026-12-23T06:02:51.9664142Z 
2026-12-23T06:02:51.9664465Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T06:02:51.9665023Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T06:02:51.9665565Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:51.9665788Z 
2026-12-23T06:02:51.9666074Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T06:02:51.9666579Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T06:02:51.9667104Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:51.9667321Z 
2026-12-23T06:02:51.9667650Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T06:02:51.9667959Z 
2026-12-23T06:02:51.9668259Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:51.9668761Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T06:02:51.9669084Z     Usage:
2026-12-23T06:02:51.9669172Z 
2026-12-23T06:02:51.9669524Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T06:02:51.9669992Z 
2026-12-23T06:02:51.9670269Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:51.9670488Z 
2026-12-23T06:02:51.9670565Z   8 failed
2026-12-23T06:02:51.9670965Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T06:02:51.9671653Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T06:02:51.9672326Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T06:02:51.9672867Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T06:02:51.9673420Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T06:02:51.9673961Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T06:02:51.9674517Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T06:02:51.9675068Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T06:02:51.9675407Z   8 passed (3.9s)
2026-12-23T06:02:52.4224504Z 
2026-12-23T06:02:52.4239165Z Running 16 tests using 2 workers
2026-12-23T06:02:52.4239793Z 
2026-12-23T06:02:52.8531205Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (45ms)
2026-12-23T06:02:52.8614199Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (45ms)
2026-12-23T06:02:52.8821169Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (23ms)
2026-12-23T06:02:52.9123229Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (25ms)
2026-12-23T06:02:52.9290220Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (32ms)
2026-12-23T06:02:52.9293356Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (10ms)
2026-12-23T06:02:52.9562167Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (19ms)
2026-12-23T06:02:52.9725592Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (12ms)
2026-12-23T06:02:53.6126658Z   ✓  10 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (219ms)
2026-12-23T06:02:53.9396754Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (273ms)
2026-12-23T06:02:54.1305705Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (1.1s)
2026-12-23T06:02:54.1763203Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (231ms)
2026-12-23T06:02:55.2629328Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (1.1s)
2026-12-23T06:02:55.2716501Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (1.1s)
2026-12-23T06:02:55.5601428Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (283ms)
2026-12-23T06:02:55.6228311Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (355ms)
2026-12-23T06:02:55.6776315Z 
2026-12-23T06:02:55.6779372Z 
2026-12-23T06:02:55.6785797Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T06:02:55.6786503Z 
2026-12-23T06:02:55.6786652Z     Error: API-VALUE items
2026-12-23T06:02:55.6786857Z 
2026-12-23T06:02:55.6787079Z     expect(received).toEqual(expected) // deep equality
2026-12-23T06:02:55.6787368Z 
2026-12-23T06:02:55.6787494Z     - Expected  - 1
2026-12-23T06:02:55.6787763Z     + Received  + 1
2026-12-23T06:02:55.6787918Z 
2026-12-23T06:02:55.6788022Z       Array [
2026-12-23T06:02:55.6788276Z         Object {
2026-12-23T06:02:55.6788540Z           "page": 2,
2026-12-23T06:02:55.6788759Z     -     "sku": "T44",
2026-12-23T06:02:55.6788949Z     +     "sku": "T43",
2026-12-23T06:02:55.6789129Z         },
2026-12-23T06:02:55.6789291Z       ]
2026-12-23T06:02:55.6789380Z 
2026-12-23T06:02:55.6789521Z       38 |             const value=field(body,check.path);
2026-12-23T06:02:55.6790306Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T06:02:55.6791053Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T06:02:55.6791537Z          |                                                                                             ^
2026-12-23T06:02:55.6791831Z       41 |           }
2026-12-23T06:02:55.6792013Z       42 |         }
2026-12-23T06:02:55.6792637Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T06:02:55.6793721Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-B46FKx/tests/api.spec.ts:40:93
2026-12-23T06:02:55.6794191Z 
2026-12-23T06:02:55.6794834Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T06:02:55.6795563Z 
2026-12-23T06:02:55.6796036Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:55.6796590Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:02:55.6796915Z     Usage:
2026-12-23T06:02:55.6797014Z 
2026-12-23T06:02:55.6797370Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:02:55.6797689Z 
2026-12-23T06:02:55.6797962Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:55.6798189Z 
2026-12-23T06:02:55.6798265Z   1 failed
2026-12-23T06:02:55.6798685Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T06:02:55.6799031Z   15 passed (3.3s)
2026-12-23T06:02:55.6931497Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T06:02:55.7100535Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T06:02:55.7101217Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T06:02:55.7137291Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:55.7137511Z ##[endgroup]
2026-12-23T06:02:55.7513713Z TAP version 13
2026-12-23T06:02:55.7845130Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T06:02:55.7848926Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T06:02:55.7849610Z   ---
2026-12-23T06:02:55.7856729Z   duration_ms: 0.809901
2026-12-23T06:02:55.7857059Z   type: 'test'
2026-12-23T06:02:55.7857317Z   ...
2026-12-23T06:02:55.7857710Z # Subtest: API-VALUE price
2026-12-23T06:02:55.7858136Z ok 2 - API-VALUE price
2026-12-23T06:02:55.7858490Z   ---
2026-12-23T06:02:55.7858763Z   duration_ms: 0.287636
2026-12-23T06:02:55.7859135Z   type: 'test'
2026-12-23T06:02:55.7859401Z   ...
2026-12-23T06:02:55.7859876Z # Subtest: ECONNREFUSED
2026-12-23T06:02:55.7860749Z ok 3 - ECONNREFUSED
2026-12-23T06:02:55.7861554Z   ---
2026-12-23T06:02:55.7861817Z   duration_ms: 0.077926
2026-12-23T06:02:55.7862534Z   type: 'test'
2026-12-23T06:02:55.7862808Z   ...
2026-12-23T06:02:55.7863234Z # Subtest: strict mode violation
2026-12-23T06:02:55.7863756Z ok 4 - strict mode violation
2026-12-23T06:02:55.7864082Z   ---
2026-12-23T06:02:55.7864329Z   duration_ms: 0.646079
2026-12-23T06:02:55.7864720Z   type: 'test'
2026-12-23T06:02:55.7864992Z   ...
2026-12-23T06:02:55.7865747Z # Subtest: arbitrary failure
2026-12-23T06:02:55.7866969Z ok 5 - arbitrary failure
2026-12-23T06:02:55.7867457Z   ---
2026-12-23T06:02:55.7867812Z   duration_ms: 0.223292
2026-12-23T06:02:55.7868178Z   type: 'test'
2026-12-23T06:02:55.7868512Z   ...
2026-12-23T06:02:55.7869041Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T06:02:55.7870077Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T06:02:55.7870536Z   ---
2026-12-23T06:02:55.7870820Z   duration_ms: 0.109192
2026-12-23T06:02:55.7871121Z   type: 'test'
2026-12-23T06:02:55.7871370Z   ...
2026-12-23T06:02:55.7874875Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T06:02:55.7875733Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T06:02:55.7876244Z   ---
2026-12-23T06:02:55.7876499Z   duration_ms: 0.967495
2026-12-23T06:02:55.7876796Z   type: 'test'
2026-12-23T06:02:55.7877068Z   ...
2026-12-23T06:02:55.7938860Z 1..7
2026-12-23T06:02:55.7939151Z # tests 7
2026-12-23T06:02:55.7939406Z # suites 0
2026-12-23T06:02:55.7939828Z # pass 7
2026-12-23T06:02:55.7940116Z # fail 0
2026-12-23T06:02:55.7940370Z # cancelled 0
2026-12-23T06:02:55.7940942Z # skipped 0
2026-12-23T06:02:55.7941280Z # todo 0
2026-12-23T06:02:55.7941574Z # duration_ms 51.450335
2026-12-23T06:02:55.8010505Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T06:02:55.8010928Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T06:02:55.8043945Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:55.8044164Z ##[endgroup]
2026-12-23T06:02:55.8430871Z TAP version 13
2026-12-23T06:02:56.3311232Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T06:02:56.3311881Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T06:02:56.3312272Z   ---
2026-12-23T06:02:56.3312517Z   duration_ms: 155.023998
2026-12-23T06:02:56.3312787Z   type: 'test'
2026-12-23T06:02:56.3313010Z   ...
2026-12-23T06:02:56.4577424Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T06:02:56.4590859Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T06:02:56.4591393Z   ---
2026-12-23T06:02:56.4591698Z   duration_ms: 128.050503
2026-12-23T06:02:56.4592071Z   type: 'test'
2026-12-23T06:02:56.4592316Z   ...
2026-12-23T06:02:56.6098711Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T06:02:56.6099598Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T06:02:56.6100476Z   ---
2026-12-23T06:02:56.6100750Z   duration_ms: 152.251864
2026-12-23T06:02:56.6101044Z   type: 'test'
2026-12-23T06:02:56.6101302Z   ...
2026-12-23T06:02:56.7205505Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T06:02:56.7206294Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T06:02:56.7206751Z   ---
2026-12-23T06:02:56.7207014Z   duration_ms: 110.619069
2026-12-23T06:02:56.7207301Z   type: 'test'
2026-12-23T06:02:56.7207543Z   ...
2026-12-23T06:02:56.8293769Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T06:02:56.8294446Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T06:02:56.8294844Z   ---
2026-12-23T06:02:56.8295151Z   duration_ms: 109.108241
2026-12-23T06:02:56.8295452Z   type: 'test'
2026-12-23T06:02:56.8295703Z   ...
2026-12-23T06:02:56.8479885Z 1..5
2026-12-23T06:02:56.8480165Z # tests 5
2026-12-23T06:02:56.8480409Z # suites 0
2026-12-23T06:02:56.8480650Z # pass 5
2026-12-23T06:02:56.8480878Z # fail 0
2026-12-23T06:02:56.8481110Z # cancelled 0
2026-12-23T06:02:56.8481751Z # skipped 0
2026-12-23T06:02:56.8481988Z # todo 0
2026-12-23T06:02:56.8482250Z # duration_ms 1013.850973
2026-12-23T06:02:56.8558330Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T06:02:56.8559009Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T06:02:56.8601759Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:56.8601982Z ##[endgroup]
2026-12-23T06:02:56.8989470Z TAP version 13
2026-12-23T06:02:57.2212327Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T06:02:57.2215831Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T06:02:57.2216291Z   ---
2026-12-23T06:02:57.2216568Z   duration_ms: 1.257206
2026-12-23T06:02:57.2216873Z   type: 'test'
2026-12-23T06:02:57.2217147Z   ...
2026-12-23T06:02:57.2241275Z # Subtest: rejects foreign run and site
2026-12-23T06:02:57.2241690Z ok 2 - rejects foreign run and site
2026-12-23T06:02:57.2242029Z   ---
2026-12-23T06:02:57.2242300Z   duration_ms: 0.254167
2026-12-23T06:02:57.2242635Z   type: 'test'
2026-12-23T06:02:57.2242889Z   ...
2026-12-23T06:02:57.2243378Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T06:02:57.2244018Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T06:02:57.2244441Z   ---
2026-12-23T06:02:57.2244711Z   duration_ms: 0.16895
2026-12-23T06:02:57.2245000Z   type: 'test'
2026-12-23T06:02:57.2245249Z   ...
2026-12-23T06:02:57.4765793Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T06:02:57.4772064Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T06:02:57.4772532Z   ---
2026-12-23T06:02:57.4772808Z   duration_ms: 262.919825
2026-12-23T06:02:57.4773122Z   type: 'test'
2026-12-23T06:02:57.4773376Z   ...
2026-12-23T06:02:57.4936835Z 1..4
2026-12-23T06:02:57.4937158Z # tests 4
2026-12-23T06:02:57.4937422Z # suites 0
2026-12-23T06:02:57.4937679Z # pass 4
2026-12-23T06:02:57.4937940Z # fail 0
2026-12-23T06:02:57.4938191Z # cancelled 0
2026-12-23T06:02:57.4938519Z # skipped 0
2026-12-23T06:02:57.4938927Z # todo 0
2026-12-23T06:02:57.4939349Z # duration_ms 603.501375
2026-12-23T06:02:57.5028645Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T06:02:57.5029361Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T06:02:57.5075370Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:57.5075688Z ##[endgroup]
2026-12-23T06:02:57.5484721Z TAP version 13
2026-12-23T06:02:58.5896106Z # Subtest: Chromium axe and keyboard clean
2026-12-23T06:02:58.5902974Z ok 1 - Chromium axe and keyboard clean
2026-12-23T06:02:58.5904392Z   ---
2026-12-23T06:02:58.5904664Z   duration_ms: 648.971048
2026-12-23T06:02:58.5904966Z   type: 'test'
2026-12-23T06:02:58.5905220Z   ...
2026-12-23T06:02:58.9990851Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T06:02:58.9991554Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T06:02:58.9992153Z   ---
2026-12-23T06:02:58.9992440Z   duration_ms: 409.597317
2026-12-23T06:02:58.9992812Z   type: 'test'
2026-12-23T06:02:58.9993073Z   ...
2026-12-23T06:02:59.0186651Z 1..2
2026-12-23T06:02:59.0187050Z # tests 2
2026-12-23T06:02:59.0187547Z # suites 0
2026-12-23T06:02:59.0188057Z # pass 2
2026-12-23T06:02:59.0188515Z # fail 0
2026-12-23T06:02:59.0189810Z # cancelled 0
2026-12-23T06:02:59.0190204Z # skipped 0
2026-12-23T06:02:59.0190616Z # todo 0
2026-12-23T06:02:59.0191073Z # duration_ms 1479.372053
2026-12-23T06:02:59.0264811Z ##[group]Run node --test scripts/check-competitive-performance.test.mjs
2026-12-23T06:02:59.0265245Z [36;1mnode --test scripts/check-competitive-performance.test.mjs[0m
2026-12-23T06:02:59.0297888Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:59.0298116Z ##[endgroup]
2026-12-23T06:02:59.0699435Z TAP version 13
2026-12-23T06:02:59.4181883Z # Subtest: lab median rejects invalid samples and detects regression
2026-12-23T06:02:59.4233140Z ok 1 - lab median rejects invalid samples and detects regression
2026-12-23T06:02:59.4260183Z   ---
2026-12-23T06:02:59.4260966Z   duration_ms: 1.214923
2026-12-23T06:02:59.4261406Z   type: 'test'
2026-12-23T06:02:59.4262188Z   ...
2026-12-23T06:03:00.5204816Z # Subtest: Chromium controlled latency on loopback fixture
2026-12-23T06:03:00.5205661Z ok 2 - Chromium controlled latency on loopback fixture
2026-12-23T06:03:00.5206166Z   ---
2026-12-23T06:03:00.5206460Z   duration_ms: 1113.059162
2026-12-23T06:03:00.5206769Z   type: 'test'
2026-12-23T06:03:00.5207269Z   ...
2026-12-23T06:03:00.5393309Z 1..2
2026-12-23T06:03:00.5393624Z # tests 2
2026-12-23T06:03:00.5394052Z # suites 0
2026-12-23T06:03:00.5394628Z # pass 2
2026-12-23T06:03:00.5394901Z # fail 0
2026-12-23T06:03:00.5395324Z # cancelled 0
2026-12-23T06:03:00.5395731Z # skipped 0
2026-12-23T06:03:00.5396086Z # todo 0
2026-12-23T06:03:00.5396479Z # duration_ms 1478.680361
2026-12-23T06:03:00.5470997Z ##[group]Run node --test scripts/check-competitive-visual.test.mjs
2026-12-23T06:03:00.5471428Z [36;1mnode --test scripts/check-competitive-visual.test.mjs[0m
2026-12-23T06:03:00.5504816Z shell: /usr/bin/bash -e {0}
2026-12-23T06:03:00.5505030Z ##[endgroup]
2026-12-23T06:03:00.5888165Z TAP version 13
2026-12-23T06:03:01.4035758Z # Subtest: guarded visual desktop
2026-12-23T06:03:01.4043363Z ok 1 - guarded visual desktop
2026-12-23T06:03:01.4044323Z   ---
2026-12-23T06:03:01.4044615Z   duration_ms: 477.490517
2026-12-23T06:03:01.4044932Z   type: 'test'
2026-12-23T06:03:01.4045137Z   ...
2026-12-23T06:03:01.7439584Z # Subtest: guarded visual mobile
2026-12-23T06:03:01.7441664Z ok 2 - guarded visual mobile
2026-12-23T06:03:01.7442364Z   ---
2026-12-23T06:03:01.7442555Z   duration_ms: 341.876175
2026-12-23T06:03:01.7442756Z   type: 'test'
2026-12-23T06:03:01.7442928Z   ...
2026-12-23T06:03:01.7640981Z 1..2
2026-12-23T06:03:01.7641734Z # tests 2
2026-12-23T06:03:01.7642430Z # suites 0
2026-12-23T06:03:01.7642937Z # pass 2
2026-12-23T06:03:01.7643207Z # fail 0
2026-12-23T06:03:01.7644044Z # cancelled 0
2026-12-23T06:03:01.7644534Z # skipped 0
2026-12-23T06:03:01.7644871Z # todo 0
2026-12-23T06:03:01.7645314Z # duration_ms 1184.366413
2026-12-23T06:03:01.7761023Z Post job cleanup.
2026-12-23T06:03:01.8765914Z (node:9280) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:03:01.8766937Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:03:01.8931786Z Post job cleanup.
2026-12-23T06:03:01.9703097Z [command]/usr/bin/git version
2026-12-23T06:03:01.9741619Z git version 2.56.1
2026-12-23T06:03:01.9775974Z Temporarily overriding HOME='/home/runner/work/_temp/96428538-38ea-4e5b-9c41-d299762f3bda' before making global git config changes
2026-12-23T06:03:01.9776988Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T06:03:01.9780497Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:03:01.9818471Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:03:01.9853982Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:03:02.0115935Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:03:02.0149266Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:03:02.0432680Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:03:02.0471729Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:03:02.0876241Z Cleaning up orphan processes
2026-12-23T06:03:02.1229244Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
