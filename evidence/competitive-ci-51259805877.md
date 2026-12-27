2026-12-23T05:49:53.2791361Z Current runner version: '2.338.2'
2026-12-23T05:49:53.2826400Z ##[group]Runner Image Provisioner
2026-12-23T05:49:53.2827644Z Hosted Compute Agent
2026-12-23T05:49:53.2828571Z Version: 20261207.648
2026-12-23T05:49:53.2829458Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T05:49:53.2830527Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T05:49:53.2831461Z Worker ID: {ab5e5400-17aa-4c06-aad5-e484178f8ced}
2026-12-23T05:49:53.2832427Z Region: eastus2
2026-12-23T05:49:53.2833349Z Cloud: Azure
2026-12-23T05:49:53.2834027Z ##[endgroup]
2026-12-23T05:49:53.2836193Z ##[group]Operating System
2026-12-23T05:49:53.2837095Z Ubuntu
2026-12-23T05:49:53.2837828Z 26.04.1
2026-12-23T05:49:53.2838530Z LTS
2026-12-23T05:49:53.2839259Z ##[endgroup]
2026-12-23T05:49:53.2840420Z ##[group]Runner Image
2026-12-23T05:49:53.2841410Z Image: ubuntu-26.04
2026-12-23T05:49:53.2842196Z Version: 20261214.36.1
2026-12-23T05:49:53.2843915Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T05:49:53.2846123Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T05:49:53.2847632Z ##[endgroup]
2026-12-23T05:49:53.2849244Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T05:49:53.2852687Z Contents: read
2026-12-23T05:49:53.2853496Z Metadata: read
2026-12-23T05:49:53.2854308Z ##[endgroup]
2026-12-23T05:49:53.2857397Z Secret source: Actions
2026-12-23T05:49:53.2858743Z Cache mode: write
2026-12-23T05:49:53.2860139Z Prepare workflow directory
2026-12-23T05:49:53.3322594Z Prepare all required actions
2026-12-23T05:49:53.3427524Z Getting action download info
2026-12-23T05:49:53.6817702Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T05:49:53.7912311Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T05:49:53.9523545Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T05:49:54.1543454Z Complete job name: dashboard
2026-12-23T05:49:54.2514671Z ##[group]Run actions/checkout@v4
2026-12-23T05:49:54.2515701Z with:
2026-12-23T05:49:54.2516736Z   persist-credentials: false
2026-12-23T05:49:54.2517502Z   repository: babis96/QA-Workstation-
2026-12-23T05:49:54.2522352Z   token: ***
2026-12-23T05:49:54.2522962Z   ssh-strict: true
2026-12-23T05:49:54.2523587Z   ssh-user: git
2026-12-23T05:49:54.2524162Z   clean: true
2026-12-23T05:49:54.2524767Z   sparse-checkout-cone-mode: true
2026-12-23T05:49:54.2525440Z   fetch-depth: 1
2026-12-23T05:49:54.2526363Z   fetch-tags: false
2026-12-23T05:49:54.2527030Z   show-progress: true
2026-12-23T05:49:54.2527609Z   lfs: false
2026-12-23T05:49:54.2528157Z   submodules: false
2026-12-23T05:49:54.2528775Z   set-safe-directory: true
2026-12-23T05:49:54.2529450Z   allow-unsafe-pr-checkout: false
2026-12-23T05:49:54.2530488Z ##[endgroup]
2026-12-23T05:49:54.3709909Z Syncing repository: babis96/QA-Workstation-
2026-12-23T05:49:54.3713437Z ##[group]Getting Git version info
2026-12-23T05:49:54.3715378Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:49:54.3717949Z [command]/usr/bin/git version
2026-12-23T05:49:54.3718936Z git version 2.56.1
2026-12-23T05:49:54.3721797Z ##[endgroup]
2026-12-23T05:49:54.3729574Z Temporarily overriding HOME='/home/runner/work/_temp/ff88d7ee-5e20-452a-afdc-540e19a5cfd6' before making global git config changes
2026-12-23T05:49:54.3731913Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:49:54.3733918Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:49:54.3746689Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:49:54.3749846Z ##[group]Initializing the repository
2026-12-23T05:49:54.3755738Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:49:54.3898200Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T05:49:54.3900784Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T05:49:54.3902435Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T05:49:54.3903746Z hint: call:
2026-12-23T05:49:54.3904826Z hint:
2026-12-23T05:49:54.3906055Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T05:49:54.3907361Z hint:
2026-12-23T05:49:54.3908424Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T05:49:54.3910069Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T05:49:54.3911382Z hint:
2026-12-23T05:49:54.3912181Z hint: 	git branch -m <name>
2026-12-23T05:49:54.3913168Z hint:
2026-12-23T05:49:54.3914305Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T05:49:54.3916748Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T05:49:54.3920278Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T05:49:54.3990858Z ##[endgroup]
2026-12-23T05:49:54.3992704Z ##[group]Disabling automatic garbage collection
2026-12-23T05:49:54.3998313Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T05:49:54.4052069Z ##[endgroup]
2026-12-23T05:49:54.4053838Z ##[group]Setting up auth
2026-12-23T05:49:54.4060603Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:49:54.4100729Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:49:54.4803964Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:49:54.4835512Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:49:54.5072367Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:49:54.5104361Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:49:54.5344344Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T05:49:54.5387664Z ##[endgroup]
2026-12-23T05:49:54.5397414Z ##[group]Fetching the repository
2026-12-23T05:49:54.5399567Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +7e6a62869c8c40a85387cf3ba4d63456e1e6d0e1:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:49:55.0369443Z From https://github.com/babis96/QA-Workstation-
2026-12-23T05:49:55.0372673Z  * [new ref]         7e6a62869c8c40a85387cf3ba4d63456e1e6d0e1 -> origin/design/qa-competitive-advantage
2026-12-23T05:49:55.0382266Z ##[endgroup]
2026-12-23T05:49:55.0384650Z ##[group]Determining the checkout info
2026-12-23T05:49:55.0386866Z ##[endgroup]
2026-12-23T05:49:55.0388001Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T05:49:55.0441890Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T05:49:55.0474985Z ##[group]Checking out the ref
2026-12-23T05:49:55.0479993Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:49:55.0810478Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T05:49:55.0816151Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T05:49:55.0824044Z ##[endgroup]
2026-12-23T05:49:55.0869741Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T05:49:55.0893430Z 7e6a62869c8c40a85387cf3ba4d63456e1e6d0e1
2026-12-23T05:49:55.0903407Z ##[group]Removing auth
2026-12-23T05:49:55.0907638Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:49:55.0938614Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:49:55.1220928Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:49:55.1242928Z http.https://github.com/.extraheader
2026-12-23T05:49:55.1250417Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T05:49:55.1284096Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:49:55.1515596Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:49:55.1548141Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:49:55.1780083Z ##[endgroup]
2026-12-23T05:49:55.2145841Z ##[group]Run actions/setup-node@v4
2026-12-23T05:49:55.2147268Z with:
2026-12-23T05:49:55.2148182Z   node-version: 22
2026-12-23T05:49:55.2149173Z   always-auth: false
2026-12-23T05:49:55.2150239Z   check-latest: false
2026-12-23T05:49:55.2160059Z   token: ***
2026-12-23T05:49:55.2161086Z ##[endgroup]
2026-12-23T05:49:55.3657877Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T05:49:55.3661835Z (node:2402) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:49:55.3664999Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:49:55.3667619Z ##[group]Environment details
2026-12-23T05:49:55.8276903Z node: v22.24.0
2026-12-23T05:49:55.8278232Z npm: 10.9.9
2026-12-23T05:49:55.8279378Z yarn: 1.22.22
2026-12-23T05:49:55.8281870Z ##[endgroup]
2026-12-23T05:49:55.8558747Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T05:49:55.8561085Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T05:49:55.8605801Z shell: /usr/bin/bash -e {0}
2026-12-23T05:49:55.8607122Z ##[endgroup]
2026-12-23T05:49:55.9202926Z TAP version 13
2026-12-23T05:49:56.2499171Z # Subtest: missing approval never reports coverage
2026-12-23T05:49:56.2512717Z ok 1 - missing approval never reports coverage
2026-12-23T05:49:56.2514994Z   ---
2026-12-23T05:49:56.2516541Z   duration_ms: 45.273724
2026-12-23T05:49:56.2518200Z   type: 'test'
2026-12-23T05:49:56.2519549Z   ...
2026-12-23T05:49:56.2521428Z # Subtest: approved scope retains missing requirements
2026-12-23T05:49:56.2524068Z ok 2 - approved scope retains missing requirements
2026-12-23T05:49:56.2527176Z   ---
2026-12-23T05:49:56.2528857Z   duration_ms: 42.432182
2026-12-23T05:49:56.2530488Z   type: 'test'
2026-12-23T05:49:56.2531931Z   ...
2026-12-23T05:49:56.2533586Z # Subtest: wrong run fails closed
2026-12-23T05:49:56.2535433Z ok 3 - wrong run fails closed
2026-12-23T05:49:56.2537248Z   ---
2026-12-23T05:49:56.2538634Z   duration_ms: 103.320956
2026-12-23T05:49:56.2540175Z   type: 'test'
2026-12-23T05:49:56.2541453Z   ...
2026-12-23T05:49:56.2543650Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T05:49:56.2546761Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T05:49:56.2548745Z   ---
2026-12-23T05:49:56.2550019Z   duration_ms: 43.045186
2026-12-23T05:49:56.2551555Z   type: 'test'
2026-12-23T05:49:56.2552900Z   ...
2026-12-23T05:49:56.2554459Z # Subtest: out of scope fails closed
2026-12-23T05:49:56.2556694Z ok 5 - out of scope fails closed
2026-12-23T05:49:56.2558321Z   ---
2026-12-23T05:49:56.2559672Z   duration_ms: 39.077493
2026-12-23T05:49:56.2561223Z   type: 'test'
2026-12-23T05:49:56.2562645Z   ...
2026-12-23T05:49:56.2564231Z 1..5
2026-12-23T05:49:56.2565509Z # tests 5
2026-12-23T05:49:56.2567458Z # suites 0
2026-12-23T05:49:56.2568782Z # pass 5
2026-12-23T05:49:56.2570070Z # fail 0
2026-12-23T05:49:56.2571334Z # cancelled 0
2026-12-23T05:49:56.2572781Z # skipped 0
2026-12-23T05:49:56.2574235Z # todo 0
2026-12-23T05:49:56.2575618Z # duration_ms 349.351375
2026-12-23T05:49:56.2891099Z ##[group]Run npm ci --ignore-scripts
2026-12-23T05:49:56.2892466Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T05:49:56.2925188Z shell: /usr/bin/bash -e {0}
2026-12-23T05:49:56.2926528Z ##[endgroup]
2026-12-23T05:49:57.3929999Z 
2026-12-23T05:49:57.3938829Z added 5 packages, and audited 6 packages in 1s
2026-12-23T05:49:57.3939393Z 
2026-12-23T05:49:57.3939734Z found 0 vulnerabilities
2026-12-23T05:49:57.4190010Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T05:49:57.4190648Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T05:49:57.4215288Z shell: /usr/bin/bash -e {0}
2026-12-23T05:49:57.4215985Z ##[endgroup]
2026-12-23T05:49:58.1142111Z Installing dependencies...
2026-12-23T05:49:58.1235350Z Switching to root user to install dependencies...
2026-12-23T05:49:58.2217948Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:49:58.2876042Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T05:49:58.3187268Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T05:49:58.3204713Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T05:49:58.3237796Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T05:49:58.3451182Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T05:49:58.3487378Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T05:49:58.3668828Z Get:8 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T05:49:58.3767124Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T05:49:58.3870152Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T05:49:58.3877889Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T05:49:58.3898440Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T05:49:58.3927594Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T05:49:58.3993895Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T05:49:58.3997872Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T05:49:58.3999223Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T05:49:58.4009076Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T05:49:58.4055502Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T05:49:58.4483190Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T05:49:58.4528727Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T05:49:58.4568351Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T05:49:58.4599067Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T05:49:58.4601239Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T05:50:01.7599714Z Fetched 6229 kB in 1s (10.1 MB/s)
2026-12-23T05:50:02.6172797Z Reading package lists...
2026-12-23T05:50:02.6474918Z Reading package lists...
2026-12-23T05:50:02.8421200Z Building dependency tree...
2026-12-23T05:50:02.8428534Z Reading state information...
2026-12-23T05:50:02.8831949Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T05:50:02.8832955Z libasound2t64 set to manually installed.
2026-12-23T05:50:02.8833855Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:50:02.8834511Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T05:50:02.8835138Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:50:02.8836154Z libatk1.0-0t64 set to manually installed.
2026-12-23T05:50:02.8836851Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:50:02.8837904Z libatspi2.0-0t64 set to manually installed.
2026-12-23T05:50:02.8838380Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T05:50:02.8838837Z libcairo2 set to manually installed.
2026-12-23T05:50:02.8839372Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T05:50:02.8839893Z libcups2t64 set to manually installed.
2026-12-23T05:50:02.8840400Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T05:50:02.8840878Z libdbus-1-3 set to manually installed.
2026-12-23T05:50:02.8841942Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T05:50:02.8842504Z libdrm2 set to manually installed.
2026-12-23T05:50:02.8843009Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T05:50:02.8843511Z libgbm1 set to manually installed.
2026-12-23T05:50:02.8843992Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T05:50:02.8844513Z libglib2.0-0t64 set to manually installed.
2026-12-23T05:50:02.8845025Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T05:50:02.8845478Z libnspr4 set to manually installed.
2026-12-23T05:50:02.8846379Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T05:50:02.8846853Z libnss3 set to manually installed.
2026-12-23T05:50:02.8847367Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T05:50:02.8847847Z libx11-6 set to manually installed.
2026-12-23T05:50:02.8848310Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T05:50:02.8848809Z libxcb1 set to manually installed.
2026-12-23T05:50:02.8849294Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T05:50:02.8849813Z libxcomposite1 set to manually installed.
2026-12-23T05:50:02.8850290Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T05:50:02.8850783Z libxdamage1 set to manually installed.
2026-12-23T05:50:02.8851308Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T05:50:02.8851791Z libxext6 set to manually installed.
2026-12-23T05:50:02.8852280Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T05:50:02.8852758Z libxfixes3 set to manually installed.
2026-12-23T05:50:02.8853225Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T05:50:02.8853703Z libxkbcommon0 set to manually installed.
2026-12-23T05:50:02.8854214Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T05:50:02.8854697Z libxrandr2 set to manually installed.
2026-12-23T05:50:02.8855176Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T05:50:02.8855745Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T05:50:02.8856599Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T05:50:02.8857155Z libfontconfig1 set to manually installed.
2026-12-23T05:50:02.8857679Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T05:50:02.8858197Z libfreetype6 set to manually installed.
2026-12-23T05:50:02.8858702Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T05:50:02.8859232Z fonts-liberation set to manually installed.
2026-12-23T05:50:02.9442785Z Solving dependencies...
2026-12-23T05:50:03.0528339Z The following additional packages will be installed:
2026-12-23T05:50:03.0536200Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T05:50:03.0545160Z Recommended packages:
2026-12-23T05:50:03.0545709Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T05:50:03.0773419Z The following NEW packages will be installed:
2026-12-23T05:50:03.0774209Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T05:50:03.0786456Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T05:50:03.0787255Z   xfonts-utils
2026-12-23T05:50:03.0793524Z The following packages will be upgraded:
2026-12-23T05:50:03.0799805Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T05:50:03.1000447Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T05:50:03.1001364Z Need to get 22.2 MB of archives.
2026-12-23T05:50:03.1002145Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T05:50:03.1003030Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:50:03.1450004Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T05:50:03.3518662Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T05:50:03.6445380Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T05:50:03.6498845Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T05:50:03.7756668Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T05:50:04.2096066Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T05:50:04.2122707Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T05:50:04.2584500Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T05:50:04.2754040Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T05:50:04.3254944Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T05:50:04.3444371Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T05:50:04.3814644Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T05:50:04.8990712Z Fetched 22.2 MB in 1s (16.9 MB/s)
2026-12-23T05:50:04.9289270Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T05:50:04.9485787Z (Reading database ... 
2026-12-23T05:50:04.9486604Z (Reading database ... 5%
2026-12-23T05:50:04.9487046Z (Reading database ... 10%
2026-12-23T05:50:04.9487484Z (Reading database ... 15%
2026-12-23T05:50:04.9487832Z (Reading database ... 20%
2026-12-23T05:50:04.9488168Z (Reading database ... 25%
2026-12-23T05:50:04.9488522Z (Reading database ... 30%
2026-12-23T05:50:04.9488897Z (Reading database ... 35%
2026-12-23T05:50:04.9489288Z (Reading database ... 40%
2026-12-23T05:50:04.9489632Z (Reading database ... 45%
2026-12-23T05:50:04.9489968Z (Reading database ... 50%
2026-12-23T05:50:05.0215640Z (Reading database ... 55%
2026-12-23T05:50:05.0775674Z (Reading database ... 60%
2026-12-23T05:50:05.1061205Z (Reading database ... 65%
2026-12-23T05:50:05.1301057Z (Reading database ... 70%
2026-12-23T05:50:05.1579587Z (Reading database ... 75%
2026-12-23T05:50:05.2271550Z (Reading database ... 80%
2026-12-23T05:50:05.3588083Z (Reading database ... 85%
2026-12-23T05:50:05.4732499Z (Reading database ... 90%
2026-12-23T05:50:05.6436849Z (Reading database ... 95%
2026-12-23T05:50:05.6437707Z (Reading database ... 100%
2026-12-23T05:50:05.6438376Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T05:50:05.6484992Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T05:50:05.6656821Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:50:05.8093260Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T05:50:05.8231212Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T05:50:05.8244808Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:50:05.9371429Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T05:50:05.9525470Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T05:50:05.9540860Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:50:05.9760510Z Selecting previously unselected package fonts-unifont.
2026-12-23T05:50:05.9896920Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T05:50:05.9912738Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:50:06.2298656Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T05:50:06.2435137Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T05:50:06.2577287Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:50:06.4478045Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:50:06.4525649Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:50:06.4917661Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:50:06.4951106Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:50:06.5571261Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:50:06.5607222Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:50:06.5896116Z Selecting previously unselected package xfonts-encodings.
2026-12-23T05:50:06.6034946Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T05:50:06.6049119Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:50:06.6384310Z Selecting previously unselected package xfonts-utils.
2026-12-23T05:50:06.6519122Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T05:50:06.6533188Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:50:06.6910554Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T05:50:06.7046677Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T05:50:06.7062046Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:50:06.7422174Z Selecting previously unselected package xfonts-scalable.
2026-12-23T05:50:06.7559924Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T05:50:06.7572203Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:50:06.8109499Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:50:06.8141992Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:50:06.8300701Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:50:06.8526051Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:50:06.8553892Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:50:06.8581467Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:50:06.8651112Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T05:50:06.8671623Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:50:06.8698074Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:50:06.8727128Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:50:06.8751476Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:50:06.8829220Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:50:06.9275720Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:50:06.9648125Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:50:06.9932391Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:50:06.9959819Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:50:06.9976293Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:50:07.6697430Z 
2026-12-23T05:50:07.6698478Z Running kernel seems to be up-to-date.
2026-12-23T05:50:07.6698923Z 
2026-12-23T05:50:07.6699589Z Restarting services...
2026-12-23T05:50:07.6778330Z 
2026-12-23T05:50:07.6778935Z Service restarts being deferred:
2026-12-23T05:50:07.6781359Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:50:07.6781964Z 
2026-12-23T05:50:07.6782294Z No containers need to be restarted.
2026-12-23T05:50:07.6782657Z 
2026-12-23T05:50:07.6783062Z No user sessions are running outdated binaries.
2026-12-23T05:50:07.6783509Z 
2026-12-23T05:50:07.6784007Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:50:08.7313992Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T05:50:09.1265675Z |                                                                                |   0% of 207.9 MiB
2026-12-23T05:50:09.2706677Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T05:50:09.3545095Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T05:50:09.4130384Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T05:50:09.4713115Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T05:50:09.5236645Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T05:50:09.5733470Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T05:50:09.6243427Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T05:50:09.6852677Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T05:50:09.7439295Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T05:50:09.7949256Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T05:50:12.8821339Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T05:50:12.8824079Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T05:50:13.2501504Z |                                                                                |   0% of 2.2 MiB
2026-12-23T05:50:13.2639851Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T05:50:13.2691401Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T05:50:13.2708261Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T05:50:13.2730872Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T05:50:13.2766809Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T05:50:13.2786762Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T05:50:13.2808091Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T05:50:13.2815310Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T05:50:13.2828184Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T05:50:13.2835046Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T05:50:13.3435298Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T05:50:13.3438352Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T05:50:13.7251077Z |                                                                                |   0% of 131.6 MiB
2026-12-23T05:50:13.8581530Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T05:50:13.9002917Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T05:50:13.9459498Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T05:50:13.9817768Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T05:50:14.0194211Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T05:50:14.0541354Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T05:50:14.0898264Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T05:50:14.1244497Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T05:50:14.1582902Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T05:50:14.1905192Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T05:50:16.2970291Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T05:50:16.3238758Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T05:50:16.3239286Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T05:50:16.3264312Z shell: /usr/bin/bash -e {0}
2026-12-23T05:50:16.3264795Z ##[endgroup]
2026-12-23T05:50:16.3519955Z Reading package lists...
2026-12-23T05:50:16.5588550Z Building dependency tree...
2026-12-23T05:50:16.5596194Z Reading state information...
2026-12-23T05:50:16.6647742Z Solving dependencies...
2026-12-23T05:50:16.7730539Z The following additional packages will be installed:
2026-12-23T05:50:16.7739367Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T05:50:16.7748452Z Suggested packages:
2026-12-23T05:50:16.7749333Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T05:50:16.7750180Z   fonts-arphic-uming fonts-nanum
2026-12-23T05:50:16.7931498Z The following NEW packages will be installed:
2026-12-23T05:50:16.7940052Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T05:50:16.8159698Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T05:50:16.8160644Z Need to get 3607 kB of archives.
2026-12-23T05:50:16.8161468Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T05:50:16.8162502Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:50:16.8506924Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T05:50:16.8703271Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T05:50:16.8725961Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T05:50:16.8952460Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T05:50:17.1846957Z Fetched 3607 kB in 0s (37.4 MB/s)
2026-12-23T05:50:17.2070807Z Selecting previously unselected package poppler-data.
2026-12-23T05:50:17.2101374Z (Reading database ... 
2026-12-23T05:50:17.2102904Z (Reading database ... 5%
2026-12-23T05:50:17.2104250Z (Reading database ... 10%
2026-12-23T05:50:17.2105437Z (Reading database ... 15%
2026-12-23T05:50:17.2106677Z (Reading database ... 20%
2026-12-23T05:50:17.2117296Z (Reading database ... 25%
2026-12-23T05:50:17.2118394Z (Reading database ... 30%
2026-12-23T05:50:17.2120366Z (Reading database ... 35%
2026-12-23T05:50:17.2121232Z (Reading database ... 40%
2026-12-23T05:50:17.2122270Z (Reading database ... 45%
2026-12-23T05:50:17.2123196Z (Reading database ... 50%
2026-12-23T05:50:17.2136798Z (Reading database ... 55%
2026-12-23T05:50:17.2273443Z (Reading database ... 60%
2026-12-23T05:50:17.2296688Z (Reading database ... 65%
2026-12-23T05:50:17.2317336Z (Reading database ... 70%
2026-12-23T05:50:17.2340449Z (Reading database ... 75%
2026-12-23T05:50:17.2414452Z (Reading database ... 80%
2026-12-23T05:50:17.2600227Z (Reading database ... 85%
2026-12-23T05:50:17.2862899Z (Reading database ... 90%
2026-12-23T05:50:17.2994126Z (Reading database ... 95%
2026-12-23T05:50:17.2994732Z (Reading database ... 100%
2026-12-23T05:50:17.2995776Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T05:50:17.3043853Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T05:50:17.3060103Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T05:50:17.4250215Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T05:50:17.4421914Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T05:50:17.4539361Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:50:17.4831459Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T05:50:17.5001260Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:50:17.5012659Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:50:17.5630810Z Selecting previously unselected package poppler-utils.
2026-12-23T05:50:17.5803004Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:50:17.5818277Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:50:17.6484132Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:50:17.6518810Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T05:50:17.6614694Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:50:17.6643768Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:50:17.6676847Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:50:17.6803495Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:50:17.6822812Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:50:17.6842828Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:50:18.2215543Z 
2026-12-23T05:50:18.2216521Z Running kernel seems to be up-to-date.
2026-12-23T05:50:18.2217027Z 
2026-12-23T05:50:18.2217211Z Restarting services...
2026-12-23T05:50:18.2316711Z 
2026-12-23T05:50:18.2318254Z Service restarts being deferred:
2026-12-23T05:50:18.2318816Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:50:18.2319256Z 
2026-12-23T05:50:18.2319626Z No containers need to be restarted.
2026-12-23T05:50:18.2319863Z 
2026-12-23T05:50:18.2320285Z No user sessions are running outdated binaries.
2026-12-23T05:50:18.2320635Z 
2026-12-23T05:50:18.2321217Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:50:19.5310456Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T05:50:19.5311195Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T05:50:19.5334687Z shell: /usr/bin/bash -e {0}
2026-12-23T05:50:19.5335069Z env:
2026-12-23T05:50:19.5335458Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T05:50:19.5335977Z ##[endgroup]
2026-12-23T05:50:19.6182929Z TAP version 13
2026-12-23T05:50:20.6794428Z # Subtest: Chromium renders approved coverage
2026-12-23T05:50:20.6800192Z ok 1 - Chromium renders approved coverage
2026-12-23T05:50:20.6800986Z   ---
2026-12-23T05:50:20.6801542Z   duration_ms: 601.547862
2026-12-23T05:50:20.6802081Z   type: 'test'
2026-12-23T05:50:20.6802674Z   ...
2026-12-23T05:50:20.9999140Z # Subtest: Chromium renders unavailable coverage
2026-12-23T05:50:21.0000880Z ok 2 - Chromium renders unavailable coverage
2026-12-23T05:50:21.0001762Z   ---
2026-12-23T05:50:21.0002454Z   duration_ms: 249.265077
2026-12-23T05:50:21.0002937Z   type: 'test'
2026-12-23T05:50:21.0003388Z   ...
2026-12-23T05:50:21.0003751Z # Subtest: financial report rejects foreign site
2026-12-23T05:50:21.0007302Z ok 3 - financial report rejects foreign site
2026-12-23T05:50:21.0008378Z   ---
2026-12-23T05:50:21.0008765Z   duration_ms: 37.513189
2026-12-23T05:50:21.0009116Z   type: 'test'
2026-12-23T05:50:21.0009385Z   ...
2026-12-23T05:50:22.8962207Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T05:50:22.8963379Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T05:50:22.8963955Z   ---
2026-12-23T05:50:22.8964396Z   duration_ms: 896.410824
2026-12-23T05:50:22.8964805Z   type: 'test'
2026-12-23T05:50:22.8965195Z   ...
2026-12-23T05:50:22.8966585Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:50:22.8967914Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:50:22.8969361Z   ---
2026-12-23T05:50:22.8970328Z   duration_ms: 1029.21253
2026-12-23T05:50:22.8970989Z   type: 'test'
2026-12-23T05:50:22.8972254Z   ...
2026-12-23T05:50:24.0985516Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:50:24.0986813Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:50:24.0987555Z   ---
2026-12-23T05:50:24.0988086Z   duration_ms: 1165.714492
2026-12-23T05:50:24.0988648Z   type: 'test'
2026-12-23T05:50:24.0989064Z   ...
2026-12-23T05:50:24.0989648Z # Subtest: evidence report rejects foreign scope
2026-12-23T05:50:24.0990428Z ok 7 - evidence report rejects foreign scope
2026-12-23T05:50:24.0990907Z   ---
2026-12-23T05:50:24.0991234Z   duration_ms: 39.17376
2026-12-23T05:50:24.0991567Z   type: 'test'
2026-12-23T05:50:24.0991880Z   ...
2026-12-23T05:50:26.7248220Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T05:50:26.7249293Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T05:50:26.7249909Z   ---
2026-12-23T05:50:26.7250365Z   duration_ms: 854.427307
2026-12-23T05:50:26.7250861Z   type: 'test'
2026-12-23T05:50:26.7251325Z   ...
2026-12-23T05:50:26.7252053Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T05:50:26.7252917Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T05:50:26.7253378Z   ---
2026-12-23T05:50:26.7253692Z   duration_ms: 940.787185
2026-12-23T05:50:26.7254055Z   type: 'test'
2026-12-23T05:50:26.7254355Z   ...
2026-12-23T05:50:26.7254815Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T05:50:26.7255441Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T05:50:26.7256241Z   ---
2026-12-23T05:50:26.7256560Z   duration_ms: 822.761502
2026-12-23T05:50:26.7256983Z   type: 'test'
2026-12-23T05:50:26.7257268Z   ...
2026-12-23T05:50:29.0947032Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T05:50:29.0948698Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T05:50:29.0949825Z   ---
2026-12-23T05:50:29.0951497Z   duration_ms: 2419.585039
2026-12-23T05:50:29.0952338Z   type: 'test'
2026-12-23T05:50:29.0952785Z   ...
2026-12-23T05:50:29.1120012Z 1..11
2026-12-23T05:50:29.1120521Z # tests 11
2026-12-23T05:50:29.1120958Z # suites 0
2026-12-23T05:50:29.1121390Z # pass 11
2026-12-23T05:50:29.1121716Z # fail 0
2026-12-23T05:50:29.1122080Z # cancelled 0
2026-12-23T05:50:29.1122401Z # skipped 0
2026-12-23T05:50:29.1122701Z # todo 0
2026-12-23T05:50:29.1123052Z # duration_ms 9504.790398
2026-12-23T05:50:29.1242940Z ##[group]Run actions/upload-artifact@v4
2026-12-23T05:50:29.1243375Z with:
2026-12-23T05:50:29.1243769Z   name: synthetic-financial-visual-proof
2026-12-23T05:50:29.1244159Z   path: /tmp/competitive-financial*
2026-12-23T05:50:29.1244562Z   retention-days: 1
2026-12-23T05:50:29.1244894Z   if-no-files-found: error
2026-12-23T05:50:29.1245271Z   compression-level: 6
2026-12-23T05:50:29.1245608Z   overwrite: false
2026-12-23T05:50:29.1246146Z   include-hidden-files: false
2026-12-23T05:50:29.1246564Z ##[endgroup]
2026-12-23T05:50:29.3021473Z (node:4322) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:50:29.3022939Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:50:29.3117799Z With the provided path, there will be 5 files uploaded
2026-12-23T05:50:29.3122963Z Artifact name is valid!
2026-12-23T05:50:29.3123535Z Root directory input is valid!
2026-12-23T05:50:29.5320813Z Beginning upload of artifact content to blob storage
2026-12-23T05:50:29.5721074Z (node:4322) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T05:50:29.6782272Z Uploaded bytes 413229
2026-12-23T05:50:29.6993931Z Finished uploading artifact content to blob storage!
2026-12-23T05:50:29.6995015Z SHA256 digest of uploaded artifact zip is 19076564976b7c9efbba3c157938ba4e87b59f92b199f7a46ece94809c4eb9bb
2026-12-23T05:50:29.6996382Z Finalizing artifact upload
2026-12-23T05:50:30.0216455Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17631514407
2026-12-23T05:50:30.0222421Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 413229 bytes. Artifact ID is 17631514407
2026-12-23T05:50:30.0224012Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51259805877/artifacts/17631514407
2026-12-23T05:50:30.0356662Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T05:50:30.0357414Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T05:50:30.0381795Z shell: /usr/bin/bash -e {0}
2026-12-23T05:50:30.0382183Z ##[endgroup]
2026-12-23T05:50:30.0877592Z TAP version 13
2026-12-23T05:50:30.5128883Z # (node:4341) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:50:30.5130023Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:50:32.6105460Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:50:32.6113928Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:50:32.6114994Z   ---
2026-12-23T05:50:32.6115446Z   duration_ms: 2095.369886
2026-12-23T05:50:32.6116058Z   type: 'test'
2026-12-23T05:50:32.6116541Z   ...
2026-12-23T05:50:34.7866427Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T05:50:34.7868283Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T05:50:34.7868946Z   ---
2026-12-23T05:50:34.7869657Z   duration_ms: 2171.450467
2026-12-23T05:50:34.7872342Z   type: 'test'
2026-12-23T05:50:34.7872727Z   ...
2026-12-23T05:50:34.9420698Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T05:50:34.9422078Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T05:50:34.9423103Z   ---
2026-12-23T05:50:34.9423760Z   duration_ms: 164.315276
2026-12-23T05:50:34.9424452Z   type: 'test'
2026-12-23T05:50:34.9425168Z   ...
2026-12-23T05:50:35.0944022Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T05:50:35.0950935Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T05:50:35.0951697Z   ---
2026-12-23T05:50:35.0952415Z   duration_ms: 152.260365
2026-12-23T05:50:35.0953138Z   type: 'test'
2026-12-23T05:50:35.0953730Z   ...
2026-12-23T05:50:35.2334268Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T05:50:35.2334951Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T05:50:35.2336780Z   ---
2026-12-23T05:50:35.2337283Z   duration_ms: 138.988892
2026-12-23T05:50:35.2337968Z   type: 'test'
2026-12-23T05:50:35.2338416Z   ...
2026-12-23T05:50:35.3539362Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T05:50:35.3541373Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T05:50:35.3541940Z   ---
2026-12-23T05:50:35.3542306Z   duration_ms: 120.186739
2026-12-23T05:50:35.3542709Z   type: 'test'
2026-12-23T05:50:35.3543018Z   ...
2026-12-23T05:50:35.4882038Z # Subtest: Chromium adapter generic unknown
2026-12-23T05:50:35.4897823Z ok 7 - Chromium adapter generic unknown
2026-12-23T05:50:35.4898312Z   ---
2026-12-23T05:50:35.4898789Z   duration_ms: 134.099503
2026-12-23T05:50:35.4899180Z   type: 'test'
2026-12-23T05:50:35.4899493Z   ...
2026-12-23T05:50:35.6147174Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T05:50:35.6148424Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T05:50:35.6149108Z   ---
2026-12-23T05:50:35.6149765Z   duration_ms: 126.17602
2026-12-23T05:50:35.6150297Z   type: 'test'
2026-12-23T05:50:35.6150747Z   ...
2026-12-23T05:50:35.7992687Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T05:50:35.7993410Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T05:50:35.7994066Z   ---
2026-12-23T05:50:35.7994391Z   duration_ms: 184.507353
2026-12-23T05:50:35.7995054Z   type: 'test'
2026-12-23T05:50:35.7995452Z   ...
2026-12-23T05:50:35.9670776Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T05:50:35.9671761Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T05:50:35.9672508Z   ---
2026-12-23T05:50:35.9672970Z   duration_ms: 167.934429
2026-12-23T05:50:35.9673462Z   type: 'test'
2026-12-23T05:50:35.9673932Z   ...
2026-12-23T05:50:36.1370178Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T05:50:36.1371454Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T05:50:36.1371959Z   ---
2026-12-23T05:50:36.1372325Z   duration_ms: 169.824004
2026-12-23T05:50:36.1372742Z   type: 'test'
2026-12-23T05:50:36.1373109Z   ...
2026-12-23T05:50:36.2998093Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T05:50:36.2999337Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T05:50:36.3012387Z   ---
2026-12-23T05:50:36.3013383Z   duration_ms: 162.671425
2026-12-23T05:50:36.3014592Z   type: 'test'
2026-12-23T05:50:36.3015140Z   ...
2026-12-23T05:50:36.4837812Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T05:50:36.4839112Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T05:50:36.4840003Z   ---
2026-12-23T05:50:36.4840477Z   duration_ms: 178.276646
2026-12-23T05:50:36.4841125Z   type: 'test'
2026-12-23T05:50:36.4841621Z   ...
2026-12-23T05:50:36.4842456Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T05:50:36.4843380Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T05:50:36.4844100Z   ---
2026-12-23T05:50:36.4844704Z   duration_ms: 0.728815
2026-12-23T05:50:36.4845828Z   type: 'test'
2026-12-23T05:50:36.4846622Z   ...
2026-12-23T05:50:36.4847517Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T05:50:36.4848513Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T05:50:36.4849364Z   ---
2026-12-23T05:50:36.4849844Z   duration_ms: 0.161827
2026-12-23T05:50:36.4850424Z   type: 'test'
2026-12-23T05:50:36.4850858Z   ...
2026-12-23T05:50:36.4851432Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T05:50:36.4852055Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T05:50:36.4852466Z   ---
2026-12-23T05:50:36.4852817Z   duration_ms: 0.138121
2026-12-23T05:50:36.4853229Z   type: 'test'
2026-12-23T05:50:36.4853726Z   ...
2026-12-23T05:50:36.4854475Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T05:50:36.4855274Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T05:50:36.4855775Z   ---
2026-12-23T05:50:36.4856412Z   duration_ms: 0.674275
2026-12-23T05:50:36.4856861Z   type: 'test'
2026-12-23T05:50:36.4857234Z   ...
2026-12-23T05:50:36.4857880Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T05:50:36.4858528Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T05:50:36.4859172Z   ---
2026-12-23T05:50:36.4859581Z   duration_ms: 0.202573
2026-12-23T05:50:36.4859910Z   type: 'test'
2026-12-23T05:50:36.4860222Z   ...
2026-12-23T05:50:36.4860723Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T05:50:36.4861277Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T05:50:36.4861716Z   ---
2026-12-23T05:50:36.4862023Z   duration_ms: 0.176905
2026-12-23T05:50:36.4862403Z   type: 'test'
2026-12-23T05:50:36.4862694Z   ...
2026-12-23T05:50:39.4181811Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:50:39.4183016Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:50:39.4183790Z   ---
2026-12-23T05:50:39.4184117Z   duration_ms: 2934.326329
2026-12-23T05:50:39.4184489Z   type: 'test'
2026-12-23T05:50:39.4185175Z   ...
2026-12-23T05:50:42.1705454Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:50:42.1718112Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:50:42.1719116Z   ---
2026-12-23T05:50:42.1719494Z   duration_ms: 2751.919619
2026-12-23T05:50:42.1719928Z   type: 'test'
2026-12-23T05:50:42.1720251Z   ...
2026-12-23T05:50:42.1720713Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T05:50:42.1721711Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T05:50:42.1722189Z   ---
2026-12-23T05:50:42.1722510Z   duration_ms: 0.634406
2026-12-23T05:50:42.1722846Z   type: 'test'
2026-12-23T05:50:42.1723220Z   ...
2026-12-23T05:50:44.8092899Z # Subtest: functional guarded platform fixture generic
2026-12-23T05:50:44.8094489Z ok 23 - functional guarded platform fixture generic
2026-12-23T05:50:44.8094951Z   ---
2026-12-23T05:50:44.8095358Z   duration_ms: 2638.833919
2026-12-23T05:50:44.8095773Z   type: 'test'
2026-12-23T05:50:44.8096614Z   ...
2026-12-23T05:50:48.2414103Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T05:50:48.2415133Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T05:50:48.2415754Z   ---
2026-12-23T05:50:48.2416346Z   duration_ms: 3432.126936
2026-12-23T05:50:48.2416854Z   type: 'test'
2026-12-23T05:50:48.2417342Z   ...
2026-12-23T05:50:50.9054145Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T05:50:50.9055117Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T05:50:50.9055755Z   ---
2026-12-23T05:50:50.9056714Z   duration_ms: 2663.834179
2026-12-23T05:50:50.9057212Z   type: 'test'
2026-12-23T05:50:50.9057592Z   ...
2026-12-23T05:50:53.5509676Z # Subtest: functional guarded platform fixture Magento
2026-12-23T05:50:53.5510569Z ok 26 - functional guarded platform fixture Magento
2026-12-23T05:50:53.5511324Z   ---
2026-12-23T05:50:53.5511803Z   duration_ms: 2645.269637
2026-12-23T05:50:53.5512385Z   type: 'test'
2026-12-23T05:50:53.5512798Z   ...
2026-12-23T05:50:56.2406236Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T05:50:56.2407281Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T05:50:56.2408088Z   ---
2026-12-23T05:50:56.2408643Z   duration_ms: 2681.376384
2026-12-23T05:50:56.2409163Z   type: 'test'
2026-12-23T05:50:56.2409622Z   ...
2026-12-23T05:50:56.2410266Z # Subtest: financial threshold boundaries after discount
2026-12-23T05:50:56.2411120Z ok 28 - financial threshold boundaries after discount
2026-12-23T05:50:56.2411685Z   ---
2026-12-23T05:50:56.2412212Z   duration_ms: 0.657338
2026-12-23T05:50:56.2412689Z   type: 'test'
2026-12-23T05:50:56.2413074Z   ...
2026-12-23T05:50:56.2413850Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:50:56.2414622Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:50:56.2415841Z   ---
2026-12-23T05:50:56.2416503Z   duration_ms: 0.275866
2026-12-23T05:50:56.2416988Z   type: 'test'
2026-12-23T05:50:56.2417410Z   ...
2026-12-23T05:50:56.2418166Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T05:50:56.2419078Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T05:50:56.2419770Z   ---
2026-12-23T05:50:56.2420283Z   duration_ms: 0.209026
2026-12-23T05:50:56.2420741Z   type: 'test'
2026-12-23T05:50:56.2421173Z   ...
2026-12-23T05:50:56.2421911Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T05:50:56.2422837Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T05:50:56.2423458Z   ---
2026-12-23T05:50:56.2423844Z   duration_ms: 0.126757
2026-12-23T05:50:56.2424341Z   type: 'test'
2026-12-23T05:50:56.2424751Z   ...
2026-12-23T05:50:56.4846514Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:50:56.4850565Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:50:56.4851747Z   ---
2026-12-23T05:50:56.4852225Z   duration_ms: 248.156944
2026-12-23T05:50:56.4852747Z   type: 'test'
2026-12-23T05:50:56.4853217Z   ...
2026-12-23T05:50:57.7973626Z # Subtest: guarded selector recovery approved
2026-12-23T05:50:57.7974885Z ok 33 - guarded selector recovery approved
2026-12-23T05:50:57.7975716Z   ---
2026-12-23T05:50:57.7976529Z   duration_ms: 1315.406609
2026-12-23T05:50:57.7977180Z   type: 'test'
2026-12-23T05:50:57.7977878Z   ...
2026-12-23T05:50:59.0792767Z # Subtest: guarded selector recovery missing
2026-12-23T05:50:59.0794543Z ok 34 - guarded selector recovery missing
2026-12-23T05:50:59.0795234Z   ---
2026-12-23T05:50:59.0795699Z   duration_ms: 1281.855037
2026-12-23T05:50:59.0796365Z   type: 'test'
2026-12-23T05:50:59.0796970Z   ...
2026-12-23T05:51:00.3813415Z # Subtest: guarded selector recovery wrong-path
2026-12-23T05:51:00.3814411Z ok 35 - guarded selector recovery wrong-path
2026-12-23T05:51:00.3815003Z   ---
2026-12-23T05:51:00.3815508Z   duration_ms: 1302.205531
2026-12-23T05:51:00.3816213Z   type: 'test'
2026-12-23T05:51:00.3816621Z   ...
2026-12-23T05:51:01.6769084Z # Subtest: guarded selector recovery ambiguous
2026-12-23T05:51:01.6770037Z ok 36 - guarded selector recovery ambiguous
2026-12-23T05:51:01.6770600Z   ---
2026-12-23T05:51:01.6781242Z   duration_ms: 1295.406322
2026-12-23T05:51:01.6781819Z   type: 'test'
2026-12-23T05:51:01.6782269Z   ...
2026-12-23T05:51:02.9666383Z # Subtest: guarded selector recovery wrong-target
2026-12-23T05:51:02.9667517Z ok 37 - guarded selector recovery wrong-target
2026-12-23T05:51:02.9668248Z   ---
2026-12-23T05:51:02.9668774Z   duration_ms: 1289.380517
2026-12-23T05:51:02.9669435Z   type: 'test'
2026-12-23T05:51:02.9669999Z   ...
2026-12-23T05:51:04.7247720Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T05:51:04.7249127Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T05:51:04.7250162Z   ---
2026-12-23T05:51:04.7250785Z   duration_ms: 1651.285798
2026-12-23T05:51:04.7251524Z   type: 'test'
2026-12-23T05:51:04.7252100Z   ...
2026-12-23T05:51:05.2640565Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:51:05.2642141Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:51:05.2642931Z   ---
2026-12-23T05:51:05.2643496Z   duration_ms: 649.348234
2026-12-23T05:51:05.2644031Z   type: 'test'
2026-12-23T05:51:05.2644491Z   ...
2026-12-23T05:51:05.2823289Z 1..39
2026-12-23T05:51:05.2823928Z # tests 39
2026-12-23T05:51:05.2824303Z # suites 0
2026-12-23T05:51:05.2824754Z # pass 39
2026-12-23T05:51:05.2825183Z # fail 0
2026-12-23T05:51:05.2825493Z # cancelled 0
2026-12-23T05:51:05.2825821Z # skipped 0
2026-12-23T05:51:05.2826338Z # todo 0
2026-12-23T05:51:05.2826644Z # duration_ms 35206.638482
2026-12-23T05:51:05.2904575Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T05:51:05.2905145Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T05:51:05.2929167Z shell: /usr/bin/bash -e {0}
2026-12-23T05:51:05.2929612Z ##[endgroup]
2026-12-23T05:51:05.3369422Z TAP version 13
2026-12-23T05:51:05.8020730Z # (node:7039) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:51:05.8021960Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:51:05.8164567Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T05:51:05.8169617Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T05:51:05.8170516Z   ---
2026-12-23T05:51:05.8171908Z   duration_ms: 15.21504
2026-12-23T05:51:05.8172415Z   type: 'test'
2026-12-23T05:51:05.8172946Z   ...
2026-12-23T05:51:05.8175077Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:51:05.8176712Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:51:05.8177521Z   ---
2026-12-23T05:51:05.8178566Z   duration_ms: 1.237519
2026-12-23T05:51:05.8179237Z   type: 'test'
2026-12-23T05:51:05.8179711Z   ...
2026-12-23T05:51:05.8180612Z # Subtest: timeout before commit permits safe retry
2026-12-23T05:51:05.8181486Z ok 3 - timeout before commit permits safe retry
2026-12-23T05:51:05.8182356Z   ---
2026-12-23T05:51:05.8183109Z   duration_ms: 1.212545
2026-12-23T05:51:05.8183748Z   type: 'test'
2026-12-23T05:51:05.8184436Z   ...
2026-12-23T05:51:05.8185299Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T05:51:05.8186663Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T05:51:05.8187524Z   ---
2026-12-23T05:51:05.8188067Z   duration_ms: 0.176364
2026-12-23T05:51:05.8188670Z   type: 'test'
2026-12-23T05:51:05.8189306Z   ...
2026-12-23T05:51:05.8190585Z # Subtest: decline and cancellation never create orders
2026-12-23T05:51:05.8191876Z ok 5 - decline and cancellation never create orders
2026-12-23T05:51:05.8192634Z   ---
2026-12-23T05:51:05.8193066Z   duration_ms: 0.237529
2026-12-23T05:51:05.8193527Z   type: 'test'
2026-12-23T05:51:05.8194071Z   ...
2026-12-23T05:51:05.8194719Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:51:05.8195653Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:51:05.8196592Z   ---
2026-12-23T05:51:05.8196989Z   duration_ms: 10.702
2026-12-23T05:51:05.8197544Z   type: 'test'
2026-12-23T05:51:05.8197966Z   ...
2026-12-23T05:51:06.3435838Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:51:06.3437217Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:51:06.3438077Z   ---
2026-12-23T05:51:06.3438646Z   duration_ms: 934.325445
2026-12-23T05:51:06.3439149Z   type: 'test'
2026-12-23T05:51:06.3439697Z   ...
2026-12-23T05:51:06.3612086Z 1..7
2026-12-23T05:51:06.3612822Z # tests 7
2026-12-23T05:51:06.3613248Z # suites 0
2026-12-23T05:51:06.3613794Z # pass 7
2026-12-23T05:51:06.3614216Z # fail 0
2026-12-23T05:51:06.3614663Z # cancelled 0
2026-12-23T05:51:06.3615144Z # skipped 0
2026-12-23T05:51:06.3615616Z # todo 0
2026-12-23T05:51:06.3616618Z # duration_ms 1035.098408
2026-12-23T05:51:06.3697859Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T05:51:06.3698353Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T05:51:06.3722121Z shell: /usr/bin/bash -e {0}
2026-12-23T05:51:06.3722515Z ##[endgroup]
2026-12-23T05:51:06.4440275Z (node:7121) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:51:06.4441674Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:51:07.2251587Z 
2026-12-23T05:51:07.2252526Z Running 16 tests using 2 workers
2026-12-23T05:51:07.2253261Z 
2026-12-23T05:51:07.7528539Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (51ms)
2026-12-23T05:51:07.7725415Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (58ms)
2026-12-23T05:51:07.8009222Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (36ms)
2026-12-23T05:51:07.8211463Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (40ms)
2026-12-23T05:51:07.8314190Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (24ms)
2026-12-23T05:51:07.8532943Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (11ms)
2026-12-23T05:51:07.8598740Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (24ms)
2026-12-23T05:51:07.8768916Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (18ms)
2026-12-23T05:51:07.8808035Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (15ms)
2026-12-23T05:51:08.4422554Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (460ms)
2026-12-23T05:51:08.4533135Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (471ms)
2026-12-23T05:51:08.8117336Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (362ms)
2026-12-23T05:51:08.9628413Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (501ms)
2026-12-23T05:51:09.2728011Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (451ms)
2026-12-23T05:51:09.4426744Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (469ms)
2026-12-23T05:51:09.5864333Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (310ms)
2026-12-23T05:51:09.6387988Z 
2026-12-23T05:51:09.6393316Z   16 passed (2.6s)
2026-12-23T05:51:10.1937081Z 
2026-12-23T05:51:10.1938410Z Running 16 tests using 2 workers
2026-12-23T05:51:10.1939063Z 
2026-12-23T05:51:10.7277388Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (49ms)
2026-12-23T05:51:10.7598818Z   ✘   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (76ms)
2026-12-23T05:51:10.7699426Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (24ms)
2026-12-23T05:51:10.8468491Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (38ms)
2026-12-23T05:51:11.3482665Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (76ms)
2026-12-23T05:51:11.4309056Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (58ms)
2026-12-23T05:51:11.8838737Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (55ms)
2026-12-23T05:51:11.9565995Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (43ms)
2026-12-23T05:51:12.0112139Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (69ms)
2026-12-23T05:51:13.0695477Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (544ms)
2026-12-23T05:51:13.1375253Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (541ms)
2026-12-23T05:51:13.4918179Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (410ms)
2026-12-23T05:51:13.7878654Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (566ms)
2026-12-23T05:51:13.9270117Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (430ms)
2026-12-23T05:51:14.4344953Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (394ms)
2026-12-23T05:51:14.8531605Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (469ms)
2026-12-23T05:51:14.9108677Z 
2026-12-23T05:51:14.9114048Z 
2026-12-23T05:51:14.9123166Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T05:51:14.9123870Z 
2026-12-23T05:51:14.9124296Z     Error: API-TYPE price
2026-12-23T05:51:14.9124638Z 
2026-12-23T05:51:14.9125344Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:51:14.9125729Z 
2026-12-23T05:51:14.9126133Z     Expected: "number"
2026-12-23T05:51:14.9126630Z     Received: "string"
2026-12-23T05:51:14.9126910Z 
2026-12-23T05:51:14.9127247Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:51:14.9127879Z       38 |             const value=field(body,check.path);
2026-12-23T05:51:14.9129037Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:51:14.9130459Z          |                                                                                                                                            ^
2026-12-23T05:51:14.9131637Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:51:14.9132877Z       41 |           }
2026-12-23T05:51:14.9133353Z       42 |         }
2026-12-23T05:51:14.9134321Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-ONNn3n/tests/api.spec.ts:39:140
2026-12-23T05:51:14.9135024Z 
2026-12-23T05:51:14.9135278Z     Error: API-VALUE price
2026-12-23T05:51:14.9135563Z 
2026-12-23T05:51:14.9136022Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:51:14.9136464Z 
2026-12-23T05:51:14.9136640Z     Expected: 1200
2026-12-23T05:51:14.9137161Z     Received: "1200"
2026-12-23T05:51:14.9137395Z 
2026-12-23T05:51:14.9137724Z       38 |             const value=field(body,check.path);
2026-12-23T05:51:14.9138966Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:51:14.9140224Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:51:14.9140895Z          |                                                                                             ^
2026-12-23T05:51:14.9141395Z       41 |           }
2026-12-23T05:51:14.9141744Z       42 |         }
2026-12-23T05:51:14.9142629Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:51:14.9143778Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-ONNn3n/tests/api.spec.ts:40:93
2026-12-23T05:51:14.9144417Z 
2026-12-23T05:51:14.9145786Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T05:51:14.9146544Z 
2026-12-23T05:51:14.9146996Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:51:14.9148082Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:51:14.9148763Z     Usage:
2026-12-23T05:51:14.9148956Z 
2026-12-23T05:51:14.9149630Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:51:14.9150089Z 
2026-12-23T05:51:14.9150510Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:51:14.9150880Z 
2026-12-23T05:51:14.9151289Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:51:14.9151668Z 
2026-12-23T05:51:14.9151892Z     Error: API-CONTENT-TYPE
2026-12-23T05:51:14.9152084Z 
2026-12-23T05:51:14.9152295Z     expect(received).toMatch(expected)
2026-12-23T05:51:14.9152552Z 
2026-12-23T05:51:14.9152767Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T05:51:14.9153344Z     Received string:  "application/json-seq"
2026-12-23T05:51:14.9153573Z 
2026-12-23T05:51:14.9153813Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:51:14.9154570Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:51:14.9155319Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:51:14.9156089Z          |                                                 ^
2026-12-23T05:51:14.9156743Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:51:14.9157425Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:51:14.9158035Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:51:14.9158701Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-ONNn3n/tests/api.spec.ts:34:49
2026-12-23T05:51:14.9159128Z 
2026-12-23T05:51:14.9159627Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:51:14.9160078Z 
2026-12-23T05:51:14.9160528Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:51:14.9161256Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:51:14.9161755Z     Usage:
2026-12-23T05:51:14.9161940Z 
2026-12-23T05:51:14.9162455Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:51:14.9162983Z 
2026-12-23T05:51:14.9163447Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:51:14.9163871Z 
2026-12-23T05:51:14.9164456Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T05:51:14.9164930Z 
2026-12-23T05:51:14.9165244Z     Error: API-HEADER X-Stock-Version
2026-12-23T05:51:14.9165562Z 
2026-12-23T05:51:14.9165816Z     expect(received).toContain(expected) // indexOf
2026-12-23T05:51:14.9166374Z 
2026-12-23T05:51:14.9166656Z     Expected substring: "v2"
2026-12-23T05:51:14.9167153Z     Received string:    "v1"
2026-12-23T05:51:14.9167449Z 
2026-12-23T05:51:14.9167883Z       27 |         const headers = r.headers();
2026-12-23T05:51:14.9168594Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:51:14.9169595Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T05:51:14.9170580Z          |                                                                    ^
2026-12-23T05:51:14.9171169Z       30 |         }
2026-12-23T05:51:14.9171887Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T05:51:14.9172792Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:51:14.9173731Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-ONNn3n/tests/api.spec.ts:29:68
2026-12-23T05:51:14.9174332Z 
2026-12-23T05:51:14.9175029Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T05:51:14.9175540Z 
2026-12-23T05:51:14.9176249Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:51:14.9177469Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:51:14.9178113Z     Usage:
2026-12-23T05:51:14.9178383Z 
2026-12-23T05:51:14.9178935Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:51:14.9179559Z 
2026-12-23T05:51:14.9180059Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:51:14.9180488Z 
2026-12-23T05:51:14.9180993Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T05:51:14.9181516Z 
2026-12-23T05:51:14.9181740Z     Error: API-STATUS
2026-12-23T05:51:14.9181957Z 
2026-12-23T05:51:14.9182503Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:51:14.9182888Z 
2026-12-23T05:51:14.9183070Z     Expected: 204
2026-12-23T05:51:14.9183562Z     Received: 200
2026-12-23T05:51:14.9183765Z 
2026-12-23T05:51:14.9184090Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:51:14.9184624Z       24 |         }
2026-12-23T05:51:14.9185241Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:51:14.9186115Z          |                                          ^
2026-12-23T05:51:14.9187131Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:51:14.9187979Z       27 |         const headers = r.headers();
2026-12-23T05:51:14.9188747Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:51:14.9189732Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-ONNn3n/tests/api.spec.ts:25:42
2026-12-23T05:51:14.9190367Z 
2026-12-23T05:51:14.9191052Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T05:51:14.9191691Z 
2026-12-23T05:51:14.9192319Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:51:14.9193467Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:51:14.9194176Z     Usage:
2026-12-23T05:51:14.9194430Z 
2026-12-23T05:51:14.9195156Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:51:14.9195827Z 
2026-12-23T05:51:14.9196512Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:51:14.9196974Z 
2026-12-23T05:51:14.9197548Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T05:51:14.9198099Z 
2026-12-23T05:51:14.9198365Z     Error: API-JSON-PARSE
2026-12-23T05:51:14.9198681Z 
2026-12-23T05:51:14.9199038Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:51:14.9200187Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:51:14.9201098Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:51:14.9201781Z          |                                                           ^
2026-12-23T05:51:14.9202668Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:51:14.9203409Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:51:14.9204065Z       38 |             const value=field(body,check.path);
2026-12-23T05:51:14.9204876Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-ONNn3n/tests/api.spec.ts:35:59
2026-12-23T05:51:14.9206054Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-ONNn3n/tests/api.spec.ts:35:24
2026-12-23T05:51:14.9206733Z 
2026-12-23T05:51:14.9207391Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T05:51:14.9207911Z 
2026-12-23T05:51:14.9208500Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:51:14.9209542Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:51:14.9210163Z     Usage:
2026-12-23T05:51:14.9210385Z 
2026-12-23T05:51:14.9211051Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:51:14.9211762Z 
2026-12-23T05:51:14.9212279Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:51:14.9212661Z 
2026-12-23T05:51:14.9213254Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T05:51:14.9213813Z 
2026-12-23T05:51:14.9214008Z     Error: API-STATUS
2026-12-23T05:51:14.9214246Z 
2026-12-23T05:51:14.9214593Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:51:14.9215080Z 
2026-12-23T05:51:14.9215239Z     Expected: 404
2026-12-23T05:51:14.9215721Z     Received: 403
2026-12-23T05:51:14.9216909Z 
2026-12-23T05:51:14.9384550Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:51:14.9385140Z       24 |         }
2026-12-23T05:51:14.9385670Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:51:14.9386373Z          |                                          ^
2026-12-23T05:51:14.9387324Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:51:14.9387931Z       27 |         const headers = r.headers();
2026-12-23T05:51:14.9388374Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:51:14.9389119Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-ONNn3n/tests/api.spec.ts:25:42
2026-12-23T05:51:14.9389649Z 
2026-12-23T05:51:14.9390706Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T05:51:14.9391221Z 
2026-12-23T05:51:14.9391746Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:51:14.9392490Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:51:14.9393039Z     Usage:
2026-12-23T05:51:14.9393175Z 
2026-12-23T05:51:14.9393708Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:51:14.9394207Z 
2026-12-23T05:51:14.9394744Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:51:14.9395152Z 
2026-12-23T05:51:14.9395595Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T05:51:14.9396239Z 
2026-12-23T05:51:14.9396390Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T05:51:14.9396648Z 
2026-12-23T05:51:14.9396836Z     expect(received).toHaveLength(expected)
2026-12-23T05:51:14.9397050Z 
2026-12-23T05:51:14.9397159Z     Expected length: 1
2026-12-23T05:51:14.9397608Z     Received length: 2
2026-12-23T05:51:14.9398036Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T05:51:14.9398544Z 
2026-12-23T05:51:14.9398695Z       40 |         const body=await r.json();
2026-12-23T05:51:14.9399203Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T05:51:14.9399741Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T05:51:14.9400239Z          |                                                   ^
2026-12-23T05:51:14.9401040Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T05:51:14.9401941Z       44 |       });
2026-12-23T05:51:14.9402217Z       45 |     }
2026-12-23T05:51:14.9402862Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-ONNn3n/tests/sandbox.spec.ts:42:51
2026-12-23T05:51:14.9403324Z 
2026-12-23T05:51:14.9403733Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:51:14.9404707Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T05:51:14.9405537Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:51:14.9406024Z 
2026-12-23T05:51:14.9406687Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:51:14.9407519Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T05:51:14.9408194Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:51:14.9408483Z 
2026-12-23T05:51:14.9409007Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T05:51:14.9409592Z 
2026-12-23T05:51:14.9409973Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:51:14.9410639Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:51:14.9411069Z     Usage:
2026-12-23T05:51:14.9411218Z 
2026-12-23T05:51:14.9411704Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:51:14.9412137Z 
2026-12-23T05:51:14.9412463Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:51:14.9412739Z 
2026-12-23T05:51:14.9413178Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T05:51:14.9413657Z 
2026-12-23T05:51:14.9413794Z     Error: CRM-RECEIPT-MISSING
2026-12-23T05:51:14.9413970Z 
2026-12-23T05:51:14.9414170Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:51:14.9414398Z 
2026-12-23T05:51:14.9414513Z     - Expected  - 6
2026-12-23T05:51:14.9414753Z     + Received  + 1
2026-12-23T05:51:14.9414893Z 
2026-12-23T05:51:14.9415037Z     - Array [
2026-12-23T05:51:14.9415359Z     -   Object {
2026-12-23T05:51:14.9415629Z     -     "email": "qa@example.invalid",
2026-12-23T05:51:14.9416143Z     -     "message": "Synthetic QA fixture message",
2026-12-23T05:51:14.9416455Z     -   },
2026-12-23T05:51:14.9416665Z     - ]
2026-12-23T05:51:14.9416871Z     + Array []
2026-12-23T05:51:14.9417001Z 
2026-12-23T05:51:14.9417200Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T05:51:14.9417612Z       72 |       const body=await r.json();
2026-12-23T05:51:14.9418236Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T05:51:14.9418929Z          |                                                   ^
2026-12-23T05:51:14.9419228Z       74 |     });
2026-12-23T05:51:14.9419453Z       75 |   });
2026-12-23T05:51:14.9419669Z       76 | }
2026-12-23T05:51:14.9420191Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-ONNn3n/tests/sandbox.spec.ts:73:51
2026-12-23T05:51:14.9420702Z 
2026-12-23T05:51:14.9421106Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:51:14.9421793Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T05:51:14.9422461Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:51:14.9422735Z 
2026-12-23T05:51:14.9423103Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:51:14.9423748Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T05:51:14.9424407Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:51:14.9424663Z 
2026-12-23T05:51:14.9425065Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T05:51:14.9425543Z 
2026-12-23T05:51:14.9426165Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:51:14.9426862Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:51:14.9427260Z     Usage:
2026-12-23T05:51:14.9427388Z 
2026-12-23T05:51:14.9427808Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:51:14.9428211Z 
2026-12-23T05:51:14.9428555Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:51:14.9428849Z 
2026-12-23T05:51:14.9428940Z   8 failed
2026-12-23T05:51:14.9429449Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T05:51:14.9430251Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:51:14.9430952Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T05:51:14.9431659Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T05:51:14.9432356Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T05:51:14.9433021Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T05:51:14.9433892Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T05:51:14.9434609Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T05:51:14.9435134Z   8 passed (4.8s)
2026-12-23T05:51:15.4757031Z 
2026-12-23T05:51:15.4758030Z Running 16 tests using 2 workers
2026-12-23T05:51:15.4758610Z 
2026-12-23T05:51:16.0087926Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (44ms)
2026-12-23T05:51:16.0209484Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (51ms)
2026-12-23T05:51:16.0448221Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (29ms)
2026-12-23T05:51:16.0818620Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (24ms)
2026-12-23T05:51:16.1014343Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (13ms)
2026-12-23T05:51:16.1094581Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (55ms)
2026-12-23T05:51:16.1237853Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (16ms)
2026-12-23T05:51:16.1458256Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (17ms)
2026-12-23T05:51:16.6386487Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (404ms)
2026-12-23T05:51:16.8068135Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (53ms)
2026-12-23T05:51:17.0557035Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (408ms)
2026-12-23T05:51:17.3729530Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (442ms)
2026-12-23T05:51:17.5856043Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (523ms)
2026-12-23T05:51:17.8681133Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (490ms)
2026-12-23T05:51:18.0220333Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (429ms)
2026-12-23T05:51:18.1861151Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (313ms)
2026-12-23T05:51:18.2566612Z 
2026-12-23T05:51:18.2571918Z 
2026-12-23T05:51:18.2579954Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:51:18.2580482Z 
2026-12-23T05:51:18.2580628Z     Error: API-VALUE items
2026-12-23T05:51:18.2580807Z 
2026-12-23T05:51:18.2581008Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:51:18.2581250Z 
2026-12-23T05:51:18.2581393Z     - Expected  - 1
2026-12-23T05:51:18.2581820Z     + Received  + 1
2026-12-23T05:51:18.2581954Z 
2026-12-23T05:51:18.2582060Z       Array [
2026-12-23T05:51:18.2582282Z         Object {
2026-12-23T05:51:18.2582514Z           "page": 2,
2026-12-23T05:51:18.2582759Z     -     "sku": "T44",
2026-12-23T05:51:18.2582994Z     +     "sku": "T43",
2026-12-23T05:51:18.2583221Z         },
2026-12-23T05:51:18.2583588Z       ]
2026-12-23T05:51:18.2583700Z 
2026-12-23T05:51:18.2583884Z       38 |             const value=field(body,check.path);
2026-12-23T05:51:18.2584730Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:51:18.2585608Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:51:18.2586514Z          |                                                                                             ^
2026-12-23T05:51:18.2586858Z       41 |           }
2026-12-23T05:51:18.2587090Z       42 |         }
2026-12-23T05:51:18.2587864Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:51:18.2588823Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-ONNn3n/tests/api.spec.ts:40:93
2026-12-23T05:51:18.2589203Z 
2026-12-23T05:51:18.2589711Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:51:18.2590317Z 
2026-12-23T05:51:18.2590902Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:51:18.2591720Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:51:18.2592354Z     Usage:
2026-12-23T05:51:18.2592510Z 
2026-12-23T05:51:18.2593210Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:51:18.2593868Z 
2026-12-23T05:51:18.2594418Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:51:18.2594835Z 
2026-12-23T05:51:18.2594970Z   1 failed
2026-12-23T05:51:18.2595784Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:51:18.2596677Z   15 passed (2.8s)
2026-12-23T05:51:18.2715211Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T05:51:18.2877142Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T05:51:18.2877653Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T05:51:18.2901227Z shell: /usr/bin/bash -e {0}
2026-12-23T05:51:18.2901521Z ##[endgroup]
2026-12-23T05:51:18.3332055Z TAP version 13
2026-12-23T05:51:18.3764181Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T05:51:18.3768810Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T05:51:18.3769507Z   ---
2026-12-23T05:51:18.3769965Z   duration_ms: 1.063196
2026-12-23T05:51:18.3770449Z   type: 'test'
2026-12-23T05:51:18.3770897Z   ...
2026-12-23T05:51:18.3774516Z # Subtest: API-VALUE price
2026-12-23T05:51:18.3777064Z ok 2 - API-VALUE price
2026-12-23T05:51:18.3778093Z   ---
2026-12-23T05:51:18.3778402Z   duration_ms: 0.377921
2026-12-23T05:51:18.3778842Z   type: 'test'
2026-12-23T05:51:18.3779176Z   ...
2026-12-23T05:51:18.3779563Z # Subtest: ECONNREFUSED
2026-12-23T05:51:18.3781427Z ok 3 - ECONNREFUSED
2026-12-23T05:51:18.3782257Z   ---
2026-12-23T05:51:18.3782583Z   duration_ms: 0.093906
2026-12-23T05:51:18.3783132Z   type: 'test'
2026-12-23T05:51:18.3783560Z   ...
2026-12-23T05:51:18.3784056Z # Subtest: strict mode violation
2026-12-23T05:51:18.3784616Z ok 4 - strict mode violation
2026-12-23T05:51:18.3785382Z   ---
2026-12-23T05:51:18.3786174Z   duration_ms: 0.980481
2026-12-23T05:51:18.3786705Z   type: 'test'
2026-12-23T05:51:18.3787128Z   ...
2026-12-23T05:51:18.3787634Z # Subtest: arbitrary failure
2026-12-23T05:51:18.3788226Z ok 5 - arbitrary failure
2026-12-23T05:51:18.3788726Z   ---
2026-12-23T05:51:18.3789178Z   duration_ms: 0.297856
2026-12-23T05:51:18.3789689Z   type: 'test'
2026-12-23T05:51:18.3790117Z   ...
2026-12-23T05:51:18.3790702Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T05:51:18.3791900Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T05:51:18.3792462Z   ---
2026-12-23T05:51:18.3792897Z   duration_ms: 0.143584
2026-12-23T05:51:18.3793407Z   type: 'test'
2026-12-23T05:51:18.3793867Z   ...
2026-12-23T05:51:18.3794743Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:51:18.3796136Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:51:18.3796990Z   ---
2026-12-23T05:51:18.3797439Z   duration_ms: 0.990469
2026-12-23T05:51:18.3797945Z   type: 'test'
2026-12-23T05:51:18.3798365Z   ...
2026-12-23T05:51:18.3868188Z 1..7
2026-12-23T05:51:18.3868551Z # tests 7
2026-12-23T05:51:18.3868850Z # suites 0
2026-12-23T05:51:18.3869131Z # pass 7
2026-12-23T05:51:18.3869402Z # fail 0
2026-12-23T05:51:18.3869691Z # cancelled 0
2026-12-23T05:51:18.3869999Z # skipped 0
2026-12-23T05:51:18.3870273Z # todo 0
2026-12-23T05:51:18.3870599Z # duration_ms 64.494973
2026-12-23T05:51:18.3942406Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T05:51:18.3942971Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T05:51:18.3966661Z shell: /usr/bin/bash -e {0}
2026-12-23T05:51:18.3966956Z ##[endgroup]
2026-12-23T05:51:18.4400919Z TAP version 13
2026-12-23T05:51:20.3867657Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T05:51:20.3868294Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T05:51:20.3868670Z   ---
2026-12-23T05:51:20.3868944Z   duration_ms: 1526.403033
2026-12-23T05:51:20.3869236Z   type: 'test'
2026-12-23T05:51:20.3869489Z   ...
2026-12-23T05:51:21.7363604Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T05:51:21.7365679Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T05:51:21.7366795Z   ---
2026-12-23T05:51:21.7368134Z   duration_ms: 1351.012737
2026-12-23T05:51:21.7368743Z   type: 'test'
2026-12-23T05:51:21.7369036Z   ...
2026-12-23T05:51:21.8968309Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:51:21.8972306Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:51:21.8973024Z   ---
2026-12-23T05:51:21.8973500Z   duration_ms: 160.137619
2026-12-23T05:51:21.8973919Z   type: 'test'
2026-12-23T05:51:21.8974289Z   ...
2026-12-23T05:51:22.0198528Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:51:22.0199413Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:51:22.0199911Z   ---
2026-12-23T05:51:22.0200144Z   duration_ms: 123.426663
2026-12-23T05:51:22.0200398Z   type: 'test'
2026-12-23T05:51:22.0200605Z   ...
2026-12-23T05:51:22.1361551Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T05:51:22.1362834Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T05:51:22.1363177Z   ---
2026-12-23T05:51:22.1363442Z   duration_ms: 116.35284
2026-12-23T05:51:22.1363691Z   type: 'test'
2026-12-23T05:51:22.1363926Z   ...
2026-12-23T05:51:22.1542022Z 1..5
2026-12-23T05:51:22.1542435Z # tests 5
2026-12-23T05:51:22.1542697Z # suites 0
2026-12-23T05:51:22.1542929Z # pass 5
2026-12-23T05:51:22.1546638Z # fail 0
2026-12-23T05:51:22.1546919Z # cancelled 0
2026-12-23T05:51:22.1547218Z # skipped 0
2026-12-23T05:51:22.1547475Z # todo 0
2026-12-23T05:51:22.1547707Z # duration_ms 3725.021829
2026-12-23T05:51:22.1623306Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T05:51:22.1624074Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T05:51:22.1656329Z shell: /usr/bin/bash -e {0}
2026-12-23T05:51:22.1656750Z ##[endgroup]
2026-12-23T05:51:22.2081932Z TAP version 13
2026-12-23T05:51:22.5979929Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T05:51:22.6008553Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T05:51:22.6010362Z   ---
2026-12-23T05:51:22.6010951Z   duration_ms: 1.4213
2026-12-23T05:51:22.6011764Z   type: 'test'
2026-12-23T05:51:22.6012584Z   ...
2026-12-23T05:51:22.6013130Z # Subtest: rejects foreign run and site
2026-12-23T05:51:22.6013718Z ok 2 - rejects foreign run and site
2026-12-23T05:51:22.6014135Z   ---
2026-12-23T05:51:22.6014481Z   duration_ms: 0.289876
2026-12-23T05:51:22.6014889Z   type: 'test'
2026-12-23T05:51:22.6015248Z   ...
2026-12-23T05:51:22.6016104Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T05:51:22.6016978Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T05:51:22.6017512Z   ---
2026-12-23T05:51:22.6017871Z   duration_ms: 0.2023
2026-12-23T05:51:22.6018250Z   type: 'test'
2026-12-23T05:51:22.6018605Z   ...
2026-12-23T05:51:22.8743066Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T05:51:22.8744249Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T05:51:22.8744964Z   ---
2026-12-23T05:51:22.8745419Z   duration_ms: 286.293034
2026-12-23T05:51:22.8746145Z   type: 'test'
2026-12-23T05:51:22.8746581Z   ...
2026-12-23T05:51:22.8886452Z 1..4
2026-12-23T05:51:22.8887037Z # tests 4
2026-12-23T05:51:22.8887354Z # suites 0
2026-12-23T05:51:22.8887635Z # pass 4
2026-12-23T05:51:22.8887902Z # fail 0
2026-12-23T05:51:22.8888189Z # cancelled 0
2026-12-23T05:51:22.8888499Z # skipped 0
2026-12-23T05:51:22.8888771Z # todo 0
2026-12-23T05:51:22.8889160Z # duration_ms 690.717038
2026-12-23T05:51:22.8967058Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T05:51:22.8967709Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T05:51:22.8990581Z shell: /usr/bin/bash -e {0}
2026-12-23T05:51:22.8990875Z ##[endgroup]
2026-12-23T05:51:22.9431155Z TAP version 13
2026-12-23T05:51:23.9346261Z # Subtest: Chromium axe and keyboard clean
2026-12-23T05:51:23.9351619Z ok 1 - Chromium axe and keyboard clean
2026-12-23T05:51:23.9352320Z   ---
2026-12-23T05:51:23.9352592Z   duration_ms: 513.882676
2026-12-23T05:51:23.9352933Z   type: 'test'
2026-12-23T05:51:23.9353184Z   ...
2026-12-23T05:51:24.3955217Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T05:51:24.3956661Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T05:51:24.3957121Z   ---
2026-12-23T05:51:24.3957458Z   duration_ms: 461.242986
2026-12-23T05:51:24.3957825Z   type: 'test'
2026-12-23T05:51:24.3958144Z   ...
2026-12-23T05:51:24.4126824Z 1..2
2026-12-23T05:51:24.4136918Z # tests 2
2026-12-23T05:51:24.4137495Z # suites 0
2026-12-23T05:51:24.4137979Z # pass 2
2026-12-23T05:51:24.4138487Z # fail 0
2026-12-23T05:51:24.4138744Z # cancelled 0
2026-12-23T05:51:24.4138981Z # skipped 0
2026-12-23T05:51:24.4139193Z # todo 0
2026-12-23T05:51:24.4139429Z # duration_ms 1479.996613
2026-12-23T05:51:24.4248975Z Post job cleanup.
2026-12-23T05:51:24.5452983Z (node:8758) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:51:24.5454136Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:51:24.5600797Z Post job cleanup.
2026-12-23T05:51:24.6483874Z [command]/usr/bin/git version
2026-12-23T05:51:24.6524165Z git version 2.56.1
2026-12-23T05:51:24.6556458Z Temporarily overriding HOME='/home/runner/work/_temp/e14275ea-da25-4e33-9edb-b8b8393ff50c' before making global git config changes
2026-12-23T05:51:24.6557861Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:51:24.6562137Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:51:24.6601461Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:51:24.6636773Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:51:24.6901104Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:51:24.6942481Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:51:24.7247255Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:51:24.7289577Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:51:24.7718143Z Cleaning up orphan processes
2026-12-23T05:51:24.8019518Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
