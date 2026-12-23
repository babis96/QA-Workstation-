2026-12-23T05:52:16.1176937Z Current runner version: '2.338.2'
2026-12-23T05:52:16.1194848Z ##[group]Runner Image Provisioner
2026-12-23T05:52:16.1195468Z Hosted Compute Agent
2026-12-23T05:52:16.1195812Z Version: 20261207.648
2026-12-23T05:52:16.1196246Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T05:52:16.1196677Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T05:52:16.1197085Z Worker ID: {5e3eaf3c-a401-43cb-b457-7828a374b472}
2026-12-23T05:52:16.1197526Z Region: eastus
2026-12-23T05:52:16.1197851Z Cloud: Azure
2026-12-23T05:52:16.1198190Z ##[endgroup]
2026-12-23T05:52:16.1198989Z ##[group]Operating System
2026-12-23T05:52:16.1199347Z Ubuntu
2026-12-23T05:52:16.1199723Z 26.04.1
2026-12-23T05:52:16.1200027Z LTS
2026-12-23T05:52:16.1200641Z ##[endgroup]
2026-12-23T05:52:16.1200976Z ##[group]Runner Image
2026-12-23T05:52:16.1201346Z Image: ubuntu-26.04
2026-12-23T05:52:16.1201806Z Version: 20261214.36.1
2026-12-23T05:52:16.1202832Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T05:52:16.1203725Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T05:52:16.1204269Z ##[endgroup]
2026-12-23T05:52:16.1204962Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T05:52:16.1206406Z Contents: read
2026-12-23T05:52:16.1206801Z Metadata: read
2026-12-23T05:52:16.1207136Z ##[endgroup]
2026-12-23T05:52:16.1208442Z Secret source: Actions
2026-12-23T05:52:16.1209085Z Cache mode: write
2026-12-23T05:52:16.1209481Z Prepare workflow directory
2026-12-23T05:52:16.1462288Z Prepare all required actions
2026-12-23T05:52:16.1524083Z Getting action download info
2026-12-23T05:52:16.4124065Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T05:52:16.5313439Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T05:52:16.6439131Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T05:52:16.7820327Z Complete job name: dashboard
2026-12-23T05:52:16.8453986Z ##[group]Run actions/checkout@v4
2026-12-23T05:52:16.8454406Z with:
2026-12-23T05:52:16.8454653Z   persist-credentials: false
2026-12-23T05:52:16.8454956Z   repository: babis96/QA-Workstation-
2026-12-23T05:52:16.8456937Z   token: ***
2026-12-23T05:52:16.8457167Z   ssh-strict: true
2026-12-23T05:52:16.8457411Z   ssh-user: git
2026-12-23T05:52:16.8457648Z   clean: true
2026-12-23T05:52:16.8457898Z   sparse-checkout-cone-mode: true
2026-12-23T05:52:16.8458192Z   fetch-depth: 1
2026-12-23T05:52:16.8458601Z   fetch-tags: false
2026-12-23T05:52:16.8458849Z   show-progress: true
2026-12-23T05:52:16.8459098Z   lfs: false
2026-12-23T05:52:16.8459361Z   submodules: false
2026-12-23T05:52:16.8459719Z   set-safe-directory: true
2026-12-23T05:52:16.8460008Z   allow-unsafe-pr-checkout: false
2026-12-23T05:52:16.8460360Z ##[endgroup]
2026-12-23T05:52:16.9180279Z Syncing repository: babis96/QA-Workstation-
2026-12-23T05:52:16.9182030Z ##[group]Getting Git version info
2026-12-23T05:52:16.9182951Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:52:16.9183939Z [command]/usr/bin/git version
2026-12-23T05:52:16.9194338Z git version 2.56.1
2026-12-23T05:52:16.9213339Z ##[endgroup]
2026-12-23T05:52:16.9218378Z Temporarily overriding HOME='/home/runner/work/_temp/bc670be7-e18e-417e-b755-4b499c56c9ba' before making global git config changes
2026-12-23T05:52:16.9219685Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:52:16.9222114Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:52:16.9280384Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:52:16.9282853Z ##[group]Initializing the repository
2026-12-23T05:52:16.9285904Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:52:16.9410106Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T05:52:16.9411398Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T05:52:16.9412276Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T05:52:16.9413085Z hint: call:
2026-12-23T05:52:16.9413442Z hint:
2026-12-23T05:52:16.9413893Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T05:52:16.9414414Z hint:
2026-12-23T05:52:16.9414907Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T05:52:16.9415695Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T05:52:16.9416323Z hint:
2026-12-23T05:52:16.9416674Z hint: 	git branch -m <name>
2026-12-23T05:52:16.9417080Z hint:
2026-12-23T05:52:16.9417619Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T05:52:16.9428798Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T05:52:16.9438490Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T05:52:16.9502768Z ##[endgroup]
2026-12-23T05:52:16.9503223Z ##[group]Disabling automatic garbage collection
2026-12-23T05:52:16.9507796Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T05:52:16.9547670Z ##[endgroup]
2026-12-23T05:52:16.9553778Z ##[group]Setting up auth
2026-12-23T05:52:16.9554574Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:52:16.9581312Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:52:16.9984832Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:52:17.0014284Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:52:17.0229658Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:52:17.0257116Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:52:17.0470430Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T05:52:17.0537146Z ##[endgroup]
2026-12-23T05:52:17.0542866Z ##[group]Fetching the repository
2026-12-23T05:52:17.0543810Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +f63edaabda71546c28cc517103669e959d2b65f0:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:52:17.5098540Z From https://github.com/babis96/QA-Workstation-
2026-12-23T05:52:17.5099315Z  * [new ref]         f63edaabda71546c28cc517103669e959d2b65f0 -> origin/design/qa-competitive-advantage
2026-12-23T05:52:17.5101473Z ##[endgroup]
2026-12-23T05:52:17.5101950Z ##[group]Determining the checkout info
2026-12-23T05:52:17.5104703Z ##[endgroup]
2026-12-23T05:52:17.5109519Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T05:52:17.5157436Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T05:52:17.5183947Z ##[group]Checking out the ref
2026-12-23T05:52:17.5186941Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:52:17.5457255Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T05:52:17.5460115Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T05:52:17.5467840Z ##[endgroup]
2026-12-23T05:52:17.5626196Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T05:52:17.5626724Z f63edaabda71546c28cc517103669e959d2b65f0
2026-12-23T05:52:17.5627732Z ##[group]Removing auth
2026-12-23T05:52:17.5628831Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:52:17.5630248Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:52:17.5902097Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:52:17.5922634Z http.https://github.com/.extraheader
2026-12-23T05:52:17.5928895Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T05:52:17.5955549Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:52:17.6175796Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:52:17.6201773Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:52:17.6414927Z ##[endgroup]
2026-12-23T05:52:17.6609291Z ##[group]Run actions/setup-node@v4
2026-12-23T05:52:17.6609624Z with:
2026-12-23T05:52:17.6609862Z   node-version: 22
2026-12-23T05:52:17.6610119Z   always-auth: false
2026-12-23T05:52:17.6610379Z   check-latest: false
2026-12-23T05:52:17.6612315Z   token: ***
2026-12-23T05:52:17.6612721Z ##[endgroup]
2026-12-23T05:52:17.7630921Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T05:52:17.7634653Z (node:2186) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:52:17.7635822Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:52:17.7636856Z ##[group]Environment details
2026-12-23T05:52:18.0847329Z node: v22.24.0
2026-12-23T05:52:18.0848259Z npm: 10.9.9
2026-12-23T05:52:18.0848889Z yarn: 1.22.22
2026-12-23T05:52:18.0850244Z ##[endgroup]
2026-12-23T05:52:18.0999106Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T05:52:18.1000739Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T05:52:18.1046960Z shell: /usr/bin/bash -e {0}
2026-12-23T05:52:18.1047772Z ##[endgroup]
2026-12-23T05:52:18.1430201Z TAP version 13
2026-12-23T05:52:18.3082330Z # Subtest: missing approval never reports coverage
2026-12-23T05:52:18.3084685Z ok 1 - missing approval never reports coverage
2026-12-23T05:52:18.3096758Z   ---
2026-12-23T05:52:18.3097846Z   duration_ms: 28.972843
2026-12-23T05:52:18.3098905Z   type: 'test'
2026-12-23T05:52:18.3099854Z   ...
2026-12-23T05:52:18.3101127Z # Subtest: approved scope retains missing requirements
2026-12-23T05:52:18.3102996Z ok 2 - approved scope retains missing requirements
2026-12-23T05:52:18.3104399Z   ---
2026-12-23T05:52:18.3105314Z   duration_ms: 27.583629
2026-12-23T05:52:18.3106412Z   type: 'test'
2026-12-23T05:52:18.3107506Z   ...
2026-12-23T05:52:18.3108660Z # Subtest: wrong run fails closed
2026-12-23T05:52:18.3109937Z ok 3 - wrong run fails closed
2026-12-23T05:52:18.3111155Z   ---
2026-12-23T05:52:18.3112336Z   duration_ms: 26.826387
2026-12-23T05:52:18.3113517Z   type: 'test'
2026-12-23T05:52:18.3114408Z   ...
2026-12-23T05:52:18.3115459Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T05:52:18.3116589Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T05:52:18.3117526Z   ---
2026-12-23T05:52:18.3118161Z   duration_ms: 27.65385
2026-12-23T05:52:18.3118836Z   type: 'test'
2026-12-23T05:52:18.3119417Z   ...
2026-12-23T05:52:18.3120047Z # Subtest: out of scope fails closed
2026-12-23T05:52:18.3120932Z ok 5 - out of scope fails closed
2026-12-23T05:52:18.3121630Z   ---
2026-12-23T05:52:18.3122187Z   duration_ms: 26.816266
2026-12-23T05:52:18.3123570Z   type: 'test'
2026-12-23T05:52:18.3124180Z   ...
2026-12-23T05:52:18.3164508Z 1..5
2026-12-23T05:52:18.3165332Z # tests 5
2026-12-23T05:52:18.3166585Z # suites 0
2026-12-23T05:52:18.3167296Z # pass 5
2026-12-23T05:52:18.3167851Z # fail 0
2026-12-23T05:52:18.3168389Z # cancelled 0
2026-12-23T05:52:18.3168964Z # skipped 0
2026-12-23T05:52:18.3169505Z # todo 0
2026-12-23T05:52:18.3170075Z # duration_ms 181.935496
2026-12-23T05:52:18.3275993Z ##[group]Run npm ci --ignore-scripts
2026-12-23T05:52:18.3276920Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T05:52:18.3311028Z shell: /usr/bin/bash -e {0}
2026-12-23T05:52:18.3311689Z ##[endgroup]
2026-12-23T05:52:19.0512880Z 
2026-12-23T05:52:19.0513978Z added 5 packages, and audited 6 packages in 675ms
2026-12-23T05:52:19.0518470Z 
2026-12-23T05:52:19.0518896Z found 0 vulnerabilities
2026-12-23T05:52:19.0884727Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T05:52:19.0885111Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T05:52:19.0918452Z shell: /usr/bin/bash -e {0}
2026-12-23T05:52:19.0918606Z ##[endgroup]
2026-12-23T05:52:19.5748152Z Installing dependencies...
2026-12-23T05:52:19.5840593Z Switching to root user to install dependencies...
2026-12-23T05:52:19.6634401Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:52:19.7008440Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T05:52:19.7141243Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T05:52:19.7176286Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T05:52:19.7217085Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T05:52:19.7233560Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T05:52:19.7334961Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T05:52:19.7528255Z Get:8 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T05:52:19.7640351Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T05:52:19.7705235Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T05:52:19.7754495Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T05:52:19.7801823Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T05:52:19.7805047Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T05:52:19.7839106Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T05:52:19.7854913Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T05:52:19.7865657Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T05:52:19.7903730Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T05:52:19.7916724Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T05:52:19.8410197Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T05:52:19.8541631Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T05:52:19.9030626Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T05:52:19.9043321Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T05:52:19.9524520Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T05:52:21.9922239Z Fetched 6229 kB in 0s (15.4 MB/s)
2026-12-23T05:52:22.4704800Z Reading package lists...
2026-12-23T05:52:22.4936151Z Reading package lists...
2026-12-23T05:52:22.6239390Z Building dependency tree...
2026-12-23T05:52:22.6246962Z Reading state information...
2026-12-23T05:52:22.6518670Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T05:52:22.6519170Z libasound2t64 set to manually installed.
2026-12-23T05:52:22.6519443Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:52:22.6519709Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T05:52:22.6520208Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:52:22.6520549Z libatk1.0-0t64 set to manually installed.
2026-12-23T05:52:22.6520955Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:52:22.6521903Z libatspi2.0-0t64 set to manually installed.
2026-12-23T05:52:22.6522246Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T05:52:22.6522761Z libcairo2 set to manually installed.
2026-12-23T05:52:22.6523281Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T05:52:22.6523666Z libcups2t64 set to manually installed.
2026-12-23T05:52:22.6524034Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T05:52:22.6524389Z libdbus-1-3 set to manually installed.
2026-12-23T05:52:22.6524769Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T05:52:22.6525133Z libdrm2 set to manually installed.
2026-12-23T05:52:22.6525491Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T05:52:22.6525843Z libgbm1 set to manually installed.
2026-12-23T05:52:22.6526324Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T05:52:22.6526602Z libglib2.0-0t64 set to manually installed.
2026-12-23T05:52:22.6526851Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T05:52:22.6527071Z libnspr4 set to manually installed.
2026-12-23T05:52:22.6527293Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T05:52:22.6527506Z libnss3 set to manually installed.
2026-12-23T05:52:22.6527730Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T05:52:22.6527941Z libx11-6 set to manually installed.
2026-12-23T05:52:22.6528148Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T05:52:22.6528357Z libxcb1 set to manually installed.
2026-12-23T05:52:22.6528585Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T05:52:22.6528815Z libxcomposite1 set to manually installed.
2026-12-23T05:52:22.6529029Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T05:52:22.6529235Z libxdamage1 set to manually installed.
2026-12-23T05:52:22.6529451Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T05:52:22.6529683Z libxext6 set to manually installed.
2026-12-23T05:52:22.6529897Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T05:52:22.6530109Z libxfixes3 set to manually installed.
2026-12-23T05:52:22.6530327Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T05:52:22.6530541Z libxkbcommon0 set to manually installed.
2026-12-23T05:52:22.6530770Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T05:52:22.6530981Z libxrandr2 set to manually installed.
2026-12-23T05:52:22.6531204Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T05:52:22.6531480Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T05:52:22.6531767Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T05:52:22.6531996Z libfontconfig1 set to manually installed.
2026-12-23T05:52:22.6532249Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T05:52:22.6532681Z libfreetype6 set to manually installed.
2026-12-23T05:52:22.6532923Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T05:52:22.6533158Z fonts-liberation set to manually installed.
2026-12-23T05:52:22.6947979Z Solving dependencies...
2026-12-23T05:52:22.7598681Z The following additional packages will be installed:
2026-12-23T05:52:22.7604659Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T05:52:22.7610679Z Recommended packages:
2026-12-23T05:52:22.7610959Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T05:52:22.7791345Z The following NEW packages will be installed:
2026-12-23T05:52:22.7791936Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T05:52:22.7795059Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T05:52:22.7795506Z   xfonts-utils
2026-12-23T05:52:22.7797772Z The following packages will be upgraded:
2026-12-23T05:52:22.7800036Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T05:52:22.7976532Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T05:52:22.7976811Z Need to get 22.2 MB of archives.
2026-12-23T05:52:22.7977048Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T05:52:22.7977323Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:52:22.8249961Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T05:52:22.9772801Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T05:52:23.0845978Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T05:52:23.2040486Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T05:52:23.3247872Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T05:52:23.4383287Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T05:52:23.5383403Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T05:52:23.5765218Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T05:52:23.5863837Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T05:52:23.5968728Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T05:52:23.6780122Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T05:52:23.7172979Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T05:52:23.9866727Z Fetched 22.2 MB in 1s (23.6 MB/s)
2026-12-23T05:52:24.0153019Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T05:52:24.0380128Z (Reading database ... 
2026-12-23T05:52:24.0380581Z (Reading database ... 5%
2026-12-23T05:52:24.0380973Z (Reading database ... 10%
2026-12-23T05:52:24.0381443Z (Reading database ... 15%
2026-12-23T05:52:24.0381902Z (Reading database ... 20%
2026-12-23T05:52:24.0382560Z (Reading database ... 25%
2026-12-23T05:52:24.0382946Z (Reading database ... 30%
2026-12-23T05:52:24.0383322Z (Reading database ... 35%
2026-12-23T05:52:24.0383692Z (Reading database ... 40%
2026-12-23T05:52:24.0384076Z (Reading database ... 45%
2026-12-23T05:52:24.0384462Z (Reading database ... 50%
2026-12-23T05:52:24.1178758Z (Reading database ... 55%
2026-12-23T05:52:24.2192978Z (Reading database ... 60%
2026-12-23T05:52:24.2513011Z (Reading database ... 65%
2026-12-23T05:52:24.2823837Z (Reading database ... 70%
2026-12-23T05:52:24.3159240Z (Reading database ... 75%
2026-12-23T05:52:24.4185522Z (Reading database ... 80%
2026-12-23T05:52:24.5646795Z (Reading database ... 85%
2026-12-23T05:52:24.7689190Z (Reading database ... 90%
2026-12-23T05:52:24.9253062Z (Reading database ... 95%
2026-12-23T05:52:24.9253789Z (Reading database ... 100%
2026-12-23T05:52:24.9254050Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T05:52:24.9294270Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T05:52:24.9381783Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:52:25.0707400Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T05:52:25.0818325Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T05:52:25.0826384Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:52:25.1903319Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T05:52:25.2017849Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T05:52:25.2026433Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:52:25.2243062Z Selecting previously unselected package fonts-unifont.
2026-12-23T05:52:25.2355204Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T05:52:25.2384303Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:52:25.6652750Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T05:52:25.6769144Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T05:52:25.8034830Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:52:26.0079932Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:52:26.0113135Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:52:26.0470755Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:52:26.0566492Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:52:26.0914172Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:52:26.0936644Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:52:26.1291182Z Selecting previously unselected package xfonts-encodings.
2026-12-23T05:52:26.1404348Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T05:52:26.1412489Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:52:26.1678633Z Selecting previously unselected package xfonts-utils.
2026-12-23T05:52:26.1791759Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T05:52:26.1799604Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:52:26.2357803Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T05:52:26.2469057Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T05:52:26.2477176Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:52:26.2925798Z Selecting previously unselected package xfonts-scalable.
2026-12-23T05:52:26.3036294Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T05:52:26.3044288Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:52:26.3450553Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:52:26.3516709Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:52:26.3647710Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:52:26.3665853Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:52:26.3703105Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:52:26.3718144Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:52:26.3771421Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T05:52:26.3785642Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:52:26.3803899Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:52:26.3819776Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:52:26.3836525Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:52:26.3887484Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:52:26.4271314Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:52:26.4602719Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:52:26.6450355Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:52:26.6472709Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:52:26.6483065Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:52:27.1802590Z 
2026-12-23T05:52:27.1803211Z Running kernel seems to be up-to-date.
2026-12-23T05:52:27.1803471Z 
2026-12-23T05:52:27.1803893Z Restarting services...
2026-12-23T05:52:27.1876081Z 
2026-12-23T05:52:27.1876482Z Service restarts being deferred:
2026-12-23T05:52:27.1878816Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:52:27.1879021Z 
2026-12-23T05:52:27.1879525Z No containers need to be restarted.
2026-12-23T05:52:27.1879689Z 
2026-12-23T05:52:27.1879861Z No user sessions are running outdated binaries.
2026-12-23T05:52:27.1880044Z 
2026-12-23T05:52:27.1880301Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:52:27.9042130Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T05:52:28.1901502Z |                                                                                |   0% of 207.9 MiB
2026-12-23T05:52:28.2881421Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T05:52:28.3560388Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T05:52:28.4307784Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T05:52:28.5007846Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T05:52:28.5830313Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T05:52:28.6501448Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T05:52:28.7216589Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T05:52:28.7838011Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T05:52:28.8438659Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T05:52:28.9052236Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T05:52:30.7109755Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T05:52:30.7114476Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T05:52:30.9697585Z |                                                                                |   0% of 2.2 MiB
2026-12-23T05:52:30.9742988Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T05:52:30.9787539Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T05:52:30.9808141Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T05:52:30.9815625Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T05:52:30.9816586Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T05:52:30.9826163Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T05:52:30.9838074Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T05:52:30.9843017Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T05:52:30.9851127Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T05:52:30.9857345Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T05:52:31.0274101Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T05:52:31.0276244Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T05:52:31.2717411Z |                                                                                |   0% of 131.6 MiB
2026-12-23T05:52:31.3747421Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T05:52:31.4117533Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T05:52:31.4458839Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T05:52:31.4876836Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T05:52:31.5249635Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T05:52:31.5558647Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T05:52:31.5810539Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T05:52:31.6072788Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T05:52:31.6359350Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T05:52:31.6635308Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T05:52:32.9614039Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T05:52:32.9862317Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T05:52:32.9862833Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T05:52:32.9894368Z shell: /usr/bin/bash -e {0}
2026-12-23T05:52:32.9894524Z ##[endgroup]
2026-12-23T05:52:33.0098845Z Reading package lists...
2026-12-23T05:52:33.1664746Z Building dependency tree...
2026-12-23T05:52:33.1670031Z Reading state information...
2026-12-23T05:52:33.2414209Z Solving dependencies...
2026-12-23T05:52:33.3125024Z The following additional packages will be installed:
2026-12-23T05:52:33.3131128Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T05:52:33.3138472Z Suggested packages:
2026-12-23T05:52:33.3139115Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T05:52:33.3139579Z   fonts-arphic-uming fonts-nanum
2026-12-23T05:52:33.3290761Z The following NEW packages will be installed:
2026-12-23T05:52:33.3293691Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T05:52:33.3464256Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T05:52:33.3464647Z Need to get 3607 kB of archives.
2026-12-23T05:52:33.3464894Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T05:52:33.3465182Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:52:33.3853081Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T05:52:33.3978476Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T05:52:33.3995367Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T05:52:33.4075593Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T05:52:33.6007098Z Fetched 3607 kB in 0s (48.8 MB/s)
2026-12-23T05:52:33.6167650Z Selecting previously unselected package poppler-data.
2026-12-23T05:52:33.6215968Z (Reading database ... 
2026-12-23T05:52:33.6216473Z (Reading database ... 5%
2026-12-23T05:52:33.6216927Z (Reading database ... 10%
2026-12-23T05:52:33.6217320Z (Reading database ... 15%
2026-12-23T05:52:33.6217716Z (Reading database ... 20%
2026-12-23T05:52:33.6218107Z (Reading database ... 25%
2026-12-23T05:52:33.6218489Z (Reading database ... 30%
2026-12-23T05:52:33.6218871Z (Reading database ... 35%
2026-12-23T05:52:33.6219253Z (Reading database ... 40%
2026-12-23T05:52:33.6219640Z (Reading database ... 45%
2026-12-23T05:52:33.6220035Z (Reading database ... 50%
2026-12-23T05:52:33.6234295Z (Reading database ... 55%
2026-12-23T05:52:33.6319902Z (Reading database ... 60%
2026-12-23T05:52:33.6339103Z (Reading database ... 65%
2026-12-23T05:52:33.6355139Z (Reading database ... 70%
2026-12-23T05:52:33.6372936Z (Reading database ... 75%
2026-12-23T05:52:33.6419305Z (Reading database ... 80%
2026-12-23T05:52:33.6535955Z (Reading database ... 85%
2026-12-23T05:52:33.6696652Z (Reading database ... 90%
2026-12-23T05:52:33.6779309Z (Reading database ... 95%
2026-12-23T05:52:33.6779540Z (Reading database ... 100%
2026-12-23T05:52:33.6779922Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T05:52:33.6817630Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T05:52:33.6826227Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T05:52:33.8358889Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T05:52:33.8472985Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T05:52:33.8484284Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:52:33.8716631Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T05:52:33.8830419Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:52:33.8837088Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:52:33.9429185Z Selecting previously unselected package poppler-utils.
2026-12-23T05:52:33.9540965Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:52:33.9547716Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:52:34.0139213Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:52:34.0156835Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T05:52:34.0215853Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:52:34.0234777Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:52:34.0253728Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:52:34.0353462Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:52:34.0366665Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:52:34.0376271Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:52:34.4513473Z 
2026-12-23T05:52:34.4514194Z Running kernel seems to be up-to-date.
2026-12-23T05:52:34.4514451Z 
2026-12-23T05:52:34.4514558Z Restarting services...
2026-12-23T05:52:34.4584082Z 
2026-12-23T05:52:34.4584579Z Service restarts being deferred:
2026-12-23T05:52:34.4584869Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:52:34.4585011Z 
2026-12-23T05:52:34.4585303Z No containers need to be restarted.
2026-12-23T05:52:34.4585490Z 
2026-12-23T05:52:34.4585612Z No user sessions are running outdated binaries.
2026-12-23T05:52:34.4585738Z 
2026-12-23T05:52:34.4585895Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:52:35.2418753Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T05:52:35.2419118Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T05:52:35.2450572Z shell: /usr/bin/bash -e {0}
2026-12-23T05:52:35.2450718Z env:
2026-12-23T05:52:35.2450873Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T05:52:35.2451066Z ##[endgroup]
2026-12-23T05:52:35.2783467Z TAP version 13
2026-12-23T05:52:35.7861812Z # Subtest: Chromium renders approved coverage
2026-12-23T05:52:35.7865257Z ok 1 - Chromium renders approved coverage
2026-12-23T05:52:35.7865750Z   ---
2026-12-23T05:52:35.7865942Z   duration_ms: 232.795178
2026-12-23T05:52:35.7866243Z   type: 'test'
2026-12-23T05:52:35.7866382Z   ...
2026-12-23T05:52:36.0289747Z # Subtest: Chromium renders unavailable coverage
2026-12-23T05:52:36.0290428Z ok 2 - Chromium renders unavailable coverage
2026-12-23T05:52:36.0290831Z   ---
2026-12-23T05:52:36.0291330Z   duration_ms: 187.767962
2026-12-23T05:52:36.0291648Z   type: 'test'
2026-12-23T05:52:36.0291904Z   ...
2026-12-23T05:52:36.0292263Z # Subtest: financial report rejects foreign site
2026-12-23T05:52:36.0293004Z ok 3 - financial report rejects foreign site
2026-12-23T05:52:36.0293336Z   ---
2026-12-23T05:52:36.0293597Z   duration_ms: 28.624187
2026-12-23T05:52:36.0293898Z   type: 'test'
2026-12-23T05:52:36.0294154Z   ...
2026-12-23T05:52:37.3973193Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T05:52:37.3973974Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T05:52:37.3974610Z   ---
2026-12-23T05:52:37.3974992Z   duration_ms: 657.606218
2026-12-23T05:52:37.3975367Z   type: 'test'
2026-12-23T05:52:37.3975692Z   ...
2026-12-23T05:52:37.3976266Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:52:37.3976825Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:52:37.3977318Z   ---
2026-12-23T05:52:37.3977568Z   duration_ms: 737.56219
2026-12-23T05:52:37.3977832Z   type: 'test'
2026-12-23T05:52:37.3978069Z   ...
2026-12-23T05:52:38.2719253Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:52:38.2720178Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:52:38.2720715Z   ---
2026-12-23T05:52:38.2720904Z   duration_ms: 843.241051
2026-12-23T05:52:38.2721117Z   type: 'test'
2026-12-23T05:52:38.2721293Z   ...
2026-12-23T05:52:38.2721554Z # Subtest: evidence report rejects foreign scope
2026-12-23T05:52:38.2721890Z ok 7 - evidence report rejects foreign scope
2026-12-23T05:52:38.2723189Z   ---
2026-12-23T05:52:38.2723372Z   duration_ms: 29.147123
2026-12-23T05:52:38.2723574Z   type: 'test'
2026-12-23T05:52:38.2723747Z   ...
2026-12-23T05:52:41.0909603Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T05:52:41.0916298Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T05:52:41.0916769Z   ---
2026-12-23T05:52:41.0917139Z   duration_ms: 615.236306
2026-12-23T05:52:41.0917624Z   type: 'test'
2026-12-23T05:52:41.0917989Z   ...
2026-12-23T05:52:41.0918529Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T05:52:41.0919229Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T05:52:41.0919723Z   ---
2026-12-23T05:52:41.0920047Z   duration_ms: 681.941786
2026-12-23T05:52:41.0920384Z   type: 'test'
2026-12-23T05:52:41.0920693Z   ...
2026-12-23T05:52:41.0921168Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T05:52:41.0921810Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T05:52:41.0922273Z   ---
2026-12-23T05:52:41.0922737Z   duration_ms: 1516.281541
2026-12-23T05:52:41.0923079Z   type: 'test'
2026-12-23T05:52:41.0923386Z   ...
2026-12-23T05:52:43.2308832Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T05:52:43.2311707Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T05:52:43.2312063Z   ---
2026-12-23T05:52:43.2312252Z   duration_ms: 2144.471496
2026-12-23T05:52:43.2312583Z   type: 'test'
2026-12-23T05:52:43.2312756Z   ...
2026-12-23T05:52:45.0346266Z # Subtest: live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:52:45.0346911Z ok 12 - live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:52:45.0347268Z   ---
2026-12-23T05:52:45.0347481Z   duration_ms: 1834.889635
2026-12-23T05:52:45.0347697Z   type: 'test'
2026-12-23T05:52:45.0347881Z   ...
2026-12-23T05:52:45.0506290Z 1..12
2026-12-23T05:52:45.0506531Z # tests 12
2026-12-23T05:52:45.0506706Z # suites 0
2026-12-23T05:52:45.0506871Z # pass 12
2026-12-23T05:52:45.0507034Z # fail 0
2026-12-23T05:52:45.0507203Z # cancelled 0
2026-12-23T05:52:45.0507399Z # skipped 0
2026-12-23T05:52:45.0507561Z # todo 0
2026-12-23T05:52:45.0507792Z # duration_ms 9779.487469
2026-12-23T05:52:45.0597830Z ##[group]Run actions/upload-artifact@v4
2026-12-23T05:52:45.0597993Z with:
2026-12-23T05:52:45.0598142Z   name: synthetic-financial-visual-proof
2026-12-23T05:52:45.0598329Z   path: /tmp/competitive-financial*
2026-12-23T05:52:45.0598478Z   retention-days: 1
2026-12-23T05:52:45.0598605Z   if-no-files-found: error
2026-12-23T05:52:45.0598773Z   compression-level: 6
2026-12-23T05:52:45.0598892Z   overwrite: false
2026-12-23T05:52:45.0599017Z   include-hidden-files: false
2026-12-23T05:52:45.0599157Z ##[endgroup]
2026-12-23T05:52:45.1723003Z (node:4302) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:52:45.1723775Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:52:45.1783878Z With the provided path, there will be 5 files uploaded
2026-12-23T05:52:45.1787866Z Artifact name is valid!
2026-12-23T05:52:45.1788150Z Root directory input is valid!
2026-12-23T05:52:45.3778521Z Beginning upload of artifact content to blob storage
2026-12-23T05:52:45.4026309Z (node:4302) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T05:52:45.5381012Z Uploaded bytes 413091
2026-12-23T05:52:45.5572742Z Finished uploading artifact content to blob storage!
2026-12-23T05:52:45.5573445Z SHA256 digest of uploaded artifact zip is 02929941f6048ff66118a6fedd7b75e0784fa49c3338d19bf81bc326f920c4ab
2026-12-23T05:52:45.5574496Z Finalizing artifact upload
2026-12-23T05:52:45.8546906Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17632121639
2026-12-23T05:52:45.8547619Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 413091 bytes. Artifact ID is 17632121639
2026-12-23T05:52:45.8552226Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51260186469/artifacts/17632121639
2026-12-23T05:52:45.8696901Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T05:52:45.8697264Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T05:52:45.8728322Z shell: /usr/bin/bash -e {0}
2026-12-23T05:52:45.8728489Z ##[endgroup]
2026-12-23T05:52:45.9080501Z TAP version 13
2026-12-23T05:52:46.2274375Z # (node:4322) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:52:46.2275365Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:52:47.9052941Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:52:47.9057319Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:52:47.9066744Z   ---
2026-12-23T05:52:47.9066971Z   duration_ms: 1675.207763
2026-12-23T05:52:47.9067181Z   type: 'test'
2026-12-23T05:52:47.9067356Z   ...
2026-12-23T05:52:49.5455849Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T05:52:49.5456834Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T05:52:49.5457156Z   ---
2026-12-23T05:52:49.5457343Z   duration_ms: 1639.939141
2026-12-23T05:52:49.5457550Z   type: 'test'
2026-12-23T05:52:49.5457723Z   ...
2026-12-23T05:52:49.6634460Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T05:52:49.6635220Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T05:52:49.6635480Z   ---
2026-12-23T05:52:49.6635710Z   duration_ms: 122.368701
2026-12-23T05:52:49.6635929Z   type: 'test'
2026-12-23T05:52:49.6636107Z   ...
2026-12-23T05:52:49.7788274Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T05:52:49.7796773Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T05:52:49.7815547Z   ---
2026-12-23T05:52:49.7815927Z   duration_ms: 114.986196
2026-12-23T05:52:49.7816308Z   type: 'test'
2026-12-23T05:52:49.7816512Z   ...
2026-12-23T05:52:49.9050190Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T05:52:49.9050716Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T05:52:49.9050939Z   ---
2026-12-23T05:52:49.9051078Z   duration_ms: 126.330216
2026-12-23T05:52:49.9051220Z   type: 'test'
2026-12-23T05:52:49.9051345Z   ...
2026-12-23T05:52:50.0114313Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T05:52:50.0122258Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T05:52:50.0122887Z   ---
2026-12-23T05:52:50.0123077Z   duration_ms: 105.752165
2026-12-23T05:52:50.0123294Z   type: 'test'
2026-12-23T05:52:50.0123460Z   ...
2026-12-23T05:52:50.1268725Z # Subtest: Chromium adapter generic unknown
2026-12-23T05:52:50.1269204Z ok 7 - Chromium adapter generic unknown
2026-12-23T05:52:50.1269459Z   ---
2026-12-23T05:52:50.1269659Z   duration_ms: 115.473639
2026-12-23T05:52:50.1269890Z   type: 'test'
2026-12-23T05:52:50.1270071Z   ...
2026-12-23T05:52:50.2383588Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T05:52:50.2384282Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T05:52:50.2384577Z   ---
2026-12-23T05:52:50.2384792Z   duration_ms: 111.393604
2026-12-23T05:52:50.2385387Z   type: 'test'
2026-12-23T05:52:50.2385578Z   ...
2026-12-23T05:52:50.3809666Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T05:52:50.3810431Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T05:52:50.3810774Z   ---
2026-12-23T05:52:50.3811105Z   duration_ms: 142.830555
2026-12-23T05:52:50.3811324Z   type: 'test'
2026-12-23T05:52:50.3811505Z   ...
2026-12-23T05:52:50.5101695Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T05:52:50.5102573Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T05:52:50.5102966Z   ---
2026-12-23T05:52:50.5103211Z   duration_ms: 129.165375
2026-12-23T05:52:50.5103509Z   type: 'test'
2026-12-23T05:52:50.5103739Z   ...
2026-12-23T05:52:50.6411479Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T05:52:50.6412140Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T05:52:50.6413227Z   ---
2026-12-23T05:52:50.6413559Z   duration_ms: 131.057166
2026-12-23T05:52:50.6413809Z   type: 'test'
2026-12-23T05:52:50.6414001Z   ...
2026-12-23T05:52:50.7676376Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T05:52:50.7676765Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T05:52:50.7676967Z   ---
2026-12-23T05:52:50.7677104Z   duration_ms: 126.166478
2026-12-23T05:52:50.7677248Z   type: 'test'
2026-12-23T05:52:50.7677377Z   ...
2026-12-23T05:52:50.9146799Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T05:52:50.9163500Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T05:52:50.9164353Z   ---
2026-12-23T05:52:50.9164746Z   duration_ms: 141.885973
2026-12-23T05:52:50.9165141Z   type: 'test'
2026-12-23T05:52:50.9165492Z   ...
2026-12-23T05:52:50.9166070Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T05:52:50.9166758Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T05:52:50.9167239Z   ---
2026-12-23T05:52:50.9167583Z   duration_ms: 0.596181
2026-12-23T05:52:50.9167949Z   type: 'test'
2026-12-23T05:52:50.9168279Z   ...
2026-12-23T05:52:50.9168762Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T05:52:50.9169352Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T05:52:50.9169802Z   ---
2026-12-23T05:52:50.9170147Z   duration_ms: 0.124906
2026-12-23T05:52:50.9170511Z   type: 'test'
2026-12-23T05:52:50.9170845Z   ...
2026-12-23T05:52:50.9171313Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T05:52:50.9171910Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T05:52:50.9172495Z   ---
2026-12-23T05:52:50.9172838Z   duration_ms: 0.129284
2026-12-23T05:52:50.9173198Z   type: 'test'
2026-12-23T05:52:50.9173544Z   ...
2026-12-23T05:52:50.9174080Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T05:52:50.9174807Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T05:52:50.9175312Z   ---
2026-12-23T05:52:50.9175662Z   duration_ms: 0.335932
2026-12-23T05:52:50.9176026Z   type: 'test'
2026-12-23T05:52:50.9176373Z   ...
2026-12-23T05:52:50.9176873Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T05:52:50.9177513Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T05:52:50.9177993Z   ---
2026-12-23T05:52:50.9178345Z   duration_ms: 0.066599
2026-12-23T05:52:50.9178712Z   type: 'test'
2026-12-23T05:52:50.9179053Z   ...
2026-12-23T05:52:50.9179535Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T05:52:50.9180119Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T05:52:50.9180576Z   ---
2026-12-23T05:52:50.9180919Z   duration_ms: 0.076274
2026-12-23T05:52:50.9181269Z   type: 'test'
2026-12-23T05:52:50.9181604Z   ...
2026-12-23T05:52:53.1007221Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:52:53.1007974Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:52:53.1008450Z   ---
2026-12-23T05:52:53.1008816Z   duration_ms: 2185.336268
2026-12-23T05:52:53.1009106Z   type: 'test'
2026-12-23T05:52:53.1009287Z   ...
2026-12-23T05:52:55.2744218Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:52:55.2744680Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:52:55.2744915Z   ---
2026-12-23T05:52:55.2745052Z   duration_ms: 2173.561903
2026-12-23T05:52:55.2745193Z   type: 'test'
2026-12-23T05:52:55.2745318Z   ...
2026-12-23T05:52:55.2745815Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T05:52:55.2746093Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T05:52:55.2746288Z   ---
2026-12-23T05:52:55.2746413Z   duration_ms: 0.559286
2026-12-23T05:52:55.2746547Z   type: 'test'
2026-12-23T05:52:55.2746661Z   ...
2026-12-23T05:52:57.4379591Z # Subtest: functional guarded platform fixture generic
2026-12-23T05:52:57.4380152Z ok 23 - functional guarded platform fixture generic
2026-12-23T05:52:57.4380406Z   ---
2026-12-23T05:52:57.4380671Z   duration_ms: 2164.13801
2026-12-23T05:52:57.4380929Z   type: 'test'
2026-12-23T05:52:57.4381108Z   ...
2026-12-23T05:52:59.5788566Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T05:52:59.5789196Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T05:52:59.5789540Z   ---
2026-12-23T05:52:59.5789757Z   duration_ms: 2140.637136
2026-12-23T05:52:59.5789999Z   type: 'test'
2026-12-23T05:52:59.5790239Z   ...
2026-12-23T05:53:01.7239571Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T05:53:01.7240060Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T05:53:01.7240356Z   ---
2026-12-23T05:53:01.7240560Z   duration_ms: 2145.044083
2026-12-23T05:53:01.7240765Z   type: 'test'
2026-12-23T05:53:01.7240948Z   ...
2026-12-23T05:53:03.8469743Z # Subtest: functional guarded platform fixture Magento
2026-12-23T05:53:03.8471230Z ok 26 - functional guarded platform fixture Magento
2026-12-23T05:53:03.8471581Z   ---
2026-12-23T05:53:03.8471794Z   duration_ms: 2122.82477
2026-12-23T05:53:03.8472054Z   type: 'test'
2026-12-23T05:53:03.8472231Z   ...
2026-12-23T05:53:05.9688066Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T05:53:05.9688634Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T05:53:05.9688923Z   ---
2026-12-23T05:53:05.9689119Z   duration_ms: 2118.54685
2026-12-23T05:53:05.9689346Z   type: 'test'
2026-12-23T05:53:05.9689521Z   ...
2026-12-23T05:53:05.9694925Z # Subtest: financial threshold boundaries after discount
2026-12-23T05:53:05.9695224Z ok 28 - financial threshold boundaries after discount
2026-12-23T05:53:05.9695390Z   ---
2026-12-23T05:53:05.9695517Z   duration_ms: 0.59311
2026-12-23T05:53:05.9695645Z   type: 'test'
2026-12-23T05:53:05.9695757Z   ...
2026-12-23T05:53:05.9695969Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:53:05.9696261Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:53:05.9696448Z   ---
2026-12-23T05:53:05.9696558Z   duration_ms: 0.201259
2026-12-23T05:53:05.9696681Z   type: 'test'
2026-12-23T05:53:05.9696795Z   ...
2026-12-23T05:53:05.9696985Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T05:53:05.9697251Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T05:53:05.9697435Z   ---
2026-12-23T05:53:05.9697545Z   duration_ms: 0.159277
2026-12-23T05:53:05.9697667Z   type: 'test'
2026-12-23T05:53:05.9697781Z   ...
2026-12-23T05:53:05.9697963Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T05:53:05.9698211Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T05:53:05.9698591Z   ---
2026-12-23T05:53:05.9698702Z   duration_ms: 0.07404
2026-12-23T05:53:05.9698820Z   type: 'test'
2026-12-23T05:53:05.9698928Z   ...
2026-12-23T05:53:06.1375407Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:53:06.1376083Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:53:06.1376478Z   ---
2026-12-23T05:53:06.1376700Z   duration_ms: 170.687163
2026-12-23T05:53:06.1376926Z   type: 'test'
2026-12-23T05:53:06.1377109Z   ...
2026-12-23T05:53:07.2090889Z # Subtest: guarded selector recovery approved
2026-12-23T05:53:07.2091980Z ok 33 - guarded selector recovery approved
2026-12-23T05:53:07.2092943Z   ---
2026-12-23T05:53:07.2093144Z   duration_ms: 1071.833679
2026-12-23T05:53:07.2093378Z   type: 'test'
2026-12-23T05:53:07.2093565Z   ...
2026-12-23T05:53:08.2456466Z # Subtest: guarded selector recovery missing
2026-12-23T05:53:08.2456766Z ok 34 - guarded selector recovery missing
2026-12-23T05:53:08.2456938Z   ---
2026-12-23T05:53:08.2457077Z   duration_ms: 1036.193062
2026-12-23T05:53:08.2457221Z   type: 'test'
2026-12-23T05:53:08.2457336Z   ...
2026-12-23T05:53:09.3008863Z # Subtest: guarded selector recovery wrong-path
2026-12-23T05:53:09.3009599Z ok 35 - guarded selector recovery wrong-path
2026-12-23T05:53:09.3010100Z   ---
2026-12-23T05:53:09.3010352Z   duration_ms: 1054.401881
2026-12-23T05:53:09.3010596Z   type: 'test'
2026-12-23T05:53:09.3010782Z   ...
2026-12-23T05:53:10.3581899Z # Subtest: guarded selector recovery ambiguous
2026-12-23T05:53:10.3583370Z ok 36 - guarded selector recovery ambiguous
2026-12-23T05:53:10.3583657Z   ---
2026-12-23T05:53:10.3584150Z   duration_ms: 1058.321725
2026-12-23T05:53:10.3584411Z   type: 'test'
2026-12-23T05:53:10.3584598Z   ...
2026-12-23T05:53:11.4064208Z # Subtest: guarded selector recovery wrong-target
2026-12-23T05:53:11.4064927Z ok 37 - guarded selector recovery wrong-target
2026-12-23T05:53:11.4065223Z   ---
2026-12-23T05:53:11.4065448Z   duration_ms: 1047.428014
2026-12-23T05:53:11.4065669Z   type: 'test'
2026-12-23T05:53:11.4065857Z   ...
2026-12-23T05:53:14.7943026Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T05:53:14.7944021Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T05:53:14.7945564Z   ---
2026-12-23T05:53:14.7945897Z   duration_ms: 2598.259346
2026-12-23T05:53:14.7946121Z   type: 'test'
2026-12-23T05:53:14.7946312Z   ...
2026-12-23T05:53:16.0267823Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:53:16.0268491Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:53:16.0268827Z   ---
2026-12-23T05:53:16.0269022Z   duration_ms: 2026.156582
2026-12-23T05:53:16.0269519Z   type: 'test'
2026-12-23T05:53:16.0269985Z   ...
2026-12-23T05:53:16.0459509Z 1..39
2026-12-23T05:53:16.0459817Z # tests 39
2026-12-23T05:53:16.0460004Z # suites 0
2026-12-23T05:53:16.0460188Z # pass 39
2026-12-23T05:53:16.0460378Z # fail 0
2026-12-23T05:53:16.0460563Z # cancelled 0
2026-12-23T05:53:16.0460756Z # skipped 0
2026-12-23T05:53:16.0460936Z # todo 0
2026-12-23T05:53:16.0462541Z # duration_ms 30146.230278
2026-12-23T05:53:16.0539935Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T05:53:16.0540339Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T05:53:16.0581230Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:16.0581477Z ##[endgroup]
2026-12-23T05:53:16.0915648Z TAP version 13
2026-12-23T05:53:16.3662870Z # (node:7019) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:53:16.3664116Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:53:16.3750316Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T05:53:16.3755464Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T05:53:16.3755863Z   ---
2026-12-23T05:53:16.3756326Z   duration_ms: 8.877807
2026-12-23T05:53:16.3756467Z   type: 'test'
2026-12-23T05:53:16.3756581Z   ...
2026-12-23T05:53:16.3758725Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:53:16.3759745Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:53:16.3760555Z   ---
2026-12-23T05:53:16.3760738Z   duration_ms: 0.716958
2026-12-23T05:53:16.3760932Z   type: 'test'
2026-12-23T05:53:16.3761158Z   ...
2026-12-23T05:53:16.3761806Z # Subtest: timeout before commit permits safe retry
2026-12-23T05:53:16.3763579Z ok 3 - timeout before commit permits safe retry
2026-12-23T05:53:16.3776392Z   ---
2026-12-23T05:53:16.3776589Z   duration_ms: 0.133609
2026-12-23T05:53:16.3776811Z   type: 'test'
2026-12-23T05:53:16.3776999Z   ...
2026-12-23T05:53:16.3777305Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T05:53:16.3777725Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T05:53:16.3777999Z   ---
2026-12-23T05:53:16.3778186Z   duration_ms: 0.10772
2026-12-23T05:53:16.3778383Z   type: 'test'
2026-12-23T05:53:16.3778565Z   ...
2026-12-23T05:53:16.3778833Z # Subtest: decline and cancellation never create orders
2026-12-23T05:53:16.3779180Z ok 5 - decline and cancellation never create orders
2026-12-23T05:53:16.3779436Z   ---
2026-12-23T05:53:16.3779584Z   duration_ms: 0.149072
2026-12-23T05:53:16.3779756Z   type: 'test'
2026-12-23T05:53:16.3779933Z   ...
2026-12-23T05:53:16.3780263Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:53:16.3780604Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:53:16.3780793Z   ---
2026-12-23T05:53:16.3780903Z   duration_ms: 6.330636
2026-12-23T05:53:16.3781025Z   type: 'test'
2026-12-23T05:53:16.3781134Z   ...
2026-12-23T05:53:16.8487893Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:53:16.8488604Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:53:16.8489013Z   ---
2026-12-23T05:53:16.8489256Z   duration_ms: 712.350072
2026-12-23T05:53:16.8489505Z   type: 'test'
2026-12-23T05:53:16.8489718Z   ...
2026-12-23T05:53:16.8678137Z 1..7
2026-12-23T05:53:16.8678382Z # tests 7
2026-12-23T05:53:16.8678575Z # suites 0
2026-12-23T05:53:16.8678768Z # pass 7
2026-12-23T05:53:16.8678953Z # fail 0
2026-12-23T05:53:16.8679162Z # cancelled 0
2026-12-23T05:53:16.8679367Z # skipped 0
2026-12-23T05:53:16.8679556Z # todo 0
2026-12-23T05:53:16.8679773Z # duration_ms 783.37903
2026-12-23T05:53:16.8749503Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T05:53:16.8749727Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T05:53:16.8780577Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:16.8780738Z ##[endgroup]
2026-12-23T05:53:16.9252935Z (node:7101) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:53:16.9253718Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:53:17.4259812Z 
2026-12-23T05:53:17.4260511Z Running 16 tests using 2 workers
2026-12-23T05:53:17.4263605Z 
2026-12-23T05:53:17.7504436Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (36ms)
2026-12-23T05:53:17.7709328Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (37ms)
2026-12-23T05:53:17.7723120Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (16ms)
2026-12-23T05:53:17.7940432Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (14ms)
2026-12-23T05:53:17.8024254Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (25ms)
2026-12-23T05:53:17.8087672Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (10ms)
2026-12-23T05:53:17.8254314Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (9ms)
2026-12-23T05:53:17.8265197Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (16ms)
2026-12-23T05:53:17.8377326Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (8ms)
2026-12-23T05:53:18.3014627Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (366ms)
2026-12-23T05:53:18.3124102Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (395ms)
2026-12-23T05:53:18.5664793Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (258ms)
2026-12-23T05:53:18.6682726Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (353ms)
2026-12-23T05:53:18.8653430Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (295ms)
2026-12-23T05:53:18.9836303Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (309ms)
2026-12-23T05:53:19.1081184Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (238ms)
2026-12-23T05:53:19.1553990Z 
2026-12-23T05:53:19.1556605Z   16 passed (1.8s)
2026-12-23T05:53:19.5165022Z 
2026-12-23T05:53:19.5165926Z Running 16 tests using 2 workers
2026-12-23T05:53:19.5166654Z 
2026-12-23T05:53:19.8675967Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (36ms)
2026-12-23T05:53:19.8886690Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (16ms)
2026-12-23T05:53:19.9322289Z   ✘   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (57ms)
2026-12-23T05:53:19.9454767Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (30ms)
2026-12-23T05:53:20.3394761Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (53ms)
2026-12-23T05:53:20.3578292Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (49ms)
2026-12-23T05:53:20.6886010Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (32ms)
2026-12-23T05:53:20.7398404Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (30ms)
2026-12-23T05:53:20.7415286Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (50ms)
2026-12-23T05:53:21.5161608Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (402ms)
2026-12-23T05:53:21.5493153Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (390ms)
2026-12-23T05:53:21.8220788Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (297ms)
2026-12-23T05:53:22.0336820Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (434ms)
2026-12-23T05:53:22.1338100Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (306ms)
2026-12-23T05:53:22.5029476Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (292ms)
2026-12-23T05:53:22.8082984Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (356ms)
2026-12-23T05:53:22.8586470Z 
2026-12-23T05:53:22.8589171Z 
2026-12-23T05:53:22.8594712Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T05:53:22.8595096Z 
2026-12-23T05:53:22.8595204Z     Error: API-TYPE price
2026-12-23T05:53:22.8595344Z 
2026-12-23T05:53:22.8595543Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:53:22.8595679Z 
2026-12-23T05:53:22.8595773Z     Expected: "number"
2026-12-23T05:53:22.8595987Z     Received: "string"
2026-12-23T05:53:22.8596116Z 
2026-12-23T05:53:22.8596236Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:53:22.8596454Z       38 |             const value=field(body,check.path);
2026-12-23T05:53:22.8597090Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:53:22.8598014Z          |                                                                                                                                            ^
2026-12-23T05:53:22.8598583Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:53:22.8599013Z       41 |           }
2026-12-23T05:53:22.8599199Z       42 |         }
2026-12-23T05:53:22.8599613Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-6oubb3/tests/api.spec.ts:39:140
2026-12-23T05:53:22.8599932Z 
2026-12-23T05:53:22.8600023Z     Error: API-VALUE price
2026-12-23T05:53:22.8600150Z 
2026-12-23T05:53:22.8600295Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:53:22.8600492Z 
2026-12-23T05:53:22.8600572Z     Expected: 1200
2026-12-23T05:53:22.8600755Z     Received: "1200"
2026-12-23T05:53:22.8600873Z 
2026-12-23T05:53:22.8601017Z       38 |             const value=field(body,check.path);
2026-12-23T05:53:22.8601638Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:53:22.8602503Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:53:22.8602991Z          |                                                                                             ^
2026-12-23T05:53:22.8603179Z       41 |           }
2026-12-23T05:53:22.8603298Z       42 |         }
2026-12-23T05:53:22.8603727Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:53:22.8604258Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-6oubb3/tests/api.spec.ts:40:93
2026-12-23T05:53:22.8604463Z 
2026-12-23T05:53:22.8605137Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T05:53:22.8605384Z 
2026-12-23T05:53:22.8605608Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:53:22.8605968Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:53:22.8606181Z     Usage:
2026-12-23T05:53:22.8606246Z 
2026-12-23T05:53:22.8606676Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:53:22.8607058Z 
2026-12-23T05:53:22.8607384Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:22.8607649Z 
2026-12-23T05:53:22.8607986Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:53:22.8608239Z 
2026-12-23T05:53:22.8608376Z     Error: API-CONTENT-TYPE
2026-12-23T05:53:22.8608718Z 
2026-12-23T05:53:22.8608877Z     expect(received).toMatch(expected)
2026-12-23T05:53:22.8609085Z 
2026-12-23T05:53:22.8609258Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T05:53:22.8609620Z     Received string:  "application/json-seq"
2026-12-23T05:53:22.8609788Z 
2026-12-23T05:53:22.8609929Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:53:22.8610329Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:53:22.8610871Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:53:22.8611303Z          |                                                 ^
2026-12-23T05:53:22.8611700Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:53:22.8612228Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:53:22.8612775Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:53:22.8613254Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-6oubb3/tests/api.spec.ts:34:49
2026-12-23T05:53:22.8613583Z 
2026-12-23T05:53:22.8613976Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:53:22.8614319Z 
2026-12-23T05:53:22.8614667Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:53:22.8615302Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:53:22.8615655Z     Usage:
2026-12-23T05:53:22.8615746Z 
2026-12-23T05:53:22.8616137Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:53:22.8616490Z 
2026-12-23T05:53:22.8616786Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:22.8617034Z 
2026-12-23T05:53:22.8617417Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T05:53:22.8617713Z 
2026-12-23T05:53:22.8617830Z     Error: API-HEADER X-Stock-Version
2026-12-23T05:53:22.8617985Z 
2026-12-23T05:53:22.8618128Z     expect(received).toContain(expected) // indexOf
2026-12-23T05:53:22.8618317Z 
2026-12-23T05:53:22.8618406Z     Expected substring: "v2"
2026-12-23T05:53:22.8618622Z     Received string:    "v1"
2026-12-23T05:53:22.8618761Z 
2026-12-23T05:53:22.8619063Z       27 |         const headers = r.headers();
2026-12-23T05:53:22.8619406Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:53:22.8619880Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T05:53:22.8620279Z          |                                                                    ^
2026-12-23T05:53:22.8620542Z       30 |         }
2026-12-23T05:53:22.8620906Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T05:53:22.8621317Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:53:22.8621792Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-6oubb3/tests/api.spec.ts:29:68
2026-12-23T05:53:22.8622120Z 
2026-12-23T05:53:22.8622579Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T05:53:22.8622899Z 
2026-12-23T05:53:22.8623251Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:53:22.8623812Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:53:22.8624153Z     Usage:
2026-12-23T05:53:22.8624246Z 
2026-12-23T05:53:22.8624608Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:53:22.8624944Z 
2026-12-23T05:53:22.8625275Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:22.8625636Z 
2026-12-23T05:53:22.8625971Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T05:53:22.8626264Z 
2026-12-23T05:53:22.8626348Z     Error: API-STATUS
2026-12-23T05:53:22.8626465Z 
2026-12-23T05:53:22.8626623Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:53:22.8626833Z 
2026-12-23T05:53:22.8626908Z     Expected: 204
2026-12-23T05:53:22.8627110Z     Received: 200
2026-12-23T05:53:22.8627216Z 
2026-12-23T05:53:22.8627397Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:53:22.8627645Z       24 |         }
2026-12-23T05:53:22.8627981Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:53:22.8628381Z          |                                          ^
2026-12-23T05:53:22.8629032Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:53:22.8640156Z       27 |         const headers = r.headers();
2026-12-23T05:53:22.8640609Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:53:22.8641131Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-6oubb3/tests/api.spec.ts:25:42
2026-12-23T05:53:22.8641457Z 
2026-12-23T05:53:22.8641852Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T05:53:22.8642182Z 
2026-12-23T05:53:22.8642688Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:53:22.8643225Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:53:22.8643548Z     Usage:
2026-12-23T05:53:22.8643648Z 
2026-12-23T05:53:22.8644015Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:53:22.8644333Z 
2026-12-23T05:53:22.8644651Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:22.8644891Z 
2026-12-23T05:53:22.8645229Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T05:53:22.8645521Z 
2026-12-23T05:53:22.8645613Z     Error: API-JSON-PARSE
2026-12-23T05:53:22.8645744Z 
2026-12-23T05:53:22.8645963Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:53:22.8646666Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:53:22.8647195Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:53:22.8647594Z          |                                                           ^
2026-12-23T05:53:22.8648042Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:53:22.8648570Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:53:22.8648893Z       38 |             const value=field(body,check.path);
2026-12-23T05:53:22.8649391Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-6oubb3/tests/api.spec.ts:35:59
2026-12-23T05:53:22.8650001Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-6oubb3/tests/api.spec.ts:35:24
2026-12-23T05:53:22.8650324Z 
2026-12-23T05:53:22.8650698Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T05:53:22.8651033Z 
2026-12-23T05:53:22.8651371Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:53:22.8651926Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:53:22.8652257Z     Usage:
2026-12-23T05:53:22.8652447Z 
2026-12-23T05:53:22.8652820Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:53:22.8653171Z 
2026-12-23T05:53:22.8653477Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:22.8653708Z 
2026-12-23T05:53:22.8654049Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T05:53:22.8654346Z 
2026-12-23T05:53:22.8654428Z     Error: API-STATUS
2026-12-23T05:53:22.8654543Z 
2026-12-23T05:53:22.8654701Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:53:22.8654917Z 
2026-12-23T05:53:22.8654990Z     Expected: 404
2026-12-23T05:53:22.8655176Z     Received: 403
2026-12-23T05:53:22.8655280Z 
2026-12-23T05:53:22.8655457Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:53:22.8655699Z       24 |         }
2026-12-23T05:53:22.8655980Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:53:22.8656307Z          |                                          ^
2026-12-23T05:53:22.8656816Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:53:22.8657235Z       27 |         const headers = r.headers();
2026-12-23T05:53:22.8657567Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:53:22.8658064Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-6oubb3/tests/api.spec.ts:25:42
2026-12-23T05:53:22.8658393Z 
2026-12-23T05:53:22.8658888Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T05:53:22.8659238Z 
2026-12-23T05:53:22.8659582Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:53:22.8660166Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:53:22.8660516Z     Usage:
2026-12-23T05:53:22.8660616Z 
2026-12-23T05:53:22.8661008Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:53:22.8661381Z 
2026-12-23T05:53:22.8661694Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:22.8661931Z 
2026-12-23T05:53:22.8662280Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T05:53:22.8662696Z 
2026-12-23T05:53:22.8662811Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T05:53:22.8662986Z 
2026-12-23T05:53:22.8663126Z     expect(received).toHaveLength(expected)
2026-12-23T05:53:22.8663303Z 
2026-12-23T05:53:22.8663384Z     Expected length: 1
2026-12-23T05:53:22.8663755Z     Received length: 2
2026-12-23T05:53:22.8664144Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T05:53:22.8664436Z 
2026-12-23T05:53:22.8664562Z       40 |         const body=await r.json();
2026-12-23T05:53:22.8664905Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T05:53:22.8665480Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T05:53:22.8665866Z          |                                                   ^
2026-12-23T05:53:22.8666453Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T05:53:22.8666955Z       44 |       });
2026-12-23T05:53:22.8667136Z       45 |     }
2026-12-23T05:53:22.8667546Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-6oubb3/tests/sandbox.spec.ts:42:51
2026-12-23T05:53:22.8667893Z 
2026-12-23T05:53:22.8668262Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:53:22.8668916Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T05:53:22.8669565Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:22.8669816Z 
2026-12-23T05:53:22.8670147Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:53:22.8670739Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T05:53:22.8671337Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:22.8671574Z 
2026-12-23T05:53:22.8672094Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T05:53:22.8672555Z 
2026-12-23T05:53:22.8672897Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:53:22.8673501Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:53:22.8673866Z     Usage:
2026-12-23T05:53:22.8673962Z 
2026-12-23T05:53:22.8674387Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:53:22.8674772Z 
2026-12-23T05:53:22.8675085Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:22.8675330Z 
2026-12-23T05:53:22.8675668Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T05:53:22.8675974Z 
2026-12-23T05:53:22.8676082Z     Error: CRM-RECEIPT-MISSING
2026-12-23T05:53:22.8676227Z 
2026-12-23T05:53:22.8676384Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:53:22.8676580Z 
2026-12-23T05:53:22.8676665Z     - Expected  - 6
2026-12-23T05:53:22.8676854Z     + Received  + 1
2026-12-23T05:53:22.8676965Z 
2026-12-23T05:53:22.8677039Z     - Array [
2026-12-23T05:53:22.8677215Z     -   Object {
2026-12-23T05:53:22.8677435Z     -     "email": "qa@example.invalid",
2026-12-23T05:53:22.8677722Z     -     "message": "Synthetic QA fixture message",
2026-12-23T05:53:22.8677969Z     -   },
2026-12-23T05:53:22.8678254Z     - ]
2026-12-23T05:53:22.8678413Z     + Array []
2026-12-23T05:53:22.8678517Z 
2026-12-23T05:53:22.8678679Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T05:53:22.8678998Z       72 |       const body=await r.json();
2026-12-23T05:53:22.8679559Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T05:53:22.8680103Z          |                                                   ^
2026-12-23T05:53:22.8680368Z       74 |     });
2026-12-23T05:53:22.8680547Z       75 |   });
2026-12-23T05:53:22.8680724Z       76 | }
2026-12-23T05:53:22.8681142Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-6oubb3/tests/sandbox.spec.ts:73:51
2026-12-23T05:53:22.8681483Z 
2026-12-23T05:53:22.8681838Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:53:22.8682562Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T05:53:22.8683184Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:22.8683427Z 
2026-12-23T05:53:22.8683750Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:53:22.8684308Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T05:53:22.8684889Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:22.8685127Z 
2026-12-23T05:53:22.8685482Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T05:53:22.8685820Z 
2026-12-23T05:53:22.8686159Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:53:22.8686725Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:53:22.8687091Z     Usage:
2026-12-23T05:53:22.8687182Z 
2026-12-23T05:53:22.8687582Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:53:22.8687941Z 
2026-12-23T05:53:22.8688247Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:22.8688489Z 
2026-12-23T05:53:22.8688563Z   8 failed
2026-12-23T05:53:22.8688985Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T05:53:22.8689734Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:53:22.8690346Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T05:53:22.8690958Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T05:53:22.8691574Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T05:53:22.8692295Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T05:53:22.8693059Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T05:53:22.8693693Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T05:53:22.8694064Z   8 passed (3.4s)
2026-12-23T05:53:23.2240467Z 
2026-12-23T05:53:23.2244423Z Running 16 tests using 2 workers
2026-12-23T05:53:23.2244859Z 
2026-12-23T05:53:23.5517780Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (33ms)
2026-12-23T05:53:23.5570258Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (29ms)
2026-12-23T05:53:23.5814616Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (21ms)
2026-12-23T05:53:23.5946962Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (11ms)
2026-12-23T05:53:23.6184923Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (10ms)
2026-12-23T05:53:23.6193479Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (40ms)
2026-12-23T05:53:23.6334135Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (11ms)
2026-12-23T05:53:23.6459672Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (9ms)
2026-12-23T05:53:24.0148390Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (291ms)
2026-12-23T05:53:24.0521824Z   ✓  10 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (48ms)
2026-12-23T05:53:24.3244661Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (301ms)
2026-12-23T05:53:24.4687560Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (333ms)
2026-12-23T05:53:24.6686140Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (339ms)
2026-12-23T05:53:24.7913870Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (317ms)
2026-12-23T05:53:24.9871322Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (315ms)
2026-12-23T05:53:25.0518021Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (255ms)
2026-12-23T05:53:25.1117646Z 
2026-12-23T05:53:25.1120375Z 
2026-12-23T05:53:25.1126461Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:53:25.1126881Z 
2026-12-23T05:53:25.1127006Z     Error: API-VALUE items
2026-12-23T05:53:25.1127167Z 
2026-12-23T05:53:25.1127338Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:53:25.1127537Z 
2026-12-23T05:53:25.1127631Z     - Expected  - 1
2026-12-23T05:53:25.1128053Z     + Received  + 1
2026-12-23T05:53:25.1128129Z 
2026-12-23T05:53:25.1128186Z       Array [
2026-12-23T05:53:25.1128310Z         Object {
2026-12-23T05:53:25.1128433Z           "page": 2,
2026-12-23T05:53:25.1128567Z     -     "sku": "T44",
2026-12-23T05:53:25.1128705Z     +     "sku": "T43",
2026-12-23T05:53:25.1128828Z         },
2026-12-23T05:53:25.1128943Z       ]
2026-12-23T05:53:25.1129010Z 
2026-12-23T05:53:25.1129118Z       38 |             const value=field(body,check.path);
2026-12-23T05:53:25.1129546Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:53:25.1130059Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:53:25.1130406Z          |                                                                                             ^
2026-12-23T05:53:25.1130606Z       41 |           }
2026-12-23T05:53:25.1130740Z       42 |         }
2026-12-23T05:53:25.1131188Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:53:25.1131741Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-6oubb3/tests/api.spec.ts:40:93
2026-12-23T05:53:25.1131957Z 
2026-12-23T05:53:25.1132600Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:53:25.1133101Z 
2026-12-23T05:53:25.1133542Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:53:25.1134155Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:53:25.1134431Z     Usage:
2026-12-23T05:53:25.1134517Z 
2026-12-23T05:53:25.1134789Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:53:25.1135134Z 
2026-12-23T05:53:25.1135330Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:25.1135484Z 
2026-12-23T05:53:25.1135538Z   1 failed
2026-12-23T05:53:25.1135820Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:53:25.1136068Z   15 passed (1.9s)
2026-12-23T05:53:25.1246686Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T05:53:25.1398882Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T05:53:25.1399182Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T05:53:25.1430247Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:25.1430400Z ##[endgroup]
2026-12-23T05:53:25.1757234Z TAP version 13
2026-12-23T05:53:25.2036633Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T05:53:25.2039398Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T05:53:25.2039954Z   ---
2026-12-23T05:53:25.2040324Z   duration_ms: 0.639031
2026-12-23T05:53:25.2040710Z   type: 'test'
2026-12-23T05:53:25.2041032Z   ...
2026-12-23T05:53:25.2041392Z # Subtest: API-VALUE price
2026-12-23T05:53:25.2041781Z ok 2 - API-VALUE price
2026-12-23T05:53:25.2045672Z   ---
2026-12-23T05:53:25.2047087Z   duration_ms: 0.22841
2026-12-23T05:53:25.2047338Z   type: 'test'
2026-12-23T05:53:25.2047534Z   ...
2026-12-23T05:53:25.2047850Z # Subtest: ECONNREFUSED
2026-12-23T05:53:25.2048102Z ok 3 - ECONNREFUSED
2026-12-23T05:53:25.2048366Z   ---
2026-12-23T05:53:25.2048623Z   duration_ms: 0.056524
2026-12-23T05:53:25.2048847Z   type: 'test'
2026-12-23T05:53:25.2049048Z   ...
2026-12-23T05:53:25.2049292Z # Subtest: strict mode violation
2026-12-23T05:53:25.2049617Z ok 4 - strict mode violation
2026-12-23T05:53:25.2050051Z   ---
2026-12-23T05:53:25.2050238Z   duration_ms: 0.543639
2026-12-23T05:53:25.2050507Z   type: 'test'
2026-12-23T05:53:25.2050700Z   ...
2026-12-23T05:53:25.2051389Z # Subtest: arbitrary failure
2026-12-23T05:53:25.2051654Z ok 5 - arbitrary failure
2026-12-23T05:53:25.2051913Z   ---
2026-12-23T05:53:25.2052103Z   duration_ms: 0.183603
2026-12-23T05:53:25.2052571Z   type: 'test'
2026-12-23T05:53:25.2052769Z   ...
2026-12-23T05:53:25.2053053Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T05:53:25.2053488Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T05:53:25.2053797Z   ---
2026-12-23T05:53:25.2053995Z   duration_ms: 0.08088
2026-12-23T05:53:25.2054257Z   type: 'test'
2026-12-23T05:53:25.2054449Z   ...
2026-12-23T05:53:25.2055381Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:53:25.2055981Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:53:25.2056421Z   ---
2026-12-23T05:53:25.2056613Z   duration_ms: 0.640253
2026-12-23T05:53:25.2056871Z   type: 'test'
2026-12-23T05:53:25.2057071Z   ...
2026-12-23T05:53:25.2110479Z 1..7
2026-12-23T05:53:25.2110702Z # tests 7
2026-12-23T05:53:25.2110878Z # suites 0
2026-12-23T05:53:25.2111143Z # pass 7
2026-12-23T05:53:25.2111324Z # fail 0
2026-12-23T05:53:25.2111483Z # cancelled 0
2026-12-23T05:53:25.2111668Z # skipped 0
2026-12-23T05:53:25.2111832Z # todo 0
2026-12-23T05:53:25.2112031Z # duration_ms 42.537877
2026-12-23T05:53:25.2184113Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T05:53:25.2184426Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T05:53:25.2215942Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:25.2216096Z ##[endgroup]
2026-12-23T05:53:25.2530160Z TAP version 13
2026-12-23T05:53:25.6329319Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T05:53:25.6330713Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T05:53:25.6330993Z   ---
2026-12-23T05:53:25.6331135Z   duration_ms: 134.128508
2026-12-23T05:53:25.6331284Z   type: 'test'
2026-12-23T05:53:25.6331405Z   ...
2026-12-23T05:53:25.7421533Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T05:53:25.7423154Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T05:53:25.7423682Z   ---
2026-12-23T05:53:25.7424038Z   duration_ms: 109.707599
2026-12-23T05:53:25.7424401Z   type: 'test'
2026-12-23T05:53:25.7424724Z   ...
2026-12-23T05:53:25.8731989Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:53:25.8733462Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:53:25.8734205Z   ---
2026-12-23T05:53:25.8734788Z   duration_ms: 131.431427
2026-12-23T05:53:25.8735130Z   type: 'test'
2026-12-23T05:53:25.8735378Z   ...
2026-12-23T05:53:25.9760555Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:53:25.9761168Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:53:25.9761519Z   ---
2026-12-23T05:53:25.9761737Z   duration_ms: 102.993668
2026-12-23T05:53:25.9761987Z   type: 'test'
2026-12-23T05:53:25.9762172Z   ...
2026-12-23T05:53:26.0778706Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T05:53:26.0779232Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T05:53:26.0779624Z   ---
2026-12-23T05:53:26.0779859Z   duration_ms: 101.619872
2026-12-23T05:53:26.0780081Z   type: 'test'
2026-12-23T05:53:26.0780259Z   ...
2026-12-23T05:53:26.0969557Z 1..5
2026-12-23T05:53:26.0969839Z # tests 5
2026-12-23T05:53:26.0970046Z # suites 0
2026-12-23T05:53:26.0970248Z # pass 5
2026-12-23T05:53:26.0970419Z # fail 0
2026-12-23T05:53:26.0970601Z # cancelled 0
2026-12-23T05:53:26.0970809Z # skipped 0
2026-12-23T05:53:26.0970995Z # todo 0
2026-12-23T05:53:26.0971210Z # duration_ms 851.188912
2026-12-23T05:53:26.1047897Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T05:53:26.1048213Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T05:53:26.1078655Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:26.1078943Z ##[endgroup]
2026-12-23T05:53:26.1396540Z TAP version 13
2026-12-23T05:53:26.3905843Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T05:53:26.3911072Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T05:53:26.3911413Z   ---
2026-12-23T05:53:26.3920048Z   duration_ms: 1.058886
2026-12-23T05:53:26.3920507Z   type: 'test'
2026-12-23T05:53:26.3920824Z   ...
2026-12-23T05:53:26.3921171Z # Subtest: rejects foreign run and site
2026-12-23T05:53:26.3921613Z ok 2 - rejects foreign run and site
2026-12-23T05:53:26.3921975Z   ---
2026-12-23T05:53:26.3922240Z   duration_ms: 0.202451
2026-12-23T05:53:26.3922773Z   type: 'test'
2026-12-23T05:53:26.3923081Z   ...
2026-12-23T05:53:26.3923567Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T05:53:26.3924098Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T05:53:26.3924510Z   ---
2026-12-23T05:53:26.3924772Z   duration_ms: 0.117715
2026-12-23T05:53:26.3925065Z   type: 'test'
2026-12-23T05:53:26.3928053Z   ...
2026-12-23T05:53:26.6114514Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T05:53:26.6115218Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T05:53:26.6115618Z   ---
2026-12-23T05:53:26.6115867Z   duration_ms: 226.169081
2026-12-23T05:53:26.6116122Z   type: 'test'
2026-12-23T05:53:26.6116349Z   ...
2026-12-23T05:53:26.6271195Z 1..4
2026-12-23T05:53:26.6271440Z # tests 4
2026-12-23T05:53:26.6271634Z # suites 0
2026-12-23T05:53:26.6271809Z # pass 4
2026-12-23T05:53:26.6271976Z # fail 0
2026-12-23T05:53:26.6272161Z # cancelled 0
2026-12-23T05:53:26.6272447Z # skipped 0
2026-12-23T05:53:26.6272617Z # todo 0
2026-12-23T05:53:26.6272902Z # duration_ms 494.435999
2026-12-23T05:53:26.6346017Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T05:53:26.6346356Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T05:53:26.6377203Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:26.6377377Z ##[endgroup]
2026-12-23T05:53:26.6696651Z TAP version 13
2026-12-23T05:53:27.3678037Z # Subtest: Chromium axe and keyboard clean
2026-12-23T05:53:27.3682593Z ok 1 - Chromium axe and keyboard clean
2026-12-23T05:53:27.3683410Z   ---
2026-12-23T05:53:27.3683608Z   duration_ms: 396.659943
2026-12-23T05:53:27.3683819Z   type: 'test'
2026-12-23T05:53:27.3684087Z   ...
2026-12-23T05:53:27.7223553Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T05:53:27.7224887Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T05:53:27.7225197Z   ---
2026-12-23T05:53:27.7225561Z   duration_ms: 354.91374
2026-12-23T05:53:27.7225822Z   type: 'test'
2026-12-23T05:53:27.7226016Z   ...
2026-12-23T05:53:27.7414452Z 1..2
2026-12-23T05:53:27.7414860Z # tests 2
2026-12-23T05:53:27.7416234Z # suites 0
2026-12-23T05:53:27.7416454Z # pass 2
2026-12-23T05:53:27.7416623Z # fail 0
2026-12-23T05:53:27.7416803Z # cancelled 0
2026-12-23T05:53:27.7417091Z # skipped 0
2026-12-23T05:53:27.7417289Z # todo 0
2026-12-23T05:53:27.7417491Z # duration_ms 1078.826493
2026-12-23T05:53:27.7494600Z ##[group]Run node --test scripts/check-competitive-performance.test.mjs
2026-12-23T05:53:27.7494927Z [36;1mnode --test scripts/check-competitive-performance.test.mjs[0m
2026-12-23T05:53:27.7525598Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:27.7525761Z ##[endgroup]
2026-12-23T05:53:27.7872210Z TAP version 13
2026-12-23T05:53:28.0585625Z # Subtest: lab median rejects invalid samples and detects regression
2026-12-23T05:53:28.0613615Z ok 1 - lab median rejects invalid samples and detects regression
2026-12-23T05:53:28.0620343Z   ---
2026-12-23T05:53:28.0620547Z   duration_ms: 0.950715
2026-12-23T05:53:28.0620962Z   type: 'test'
2026-12-23T05:53:28.0621152Z   ...
2026-12-23T05:53:29.1050749Z # Subtest: Chromium controlled latency on loopback fixture
2026-12-23T05:53:29.1051775Z ok 2 - Chromium controlled latency on loopback fixture
2026-12-23T05:53:29.1052200Z   ---
2026-12-23T05:53:29.1052608Z   duration_ms: 1059.46565
2026-12-23T05:53:29.1055816Z   type: 'test'
2026-12-23T05:53:29.1056044Z   ...
2026-12-23T05:53:29.1227299Z 1..2
2026-12-23T05:53:29.1227454Z # tests 2
2026-12-23T05:53:29.1227977Z # suites 0
2026-12-23T05:53:29.1228208Z # pass 2
2026-12-23T05:53:29.1228419Z # fail 0
2026-12-23T05:53:29.1228668Z # cancelled 0
2026-12-23T05:53:29.1228941Z # skipped 0
2026-12-23T05:53:29.1229190Z # todo 0
2026-12-23T05:53:29.1229474Z # duration_ms 1343.047916
2026-12-23T05:53:29.1333039Z Post job cleanup.
2026-12-23T05:53:29.2139603Z (node:8878) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:53:29.2140181Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:53:29.2291472Z Post job cleanup.
2026-12-23T05:53:29.2894285Z [command]/usr/bin/git version
2026-12-23T05:53:29.2928283Z git version 2.56.1
2026-12-23T05:53:29.2952795Z Temporarily overriding HOME='/home/runner/work/_temp/10ea1b67-2a57-4130-999b-e158df3e7b68' before making global git config changes
2026-12-23T05:53:29.2953627Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:53:29.2955871Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:53:29.2989819Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:53:29.3018712Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:53:29.3278067Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:53:29.3316410Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:53:29.3636226Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:53:29.3672153Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:53:29.4018840Z Cleaning up orphan processes
2026-12-23T05:53:29.4301435Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
