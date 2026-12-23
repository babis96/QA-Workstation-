2026-12-23T04:52:28.0335418Z Current runner version: '2.338.2'
2026-12-23T04:52:28.0362969Z ##[group]Runner Image Provisioner
2026-12-23T04:52:28.0363932Z Hosted Compute Agent
2026-12-23T04:52:28.0364761Z Version: 20261207.648
2026-12-23T04:52:28.0365519Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T04:52:28.0366444Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T04:52:28.0367359Z Worker ID: {f648b9bc-5248-49f5-91fe-78cafae2a7f6}
2026-12-23T04:52:28.0368323Z Region: eastus2
2026-12-23T04:52:28.0369067Z Cloud: Azure
2026-12-23T04:52:28.0369726Z ##[endgroup]
2026-12-23T04:52:28.0371434Z ##[group]Operating System
2026-12-23T04:52:28.0372237Z Ubuntu
2026-12-23T04:52:28.0372849Z 26.04.1
2026-12-23T04:52:28.0373600Z LTS
2026-12-23T04:52:28.0374257Z ##[endgroup]
2026-12-23T04:52:28.0375439Z ##[group]Runner Image
2026-12-23T04:52:28.0376263Z Image: ubuntu-26.04
2026-12-23T04:52:28.0376938Z Version: 20261214.36.1
2026-12-23T04:52:28.0378752Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T04:52:28.0380661Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T04:52:28.0381838Z ##[endgroup]
2026-12-23T04:52:28.0383230Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T04:52:28.0385460Z Contents: read
2026-12-23T04:52:28.0386236Z Metadata: read
2026-12-23T04:52:28.0386937Z ##[endgroup]
2026-12-23T04:52:28.0389497Z Secret source: Actions
2026-12-23T04:52:28.0390668Z Cache mode: write
2026-12-23T04:52:28.0391675Z Prepare workflow directory
2026-12-23T04:52:28.0759116Z Prepare all required actions
2026-12-23T04:52:28.0838926Z Getting action download info
2026-12-23T04:52:28.3597336Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T04:52:28.5006434Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T04:52:28.6910662Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T04:52:29.0390535Z Complete job name: dashboard
2026-12-23T04:52:29.1142996Z ##[group]Run actions/checkout@v4
2026-12-23T04:52:29.1143710Z with:
2026-12-23T04:52:29.1144103Z   persist-credentials: false
2026-12-23T04:52:29.1144575Z   repository: babis96/QA-Workstation-
2026-12-23T04:52:29.1148242Z   token: ***
2026-12-23T04:52:29.1148627Z   ssh-strict: true
2026-12-23T04:52:29.1149009Z   ssh-user: git
2026-12-23T04:52:29.1149375Z   clean: true
2026-12-23T04:52:29.1149770Z   sparse-checkout-cone-mode: true
2026-12-23T04:52:29.1150235Z   fetch-depth: 1
2026-12-23T04:52:29.1150625Z   fetch-tags: false
2026-12-23T04:52:29.1151012Z   show-progress: true
2026-12-23T04:52:29.1151396Z   lfs: false
2026-12-23T04:52:29.1151764Z   submodules: false
2026-12-23T04:52:29.1152156Z   set-safe-directory: true
2026-12-23T04:52:29.1152598Z   allow-unsafe-pr-checkout: false
2026-12-23T04:52:29.1153261Z ##[endgroup]
2026-12-23T04:52:29.1987060Z Syncing repository: babis96/QA-Workstation-
2026-12-23T04:52:29.1989605Z ##[group]Getting Git version info
2026-12-23T04:52:29.1990753Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:52:29.2967571Z [command]/usr/bin/git version
2026-12-23T04:52:29.3003225Z git version 2.56.1
2026-12-23T04:52:29.3019140Z ##[endgroup]
2026-12-23T04:52:29.3031088Z Temporarily overriding HOME='/home/runner/work/_temp/ff072b3a-3e0d-49bc-916d-7c1de204248f' before making global git config changes
2026-12-23T04:52:29.3032401Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:52:29.3035231Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:52:29.3176734Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:52:29.3179903Z ##[group]Initializing the repository
2026-12-23T04:52:29.3183609Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:52:29.6803967Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T04:52:29.6806650Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T04:52:29.6808262Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T04:52:29.6809213Z hint: call:
2026-12-23T04:52:29.6809735Z hint:
2026-12-23T04:52:29.6810366Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T04:52:29.6811098Z hint:
2026-12-23T04:52:29.6811966Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T04:52:29.6813077Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T04:52:29.6814036Z hint:
2026-12-23T04:52:29.6814586Z hint: 	git branch -m <name>
2026-12-23T04:52:29.6815213Z hint:
2026-12-23T04:52:29.6816096Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T04:52:29.6945342Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T04:52:29.6956622Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T04:52:29.8709642Z ##[endgroup]
2026-12-23T04:52:29.8710906Z ##[group]Disabling automatic garbage collection
2026-12-23T04:52:29.8711925Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T04:52:29.8742026Z ##[endgroup]
2026-12-23T04:52:29.8743584Z ##[group]Setting up auth
2026-12-23T04:52:29.8747054Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:52:29.8777198Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:52:29.9320556Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:52:29.9352025Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:52:29.9605222Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:52:29.9638968Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:52:29.9888471Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T04:52:29.9928293Z ##[endgroup]
2026-12-23T04:52:29.9930129Z ##[group]Fetching the repository
2026-12-23T04:52:29.9940346Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +04b42f9146615a90f853cd67f9a72e12a7863c9d:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:52:30.4750727Z From https://github.com/babis96/QA-Workstation-
2026-12-23T04:52:30.4752718Z  * [new ref]         04b42f9146615a90f853cd67f9a72e12a7863c9d -> origin/design/qa-competitive-advantage
2026-12-23T04:52:30.4756614Z ##[endgroup]
2026-12-23T04:52:30.4758390Z ##[group]Determining the checkout info
2026-12-23T04:52:30.4760022Z ##[endgroup]
2026-12-23T04:52:30.4766060Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T04:52:30.4882596Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T04:52:30.4950054Z ##[group]Checking out the ref
2026-12-23T04:52:30.4988171Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:52:30.5314710Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T04:52:30.5318815Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T04:52:30.5326770Z ##[endgroup]
2026-12-23T04:52:30.5366677Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T04:52:30.5387642Z 04b42f9146615a90f853cd67f9a72e12a7863c9d
2026-12-23T04:52:30.5395571Z ##[group]Removing auth
2026-12-23T04:52:30.5398168Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:52:30.5425367Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:52:30.5661139Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:52:30.5681923Z http.https://github.com/.extraheader
2026-12-23T04:52:30.5688135Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T04:52:30.5731067Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:52:30.5962192Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:52:30.5988579Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:52:30.6218101Z ##[endgroup]
2026-12-23T04:52:30.6559447Z ##[group]Run actions/setup-node@v4
2026-12-23T04:52:30.6560362Z with:
2026-12-23T04:52:30.6561157Z   node-version: 22
2026-12-23T04:52:30.6561966Z   always-auth: false
2026-12-23T04:52:30.6562791Z   check-latest: false
2026-12-23T04:52:30.6565937Z   token: ***
2026-12-23T04:52:30.6566769Z ##[endgroup]
2026-12-23T04:52:30.8011818Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T04:52:30.8015800Z (node:2195) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:52:30.8016732Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:52:30.8028243Z ##[group]Environment details
2026-12-23T04:52:31.8793401Z node: v22.24.0
2026-12-23T04:52:31.8793871Z npm: 10.9.9
2026-12-23T04:52:31.8794180Z yarn: 1.22.22
2026-12-23T04:52:31.8795301Z ##[endgroup]
2026-12-23T04:52:31.8948462Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T04:52:31.8948936Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T04:52:31.8993598Z shell: /usr/bin/bash -e {0}
2026-12-23T04:52:31.8993826Z ##[endgroup]
2026-12-23T04:52:32.1237941Z TAP version 13
2026-12-23T04:52:32.4629968Z # Subtest: missing approval never reports coverage
2026-12-23T04:52:32.4635188Z ok 1 - missing approval never reports coverage
2026-12-23T04:52:32.4635941Z   ---
2026-12-23T04:52:32.4636254Z   duration_ms: 34.945171
2026-12-23T04:52:32.4636562Z   type: 'test'
2026-12-23T04:52:32.4636819Z   ...
2026-12-23T04:52:32.4637485Z # Subtest: approved scope retains missing requirements
2026-12-23T04:52:32.4639058Z ok 2 - approved scope retains missing requirements
2026-12-23T04:52:32.4639962Z   ---
2026-12-23T04:52:32.4640231Z   duration_ms: 34.72902
2026-12-23T04:52:32.4640537Z   type: 'test'
2026-12-23T04:52:32.4640850Z   ...
2026-12-23T04:52:32.4643072Z # Subtest: wrong run fails closed
2026-12-23T04:52:32.4644456Z ok 3 - wrong run fails closed
2026-12-23T04:52:32.4645066Z   ---
2026-12-23T04:52:32.4645331Z   duration_ms: 172.006216
2026-12-23T04:52:32.4645645Z   type: 'test'
2026-12-23T04:52:32.4645895Z   ...
2026-12-23T04:52:32.4646343Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:52:32.4647177Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:52:32.4647612Z   ---
2026-12-23T04:52:32.4648253Z   duration_ms: 33.170142
2026-12-23T04:52:32.4648635Z   type: 'test'
2026-12-23T04:52:32.4648928Z   ...
2026-12-23T04:52:32.4649658Z # Subtest: out of scope fails closed
2026-12-23T04:52:32.4650462Z ok 5 - out of scope fails closed
2026-12-23T04:52:32.4650812Z   ---
2026-12-23T04:52:32.4651187Z   duration_ms: 29.969252
2026-12-23T04:52:32.4651602Z   type: 'test'
2026-12-23T04:52:32.4652018Z   ...
2026-12-23T04:52:32.4713961Z 1..5
2026-12-23T04:52:32.4714222Z # tests 5
2026-12-23T04:52:32.4714910Z # suites 0
2026-12-23T04:52:32.4715389Z # pass 5
2026-12-23T04:52:32.4715737Z # fail 0
2026-12-23T04:52:32.4715965Z # cancelled 0
2026-12-23T04:52:32.4716231Z # skipped 0
2026-12-23T04:52:32.4716487Z # todo 0
2026-12-23T04:52:32.4716748Z # duration_ms 358.40759
2026-12-23T04:52:32.4812792Z ##[group]Run npm ci --ignore-scripts
2026-12-23T04:52:32.4813093Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T04:52:32.4846507Z shell: /usr/bin/bash -e {0}
2026-12-23T04:52:32.4846734Z ##[endgroup]
2026-12-23T04:52:34.1582534Z 
2026-12-23T04:52:34.1583244Z added 5 packages, and audited 6 packages in 2s
2026-12-23T04:52:34.1588469Z 
2026-12-23T04:52:34.1588843Z found 0 vulnerabilities
2026-12-23T04:52:34.2252105Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T04:52:34.2252527Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T04:52:34.2285602Z shell: /usr/bin/bash -e {0}
2026-12-23T04:52:34.2285820Z ##[endgroup]
2026-12-23T04:52:35.1505010Z Installing dependencies...
2026-12-23T04:52:35.1585794Z Switching to root user to install dependencies...
2026-12-23T04:52:35.2489673Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:52:35.2945083Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T04:52:35.2969233Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T04:52:35.2970302Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T04:52:35.2979347Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T04:52:35.3159975Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T04:52:35.3289341Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T04:52:35.3465639Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T04:52:35.3498957Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T04:52:35.3517877Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T04:52:35.3548689Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T04:52:35.3569530Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T04:52:35.3572840Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T04:52:35.3580196Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T04:52:35.3653240Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T04:52:35.3698886Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T04:52:35.3764573Z Get:22 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T04:52:35.3884410Z Get:23 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T04:52:35.4110430Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T04:52:35.4136019Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T04:52:35.4144695Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T04:52:35.4154361Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T04:52:35.4160341Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T04:52:39.3874457Z Fetched 6229 kB in 0s (14.0 MB/s)
2026-12-23T04:52:40.0480017Z Reading package lists...
2026-12-23T04:52:40.0709930Z Reading package lists...
2026-12-23T04:52:40.2518444Z Building dependency tree...
2026-12-23T04:52:40.2524863Z Reading state information...
2026-12-23T04:52:40.2846879Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T04:52:40.2847461Z libasound2t64 set to manually installed.
2026-12-23T04:52:40.2848267Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:52:40.2848846Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T04:52:40.2849398Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:52:40.2849898Z libatk1.0-0t64 set to manually installed.
2026-12-23T04:52:40.2850430Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:52:40.2851476Z libatspi2.0-0t64 set to manually installed.
2026-12-23T04:52:40.2851783Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T04:52:40.2852074Z libcairo2 set to manually installed.
2026-12-23T04:52:40.2852400Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T04:52:40.2852728Z libcups2t64 set to manually installed.
2026-12-23T04:52:40.2853038Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T04:52:40.2853341Z libdbus-1-3 set to manually installed.
2026-12-23T04:52:40.2853679Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T04:52:40.2853992Z libdrm2 set to manually installed.
2026-12-23T04:52:40.2854306Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T04:52:40.2854606Z libgbm1 set to manually installed.
2026-12-23T04:52:40.2854922Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T04:52:40.2855244Z libglib2.0-0t64 set to manually installed.
2026-12-23T04:52:40.2855586Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T04:52:40.2855914Z libnspr4 set to manually installed.
2026-12-23T04:52:40.2856242Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T04:52:40.2856545Z libnss3 set to manually installed.
2026-12-23T04:52:40.2856855Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T04:52:40.2857146Z libx11-6 set to manually installed.
2026-12-23T04:52:40.2857433Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T04:52:40.2857875Z libxcb1 set to manually installed.
2026-12-23T04:52:40.2858258Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T04:52:40.2858581Z libxcomposite1 set to manually installed.
2026-12-23T04:52:40.2858885Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T04:52:40.2859168Z libxdamage1 set to manually installed.
2026-12-23T04:52:40.2859466Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T04:52:40.2859759Z libxext6 set to manually installed.
2026-12-23T04:52:40.2860063Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T04:52:40.2860356Z libxfixes3 set to manually installed.
2026-12-23T04:52:40.2860657Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T04:52:40.2860947Z libxkbcommon0 set to manually installed.
2026-12-23T04:52:40.2861259Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T04:52:40.2861560Z libxrandr2 set to manually installed.
2026-12-23T04:52:40.2861866Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T04:52:40.2862246Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T04:52:40.2862642Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T04:52:40.2862960Z libfontconfig1 set to manually installed.
2026-12-23T04:52:40.2863300Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T04:52:40.2863636Z libfreetype6 set to manually installed.
2026-12-23T04:52:40.2863967Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T04:52:40.2864294Z fonts-liberation set to manually installed.
2026-12-23T04:52:40.3436646Z Solving dependencies...
2026-12-23T04:52:40.4272889Z The following additional packages will be installed:
2026-12-23T04:52:40.4279011Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T04:52:40.4284779Z Recommended packages:
2026-12-23T04:52:40.4285102Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T04:52:40.4500643Z The following NEW packages will be installed:
2026-12-23T04:52:40.4501098Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T04:52:40.4509793Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T04:52:40.4510135Z   xfonts-utils
2026-12-23T04:52:40.4515592Z The following packages will be upgraded:
2026-12-23T04:52:40.4520706Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T04:52:40.4721744Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:52:40.4722170Z Need to get 22.2 MB of archives.
2026-12-23T04:52:40.4722536Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T04:52:40.4722932Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:52:40.4931306Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T04:52:40.6230140Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T04:52:40.7913145Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T04:52:40.7955288Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T04:52:40.9264852Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T04:52:41.1273855Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T04:52:41.1290929Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T04:52:41.1315172Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T04:52:41.1397407Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T04:52:41.1561566Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T04:52:41.1585790Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T04:52:41.1672990Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T04:52:41.4628821Z Fetched 22.2 MB in 1s (31.1 MB/s)
2026-12-23T04:52:41.4857248Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T04:52:41.5071499Z (Reading database ... 
2026-12-23T04:52:41.5071815Z (Reading database ... 5%
2026-12-23T04:52:41.5072175Z (Reading database ... 10%
2026-12-23T04:52:41.5072430Z (Reading database ... 15%
2026-12-23T04:52:41.5072841Z (Reading database ... 20%
2026-12-23T04:52:41.5073394Z (Reading database ... 25%
2026-12-23T04:52:41.5073741Z (Reading database ... 30%
2026-12-23T04:52:41.5074152Z (Reading database ... 35%
2026-12-23T04:52:41.5074408Z (Reading database ... 40%
2026-12-23T04:52:41.5074601Z (Reading database ... 45%
2026-12-23T04:52:41.5074797Z (Reading database ... 50%
2026-12-23T04:52:41.5864598Z (Reading database ... 55%
2026-12-23T04:52:41.7110675Z (Reading database ... 60%
2026-12-23T04:52:41.7562384Z (Reading database ... 65%
2026-12-23T04:52:41.7914758Z (Reading database ... 70%
2026-12-23T04:52:41.8141665Z (Reading database ... 75%
2026-12-23T04:52:41.9921595Z (Reading database ... 80%
2026-12-23T04:52:42.1382848Z (Reading database ... 85%
2026-12-23T04:52:42.3397911Z (Reading database ... 90%
2026-12-23T04:52:42.5110019Z (Reading database ... 95%
2026-12-23T04:52:42.5110334Z (Reading database ... 100%
2026-12-23T04:52:42.5110994Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T04:52:42.5154781Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T04:52:42.5323304Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:52:42.7479044Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T04:52:42.7602910Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T04:52:42.7609541Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:52:42.8668551Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T04:52:42.8792113Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T04:52:42.8799001Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:52:42.9003501Z Selecting previously unselected package fonts-unifont.
2026-12-23T04:52:42.9129129Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T04:52:42.9138191Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:52:43.1754188Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T04:52:43.1880013Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T04:52:43.2007402Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:52:43.4382101Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:52:43.6213054Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:52:43.6570556Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:52:43.6691777Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:52:43.7208503Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:52:43.7230545Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:52:43.7482255Z Selecting previously unselected package xfonts-encodings.
2026-12-23T04:52:43.7603730Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T04:52:43.7610272Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:52:43.7934708Z Selecting previously unselected package xfonts-utils.
2026-12-23T04:52:43.8058164Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T04:52:43.8089712Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:52:43.8414515Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T04:52:43.8539321Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T04:52:43.8546676Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:52:43.8850608Z Selecting previously unselected package xfonts-scalable.
2026-12-23T04:52:43.9028238Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T04:52:43.9031754Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:52:43.9555638Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:52:44.0042602Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:52:44.0180892Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:52:44.0199053Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:52:44.0216384Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:52:44.0238398Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:52:44.0383051Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T04:52:44.0431897Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:52:44.0451898Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:52:44.0469725Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:52:44.0487503Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:52:44.0556689Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:52:44.1399950Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:52:44.1759333Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:52:45.0522796Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:52:45.0542620Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:52:45.0554370Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:52:45.6916788Z 
2026-12-23T04:52:45.6918133Z Running kernel seems to be up-to-date.
2026-12-23T04:52:45.6918466Z 
2026-12-23T04:52:45.6918952Z Restarting services...
2026-12-23T04:52:45.7001063Z 
2026-12-23T04:52:45.7001787Z Service restarts being deferred:
2026-12-23T04:52:45.7003783Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:52:45.7004147Z 
2026-12-23T04:52:45.7004942Z No containers need to be restarted.
2026-12-23T04:52:45.7005171Z 
2026-12-23T04:52:45.7005473Z No user sessions are running outdated binaries.
2026-12-23T04:52:45.7005807Z 
2026-12-23T04:52:45.7006203Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:52:46.7261618Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T04:52:47.0480750Z |                                                                                |   0% of 207.9 MiB
2026-12-23T04:52:47.1766314Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T04:52:47.2488464Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T04:52:47.3021358Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T04:52:47.3683960Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T04:52:47.4222555Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T04:52:47.4725552Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T04:52:47.5189145Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T04:52:47.5693393Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T04:52:47.6180929Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T04:52:47.6708000Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T04:52:49.7284881Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T04:52:49.7288848Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T04:52:50.0229987Z |                                                                                |   0% of 2.2 MiB
2026-12-23T04:52:50.0348626Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T04:52:50.0396787Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T04:52:50.0426999Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T04:52:50.0445847Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T04:52:50.0461077Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T04:52:50.0487803Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T04:52:50.0489553Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T04:52:50.0503338Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T04:52:50.0510657Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T04:52:50.0519978Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T04:52:50.1024078Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T04:52:50.1026728Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T04:52:50.4137956Z |                                                                                |   0% of 131.6 MiB
2026-12-23T04:52:50.5204752Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T04:52:50.5767797Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T04:52:50.6273154Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T04:52:50.6630533Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T04:52:50.7038921Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T04:52:50.7399080Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T04:52:50.7714434Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T04:52:50.8078809Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T04:52:50.8578855Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T04:52:50.9084129Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T04:52:52.3843700Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T04:52:52.4055936Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T04:52:52.4056269Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T04:52:52.4090859Z shell: /usr/bin/bash -e {0}
2026-12-23T04:52:52.4091083Z ##[endgroup]
2026-12-23T04:52:52.4301665Z Reading package lists...
2026-12-23T04:52:52.6018731Z Building dependency tree...
2026-12-23T04:52:52.6025198Z Reading state information...
2026-12-23T04:52:52.7065191Z Solving dependencies...
2026-12-23T04:52:52.7948004Z The following additional packages will be installed:
2026-12-23T04:52:52.7955170Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T04:52:52.7961216Z Suggested packages:
2026-12-23T04:52:52.7961757Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T04:52:52.7962342Z   fonts-arphic-uming fonts-nanum
2026-12-23T04:52:52.8285339Z The following NEW packages will be installed:
2026-12-23T04:52:52.8294421Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T04:52:52.8488650Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:52:52.8489052Z Need to get 3607 kB of archives.
2026-12-23T04:52:52.8489397Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T04:52:52.8489790Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:52:52.8794405Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T04:52:52.8897820Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T04:52:52.8913202Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T04:52:52.8979324Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T04:52:53.1317916Z Fetched 3607 kB in 0s (58.4 MB/s)
2026-12-23T04:52:53.1522300Z Selecting previously unselected package poppler-data.
2026-12-23T04:52:53.1573880Z (Reading database ... 
2026-12-23T04:52:53.1574211Z (Reading database ... 5%
2026-12-23T04:52:53.1574529Z (Reading database ... 10%
2026-12-23T04:52:53.1574839Z (Reading database ... 15%
2026-12-23T04:52:53.1575124Z (Reading database ... 20%
2026-12-23T04:52:53.1575420Z (Reading database ... 25%
2026-12-23T04:52:53.1575706Z (Reading database ... 30%
2026-12-23T04:52:53.1575989Z (Reading database ... 35%
2026-12-23T04:52:53.1576285Z (Reading database ... 40%
2026-12-23T04:52:53.1576579Z (Reading database ... 45%
2026-12-23T04:52:53.1576863Z (Reading database ... 50%
2026-12-23T04:52:53.1595831Z (Reading database ... 55%
2026-12-23T04:52:53.1693592Z (Reading database ... 60%
2026-12-23T04:52:53.1713387Z (Reading database ... 65%
2026-12-23T04:52:53.1730997Z (Reading database ... 70%
2026-12-23T04:52:53.1750005Z (Reading database ... 75%
2026-12-23T04:52:53.1801363Z (Reading database ... 80%
2026-12-23T04:52:53.1943920Z (Reading database ... 85%
2026-12-23T04:52:53.2141839Z (Reading database ... 90%
2026-12-23T04:52:53.2231034Z (Reading database ... 95%
2026-12-23T04:52:53.2231395Z (Reading database ... 100%
2026-12-23T04:52:53.2231925Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T04:52:53.2273216Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T04:52:53.2281758Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T04:52:53.4785002Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T04:52:53.4910711Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T04:52:53.4925716Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:52:53.5366579Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T04:52:53.5493005Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:52:53.5500091Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:52:54.1305601Z Selecting previously unselected package poppler-utils.
2026-12-23T04:52:54.1434245Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:52:54.1441430Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:52:54.3337015Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:52:54.4688369Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T04:52:55.0014955Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:52:55.0513146Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:52:55.0575658Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:52:56.0874865Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:52:56.1520069Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:52:56.4931053Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:52:57.7937267Z 
2026-12-23T04:52:57.7938028Z Running kernel seems to be up-to-date.
2026-12-23T04:52:57.7938316Z 
2026-12-23T04:52:57.7938419Z Restarting services...
2026-12-23T04:52:57.8011675Z 
2026-12-23T04:52:57.8012170Z Service restarts being deferred:
2026-12-23T04:52:57.8012646Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:52:57.8018568Z 
2026-12-23T04:52:57.8018792Z No containers need to be restarted.
2026-12-23T04:52:57.8019026Z 
2026-12-23T04:52:57.8019235Z No user sessions are running outdated binaries.
2026-12-23T04:52:57.8019415Z 
2026-12-23T04:52:57.8019646Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:52:58.7261622Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T04:52:58.7262118Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T04:52:58.7299616Z shell: /usr/bin/bash -e {0}
2026-12-23T04:52:58.7299829Z env:
2026-12-23T04:52:58.7300055Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T04:52:58.7300338Z ##[endgroup]
2026-12-23T04:52:58.7675727Z TAP version 13
2026-12-23T04:52:59.4095007Z # Subtest: Chromium renders approved coverage
2026-12-23T04:52:59.4099045Z ok 1 - Chromium renders approved coverage
2026-12-23T04:52:59.4099555Z   ---
2026-12-23T04:52:59.4100280Z   duration_ms: 276.546315
2026-12-23T04:52:59.4100572Z   type: 'test'
2026-12-23T04:52:59.4100814Z   ...
2026-12-23T04:52:59.6756459Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:52:59.6757207Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:52:59.6757647Z   ---
2026-12-23T04:52:59.6758228Z   duration_ms: 202.693941
2026-12-23T04:52:59.6758618Z   type: 'test'
2026-12-23T04:52:59.6758933Z   ...
2026-12-23T04:52:59.6762073Z # Subtest: financial report rejects foreign site
2026-12-23T04:52:59.6763831Z ok 3 - financial report rejects foreign site
2026-12-23T04:52:59.6764826Z   ---
2026-12-23T04:52:59.6765091Z   duration_ms: 33.400231
2026-12-23T04:52:59.6765395Z   type: 'test'
2026-12-23T04:52:59.6765593Z   ...
2026-12-23T04:53:01.3056389Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T04:53:01.3057115Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T04:53:01.3057606Z   ---
2026-12-23T04:53:01.3058056Z   duration_ms: 780.783808
2026-12-23T04:53:01.3058339Z   type: 'test'
2026-12-23T04:53:01.3058585Z   ...
2026-12-23T04:53:01.3061767Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:53:01.3062776Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:53:01.3063379Z   ---
2026-12-23T04:53:01.3063635Z   duration_ms: 879.891872
2026-12-23T04:53:01.3063911Z   type: 'test'
2026-12-23T04:53:01.3064133Z   ...
2026-12-23T04:53:02.3256181Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:53:02.3256830Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:53:02.3257146Z   ---
2026-12-23T04:53:02.3257326Z   duration_ms: 989.089475
2026-12-23T04:53:02.3257520Z   type: 'test'
2026-12-23T04:53:02.3257853Z   ...
2026-12-23T04:53:02.3258103Z # Subtest: evidence report rejects foreign scope
2026-12-23T04:53:02.3258416Z ok 7 - evidence report rejects foreign scope
2026-12-23T04:53:02.3258645Z   ---
2026-12-23T04:53:02.3258814Z   duration_ms: 31.252443
2026-12-23T04:53:02.3258999Z   type: 'test'
2026-12-23T04:53:02.3259160Z   ...
2026-12-23T04:53:02.9956440Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T04:53:02.9957257Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T04:53:02.9963798Z   ---
2026-12-23T04:53:02.9964095Z   duration_ms: 702.858738
2026-12-23T04:53:02.9964383Z   type: 'test'
2026-12-23T04:53:02.9964635Z   ...
2026-12-23T04:53:03.0165068Z 1..8
2026-12-23T04:53:03.0165336Z # tests 8
2026-12-23T04:53:03.0165564Z # suites 0
2026-12-23T04:53:03.0165799Z # pass 8
2026-12-23T04:53:03.0166019Z # fail 0
2026-12-23T04:53:03.0166448Z # cancelled 0
2026-12-23T04:53:03.0166739Z # skipped 0
2026-12-23T04:53:03.0166988Z # todo 0
2026-12-23T04:53:03.0167355Z # duration_ms 4257.763997
2026-12-23T04:53:03.0262592Z ##[group]Run actions/upload-artifact@v4
2026-12-23T04:53:03.0262825Z with:
2026-12-23T04:53:03.0263008Z   name: synthetic-financial-visual-proof
2026-12-23T04:53:03.0263258Z   path: /tmp/competitive-financial*
2026-12-23T04:53:03.0263469Z   retention-days: 1
2026-12-23T04:53:03.0263644Z   if-no-files-found: error
2026-12-23T04:53:03.0263830Z   compression-level: 6
2026-12-23T04:53:03.0264009Z   overwrite: false
2026-12-23T04:53:03.0264186Z   include-hidden-files: false
2026-12-23T04:53:03.0264388Z ##[endgroup]
2026-12-23T04:53:03.1685969Z (node:3695) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:53:03.1686980Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:53:03.1804566Z With the provided path, there will be 5 files uploaded
2026-12-23T04:53:03.1806132Z Artifact name is valid!
2026-12-23T04:53:03.1806624Z Root directory input is valid!
2026-12-23T04:53:03.3774530Z Beginning upload of artifact content to blob storage
2026-12-23T04:53:03.4089480Z (node:3695) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T04:53:03.4884124Z Uploaded bytes 413485
2026-12-23T04:53:03.5094570Z Finished uploading artifact content to blob storage!
2026-12-23T04:53:03.5095510Z SHA256 digest of uploaded artifact zip is 5d704683dda3a43b9db0af9cee7c9aa922b1f41b1eda0d5b469841944d3ac86b
2026-12-23T04:53:03.5096492Z Finalizing artifact upload
2026-12-23T04:53:03.8350819Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17628620728
2026-12-23T04:53:03.8351863Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 413485 bytes. Artifact ID is 17628620728
2026-12-23T04:53:03.8356870Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51250855272/artifacts/17628620728
2026-12-23T04:53:03.8482689Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T04:53:03.8483126Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T04:53:03.8516118Z shell: /usr/bin/bash -e {0}
2026-12-23T04:53:03.8516333Z ##[endgroup]
2026-12-23T04:53:03.8907489Z TAP version 13
2026-12-23T04:53:04.2266888Z # (node:3715) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:53:04.2268991Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:53:05.9165977Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:53:05.9178811Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:53:05.9179365Z   ---
2026-12-23T04:53:05.9179636Z   duration_ms: 1688.026048
2026-12-23T04:53:05.9179945Z   type: 'test'
2026-12-23T04:53:05.9180195Z   ...
2026-12-23T04:53:07.5722170Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:53:07.5723084Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T04:53:07.5723542Z   ---
2026-12-23T04:53:07.5723809Z   duration_ms: 1653.234585
2026-12-23T04:53:07.5724121Z   type: 'test'
2026-12-23T04:53:07.5724374Z   ...
2026-12-23T04:53:07.6975115Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T04:53:07.6975721Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T04:53:07.6976103Z   ---
2026-12-23T04:53:07.6976354Z   duration_ms: 131.151609
2026-12-23T04:53:07.6976640Z   type: 'test'
2026-12-23T04:53:07.6976913Z   ...
2026-12-23T04:53:07.9751384Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T04:53:07.9752047Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T04:53:07.9752306Z   ---
2026-12-23T04:53:07.9752495Z   duration_ms: 277.470292
2026-12-23T04:53:07.9752699Z   type: 'test'
2026-12-23T04:53:07.9752875Z   ...
2026-12-23T04:53:08.1123225Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T04:53:08.1123695Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T04:53:08.1135499Z   ---
2026-12-23T04:53:08.1135717Z   duration_ms: 137.095205
2026-12-23T04:53:08.1135937Z   type: 'test'
2026-12-23T04:53:08.1136109Z   ...
2026-12-23T04:53:08.2275158Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T04:53:08.2275893Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T04:53:08.2276280Z   ---
2026-12-23T04:53:08.2276533Z   duration_ms: 115.055321
2026-12-23T04:53:08.2276829Z   type: 'test'
2026-12-23T04:53:08.2277079Z   ...
2026-12-23T04:53:08.3501210Z # Subtest: Chromium adapter generic unknown
2026-12-23T04:53:08.3503682Z ok 7 - Chromium adapter generic unknown
2026-12-23T04:53:08.3504059Z   ---
2026-12-23T04:53:08.3504331Z   duration_ms: 122.39627
2026-12-23T04:53:08.3504623Z   type: 'test'
2026-12-23T04:53:08.3504868Z   ...
2026-12-23T04:53:08.6473496Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T04:53:08.6474576Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T04:53:08.6475066Z   ---
2026-12-23T04:53:08.6475437Z   duration_ms: 297.12855
2026-12-23T04:53:08.6475892Z   type: 'test'
2026-12-23T04:53:08.6485339Z   ...
2026-12-23T04:53:08.7981323Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T04:53:08.7982152Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T04:53:08.7982451Z   ---
2026-12-23T04:53:08.7982636Z   duration_ms: 149.49235
2026-12-23T04:53:08.7982854Z   type: 'test'
2026-12-23T04:53:08.7983030Z   ...
2026-12-23T04:53:08.9913395Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T04:53:08.9914123Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T04:53:08.9914526Z   ---
2026-12-23T04:53:08.9914841Z   duration_ms: 194.341815
2026-12-23T04:53:08.9915207Z   type: 'test'
2026-12-23T04:53:08.9915519Z   ...
2026-12-23T04:53:09.1353830Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T04:53:09.1354811Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T04:53:09.1355267Z   ---
2026-12-23T04:53:09.1355529Z   duration_ms: 144.203691
2026-12-23T04:53:09.1355748Z   type: 'test'
2026-12-23T04:53:09.1355940Z   ...
2026-12-23T04:53:09.2793143Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T04:53:09.2793988Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T04:53:09.2794451Z   ---
2026-12-23T04:53:09.2794702Z   duration_ms: 143.656252
2026-12-23T04:53:09.2795014Z   type: 'test'
2026-12-23T04:53:09.2795709Z   ...
2026-12-23T04:53:09.6026298Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T04:53:09.6027629Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T04:53:09.6028579Z   ---
2026-12-23T04:53:09.6029040Z   duration_ms: 318.995148
2026-12-23T04:53:09.6029542Z   type: 'test'
2026-12-23T04:53:09.6029984Z   ...
2026-12-23T04:53:09.6030749Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T04:53:09.6031737Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T04:53:09.6032457Z   ---
2026-12-23T04:53:09.6032901Z   duration_ms: 0.613356
2026-12-23T04:53:09.6033373Z   type: 'test'
2026-12-23T04:53:09.6033826Z   ...
2026-12-23T04:53:09.6034478Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T04:53:09.6035305Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T04:53:09.6035956Z   ---
2026-12-23T04:53:09.6036432Z   duration_ms: 0.142891
2026-12-23T04:53:09.6036895Z   type: 'test'
2026-12-23T04:53:09.6037288Z   ...
2026-12-23T04:53:09.6037982Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T04:53:09.6038698Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T04:53:09.6039238Z   ---
2026-12-23T04:53:09.6039628Z   duration_ms: 0.130663
2026-12-23T04:53:09.6040035Z   type: 'test'
2026-12-23T04:53:09.6040420Z   ...
2026-12-23T04:53:09.6041082Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T04:53:09.6041831Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T04:53:09.6042285Z   ---
2026-12-23T04:53:09.6042556Z   duration_ms: 0.419059
2026-12-23T04:53:09.6042882Z   type: 'test'
2026-12-23T04:53:09.6043195Z   ...
2026-12-23T04:53:09.6043645Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T04:53:09.6044302Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T04:53:09.6044933Z   ---
2026-12-23T04:53:09.6045305Z   duration_ms: 0.095431
2026-12-23T04:53:09.6045716Z   type: 'test'
2026-12-23T04:53:09.6046029Z   ...
2026-12-23T04:53:09.6046508Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T04:53:09.6047177Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T04:53:09.6047585Z   ---
2026-12-23T04:53:09.6048096Z   duration_ms: 0.155029
2026-12-23T04:53:09.6048431Z   type: 'test'
2026-12-23T04:53:09.6048741Z   ...
2026-12-23T04:53:11.8186078Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:53:11.8187092Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:53:11.8188434Z   ---
2026-12-23T04:53:11.8188744Z   duration_ms: 2215.819884
2026-12-23T04:53:11.8189061Z   type: 'test'
2026-12-23T04:53:11.8189326Z   ...
2026-12-23T04:53:14.4788885Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:53:14.4790381Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:53:14.4791155Z   ---
2026-12-23T04:53:14.4791402Z   duration_ms: 2659.583097
2026-12-23T04:53:14.4791777Z   type: 'test'
2026-12-23T04:53:14.4792024Z   ...
2026-12-23T04:53:14.4792463Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T04:53:14.4793410Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T04:53:14.4793814Z   ---
2026-12-23T04:53:14.4794064Z   duration_ms: 0.54269
2026-12-23T04:53:14.4794336Z   type: 'test'
2026-12-23T04:53:14.4794572Z   ...
2026-12-23T04:53:16.9735613Z # Subtest: functional guarded platform fixture generic
2026-12-23T04:53:16.9737180Z ok 23 - functional guarded platform fixture generic
2026-12-23T04:53:16.9737470Z   ---
2026-12-23T04:53:16.9737645Z   duration_ms: 2494.737875
2026-12-23T04:53:16.9738036Z   type: 'test'
2026-12-23T04:53:16.9738494Z   ...
2026-12-23T04:53:19.4586886Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T04:53:19.4587938Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T04:53:19.4588374Z   ---
2026-12-23T04:53:19.4588780Z   duration_ms: 2485.024731
2026-12-23T04:53:19.4589105Z   type: 'test'
2026-12-23T04:53:19.4589279Z   ...
2026-12-23T04:53:21.9673262Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T04:53:21.9674195Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T04:53:21.9674672Z   ---
2026-12-23T04:53:21.9675181Z   duration_ms: 2508.413272
2026-12-23T04:53:21.9675528Z   type: 'test'
2026-12-23T04:53:21.9675794Z   ...
2026-12-23T04:53:24.9032271Z # Subtest: functional guarded platform fixture Magento
2026-12-23T04:53:24.9033266Z ok 26 - functional guarded platform fixture Magento
2026-12-23T04:53:24.9034689Z   ---
2026-12-23T04:53:24.9034950Z   duration_ms: 2935.726893
2026-12-23T04:53:24.9035360Z   type: 'test'
2026-12-23T04:53:24.9035630Z   ...
2026-12-23T04:53:28.0281541Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T04:53:28.0283516Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T04:53:28.0284067Z   ---
2026-12-23T04:53:28.0284315Z   duration_ms: 3120.242869
2026-12-23T04:53:28.0284618Z   type: 'test'
2026-12-23T04:53:28.0284854Z   ...
2026-12-23T04:53:28.0285247Z # Subtest: financial threshold boundaries after discount
2026-12-23T04:53:28.0286058Z ok 28 - financial threshold boundaries after discount
2026-12-23T04:53:28.0286495Z   ---
2026-12-23T04:53:28.0286730Z   duration_ms: 0.553735
2026-12-23T04:53:28.0287004Z   type: 'test'
2026-12-23T04:53:28.0287250Z   ...
2026-12-23T04:53:28.0290175Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:53:28.0290913Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:53:28.0291345Z   ---
2026-12-23T04:53:28.0296249Z   duration_ms: 0.228547
2026-12-23T04:53:28.0296533Z   type: 'test'
2026-12-23T04:53:28.0296803Z   ...
2026-12-23T04:53:28.0297265Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T04:53:28.0298028Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T04:53:28.0298458Z   ---
2026-12-23T04:53:28.0298695Z   duration_ms: 0.206464
2026-12-23T04:53:28.0298960Z   type: 'test'
2026-12-23T04:53:28.0299203Z   ...
2026-12-23T04:53:28.0299578Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T04:53:28.0299960Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T04:53:28.0300214Z   ---
2026-12-23T04:53:28.0300384Z   duration_ms: 0.130763
2026-12-23T04:53:28.0300573Z   type: 'test'
2026-12-23T04:53:28.0300743Z   ...
2026-12-23T04:53:28.2203581Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:53:28.2204463Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:53:28.2204985Z   ---
2026-12-23T04:53:28.2205275Z   duration_ms: 195.572107
2026-12-23T04:53:28.2205528Z   type: 'test'
2026-12-23T04:53:28.2205702Z   ...
2026-12-23T04:53:29.3152667Z # Subtest: guarded selector recovery approved
2026-12-23T04:53:29.3154741Z ok 33 - guarded selector recovery approved
2026-12-23T04:53:29.3155102Z   ---
2026-12-23T04:53:29.3155348Z   duration_ms: 1094.742919
2026-12-23T04:53:29.3155634Z   type: 'test'
2026-12-23T04:53:29.3155886Z   ...
2026-12-23T04:53:30.4171434Z # Subtest: guarded selector recovery missing
2026-12-23T04:53:30.4172044Z ok 34 - guarded selector recovery missing
2026-12-23T04:53:30.4172433Z   ---
2026-12-23T04:53:30.4172692Z   duration_ms: 1101.747412
2026-12-23T04:53:30.4173097Z   type: 'test'
2026-12-23T04:53:30.4173418Z   ...
2026-12-23T04:53:31.5407870Z # Subtest: guarded selector recovery wrong-path
2026-12-23T04:53:31.5408772Z ok 35 - guarded selector recovery wrong-path
2026-12-23T04:53:31.5409548Z   ---
2026-12-23T04:53:31.5410129Z   duration_ms: 1122.07121
2026-12-23T04:53:31.5410471Z   type: 'test'
2026-12-23T04:53:31.5411131Z   ...
2026-12-23T04:53:33.0093662Z # Subtest: guarded selector recovery ambiguous
2026-12-23T04:53:33.0094281Z ok 36 - guarded selector recovery ambiguous
2026-12-23T04:53:33.0094668Z   ---
2026-12-23T04:53:33.0094930Z   duration_ms: 1470.283937
2026-12-23T04:53:33.0095289Z   type: 'test'
2026-12-23T04:53:33.0095474Z   ...
2026-12-23T04:53:34.1446879Z # Subtest: guarded selector recovery wrong-target
2026-12-23T04:53:34.1447472Z ok 37 - guarded selector recovery wrong-target
2026-12-23T04:53:34.1448154Z   ---
2026-12-23T04:53:34.1448541Z   duration_ms: 1138.267339
2026-12-23T04:53:34.1448836Z   type: 'test'
2026-12-23T04:53:34.1449084Z   ...
2026-12-23T04:53:34.1667582Z 1..37
2026-12-23T04:53:34.1668016Z # tests 37
2026-12-23T04:53:34.1668252Z # suites 0
2026-12-23T04:53:34.1668490Z # pass 37
2026-12-23T04:53:34.1668735Z # fail 0
2026-12-23T04:53:34.1668962Z # cancelled 0
2026-12-23T04:53:34.1669218Z # skipped 0
2026-12-23T04:53:34.1669558Z # todo 0
2026-12-23T04:53:34.1669911Z # duration_ms 30285.633105
2026-12-23T04:53:34.1751327Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T04:53:34.1751695Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T04:53:34.1785329Z shell: /usr/bin/bash -e {0}
2026-12-23T04:53:34.1785557Z ##[endgroup]
2026-12-23T04:53:34.2185700Z TAP version 13
2026-12-23T04:53:34.6078077Z # (node:6250) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:53:34.6079925Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:53:34.6190766Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T04:53:34.6196309Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T04:53:34.6197044Z   ---
2026-12-23T04:53:34.6208189Z   duration_ms: 21.912719
2026-12-23T04:53:34.6208553Z   type: 'test'
2026-12-23T04:53:34.6208868Z   ...
2026-12-23T04:53:34.6209444Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:53:34.6210109Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:53:34.6210528Z   ---
2026-12-23T04:53:34.6210821Z   duration_ms: 1.063737
2026-12-23T04:53:34.6211166Z   type: 'test'
2026-12-23T04:53:34.6211468Z   ...
2026-12-23T04:53:34.6211870Z # Subtest: timeout before commit permits safe retry
2026-12-23T04:53:34.6212509Z ok 3 - timeout before commit permits safe retry
2026-12-23T04:53:34.6212851Z   ---
2026-12-23T04:53:34.6213096Z   duration_ms: 0.9428
2026-12-23T04:53:34.6213355Z   type: 'test'
2026-12-23T04:53:34.6213586Z   ...
2026-12-23T04:53:34.6214012Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T04:53:34.6214599Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T04:53:34.6214985Z   ---
2026-12-23T04:53:34.6215216Z   duration_ms: 0.131394
2026-12-23T04:53:34.6215484Z   type: 'test'
2026-12-23T04:53:34.6215714Z   ...
2026-12-23T04:53:34.6216086Z # Subtest: decline and cancellation never create orders
2026-12-23T04:53:34.6216606Z ok 5 - decline and cancellation never create orders
2026-12-23T04:53:34.6216966Z   ---
2026-12-23T04:53:34.6217193Z   duration_ms: 0.229238
2026-12-23T04:53:34.6217463Z   type: 'test'
2026-12-23T04:53:34.6217825Z   ...
2026-12-23T04:53:34.6218795Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:53:34.6220709Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:53:34.6221230Z   ---
2026-12-23T04:53:34.6221545Z   duration_ms: 7.301309
2026-12-23T04:53:34.6221824Z   type: 'test'
2026-12-23T04:53:34.6222062Z   ...
2026-12-23T04:53:35.1281952Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:53:35.1283039Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:53:35.1283659Z   ---
2026-12-23T04:53:35.1283975Z   duration_ms: 842.906388
2026-12-23T04:53:35.1284437Z   type: 'test'
2026-12-23T04:53:35.1284719Z   ...
2026-12-23T04:53:35.1484666Z 1..7
2026-12-23T04:53:35.1484951Z # tests 7
2026-12-23T04:53:35.1485146Z # suites 0
2026-12-23T04:53:35.1485388Z # pass 7
2026-12-23T04:53:35.1485609Z # fail 0
2026-12-23T04:53:35.1485788Z # cancelled 0
2026-12-23T04:53:35.1486046Z # skipped 0
2026-12-23T04:53:35.1486282Z # todo 0
2026-12-23T04:53:35.1486491Z # duration_ms 939.906921
2026-12-23T04:53:35.1560083Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T04:53:35.1560397Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T04:53:35.1593786Z shell: /usr/bin/bash -e {0}
2026-12-23T04:53:35.1594009Z ##[endgroup]
2026-12-23T04:53:35.2126672Z (node:6332) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:53:35.2127645Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:53:35.8546203Z 
2026-12-23T04:53:35.8546680Z Running 16 tests using 2 workers
2026-12-23T04:53:35.8547478Z 
2026-12-23T04:53:36.2570047Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (40ms)
2026-12-23T04:53:36.2747541Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (45ms)
2026-12-23T04:53:36.2854317Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (19ms)
2026-12-23T04:53:36.3096562Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (20ms)
2026-12-23T04:53:36.3098537Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (30ms)
2026-12-23T04:53:36.3299607Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (12ms)
2026-12-23T04:53:36.3320604Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (11ms)
2026-12-23T04:53:36.3460227Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (15ms)
2026-12-23T04:53:36.3499402Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (13ms)
2026-12-23T04:53:36.9090882Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (481ms)
2026-12-23T04:53:36.9998628Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (566ms)
2026-12-23T04:53:37.2424813Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (295ms)
2026-12-23T04:53:37.4558870Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (451ms)
2026-12-23T04:53:37.5819712Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (333ms)
2026-12-23T04:53:37.8499560Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (387ms)
2026-12-23T04:53:37.8894946Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (304ms)
2026-12-23T04:53:37.9357954Z 
2026-12-23T04:53:37.9361493Z   16 passed (2.2s)
2026-12-23T04:53:38.3928357Z 
2026-12-23T04:53:38.3929344Z Running 16 tests using 2 workers
2026-12-23T04:53:38.3929720Z 
2026-12-23T04:53:38.8030024Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (34ms)
2026-12-23T04:53:38.8300080Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (20ms)
2026-12-23T04:53:38.8549683Z   ✘   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (56ms)
2026-12-23T04:53:38.8840479Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (28ms)
2026-12-23T04:53:39.3359086Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (52ms)
2026-12-23T04:53:39.3436858Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (51ms)
2026-12-23T04:53:39.7669388Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (36ms)
2026-12-23T04:53:39.7889562Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (47ms)
2026-12-23T04:53:39.8246109Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (32ms)
2026-12-23T04:53:40.7320115Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (478ms)
2026-12-23T04:53:40.8132393Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (469ms)
2026-12-23T04:53:41.0256792Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (287ms)
2026-12-23T04:53:41.7221780Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (869ms)
2026-12-23T04:53:42.8388983Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (1.8s)
2026-12-23T04:53:43.3448438Z   ✘  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (451ms)
2026-12-23T04:53:43.3610765Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (1.2s)
2026-12-23T04:53:43.4151901Z 
2026-12-23T04:53:43.4156195Z 
2026-12-23T04:53:43.4163404Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T04:53:43.4164027Z 
2026-12-23T04:53:43.4164208Z     Error: API-TYPE price
2026-12-23T04:53:43.4164399Z 
2026-12-23T04:53:43.4164675Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:53:43.4164981Z 
2026-12-23T04:53:43.4165099Z     Expected: "number"
2026-12-23T04:53:43.4165399Z     Received: "string"
2026-12-23T04:53:43.4165550Z 
2026-12-23T04:53:43.4165767Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:53:43.4166270Z       38 |             const value=field(body,check.path);
2026-12-23T04:53:43.4167279Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:53:43.4168552Z          |                                                                                                                                            ^
2026-12-23T04:53:43.4169520Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:53:43.4170177Z       41 |           }
2026-12-23T04:53:43.4170460Z       42 |         }
2026-12-23T04:53:43.4171123Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-5ztxSp/tests/api.spec.ts:39:140
2026-12-23T04:53:43.4171696Z 
2026-12-23T04:53:43.4171837Z     Error: API-VALUE price
2026-12-23T04:53:43.4172047Z 
2026-12-23T04:53:43.4172273Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:53:43.4172566Z 
2026-12-23T04:53:43.4172686Z     Expected: 1200
2026-12-23T04:53:43.4172962Z     Received: "1200"
2026-12-23T04:53:43.4173138Z 
2026-12-23T04:53:43.4173345Z       38 |             const value=field(body,check.path);
2026-12-23T04:53:43.4174318Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:53:43.4175586Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:53:43.4176337Z          |                                                                                             ^
2026-12-23T04:53:43.4176783Z       41 |           }
2026-12-23T04:53:43.4177059Z       42 |         }
2026-12-23T04:53:43.4178286Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:53:43.4179641Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-5ztxSp/tests/api.spec.ts:40:93
2026-12-23T04:53:43.4180158Z 
2026-12-23T04:53:43.4181198Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T04:53:43.4181724Z 
2026-12-23T04:53:43.4182638Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:53:43.4183490Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:53:43.4183982Z     Usage:
2026-12-23T04:53:43.4184080Z 
2026-12-23T04:53:43.4185698Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:53:43.4186195Z 
2026-12-23T04:53:43.4186547Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:53:43.4186787Z 
2026-12-23T04:53:43.4187223Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:53:43.4187547Z 
2026-12-23T04:53:43.4187640Z     Error: API-CONTENT-TYPE
2026-12-23T04:53:43.4187953Z 
2026-12-23T04:53:43.4188074Z     expect(received).toMatch(expected)
2026-12-23T04:53:43.4188224Z 
2026-12-23T04:53:43.4188383Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T04:53:43.4188721Z     Received string:  "application/json-seq"
2026-12-23T04:53:43.4188887Z 
2026-12-23T04:53:43.4189026Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:53:43.4189404Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:53:43.4189918Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:53:43.4190327Z          |                                                 ^
2026-12-23T04:53:43.4190698Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:53:43.4191187Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:53:43.4191594Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:53:43.4192043Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-5ztxSp/tests/api.spec.ts:34:49
2026-12-23T04:53:43.4192352Z 
2026-12-23T04:53:43.4192714Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:53:43.4193022Z 
2026-12-23T04:53:43.4193358Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:53:43.4193884Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:53:43.4194223Z     Usage:
2026-12-23T04:53:43.4194316Z 
2026-12-23T04:53:43.4194683Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:53:43.4195006Z 
2026-12-23T04:53:43.4195279Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:53:43.4195492Z 
2026-12-23T04:53:43.4195845Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T04:53:43.4196140Z 
2026-12-23T04:53:43.4196403Z     Error: API-HEADER X-Stock-Version
2026-12-23T04:53:43.4196560Z 
2026-12-23T04:53:43.4196692Z     expect(received).toContain(expected) // indexOf
2026-12-23T04:53:43.4196873Z 
2026-12-23T04:53:43.4196968Z     Expected substring: "v2"
2026-12-23T04:53:43.4197180Z     Received string:    "v1"
2026-12-23T04:53:43.4197306Z 
2026-12-23T04:53:43.4197516Z       27 |         const headers = r.headers();
2026-12-23T04:53:43.4198009Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:53:43.4198419Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T04:53:43.4198793Z          |                                                                    ^
2026-12-23T04:53:43.4199044Z       30 |         }
2026-12-23T04:53:43.4199382Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T04:53:43.4199766Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:53:43.4200219Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-5ztxSp/tests/api.spec.ts:29:68
2026-12-23T04:53:43.4200525Z 
2026-12-23T04:53:43.4200859Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T04:53:43.4201149Z 
2026-12-23T04:53:43.4201474Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:53:43.4202059Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:53:43.4202379Z     Usage:
2026-12-23T04:53:43.4202467Z 
2026-12-23T04:53:43.4202812Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:53:43.4203116Z 
2026-12-23T04:53:43.4203379Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:53:43.4203601Z 
2026-12-23T04:53:43.4203901Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T04:53:43.4204190Z 
2026-12-23T04:53:43.4204270Z     Error: API-STATUS
2026-12-23T04:53:43.4204394Z 
2026-12-23T04:53:43.4204543Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:53:43.4204725Z 
2026-12-23T04:53:43.4204804Z     Expected: 204
2026-12-23T04:53:43.4204993Z     Received: 200
2026-12-23T04:53:43.4205098Z 
2026-12-23T04:53:43.4205262Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:53:43.4205495Z       24 |         }
2026-12-23T04:53:43.4205760Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:53:43.4206071Z          |                                          ^
2026-12-23T04:53:43.4206528Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:53:43.4206904Z       27 |         const headers = r.headers();
2026-12-23T04:53:43.4207227Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:53:43.4207837Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-5ztxSp/tests/api.spec.ts:25:42
2026-12-23T04:53:43.4208153Z 
2026-12-23T04:53:43.4208483Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T04:53:43.4208782Z 
2026-12-23T04:53:43.4209107Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:53:43.4209611Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:53:43.4209919Z     Usage:
2026-12-23T04:53:43.4210010Z 
2026-12-23T04:53:43.4210344Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:53:43.4210642Z 
2026-12-23T04:53:43.4210905Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:53:43.4211128Z 
2026-12-23T04:53:43.4211438Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T04:53:43.4211841Z 
2026-12-23T04:53:43.4211927Z     Error: API-JSON-PARSE
2026-12-23T04:53:43.4212055Z 
2026-12-23T04:53:43.4212271Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:53:43.4212883Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:53:43.4213418Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:53:43.4213814Z          |                                                           ^
2026-12-23T04:53:43.4214236Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:53:43.4214632Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:53:43.4214938Z       38 |             const value=field(body,check.path);
2026-12-23T04:53:43.4215381Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-5ztxSp/tests/api.spec.ts:35:59
2026-12-23T04:53:43.4215951Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-5ztxSp/tests/api.spec.ts:35:24
2026-12-23T04:53:43.4216237Z 
2026-12-23T04:53:43.4216602Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T04:53:43.4216906Z 
2026-12-23T04:53:43.4217215Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:53:43.4217849Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:53:43.4218181Z     Usage:
2026-12-23T04:53:43.4218284Z 
2026-12-23T04:53:43.4218627Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:53:43.4218939Z 
2026-12-23T04:53:43.4219217Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:53:43.4219457Z 
2026-12-23T04:53:43.4219758Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T04:53:43.4220030Z 
2026-12-23T04:53:43.4220120Z     Error: API-STATUS
2026-12-23T04:53:43.4220236Z 
2026-12-23T04:53:43.4220387Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:53:43.4220588Z 
2026-12-23T04:53:43.4220663Z     Expected: 404
2026-12-23T04:53:43.4220845Z     Received: 403
2026-12-23T04:53:43.4220941Z 
2026-12-23T04:53:43.4221103Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:53:43.4221333Z       24 |         }
2026-12-23T04:53:43.4221608Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:53:43.4221918Z          |                                          ^
2026-12-23T04:53:43.4222369Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:53:43.4222757Z       27 |         const headers = r.headers();
2026-12-23T04:53:43.4223190Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:53:43.4223657Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-5ztxSp/tests/api.spec.ts:25:42
2026-12-23T04:53:43.4223947Z 
2026-12-23T04:53:43.4224384Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T04:53:43.4224693Z 
2026-12-23T04:53:43.4224991Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:53:43.4225519Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:53:43.4225846Z     Usage:
2026-12-23T04:53:43.4225942Z 
2026-12-23T04:53:43.4226285Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:53:43.4226610Z 
2026-12-23T04:53:43.4226886Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:53:43.4227117Z 
2026-12-23T04:53:43.4227419Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T04:53:43.4227818Z 
2026-12-23T04:53:43.4227961Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T04:53:43.4228096Z 
2026-12-23T04:53:43.4228224Z     expect(received).toHaveLength(expected)
2026-12-23T04:53:43.4228389Z 
2026-12-23T04:53:43.4228464Z     Expected length: 1
2026-12-23T04:53:43.4228695Z     Received length: 2
2026-12-23T04:53:43.4229062Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T04:53:43.4229321Z 
2026-12-23T04:53:43.4229429Z       40 |         const body=await r.json();
2026-12-23T04:53:43.4229753Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T04:53:43.4230148Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T04:53:43.4230500Z          |                                                   ^
2026-12-23T04:53:43.4231159Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T04:53:43.4231824Z       44 |       });
2026-12-23T04:53:43.4241515Z       45 |     }
2026-12-23T04:53:43.4242161Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-5ztxSp/tests/sandbox.spec.ts:42:51
2026-12-23T04:53:43.4242606Z 
2026-12-23T04:53:43.4242984Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:53:43.4243606Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T04:53:43.4244203Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:53:43.4244418Z 
2026-12-23T04:53:43.4244722Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:53:43.4245454Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T04:53:43.4246023Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:53:43.4246249Z 
2026-12-23T04:53:43.4246716Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T04:53:43.4247055Z 
2026-12-23T04:53:43.4247366Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:53:43.4248076Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:53:43.4248416Z     Usage:
2026-12-23T04:53:43.4248516Z 
2026-12-23T04:53:43.4248902Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:53:43.4249243Z 
2026-12-23T04:53:43.4249511Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:53:43.4249752Z 
2026-12-23T04:53:43.4250074Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T04:53:43.4250339Z 
2026-12-23T04:53:43.4250450Z     Error: CRM-RECEIPT-MISSING
2026-12-23T04:53:43.4250592Z 
2026-12-23T04:53:43.4250746Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:53:43.4250932Z 
2026-12-23T04:53:43.4251023Z     - Expected  - 6
2026-12-23T04:53:43.4251208Z     + Received  + 1
2026-12-23T04:53:43.4251311Z 
2026-12-23T04:53:43.4251382Z     - Array [
2026-12-23T04:53:43.4251555Z     -   Object {
2026-12-23T04:53:43.4251763Z     -     "email": "qa@example.invalid",
2026-12-23T04:53:43.4252036Z     -     "message": "Synthetic QA fixture message",
2026-12-23T04:53:43.4252278Z     -   },
2026-12-23T04:53:43.4252442Z     - ]
2026-12-23T04:53:43.4252598Z     + Array []
2026-12-23T04:53:43.4252697Z 
2026-12-23T04:53:43.4252854Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T04:53:43.4253159Z       72 |       const body=await r.json();
2026-12-23T04:53:43.4253670Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T04:53:43.4254163Z          |                                                   ^
2026-12-23T04:53:43.4254400Z       74 |     });
2026-12-23T04:53:43.4254568Z       75 |   });
2026-12-23T04:53:43.4254740Z       76 | }
2026-12-23T04:53:43.4255120Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-5ztxSp/tests/sandbox.spec.ts:73:51
2026-12-23T04:53:43.4255422Z 
2026-12-23T04:53:43.4255734Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:53:43.4256284Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T04:53:43.4256824Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:53:43.4257167Z 
2026-12-23T04:53:43.4257457Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:53:43.4258088Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T04:53:43.4258612Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:53:43.4258827Z 
2026-12-23T04:53:43.4259155Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T04:53:43.4259455Z 
2026-12-23T04:53:43.4259761Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:53:43.4260269Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:53:43.4260610Z     Usage:
2026-12-23T04:53:43.4260702Z 
2026-12-23T04:53:43.4261051Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:53:43.4261384Z 
2026-12-23T04:53:43.4261658Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:53:43.4261872Z 
2026-12-23T04:53:43.4261950Z   8 failed
2026-12-23T04:53:43.4262340Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T04:53:43.4263013Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:53:43.4263549Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T04:53:43.4264078Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T04:53:43.4264612Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T04:53:43.4265147Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T04:53:43.4265716Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T04:53:43.4266296Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T04:53:43.4266653Z   8 passed (5.1s)
2026-12-23T04:53:43.8814866Z 
2026-12-23T04:53:43.8815776Z Running 16 tests using 2 workers
2026-12-23T04:53:43.8816519Z 
2026-12-23T04:53:44.3217470Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (44ms)
2026-12-23T04:53:44.3458993Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (15ms)
2026-12-23T04:53:44.3492804Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (50ms)
2026-12-23T04:53:44.3721886Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (17ms)
2026-12-23T04:53:44.3919956Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (12ms)
2026-12-23T04:53:44.4080938Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (39ms)
2026-12-23T04:53:44.4103674Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (15ms)
2026-12-23T04:53:44.4238377Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (10ms)
2026-12-23T04:53:44.8969517Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (419ms)
2026-12-23T04:53:45.1338091Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (40ms)
2026-12-23T04:53:45.1764688Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (269ms)
2026-12-23T04:53:45.5667555Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (373ms)
2026-12-23T04:53:45.6582743Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (477ms)
2026-12-23T04:53:45.9222494Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (349ms)
2026-12-23T04:53:46.0397136Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (375ms)
2026-12-23T04:53:46.1815224Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (255ms)
2026-12-23T04:53:46.2420695Z 
2026-12-23T04:53:46.2424064Z 
2026-12-23T04:53:46.2430523Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:53:46.2431039Z 
2026-12-23T04:53:46.2431190Z     Error: API-VALUE items
2026-12-23T04:53:46.2431395Z 
2026-12-23T04:53:46.2431613Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:53:46.2431909Z 
2026-12-23T04:53:46.2432034Z     - Expected  - 1
2026-12-23T04:53:46.2432302Z     + Received  + 1
2026-12-23T04:53:46.2432456Z 
2026-12-23T04:53:46.2432559Z       Array [
2026-12-23T04:53:46.2432818Z         Object {
2026-12-23T04:53:46.2433073Z           "page": 2,
2026-12-23T04:53:46.2433374Z     -     "sku": "T44",
2026-12-23T04:53:46.2433592Z     +     "sku": "T43",
2026-12-23T04:53:46.2433778Z         },
2026-12-23T04:53:46.2433942Z       ]
2026-12-23T04:53:46.2434036Z 
2026-12-23T04:53:46.2434178Z       38 |             const value=field(body,check.path);
2026-12-23T04:53:46.2434778Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:53:46.2435468Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:53:46.2435948Z          |                                                                                             ^
2026-12-23T04:53:46.2436218Z       41 |           }
2026-12-23T04:53:46.2436395Z       42 |         }
2026-12-23T04:53:46.2437039Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:53:46.2438175Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-5ztxSp/tests/api.spec.ts:40:93
2026-12-23T04:53:46.2438634Z 
2026-12-23T04:53:46.2439125Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:53:46.2439765Z 
2026-12-23T04:53:46.2440316Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:53:46.2440977Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:53:46.2441350Z     Usage:
2026-12-23T04:53:46.2441491Z 
2026-12-23T04:53:46.2441918Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:53:46.2442237Z 
2026-12-23T04:53:46.2442518Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:53:46.2442952Z 
2026-12-23T04:53:46.2443023Z   1 failed
2026-12-23T04:53:46.2443426Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:53:46.2443769Z   15 passed (2.4s)
2026-12-23T04:53:46.2568347Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T04:53:46.3582190Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T04:53:46.3582618Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T04:53:46.3615458Z shell: /usr/bin/bash -e {0}
2026-12-23T04:53:46.3615682Z ##[endgroup]
2026-12-23T04:53:46.3982007Z TAP version 13
2026-12-23T04:53:46.4303796Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T04:53:46.4306831Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T04:53:46.4307386Z   ---
2026-12-23T04:53:46.4307653Z   duration_ms: 0.815903
2026-12-23T04:53:46.4308118Z   type: 'test'
2026-12-23T04:53:46.4308373Z   ...
2026-12-23T04:53:46.4311189Z # Subtest: API-VALUE price
2026-12-23T04:53:46.4315119Z ok 2 - API-VALUE price
2026-12-23T04:53:46.4315568Z   ---
2026-12-23T04:53:46.4315908Z   duration_ms: 0.288776
2026-12-23T04:53:46.4316330Z   type: 'test'
2026-12-23T04:53:46.4316706Z   ...
2026-12-23T04:53:46.4317136Z # Subtest: ECONNREFUSED
2026-12-23T04:53:46.4317545Z ok 3 - ECONNREFUSED
2026-12-23T04:53:46.4318247Z   ---
2026-12-23T04:53:46.4318630Z   duration_ms: 0.078886
2026-12-23T04:53:46.4319061Z   type: 'test'
2026-12-23T04:53:46.4319461Z   ...
2026-12-23T04:53:46.4319942Z # Subtest: strict mode violation
2026-12-23T04:53:46.4320458Z ok 4 - strict mode violation
2026-12-23T04:53:46.4320911Z   ---
2026-12-23T04:53:46.4321303Z   duration_ms: 0.657048
2026-12-23T04:53:46.4321724Z   type: 'test'
2026-12-23T04:53:46.4322110Z   ...
2026-12-23T04:53:46.4322544Z # Subtest: arbitrary failure
2026-12-23T04:53:46.4323015Z ok 5 - arbitrary failure
2026-12-23T04:53:46.4323433Z   ---
2026-12-23T04:53:46.4323799Z   duration_ms: 0.23015
2026-12-23T04:53:46.4324219Z   type: 'test'
2026-12-23T04:53:46.4324612Z   ...
2026-12-23T04:53:46.4325143Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T04:53:46.4325812Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T04:53:46.4326348Z   ---
2026-12-23T04:53:46.4326745Z   duration_ms: 0.110452
2026-12-23T04:53:46.4327176Z   type: 'test'
2026-12-23T04:53:46.4327564Z   ...
2026-12-23T04:53:46.4328450Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:53:46.4329409Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:53:46.4330022Z   ---
2026-12-23T04:53:46.4330392Z   duration_ms: 0.771097
2026-12-23T04:53:46.4330793Z   type: 'test'
2026-12-23T04:53:46.4331162Z   ...
2026-12-23T04:53:46.4397176Z 1..7
2026-12-23T04:53:46.4397450Z # tests 7
2026-12-23T04:53:46.4397880Z # suites 0
2026-12-23T04:53:46.4398130Z # pass 7
2026-12-23T04:53:46.4398491Z # fail 0
2026-12-23T04:53:46.4398797Z # cancelled 0
2026-12-23T04:53:46.4399132Z # skipped 0
2026-12-23T04:53:46.4399474Z # todo 0
2026-12-23T04:53:46.4399834Z # duration_ms 50.494261
2026-12-23T04:53:46.4467117Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T04:53:46.4467526Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T04:53:46.4500777Z shell: /usr/bin/bash -e {0}
2026-12-23T04:53:46.4500998Z ##[endgroup]
2026-12-23T04:53:46.4887649Z TAP version 13
2026-12-23T04:53:46.9712629Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T04:53:46.9719281Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T04:53:46.9719908Z   ---
2026-12-23T04:53:46.9720317Z   duration_ms: 155.057009
2026-12-23T04:53:46.9720636Z   type: 'test'
2026-12-23T04:53:46.9720910Z   ...
2026-12-23T04:53:47.0945203Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T04:53:47.0946079Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T04:53:47.0946665Z   ---
2026-12-23T04:53:47.0947414Z   duration_ms: 123.186991
2026-12-23T04:53:47.0948112Z   type: 'test'
2026-12-23T04:53:47.0948630Z   ...
2026-12-23T04:53:47.2339899Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T04:53:47.2340921Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T04:53:47.2341458Z   ---
2026-12-23T04:53:47.2341724Z   duration_ms: 140.034676
2026-12-23T04:53:47.2342107Z   type: 'test'
2026-12-23T04:53:47.2342342Z   ...
2026-12-23T04:53:47.3413864Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T04:53:47.3414666Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T04:53:47.3415300Z   ---
2026-12-23T04:53:47.3415526Z   duration_ms: 107.616119
2026-12-23T04:53:47.3415746Z   type: 'test'
2026-12-23T04:53:47.3415940Z   ...
2026-12-23T04:53:47.4547990Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T04:53:47.4548836Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T04:53:47.4549377Z   ---
2026-12-23T04:53:47.4549683Z   duration_ms: 113.550307
2026-12-23T04:53:47.4549996Z   type: 'test'
2026-12-23T04:53:47.4550248Z   ...
2026-12-23T04:53:47.4726924Z 1..5
2026-12-23T04:53:47.4727189Z # tests 5
2026-12-23T04:53:47.4727432Z # suites 0
2026-12-23T04:53:47.4727666Z # pass 5
2026-12-23T04:53:47.4728089Z # fail 0
2026-12-23T04:53:47.4728540Z # cancelled 0
2026-12-23T04:53:47.4728902Z # skipped 0
2026-12-23T04:53:47.4729254Z # todo 0
2026-12-23T04:53:47.4729665Z # duration_ms 992.951631
2026-12-23T04:53:47.4801647Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T04:53:47.4802078Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T04:53:47.4837060Z shell: /usr/bin/bash -e {0}
2026-12-23T04:53:47.4837277Z ##[endgroup]
2026-12-23T04:53:47.5212114Z TAP version 13
2026-12-23T04:53:47.8402954Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T04:53:47.8406367Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T04:53:47.8407013Z   ---
2026-12-23T04:53:47.8409899Z   duration_ms: 1.259637
2026-12-23T04:53:47.8410408Z   type: 'test'
2026-12-23T04:53:47.8410676Z   ...
2026-12-23T04:53:47.8458555Z # Subtest: rejects foreign run and site
2026-12-23T04:53:47.8459254Z ok 2 - rejects foreign run and site
2026-12-23T04:53:47.8484004Z   ---
2026-12-23T04:53:47.8507995Z   duration_ms: 0.249157
2026-12-23T04:53:47.8508467Z   type: 'test'
2026-12-23T04:53:47.8508821Z   ...
2026-12-23T04:53:47.8509719Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T04:53:47.8510641Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T04:53:47.8511342Z   ---
2026-12-23T04:53:47.8511730Z   duration_ms: 0.169911
2026-12-23T04:53:47.8512139Z   type: 'test'
2026-12-23T04:53:47.8512515Z   ...
2026-12-23T04:53:48.0752474Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T04:53:48.0753254Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T04:53:48.0753757Z   ---
2026-12-23T04:53:48.0754012Z   duration_ms: 242.489206
2026-12-23T04:53:48.0754306Z   type: 'test'
2026-12-23T04:53:48.0754557Z   ...
2026-12-23T04:53:48.0912720Z 1..4
2026-12-23T04:53:48.0912994Z # tests 4
2026-12-23T04:53:48.0913238Z # suites 0
2026-12-23T04:53:48.0913488Z # pass 4
2026-12-23T04:53:48.0913776Z # fail 0
2026-12-23T04:53:48.0914150Z # cancelled 0
2026-12-23T04:53:48.0914507Z # skipped 0
2026-12-23T04:53:48.0914860Z # todo 0
2026-12-23T04:53:48.0915265Z # duration_ms 578.912274
2026-12-23T04:53:48.1630203Z Post job cleanup.
2026-12-23T04:53:48.2648136Z (node:7795) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:53:48.2648783Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:53:48.2860695Z Post job cleanup.
2026-12-23T04:53:48.3625453Z [command]/usr/bin/git version
2026-12-23T04:53:48.3668256Z git version 2.56.1
2026-12-23T04:53:48.3702530Z Temporarily overriding HOME='/home/runner/work/_temp/67083f62-8672-4a63-878f-51deceb2aea6' before making global git config changes
2026-12-23T04:53:48.3703508Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:53:48.3707037Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:53:48.3743847Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:53:48.3775067Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:53:48.4054151Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:53:48.4143735Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:53:48.4428969Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:53:48.4490552Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:53:48.5080707Z Cleaning up orphan processes
2026-12-23T04:53:48.5370955Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
