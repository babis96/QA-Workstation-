2026-12-23T06:05:40.7244581Z Current runner version: '2.338.2'
2026-12-23T06:05:40.7266147Z ##[group]Runner Image Provisioner
2026-12-23T06:05:40.7266948Z Hosted Compute Agent
2026-12-23T06:05:40.7267674Z Version: 20261207.648
2026-12-23T06:05:40.7268276Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T06:05:40.7268885Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T06:05:40.7269444Z Worker ID: {4b5e8995-ee30-4f28-b4db-7613080de5a6}
2026-12-23T06:05:40.7270128Z Region: westus2
2026-12-23T06:05:40.7270587Z Cloud: Azure
2026-12-23T06:05:40.7271063Z ##[endgroup]
2026-12-23T06:05:40.7272254Z ##[group]Operating System
2026-12-23T06:05:40.7272781Z Ubuntu
2026-12-23T06:05:40.7273318Z 26.04.1
2026-12-23T06:05:40.7273753Z LTS
2026-12-23T06:05:40.7274495Z ##[endgroup]
2026-12-23T06:05:40.7275058Z ##[group]Runner Image
2026-12-23T06:05:40.7275567Z Image: ubuntu-26.04
2026-12-23T06:05:40.7276139Z Version: 20261214.36.1
2026-12-23T06:05:40.7277140Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T06:05:40.7278676Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T06:05:40.7279534Z ##[endgroup]
2026-12-23T06:05:40.7280451Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T06:05:40.7282225Z Contents: read
2026-12-23T06:05:40.7282786Z Metadata: read
2026-12-23T06:05:40.7283252Z ##[endgroup]
2026-12-23T06:05:40.7284959Z Secret source: Actions
2026-12-23T06:05:40.7285825Z Cache mode: write
2026-12-23T06:05:40.7286380Z Prepare workflow directory
2026-12-23T06:05:40.7551379Z Prepare all required actions
2026-12-23T06:05:40.7607598Z Getting action download info
2026-12-23T06:05:41.2069310Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T06:05:41.3901377Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T06:05:41.5322747Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T06:05:41.9490578Z Complete job name: dashboard
2026-12-23T06:05:42.0371520Z ##[group]Run actions/checkout@v4
2026-12-23T06:05:42.0372305Z with:
2026-12-23T06:05:42.0372715Z   persist-credentials: false
2026-12-23T06:05:42.0373227Z   repository: babis96/QA-Workstation-
2026-12-23T06:05:42.0377187Z   token: ***
2026-12-23T06:05:42.0377756Z   ssh-strict: true
2026-12-23T06:05:42.0378168Z   ssh-user: git
2026-12-23T06:05:42.0378566Z   clean: true
2026-12-23T06:05:42.0378977Z   sparse-checkout-cone-mode: true
2026-12-23T06:05:42.0379477Z   fetch-depth: 1
2026-12-23T06:05:42.0379891Z   fetch-tags: false
2026-12-23T06:05:42.0380337Z   show-progress: true
2026-12-23T06:05:42.0380757Z   lfs: false
2026-12-23T06:05:42.0381130Z   submodules: false
2026-12-23T06:05:42.0381545Z   set-safe-directory: true
2026-12-23T06:05:42.0382027Z   allow-unsafe-pr-checkout: false
2026-12-23T06:05:42.0382704Z ##[endgroup]
2026-12-23T06:05:42.1197982Z Syncing repository: babis96/QA-Workstation-
2026-12-23T06:05:42.1200263Z ##[group]Getting Git version info
2026-12-23T06:05:42.1201444Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T06:05:42.1301132Z [command]/usr/bin/git version
2026-12-23T06:05:42.1339630Z git version 2.56.1
2026-12-23T06:05:42.1369213Z ##[endgroup]
2026-12-23T06:05:42.1378004Z Temporarily overriding HOME='/home/runner/work/_temp/5a5920b6-b39b-4e63-b05b-0565e3151684' before making global git config changes
2026-12-23T06:05:42.1380378Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T06:05:42.1387110Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:05:42.2339860Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T06:05:42.2343080Z ##[group]Initializing the repository
2026-12-23T06:05:42.2348205Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:05:42.3765264Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T06:05:42.3767772Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T06:05:42.3769037Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T06:05:42.3769957Z hint: call:
2026-12-23T06:05:42.3770677Z hint:
2026-12-23T06:05:42.3771710Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T06:05:42.3772651Z hint:
2026-12-23T06:05:42.3773674Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T06:05:42.3775466Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T06:05:42.3776976Z hint:
2026-12-23T06:05:42.3777985Z hint: 	git branch -m <name>
2026-12-23T06:05:42.3778877Z hint:
2026-12-23T06:05:42.3780133Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T06:05:42.3782451Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T06:05:42.3785825Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T06:05:42.4720390Z ##[endgroup]
2026-12-23T06:05:42.4722459Z ##[group]Disabling automatic garbage collection
2026-12-23T06:05:42.4724164Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T06:05:42.5325397Z ##[endgroup]
2026-12-23T06:05:42.5327217Z ##[group]Setting up auth
2026-12-23T06:05:42.5331053Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:05:42.5361402Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:05:42.5993535Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:05:42.6025297Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:05:42.6248399Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:05:42.6276524Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:05:42.6502119Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T06:05:42.6536462Z ##[endgroup]
2026-12-23T06:05:42.6538174Z ##[group]Fetching the repository
2026-12-23T06:05:42.6545603Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +027682afb1460333a06e0581faa2aec8c5ae5938:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T06:05:43.4654361Z From https://github.com/babis96/QA-Workstation-
2026-12-23T06:05:43.4656376Z  * [new ref]         027682afb1460333a06e0581faa2aec8c5ae5938 -> origin/design/qa-competitive-advantage
2026-12-23T06:05:43.4661173Z ##[endgroup]
2026-12-23T06:05:43.4663216Z ##[group]Determining the checkout info
2026-12-23T06:05:43.4665052Z ##[endgroup]
2026-12-23T06:05:43.4666361Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T06:05:43.4712572Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T06:05:43.4741486Z ##[group]Checking out the ref
2026-12-23T06:05:43.4744803Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T06:05:43.5088606Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T06:05:43.5112347Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T06:05:43.5120789Z ##[endgroup]
2026-12-23T06:05:43.5242560Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T06:05:43.5244794Z 027682afb1460333a06e0581faa2aec8c5ae5938
2026-12-23T06:05:43.5248523Z ##[group]Removing auth
2026-12-23T06:05:43.5250722Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:05:43.5256301Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:05:43.5472703Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:05:43.5493197Z http.https://github.com/.extraheader
2026-12-23T06:05:43.5499940Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T06:05:43.5528899Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:05:43.5760360Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:05:43.5786818Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:05:43.6017893Z ##[endgroup]
2026-12-23T06:05:43.6303103Z ##[group]Run actions/setup-node@v4
2026-12-23T06:05:43.6304015Z with:
2026-12-23T06:05:43.6304707Z   node-version: 22
2026-12-23T06:05:43.6305506Z   always-auth: false
2026-12-23T06:05:43.6306280Z   check-latest: false
2026-12-23T06:05:43.6313418Z   token: ***
2026-12-23T06:05:43.6314128Z ##[endgroup]
2026-12-23T06:05:43.7511641Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T06:05:43.7514966Z (node:2205) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:05:43.7518321Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:05:43.7521074Z ##[group]Environment details
2026-12-23T06:05:44.3188673Z node: v22.24.0
2026-12-23T06:05:44.3189361Z npm: 10.9.9
2026-12-23T06:05:44.3189823Z yarn: 1.22.22
2026-12-23T06:05:44.3190607Z ##[endgroup]
2026-12-23T06:05:44.3314748Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T06:05:44.3315278Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T06:05:44.3359606Z shell: /usr/bin/bash -e {0}
2026-12-23T06:05:44.3359886Z ##[endgroup]
2026-12-23T06:05:44.3800521Z TAP version 13
2026-12-23T06:05:44.5846484Z # Subtest: missing approval never reports coverage
2026-12-23T06:05:44.5852632Z ok 1 - missing approval never reports coverage
2026-12-23T06:05:44.5853617Z   ---
2026-12-23T06:05:44.5855662Z   duration_ms: 35.302618
2026-12-23T06:05:44.5856102Z   type: 'test'
2026-12-23T06:05:44.5856500Z   ...
2026-12-23T06:05:44.5857096Z # Subtest: approved scope retains missing requirements
2026-12-23T06:05:44.5857920Z ok 2 - approved scope retains missing requirements
2026-12-23T06:05:44.5859118Z   ---
2026-12-23T06:05:44.5859532Z   duration_ms: 35.052548
2026-12-23T06:05:44.5859937Z   type: 'test'
2026-12-23T06:05:44.5860322Z   ...
2026-12-23T06:05:44.5863739Z # Subtest: wrong run fails closed
2026-12-23T06:05:44.5864777Z ok 3 - wrong run fails closed
2026-12-23T06:05:44.5865647Z   ---
2026-12-23T06:05:44.5866012Z   duration_ms: 33.831136
2026-12-23T06:05:44.5866393Z   type: 'test'
2026-12-23T06:05:44.5866721Z   ...
2026-12-23T06:05:44.5867704Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T06:05:44.5869160Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T06:05:44.5874821Z   ---
2026-12-23T06:05:44.5875279Z   duration_ms: 35.248549
2026-12-23T06:05:44.5875672Z   type: 'test'
2026-12-23T06:05:44.5875998Z   ...
2026-12-23T06:05:44.5876384Z # Subtest: out of scope fails closed
2026-12-23T06:05:44.5876931Z ok 5 - out of scope fails closed
2026-12-23T06:05:44.5877299Z   ---
2026-12-23T06:05:44.5877856Z   duration_ms: 31.834585
2026-12-23T06:05:44.5878223Z   type: 'test'
2026-12-23T06:05:44.5878587Z   ...
2026-12-23T06:05:44.5941284Z 1..5
2026-12-23T06:05:44.5941675Z # tests 5
2026-12-23T06:05:44.5942429Z # suites 0
2026-12-23T06:05:44.5942972Z # pass 5
2026-12-23T06:05:44.5943334Z # fail 0
2026-12-23T06:05:44.5943645Z # cancelled 0
2026-12-23T06:05:44.5944021Z # skipped 0
2026-12-23T06:05:44.5944334Z # todo 0
2026-12-23T06:05:44.5944685Z # duration_ms 224.441048
2026-12-23T06:05:44.6029055Z ##[group]Run npm ci --ignore-scripts
2026-12-23T06:05:44.6029384Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T06:05:44.6065634Z shell: /usr/bin/bash -e {0}
2026-12-23T06:05:44.6065897Z ##[endgroup]
2026-12-23T06:05:45.8239236Z 
2026-12-23T06:05:45.8239852Z added 5 packages, and audited 6 packages in 1s
2026-12-23T06:05:45.8246660Z 
2026-12-23T06:05:45.8246823Z found 0 vulnerabilities
2026-12-23T06:05:45.8611853Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T06:05:45.8612264Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T06:05:45.8647780Z shell: /usr/bin/bash -e {0}
2026-12-23T06:05:45.8648006Z ##[endgroup]
2026-12-23T06:05:46.8202525Z Installing dependencies...
2026-12-23T06:05:46.8278151Z Switching to root user to install dependencies...
2026-12-23T06:05:46.9076430Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:05:46.9374927Z Get:4 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T06:05:46.9600144Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T06:05:46.9619256Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T06:05:47.3643296Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T06:05:47.3668623Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T06:05:47.3731430Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T06:05:47.3875792Z Get:8 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T06:05:47.3978906Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T06:05:47.4058766Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T06:05:47.4073039Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T06:05:47.4507140Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T06:05:47.4548439Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T06:05:47.5488947Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T06:05:47.5494958Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T06:05:47.5501876Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T06:05:47.5510096Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T06:05:47.5548734Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T06:05:47.6035995Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T06:05:47.6086804Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T06:05:47.6096584Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T06:05:47.6297001Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T06:05:47.6308716Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T06:05:50.3910896Z Fetched 6229 kB in 1s (7464 kB/s)
2026-12-23T06:05:51.0133960Z Reading package lists...
2026-12-23T06:05:51.0642423Z Reading package lists...
2026-12-23T06:05:51.2126294Z Building dependency tree...
2026-12-23T06:05:51.2131897Z Reading state information...
2026-12-23T06:05:51.2427842Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T06:05:51.2428381Z libasound2t64 set to manually installed.
2026-12-23T06:05:51.2428900Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:05:51.2429390Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T06:05:51.2429867Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:05:51.2430300Z libatk1.0-0t64 set to manually installed.
2026-12-23T06:05:51.2430748Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:05:51.2431877Z libatspi2.0-0t64 set to manually installed.
2026-12-23T06:05:51.2432193Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T06:05:51.2432496Z libcairo2 set to manually installed.
2026-12-23T06:05:51.2432839Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T06:05:51.2433178Z libcups2t64 set to manually installed.
2026-12-23T06:05:51.2433506Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T06:05:51.2433807Z libdbus-1-3 set to manually installed.
2026-12-23T06:05:51.2434152Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T06:05:51.2434469Z libdrm2 set to manually installed.
2026-12-23T06:05:51.2434781Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T06:05:51.2435083Z libgbm1 set to manually installed.
2026-12-23T06:05:51.2435395Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T06:05:51.2435724Z libglib2.0-0t64 set to manually installed.
2026-12-23T06:05:51.2436061Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T06:05:51.2436368Z libnspr4 set to manually installed.
2026-12-23T06:05:51.2436675Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T06:05:51.2436966Z libnss3 set to manually installed.
2026-12-23T06:05:51.2437274Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T06:05:51.2437815Z libx11-6 set to manually installed.
2026-12-23T06:05:51.2438118Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T06:05:51.2438632Z libxcb1 set to manually installed.
2026-12-23T06:05:51.2439106Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T06:05:51.2439619Z libxcomposite1 set to manually installed.
2026-12-23T06:05:51.2440087Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T06:05:51.2440530Z libxdamage1 set to manually installed.
2026-12-23T06:05:51.2440989Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T06:05:51.2441480Z libxext6 set to manually installed.
2026-12-23T06:05:51.2441992Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T06:05:51.2442513Z libxfixes3 set to manually installed.
2026-12-23T06:05:51.2443000Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T06:05:51.2443510Z libxkbcommon0 set to manually installed.
2026-12-23T06:05:51.2444023Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T06:05:51.2444527Z libxrandr2 set to manually installed.
2026-12-23T06:05:51.2445019Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T06:05:51.2445666Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T06:05:51.2446346Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T06:05:51.2446856Z libfontconfig1 set to manually installed.
2026-12-23T06:05:51.2447610Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T06:05:51.2448225Z libfreetype6 set to manually installed.
2026-12-23T06:05:51.2448780Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T06:05:51.2449333Z fonts-liberation set to manually installed.
2026-12-23T06:05:51.2950294Z Solving dependencies...
2026-12-23T06:05:51.3687829Z The following additional packages will be installed:
2026-12-23T06:05:51.3693080Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T06:05:51.3699117Z Recommended packages:
2026-12-23T06:05:51.3699373Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T06:05:51.3900099Z The following NEW packages will be installed:
2026-12-23T06:05:51.3900555Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T06:05:51.3906384Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T06:05:51.3906700Z   xfonts-utils
2026-12-23T06:05:51.3911252Z The following packages will be upgraded:
2026-12-23T06:05:51.3915227Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T06:05:51.4094929Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T06:05:51.4095491Z Need to get 22.2 MB of archives.
2026-12-23T06:05:51.4096004Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T06:05:51.4096600Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:05:51.4312273Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T06:05:51.5900075Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T06:05:51.8688944Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T06:05:51.8730392Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T06:05:51.9229451Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T06:05:52.1359615Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T06:05:52.1376771Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T06:05:52.1405139Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T06:05:52.1503121Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T06:05:52.1719234Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T06:05:52.1770085Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T06:05:52.1919115Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T06:05:52.5377072Z Fetched 22.2 MB in 1s (27.6 MB/s)
2026-12-23T06:05:52.5646785Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T06:05:52.5852688Z (Reading database ... 
2026-12-23T06:05:52.5853021Z (Reading database ... 5%
2026-12-23T06:05:52.5853286Z (Reading database ... 10%
2026-12-23T06:05:52.5853500Z (Reading database ... 15%
2026-12-23T06:05:52.5853704Z (Reading database ... 20%
2026-12-23T06:05:52.5853896Z (Reading database ... 25%
2026-12-23T06:05:52.5854090Z (Reading database ... 30%
2026-12-23T06:05:52.5854289Z (Reading database ... 35%
2026-12-23T06:05:52.5854483Z (Reading database ... 40%
2026-12-23T06:05:52.5854674Z (Reading database ... 45%
2026-12-23T06:05:52.5854870Z (Reading database ... 50%
2026-12-23T06:05:52.6581786Z (Reading database ... 55%
2026-12-23T06:05:52.9669203Z (Reading database ... 60%
2026-12-23T06:05:53.1262194Z (Reading database ... 65%
2026-12-23T06:05:53.2186538Z (Reading database ... 70%
2026-12-23T06:05:53.2455342Z (Reading database ... 75%
2026-12-23T06:05:53.3620458Z (Reading database ... 80%
2026-12-23T06:05:54.4103593Z (Reading database ... 85%
2026-12-23T06:05:54.5925769Z (Reading database ... 90%
2026-12-23T06:05:55.0562143Z (Reading database ... 95%
2026-12-23T06:05:55.0562742Z (Reading database ... 100%
2026-12-23T06:05:55.0563096Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T06:05:55.0604553Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T06:05:55.0757865Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T06:05:55.8354056Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T06:05:55.8479086Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T06:05:56.0058329Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T06:05:56.1323687Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T06:05:56.1445139Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T06:05:56.1452235Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T06:05:56.1644659Z Selecting previously unselected package fonts-unifont.
2026-12-23T06:05:56.1765048Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T06:05:56.1772406Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T06:05:56.4168910Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T06:05:56.4290165Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T06:05:56.4410362Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T06:05:57.0348290Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:05:57.0376906Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:05:57.0823295Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:05:57.0872878Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:05:57.1228383Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:05:57.1248888Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:05:57.1481815Z Selecting previously unselected package xfonts-encodings.
2026-12-23T06:05:57.1603792Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T06:05:57.1714532Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T06:05:57.2072608Z Selecting previously unselected package xfonts-utils.
2026-12-23T06:05:57.2194137Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T06:05:57.2382492Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T06:05:57.2775218Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T06:05:57.2885916Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T06:05:57.2892976Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T06:05:57.3402042Z Selecting previously unselected package xfonts-scalable.
2026-12-23T06:05:57.3524838Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T06:05:57.3531998Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T06:05:57.4639630Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:05:57.4672783Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T06:05:57.4801521Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T06:05:57.4902958Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T06:05:57.5008529Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T06:05:57.5029291Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T06:05:57.5410081Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T06:05:57.5424016Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:05:57.5441069Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:05:57.5460972Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T06:05:57.5478986Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T06:05:57.5532210Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T06:05:57.5910947Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T06:05:57.6271209Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T06:05:58.1810737Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T06:05:58.1838336Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T06:05:58.1848857Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T06:05:58.9285061Z 
2026-12-23T06:05:58.9285662Z Running kernel seems to be up-to-date.
2026-12-23T06:05:58.9285964Z 
2026-12-23T06:05:58.9286394Z Restarting services...
2026-12-23T06:05:58.9369672Z 
2026-12-23T06:05:58.9370053Z Service restarts being deferred:
2026-12-23T06:05:58.9372578Z  systemctl restart hosted-compute-agent.service
2026-12-23T06:05:58.9372881Z 
2026-12-23T06:05:58.9373626Z No containers need to be restarted.
2026-12-23T06:05:58.9373924Z 
2026-12-23T06:05:58.9374287Z No user sessions are running outdated binaries.
2026-12-23T06:05:58.9374550Z 
2026-12-23T06:05:58.9374907Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T06:05:59.8459843Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T06:06:00.1769730Z |                                                                                |   0% of 207.9 MiB
2026-12-23T06:06:00.4180538Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T06:06:00.5787563Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T06:06:00.7666789Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T06:06:01.0122069Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T06:06:01.3061272Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T06:06:01.5673974Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T06:06:01.7197852Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T06:06:02.0441207Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T06:06:02.2497832Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T06:06:02.5089507Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T06:06:04.5908737Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T06:06:04.5912198Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T06:06:04.8705216Z |                                                                                |   0% of 2.2 MiB
2026-12-23T06:06:04.8804854Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T06:06:04.8856928Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T06:06:04.8883532Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T06:06:04.8900816Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T06:06:04.8910256Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T06:06:04.8919508Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T06:06:04.8948970Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T06:06:04.8965318Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T06:06:04.8975120Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T06:06:04.8982125Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T06:06:04.9486369Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T06:06:04.9489466Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T06:06:05.2617011Z |                                                                                |   0% of 131.6 MiB
2026-12-23T06:06:05.4092062Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T06:06:05.4560245Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T06:06:05.5015551Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T06:06:05.5355119Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T06:06:05.5702334Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T06:06:05.5982331Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T06:06:05.6249442Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T06:06:05.6701737Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T06:06:05.6996897Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T06:06:05.7258640Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T06:06:07.2031487Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T06:06:07.2677615Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T06:06:07.2678147Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T06:06:07.2716016Z shell: /usr/bin/bash -e {0}
2026-12-23T06:06:07.2716366Z ##[endgroup]
2026-12-23T06:06:07.2937461Z Reading package lists...
2026-12-23T06:06:07.4566733Z Building dependency tree...
2026-12-23T06:06:07.4572656Z Reading state information...
2026-12-23T06:06:07.5498880Z Solving dependencies...
2026-12-23T06:06:07.6366156Z The following additional packages will be installed:
2026-12-23T06:06:07.6374647Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T06:06:07.6382066Z Suggested packages:
2026-12-23T06:06:07.6382420Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T06:06:07.6382804Z   fonts-arphic-uming fonts-nanum
2026-12-23T06:06:07.7695324Z The following NEW packages will be installed:
2026-12-23T06:06:07.7701750Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T06:06:07.7894057Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T06:06:07.7894451Z Need to get 3607 kB of archives.
2026-12-23T06:06:07.7894792Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T06:06:07.7895185Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:06:07.8092226Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T06:06:07.8300713Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T06:06:07.8380682Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T06:06:07.8488622Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T06:06:08.0882085Z Fetched 3607 kB in 0s (48.9 MB/s)
2026-12-23T06:06:08.1260993Z Selecting previously unselected package poppler-data.
2026-12-23T06:06:08.1314388Z (Reading database ... 
2026-12-23T06:06:08.1315035Z (Reading database ... 5%
2026-12-23T06:06:08.1315433Z (Reading database ... 10%
2026-12-23T06:06:08.1315786Z (Reading database ... 15%
2026-12-23T06:06:08.1316128Z (Reading database ... 20%
2026-12-23T06:06:08.1316451Z (Reading database ... 25%
2026-12-23T06:06:08.1316784Z (Reading database ... 30%
2026-12-23T06:06:08.1317109Z (Reading database ... 35%
2026-12-23T06:06:08.1317589Z (Reading database ... 40%
2026-12-23T06:06:08.1317913Z (Reading database ... 45%
2026-12-23T06:06:08.1318236Z (Reading database ... 50%
2026-12-23T06:06:08.1336057Z (Reading database ... 55%
2026-12-23T06:06:08.1456746Z (Reading database ... 60%
2026-12-23T06:06:08.1479489Z (Reading database ... 65%
2026-12-23T06:06:08.1499154Z (Reading database ... 70%
2026-12-23T06:06:08.1520789Z (Reading database ... 75%
2026-12-23T06:06:08.1581559Z (Reading database ... 80%
2026-12-23T06:06:08.1736726Z (Reading database ... 85%
2026-12-23T06:06:08.1944595Z (Reading database ... 90%
2026-12-23T06:06:08.2044429Z (Reading database ... 95%
2026-12-23T06:06:08.2044803Z (Reading database ... 100%
2026-12-23T06:06:08.2045314Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T06:06:08.2090160Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T06:06:08.2098526Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T06:06:08.3568206Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T06:06:08.3694170Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T06:06:08.3801070Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T06:06:08.4485890Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T06:06:08.4613060Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T06:06:08.4620856Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T06:06:08.5481496Z Selecting previously unselected package poppler-utils.
2026-12-23T06:06:08.5609015Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T06:06:08.5615743Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T06:06:08.6295934Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T06:06:08.6317829Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T06:06:08.6388074Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T06:06:08.6405523Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T06:06:08.6427026Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T06:06:08.6540021Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T06:06:08.6606715Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T06:06:08.6618329Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T06:06:09.1378693Z 
2026-12-23T06:06:09.1379338Z Running kernel seems to be up-to-date.
2026-12-23T06:06:09.1379650Z 
2026-12-23T06:06:09.1379799Z Restarting services...
2026-12-23T06:06:09.1452269Z 
2026-12-23T06:06:09.1452784Z Service restarts being deferred:
2026-12-23T06:06:09.1453279Z  systemctl restart hosted-compute-agent.service
2026-12-23T06:06:09.1453595Z 
2026-12-23T06:06:09.1453882Z No containers need to be restarted.
2026-12-23T06:06:09.1454040Z 
2026-12-23T06:06:09.1454178Z No user sessions are running outdated binaries.
2026-12-23T06:06:09.1454354Z 
2026-12-23T06:06:09.1454678Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T06:06:10.3570765Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T06:06:10.3571259Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T06:06:10.3604494Z shell: /usr/bin/bash -e {0}
2026-12-23T06:06:10.3604706Z env:
2026-12-23T06:06:10.3604941Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T06:06:10.3605230Z ##[endgroup]
2026-12-23T06:06:10.4088508Z TAP version 13
2026-12-23T06:06:11.3646450Z # Subtest: Chromium renders approved coverage
2026-12-23T06:06:11.3653618Z ok 1 - Chromium renders approved coverage
2026-12-23T06:06:11.3653992Z   ---
2026-12-23T06:06:11.3654252Z   duration_ms: 594.2714
2026-12-23T06:06:11.3654537Z   type: 'test'
2026-12-23T06:06:11.3654782Z   ...
2026-12-23T06:06:12.4177012Z # Subtest: Chromium renders unavailable coverage
2026-12-23T06:06:12.4178051Z ok 2 - Chromium renders unavailable coverage
2026-12-23T06:06:12.4179055Z   ---
2026-12-23T06:06:12.4179425Z   duration_ms: 983.753037
2026-12-23T06:06:12.4179733Z   type: 'test'
2026-12-23T06:06:12.4180087Z   ...
2026-12-23T06:06:12.4182073Z # Subtest: financial report rejects foreign site
2026-12-23T06:06:12.4183461Z ok 3 - financial report rejects foreign site
2026-12-23T06:06:12.4184489Z   ---
2026-12-23T06:06:12.4184772Z   duration_ms: 35.986244
2026-12-23T06:06:12.4185197Z   type: 'test'
2026-12-23T06:06:12.4185477Z   ...
2026-12-23T06:06:14.5333702Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T06:06:14.5334468Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T06:06:14.5334881Z   ---
2026-12-23T06:06:14.5335152Z   duration_ms: 1248.179374
2026-12-23T06:06:14.5335456Z   type: 'test'
2026-12-23T06:06:14.5335715Z   ...
2026-12-23T06:06:14.5338608Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T06:06:14.5349524Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T06:06:14.5351133Z   ---
2026-12-23T06:06:14.5351343Z   duration_ms: 898.047288
2026-12-23T06:06:14.5351554Z   type: 'test'
2026-12-23T06:06:14.5351733Z   ...
2026-12-23T06:06:15.5218619Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T06:06:15.5219511Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T06:06:15.5220076Z   ---
2026-12-23T06:06:15.5220494Z   duration_ms: 956.447018
2026-12-23T06:06:15.5221257Z   type: 'test'
2026-12-23T06:06:15.5221501Z   ...
2026-12-23T06:06:15.5221869Z # Subtest: evidence report rejects foreign scope
2026-12-23T06:06:15.5222532Z ok 7 - evidence report rejects foreign scope
2026-12-23T06:06:15.5222872Z   ---
2026-12-23T06:06:15.5223118Z   duration_ms: 33.039862
2026-12-23T06:06:15.5223393Z   type: 'test'
2026-12-23T06:06:15.5223633Z   ...
2026-12-23T06:06:18.0160417Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T06:06:18.0165622Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T06:06:18.0166125Z   ---
2026-12-23T06:06:18.0166401Z   duration_ms: 942.976695
2026-12-23T06:06:18.0166735Z   type: 'test'
2026-12-23T06:06:18.0167033Z   ...
2026-12-23T06:06:18.0167796Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T06:06:18.0168625Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T06:06:18.0169165Z   ---
2026-12-23T06:06:18.0169452Z   duration_ms: 766.219607
2026-12-23T06:06:18.0169791Z   type: 'test'
2026-12-23T06:06:18.0170078Z   ...
2026-12-23T06:06:18.0170539Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T06:06:18.0171272Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T06:06:18.0171696Z   ---
2026-12-23T06:06:18.0171926Z   duration_ms: 776.750443
2026-12-23T06:06:18.0172231Z   type: 'test'
2026-12-23T06:06:18.0172470Z   ...
2026-12-23T06:06:20.0552837Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T06:06:20.0557515Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T06:06:20.0557840Z   ---
2026-12-23T06:06:20.0558053Z   duration_ms: 2043.692542
2026-12-23T06:06:20.0558261Z   type: 'test'
2026-12-23T06:06:20.0558438Z   ...
2026-12-23T06:06:22.1326184Z # Subtest: live reserved Chromium accessibility runner reaches private PDF
2026-12-23T06:06:22.1327280Z ok 12 - live reserved Chromium accessibility runner reaches private PDF
2026-12-23T06:06:22.1328236Z   ---
2026-12-23T06:06:22.1328754Z   duration_ms: 2078.858928
2026-12-23T06:06:22.1329003Z   type: 'test'
2026-12-23T06:06:22.1329190Z   ...
2026-12-23T06:06:27.7049872Z # (node:2908) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:06:27.7050757Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:06:27.7062924Z # Subtest: live guarded Chromium performance runner to client PDF
2026-12-23T06:06:27.7063404Z ok 13 - live guarded Chromium performance runner to client PDF
2026-12-23T06:06:27.7063693Z   ---
2026-12-23T06:06:27.7063883Z   duration_ms: 5573.267719
2026-12-23T06:06:27.7064102Z   type: 'test'
2026-12-23T06:06:27.7064276Z   ...
2026-12-23T06:06:32.7268838Z # Subtest: live reserved desktop/mobile visual discrepancies to client PDF
2026-12-23T06:06:32.7269664Z ok 14 - live reserved desktop/mobile visual discrepancies to client PDF
2026-12-23T06:06:32.7270064Z   ---
2026-12-23T06:06:32.7270398Z   duration_ms: 5056.666419
2026-12-23T06:06:32.7270755Z   type: 'test'
2026-12-23T06:06:32.7271051Z   ...
2026-12-23T06:06:32.7420737Z 1..14
2026-12-23T06:06:32.7421011Z # tests 14
2026-12-23T06:06:32.7421229Z # suites 0
2026-12-23T06:06:32.7424679Z # pass 14
2026-12-23T06:06:32.7424872Z # fail 0
2026-12-23T06:06:32.7425052Z # cancelled 0
2026-12-23T06:06:32.7425233Z # skipped 0
2026-12-23T06:06:32.7425409Z # todo 0
2026-12-23T06:06:32.7425610Z # duration_ms 22342.723765
2026-12-23T06:06:32.7541195Z ##[group]Run actions/upload-artifact@v4
2026-12-23T06:06:32.7541572Z with:
2026-12-23T06:06:32.7541866Z   name: synthetic-financial-visual-proof
2026-12-23T06:06:32.7542503Z   path: /tmp/competitive-financial*
2026-12-23T06:06:32.7542848Z   retention-days: 1
2026-12-23T06:06:32.7543127Z   if-no-files-found: error
2026-12-23T06:06:32.7543433Z   compression-level: 6
2026-12-23T06:06:32.7543715Z   overwrite: false
2026-12-23T06:06:32.7543981Z   include-hidden-files: false
2026-12-23T06:06:32.7544279Z ##[endgroup]
2026-12-23T06:06:32.8881010Z (node:4914) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:06:32.8881725Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:06:32.8933408Z With the provided path, there will be 5 files uploaded
2026-12-23T06:06:32.8936882Z Artifact name is valid!
2026-12-23T06:06:32.8937711Z Root directory input is valid!
2026-12-23T06:06:33.2726258Z Beginning upload of artifact content to blob storage
2026-12-23T06:06:33.3027738Z (node:4914) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T06:06:33.8750348Z Uploaded bytes 413582
2026-12-23T06:06:33.9549383Z Finished uploading artifact content to blob storage!
2026-12-23T06:06:33.9550298Z SHA256 digest of uploaded artifact zip is 23b3b97fd60f684d7e9e7bcb40d39acf2b9e105a1617503b4c43d8353a52bfbd
2026-12-23T06:06:33.9551304Z Finalizing artifact upload
2026-12-23T06:06:34.3300228Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17631944350
2026-12-23T06:06:34.3300993Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 413582 bytes. Artifact ID is 17631944350
2026-12-23T06:06:34.3305694Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51262308475/artifacts/17631944350
2026-12-23T06:06:34.3437564Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T06:06:34.3438040Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T06:06:34.3471316Z shell: /usr/bin/bash -e {0}
2026-12-23T06:06:34.3471535Z ##[endgroup]
2026-12-23T06:06:34.3857605Z TAP version 13
2026-12-23T06:06:34.7186138Z # (node:4933) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:06:34.7187173Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:06:36.6037136Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T06:06:36.6044765Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T06:06:36.6045266Z   ---
2026-12-23T06:06:36.6047478Z   duration_ms: 1883.12014
2026-12-23T06:06:36.6047798Z   type: 'test'
2026-12-23T06:06:36.6047979Z   ...
2026-12-23T06:06:38.5140329Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T06:06:38.5141083Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T06:06:38.5142073Z   ---
2026-12-23T06:06:38.5142395Z   duration_ms: 1907.781253
2026-12-23T06:06:38.5142742Z   type: 'test'
2026-12-23T06:06:38.5143059Z   ...
2026-12-23T06:06:38.6431045Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T06:06:38.6431803Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T06:06:38.6432227Z   ---
2026-12-23T06:06:38.6432550Z   duration_ms: 134.623662
2026-12-23T06:06:38.6432915Z   type: 'test'
2026-12-23T06:06:38.6433221Z   ...
2026-12-23T06:06:38.7598777Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T06:06:38.7599467Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T06:06:38.7618007Z   ---
2026-12-23T06:06:38.7618272Z   duration_ms: 116.176109
2026-12-23T06:06:38.7618561Z   type: 'test'
2026-12-23T06:06:38.7618873Z   ...
2026-12-23T06:06:38.9639170Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T06:06:38.9640126Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T06:06:38.9640505Z   ---
2026-12-23T06:06:38.9640781Z   duration_ms: 204.897926
2026-12-23T06:06:38.9641392Z   type: 'test'
2026-12-23T06:06:38.9641650Z   ...
2026-12-23T06:06:39.0763901Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T06:06:39.0766986Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T06:06:39.0767837Z   ---
2026-12-23T06:06:39.0768623Z   duration_ms: 112.331551
2026-12-23T06:06:39.0768855Z   type: 'test'
2026-12-23T06:06:39.0769042Z   ...
2026-12-23T06:06:39.1896318Z # Subtest: Chromium adapter generic unknown
2026-12-23T06:06:39.1896695Z ok 7 - Chromium adapter generic unknown
2026-12-23T06:06:39.1896953Z   ---
2026-12-23T06:06:39.1897155Z   duration_ms: 113.047869
2026-12-23T06:06:39.1898239Z   type: 'test'
2026-12-23T06:06:39.1898512Z   ...
2026-12-23T06:06:39.3042049Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T06:06:39.3043229Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T06:06:39.3043904Z   ---
2026-12-23T06:06:39.3044388Z   duration_ms: 113.815726
2026-12-23T06:06:39.3044952Z   type: 'test'
2026-12-23T06:06:39.3045437Z   ...
2026-12-23T06:06:39.4534208Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T06:06:39.4535242Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T06:06:39.4535798Z   ---
2026-12-23T06:06:39.4536108Z   duration_ms: 149.661307
2026-12-23T06:06:39.4536436Z   type: 'test'
2026-12-23T06:06:39.4536687Z   ...
2026-12-23T06:06:39.5861303Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T06:06:39.5862105Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T06:06:39.5862559Z   ---
2026-12-23T06:06:39.5862814Z   duration_ms: 132.860216
2026-12-23T06:06:39.5863141Z   type: 'test'
2026-12-23T06:06:39.5863407Z   ...
2026-12-23T06:06:39.7768716Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T06:06:39.7769474Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T06:06:39.7769781Z   ---
2026-12-23T06:06:39.7769984Z   duration_ms: 190.726851
2026-12-23T06:06:39.7770202Z   type: 'test'
2026-12-23T06:06:39.7770378Z   ...
2026-12-23T06:06:39.9173625Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T06:06:39.9174171Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T06:06:39.9174607Z   ---
2026-12-23T06:06:39.9174812Z   duration_ms: 140.46856
2026-12-23T06:06:39.9175096Z   type: 'test'
2026-12-23T06:06:39.9175284Z   ...
2026-12-23T06:06:40.0716396Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T06:06:40.0722453Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T06:06:40.0722947Z   ---
2026-12-23T06:06:40.0723213Z   duration_ms: 148.011389
2026-12-23T06:06:40.0723521Z   type: 'test'
2026-12-23T06:06:40.0723787Z   ...
2026-12-23T06:06:40.0724332Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T06:06:40.0725051Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T06:06:40.0725569Z   ---
2026-12-23T06:06:40.0725828Z   duration_ms: 0.609628
2026-12-23T06:06:40.0726113Z   type: 'test'
2026-12-23T06:06:40.0726374Z   ...
2026-12-23T06:06:40.0726822Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T06:06:40.0727589Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T06:06:40.0727999Z   ---
2026-12-23T06:06:40.0728245Z   duration_ms: 0.137036
2026-12-23T06:06:40.0728535Z   type: 'test'
2026-12-23T06:06:40.0728775Z   ...
2026-12-23T06:06:40.0729184Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T06:06:40.0729728Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T06:06:40.0730121Z   ---
2026-12-23T06:06:40.0730371Z   duration_ms: 0.133041
2026-12-23T06:06:40.0730646Z   type: 'test'
2026-12-23T06:06:40.0730892Z   ...
2026-12-23T06:06:40.0731400Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T06:06:40.0732141Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T06:06:40.0732882Z   ---
2026-12-23T06:06:40.0733122Z   duration_ms: 0.450629
2026-12-23T06:06:40.0733402Z   type: 'test'
2026-12-23T06:06:40.0733638Z   ...
2026-12-23T06:06:40.0734087Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T06:06:40.0734734Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T06:06:40.0735163Z   ---
2026-12-23T06:06:40.0735410Z   duration_ms: 0.096154
2026-12-23T06:06:40.0735637Z   type: 'test'
2026-12-23T06:06:40.0735805Z   ...
2026-12-23T06:06:40.0736079Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T06:06:40.0736611Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T06:06:40.0737047Z   ---
2026-12-23T06:06:40.0737308Z   duration_ms: 0.114792
2026-12-23T06:06:40.0737764Z   type: 'test'
2026-12-23T06:06:40.0738035Z   ...
2026-12-23T06:06:43.9699277Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T06:06:43.9700694Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T06:06:43.9701332Z   ---
2026-12-23T06:06:43.9701743Z   duration_ms: 3899.6738
2026-12-23T06:06:43.9702105Z   type: 'test'
2026-12-23T06:06:43.9702348Z   ...
2026-12-23T06:06:47.2916673Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T06:06:47.2918105Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T06:06:47.2918906Z   ---
2026-12-23T06:06:47.2919181Z   duration_ms: 3321.578008
2026-12-23T06:06:47.2919483Z   type: 'test'
2026-12-23T06:06:47.2919736Z   ...
2026-12-23T06:06:47.2920591Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T06:06:47.2921757Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T06:06:47.2922177Z   ---
2026-12-23T06:06:47.2922431Z   duration_ms: 0.563138
2026-12-23T06:06:47.2922730Z   type: 'test'
2026-12-23T06:06:47.2922969Z   ...
2026-12-23T06:06:49.9482074Z # Subtest: functional guarded platform fixture generic
2026-12-23T06:06:49.9482760Z ok 23 - functional guarded platform fixture generic
2026-12-23T06:06:49.9483962Z   ---
2026-12-23T06:06:49.9484241Z   duration_ms: 2656.302398
2026-12-23T06:06:49.9484463Z   type: 'test'
2026-12-23T06:06:49.9484646Z   ...
2026-12-23T06:06:52.3245681Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T06:06:52.3246941Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T06:06:52.3247464Z   ---
2026-12-23T06:06:52.3247744Z   duration_ms: 2375.894278
2026-12-23T06:06:52.3248040Z   type: 'test'
2026-12-23T06:06:52.3248216Z   ...
2026-12-23T06:06:54.8104692Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T06:06:54.8106734Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T06:06:54.8107159Z   ---
2026-12-23T06:06:54.8107647Z   duration_ms: 2486.338507
2026-12-23T06:06:54.8107944Z   type: 'test'
2026-12-23T06:06:54.8108163Z   ...
2026-12-23T06:06:57.4914052Z # Subtest: functional guarded platform fixture Magento
2026-12-23T06:06:57.4915058Z ok 26 - functional guarded platform fixture Magento
2026-12-23T06:06:57.4915686Z   ---
2026-12-23T06:06:57.4916097Z   duration_ms: 2680.481053
2026-12-23T06:06:57.4916561Z   type: 'test'
2026-12-23T06:06:57.4916988Z   ...
2026-12-23T06:07:00.2795207Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T06:07:00.2810833Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T06:07:00.2811174Z   ---
2026-12-23T06:07:00.2811373Z   duration_ms: 2783.893996
2026-12-23T06:07:00.2811588Z   type: 'test'
2026-12-23T06:07:00.2811770Z   ...
2026-12-23T06:07:00.2812039Z # Subtest: financial threshold boundaries after discount
2026-12-23T06:07:00.2812429Z ok 28 - financial threshold boundaries after discount
2026-12-23T06:07:00.2812693Z   ---
2026-12-23T06:07:00.2812868Z   duration_ms: 0.564259
2026-12-23T06:07:00.2813337Z   type: 'test'
2026-12-23T06:07:00.2813507Z   ...
2026-12-23T06:07:00.2813822Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T06:07:00.2814255Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T06:07:00.2814546Z   ---
2026-12-23T06:07:00.2814720Z   duration_ms: 0.238188
2026-12-23T06:07:00.2814911Z   type: 'test'
2026-12-23T06:07:00.2815082Z   ...
2026-12-23T06:07:00.2815400Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T06:07:00.2815832Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T06:07:00.2816112Z   ---
2026-12-23T06:07:00.2816293Z   duration_ms: 0.202505
2026-12-23T06:07:00.2816488Z   type: 'test'
2026-12-23T06:07:00.2816839Z   ...
2026-12-23T06:07:00.2817290Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T06:07:00.2818130Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T06:07:00.2818543Z   ---
2026-12-23T06:07:00.2830796Z   duration_ms: 0.124958
2026-12-23T06:07:00.2831053Z   type: 'test'
2026-12-23T06:07:00.2831239Z   ...
2026-12-23T06:07:00.4722269Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T06:07:00.4723691Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T06:07:00.4724029Z   ---
2026-12-23T06:07:00.4724219Z   duration_ms: 195.766778
2026-12-23T06:07:00.4724425Z   type: 'test'
2026-12-23T06:07:00.4724608Z   ...
2026-12-23T06:07:01.6496674Z # Subtest: guarded selector recovery approved
2026-12-23T06:07:01.6498642Z ok 33 - guarded selector recovery approved
2026-12-23T06:07:01.6499543Z   ---
2026-12-23T06:07:01.6499816Z   duration_ms: 1177.443335
2026-12-23T06:07:01.6500121Z   type: 'test'
2026-12-23T06:07:01.6500368Z   ...
2026-12-23T06:07:02.7973639Z # Subtest: guarded selector recovery missing
2026-12-23T06:07:02.7974368Z ok 34 - guarded selector recovery missing
2026-12-23T06:07:02.7974749Z   ---
2026-12-23T06:07:02.7974966Z   duration_ms: 1147.64706
2026-12-23T06:07:02.7975187Z   type: 'test'
2026-12-23T06:07:02.7975367Z   ...
2026-12-23T06:07:03.9391205Z # Subtest: guarded selector recovery wrong-path
2026-12-23T06:07:03.9395498Z ok 35 - guarded selector recovery wrong-path
2026-12-23T06:07:03.9396173Z   ---
2026-12-23T06:07:03.9396630Z   duration_ms: 1141.775927
2026-12-23T06:07:03.9397066Z   type: 'test'
2026-12-23T06:07:03.9397652Z   ...
2026-12-23T06:07:05.2799050Z # Subtest: guarded selector recovery ambiguous
2026-12-23T06:07:05.2799850Z ok 36 - guarded selector recovery ambiguous
2026-12-23T06:07:05.2800202Z   ---
2026-12-23T06:07:05.2800468Z   duration_ms: 1340.883867
2026-12-23T06:07:05.2800681Z   type: 'test'
2026-12-23T06:07:05.2800985Z   ...
2026-12-23T06:07:06.6575545Z # Subtest: guarded selector recovery wrong-target
2026-12-23T06:07:06.6576483Z ok 37 - guarded selector recovery wrong-target
2026-12-23T06:07:06.6577182Z   ---
2026-12-23T06:07:06.6577635Z   duration_ms: 1376.857133
2026-12-23T06:07:06.6577954Z   type: 'test'
2026-12-23T06:07:06.6578196Z   ...
2026-12-23T06:07:08.3726291Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T06:07:08.3727090Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T06:07:08.3727700Z   ---
2026-12-23T06:07:08.3727978Z   duration_ms: 1533.085428
2026-12-23T06:07:08.3728350Z   type: 'test'
2026-12-23T06:07:08.3728641Z   ...
2026-12-23T06:07:08.9420864Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T06:07:08.9425377Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T06:07:08.9425876Z   ---
2026-12-23T06:07:08.9426143Z   duration_ms: 754.64194
2026-12-23T06:07:08.9426440Z   type: 'test'
2026-12-23T06:07:08.9426690Z   ...
2026-12-23T06:07:08.9610770Z 1..39
2026-12-23T06:07:08.9611042Z # tests 39
2026-12-23T06:07:08.9618174Z # suites 0
2026-12-23T06:07:08.9627989Z # pass 39
2026-12-23T06:07:08.9628275Z # fail 0
2026-12-23T06:07:08.9628552Z # cancelled 0
2026-12-23T06:07:08.9629365Z # skipped 0
2026-12-23T06:07:08.9629655Z # todo 0
2026-12-23T06:07:08.9629951Z # duration_ms 34583.937074
2026-12-23T06:07:08.9688457Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T06:07:08.9688842Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T06:07:08.9721855Z shell: /usr/bin/bash -e {0}
2026-12-23T06:07:08.9722136Z ##[endgroup]
2026-12-23T06:07:09.0085575Z TAP version 13
2026-12-23T06:07:09.8146650Z # (node:7630) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:07:09.8147780Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:07:09.8255187Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T06:07:09.8259766Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T06:07:09.8260308Z   ---
2026-12-23T06:07:09.8260593Z   duration_ms: 401.947183
2026-12-23T06:07:09.8260911Z   type: 'test'
2026-12-23T06:07:09.8261235Z   ...
2026-12-23T06:07:09.8263355Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T06:07:09.8282073Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T06:07:09.8282574Z   ---
2026-12-23T06:07:09.8282829Z   duration_ms: 1.045954
2026-12-23T06:07:09.8283108Z   type: 'test'
2026-12-23T06:07:09.8283358Z   ...
2026-12-23T06:07:09.8283742Z # Subtest: timeout before commit permits safe retry
2026-12-23T06:07:09.8284239Z ok 3 - timeout before commit permits safe retry
2026-12-23T06:07:09.8284623Z   ---
2026-12-23T06:07:09.8284891Z   duration_ms: 0.185699
2026-12-23T06:07:09.8285187Z   type: 'test'
2026-12-23T06:07:09.8285435Z   ...
2026-12-23T06:07:09.8285894Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T06:07:09.8286496Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T06:07:09.8286917Z   ---
2026-12-23T06:07:09.8287169Z   duration_ms: 0.133961
2026-12-23T06:07:09.8287658Z   type: 'test'
2026-12-23T06:07:09.8287911Z   ...
2026-12-23T06:07:09.8288309Z # Subtest: decline and cancellation never create orders
2026-12-23T06:07:09.8288837Z ok 5 - decline and cancellation never create orders
2026-12-23T06:07:09.8289222Z   ---
2026-12-23T06:07:09.8289473Z   duration_ms: 0.194323
2026-12-23T06:07:09.8289767Z   type: 'test'
2026-12-23T06:07:09.8290025Z   ...
2026-12-23T06:07:09.8290518Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T06:07:09.8291246Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T06:07:09.8291700Z   ---
2026-12-23T06:07:09.8291958Z   duration_ms: 48.93923
2026-12-23T06:07:09.8292247Z   type: 'test'
2026-12-23T06:07:09.8292521Z   ...
2026-12-23T06:07:10.3902774Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T06:07:10.3903658Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T06:07:10.3904185Z   ---
2026-12-23T06:07:10.3904531Z   duration_ms: 894.625932
2026-12-23T06:07:10.3904879Z   type: 'test'
2026-12-23T06:07:10.3905164Z   ...
2026-12-23T06:07:10.4090855Z 1..7
2026-12-23T06:07:10.4091146Z # tests 7
2026-12-23T06:07:10.4091412Z # suites 0
2026-12-23T06:07:10.4091648Z # pass 7
2026-12-23T06:07:10.4091875Z # fail 0
2026-12-23T06:07:10.4092126Z # cancelled 0
2026-12-23T06:07:10.4092388Z # skipped 0
2026-12-23T06:07:10.4092628Z # todo 0
2026-12-23T06:07:10.4092917Z # duration_ms 1409.410728
2026-12-23T06:07:10.4173665Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T06:07:10.4174154Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T06:07:10.4220142Z shell: /usr/bin/bash -e {0}
2026-12-23T06:07:10.4220483Z ##[endgroup]
2026-12-23T06:07:10.5213555Z (node:7710) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:07:10.5214452Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:07:11.1653851Z 
2026-12-23T06:07:11.1654490Z Running 16 tests using 2 workers
2026-12-23T06:07:11.1655183Z 
2026-12-23T06:07:11.5729827Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (40ms)
2026-12-23T06:07:11.5993059Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (44ms)
2026-12-23T06:07:11.5998709Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (20ms)
2026-12-23T06:07:11.6235695Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (20ms)
2026-12-23T06:07:11.6290732Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (19ms)
2026-12-23T06:07:11.6452353Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (12ms)
2026-12-23T06:07:11.6471839Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (9ms)
2026-12-23T06:07:11.6660791Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (15ms)
2026-12-23T06:07:11.6715438Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (20ms)
2026-12-23T06:07:12.3801240Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (635ms)
2026-12-23T06:07:12.4097281Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (663ms)
2026-12-23T06:07:12.6640462Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (279ms)
2026-12-23T06:07:12.8119403Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (396ms)
2026-12-23T06:07:13.1964798Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (528ms)
2026-12-23T06:07:13.3285427Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (510ms)
2026-12-23T06:07:13.4864472Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (286ms)
2026-12-23T06:07:13.6140885Z 
2026-12-23T06:07:13.6145198Z   16 passed (2.6s)
2026-12-23T06:07:14.0735533Z 
2026-12-23T06:07:14.0736443Z Running 16 tests using 2 workers
2026-12-23T06:07:14.0736950Z 
2026-12-23T06:07:14.5268177Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (42ms)
2026-12-23T06:07:14.5330580Z   ✘   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (50ms)
2026-12-23T06:07:14.5539445Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (19ms)
2026-12-23T06:07:14.6180845Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (32ms)
2026-12-23T06:07:14.9841462Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (44ms)
2026-12-23T06:07:15.1384051Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (53ms)
2026-12-23T06:07:15.4491785Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (43ms)
2026-12-23T06:07:15.5014090Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (24ms)
2026-12-23T06:07:15.6350901Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (55ms)
2026-12-23T06:07:16.4466577Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (457ms)
2026-12-23T06:07:16.5012756Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (357ms)
2026-12-23T06:07:16.7902876Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (335ms)
2026-12-23T06:07:17.0577192Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (514ms)
2026-12-23T06:07:17.3368737Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (540ms)
2026-12-23T06:07:17.8139886Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (395ms)
2026-12-23T06:07:17.9625508Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (433ms)
2026-12-23T06:07:18.0166780Z 
2026-12-23T06:07:18.0171135Z 
2026-12-23T06:07:18.0178367Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T06:07:18.0178928Z 
2026-12-23T06:07:18.0179112Z     Error: API-TYPE price
2026-12-23T06:07:18.0179314Z 
2026-12-23T06:07:18.0179598Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T06:07:18.0179896Z 
2026-12-23T06:07:18.0180020Z     Expected: "number"
2026-12-23T06:07:18.0180309Z     Received: "string"
2026-12-23T06:07:18.0180474Z 
2026-12-23T06:07:18.0180675Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T06:07:18.0181182Z       38 |             const value=field(body,check.path);
2026-12-23T06:07:18.0182135Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T06:07:18.0183210Z          |                                                                                                                                            ^
2026-12-23T06:07:18.0184118Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T06:07:18.0184741Z       41 |           }
2026-12-23T06:07:18.0185037Z       42 |         }
2026-12-23T06:07:18.0185682Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-lGIAZ9/tests/api.spec.ts:39:140
2026-12-23T06:07:18.0186191Z 
2026-12-23T06:07:18.0186328Z     Error: API-VALUE price
2026-12-23T06:07:18.0186539Z 
2026-12-23T06:07:18.0186771Z     expect(received).toEqual(expected) // deep equality
2026-12-23T06:07:18.0187065Z 
2026-12-23T06:07:18.0187187Z     Expected: 1200
2026-12-23T06:07:18.0187676Z     Received: "1200"
2026-12-23T06:07:18.0187858Z 
2026-12-23T06:07:18.0188077Z       38 |             const value=field(body,check.path);
2026-12-23T06:07:18.0189003Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T06:07:18.0190134Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T06:07:18.0190776Z          |                                                                                             ^
2026-12-23T06:07:18.0191077Z       41 |           }
2026-12-23T06:07:18.0191281Z       42 |         }
2026-12-23T06:07:18.0191922Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T06:07:18.0192720Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-lGIAZ9/tests/api.spec.ts:40:93
2026-12-23T06:07:18.0193032Z 
2026-12-23T06:07:18.0193895Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T06:07:18.0194224Z 
2026-12-23T06:07:18.0194554Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:07:18.0195094Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T06:07:18.0195416Z     Usage:
2026-12-23T06:07:18.0195518Z 
2026-12-23T06:07:18.0196134Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T06:07:18.0196450Z 
2026-12-23T06:07:18.0196726Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:07:18.0196952Z 
2026-12-23T06:07:18.0197258Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T06:07:18.0197796Z 
2026-12-23T06:07:18.0197935Z     Error: API-CONTENT-TYPE
2026-12-23T06:07:18.0198114Z 
2026-12-23T06:07:18.0198422Z     expect(received).toMatch(expected)
2026-12-23T06:07:18.0198588Z 
2026-12-23T06:07:18.0198747Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T06:07:18.0199069Z     Received string:  "application/json-seq"
2026-12-23T06:07:18.0199263Z 
2026-12-23T06:07:18.0199398Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T06:07:18.0199781Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T06:07:18.0200291Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T06:07:18.0200687Z          |                                                 ^
2026-12-23T06:07:18.0201054Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T06:07:18.0201541Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T06:07:18.0201937Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T06:07:18.0202381Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-lGIAZ9/tests/api.spec.ts:34:49
2026-12-23T06:07:18.0202676Z 
2026-12-23T06:07:18.0203040Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T06:07:18.0203485Z 
2026-12-23T06:07:18.0205308Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:07:18.0206206Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:07:18.0216870Z     Usage:
2026-12-23T06:07:18.0217026Z 
2026-12-23T06:07:18.0217803Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:07:18.0218200Z 
2026-12-23T06:07:18.0218505Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:07:18.0218748Z 
2026-12-23T06:07:18.0219135Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T06:07:18.0219424Z 
2026-12-23T06:07:18.0219544Z     Error: API-HEADER X-Stock-Version
2026-12-23T06:07:18.0219706Z 
2026-12-23T06:07:18.0219850Z     expect(received).toContain(expected) // indexOf
2026-12-23T06:07:18.0220026Z 
2026-12-23T06:07:18.0220116Z     Expected substring: "v2"
2026-12-23T06:07:18.0220334Z     Received string:    "v1"
2026-12-23T06:07:18.0220460Z 
2026-12-23T06:07:18.0220786Z       27 |         const headers = r.headers();
2026-12-23T06:07:18.0221123Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T06:07:18.0221537Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T06:07:18.0221928Z          |                                                                    ^
2026-12-23T06:07:18.0222184Z       30 |         }
2026-12-23T06:07:18.0222596Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T06:07:18.0223295Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T06:07:18.0223979Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-lGIAZ9/tests/api.spec.ts:29:68
2026-12-23T06:07:18.0224529Z 
2026-12-23T06:07:18.0225047Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T06:07:18.0225515Z 
2026-12-23T06:07:18.0226006Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:07:18.0226804Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T06:07:18.0227276Z     Usage:
2026-12-23T06:07:18.0227567Z 
2026-12-23T06:07:18.0228101Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T06:07:18.0228596Z 
2026-12-23T06:07:18.0229027Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:07:18.0229370Z 
2026-12-23T06:07:18.0229838Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T06:07:18.0230235Z 
2026-12-23T06:07:18.0230351Z     Error: API-STATUS
2026-12-23T06:07:18.0230510Z 
2026-12-23T06:07:18.0230735Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T06:07:18.0231019Z 
2026-12-23T06:07:18.0231128Z     Expected: 204
2026-12-23T06:07:18.0231409Z     Received: 200
2026-12-23T06:07:18.0231547Z 
2026-12-23T06:07:18.0231794Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T06:07:18.0232142Z       24 |         }
2026-12-23T06:07:18.0232546Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T06:07:18.0233019Z          |                                          ^
2026-12-23T06:07:18.0233738Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T06:07:18.0234388Z       27 |         const headers = r.headers();
2026-12-23T06:07:18.0234903Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T06:07:18.0235663Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-lGIAZ9/tests/api.spec.ts:25:42
2026-12-23T06:07:18.0236139Z 
2026-12-23T06:07:18.0236675Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T06:07:18.0237125Z 
2026-12-23T06:07:18.0237749Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:07:18.0238536Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T06:07:18.0238985Z     Usage:
2026-12-23T06:07:18.0239128Z 
2026-12-23T06:07:18.0239628Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T06:07:18.0240097Z 
2026-12-23T06:07:18.0240509Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:07:18.0241025Z 
2026-12-23T06:07:18.0241500Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T06:07:18.0241930Z 
2026-12-23T06:07:18.0242064Z     Error: API-JSON-PARSE
2026-12-23T06:07:18.0242247Z 
2026-12-23T06:07:18.0242584Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T06:07:18.0243496Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T06:07:18.0244273Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T06:07:18.0244852Z          |                                                           ^
2026-12-23T06:07:18.0245474Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T06:07:18.0246077Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T06:07:18.0246541Z       38 |             const value=field(body,check.path);
2026-12-23T06:07:18.0247227Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-lGIAZ9/tests/api.spec.ts:35:59
2026-12-23T06:07:18.0248423Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-lGIAZ9/tests/api.spec.ts:35:24
2026-12-23T06:07:18.0248898Z 
2026-12-23T06:07:18.0249446Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T06:07:18.0249923Z 
2026-12-23T06:07:18.0250403Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:07:18.0251207Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T06:07:18.0251687Z     Usage:
2026-12-23T06:07:18.0251821Z 
2026-12-23T06:07:18.0252351Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T06:07:18.0252883Z 
2026-12-23T06:07:18.0253360Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:07:18.0253706Z 
2026-12-23T06:07:18.0254209Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T06:07:18.0254655Z 
2026-12-23T06:07:18.0254781Z     Error: API-STATUS
2026-12-23T06:07:18.0254948Z 
2026-12-23T06:07:18.0255180Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T06:07:18.0255495Z 
2026-12-23T06:07:18.0255606Z     Expected: 404
2026-12-23T06:07:18.0255883Z     Received: 403
2026-12-23T06:07:18.0256025Z 
2026-12-23T06:07:18.0256271Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T06:07:18.0256634Z       24 |         }
2026-12-23T06:07:18.0257055Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T06:07:18.0257821Z          |                                          ^
2026-12-23T06:07:18.0258587Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T06:07:18.0259226Z       27 |         const headers = r.headers();
2026-12-23T06:07:18.0259721Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T06:07:18.0260472Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-lGIAZ9/tests/api.spec.ts:25:42
2026-12-23T06:07:18.0260965Z 
2026-12-23T06:07:18.0261781Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T06:07:18.0262300Z 
2026-12-23T06:07:18.0262813Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:07:18.0263684Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T06:07:18.0264198Z     Usage:
2026-12-23T06:07:18.0264347Z 
2026-12-23T06:07:18.0264939Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T06:07:18.0265621Z 
2026-12-23T06:07:18.0266063Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:07:18.0266420Z 
2026-12-23T06:07:18.0266917Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T06:07:18.0267485Z 
2026-12-23T06:07:18.0267648Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T06:07:18.0267855Z 
2026-12-23T06:07:18.0268054Z     expect(received).toHaveLength(expected)
2026-12-23T06:07:18.0268308Z 
2026-12-23T06:07:18.0268421Z     Expected length: 1
2026-12-23T06:07:18.0268704Z     Received length: 2
2026-12-23T06:07:18.0269219Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T06:07:18.0269627Z 
2026-12-23T06:07:18.0269793Z       40 |         const body=await r.json();
2026-12-23T06:07:18.0270284Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T06:07:18.0270920Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T06:07:18.0271486Z          |                                                   ^
2026-12-23T06:07:18.0272331Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T06:07:18.0273044Z       44 |       });
2026-12-23T06:07:18.0273310Z       45 |     }
2026-12-23T06:07:18.0273924Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-lGIAZ9/tests/sandbox.spec.ts:42:51
2026-12-23T06:07:18.0274416Z 
2026-12-23T06:07:18.0274923Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T06:07:18.0275866Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T06:07:18.0276756Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:07:18.0277111Z 
2026-12-23T06:07:18.0277732Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T06:07:18.0278589Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T06:07:18.0279439Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:07:18.0279795Z 
2026-12-23T06:07:18.0280527Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T06:07:18.0281051Z 
2026-12-23T06:07:18.0281547Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:07:18.0282488Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T06:07:18.0283051Z     Usage:
2026-12-23T06:07:18.0283191Z 
2026-12-23T06:07:18.0283835Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T06:07:18.0284566Z 
2026-12-23T06:07:18.0285041Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:07:18.0285404Z 
2026-12-23T06:07:18.0285925Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T06:07:18.0286380Z 
2026-12-23T06:07:18.0286535Z     Error: CRM-RECEIPT-MISSING
2026-12-23T06:07:18.0286752Z 
2026-12-23T06:07:18.0286997Z     expect(received).toEqual(expected) // deep equality
2026-12-23T06:07:18.0287284Z 
2026-12-23T06:07:18.0287541Z     - Expected  - 6
2026-12-23T06:07:18.0287820Z     + Received  + 1
2026-12-23T06:07:18.0287986Z 
2026-12-23T06:07:18.0288102Z     - Array [
2026-12-23T06:07:18.0288359Z     -   Object {
2026-12-23T06:07:18.0288681Z     -     "email": "qa@example.invalid",
2026-12-23T06:07:18.0289111Z     -     "message": "Synthetic QA fixture message",
2026-12-23T06:07:18.0289484Z     -   },
2026-12-23T06:07:18.0289723Z     - ]
2026-12-23T06:07:18.0289978Z     + Array []
2026-12-23T06:07:18.0290140Z 
2026-12-23T06:07:18.0290392Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T06:07:18.0290863Z       72 |       const body=await r.json();
2026-12-23T06:07:18.0291608Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T06:07:18.0292260Z          |                                                   ^
2026-12-23T06:07:18.0292569Z       74 |     });
2026-12-23T06:07:18.0292800Z       75 |   });
2026-12-23T06:07:18.0293011Z       76 | }
2026-12-23T06:07:18.0293567Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-lGIAZ9/tests/sandbox.spec.ts:73:51
2026-12-23T06:07:18.0294081Z 
2026-12-23T06:07:18.0294617Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T06:07:18.0295523Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T06:07:18.0296438Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:07:18.0296794Z 
2026-12-23T06:07:18.0297213Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T06:07:18.0298041Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T06:07:18.0298787Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:07:18.0299091Z 
2026-12-23T06:07:18.0299595Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T06:07:18.0300112Z 
2026-12-23T06:07:18.0300619Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:07:18.0301493Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T06:07:18.0302010Z     Usage:
2026-12-23T06:07:18.0302158Z 
2026-12-23T06:07:18.0302880Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T06:07:18.0303333Z 
2026-12-23T06:07:18.0303716Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:07:18.0304041Z 
2026-12-23T06:07:18.0304133Z   8 failed
2026-12-23T06:07:18.0304710Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T06:07:18.0305737Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T06:07:18.0306601Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T06:07:18.0307591Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T06:07:18.0308477Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T06:07:18.0309383Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T06:07:18.0310278Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T06:07:18.0311174Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T06:07:18.0311728Z   8 passed (4.0s)
2026-12-23T06:07:18.4853443Z 
2026-12-23T06:07:18.4854294Z Running 16 tests using 2 workers
2026-12-23T06:07:18.4854972Z 
2026-12-23T06:07:18.9072840Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (52ms)
2026-12-23T06:07:18.9208295Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (44ms)
2026-12-23T06:07:18.9299566Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (17ms)
2026-12-23T06:07:18.9601973Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (24ms)
2026-12-23T06:07:18.9784542Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (14ms)
2026-12-23T06:07:18.9948990Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (12ms)
2026-12-23T06:07:19.0017628Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (53ms)
2026-12-23T06:07:19.0153097Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (15ms)
2026-12-23T06:07:19.4383972Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (353ms)
2026-12-23T06:07:19.5742284Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (44ms)
2026-12-23T06:07:19.8210453Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (369ms)
2026-12-23T06:07:20.0440046Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (390ms)
2026-12-23T06:07:20.6580088Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (611ms)
2026-12-23T06:07:20.9673132Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (305ms)
2026-12-23T06:07:20.9749034Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (1.2s)
2026-12-23T06:07:21.1786409Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (206ms)
2026-12-23T06:07:21.2521000Z 
2026-12-23T06:07:21.2525131Z 
2026-12-23T06:07:21.2532194Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T06:07:21.2532638Z 
2026-12-23T06:07:21.2532737Z     Error: API-VALUE items
2026-12-23T06:07:21.2532877Z 
2026-12-23T06:07:21.2533037Z     expect(received).toEqual(expected) // deep equality
2026-12-23T06:07:21.2533262Z 
2026-12-23T06:07:21.2533395Z     - Expected  - 1
2026-12-23T06:07:21.2533645Z     + Received  + 1
2026-12-23T06:07:21.2533785Z 
2026-12-23T06:07:21.2533873Z       Array [
2026-12-23T06:07:21.2534052Z         Object {
2026-12-23T06:07:21.2534293Z           "page": 2,
2026-12-23T06:07:21.2534557Z     -     "sku": "T44",
2026-12-23T06:07:21.2534829Z     +     "sku": "T43",
2026-12-23T06:07:21.2535047Z         },
2026-12-23T06:07:21.2535293Z       ]
2026-12-23T06:07:21.2535427Z 
2026-12-23T06:07:21.2535638Z       38 |             const value=field(body,check.path);
2026-12-23T06:07:21.2536271Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T06:07:21.2536980Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T06:07:21.2537665Z          |                                                                                             ^
2026-12-23T06:07:21.2537958Z       41 |           }
2026-12-23T06:07:21.2538146Z       42 |         }
2026-12-23T06:07:21.2538788Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T06:07:21.2539602Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-lGIAZ9/tests/api.spec.ts:40:93
2026-12-23T06:07:21.2539932Z 
2026-12-23T06:07:21.2540358Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T06:07:21.2541001Z 
2026-12-23T06:07:21.2541487Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:07:21.2542415Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:07:21.2542913Z     Usage:
2026-12-23T06:07:21.2543060Z 
2026-12-23T06:07:21.2543477Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:07:21.2543863Z 
2026-12-23T06:07:21.2544172Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:07:21.2544404Z 
2026-12-23T06:07:21.2544533Z   1 failed
2026-12-23T06:07:21.2545202Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T06:07:21.2545739Z   15 passed (2.8s)
2026-12-23T06:07:21.2676677Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T06:07:21.2835663Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T06:07:21.2836074Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T06:07:21.2869115Z shell: /usr/bin/bash -e {0}
2026-12-23T06:07:21.2869343Z ##[endgroup]
2026-12-23T06:07:21.3260430Z TAP version 13
2026-12-23T06:07:21.3584802Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T06:07:21.3587980Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T06:07:21.3588692Z   ---
2026-12-23T06:07:21.3589471Z   duration_ms: 0.809229
2026-12-23T06:07:21.3589792Z   type: 'test'
2026-12-23T06:07:21.3590060Z   ...
2026-12-23T06:07:21.3598321Z # Subtest: API-VALUE price
2026-12-23T06:07:21.3598710Z ok 2 - API-VALUE price
2026-12-23T06:07:21.3599031Z   ---
2026-12-23T06:07:21.3599314Z   duration_ms: 0.284539
2026-12-23T06:07:21.3599620Z   type: 'test'
2026-12-23T06:07:21.3599879Z   ...
2026-12-23T06:07:21.3600153Z # Subtest: ECONNREFUSED
2026-12-23T06:07:21.3600478Z ok 3 - ECONNREFUSED
2026-12-23T06:07:21.3600829Z   ---
2026-12-23T06:07:21.3601098Z   duration_ms: 0.078869
2026-12-23T06:07:21.3601406Z   type: 'test'
2026-12-23T06:07:21.3601711Z   ...
2026-12-23T06:07:21.3617851Z # Subtest: strict mode violation
2026-12-23T06:07:21.3618268Z ok 4 - strict mode violation
2026-12-23T06:07:21.3618609Z   ---
2026-12-23T06:07:21.3618888Z   duration_ms: 0.707405
2026-12-23T06:07:21.3619193Z   type: 'test'
2026-12-23T06:07:21.3619461Z   ...
2026-12-23T06:07:21.3619752Z # Subtest: arbitrary failure
2026-12-23T06:07:21.3620120Z ok 5 - arbitrary failure
2026-12-23T06:07:21.3620421Z   ---
2026-12-23T06:07:21.3620670Z   duration_ms: 0.22596
2026-12-23T06:07:21.3620936Z   type: 'test'
2026-12-23T06:07:21.3621183Z   ...
2026-12-23T06:07:21.3621555Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T06:07:21.3621989Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T06:07:21.3622326Z   ---
2026-12-23T06:07:21.3622580Z   duration_ms: 0.113401
2026-12-23T06:07:21.3622913Z   type: 'test'
2026-12-23T06:07:21.3623180Z   ...
2026-12-23T06:07:21.3623748Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T06:07:21.3624632Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T06:07:21.3625133Z   ---
2026-12-23T06:07:21.3625397Z   duration_ms: 0.781196
2026-12-23T06:07:21.3625705Z   type: 'test'
2026-12-23T06:07:21.3625956Z   ...
2026-12-23T06:07:21.3676052Z 1..7
2026-12-23T06:07:21.3676329Z # tests 7
2026-12-23T06:07:21.3676588Z # suites 0
2026-12-23T06:07:21.3676833Z # pass 7
2026-12-23T06:07:21.3677097Z # fail 0
2026-12-23T06:07:21.3677549Z # cancelled 0
2026-12-23T06:07:21.3677992Z # skipped 0
2026-12-23T06:07:21.3678253Z # todo 0
2026-12-23T06:07:21.3678670Z # duration_ms 50.629416
2026-12-23T06:07:21.3750253Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T06:07:21.3750690Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T06:07:21.3784181Z shell: /usr/bin/bash -e {0}
2026-12-23T06:07:21.3784411Z ##[endgroup]
2026-12-23T06:07:21.4167835Z TAP version 13
2026-12-23T06:07:21.8831289Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T06:07:21.8832138Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T06:07:21.8832658Z   ---
2026-12-23T06:07:21.8832932Z   duration_ms: 146.986956
2026-12-23T06:07:21.8833239Z   type: 'test'
2026-12-23T06:07:21.8833491Z   ...
2026-12-23T06:07:22.0088919Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T06:07:22.0089585Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T06:07:22.0089973Z   ---
2026-12-23T06:07:22.0090247Z   duration_ms: 127.598403
2026-12-23T06:07:22.0090561Z   type: 'test'
2026-12-23T06:07:22.0090822Z   ...
2026-12-23T06:07:22.1513913Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T06:07:22.1515088Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T06:07:22.1515915Z   ---
2026-12-23T06:07:22.1516381Z   duration_ms: 142.554173
2026-12-23T06:07:22.1517814Z   type: 'test'
2026-12-23T06:07:22.1537175Z   ...
2026-12-23T06:07:22.2674167Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T06:07:22.2674789Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T06:07:22.2675106Z   ---
2026-12-23T06:07:22.2675304Z   duration_ms: 115.912278
2026-12-23T06:07:22.2675514Z   type: 'test'
2026-12-23T06:07:22.2676007Z   ...
2026-12-23T06:07:22.3791152Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T06:07:22.3791833Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T06:07:22.3792237Z   ---
2026-12-23T06:07:22.3792560Z   duration_ms: 112.14022
2026-12-23T06:07:22.3792872Z   type: 'test'
2026-12-23T06:07:22.3793137Z   ...
2026-12-23T06:07:22.3973525Z 1..5
2026-12-23T06:07:22.3973901Z # tests 5
2026-12-23T06:07:22.3974185Z # suites 0
2026-12-23T06:07:22.3974448Z # pass 5
2026-12-23T06:07:22.3974703Z # fail 0
2026-12-23T06:07:22.3974956Z # cancelled 0
2026-12-23T06:07:22.3975244Z # skipped 0
2026-12-23T06:07:22.3975507Z # todo 0
2026-12-23T06:07:22.3975798Z # duration_ms 989.50459
2026-12-23T06:07:22.4046462Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T06:07:22.4046997Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T06:07:22.4080401Z shell: /usr/bin/bash -e {0}
2026-12-23T06:07:22.4080626Z ##[endgroup]
2026-12-23T06:07:22.4466947Z TAP version 13
2026-12-23T06:07:22.7868439Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T06:07:22.7870521Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T06:07:22.7871383Z   ---
2026-12-23T06:07:22.7871579Z   duration_ms: 1.27547
2026-12-23T06:07:22.7871796Z   type: 'test'
2026-12-23T06:07:22.7871976Z   ...
2026-12-23T06:07:22.7878322Z # Subtest: rejects foreign run and site
2026-12-23T06:07:22.7885177Z ok 2 - rejects foreign run and site
2026-12-23T06:07:22.7885832Z   ---
2026-12-23T06:07:22.7886213Z   duration_ms: 0.257558
2026-12-23T06:07:22.7886579Z   type: 'test'
2026-12-23T06:07:22.7886933Z   ...
2026-12-23T06:07:22.7887671Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T06:07:22.7888356Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T06:07:22.7888810Z   ---
2026-12-23T06:07:22.7889174Z   duration_ms: 0.187973
2026-12-23T06:07:22.7889530Z   type: 'test'
2026-12-23T06:07:22.7889867Z   ...
2026-12-23T06:07:23.0420098Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T06:07:23.0423003Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T06:07:23.0423795Z   ---
2026-12-23T06:07:23.0424333Z   duration_ms: 263.824311
2026-12-23T06:07:23.0424682Z   type: 'test'
2026-12-23T06:07:23.0424894Z   ...
2026-12-23T06:07:23.0582960Z 1..4
2026-12-23T06:07:23.0583240Z # tests 4
2026-12-23T06:07:23.0587889Z # suites 0
2026-12-23T06:07:23.0598040Z # pass 4
2026-12-23T06:07:23.0598305Z # fail 0
2026-12-23T06:07:23.0598567Z # cancelled 0
2026-12-23T06:07:23.0598854Z # skipped 0
2026-12-23T06:07:23.0599080Z # todo 0
2026-12-23T06:07:23.0599316Z # duration_ms 620.711533
2026-12-23T06:07:23.0673882Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T06:07:23.0674567Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T06:07:23.0720821Z shell: /usr/bin/bash -e {0}
2026-12-23T06:07:23.0721275Z ##[endgroup]
2026-12-23T06:07:23.1118873Z TAP version 13
2026-12-23T06:07:23.9604333Z # Subtest: Chromium axe and keyboard clean
2026-12-23T06:07:23.9608911Z ok 1 - Chromium axe and keyboard clean
2026-12-23T06:07:23.9609805Z   ---
2026-12-23T06:07:23.9610060Z   duration_ms: 445.157824
2026-12-23T06:07:23.9610333Z   type: 'test'
2026-12-23T06:07:23.9610568Z   ...
2026-12-23T06:07:24.3645551Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T06:07:24.3646963Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T06:07:24.3647920Z   ---
2026-12-23T06:07:24.3648201Z   duration_ms: 404.326978
2026-12-23T06:07:24.3648500Z   type: 'test'
2026-12-23T06:07:24.3648748Z   ...
2026-12-23T06:07:24.3854310Z 1..2
2026-12-23T06:07:24.3854921Z # tests 2
2026-12-23T06:07:24.3855355Z # suites 0
2026-12-23T06:07:24.3855896Z # pass 2
2026-12-23T06:07:24.3856244Z # fail 0
2026-12-23T06:07:24.3857254Z # cancelled 0
2026-12-23T06:07:24.3858056Z # skipped 0
2026-12-23T06:07:24.3858296Z # todo 0
2026-12-23T06:07:24.3858732Z # duration_ms 1282.819464
2026-12-23T06:07:24.3931781Z ##[group]Run node --test scripts/check-competitive-performance.test.mjs
2026-12-23T06:07:24.3932253Z [36;1mnode --test scripts/check-competitive-performance.test.mjs[0m
2026-12-23T06:07:24.3965602Z shell: /usr/bin/bash -e {0}
2026-12-23T06:07:24.3965829Z ##[endgroup]
2026-12-23T06:07:24.4345721Z TAP version 13
2026-12-23T06:07:24.7794990Z # Subtest: lab median rejects invalid samples and detects regression
2026-12-23T06:07:24.7796136Z ok 1 - lab median rejects invalid samples and detects regression
2026-12-23T06:07:24.7796769Z   ---
2026-12-23T06:07:24.7797179Z   duration_ms: 1.192245
2026-12-23T06:07:24.7797774Z   type: 'test'
2026-12-23T06:07:24.7798162Z   ...
2026-12-23T06:07:25.8677249Z # Subtest: Chromium controlled latency on loopback fixture
2026-12-23T06:07:25.8678135Z ok 2 - Chromium controlled latency on loopback fixture
2026-12-23T06:07:25.8678576Z   ---
2026-12-23T06:07:25.8678977Z   duration_ms: 1099.744471
2026-12-23T06:07:25.8679378Z   type: 'test'
2026-12-23T06:07:25.8679831Z   ...
2026-12-23T06:07:25.8878761Z 1..2
2026-12-23T06:07:25.8879082Z # tests 2
2026-12-23T06:07:25.8879535Z # suites 0
2026-12-23T06:07:25.8880024Z # pass 2
2026-12-23T06:07:25.8880384Z # fail 0
2026-12-23T06:07:25.8880817Z # cancelled 0
2026-12-23T06:07:25.8881232Z # skipped 0
2026-12-23T06:07:25.8881562Z # todo 0
2026-12-23T06:07:25.8881971Z # duration_ms 1462.489408
2026-12-23T06:07:25.8954753Z ##[group]Run node --test scripts/check-competitive-visual.test.mjs
2026-12-23T06:07:25.8955166Z [36;1mnode --test scripts/check-competitive-visual.test.mjs[0m
2026-12-23T06:07:25.8988144Z shell: /usr/bin/bash -e {0}
2026-12-23T06:07:25.8988370Z ##[endgroup]
2026-12-23T06:07:25.9357879Z TAP version 13
2026-12-23T06:07:26.7195264Z # Subtest: guarded visual desktop
2026-12-23T06:07:26.7202349Z ok 1 - guarded visual desktop
2026-12-23T06:07:26.7203404Z   ---
2026-12-23T06:07:26.7203669Z   duration_ms: 469.356857
2026-12-23T06:07:26.7203944Z   type: 'test'
2026-12-23T06:07:26.7204170Z   ...
2026-12-23T06:07:27.0507279Z # Subtest: guarded visual mobile
2026-12-23T06:07:27.0512604Z ok 2 - guarded visual mobile
2026-12-23T06:07:27.0512973Z   ---
2026-12-23T06:07:27.0513292Z   duration_ms: 330.973827
2026-12-23T06:07:27.0513564Z   type: 'test'
2026-12-23T06:07:27.0513755Z   ...
2026-12-23T06:07:27.0677885Z 1..2
2026-12-23T06:07:27.0678519Z # tests 2
2026-12-23T06:07:27.0679216Z # suites 0
2026-12-23T06:07:27.0679766Z # pass 2
2026-12-23T06:07:27.0680057Z # fail 0
2026-12-23T06:07:27.0681012Z # cancelled 0
2026-12-23T06:07:27.0681379Z # skipped 0
2026-12-23T06:07:27.0681765Z # todo 0
2026-12-23T06:07:27.0682260Z # duration_ms 1141.052796
2026-12-23T06:07:27.0796344Z Post job cleanup.
2026-12-23T06:07:27.1787628Z (node:9660) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:07:27.1788306Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:07:27.1960140Z Post job cleanup.
2026-12-23T06:07:27.2694166Z [command]/usr/bin/git version
2026-12-23T06:07:27.2733723Z git version 2.56.1
2026-12-23T06:07:27.2764910Z Temporarily overriding HOME='/home/runner/work/_temp/3551b8d9-e8f2-4856-bde2-f8125aa17b91' before making global git config changes
2026-12-23T06:07:27.2766102Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T06:07:27.2768044Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:07:27.2803156Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:07:27.2835855Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:07:27.3112470Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:07:27.3155267Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:07:27.3445158Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:07:27.3485570Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:07:27.3893363Z Cleaning up orphan processes
2026-12-23T06:07:27.4213471Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
