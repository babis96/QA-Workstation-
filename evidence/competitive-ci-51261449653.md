2026-12-23T06:00:28.3299379Z Current runner version: '2.338.2'
2026-12-23T06:00:28.3335018Z ##[group]Runner Image Provisioner
2026-12-23T06:00:28.3336385Z Hosted Compute Agent
2026-12-23T06:00:28.3337575Z Version: 20261207.648
2026-12-23T06:00:28.3338882Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T06:00:28.3340231Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T06:00:28.3341697Z Worker ID: {70537f06-de6b-4c63-bad9-67f4a80112f0}
2026-12-23T06:00:28.3343260Z Region: centralus
2026-12-23T06:00:28.3344341Z Cloud: Azure
2026-12-23T06:00:28.3345507Z ##[endgroup]
2026-12-23T06:00:28.3347722Z ##[group]Operating System
2026-12-23T06:00:28.3349026Z Ubuntu
2026-12-23T06:00:28.3350015Z 26.04.1
2026-12-23T06:00:28.3350871Z LTS
2026-12-23T06:00:28.3352636Z ##[endgroup]
2026-12-23T06:00:28.3353644Z ##[group]Runner Image
2026-12-23T06:00:28.3354817Z Image: ubuntu-26.04
2026-12-23T06:00:28.3355856Z Version: 20261214.36.1
2026-12-23T06:00:28.3358258Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T06:00:28.3361180Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T06:00:28.3363388Z ##[endgroup]
2026-12-23T06:00:28.3365452Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T06:00:28.3368412Z Contents: read
2026-12-23T06:00:28.3369641Z Metadata: read
2026-12-23T06:00:28.3370710Z ##[endgroup]
2026-12-23T06:00:28.3373892Z Secret source: Actions
2026-12-23T06:00:28.3375500Z Cache mode: write
2026-12-23T06:00:28.3377327Z Prepare workflow directory
2026-12-23T06:00:28.3757658Z Prepare all required actions
2026-12-23T06:00:28.3861662Z Getting action download info
2026-12-23T06:00:28.7652385Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T06:00:28.8757462Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T06:00:28.9438411Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T06:00:29.1397487Z Complete job name: dashboard
2026-12-23T06:00:29.2381032Z ##[group]Run actions/checkout@v4
2026-12-23T06:00:29.2382113Z with:
2026-12-23T06:00:29.2382787Z   persist-credentials: false
2026-12-23T06:00:29.2383403Z   repository: babis96/QA-Workstation-
2026-12-23T06:00:29.2387938Z   token: ***
2026-12-23T06:00:29.2388498Z   ssh-strict: true
2026-12-23T06:00:29.2388976Z   ssh-user: git
2026-12-23T06:00:29.2389435Z   clean: true
2026-12-23T06:00:29.2389926Z   sparse-checkout-cone-mode: true
2026-12-23T06:00:29.2390497Z   fetch-depth: 1
2026-12-23T06:00:29.2390973Z   fetch-tags: false
2026-12-23T06:00:29.2391469Z   show-progress: true
2026-12-23T06:00:29.2391956Z   lfs: false
2026-12-23T06:00:29.2392528Z   submodules: false
2026-12-23T06:00:29.2393026Z   set-safe-directory: true
2026-12-23T06:00:29.2393580Z   allow-unsafe-pr-checkout: false
2026-12-23T06:00:29.2394733Z ##[endgroup]
2026-12-23T06:00:29.3460462Z Syncing repository: babis96/QA-Workstation-
2026-12-23T06:00:29.3463593Z ##[group]Getting Git version info
2026-12-23T06:00:29.3465093Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T06:00:29.3467147Z [command]/usr/bin/git version
2026-12-23T06:00:29.3514215Z git version 2.56.1
2026-12-23T06:00:29.3547370Z ##[endgroup]
2026-12-23T06:00:29.3559031Z Temporarily overriding HOME='/home/runner/work/_temp/5117dec5-70ab-4de8-b6ec-9cb8927e28d9' before making global git config changes
2026-12-23T06:00:29.3561723Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T06:00:29.3568126Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:00:29.3659911Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T06:00:29.3665480Z ##[group]Initializing the repository
2026-12-23T06:00:29.3674692Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:00:29.3853713Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T06:00:29.3856710Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T06:00:29.3870078Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T06:00:29.3872008Z hint: call:
2026-12-23T06:00:29.3873268Z hint:
2026-12-23T06:00:29.3874388Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T06:00:29.3880512Z hint:
2026-12-23T06:00:29.3881886Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T06:00:29.3884397Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T06:00:29.3886130Z hint:
2026-12-23T06:00:29.3887162Z hint: 	git branch -m <name>
2026-12-23T06:00:29.3888485Z hint:
2026-12-23T06:00:29.3890245Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T06:00:29.3892427Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T06:00:29.3901568Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T06:00:29.4006449Z ##[endgroup]
2026-12-23T06:00:29.4033826Z ##[group]Disabling automatic garbage collection
2026-12-23T06:00:29.4035718Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T06:00:29.4045141Z ##[endgroup]
2026-12-23T06:00:29.4046724Z ##[group]Setting up auth
2026-12-23T06:00:29.4061643Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:00:29.4108695Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:00:29.4633632Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:00:29.4668206Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:00:29.4941200Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:00:29.4978439Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:00:29.5263355Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T06:00:29.5318248Z ##[endgroup]
2026-12-23T06:00:29.5320185Z ##[group]Fetching the repository
2026-12-23T06:00:29.5332551Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +161be891ce5538804b90b64805d8e9ebb2e1fdf9:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T06:00:30.2273177Z From https://github.com/babis96/QA-Workstation-
2026-12-23T06:00:30.2276044Z  * [new ref]         161be891ce5538804b90b64805d8e9ebb2e1fdf9 -> origin/design/qa-competitive-advantage
2026-12-23T06:00:30.2280364Z ##[endgroup]
2026-12-23T06:00:30.2281866Z ##[group]Determining the checkout info
2026-12-23T06:00:30.2284389Z ##[endgroup]
2026-12-23T06:00:30.2287004Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T06:00:30.2340482Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T06:00:30.2370694Z ##[group]Checking out the ref
2026-12-23T06:00:30.2375797Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T06:00:30.2785212Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T06:00:30.2791148Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T06:00:30.2799652Z ##[endgroup]
2026-12-23T06:00:30.2847116Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T06:00:30.2871680Z 161be891ce5538804b90b64805d8e9ebb2e1fdf9
2026-12-23T06:00:30.2968603Z ##[group]Removing auth
2026-12-23T06:00:30.2971916Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:00:30.2990321Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:00:30.3204915Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:00:30.3228277Z http.https://github.com/.extraheader
2026-12-23T06:00:30.3239001Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T06:00:30.3276302Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:00:30.3541308Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:00:30.3573501Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:00:30.3836462Z ##[endgroup]
2026-12-23T06:00:30.4201693Z ##[group]Run actions/setup-node@v4
2026-12-23T06:00:30.4203071Z with:
2026-12-23T06:00:30.4203956Z   node-version: 22
2026-12-23T06:00:30.4204939Z   always-auth: false
2026-12-23T06:00:30.4205934Z   check-latest: false
2026-12-23T06:00:30.4217100Z   token: ***
2026-12-23T06:00:30.4218016Z ##[endgroup]
2026-12-23T06:00:30.5749927Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T06:00:30.5753446Z (node:2481) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:00:30.5756890Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:00:30.5759376Z ##[group]Environment details
2026-12-23T06:00:31.0330639Z node: v22.24.0
2026-12-23T06:00:31.0332896Z npm: 10.9.9
2026-12-23T06:00:31.0334733Z yarn: 1.22.22
2026-12-23T06:00:31.0337127Z ##[endgroup]
2026-12-23T06:00:31.0512600Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T06:00:31.0514724Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T06:00:31.0567859Z shell: /usr/bin/bash -e {0}
2026-12-23T06:00:31.0568939Z ##[endgroup]
2026-12-23T06:00:31.1131194Z TAP version 13
2026-12-23T06:00:31.3541542Z # Subtest: missing approval never reports coverage
2026-12-23T06:00:31.3550468Z ok 1 - missing approval never reports coverage
2026-12-23T06:00:31.3553562Z   ---
2026-12-23T06:00:31.3556008Z   duration_ms: 41.622923
2026-12-23T06:00:31.3558457Z   type: 'test'
2026-12-23T06:00:31.3560551Z   ...
2026-12-23T06:00:31.3563490Z # Subtest: approved scope retains missing requirements
2026-12-23T06:00:31.3566988Z ok 2 - approved scope retains missing requirements
2026-12-23T06:00:31.3569868Z   ---
2026-12-23T06:00:31.3571930Z   duration_ms: 41.935185
2026-12-23T06:00:31.3574488Z   type: 'test'
2026-12-23T06:00:31.3576593Z   ...
2026-12-23T06:00:31.3578877Z # Subtest: wrong run fails closed
2026-12-23T06:00:31.3581512Z ok 3 - wrong run fails closed
2026-12-23T06:00:31.3583843Z   ---
2026-12-23T06:00:31.3585221Z   duration_ms: 38.307286
2026-12-23T06:00:31.3586723Z   type: 'test'
2026-12-23T06:00:31.3588074Z   ...
2026-12-23T06:00:31.3589789Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T06:00:31.3591896Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T06:00:31.3594639Z   ---
2026-12-23T06:00:31.3596360Z   duration_ms: 40.697626
2026-12-23T06:00:31.3597579Z   type: 'test'
2026-12-23T06:00:31.3598466Z   ...
2026-12-23T06:00:31.3599453Z # Subtest: out of scope fails closed
2026-12-23T06:00:31.3600791Z ok 5 - out of scope fails closed
2026-12-23T06:00:31.3601880Z   ---
2026-12-23T06:00:31.3603357Z   duration_ms: 38.062118
2026-12-23T06:00:31.3604413Z   type: 'test'
2026-12-23T06:00:31.3605340Z   ...
2026-12-23T06:00:31.3691664Z 1..5
2026-12-23T06:00:31.3693383Z # tests 5
2026-12-23T06:00:31.3695284Z # suites 0
2026-12-23T06:00:31.3696886Z # pass 5
2026-12-23T06:00:31.3698399Z # fail 0
2026-12-23T06:00:31.3703595Z # cancelled 0
2026-12-23T06:00:31.3714347Z # skipped 0
2026-12-23T06:00:31.3716736Z # todo 0
2026-12-23T06:00:31.3719092Z # duration_ms 269.824895
2026-12-23T06:00:31.3831524Z ##[group]Run npm ci --ignore-scripts
2026-12-23T06:00:31.3832987Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T06:00:31.3874708Z shell: /usr/bin/bash -e {0}
2026-12-23T06:00:31.3875764Z ##[endgroup]
2026-12-23T06:00:32.8725327Z 
2026-12-23T06:00:32.8726279Z added 5 packages, and audited 6 packages in 1s
2026-12-23T06:00:32.8735620Z 
2026-12-23T06:00:32.8736204Z found 0 vulnerabilities
2026-12-23T06:00:32.9161581Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T06:00:32.9162798Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T06:00:32.9200621Z shell: /usr/bin/bash -e {0}
2026-12-23T06:00:32.9200919Z ##[endgroup]
2026-12-23T06:00:33.6637777Z Installing dependencies...
2026-12-23T06:00:33.6733339Z Switching to root user to install dependencies...
2026-12-23T06:00:33.7863599Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:00:33.8113277Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T06:00:33.8267840Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T06:00:33.8308852Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T06:00:33.8364171Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T06:00:33.8390952Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T06:00:33.8620441Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T06:00:33.8845119Z Get:8 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T06:00:33.8952568Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T06:00:33.9029232Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T06:00:33.9074962Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T06:00:33.9174464Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T06:00:33.9224998Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T06:00:33.9324482Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T06:00:33.9363859Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T06:00:33.9365832Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T06:00:33.9367502Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T06:00:33.9409980Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T06:00:33.9846154Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T06:00:33.9879929Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T06:00:33.9898472Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T06:00:33.9938796Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T06:00:33.9963140Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T06:00:36.9872667Z Fetched 6229 kB in 1s (11.8 MB/s)
2026-12-23T06:00:37.7380363Z Reading package lists...
2026-12-23T06:00:37.7656458Z Reading package lists...
2026-12-23T06:00:37.9271006Z Building dependency tree...
2026-12-23T06:00:37.9278445Z Reading state information...
2026-12-23T06:00:37.9616425Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T06:00:37.9617500Z libasound2t64 set to manually installed.
2026-12-23T06:00:37.9618407Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:00:37.9619323Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T06:00:37.9619999Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:00:37.9620520Z libatk1.0-0t64 set to manually installed.
2026-12-23T06:00:37.9621081Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:00:37.9622100Z libatspi2.0-0t64 set to manually installed.
2026-12-23T06:00:37.9622935Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T06:00:37.9623396Z libcairo2 set to manually installed.
2026-12-23T06:00:37.9623912Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T06:00:37.9624442Z libcups2t64 set to manually installed.
2026-12-23T06:00:37.9624948Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T06:00:37.9625437Z libdbus-1-3 set to manually installed.
2026-12-23T06:00:37.9625963Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T06:00:37.9626457Z libdrm2 set to manually installed.
2026-12-23T06:00:37.9626950Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T06:00:37.9627434Z libgbm1 set to manually installed.
2026-12-23T06:00:37.9627944Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T06:00:37.9628461Z libglib2.0-0t64 set to manually installed.
2026-12-23T06:00:37.9629002Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T06:00:37.9629483Z libnspr4 set to manually installed.
2026-12-23T06:00:37.9629965Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T06:00:37.9630427Z libnss3 set to manually installed.
2026-12-23T06:00:37.9630913Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T06:00:37.9631401Z libx11-6 set to manually installed.
2026-12-23T06:00:37.9631840Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T06:00:37.9632440Z libxcb1 set to manually installed.
2026-12-23T06:00:37.9632878Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T06:00:37.9633314Z libxcomposite1 set to manually installed.
2026-12-23T06:00:37.9633727Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T06:00:37.9634130Z libxdamage1 set to manually installed.
2026-12-23T06:00:37.9634541Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T06:00:37.9634930Z libxext6 set to manually installed.
2026-12-23T06:00:37.9635326Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T06:00:37.9635716Z libxfixes3 set to manually installed.
2026-12-23T06:00:37.9636093Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T06:00:37.9636480Z libxkbcommon0 set to manually installed.
2026-12-23T06:00:37.9636883Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T06:00:37.9637265Z libxrandr2 set to manually installed.
2026-12-23T06:00:37.9637659Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T06:00:37.9638151Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T06:00:37.9638678Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T06:00:37.9639100Z libfontconfig1 set to manually installed.
2026-12-23T06:00:37.9639550Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T06:00:37.9639981Z libfreetype6 set to manually installed.
2026-12-23T06:00:37.9640428Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T06:00:37.9640862Z fonts-liberation set to manually installed.
2026-12-23T06:00:38.0172811Z Solving dependencies...
2026-12-23T06:00:38.1062529Z The following additional packages will be installed:
2026-12-23T06:00:38.1067566Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T06:00:38.1074000Z Recommended packages:
2026-12-23T06:00:38.1074524Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T06:00:38.1300986Z The following NEW packages will be installed:
2026-12-23T06:00:38.1301717Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T06:00:38.1307314Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T06:00:38.1307838Z   xfonts-utils
2026-12-23T06:00:38.1311895Z The following packages will be upgraded:
2026-12-23T06:00:38.1316366Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T06:00:38.1525045Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T06:00:38.1525605Z Need to get 22.2 MB of archives.
2026-12-23T06:00:38.1526148Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T06:00:38.1526754Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:00:38.1705865Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T06:00:38.1914583Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T06:00:38.2202638Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T06:00:38.2218316Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T06:00:38.2386410Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T06:00:38.2874365Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T06:00:38.2883862Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T06:00:38.2896204Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T06:00:38.2917034Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T06:00:38.2957596Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T06:00:38.2971811Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T06:00:38.3002778Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T06:00:38.6311353Z Fetched 22.2 MB in 0s (137 MB/s)
2026-12-23T06:00:38.6559068Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T06:00:38.6850872Z (Reading database ... 
2026-12-23T06:00:38.6851453Z (Reading database ... 5%
2026-12-23T06:00:38.6852024Z (Reading database ... 10%
2026-12-23T06:00:38.6852678Z (Reading database ... 15%
2026-12-23T06:00:38.6853012Z (Reading database ... 20%
2026-12-23T06:00:38.6853335Z (Reading database ... 25%
2026-12-23T06:00:38.6853663Z (Reading database ... 30%
2026-12-23T06:00:38.6853983Z (Reading database ... 35%
2026-12-23T06:00:38.6854428Z (Reading database ... 40%
2026-12-23T06:00:38.6854760Z (Reading database ... 45%
2026-12-23T06:00:38.6855099Z (Reading database ... 50%
2026-12-23T06:00:38.7403123Z (Reading database ... 55%
2026-12-23T06:00:38.8016962Z (Reading database ... 60%
2026-12-23T06:00:38.8523601Z (Reading database ... 65%
2026-12-23T06:00:38.8941157Z (Reading database ... 70%
2026-12-23T06:00:38.9378519Z (Reading database ... 75%
2026-12-23T06:00:39.0082664Z (Reading database ... 80%
2026-12-23T06:00:39.1348355Z (Reading database ... 85%
2026-12-23T06:00:39.2899203Z (Reading database ... 90%
2026-12-23T06:00:39.4059319Z (Reading database ... 95%
2026-12-23T06:00:39.4060322Z (Reading database ... 100%
2026-12-23T06:00:39.4061275Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T06:00:39.4101330Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T06:00:39.4199147Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T06:00:39.4895275Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T06:00:39.5029383Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T06:00:39.5037960Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T06:00:39.5865431Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T06:00:39.6000834Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T06:00:39.6009316Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T06:00:39.6246179Z Selecting previously unselected package fonts-unifont.
2026-12-23T06:00:39.6383248Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T06:00:39.6392918Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T06:00:39.7533252Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T06:00:39.7667829Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T06:00:39.7811820Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T06:00:39.8805771Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:00:39.8841596Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:00:39.9236162Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:00:39.9270198Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:00:39.9681661Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:00:39.9704345Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:00:39.9955298Z Selecting previously unselected package xfonts-encodings.
2026-12-23T06:00:40.0088170Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T06:00:40.0096125Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T06:00:40.0389059Z Selecting previously unselected package xfonts-utils.
2026-12-23T06:00:40.0523111Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T06:00:40.0531003Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T06:00:40.0934333Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T06:00:40.1069080Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T06:00:40.1078359Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T06:00:40.1431887Z Selecting previously unselected package xfonts-scalable.
2026-12-23T06:00:40.1568052Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T06:00:40.1577108Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T06:00:40.2039023Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:00:40.2063091Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T06:00:40.2219385Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T06:00:40.2240880Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T06:00:40.2260536Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T06:00:40.2280981Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T06:00:40.2347181Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T06:00:40.2371665Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:00:40.2388605Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:00:40.2412070Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T06:00:40.2432012Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T06:00:40.2509900Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T06:00:40.2960475Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T06:00:40.3373160Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T06:00:40.3680523Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T06:00:40.3703211Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T06:00:40.3715725Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T06:00:41.1618096Z 
2026-12-23T06:00:41.1618867Z Running kernel seems to be up-to-date.
2026-12-23T06:00:41.1619210Z 
2026-12-23T06:00:41.1619704Z Restarting services...
2026-12-23T06:00:41.1711095Z 
2026-12-23T06:00:41.1711719Z Service restarts being deferred:
2026-12-23T06:00:41.1715108Z  systemctl restart hosted-compute-agent.service
2026-12-23T06:00:41.1715539Z 
2026-12-23T06:00:41.1716090Z No containers need to be restarted.
2026-12-23T06:00:41.1716421Z 
2026-12-23T06:00:41.1723122Z No user sessions are running outdated binaries.
2026-12-23T06:00:41.1723390Z 
2026-12-23T06:00:41.1723694Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T06:00:42.1129503Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T06:00:42.5580819Z |                                                                                |   0% of 207.9 MiB
2026-12-23T06:00:42.8459426Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T06:00:42.9440425Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T06:00:43.0215610Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T06:00:43.0865573Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T06:00:43.1534745Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T06:00:43.2311430Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T06:00:43.2989354Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T06:00:43.3649548Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T06:00:43.4351192Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T06:00:43.4966216Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T06:00:46.1520048Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T06:00:46.1523860Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T06:00:46.5433284Z |                                                                                |   0% of 2.2 MiB
2026-12-23T06:00:46.5767745Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T06:00:46.5902104Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T06:00:46.5992040Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T06:00:46.6023545Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T06:00:46.6049867Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T06:00:46.6113683Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T06:00:46.6131879Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T06:00:46.6147218Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T06:00:46.6166290Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T06:00:46.6183408Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T06:00:46.6789457Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T06:00:46.6793033Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T06:00:47.1308333Z |                                                                                |   0% of 131.6 MiB
2026-12-23T06:00:47.4288243Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T06:00:47.4931545Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T06:00:47.5614728Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T06:00:47.6157918Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T06:00:47.6716707Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T06:00:47.7182596Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T06:00:47.7658457Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T06:00:47.8139165Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T06:00:47.8602308Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T06:00:47.9022539Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T06:00:49.9199209Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T06:00:49.9435293Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T06:00:49.9435722Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T06:00:49.9471742Z shell: /usr/bin/bash -e {0}
2026-12-23T06:00:49.9472020Z ##[endgroup]
2026-12-23T06:00:49.9710963Z Reading package lists...
2026-12-23T06:00:50.1375770Z Building dependency tree...
2026-12-23T06:00:50.1382630Z Reading state information...
2026-12-23T06:00:50.2454756Z Solving dependencies...
2026-12-23T06:00:50.3285372Z The following additional packages will be installed:
2026-12-23T06:00:50.3291389Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T06:00:50.3297996Z Suggested packages:
2026-12-23T06:00:50.3298762Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T06:00:50.3299586Z   fonts-arphic-uming fonts-nanum
2026-12-23T06:00:50.3481913Z The following NEW packages will be installed:
2026-12-23T06:00:50.3488822Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T06:00:50.3699875Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T06:00:50.3700449Z Need to get 3607 kB of archives.
2026-12-23T06:00:50.3700960Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T06:00:50.3701539Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:00:50.3885724Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T06:00:50.4059354Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T06:00:50.4077457Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T06:00:50.4156747Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T06:00:50.6786784Z Fetched 3607 kB in 0s (60.4 MB/s)
2026-12-23T06:00:50.6994277Z Selecting previously unselected package poppler-data.
2026-12-23T06:00:50.7049945Z (Reading database ... 
2026-12-23T06:00:50.7050522Z (Reading database ... 5%
2026-12-23T06:00:50.7050953Z (Reading database ... 10%
2026-12-23T06:00:50.7051370Z (Reading database ... 15%
2026-12-23T06:00:50.7051767Z (Reading database ... 20%
2026-12-23T06:00:50.7052374Z (Reading database ... 25%
2026-12-23T06:00:50.7053391Z (Reading database ... 30%
2026-12-23T06:00:50.7053909Z (Reading database ... 35%
2026-12-23T06:00:50.7054406Z (Reading database ... 40%
2026-12-23T06:00:50.7054886Z (Reading database ... 45%
2026-12-23T06:00:50.7055359Z (Reading database ... 50%
2026-12-23T06:00:50.7081850Z (Reading database ... 55%
2026-12-23T06:00:50.7207004Z (Reading database ... 60%
2026-12-23T06:00:50.7229630Z (Reading database ... 65%
2026-12-23T06:00:50.7249224Z (Reading database ... 70%
2026-12-23T06:00:50.7270318Z (Reading database ... 75%
2026-12-23T06:00:50.7328245Z (Reading database ... 80%
2026-12-23T06:00:50.7485212Z (Reading database ... 85%
2026-12-23T06:00:50.7696564Z (Reading database ... 90%
2026-12-23T06:00:50.7791565Z (Reading database ... 95%
2026-12-23T06:00:50.7792121Z (Reading database ... 100%
2026-12-23T06:00:50.7793092Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T06:00:50.7833577Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T06:00:50.7844124Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T06:00:50.8991398Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T06:00:50.9129492Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T06:00:50.9145172Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T06:00:50.9411442Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T06:00:50.9548135Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T06:00:50.9558128Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T06:00:50.9937970Z Selecting previously unselected package poppler-utils.
2026-12-23T06:00:51.0074250Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T06:00:51.0081740Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T06:00:51.0594433Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T06:00:51.0621847Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T06:00:51.0699907Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T06:00:51.0725667Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T06:00:51.0755331Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T06:00:51.0886811Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T06:00:51.0903992Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T06:00:51.0919329Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T06:00:51.6642751Z 
2026-12-23T06:00:51.6643304Z Running kernel seems to be up-to-date.
2026-12-23T06:00:51.6643650Z 
2026-12-23T06:00:51.6643829Z Restarting services...
2026-12-23T06:00:51.6729541Z 
2026-12-23T06:00:51.6730219Z Service restarts being deferred:
2026-12-23T06:00:51.6730893Z  systemctl restart hosted-compute-agent.service
2026-12-23T06:00:51.6731301Z 
2026-12-23T06:00:51.6731561Z No containers need to be restarted.
2026-12-23T06:00:51.6731878Z 
2026-12-23T06:00:51.6732366Z No user sessions are running outdated binaries.
2026-12-23T06:00:51.6732758Z 
2026-12-23T06:00:51.6733070Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T06:00:52.5668410Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T06:00:52.5669046Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T06:00:52.5705774Z shell: /usr/bin/bash -e {0}
2026-12-23T06:00:52.5706032Z env:
2026-12-23T06:00:52.5706320Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T06:00:52.5706670Z ##[endgroup]
2026-12-23T06:00:52.6158726Z TAP version 13
2026-12-23T06:00:53.4229791Z # Subtest: Chromium renders approved coverage
2026-12-23T06:00:53.4237803Z ok 1 - Chromium renders approved coverage
2026-12-23T06:00:53.4239111Z   ---
2026-12-23T06:00:53.4239543Z   duration_ms: 344.266406
2026-12-23T06:00:53.4239989Z   type: 'test'
2026-12-23T06:00:53.4240355Z   ...
2026-12-23T06:00:53.7328739Z # Subtest: Chromium renders unavailable coverage
2026-12-23T06:00:53.7329738Z ok 2 - Chromium renders unavailable coverage
2026-12-23T06:00:53.7330453Z   ---
2026-12-23T06:00:53.7330938Z   duration_ms: 233.170458
2026-12-23T06:00:53.7331475Z   type: 'test'
2026-12-23T06:00:53.7331881Z   ...
2026-12-23T06:00:53.7334837Z # Subtest: financial report rejects foreign site
2026-12-23T06:00:53.7337807Z ok 3 - financial report rejects foreign site
2026-12-23T06:00:53.7339114Z   ---
2026-12-23T06:00:53.7339518Z   duration_ms: 39.983446
2026-12-23T06:00:53.7340197Z   type: 'test'
2026-12-23T06:00:53.7340649Z   ...
2026-12-23T06:00:55.6601565Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T06:00:55.6602977Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T06:00:55.6603762Z   ---
2026-12-23T06:00:55.6604123Z   duration_ms: 921.325931
2026-12-23T06:00:55.6604535Z   type: 'test'
2026-12-23T06:00:55.6604880Z   ...
2026-12-23T06:00:55.6609234Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T06:00:55.6610692Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T06:00:55.6623109Z   ---
2026-12-23T06:00:55.6623493Z   duration_ms: 1040.939213
2026-12-23T06:00:55.6623880Z   type: 'test'
2026-12-23T06:00:55.6624676Z   ...
2026-12-23T06:00:56.8815311Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T06:00:56.8816439Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T06:00:56.8822113Z   ---
2026-12-23T06:00:56.8822710Z   duration_ms: 1187.301395
2026-12-23T06:00:56.8823050Z   type: 'test'
2026-12-23T06:00:56.8823321Z   ...
2026-12-23T06:00:56.8823701Z # Subtest: evidence report rejects foreign scope
2026-12-23T06:00:56.8824229Z ok 7 - evidence report rejects foreign scope
2026-12-23T06:00:56.8824622Z   ---
2026-12-23T06:00:56.8824883Z   duration_ms: 37.115619
2026-12-23T06:00:56.8825214Z   type: 'test'
2026-12-23T06:00:56.8825477Z   ...
2026-12-23T06:00:59.5239616Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T06:00:59.5241191Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T06:00:59.5242001Z   ---
2026-12-23T06:00:59.5242764Z   duration_ms: 864.7835
2026-12-23T06:00:59.5243348Z   type: 'test'
2026-12-23T06:00:59.5243872Z   ...
2026-12-23T06:00:59.5244751Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T06:00:59.5246111Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T06:00:59.5247149Z   ---
2026-12-23T06:00:59.5247748Z   duration_ms: 938.727266
2026-12-23T06:00:59.5248437Z   type: 'test'
2026-12-23T06:00:59.5249043Z   ...
2026-12-23T06:00:59.5250016Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T06:00:59.5251334Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T06:00:59.5252590Z   ---
2026-12-23T06:00:59.5252998Z   duration_ms: 828.174126
2026-12-23T06:00:59.5253415Z   type: 'test'
2026-12-23T06:00:59.5253756Z   ...
2026-12-23T06:01:01.9343547Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T06:01:01.9345150Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T06:01:01.9345852Z   ---
2026-12-23T06:01:01.9346195Z   duration_ms: 2417.243698
2026-12-23T06:01:01.9346599Z   type: 'test'
2026-12-23T06:01:01.9346930Z   ...
2026-12-23T06:01:04.3444241Z # Subtest: live reserved Chromium accessibility runner reaches private PDF
2026-12-23T06:01:04.3447666Z ok 12 - live reserved Chromium accessibility runner reaches private PDF
2026-12-23T06:01:04.3448307Z   ---
2026-12-23T06:01:04.3448543Z   duration_ms: 2410.661777
2026-12-23T06:01:04.3448814Z   type: 'test'
2026-12-23T06:01:04.3449052Z   ...
2026-12-23T06:01:10.0831069Z # Subtest: live guarded Chromium performance runner to client PDF
2026-12-23T06:01:10.0832360Z ok 13 - live guarded Chromium performance runner to client PDF
2026-12-23T06:01:10.0833245Z   ---
2026-12-23T06:01:10.0833768Z   duration_ms: 5780.651516
2026-12-23T06:01:10.0834199Z   type: 'test'
2026-12-23T06:01:10.0834582Z   ...
2026-12-23T06:01:10.1007327Z 1..13
2026-12-23T06:01:10.1007888Z # tests 13
2026-12-23T06:01:10.1008431Z # suites 0
2026-12-23T06:01:10.1009052Z # pass 13
2026-12-23T06:01:10.1009646Z # fail 0
2026-12-23T06:01:10.1010296Z # cancelled 0
2026-12-23T06:01:10.1010855Z # skipped 0
2026-12-23T06:01:10.1011490Z # todo 0
2026-12-23T06:01:10.1012079Z # duration_ms 17496.702014
2026-12-23T06:01:10.1127556Z ##[group]Run actions/upload-artifact@v4
2026-12-23T06:01:10.1127856Z with:
2026-12-23T06:01:10.1128082Z   name: synthetic-financial-visual-proof
2026-12-23T06:01:10.1128391Z   path: /tmp/competitive-financial*
2026-12-23T06:01:10.1128685Z   retention-days: 1
2026-12-23T06:01:10.1128914Z   if-no-files-found: error
2026-12-23T06:01:10.1129155Z   compression-level: 6
2026-12-23T06:01:10.1129376Z   overwrite: false
2026-12-23T06:01:10.1129593Z   include-hidden-files: false
2026-12-23T06:01:10.1129839Z ##[endgroup]
2026-12-23T06:01:10.2873765Z (node:4760) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:01:10.2875252Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:01:10.2961784Z With the provided path, there will be 5 files uploaded
2026-12-23T06:01:10.2963403Z Artifact name is valid!
2026-12-23T06:01:10.2964239Z Root directory input is valid!
2026-12-23T06:01:10.5722483Z Beginning upload of artifact content to blob storage
2026-12-23T06:01:10.6121739Z (node:4760) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T06:01:10.8633244Z Uploaded bytes 413147
2026-12-23T06:01:10.9049520Z Finished uploading artifact content to blob storage!
2026-12-23T06:01:10.9050815Z SHA256 digest of uploaded artifact zip is e3024b2ce4ca0cd387d50965ab857484653772ca85e4acc8e3e5da074b0b45b6
2026-12-23T06:01:10.9051883Z Finalizing artifact upload
2026-12-23T06:01:11.3274797Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17633171131
2026-12-23T06:01:11.3276460Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 413147 bytes. Artifact ID is 17633171131
2026-12-23T06:01:11.3282712Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51261449653/artifacts/17633171131
2026-12-23T06:01:11.3420266Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T06:01:11.3420863Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T06:01:11.3457886Z shell: /usr/bin/bash -e {0}
2026-12-23T06:01:11.3458152Z ##[endgroup]
2026-12-23T06:01:11.3913626Z TAP version 13
2026-12-23T06:01:11.8205218Z # (node:4779) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:01:11.8206890Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:01:13.9860690Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T06:01:13.9869442Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T06:01:13.9871345Z   ---
2026-12-23T06:01:13.9871768Z   duration_ms: 2163.659068
2026-12-23T06:01:13.9872421Z   type: 'test'
2026-12-23T06:01:13.9872805Z   ...
2026-12-23T06:01:16.2087394Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T06:01:16.2088800Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T06:01:16.2089699Z   ---
2026-12-23T06:01:16.2090151Z   duration_ms: 2219.29674
2026-12-23T06:01:16.2090488Z   type: 'test'
2026-12-23T06:01:16.2090765Z   ...
2026-12-23T06:01:16.3628048Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T06:01:16.3629111Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T06:01:16.3631588Z   ---
2026-12-23T06:01:16.3631969Z   duration_ms: 161.116736
2026-12-23T06:01:16.3632571Z   type: 'test'
2026-12-23T06:01:16.3632852Z   ...
2026-12-23T06:01:16.4970160Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T06:01:16.4973376Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T06:01:16.4974299Z   ---
2026-12-23T06:01:16.4974914Z   duration_ms: 134.376308
2026-12-23T06:01:16.4975407Z   type: 'test'
2026-12-23T06:01:16.4975780Z   ...
2026-12-23T06:01:16.6312607Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T06:01:16.6314549Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T06:01:16.6315247Z   ---
2026-12-23T06:01:16.6315664Z   duration_ms: 134.255111
2026-12-23T06:01:16.6316130Z   type: 'test'
2026-12-23T06:01:16.6316573Z   ...
2026-12-23T06:01:16.7509171Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T06:01:16.7510922Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T06:01:16.7511640Z   ---
2026-12-23T06:01:16.7512502Z   duration_ms: 119.220178
2026-12-23T06:01:16.7513019Z   type: 'test'
2026-12-23T06:01:16.7513402Z   ...
2026-12-23T06:01:16.8906715Z # Subtest: Chromium adapter generic unknown
2026-12-23T06:01:16.8907900Z ok 7 - Chromium adapter generic unknown
2026-12-23T06:01:16.8908670Z   ---
2026-12-23T06:01:16.8909568Z   duration_ms: 139.057237
2026-12-23T06:01:16.8910177Z   type: 'test'
2026-12-23T06:01:16.8910704Z   ...
2026-12-23T06:01:17.0253938Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T06:01:17.0255108Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T06:01:17.0255975Z   ---
2026-12-23T06:01:17.0256377Z   duration_ms: 133.780915
2026-12-23T06:01:17.0256760Z   type: 'test'
2026-12-23T06:01:17.0257104Z   ...
2026-12-23T06:01:17.2438626Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T06:01:17.2439768Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T06:01:17.2441207Z   ---
2026-12-23T06:01:17.2441479Z   duration_ms: 219.587479
2026-12-23T06:01:17.2441750Z   type: 'test'
2026-12-23T06:01:17.2441980Z   ...
2026-12-23T06:01:17.4546287Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T06:01:17.4547716Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T06:01:17.4548490Z   ---
2026-12-23T06:01:17.4548870Z   duration_ms: 210.613247
2026-12-23T06:01:17.4549255Z   type: 'test'
2026-12-23T06:01:17.4549593Z   ...
2026-12-23T06:01:17.6556470Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T06:01:17.6557615Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T06:01:17.6558267Z   ---
2026-12-23T06:01:17.6558622Z   duration_ms: 201.062573
2026-12-23T06:01:17.6559036Z   type: 'test'
2026-12-23T06:01:17.6559395Z   ...
2026-12-23T06:01:17.8663834Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T06:01:17.8665309Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T06:01:17.8666340Z   ---
2026-12-23T06:01:17.8667044Z   duration_ms: 210.781129
2026-12-23T06:01:17.8668542Z   type: 'test'
2026-12-23T06:01:17.8669225Z   ...
2026-12-23T06:01:18.0724672Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T06:01:18.0752299Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T06:01:18.0759304Z   ---
2026-12-23T06:01:18.0759970Z   duration_ms: 199.298884
2026-12-23T06:01:18.0760619Z   type: 'test'
2026-12-23T06:01:18.0761194Z   ...
2026-12-23T06:01:18.0762547Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T06:01:18.0763907Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T06:01:18.0764815Z   ---
2026-12-23T06:01:18.0765371Z   duration_ms: 0.886725
2026-12-23T06:01:18.0765980Z   type: 'test'
2026-12-23T06:01:18.0766532Z   ...
2026-12-23T06:01:18.0767240Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T06:01:18.0767943Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T06:01:18.0768984Z   ---
2026-12-23T06:01:18.0769551Z   duration_ms: 0.218748
2026-12-23T06:01:18.0770163Z   type: 'test'
2026-12-23T06:01:18.0770709Z   ...
2026-12-23T06:01:18.0771512Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T06:01:18.0772781Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T06:01:18.0773576Z   ---
2026-12-23T06:01:18.0774122Z   duration_ms: 0.22483
2026-12-23T06:01:18.0774722Z   type: 'test'
2026-12-23T06:01:18.0775277Z   ...
2026-12-23T06:01:18.0776217Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T06:01:18.0777524Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T06:01:18.0778424Z   ---
2026-12-23T06:01:18.0778963Z   duration_ms: 0.997152
2026-12-23T06:01:18.0779573Z   type: 'test'
2026-12-23T06:01:18.0780115Z   ...
2026-12-23T06:01:18.0780994Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T06:01:18.0782359Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T06:01:18.0783220Z   ---
2026-12-23T06:01:18.0783770Z   duration_ms: 0.189714
2026-12-23T06:01:18.0784380Z   type: 'test'
2026-12-23T06:01:18.0785221Z   ...
2026-12-23T06:01:18.0786087Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T06:01:18.0787153Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T06:01:18.0787952Z   ---
2026-12-23T06:01:18.0788509Z   duration_ms: 0.209942
2026-12-23T06:01:18.0789117Z   type: 'test'
2026-12-23T06:01:18.0789667Z   ...
2026-12-23T06:01:21.4010836Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T06:01:21.4015198Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T06:01:21.4016043Z   ---
2026-12-23T06:01:21.4016403Z   duration_ms: 3329.01314
2026-12-23T06:01:21.4016818Z   type: 'test'
2026-12-23T06:01:21.4017172Z   ...
2026-12-23T06:01:24.0423291Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T06:01:24.0425538Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T06:01:24.0426621Z   ---
2026-12-23T06:01:24.0427138Z   duration_ms: 2640.854571
2026-12-23T06:01:24.0427586Z   type: 'test'
2026-12-23T06:01:24.0427947Z   ...
2026-12-23T06:01:24.0428603Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T06:01:24.0430686Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T06:01:24.0431318Z   ---
2026-12-23T06:01:24.0431672Z   duration_ms: 0.553763
2026-12-23T06:01:24.0432093Z   type: 'test'
2026-12-23T06:01:24.0432667Z   ...
2026-12-23T06:01:26.7036109Z # Subtest: functional guarded platform fixture generic
2026-12-23T06:01:26.7037552Z ok 23 - functional guarded platform fixture generic
2026-12-23T06:01:26.7038316Z   ---
2026-12-23T06:01:26.7038562Z   duration_ms: 2661.350274
2026-12-23T06:01:26.7038843Z   type: 'test'
2026-12-23T06:01:26.7039079Z   ...
2026-12-23T06:01:29.3746198Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T06:01:29.3747916Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T06:01:29.3748472Z   ---
2026-12-23T06:01:29.3748911Z   duration_ms: 2670.526258
2026-12-23T06:01:29.3749477Z   type: 'test'
2026-12-23T06:01:29.3749850Z   ...
2026-12-23T06:01:32.0337855Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T06:01:32.0338828Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T06:01:32.0339405Z   ---
2026-12-23T06:01:32.0339772Z   duration_ms: 2658.835626
2026-12-23T06:01:32.0340202Z   type: 'test'
2026-12-23T06:01:32.0340552Z   ...
2026-12-23T06:01:34.6699407Z # Subtest: functional guarded platform fixture Magento
2026-12-23T06:01:34.6700948Z ok 26 - functional guarded platform fixture Magento
2026-12-23T06:01:34.6703201Z   ---
2026-12-23T06:01:34.6703625Z   duration_ms: 2636.375644
2026-12-23T06:01:34.6704092Z   type: 'test'
2026-12-23T06:01:34.6704446Z   ...
2026-12-23T06:01:37.3291363Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T06:01:37.3294252Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T06:01:37.3295004Z   ---
2026-12-23T06:01:37.3303095Z   duration_ms: 2650.238703
2026-12-23T06:01:37.3303636Z   type: 'test'
2026-12-23T06:01:37.3304068Z   ...
2026-12-23T06:01:37.3304737Z # Subtest: financial threshold boundaries after discount
2026-12-23T06:01:37.3305686Z ok 28 - financial threshold boundaries after discount
2026-12-23T06:01:37.3306328Z   ---
2026-12-23T06:01:37.3306748Z   duration_ms: 0.603496
2026-12-23T06:01:37.3307222Z   type: 'test'
2026-12-23T06:01:37.3307514Z   ...
2026-12-23T06:01:37.3313601Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T06:01:37.3316550Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T06:01:37.3316960Z   ---
2026-12-23T06:01:37.3317193Z   duration_ms: 0.298738
2026-12-23T06:01:37.3317439Z   type: 'test'
2026-12-23T06:01:37.3317649Z   ...
2026-12-23T06:01:37.3318034Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T06:01:37.3318575Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T06:01:37.3319204Z   ---
2026-12-23T06:01:37.3319422Z   duration_ms: 0.267079
2026-12-23T06:01:37.3319659Z   type: 'test'
2026-12-23T06:01:37.3319862Z   ...
2026-12-23T06:01:37.3320229Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T06:01:37.3320726Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T06:01:37.3321051Z   ---
2026-12-23T06:01:37.3321248Z   duration_ms: 0.185236
2026-12-23T06:01:37.3321487Z   type: 'test'
2026-12-23T06:01:37.3321701Z   ...
2026-12-23T06:01:37.5594057Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T06:01:37.5595296Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T06:01:37.5596145Z   ---
2026-12-23T06:01:37.5596660Z   duration_ms: 237.615581
2026-12-23T06:01:37.5597234Z   type: 'test'
2026-12-23T06:01:37.5597721Z   ...
2026-12-23T06:01:38.9079329Z # Subtest: guarded selector recovery approved
2026-12-23T06:01:38.9082468Z ok 33 - guarded selector recovery approved
2026-12-23T06:01:38.9084182Z   ---
2026-12-23T06:01:38.9084567Z   duration_ms: 1348.679602
2026-12-23T06:01:38.9085004Z   type: 'test'
2026-12-23T06:01:38.9085276Z   ...
2026-12-23T06:01:40.2028786Z # Subtest: guarded selector recovery missing
2026-12-23T06:01:40.2029761Z ok 34 - guarded selector recovery missing
2026-12-23T06:01:40.2030534Z   ---
2026-12-23T06:01:40.2031045Z   duration_ms: 1295.051521
2026-12-23T06:01:40.2031619Z   type: 'test'
2026-12-23T06:01:40.2032108Z   ...
2026-12-23T06:01:41.5026078Z # Subtest: guarded selector recovery wrong-path
2026-12-23T06:01:41.5027061Z ok 35 - guarded selector recovery wrong-path
2026-12-23T06:01:41.5027718Z   ---
2026-12-23T06:01:41.5028089Z   duration_ms: 1298.005361
2026-12-23T06:01:41.5028515Z   type: 'test'
2026-12-23T06:01:41.5028776Z   ...
2026-12-23T06:01:42.8283739Z # Subtest: guarded selector recovery ambiguous
2026-12-23T06:01:42.8285235Z ok 36 - guarded selector recovery ambiguous
2026-12-23T06:01:42.8285804Z   ---
2026-12-23T06:01:42.8286283Z   duration_ms: 1327.015805
2026-12-23T06:01:42.8286799Z   type: 'test'
2026-12-23T06:01:42.8287221Z   ...
2026-12-23T06:01:44.1354261Z # Subtest: guarded selector recovery wrong-target
2026-12-23T06:01:44.1355406Z ok 37 - guarded selector recovery wrong-target
2026-12-23T06:01:44.1355947Z   ---
2026-12-23T06:01:44.1356256Z   duration_ms: 1306.993289
2026-12-23T06:01:44.1356634Z   type: 'test'
2026-12-23T06:01:44.1356998Z   ...
2026-12-23T06:01:45.8671280Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T06:01:45.8672758Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T06:01:45.8673618Z   ---
2026-12-23T06:01:45.8674208Z   duration_ms: 1628.672972
2026-12-23T06:01:45.8674846Z   type: 'test'
2026-12-23T06:01:45.8675459Z   ...
2026-12-23T06:01:46.3965724Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T06:01:46.3967313Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T06:01:46.3968184Z   ---
2026-12-23T06:01:46.3968598Z   duration_ms: 635.821922
2026-12-23T06:01:46.3969064Z   type: 'test'
2026-12-23T06:01:46.3969455Z   ...
2026-12-23T06:01:46.4163717Z 1..39
2026-12-23T06:01:46.4164225Z # tests 39
2026-12-23T06:01:46.4164867Z # suites 0
2026-12-23T06:01:46.4165455Z # pass 39
2026-12-23T06:01:46.4166100Z # fail 0
2026-12-23T06:01:46.4166718Z # cancelled 0
2026-12-23T06:01:46.4167272Z # skipped 0
2026-12-23T06:01:46.4167835Z # todo 0
2026-12-23T06:01:46.4168494Z # duration_ms 35037.973855
2026-12-23T06:01:46.4255885Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T06:01:46.4256354Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T06:01:46.4292144Z shell: /usr/bin/bash -e {0}
2026-12-23T06:01:46.4292638Z ##[endgroup]
2026-12-23T06:01:46.4743064Z TAP version 13
2026-12-23T06:01:46.9451491Z # (node:7441) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:01:46.9454631Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:01:46.9593044Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T06:01:46.9601533Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T06:01:46.9602520Z   ---
2026-12-23T06:01:46.9612960Z   duration_ms: 11.828185
2026-12-23T06:01:46.9613478Z   type: 'test'
2026-12-23T06:01:46.9613901Z   ...
2026-12-23T06:01:46.9614801Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T06:01:46.9616036Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T06:01:46.9616816Z   ---
2026-12-23T06:01:46.9617231Z   duration_ms: 1.370798
2026-12-23T06:01:46.9617706Z   type: 'test'
2026-12-23T06:01:46.9618115Z   ...
2026-12-23T06:01:46.9618733Z # Subtest: timeout before commit permits safe retry
2026-12-23T06:01:46.9619583Z ok 3 - timeout before commit permits safe retry
2026-12-23T06:01:46.9620213Z   ---
2026-12-23T06:01:46.9620626Z   duration_ms: 1.149264
2026-12-23T06:01:46.9621090Z   type: 'test'
2026-12-23T06:01:46.9621500Z   ...
2026-12-23T06:01:46.9625179Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T06:01:46.9627144Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T06:01:46.9627752Z   ---
2026-12-23T06:01:46.9643133Z   duration_ms: 0.162964
2026-12-23T06:01:46.9646861Z   type: 'test'
2026-12-23T06:01:46.9647227Z   ...
2026-12-23T06:01:46.9647898Z # Subtest: decline and cancellation never create orders
2026-12-23T06:01:46.9650246Z ok 5 - decline and cancellation never create orders
2026-12-23T06:01:46.9650606Z   ---
2026-12-23T06:01:46.9650974Z   duration_ms: 0.270785
2026-12-23T06:01:46.9651401Z   type: 'test'
2026-12-23T06:01:46.9651692Z   ...
2026-12-23T06:01:46.9652124Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T06:01:46.9653396Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T06:01:46.9654085Z   ---
2026-12-23T06:01:46.9654445Z   duration_ms: 8.824599
2026-12-23T06:01:46.9654853Z   type: 'test'
2026-12-23T06:01:46.9655202Z   ...
2026-12-23T06:01:47.4974517Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T06:01:47.4975745Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T06:01:47.4976439Z   ---
2026-12-23T06:01:47.4976778Z   duration_ms: 955.143512
2026-12-23T06:01:47.4977048Z   type: 'test'
2026-12-23T06:01:47.4977264Z   ...
2026-12-23T06:01:47.5202348Z 1..7
2026-12-23T06:01:47.5203049Z # tests 7
2026-12-23T06:01:47.5203467Z # suites 0
2026-12-23T06:01:47.5203848Z # pass 7
2026-12-23T06:01:47.5204386Z # fail 0
2026-12-23T06:01:47.5204956Z # cancelled 0
2026-12-23T06:01:47.5205486Z # skipped 0
2026-12-23T06:01:47.5206107Z # todo 0
2026-12-23T06:01:47.5206699Z # duration_ms 1057.82569
2026-12-23T06:01:47.5289697Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T06:01:47.5290118Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T06:01:47.5326777Z shell: /usr/bin/bash -e {0}
2026-12-23T06:01:47.5327060Z ##[endgroup]
2026-12-23T06:01:47.6014882Z (node:7522) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:01:47.6015732Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:01:48.4219120Z 
2026-12-23T06:01:48.4219766Z Running 16 tests using 2 workers
2026-12-23T06:01:48.4221129Z 
2026-12-23T06:01:48.9420829Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (58ms)
2026-12-23T06:01:48.9423068Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (53ms)
2026-12-23T06:01:48.9785511Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (28ms)
2026-12-23T06:01:48.9821666Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (27ms)
2026-12-23T06:01:49.0051614Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (19ms)
2026-12-23T06:01:49.0133920Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (19ms)
2026-12-23T06:01:49.0292470Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (19ms)
2026-12-23T06:01:49.0342474Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (14ms)
2026-12-23T06:01:49.0582972Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (22ms)
2026-12-23T06:01:49.5925057Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (475ms)
2026-12-23T06:01:49.6246441Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (461ms)
2026-12-23T06:01:49.9825308Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (386ms)
2026-12-23T06:01:50.1624259Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (527ms)
2026-12-23T06:01:50.4423952Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (451ms)
2026-12-23T06:01:50.6119816Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (434ms)
2026-12-23T06:01:50.7272919Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (279ms)
2026-12-23T06:01:50.7824907Z 
2026-12-23T06:01:50.7829956Z   16 passed (2.5s)
2026-12-23T06:01:51.3677429Z 
2026-12-23T06:01:51.3678393Z Running 16 tests using 2 workers
2026-12-23T06:01:51.3679843Z 
2026-12-23T06:01:51.9168507Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (50ms)
2026-12-23T06:01:51.9471528Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (22ms)
2026-12-23T06:01:51.9880934Z   ✘   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (84ms)
2026-12-23T06:01:52.0159251Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (39ms)
2026-12-23T06:01:52.5964209Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (74ms)
2026-12-23T06:01:52.6220880Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (69ms)
2026-12-23T06:01:53.1424818Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (50ms)
2026-12-23T06:01:53.2117458Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (78ms)
2026-12-23T06:01:53.2249856Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (45ms)
2026-12-23T06:01:54.3894174Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (546ms)
2026-12-23T06:01:54.3908187Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (579ms)
2026-12-23T06:01:54.8202069Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (423ms)
2026-12-23T06:01:55.0118772Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (533ms)
2026-12-23T06:01:55.2194385Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (393ms)
2026-12-23T06:01:55.6708665Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (354ms)
2026-12-23T06:01:56.1110767Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (431ms)
2026-12-23T06:01:56.1768418Z 
2026-12-23T06:01:56.1774554Z 
2026-12-23T06:01:56.1783307Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T06:01:56.1784149Z 
2026-12-23T06:01:56.1784414Z     Error: API-TYPE price
2026-12-23T06:01:56.1784730Z 
2026-12-23T06:01:56.1785148Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T06:01:56.1785612Z 
2026-12-23T06:01:56.1785802Z     Expected: "number"
2026-12-23T06:01:56.1786677Z     Received: "string"
2026-12-23T06:01:56.1786950Z 
2026-12-23T06:01:56.1787256Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T06:01:56.1788086Z       38 |             const value=field(body,check.path);
2026-12-23T06:01:56.1789536Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T06:01:56.1791136Z          |                                                                                                                                            ^
2026-12-23T06:01:56.1792713Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T06:01:56.1793707Z       41 |           }
2026-12-23T06:01:56.1794150Z       42 |         }
2026-12-23T06:01:56.1795117Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-F9Tsjv/tests/api.spec.ts:39:140
2026-12-23T06:01:56.1795930Z 
2026-12-23T06:01:56.1796137Z     Error: API-VALUE price
2026-12-23T06:01:56.1796453Z 
2026-12-23T06:01:56.1796803Z     expect(received).toEqual(expected) // deep equality
2026-12-23T06:01:56.1797252Z 
2026-12-23T06:01:56.1797460Z     Expected: 1200
2026-12-23T06:01:56.1797934Z     Received: "1200"
2026-12-23T06:01:56.1798207Z 
2026-12-23T06:01:56.1798537Z       38 |             const value=field(body,check.path);
2026-12-23T06:01:56.1799608Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T06:01:56.1800584Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T06:01:56.1801241Z          |                                                                                             ^
2026-12-23T06:01:56.1801595Z       41 |           }
2026-12-23T06:01:56.1801834Z       42 |         }
2026-12-23T06:01:56.1802947Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T06:01:56.1804025Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-F9Tsjv/tests/api.spec.ts:40:93
2026-12-23T06:01:56.1804443Z 
2026-12-23T06:01:56.1805275Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T06:01:56.1805693Z 
2026-12-23T06:01:56.1806113Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:01:56.1807238Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T06:01:56.1808050Z     Usage:
2026-12-23T06:01:56.1808260Z 
2026-12-23T06:01:56.1809538Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T06:01:56.1810224Z 
2026-12-23T06:01:56.1810621Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:01:56.1810918Z 
2026-12-23T06:01:56.1811377Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T06:01:56.1811741Z 
2026-12-23T06:01:56.1811856Z     Error: API-CONTENT-TYPE
2026-12-23T06:01:56.1812027Z 
2026-12-23T06:01:56.1812429Z     expect(received).toMatch(expected)
2026-12-23T06:01:56.1812667Z 
2026-12-23T06:01:56.1812879Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T06:01:56.1813282Z     Received string:  "application/json-seq"
2026-12-23T06:01:56.1813492Z 
2026-12-23T06:01:56.1813668Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T06:01:56.1814155Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T06:01:56.1814821Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T06:01:56.1815360Z          |                                                 ^
2026-12-23T06:01:56.1815858Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T06:01:56.1816507Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T06:01:56.1817031Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T06:01:56.1817610Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-F9Tsjv/tests/api.spec.ts:34:49
2026-12-23T06:01:56.1818046Z 
2026-12-23T06:01:56.1818523Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T06:01:56.1818944Z 
2026-12-23T06:01:56.1819362Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:01:56.1820061Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:01:56.1820497Z     Usage:
2026-12-23T06:01:56.1820608Z 
2026-12-23T06:01:56.1821076Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:01:56.1821513Z 
2026-12-23T06:01:56.1821857Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:01:56.1822329Z 
2026-12-23T06:01:56.1822775Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T06:01:56.1823138Z 
2026-12-23T06:01:56.1823276Z     Error: API-HEADER X-Stock-Version
2026-12-23T06:01:56.1823473Z 
2026-12-23T06:01:56.1823641Z     expect(received).toContain(expected) // indexOf
2026-12-23T06:01:56.1823862Z 
2026-12-23T06:01:56.1823972Z     Expected substring: "v2"
2026-12-23T06:01:56.1824272Z     Received string:    "v1"
2026-12-23T06:01:56.1824439Z 
2026-12-23T06:01:56.1824792Z       27 |         const headers = r.headers();
2026-12-23T06:01:56.1825231Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T06:01:56.1825790Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T06:01:56.1826299Z          |                                                                    ^
2026-12-23T06:01:56.1826614Z       30 |         }
2026-12-23T06:01:56.1827064Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T06:01:56.1827573Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T06:01:56.1828152Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-F9Tsjv/tests/api.spec.ts:29:68
2026-12-23T06:01:56.1828635Z 
2026-12-23T06:01:56.1829098Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T06:01:56.1829726Z 
2026-12-23T06:01:56.1830218Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:01:56.1831237Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T06:01:56.1831847Z     Usage:
2026-12-23T06:01:56.1842954Z 
2026-12-23T06:01:56.1843553Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T06:01:56.1844018Z 
2026-12-23T06:01:56.1844393Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:01:56.1844703Z 
2026-12-23T06:01:56.1845124Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T06:01:56.1845489Z 
2026-12-23T06:01:56.1845594Z     Error: API-STATUS
2026-12-23T06:01:56.1845754Z 
2026-12-23T06:01:56.1845957Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T06:01:56.1846209Z 
2026-12-23T06:01:56.1846308Z     Expected: 204
2026-12-23T06:01:56.1846563Z     Received: 200
2026-12-23T06:01:56.1846698Z 
2026-12-23T06:01:56.1846914Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T06:01:56.1847237Z       24 |         }
2026-12-23T06:01:56.1847588Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T06:01:56.1848010Z          |                                          ^
2026-12-23T06:01:56.1848618Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T06:01:56.1849147Z       27 |         const headers = r.headers();
2026-12-23T06:01:56.1849560Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T06:01:56.1850177Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-F9Tsjv/tests/api.spec.ts:25:42
2026-12-23T06:01:56.1850579Z 
2026-12-23T06:01:56.1851008Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T06:01:56.1851408Z 
2026-12-23T06:01:56.1851866Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:01:56.1852865Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T06:01:56.1853276Z     Usage:
2026-12-23T06:01:56.1853392Z 
2026-12-23T06:01:56.1853829Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T06:01:56.1854235Z 
2026-12-23T06:01:56.1854576Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:01:56.1854867Z 
2026-12-23T06:01:56.1855273Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T06:01:56.1855644Z 
2026-12-23T06:01:56.1855754Z     Error: API-JSON-PARSE
2026-12-23T06:01:56.1855919Z 
2026-12-23T06:01:56.1856198Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T06:01:56.1857069Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T06:01:56.1857860Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T06:01:56.1858357Z          |                                                           ^
2026-12-23T06:01:56.1858900Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T06:01:56.1859424Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T06:01:56.1859815Z       38 |             const value=field(body,check.path);
2026-12-23T06:01:56.1860404Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-F9Tsjv/tests/api.spec.ts:35:59
2026-12-23T06:01:56.1861148Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-F9Tsjv/tests/api.spec.ts:35:24
2026-12-23T06:01:56.1861530Z 
2026-12-23T06:01:56.1861974Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T06:01:56.1862993Z 
2026-12-23T06:01:56.1863471Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:01:56.1864201Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T06:01:56.1864621Z     Usage:
2026-12-23T06:01:56.1864739Z 
2026-12-23T06:01:56.1865196Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T06:01:56.1865609Z 
2026-12-23T06:01:56.1865957Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:01:56.1866256Z 
2026-12-23T06:01:56.1866659Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T06:01:56.1867023Z 
2026-12-23T06:01:56.1867127Z     Error: API-STATUS
2026-12-23T06:01:56.1867282Z 
2026-12-23T06:01:56.1867475Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T06:01:56.1867751Z 
2026-12-23T06:01:56.1867851Z     Expected: 404
2026-12-23T06:01:56.1868075Z     Received: 403
2026-12-23T06:01:56.1868214Z 
2026-12-23T06:01:56.1868409Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T06:01:56.1868717Z       24 |         }
2026-12-23T06:01:56.1869070Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T06:01:56.1869472Z          |                                          ^
2026-12-23T06:01:56.1870071Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T06:01:56.1870571Z       27 |         const headers = r.headers();
2026-12-23T06:01:56.1870974Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T06:01:56.1871591Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-F9Tsjv/tests/api.spec.ts:25:42
2026-12-23T06:01:56.1871985Z 
2026-12-23T06:01:56.1873071Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T06:01:56.1873594Z 
2026-12-23T06:01:56.1874043Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:01:56.1874751Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T06:01:56.1875183Z     Usage:
2026-12-23T06:01:56.1875301Z 
2026-12-23T06:01:56.1875773Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T06:01:56.1876206Z 
2026-12-23T06:01:56.1876555Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:01:56.1876845Z 
2026-12-23T06:01:56.1877251Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T06:01:56.1877617Z 
2026-12-23T06:01:56.1877751Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T06:01:56.1877929Z 
2026-12-23T06:01:56.1878089Z     expect(received).toHaveLength(expected)
2026-12-23T06:01:56.1878304Z 
2026-12-23T06:01:56.1878406Z     Expected length: 1
2026-12-23T06:01:56.1878791Z     Received length: 2
2026-12-23T06:01:56.1879221Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T06:01:56.1879562Z 
2026-12-23T06:01:56.1879706Z       40 |         const body=await r.json();
2026-12-23T06:01:56.1880122Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T06:01:56.1880656Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T06:01:56.1881130Z          |                                                   ^
2026-12-23T06:01:56.1881841Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T06:01:56.1882825Z       44 |       });
2026-12-23T06:01:56.1883055Z       45 |     }
2026-12-23T06:01:56.1883778Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-F9Tsjv/tests/sandbox.spec.ts:42:51
2026-12-23T06:01:56.1884205Z 
2026-12-23T06:01:56.1884682Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T06:01:56.1885484Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T06:01:56.1886225Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:01:56.1886516Z 
2026-12-23T06:01:56.1886895Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T06:01:56.1887596Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T06:01:56.1888328Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:01:56.1888610Z 
2026-12-23T06:01:56.1889268Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T06:01:56.1889719Z 
2026-12-23T06:01:56.1890116Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:01:56.1890850Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T06:01:56.1891298Z     Usage:
2026-12-23T06:01:56.1891420Z 
2026-12-23T06:01:56.1891920Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T06:01:56.1892651Z 
2026-12-23T06:01:56.1893021Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:01:56.1893313Z 
2026-12-23T06:01:56.1893722Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T06:01:56.1894088Z 
2026-12-23T06:01:56.1894223Z     Error: CRM-RECEIPT-MISSING
2026-12-23T06:01:56.1894397Z 
2026-12-23T06:01:56.1894599Z     expect(received).toEqual(expected) // deep equality
2026-12-23T06:01:56.1894840Z 
2026-12-23T06:01:56.1894939Z     - Expected  - 6
2026-12-23T06:01:56.1895334Z     + Received  + 1
2026-12-23T06:01:56.1895458Z 
2026-12-23T06:01:56.1895553Z     - Array [
2026-12-23T06:01:56.1895772Z     -   Object {
2026-12-23T06:01:56.1896035Z     -     "email": "qa@example.invalid",
2026-12-23T06:01:56.1896395Z     -     "message": "Synthetic QA fixture message",
2026-12-23T06:01:56.1896700Z     -   },
2026-12-23T06:01:56.1896894Z     - ]
2026-12-23T06:01:56.1897091Z     + Array []
2026-12-23T06:01:56.1897212Z 
2026-12-23T06:01:56.1897417Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T06:01:56.1897800Z       72 |       const body=await r.json();
2026-12-23T06:01:56.1898479Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T06:01:56.1899141Z          |                                                   ^
2026-12-23T06:01:56.1899449Z       74 |     });
2026-12-23T06:01:56.1899659Z       75 |   });
2026-12-23T06:01:56.1899861Z       76 | }
2026-12-23T06:01:56.1900360Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-F9Tsjv/tests/sandbox.spec.ts:73:51
2026-12-23T06:01:56.1900781Z 
2026-12-23T06:01:56.1901194Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T06:01:56.1901921Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T06:01:56.1902909Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:01:56.1903200Z 
2026-12-23T06:01:56.1903582Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T06:01:56.1904253Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T06:01:56.1904953Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:01:56.1905240Z 
2026-12-23T06:01:56.1905667Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T06:01:56.1906094Z 
2026-12-23T06:01:56.1906486Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:01:56.1907169Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T06:01:56.1907586Z     Usage:
2026-12-23T06:01:56.1907705Z 
2026-12-23T06:01:56.1908170Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T06:01:56.1908603Z 
2026-12-23T06:01:56.1908945Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:01:56.1909240Z 
2026-12-23T06:01:56.1909327Z   8 failed
2026-12-23T06:01:56.1909833Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T06:01:56.1910720Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T06:01:56.1911589Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T06:01:56.1912537Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T06:01:56.1913281Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T06:01:56.1914028Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T06:01:56.1914801Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T06:01:56.1915561Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T06:01:56.1916061Z   8 passed (4.9s)
2026-12-23T06:01:56.7703302Z 
2026-12-23T06:01:56.7704177Z Running 16 tests using 2 workers
2026-12-23T06:01:56.7705044Z 
2026-12-23T06:01:57.3092995Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (60ms)
2026-12-23T06:01:57.3394192Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (54ms)
2026-12-23T06:01:57.3458859Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (30ms)
2026-12-23T06:01:57.3934144Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (31ms)
2026-12-23T06:01:57.4105841Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (11ms)
2026-12-23T06:01:57.4135072Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (46ms)
2026-12-23T06:01:57.4347478Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (19ms)
2026-12-23T06:01:57.4584136Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (17ms)
2026-12-23T06:01:57.9178927Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (367ms)
2026-12-23T06:01:58.2024581Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (70ms)
2026-12-23T06:01:58.2628285Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (335ms)
2026-12-23T06:01:58.7252099Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (438ms)
2026-12-23T06:01:58.7910060Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (513ms)
2026-12-23T06:01:59.1609926Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (428ms)
2026-12-23T06:01:59.2154234Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (417ms)
2026-12-23T06:01:59.4220768Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (256ms)
2026-12-23T06:01:59.4869297Z 
2026-12-23T06:01:59.4874502Z 
2026-12-23T06:01:59.4882009Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T06:01:59.4883313Z 
2026-12-23T06:01:59.4883491Z     Error: API-VALUE items
2026-12-23T06:01:59.4883719Z 
2026-12-23T06:01:59.4884061Z     expect(received).toEqual(expected) // deep equality
2026-12-23T06:01:59.4884452Z 
2026-12-23T06:01:59.4884584Z     - Expected  - 1
2026-12-23T06:01:59.4884885Z     + Received  + 1
2026-12-23T06:01:59.4885159Z 
2026-12-23T06:01:59.4885349Z       Array [
2026-12-23T06:01:59.4885708Z         Object {
2026-12-23T06:01:59.4886161Z           "page": 2,
2026-12-23T06:01:59.4886616Z     -     "sku": "T44",
2026-12-23T06:01:59.4886925Z     +     "sku": "T43",
2026-12-23T06:01:59.4887212Z         },
2026-12-23T06:01:59.4887467Z       ]
2026-12-23T06:01:59.4887613Z 
2026-12-23T06:01:59.4887838Z       38 |             const value=field(body,check.path);
2026-12-23T06:01:59.4888873Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T06:01:59.4890135Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T06:01:59.4891006Z          |                                                                                             ^
2026-12-23T06:01:59.4891453Z       41 |           }
2026-12-23T06:01:59.4891696Z       42 |         }
2026-12-23T06:01:59.4893406Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T06:01:59.4895035Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-F9Tsjv/tests/api.spec.ts:40:93
2026-12-23T06:01:59.4895651Z 
2026-12-23T06:01:59.4896247Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T06:01:59.4896839Z 
2026-12-23T06:01:59.4897280Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:01:59.4898053Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:01:59.4898515Z     Usage:
2026-12-23T06:01:59.4898639Z 
2026-12-23T06:01:59.4899140Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:01:59.4899616Z 
2026-12-23T06:01:59.4899986Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:01:59.4900290Z 
2026-12-23T06:01:59.4900388Z   1 failed
2026-12-23T06:01:59.4900922Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T06:01:59.4901424Z   15 passed (2.8s)
2026-12-23T06:01:59.5025613Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T06:01:59.5179547Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T06:01:59.5180507Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T06:01:59.5233306Z shell: /usr/bin/bash -e {0}
2026-12-23T06:01:59.5233775Z ##[endgroup]
2026-12-23T06:01:59.5689330Z TAP version 13
2026-12-23T06:01:59.6085048Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T06:01:59.6090380Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T06:01:59.6092991Z   ---
2026-12-23T06:01:59.6094990Z   duration_ms: 1.104021
2026-12-23T06:01:59.6095451Z   type: 'test'
2026-12-23T06:01:59.6095839Z   ...
2026-12-23T06:01:59.6100571Z # Subtest: API-VALUE price
2026-12-23T06:01:59.6101248Z ok 2 - API-VALUE price
2026-12-23T06:01:59.6101850Z   ---
2026-12-23T06:01:59.6102574Z   duration_ms: 0.464407
2026-12-23T06:01:59.6103152Z   type: 'test'
2026-12-23T06:01:59.6103739Z   ...
2026-12-23T06:01:59.6104399Z # Subtest: ECONNREFUSED
2026-12-23T06:01:59.6105130Z ok 3 - ECONNREFUSED
2026-12-23T06:01:59.6106017Z   ---
2026-12-23T06:01:59.6106661Z   duration_ms: 0.114614
2026-12-23T06:01:59.6107821Z   type: 'test'
2026-12-23T06:01:59.6108429Z   ...
2026-12-23T06:01:59.6109183Z # Subtest: strict mode violation
2026-12-23T06:01:59.6109948Z ok 4 - strict mode violation
2026-12-23T06:01:59.6110564Z   ---
2026-12-23T06:01:59.6111067Z   duration_ms: 0.80884
2026-12-23T06:01:59.6111616Z   type: 'test'
2026-12-23T06:01:59.6112116Z   ...
2026-12-23T06:01:59.6112897Z # Subtest: arbitrary failure
2026-12-23T06:01:59.6113564Z ok 5 - arbitrary failure
2026-12-23T06:01:59.6114246Z   ---
2026-12-23T06:01:59.6114841Z   duration_ms: 0.291935
2026-12-23T06:01:59.6115518Z   type: 'test'
2026-12-23T06:01:59.6116121Z   ...
2026-12-23T06:01:59.6116929Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T06:01:59.6117945Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T06:01:59.6118726Z   ---
2026-12-23T06:01:59.6119261Z   duration_ms: 0.152484
2026-12-23T06:01:59.6119910Z   type: 'test'
2026-12-23T06:01:59.6120532Z   ...
2026-12-23T06:01:59.6121637Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T06:01:59.6123387Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T06:01:59.6124385Z   ---
2026-12-23T06:01:59.6125003Z   duration_ms: 1.024482
2026-12-23T06:01:59.6125685Z   type: 'test'
2026-12-23T06:01:59.6126298Z   ...
2026-12-23T06:01:59.6205745Z 1..7
2026-12-23T06:01:59.6206041Z # tests 7
2026-12-23T06:01:59.6206545Z # suites 0
2026-12-23T06:01:59.6207247Z # pass 7
2026-12-23T06:01:59.6207689Z # fail 0
2026-12-23T06:01:59.6208306Z # cancelled 0
2026-12-23T06:01:59.6208873Z # skipped 0
2026-12-23T06:01:59.6209446Z # todo 0
2026-12-23T06:01:59.6210020Z # duration_ms 63.456281
2026-12-23T06:01:59.6297391Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T06:01:59.6297941Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T06:01:59.6333795Z shell: /usr/bin/bash -e {0}
2026-12-23T06:01:59.6334069Z ##[endgroup]
2026-12-23T06:01:59.6802937Z TAP version 13
2026-12-23T06:02:00.2805958Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T06:02:00.2813803Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T06:02:00.2814969Z   ---
2026-12-23T06:02:00.2815316Z   duration_ms: 180.242263
2026-12-23T06:02:00.2815699Z   type: 'test'
2026-12-23T06:02:00.2816022Z   ...
2026-12-23T06:02:00.4297733Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T06:02:00.4305334Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T06:02:00.4323385Z   ---
2026-12-23T06:02:00.4324175Z   duration_ms: 149.32858
2026-12-23T06:02:00.4324555Z   type: 'test'
2026-12-23T06:02:00.4324823Z   ...
2026-12-23T06:02:00.5892052Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T06:02:00.5894326Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T06:02:00.5895451Z   ---
2026-12-23T06:02:00.5895829Z   duration_ms: 159.70402
2026-12-23T06:02:00.5896247Z   type: 'test'
2026-12-23T06:02:00.5896625Z   ...
2026-12-23T06:02:00.7183917Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T06:02:00.7185102Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T06:02:00.7185999Z   ---
2026-12-23T06:02:00.7186527Z   duration_ms: 128.981721
2026-12-23T06:02:00.7187059Z   type: 'test'
2026-12-23T06:02:00.7187491Z   ...
2026-12-23T06:02:00.8499972Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T06:02:00.8501080Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T06:02:00.8502120Z   ---
2026-12-23T06:02:00.8503070Z   duration_ms: 131.996286
2026-12-23T06:02:00.8503569Z   type: 'test'
2026-12-23T06:02:00.8503972Z   ...
2026-12-23T06:02:00.8715046Z 1..5
2026-12-23T06:02:00.8715436Z # tests 5
2026-12-23T06:02:00.8715896Z # suites 0
2026-12-23T06:02:00.8716352Z # pass 5
2026-12-23T06:02:00.8716913Z # fail 0
2026-12-23T06:02:00.8717476Z # cancelled 0
2026-12-23T06:02:00.8718528Z # skipped 0
2026-12-23T06:02:00.8718996Z # todo 0
2026-12-23T06:02:00.8719423Z # duration_ms 1203.283724
2026-12-23T06:02:00.8798429Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T06:02:00.8798984Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T06:02:00.8835369Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:00.8835647Z ##[endgroup]
2026-12-23T06:02:00.9296900Z TAP version 13
2026-12-23T06:02:01.3594337Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T06:02:01.3601303Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T06:02:01.3602087Z   ---
2026-12-23T06:02:01.3603992Z   duration_ms: 1.686157
2026-12-23T06:02:01.3604697Z   type: 'test'
2026-12-23T06:02:01.3605089Z   ...
2026-12-23T06:02:01.3652879Z # Subtest: rejects foreign run and site
2026-12-23T06:02:01.3653726Z ok 2 - rejects foreign run and site
2026-12-23T06:02:01.3682709Z   ---
2026-12-23T06:02:01.3713227Z   duration_ms: 0.367736
2026-12-23T06:02:01.3726263Z   type: 'test'
2026-12-23T06:02:01.3726958Z   ...
2026-12-23T06:02:01.3727667Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T06:02:01.3728563Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T06:02:01.3729142Z   ---
2026-12-23T06:02:01.3729500Z   duration_ms: 0.242593
2026-12-23T06:02:01.3729902Z   type: 'test'
2026-12-23T06:02:01.3730250Z   ...
2026-12-23T06:02:01.6509148Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T06:02:01.6513611Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T06:02:01.6514266Z   ---
2026-12-23T06:02:01.6514622Z   duration_ms: 300.739171
2026-12-23T06:02:01.6515044Z   type: 'test'
2026-12-23T06:02:01.6515326Z   ...
2026-12-23T06:02:01.6708634Z 1..4
2026-12-23T06:02:01.6710316Z # tests 4
2026-12-23T06:02:01.6710833Z # suites 0
2026-12-23T06:02:01.6711577Z # pass 4
2026-12-23T06:02:01.6712581Z # fail 0
2026-12-23T06:02:01.6713483Z # cancelled 0
2026-12-23T06:02:01.6714021Z # skipped 0
2026-12-23T06:02:01.6714680Z # todo 0
2026-12-23T06:02:01.6715403Z # duration_ms 754.210101
2026-12-23T06:02:01.6801075Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T06:02:01.6801674Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T06:02:01.6838186Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:01.6838468Z ##[endgroup]
2026-12-23T06:02:01.7310549Z TAP version 13
2026-12-23T06:02:02.7526914Z # Subtest: Chromium axe and keyboard clean
2026-12-23T06:02:02.7536333Z ok 1 - Chromium axe and keyboard clean
2026-12-23T06:02:02.7538210Z   ---
2026-12-23T06:02:02.7538592Z   duration_ms: 516.417494
2026-12-23T06:02:02.7539159Z   type: 'test'
2026-12-23T06:02:02.7539610Z   ...
2026-12-23T06:02:03.2204202Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T06:02:03.2213066Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T06:02:03.2213601Z   ---
2026-12-23T06:02:03.2213971Z   duration_ms: 467.981406
2026-12-23T06:02:03.2214438Z   type: 'test'
2026-12-23T06:02:03.2214791Z   ...
2026-12-23T06:02:03.2436413Z 1..2
2026-12-23T06:02:03.2437665Z # tests 2
2026-12-23T06:02:03.2438651Z # suites 0
2026-12-23T06:02:03.2439530Z # pass 2
2026-12-23T06:02:03.2440152Z # fail 0
2026-12-23T06:02:03.2441789Z # cancelled 0
2026-12-23T06:02:03.2443088Z # skipped 0
2026-12-23T06:02:03.2443486Z # todo 0
2026-12-23T06:02:03.2444081Z # duration_ms 1524.500971
2026-12-23T06:02:03.2529421Z ##[group]Run node --test scripts/check-competitive-performance.test.mjs
2026-12-23T06:02:03.2529995Z [36;1mnode --test scripts/check-competitive-performance.test.mjs[0m
2026-12-23T06:02:03.2566457Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:03.2566739Z ##[endgroup]
2026-12-23T06:02:03.3018607Z TAP version 13
2026-12-23T06:02:03.7404067Z # Subtest: lab median rejects invalid samples and detects regression
2026-12-23T06:02:03.7405510Z ok 1 - lab median rejects invalid samples and detects regression
2026-12-23T06:02:03.7406343Z   ---
2026-12-23T06:02:03.7407412Z   duration_ms: 1.659137
2026-12-23T06:02:03.7408035Z   type: 'test'
2026-12-23T06:02:03.7408578Z   ...
2026-12-23T06:02:04.8967287Z # Subtest: Chromium controlled latency on loopback fixture
2026-12-23T06:02:04.8969578Z ok 2 - Chromium controlled latency on loopback fixture
2026-12-23T06:02:04.8970647Z   ---
2026-12-23T06:02:04.8970911Z   duration_ms: 1172.408676
2026-12-23T06:02:04.8971195Z   type: 'test'
2026-12-23T06:02:04.8971481Z   ...
2026-12-23T06:02:04.9199269Z 1..2
2026-12-23T06:02:04.9200483Z # tests 2
2026-12-23T06:02:04.9201345Z # suites 0
2026-12-23T06:02:04.9202050Z # pass 2
2026-12-23T06:02:04.9213022Z # fail 0
2026-12-23T06:02:04.9214905Z # cancelled 0
2026-12-23T06:02:04.9215290Z # skipped 0
2026-12-23T06:02:04.9215637Z # todo 0
2026-12-23T06:02:04.9215945Z # duration_ms 1629.900318
2026-12-23T06:02:04.9313534Z ##[group]Run node --test scripts/check-competitive-visual.test.mjs
2026-12-23T06:02:04.9314613Z [36;1mnode --test scripts/check-competitive-visual.test.mjs[0m
2026-12-23T06:02:04.9358423Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:04.9359063Z ##[endgroup]
2026-12-23T06:02:04.9827712Z TAP version 13
2026-12-23T06:02:05.9783183Z # Subtest: guarded visual desktop
2026-12-23T06:02:05.9794609Z ok 1 - guarded visual desktop
2026-12-23T06:02:05.9795492Z   ---
2026-12-23T06:02:05.9795947Z   duration_ms: 581.32302
2026-12-23T06:02:05.9796351Z   type: 'test'
2026-12-23T06:02:05.9796762Z   ...
2026-12-23T06:02:06.3647923Z # Subtest: guarded visual mobile
2026-12-23T06:02:06.3654139Z ok 2 - guarded visual mobile
2026-12-23T06:02:06.3654897Z   ---
2026-12-23T06:02:06.3655506Z   duration_ms: 387.683308
2026-12-23T06:02:06.3656310Z   type: 'test'
2026-12-23T06:02:06.3656889Z   ...
2026-12-23T06:02:06.3860214Z 1..2
2026-12-23T06:02:06.3861451Z # tests 2
2026-12-23T06:02:06.3862718Z # suites 0
2026-12-23T06:02:06.3863442Z # pass 2
2026-12-23T06:02:06.3864113Z # fail 0
2026-12-23T06:02:06.3865608Z # cancelled 0
2026-12-23T06:02:06.3866332Z # skipped 0
2026-12-23T06:02:06.3867090Z # todo 0
2026-12-23T06:02:06.3867821Z # duration_ms 1415.179353
2026-12-23T06:02:06.4006937Z Post job cleanup.
2026-12-23T06:02:06.5235895Z (node:9483) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:02:06.5237219Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:02:06.5465026Z Post job cleanup.
2026-12-23T06:02:06.6339506Z [command]/usr/bin/git version
2026-12-23T06:02:06.6386009Z git version 2.56.1
2026-12-23T06:02:06.6425917Z Temporarily overriding HOME='/home/runner/work/_temp/216feaf3-bfb9-4121-aa31-ad0a4ca0d4cb' before making global git config changes
2026-12-23T06:02:06.6427451Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T06:02:06.6431358Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:02:06.6473360Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:02:06.6512500Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:02:06.6849259Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:02:06.6901048Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:02:06.7323476Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:02:06.7363588Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:02:06.7807420Z Cleaning up orphan processes
2026-12-23T06:02:06.8175268Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
