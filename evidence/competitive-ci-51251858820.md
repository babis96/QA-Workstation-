2026-12-23T04:59:13.5486159Z Current runner version: '2.338.2'
2026-12-23T04:59:13.5501416Z ##[group]Runner Image Provisioner
2026-12-23T04:59:13.5501904Z Hosted Compute Agent
2026-12-23T04:59:13.5502321Z Version: 20261207.648
2026-12-23T04:59:13.5502710Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T04:59:13.5503105Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T04:59:13.5503531Z Worker ID: {8d2a207c-e09c-4459-a062-9db62e8a9550}
2026-12-23T04:59:13.5503930Z Region: canadaeast
2026-12-23T04:59:13.5504270Z Cloud: Azure
2026-12-23T04:59:13.5504618Z ##[endgroup]
2026-12-23T04:59:13.5505320Z ##[group]Operating System
2026-12-23T04:59:13.5505701Z Ubuntu
2026-12-23T04:59:13.5505999Z 26.04.1
2026-12-23T04:59:13.5506285Z LTS
2026-12-23T04:59:13.5506673Z ##[endgroup]
2026-12-23T04:59:13.5506981Z ##[group]Runner Image
2026-12-23T04:59:13.5507723Z Image: ubuntu-26.04
2026-12-23T04:59:13.5508043Z Version: 20261214.36.1
2026-12-23T04:59:13.5508863Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T04:59:13.5509669Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T04:59:13.5510220Z ##[endgroup]
2026-12-23T04:59:13.5510833Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T04:59:13.5512153Z Contents: read
2026-12-23T04:59:13.5512481Z Metadata: read
2026-12-23T04:59:13.5512787Z ##[endgroup]
2026-12-23T04:59:13.5513973Z Secret source: Actions
2026-12-23T04:59:13.5514484Z Cache mode: write
2026-12-23T04:59:13.5514949Z Prepare workflow directory
2026-12-23T04:59:13.5734927Z Prepare all required actions
2026-12-23T04:59:13.5776215Z Getting action download info
2026-12-23T04:59:13.8771142Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T04:59:13.9622898Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T04:59:14.0451414Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T04:59:14.2373150Z Complete job name: dashboard
2026-12-23T04:59:14.2911691Z ##[group]Run actions/checkout@v4
2026-12-23T04:59:14.2912072Z with:
2026-12-23T04:59:14.2912310Z   persist-credentials: false
2026-12-23T04:59:14.2912593Z   repository: babis96/QA-Workstation-
2026-12-23T04:59:14.2914575Z   token: ***
2026-12-23T04:59:14.2914800Z   ssh-strict: true
2026-12-23T04:59:14.2915034Z   ssh-user: git
2026-12-23T04:59:14.2915259Z   clean: true
2026-12-23T04:59:14.2915496Z   sparse-checkout-cone-mode: true
2026-12-23T04:59:14.2915769Z   fetch-depth: 1
2026-12-23T04:59:14.2915997Z   fetch-tags: false
2026-12-23T04:59:14.2916232Z   show-progress: true
2026-12-23T04:59:14.2916470Z   lfs: false
2026-12-23T04:59:14.2916689Z   submodules: false
2026-12-23T04:59:14.2916923Z   set-safe-directory: true
2026-12-23T04:59:14.2917190Z   allow-unsafe-pr-checkout: false
2026-12-23T04:59:14.2917724Z ##[endgroup]
2026-12-23T04:59:14.3536931Z Syncing repository: babis96/QA-Workstation-
2026-12-23T04:59:14.3538516Z ##[group]Getting Git version info
2026-12-23T04:59:14.3539205Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:59:14.3540049Z [command]/usr/bin/git version
2026-12-23T04:59:14.3581137Z git version 2.56.1
2026-12-23T04:59:14.3597494Z ##[endgroup]
2026-12-23T04:59:14.3609593Z Temporarily overriding HOME='/home/runner/work/_temp/d29598db-4adc-4452-a6ae-c4df9ca6fa5b' before making global git config changes
2026-12-23T04:59:14.3610843Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:59:14.3612709Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:59:14.3667848Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:59:14.3670642Z ##[group]Initializing the repository
2026-12-23T04:59:14.3673626Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:59:14.3814096Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T04:59:14.3815114Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T04:59:14.3816130Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T04:59:14.3817076Z hint: call:
2026-12-23T04:59:14.3817901Z hint:
2026-12-23T04:59:14.3818356Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T04:59:14.3818950Z hint:
2026-12-23T04:59:14.3819438Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T04:59:14.3820213Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T04:59:14.3820821Z hint:
2026-12-23T04:59:14.3821163Z hint: 	git branch -m <name>
2026-12-23T04:59:14.3821544Z hint:
2026-12-23T04:59:14.3822063Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T04:59:14.3829325Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T04:59:14.3846040Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T04:59:14.3904508Z ##[endgroup]
2026-12-23T04:59:14.3905142Z ##[group]Disabling automatic garbage collection
2026-12-23T04:59:14.3907734Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T04:59:14.3934984Z ##[endgroup]
2026-12-23T04:59:14.3935763Z ##[group]Setting up auth
2026-12-23T04:59:14.3940540Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:59:14.3973460Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:59:14.4286634Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:59:14.4313276Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:59:14.4512268Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:59:14.4537857Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:59:14.4738659Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T04:59:14.4767523Z ##[endgroup]
2026-12-23T04:59:14.4768117Z ##[group]Fetching the repository
2026-12-23T04:59:14.4774750Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +0700067c11b846f1173439c95cabd70127fe2814:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:59:15.0036074Z From https://github.com/babis96/QA-Workstation-
2026-12-23T04:59:15.0036788Z  * [new ref]         0700067c11b846f1173439c95cabd70127fe2814 -> origin/design/qa-competitive-advantage
2026-12-23T04:59:15.0040254Z ##[endgroup]
2026-12-23T04:59:15.0040931Z ##[group]Determining the checkout info
2026-12-23T04:59:15.0042064Z ##[endgroup]
2026-12-23T04:59:15.0046066Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T04:59:15.0084437Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T04:59:15.0107907Z ##[group]Checking out the ref
2026-12-23T04:59:15.0110503Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:59:15.0351034Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T04:59:15.0355165Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T04:59:15.0361124Z ##[endgroup]
2026-12-23T04:59:15.0396819Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T04:59:15.0417267Z 0700067c11b846f1173439c95cabd70127fe2814
2026-12-23T04:59:15.0425047Z ##[group]Removing auth
2026-12-23T04:59:15.0427972Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:59:15.0455449Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:59:15.0721638Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:59:15.0722757Z http.https://github.com/.extraheader
2026-12-23T04:59:15.0724055Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T04:59:15.0727465Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:59:15.0906771Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:59:15.0929942Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:59:15.1121788Z ##[endgroup]
2026-12-23T04:59:15.1330252Z ##[group]Run actions/setup-node@v4
2026-12-23T04:59:15.1330657Z with:
2026-12-23T04:59:15.1330915Z   node-version: 22
2026-12-23T04:59:15.1331211Z   always-auth: false
2026-12-23T04:59:15.1331527Z   check-latest: false
2026-12-23T04:59:15.1336513Z   token: ***
2026-12-23T04:59:15.1336799Z ##[endgroup]
2026-12-23T04:59:15.2208397Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T04:59:15.2211126Z (node:2181) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:59:15.2213064Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:59:15.2214530Z ##[group]Environment details
2026-12-23T04:59:15.4808537Z node: v22.24.0
2026-12-23T04:59:15.4809183Z npm: 10.9.9
2026-12-23T04:59:15.4809736Z yarn: 1.22.22
2026-12-23T04:59:15.4810917Z ##[endgroup]
2026-12-23T04:59:15.4940234Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T04:59:15.4941613Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T04:59:15.4980351Z shell: /usr/bin/bash -e {0}
2026-12-23T04:59:15.4981056Z ##[endgroup]
2026-12-23T04:59:15.5314816Z TAP version 13
2026-12-23T04:59:15.6808164Z # Subtest: missing approval never reports coverage
2026-12-23T04:59:15.6821557Z ok 1 - missing approval never reports coverage
2026-12-23T04:59:15.6830105Z   ---
2026-12-23T04:59:15.6830794Z   duration_ms: 25.811376
2026-12-23T04:59:15.6831490Z   type: 'test'
2026-12-23T04:59:15.6832182Z   ...
2026-12-23T04:59:15.6833281Z # Subtest: approved scope retains missing requirements
2026-12-23T04:59:15.6834827Z ok 2 - approved scope retains missing requirements
2026-12-23T04:59:15.6836070Z   ---
2026-12-23T04:59:15.6836927Z   duration_ms: 25.867795
2026-12-23T04:59:15.6838062Z   type: 'test'
2026-12-23T04:59:15.6838974Z   ...
2026-12-23T04:59:15.6840002Z # Subtest: wrong run fails closed
2026-12-23T04:59:15.6841045Z ok 3 - wrong run fails closed
2026-12-23T04:59:15.6842002Z   ---
2026-12-23T04:59:15.6842797Z   duration_ms: 24.771739
2026-12-23T04:59:15.6843655Z   type: 'test'
2026-12-23T04:59:15.6844405Z   ...
2026-12-23T04:59:15.6845321Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:59:15.6846293Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:59:15.6847077Z   ---
2026-12-23T04:59:15.6847771Z   duration_ms: 24.264971
2026-12-23T04:59:15.6848490Z   type: 'test'
2026-12-23T04:59:15.6849023Z   ...
2026-12-23T04:59:15.6849591Z # Subtest: out of scope fails closed
2026-12-23T04:59:15.6850350Z ok 5 - out of scope fails closed
2026-12-23T04:59:15.6850971Z   ---
2026-12-23T04:59:15.6851459Z   duration_ms: 23.616268
2026-12-23T04:59:15.6852029Z   type: 'test'
2026-12-23T04:59:15.6852597Z   ...
2026-12-23T04:59:15.6893519Z 1..5
2026-12-23T04:59:15.6894414Z # tests 5
2026-12-23T04:59:15.6895552Z # suites 0
2026-12-23T04:59:15.6896368Z # pass 5
2026-12-23T04:59:15.6897123Z # fail 0
2026-12-23T04:59:15.6898019Z # cancelled 0
2026-12-23T04:59:15.6898825Z # skipped 0
2026-12-23T04:59:15.6899575Z # todo 0
2026-12-23T04:59:15.6900401Z # duration_ms 165.266779
2026-12-23T04:59:15.6986245Z ##[group]Run npm ci --ignore-scripts
2026-12-23T04:59:15.6986971Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T04:59:15.7018044Z shell: /usr/bin/bash -e {0}
2026-12-23T04:59:15.7018629Z ##[endgroup]
2026-12-23T04:59:16.3054478Z 
2026-12-23T04:59:16.3055240Z added 5 packages, and audited 6 packages in 566ms
2026-12-23T04:59:16.3059103Z 
2026-12-23T04:59:16.3059496Z found 0 vulnerabilities
2026-12-23T04:59:16.3396786Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T04:59:16.3397469Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T04:59:16.3429000Z shell: /usr/bin/bash -e {0}
2026-12-23T04:59:16.3429481Z ##[endgroup]
2026-12-23T04:59:16.7632034Z Installing dependencies...
2026-12-23T04:59:16.7693896Z Switching to root user to install dependencies...
2026-12-23T04:59:16.8479405Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:59:16.8785682Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T04:59:16.8820377Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T04:59:16.8848462Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T04:59:16.8861315Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T04:59:16.8863434Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T04:59:16.9028806Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T04:59:16.9188855Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T04:59:16.9196935Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T04:59:16.9229035Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T04:59:16.9250352Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T04:59:16.9282032Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T04:59:16.9304515Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T04:59:16.9311989Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T04:59:16.9358918Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T04:59:16.9374373Z Get:22 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T04:59:16.9380330Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T04:59:16.9679106Z Get:23 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T04:59:16.9848335Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T04:59:16.9857834Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T04:59:16.9874918Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T04:59:16.9892523Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T04:59:16.9901578Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T04:59:18.9094321Z Fetched 6229 kB in 0s (17.3 MB/s)
2026-12-23T04:59:19.3317753Z Reading package lists...
2026-12-23T04:59:19.3543798Z Reading package lists...
2026-12-23T04:59:19.4650147Z Building dependency tree...
2026-12-23T04:59:19.4655613Z Reading state information...
2026-12-23T04:59:19.4880031Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T04:59:19.4880722Z libasound2t64 set to manually installed.
2026-12-23T04:59:19.4881489Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:59:19.4881914Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T04:59:19.4882297Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:59:19.4882644Z libatk1.0-0t64 set to manually installed.
2026-12-23T04:59:19.4883035Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:59:19.4883936Z libatspi2.0-0t64 set to manually installed.
2026-12-23T04:59:19.4884267Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T04:59:19.4884581Z libcairo2 set to manually installed.
2026-12-23T04:59:19.4884941Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T04:59:19.4885302Z libcups2t64 set to manually installed.
2026-12-23T04:59:19.4885645Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T04:59:19.4885982Z libdbus-1-3 set to manually installed.
2026-12-23T04:59:19.4886347Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T04:59:19.4886690Z libdrm2 set to manually installed.
2026-12-23T04:59:19.4887029Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T04:59:19.4887374Z libgbm1 set to manually installed.
2026-12-23T04:59:19.4887892Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T04:59:19.4888234Z libglib2.0-0t64 set to manually installed.
2026-12-23T04:59:19.4888604Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T04:59:19.4888926Z libnspr4 set to manually installed.
2026-12-23T04:59:19.4889259Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T04:59:19.4889580Z libnss3 set to manually installed.
2026-12-23T04:59:19.4889920Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T04:59:19.4890245Z libx11-6 set to manually installed.
2026-12-23T04:59:19.4890562Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T04:59:19.4890871Z libxcb1 set to manually installed.
2026-12-23T04:59:19.4891216Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T04:59:19.4891559Z libxcomposite1 set to manually installed.
2026-12-23T04:59:19.4891880Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T04:59:19.4892197Z libxdamage1 set to manually installed.
2026-12-23T04:59:19.4892505Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T04:59:19.4892809Z libxext6 set to manually installed.
2026-12-23T04:59:19.4893144Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T04:59:19.4893473Z libxfixes3 set to manually installed.
2026-12-23T04:59:19.4893797Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T04:59:19.4894113Z libxkbcommon0 set to manually installed.
2026-12-23T04:59:19.4894454Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T04:59:19.4894776Z libxrandr2 set to manually installed.
2026-12-23T04:59:19.4895116Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T04:59:19.4895535Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T04:59:19.4895974Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T04:59:19.4896324Z libfontconfig1 set to manually installed.
2026-12-23T04:59:19.4896705Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T04:59:19.4897071Z libfreetype6 set to manually installed.
2026-12-23T04:59:19.4897449Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T04:59:19.4897918Z fonts-liberation set to manually installed.
2026-12-23T04:59:19.5236128Z Solving dependencies...
2026-12-23T04:59:19.5842697Z The following additional packages will be installed:
2026-12-23T04:59:19.5847253Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T04:59:19.5852834Z Recommended packages:
2026-12-23T04:59:19.5853096Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T04:59:19.6013555Z The following NEW packages will be installed:
2026-12-23T04:59:19.6016427Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T04:59:19.6017033Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T04:59:19.6017453Z   xfonts-utils
2026-12-23T04:59:19.6019250Z The following packages will be upgraded:
2026-12-23T04:59:19.6021411Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T04:59:19.6174036Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:59:19.6174298Z Need to get 22.2 MB of archives.
2026-12-23T04:59:19.6174672Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T04:59:19.6174974Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:59:19.6333193Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T04:59:19.7187544Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T04:59:19.7688934Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T04:59:19.7785625Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T04:59:19.7981992Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T04:59:19.9682241Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T04:59:20.0074959Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T04:59:20.0089938Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T04:59:20.0175435Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T04:59:20.0278311Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T04:59:20.0378538Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T04:59:20.0478189Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T04:59:20.2734197Z Fetched 22.2 MB in 0s (49.3 MB/s)
2026-12-23T04:59:20.3371280Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T04:59:20.3796653Z (Reading database ... 
2026-12-23T04:59:20.3796893Z (Reading database ... 5%
2026-12-23T04:59:20.3797071Z (Reading database ... 10%
2026-12-23T04:59:20.3797212Z (Reading database ... 15%
2026-12-23T04:59:20.3797345Z (Reading database ... 20%
2026-12-23T04:59:20.3797474Z (Reading database ... 25%
2026-12-23T04:59:20.3797787Z (Reading database ... 30%
2026-12-23T04:59:20.3797921Z (Reading database ... 35%
2026-12-23T04:59:20.3798050Z (Reading database ... 40%
2026-12-23T04:59:20.3798188Z (Reading database ... 45%
2026-12-23T04:59:20.3798442Z (Reading database ... 50%
2026-12-23T04:59:20.4023789Z (Reading database ... 55%
2026-12-23T04:59:20.4540449Z (Reading database ... 60%
2026-12-23T04:59:20.5033955Z (Reading database ... 65%
2026-12-23T04:59:20.5267776Z (Reading database ... 70%
2026-12-23T04:59:20.5464765Z (Reading database ... 75%
2026-12-23T04:59:20.6084296Z (Reading database ... 80%
2026-12-23T04:59:20.7415408Z (Reading database ... 85%
2026-12-23T04:59:20.8461505Z (Reading database ... 90%
2026-12-23T04:59:21.0071961Z (Reading database ... 95%
2026-12-23T04:59:21.0072448Z (Reading database ... 100%
2026-12-23T04:59:21.0072829Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T04:59:21.0107247Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T04:59:21.0619881Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:59:21.3438585Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T04:59:21.3542244Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T04:59:21.3547809Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:59:21.4592914Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T04:59:21.4698275Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T04:59:21.4703425Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:59:21.4884601Z Selecting previously unselected package fonts-unifont.
2026-12-23T04:59:21.4985913Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T04:59:21.4991260Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:59:21.7180926Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T04:59:21.7286364Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T04:59:21.7396014Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:59:21.8983343Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:59:21.9008549Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:59:21.9318160Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:59:21.9336419Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:59:21.9637801Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:59:21.9656057Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:59:22.0016325Z Selecting previously unselected package xfonts-encodings.
2026-12-23T04:59:22.0113257Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T04:59:22.0119132Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:59:22.0347911Z Selecting previously unselected package xfonts-utils.
2026-12-23T04:59:22.0445649Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T04:59:22.0451368Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:59:22.0719998Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T04:59:22.0818136Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T04:59:22.0824678Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:59:22.1296094Z Selecting previously unselected package xfonts-scalable.
2026-12-23T04:59:22.1393462Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T04:59:22.1399127Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:59:22.1752323Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:59:22.1769461Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:59:22.1881035Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:59:22.1896806Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:59:22.1911035Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:59:22.1925298Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:59:22.1970987Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T04:59:22.1982676Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:59:22.1997888Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:59:22.2013198Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:59:22.2027745Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:59:22.2068756Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:59:22.2548519Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:59:22.2851342Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:59:22.4270397Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:59:22.4286697Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:59:22.4295199Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:59:22.8917190Z 
2026-12-23T04:59:22.8917847Z Running kernel seems to be up-to-date.
2026-12-23T04:59:22.8918043Z 
2026-12-23T04:59:22.8918376Z Restarting services...
2026-12-23T04:59:22.8983324Z 
2026-12-23T04:59:22.8998770Z Service restarts being deferred:
2026-12-23T04:59:22.8999148Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:59:22.8999822Z 
2026-12-23T04:59:22.8999955Z No containers need to be restarted.
2026-12-23T04:59:22.9000141Z 
2026-12-23T04:59:22.9000333Z No user sessions are running outdated binaries.
2026-12-23T04:59:22.9000503Z 
2026-12-23T04:59:22.9000722Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:59:23.4796863Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T04:59:23.7846709Z |                                                                                |   0% of 207.9 MiB
2026-12-23T04:59:23.9795792Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T04:59:24.0950132Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T04:59:24.1840781Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T04:59:24.2765609Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T04:59:24.3659962Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T04:59:24.4538934Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T04:59:24.5416700Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T04:59:24.6271959Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T04:59:24.7200727Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T04:59:24.8110979Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T04:59:26.3916847Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T04:59:26.3918927Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T04:59:26.6595812Z |                                                                                |   0% of 2.2 MiB
2026-12-23T04:59:26.6695451Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T04:59:26.6735562Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T04:59:26.6765590Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T04:59:26.6786705Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T04:59:26.6794742Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T04:59:26.6805530Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T04:59:26.6824514Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T04:59:26.6836714Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T04:59:26.6843421Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T04:59:26.6849319Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T04:59:26.7188085Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T04:59:26.7190408Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T04:59:26.9984531Z |                                                                                |   0% of 131.6 MiB
2026-12-23T04:59:27.1303257Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T04:59:27.1743129Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T04:59:27.2303769Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T04:59:27.2861919Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T04:59:27.3369962Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T04:59:27.3913428Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T04:59:27.4468238Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T04:59:27.5036436Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T04:59:27.5561497Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T04:59:27.6108322Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T04:59:28.7964635Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T04:59:28.8212124Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T04:59:28.8212362Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T04:59:28.8243612Z shell: /usr/bin/bash -e {0}
2026-12-23T04:59:28.8243773Z ##[endgroup]
2026-12-23T04:59:28.8424251Z Reading package lists...
2026-12-23T04:59:28.9525169Z Building dependency tree...
2026-12-23T04:59:28.9530276Z Reading state information...
2026-12-23T04:59:29.0140915Z Solving dependencies...
2026-12-23T04:59:29.0884392Z The following additional packages will be installed:
2026-12-23T04:59:29.0890019Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T04:59:29.0897250Z Suggested packages:
2026-12-23T04:59:29.0897708Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T04:59:29.0898121Z   fonts-arphic-uming fonts-nanum
2026-12-23T04:59:29.1031023Z The following NEW packages will be installed:
2026-12-23T04:59:29.1033309Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T04:59:29.1204896Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:59:29.1205424Z Need to get 3607 kB of archives.
2026-12-23T04:59:29.1206014Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T04:59:29.1206469Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:59:29.1481403Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T04:59:29.2283514Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T04:59:29.2321738Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T04:59:29.2775537Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T04:59:29.4577678Z Fetched 3607 kB in 0s (21.2 MB/s)
2026-12-23T04:59:29.4726800Z Selecting previously unselected package poppler-data.
2026-12-23T04:59:29.4779394Z (Reading database ... 
2026-12-23T04:59:29.4779856Z (Reading database ... 5%
2026-12-23T04:59:29.4780174Z (Reading database ... 10%
2026-12-23T04:59:29.4780487Z (Reading database ... 15%
2026-12-23T04:59:29.4780776Z (Reading database ... 20%
2026-12-23T04:59:29.4781053Z (Reading database ... 25%
2026-12-23T04:59:29.4781239Z (Reading database ... 30%
2026-12-23T04:59:29.4781420Z (Reading database ... 35%
2026-12-23T04:59:29.4781591Z (Reading database ... 40%
2026-12-23T04:59:29.4781766Z (Reading database ... 45%
2026-12-23T04:59:29.4781940Z (Reading database ... 50%
2026-12-23T04:59:29.4804261Z (Reading database ... 55%
2026-12-23T04:59:29.4903737Z (Reading database ... 60%
2026-12-23T04:59:29.4923684Z (Reading database ... 65%
2026-12-23T04:59:29.4940667Z (Reading database ... 70%
2026-12-23T04:59:29.4959228Z (Reading database ... 75%
2026-12-23T04:59:29.5008241Z (Reading database ... 80%
2026-12-23T04:59:29.5119142Z (Reading database ... 85%
2026-12-23T04:59:29.5293122Z (Reading database ... 90%
2026-12-23T04:59:29.5380212Z (Reading database ... 95%
2026-12-23T04:59:29.5380759Z (Reading database ... 100%
2026-12-23T04:59:29.5381267Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T04:59:29.5429539Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T04:59:29.5459349Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T04:59:29.6973927Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T04:59:29.7079248Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T04:59:29.7091002Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:59:29.7297329Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T04:59:29.7399638Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:59:29.7405772Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:59:29.7965785Z Selecting previously unselected package poppler-utils.
2026-12-23T04:59:29.8069403Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:59:29.8074744Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:59:29.8474998Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:59:29.8495718Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T04:59:29.8546877Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:59:29.8563505Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:59:29.8580144Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:59:29.8673586Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:59:29.8686908Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:59:29.8695529Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:59:30.2600620Z 
2026-12-23T04:59:30.2601187Z Running kernel seems to be up-to-date.
2026-12-23T04:59:30.2601425Z 
2026-12-23T04:59:30.2601527Z Restarting services...
2026-12-23T04:59:30.2658814Z 
2026-12-23T04:59:30.2659084Z Service restarts being deferred:
2026-12-23T04:59:30.2659428Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:59:30.2659648Z 
2026-12-23T04:59:30.2659833Z No containers need to be restarted.
2026-12-23T04:59:30.2659972Z 
2026-12-23T04:59:30.2660072Z No user sessions are running outdated binaries.
2026-12-23T04:59:30.2660237Z 
2026-12-23T04:59:30.2660428Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:59:30.8504832Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T04:59:30.8505158Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T04:59:30.8535250Z shell: /usr/bin/bash -e {0}
2026-12-23T04:59:30.8535388Z env:
2026-12-23T04:59:30.8535536Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T04:59:30.8535716Z ##[endgroup]
2026-12-23T04:59:30.8841627Z TAP version 13
2026-12-23T04:59:31.3582101Z # Subtest: Chromium renders approved coverage
2026-12-23T04:59:31.3588497Z ok 1 - Chromium renders approved coverage
2026-12-23T04:59:31.3588754Z   ---
2026-12-23T04:59:31.3588939Z   duration_ms: 212.917574
2026-12-23T04:59:31.3589136Z   type: 'test'
2026-12-23T04:59:31.3589254Z   ...
2026-12-23T04:59:31.5729723Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:59:31.5730540Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:59:31.5730808Z   ---
2026-12-23T04:59:31.5731253Z   duration_ms: 165.224082
2026-12-23T04:59:31.5731464Z   type: 'test'
2026-12-23T04:59:31.5731696Z   ...
2026-12-23T04:59:31.5731960Z # Subtest: financial report rejects foreign site
2026-12-23T04:59:31.5732807Z ok 3 - financial report rejects foreign site
2026-12-23T04:59:31.5733351Z   ---
2026-12-23T04:59:31.5733528Z   duration_ms: 26.779876
2026-12-23T04:59:31.5733775Z   type: 'test'
2026-12-23T04:59:31.5733951Z   ...
2026-12-23T04:59:32.8408590Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T04:59:32.8409114Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T04:59:32.8409356Z   ---
2026-12-23T04:59:32.8409487Z   duration_ms: 624.799748
2026-12-23T04:59:32.8409627Z   type: 'test'
2026-12-23T04:59:32.8409803Z   ...
2026-12-23T04:59:32.8411744Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:59:32.8412172Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:59:32.8412455Z   ---
2026-12-23T04:59:32.8412578Z   duration_ms: 665.983424
2026-12-23T04:59:32.8412710Z   type: 'test'
2026-12-23T04:59:32.8413020Z   ...
2026-12-23T04:59:33.6340446Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:59:33.6341268Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:59:33.6341805Z   ---
2026-12-23T04:59:33.6342248Z   duration_ms: 767.020938
2026-12-23T04:59:33.6342452Z   type: 'test'
2026-12-23T04:59:33.6342642Z   ...
2026-12-23T04:59:33.6342895Z # Subtest: evidence report rejects foreign scope
2026-12-23T04:59:33.6343228Z ok 7 - evidence report rejects foreign scope
2026-12-23T04:59:33.6343459Z   ---
2026-12-23T04:59:33.6343637Z   duration_ms: 24.641182
2026-12-23T04:59:33.6343824Z   type: 'test'
2026-12-23T04:59:33.6343991Z   ...
2026-12-23T04:59:35.2766068Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T04:59:35.2767734Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T04:59:35.2768043Z   ---
2026-12-23T04:59:35.2768217Z   duration_ms: 572.310499
2026-12-23T04:59:35.2768420Z   type: 'test'
2026-12-23T04:59:35.2768594Z   ...
2026-12-23T04:59:35.2768946Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T04:59:35.2769454Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T04:59:35.2769761Z   ---
2026-12-23T04:59:35.2769920Z   duration_ms: 583.599624
2026-12-23T04:59:35.2770112Z   type: 'test'
2026-12-23T04:59:35.2770275Z   ...
2026-12-23T04:59:35.2770602Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T04:59:35.2771072Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T04:59:35.2771374Z   ---
2026-12-23T04:59:35.2771536Z   duration_ms: 513.963849
2026-12-23T04:59:35.2771731Z   type: 'test'
2026-12-23T04:59:35.2771892Z   ...
2026-12-23T04:59:35.2949061Z 1..10
2026-12-23T04:59:35.2950195Z # tests 10
2026-12-23T04:59:35.2950380Z # suites 0
2026-12-23T04:59:35.2951798Z # pass 10
2026-12-23T04:59:35.2951998Z # fail 0
2026-12-23T04:59:35.2952268Z # cancelled 0
2026-12-23T04:59:35.2952461Z # skipped 0
2026-12-23T04:59:35.2952631Z # todo 0
2026-12-23T04:59:35.2952826Z # duration_ms 4417.333979
2026-12-23T04:59:35.3035334Z ##[group]Run actions/upload-artifact@v4
2026-12-23T04:59:35.3035487Z with:
2026-12-23T04:59:35.3035612Z   name: synthetic-financial-visual-proof
2026-12-23T04:59:35.3035776Z   path: /tmp/competitive-financial*
2026-12-23T04:59:35.3035918Z   retention-days: 1
2026-12-23T04:59:35.3036037Z   if-no-files-found: error
2026-12-23T04:59:35.3036163Z   compression-level: 6
2026-12-23T04:59:35.3036282Z   overwrite: false
2026-12-23T04:59:35.3036404Z   include-hidden-files: false
2026-12-23T04:59:35.3036543Z ##[endgroup]
2026-12-23T04:59:35.4032691Z (node:3918) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:59:35.4033384Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:59:35.4125709Z With the provided path, there will be 5 files uploaded
2026-12-23T04:59:35.4126588Z Artifact name is valid!
2026-12-23T04:59:35.4127096Z Root directory input is valid!
2026-12-23T04:59:35.6711131Z Beginning upload of artifact content to blob storage
2026-12-23T04:59:35.6939094Z (node:3918) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T04:59:35.9667902Z Uploaded bytes 412843
2026-12-23T04:59:36.0028837Z Finished uploading artifact content to blob storage!
2026-12-23T04:59:36.0029690Z SHA256 digest of uploaded artifact zip is 70f6581dfdb80044633080706881d6af44f10add2785c302fe050693a4a69338
2026-12-23T04:59:36.0030610Z Finalizing artifact upload
2026-12-23T04:59:36.3505944Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17628524137
2026-12-23T04:59:36.3506737Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 412843 bytes. Artifact ID is 17628524137
2026-12-23T04:59:36.3510420Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51251858820/artifacts/17628524137
2026-12-23T04:59:36.3621806Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T04:59:36.3622127Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T04:59:36.3651016Z shell: /usr/bin/bash -e {0}
2026-12-23T04:59:36.3651159Z ##[endgroup]
2026-12-23T04:59:36.3965296Z TAP version 13
2026-12-23T04:59:36.6319003Z # (node:3937) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:59:36.6319562Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:59:38.3336253Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:59:38.3340562Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:59:38.3341133Z   ---
2026-12-23T04:59:38.3341623Z   duration_ms: 1698.483238
2026-12-23T04:59:38.3342137Z   type: 'test'
2026-12-23T04:59:38.3342322Z   ...
2026-12-23T04:59:40.1281033Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:59:40.1281604Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T04:59:40.1281936Z   ---
2026-12-23T04:59:40.1282068Z   duration_ms: 1794.624126
2026-12-23T04:59:40.1282201Z   type: 'test'
2026-12-23T04:59:40.1282316Z   ...
2026-12-23T04:59:40.2408732Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T04:59:40.2409191Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T04:59:40.2409489Z   ---
2026-12-23T04:59:40.2409688Z   duration_ms: 117.023983
2026-12-23T04:59:40.2409934Z   type: 'test'
2026-12-23T04:59:40.2410112Z   ...
2026-12-23T04:59:40.3418704Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T04:59:40.3419395Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T04:59:40.3419859Z   ---
2026-12-23T04:59:40.3420446Z   duration_ms: 100.352927
2026-12-23T04:59:40.3420811Z   type: 'test'
2026-12-23T04:59:40.3421124Z   ...
2026-12-23T04:59:40.4474489Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T04:59:40.4474871Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T04:59:40.4475234Z   ---
2026-12-23T04:59:40.4475393Z   duration_ms: 106.087403
2026-12-23T04:59:40.4475545Z   type: 'test'
2026-12-23T04:59:40.4475794Z   ...
2026-12-23T04:59:40.5545631Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T04:59:40.5548568Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T04:59:40.5558621Z   ---
2026-12-23T04:59:40.5558979Z   duration_ms: 106.492257
2026-12-23T04:59:40.5559311Z   type: 'test'
2026-12-23T04:59:40.5567780Z   ...
2026-12-23T04:59:40.6523178Z # Subtest: Chromium adapter generic unknown
2026-12-23T04:59:40.6523575Z ok 7 - Chromium adapter generic unknown
2026-12-23T04:59:40.6523804Z   ---
2026-12-23T04:59:40.6523985Z   duration_ms: 96.40449
2026-12-23T04:59:40.6524228Z   type: 'test'
2026-12-23T04:59:40.6524396Z   ...
2026-12-23T04:59:40.7411461Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T04:59:40.7412017Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T04:59:40.7412341Z   ---
2026-12-23T04:59:40.7412528Z   duration_ms: 90.183969
2026-12-23T04:59:40.7412731Z   type: 'test'
2026-12-23T04:59:40.7412912Z   ...
2026-12-23T04:59:40.8732450Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T04:59:40.8733104Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T04:59:40.8733420Z   ---
2026-12-23T04:59:40.8733615Z   duration_ms: 132.251148
2026-12-23T04:59:40.8733830Z   type: 'test'
2026-12-23T04:59:40.8734002Z   ...
2026-12-23T04:59:40.9862408Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T04:59:40.9863079Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T04:59:40.9863504Z   ---
2026-12-23T04:59:40.9863735Z   duration_ms: 113.012331
2026-12-23T04:59:40.9864281Z   type: 'test'
2026-12-23T04:59:40.9864468Z   ...
2026-12-23T04:59:41.1009385Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T04:59:41.1009970Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T04:59:41.1010278Z   ---
2026-12-23T04:59:41.1010466Z   duration_ms: 114.611304
2026-12-23T04:59:41.1010692Z   type: 'test'
2026-12-23T04:59:41.1010893Z   ...
2026-12-23T04:59:41.2246370Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T04:59:41.2246955Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T04:59:41.2247295Z   ---
2026-12-23T04:59:41.2247493Z   duration_ms: 123.694066
2026-12-23T04:59:41.2248021Z   type: 'test'
2026-12-23T04:59:41.2248199Z   ...
2026-12-23T04:59:41.3479046Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T04:59:41.3484348Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T04:59:41.3484910Z   ---
2026-12-23T04:59:41.3485255Z   duration_ms: 119.112182
2026-12-23T04:59:41.3485642Z   type: 'test'
2026-12-23T04:59:41.3485973Z   ...
2026-12-23T04:59:41.3486570Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T04:59:41.3487312Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T04:59:41.3487930Z   ---
2026-12-23T04:59:41.3488292Z   duration_ms: 0.551023
2026-12-23T04:59:41.3488646Z   type: 'test'
2026-12-23T04:59:41.3488976Z   ...
2026-12-23T04:59:41.3489480Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T04:59:41.3490044Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T04:59:41.3490572Z   ---
2026-12-23T04:59:41.3490997Z   duration_ms: 0.101131
2026-12-23T04:59:41.3491434Z   type: 'test'
2026-12-23T04:59:41.3491859Z   ...
2026-12-23T04:59:41.3492398Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T04:59:41.3493113Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T04:59:41.3493558Z   ---
2026-12-23T04:59:41.3493907Z   duration_ms: 0.129043
2026-12-23T04:59:41.3494313Z   type: 'test'
2026-12-23T04:59:41.3494634Z   ...
2026-12-23T04:59:41.3495270Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T04:59:41.3496166Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T04:59:41.3496842Z   ---
2026-12-23T04:59:41.3497303Z   duration_ms: 0.319637
2026-12-23T04:59:41.3497896Z   type: 'test'
2026-12-23T04:59:41.3498366Z   ...
2026-12-23T04:59:41.3498947Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T04:59:41.3499554Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T04:59:41.3500112Z   ---
2026-12-23T04:59:41.3500456Z   duration_ms: 0.063605
2026-12-23T04:59:41.3500815Z   type: 'test'
2026-12-23T04:59:41.3501147Z   ...
2026-12-23T04:59:41.3501622Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T04:59:41.3502168Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T04:59:41.3502588Z   ---
2026-12-23T04:59:41.3502946Z   duration_ms: 0.07405
2026-12-23T04:59:41.3503342Z   type: 'test'
2026-12-23T04:59:41.3503495Z   ...
2026-12-23T04:59:43.3242217Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:59:43.3243208Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:59:43.3243629Z   ---
2026-12-23T04:59:43.3243835Z   duration_ms: 1976.064443
2026-12-23T04:59:43.3244067Z   type: 'test'
2026-12-23T04:59:43.3244253Z   ...
2026-12-23T04:59:45.3612992Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:59:45.3613895Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:59:45.3614498Z   ---
2026-12-23T04:59:45.3614820Z   duration_ms: 2036.891749
2026-12-23T04:59:45.3615735Z   type: 'test'
2026-12-23T04:59:45.3616043Z   ...
2026-12-23T04:59:45.3616512Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T04:59:45.3617217Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T04:59:45.3617751Z   ---
2026-12-23T04:59:45.3618057Z   duration_ms: 0.442291
2026-12-23T04:59:45.3618368Z   type: 'test'
2026-12-23T04:59:45.3618648Z   ...
2026-12-23T04:59:47.3913007Z # Subtest: functional guarded platform fixture generic
2026-12-23T04:59:47.3913471Z ok 23 - functional guarded platform fixture generic
2026-12-23T04:59:47.3913752Z   ---
2026-12-23T04:59:47.3913937Z   duration_ms: 2030.142436
2026-12-23T04:59:47.3914141Z   type: 'test'
2026-12-23T04:59:47.3914321Z   ...
2026-12-23T04:59:49.4181218Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T04:59:49.4181864Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T04:59:49.4182221Z   ---
2026-12-23T04:59:49.4182431Z   duration_ms: 2026.690399
2026-12-23T04:59:49.4182763Z   type: 'test'
2026-12-23T04:59:49.4183013Z   ...
2026-12-23T04:59:51.4450041Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T04:59:51.4450558Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T04:59:51.4450831Z   ---
2026-12-23T04:59:51.4451018Z   duration_ms: 2026.381525
2026-12-23T04:59:51.4451241Z   type: 'test'
2026-12-23T04:59:51.4451421Z   ...
2026-12-23T04:59:53.4717974Z # Subtest: functional guarded platform fixture Magento
2026-12-23T04:59:53.4718553Z ok 26 - functional guarded platform fixture Magento
2026-12-23T04:59:53.4719225Z   ---
2026-12-23T04:59:53.4719466Z   duration_ms: 2026.961171
2026-12-23T04:59:53.4719693Z   type: 'test'
2026-12-23T04:59:53.4719877Z   ...
2026-12-23T04:59:55.5172694Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T04:59:55.5173235Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T04:59:55.5174027Z   ---
2026-12-23T04:59:55.5174224Z   duration_ms: 2041.791281
2026-12-23T04:59:55.5174491Z   type: 'test'
2026-12-23T04:59:55.5174676Z   ...
2026-12-23T04:59:55.5174963Z # Subtest: financial threshold boundaries after discount
2026-12-23T04:59:55.5175476Z ok 28 - financial threshold boundaries after discount
2026-12-23T04:59:55.5175773Z   ---
2026-12-23T04:59:55.5175970Z   duration_ms: 0.42441
2026-12-23T04:59:55.5176183Z   type: 'test'
2026-12-23T04:59:55.5176399Z   ...
2026-12-23T04:59:55.5176740Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:59:55.5177308Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:59:55.5178037Z   ---
2026-12-23T04:59:55.5178375Z   duration_ms: 0.167323
2026-12-23T04:59:55.5178703Z   type: 'test'
2026-12-23T04:59:55.5178999Z   ...
2026-12-23T04:59:55.5179469Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T04:59:55.5180046Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T04:59:55.5180429Z   ---
2026-12-23T04:59:55.5180607Z   duration_ms: 0.200932
2026-12-23T04:59:55.5180799Z   type: 'test'
2026-12-23T04:59:55.5180972Z   ...
2026-12-23T04:59:55.5181273Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T04:59:55.5181674Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T04:59:55.5181947Z   ---
2026-12-23T04:59:55.5182112Z   duration_ms: 0.083786
2026-12-23T04:59:55.5182300Z   type: 'test'
2026-12-23T04:59:55.5182463Z   ...
2026-12-23T04:59:55.6708761Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:59:55.6709455Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:59:55.6709739Z   ---
2026-12-23T04:59:55.6709859Z   duration_ms: 156.121447
2026-12-23T04:59:55.6709994Z   type: 'test'
2026-12-23T04:59:55.6710112Z   ...
2026-12-23T04:59:56.6844652Z # Subtest: guarded selector recovery approved
2026-12-23T04:59:56.6845646Z ok 33 - guarded selector recovery approved
2026-12-23T04:59:56.6846274Z   ---
2026-12-23T04:59:56.6846488Z   duration_ms: 1013.691092
2026-12-23T04:59:56.6846717Z   type: 'test'
2026-12-23T04:59:56.6846921Z   ...
2026-12-23T04:59:57.6779204Z # Subtest: guarded selector recovery missing
2026-12-23T04:59:57.6779803Z ok 34 - guarded selector recovery missing
2026-12-23T04:59:57.6780208Z   ---
2026-12-23T04:59:57.6780443Z   duration_ms: 993.451418
2026-12-23T04:59:57.6780679Z   type: 'test'
2026-12-23T04:59:57.6780873Z   ...
2026-12-23T04:59:58.6858223Z # Subtest: guarded selector recovery wrong-path
2026-12-23T04:59:58.6858641Z ok 35 - guarded selector recovery wrong-path
2026-12-23T04:59:58.6858862Z   ---
2026-12-23T04:59:58.6858987Z   duration_ms: 1006.748298
2026-12-23T04:59:58.6859126Z   type: 'test'
2026-12-23T04:59:58.6859244Z   ...
2026-12-23T04:59:59.6811277Z # Subtest: guarded selector recovery ambiguous
2026-12-23T04:59:59.6811758Z ok 36 - guarded selector recovery ambiguous
2026-12-23T04:59:59.6812318Z   ---
2026-12-23T04:59:59.6812531Z   duration_ms: 996.330344
2026-12-23T04:59:59.6812804Z   type: 'test'
2026-12-23T04:59:59.6812992Z   ...
2026-12-23T05:00:00.6876335Z # Subtest: guarded selector recovery wrong-target
2026-12-23T05:00:00.6876865Z ok 37 - guarded selector recovery wrong-target
2026-12-23T05:00:00.6877919Z   ---
2026-12-23T05:00:00.6878122Z   duration_ms: 1006.383261
2026-12-23T05:00:00.6878389Z   type: 'test'
2026-12-23T05:00:00.6878570Z   ...
2026-12-23T05:00:01.9744022Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T05:00:01.9744514Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T05:00:01.9744999Z   ---
2026-12-23T05:00:01.9745317Z   duration_ms: 1222.021657
2026-12-23T05:00:01.9745547Z   type: 'test'
2026-12-23T05:00:01.9745716Z   ...
2026-12-23T05:00:02.3258199Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:00:02.3258840Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:00:02.3259214Z   ---
2026-12-23T05:00:02.3259434Z   duration_ms: 418.796554
2026-12-23T05:00:02.3259643Z   type: 'test'
2026-12-23T05:00:02.3259817Z   ...
2026-12-23T05:00:02.3406744Z 1..39
2026-12-23T05:00:02.3407195Z # tests 39
2026-12-23T05:00:02.3407399Z # suites 0
2026-12-23T05:00:02.3407700Z # pass 39
2026-12-23T05:00:02.3407869Z # fail 0
2026-12-23T05:00:02.3408038Z # cancelled 0
2026-12-23T05:00:02.3410532Z # skipped 0
2026-12-23T05:00:02.3410781Z # todo 0
2026-12-23T05:00:02.3411021Z # duration_ms 25950.872381
2026-12-23T05:00:02.3477197Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T05:00:02.3477445Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T05:00:02.3506641Z shell: /usr/bin/bash -e {0}
2026-12-23T05:00:02.3506785Z ##[endgroup]
2026-12-23T05:00:02.3804507Z TAP version 13
2026-12-23T05:00:02.6708645Z # (node:6655) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:00:02.6709293Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:00:02.6788224Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T05:00:02.6792077Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T05:00:02.6792454Z   ---
2026-12-23T05:00:02.6792648Z   duration_ms: 7.933339
2026-12-23T05:00:02.6792855Z   type: 'test'
2026-12-23T05:00:02.6793040Z   ...
2026-12-23T05:00:02.6795159Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:00:02.6795849Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:00:02.6796550Z   ---
2026-12-23T05:00:02.6805909Z   duration_ms: 0.776007
2026-12-23T05:00:02.6806663Z   type: 'test'
2026-12-23T05:00:02.6806957Z   ...
2026-12-23T05:00:02.6807324Z # Subtest: timeout before commit permits safe retry
2026-12-23T05:00:02.6807909Z ok 3 - timeout before commit permits safe retry
2026-12-23T05:00:02.6808245Z   ---
2026-12-23T05:00:02.6808688Z   duration_ms: 0.129548
2026-12-23T05:00:02.6809346Z   type: 'test'
2026-12-23T05:00:02.6809536Z   ...
2026-12-23T05:00:02.6809852Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T05:00:02.6810279Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T05:00:02.6810546Z   ---
2026-12-23T05:00:02.6810724Z   duration_ms: 0.12364
2026-12-23T05:00:02.6810918Z   type: 'test'
2026-12-23T05:00:02.6811079Z   ...
2026-12-23T05:00:02.6811346Z # Subtest: decline and cancellation never create orders
2026-12-23T05:00:02.6811706Z ok 5 - decline and cancellation never create orders
2026-12-23T05:00:02.6811951Z   ---
2026-12-23T05:00:02.6812127Z   duration_ms: 0.145761
2026-12-23T05:00:02.6812321Z   type: 'test'
2026-12-23T05:00:02.6812483Z   ...
2026-12-23T05:00:02.6812805Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:00:02.6813289Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:00:02.6813584Z   ---
2026-12-23T05:00:02.6813756Z   duration_ms: 23.106182
2026-12-23T05:00:02.6813942Z   type: 'test'
2026-12-23T05:00:02.6814125Z   ...
2026-12-23T05:00:03.1626418Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:00:03.1627063Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:00:03.1627417Z   ---
2026-12-23T05:00:03.1628476Z   duration_ms: 724.664281
2026-12-23T05:00:03.1628715Z   type: 'test'
2026-12-23T05:00:03.1628892Z   ...
2026-12-23T05:00:03.1783038Z 1..7
2026-12-23T05:00:03.1783254Z # tests 7
2026-12-23T05:00:03.1783435Z # suites 0
2026-12-23T05:00:03.1783617Z # pass 7
2026-12-23T05:00:03.1783795Z # fail 0
2026-12-23T05:00:03.1783968Z # cancelled 0
2026-12-23T05:00:03.1784427Z # skipped 0
2026-12-23T05:00:03.1784610Z # todo 0
2026-12-23T05:00:03.1784805Z # duration_ms 804.674724
2026-12-23T05:00:03.1845594Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T05:00:03.1845828Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T05:00:03.1874944Z shell: /usr/bin/bash -e {0}
2026-12-23T05:00:03.1875097Z ##[endgroup]
2026-12-23T05:00:03.2388751Z (node:6736) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:00:03.2389395Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:00:03.7304636Z 
2026-12-23T05:00:03.7305375Z Running 16 tests using 2 workers
2026-12-23T05:00:03.7305871Z 
2026-12-23T05:00:04.0422056Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (33ms)
2026-12-23T05:00:04.0433019Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (28ms)
2026-12-23T05:00:04.0642443Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (17ms)
2026-12-23T05:00:04.0679252Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (18ms)
2026-12-23T05:00:04.0819546Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (8ms)
2026-12-23T05:00:04.0877172Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (17ms)
2026-12-23T05:00:04.0969242Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (12ms)
2026-12-23T05:00:04.1068747Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (9ms)
2026-12-23T05:00:04.1108731Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (9ms)
2026-12-23T05:00:04.4808978Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (300ms)
2026-12-23T05:00:04.5290344Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (351ms)
2026-12-23T05:00:04.7248480Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (233ms)
2026-12-23T05:00:04.9016399Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (365ms)
2026-12-23T05:00:05.0341168Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (304ms)
2026-12-23T05:00:05.1942031Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (289ms)
2026-12-23T05:00:05.2598954Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (222ms)
2026-12-23T05:00:05.3014643Z 
2026-12-23T05:00:05.3017422Z   16 passed (1.7s)
2026-12-23T05:00:05.6354673Z 
2026-12-23T05:00:05.6355615Z Running 16 tests using 2 workers
2026-12-23T05:00:05.6355844Z 
2026-12-23T05:00:05.9362555Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (34ms)
2026-12-23T05:00:05.9526404Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (13ms)
2026-12-23T05:00:05.9782679Z   ✘   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (47ms)
2026-12-23T05:00:05.9905978Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (17ms)
2026-12-23T05:00:06.3145170Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (33ms)
2026-12-23T05:00:06.3262060Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (50ms)
2026-12-23T05:00:06.6273696Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (28ms)
2026-12-23T05:00:06.6510826Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (36ms)
2026-12-23T05:00:06.6715379Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (24ms)
2026-12-23T05:00:07.3440291Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (347ms)
2026-12-23T05:00:07.3821270Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (360ms)
2026-12-23T05:00:07.6090695Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (256ms)
2026-12-23T05:00:07.8314372Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (410ms)
2026-12-23T05:00:07.8939303Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (282ms)
2026-12-23T05:00:08.2342279Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (271ms)
2026-12-23T05:00:08.5262718Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (329ms)
2026-12-23T05:00:08.5729517Z 
2026-12-23T05:00:08.5732322Z 
2026-12-23T05:00:08.5737525Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T05:00:08.5738008Z 
2026-12-23T05:00:08.5738140Z     Error: API-TYPE price
2026-12-23T05:00:08.5738277Z 
2026-12-23T05:00:08.5738535Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:00:08.5738747Z 
2026-12-23T05:00:08.5738840Z     Expected: "number"
2026-12-23T05:00:08.5739046Z     Received: "string"
2026-12-23T05:00:08.5739183Z 
2026-12-23T05:00:08.5739326Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:00:08.5739660Z       38 |             const value=field(body,check.path);
2026-12-23T05:00:08.5740308Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:00:08.5740901Z          |                                                                                                                                            ^
2026-12-23T05:00:08.5741496Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:00:08.5741925Z       41 |           }
2026-12-23T05:00:08.5742118Z       42 |         }
2026-12-23T05:00:08.5742543Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-koNCRN/tests/api.spec.ts:39:140
2026-12-23T05:00:08.5742889Z 
2026-12-23T05:00:08.5742981Z     Error: API-VALUE price
2026-12-23T05:00:08.5743329Z 
2026-12-23T05:00:08.5743482Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:00:08.5743681Z 
2026-12-23T05:00:08.5743758Z     Expected: 1200
2026-12-23T05:00:08.5743954Z     Received: "1200"
2026-12-23T05:00:08.5744067Z 
2026-12-23T05:00:08.5744204Z       38 |             const value=field(body,check.path);
2026-12-23T05:00:08.5744818Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:00:08.5745572Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:00:08.5746097Z          |                                                                                             ^
2026-12-23T05:00:08.5746389Z       41 |           }
2026-12-23T05:00:08.5746570Z       42 |         }
2026-12-23T05:00:08.5747256Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:00:08.5748238Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-koNCRN/tests/api.spec.ts:40:93
2026-12-23T05:00:08.5748557Z 
2026-12-23T05:00:08.5749299Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T05:00:08.5749673Z 
2026-12-23T05:00:08.5750019Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:00:08.5750625Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:00:08.5750961Z     Usage:
2026-12-23T05:00:08.5751055Z 
2026-12-23T05:00:08.5751589Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:00:08.5751941Z 
2026-12-23T05:00:08.5752247Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:08.5752474Z 
2026-12-23T05:00:08.5752689Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:00:08.5752878Z 
2026-12-23T05:00:08.5752936Z     Error: API-CONTENT-TYPE
2026-12-23T05:00:08.5753033Z 
2026-12-23T05:00:08.5753113Z     expect(received).toMatch(expected)
2026-12-23T05:00:08.5753216Z 
2026-12-23T05:00:08.5753323Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T05:00:08.5753533Z     Received string:  "application/json-seq"
2026-12-23T05:00:08.5753643Z 
2026-12-23T05:00:08.5753739Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:00:08.5753998Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:00:08.5754350Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:00:08.5754620Z          |                                                 ^
2026-12-23T05:00:08.5754964Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:00:08.5755293Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:00:08.5755557Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:00:08.5755857Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-koNCRN/tests/api.spec.ts:34:49
2026-12-23T05:00:08.5756059Z 
2026-12-23T05:00:08.5756290Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:00:08.5756500Z 
2026-12-23T05:00:08.5756711Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:00:08.5757064Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:00:08.5757281Z     Usage:
2026-12-23T05:00:08.5757354Z 
2026-12-23T05:00:08.5757905Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:00:08.5758288Z 
2026-12-23T05:00:08.5758600Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:08.5758744Z 
2026-12-23T05:00:08.5759060Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T05:00:08.5759322Z 
2026-12-23T05:00:08.5759399Z     Error: API-HEADER X-Stock-Version
2026-12-23T05:00:08.5759501Z 
2026-12-23T05:00:08.5759593Z     expect(received).toContain(expected) // indexOf
2026-12-23T05:00:08.5759719Z 
2026-12-23T05:00:08.5759778Z     Expected substring: "v2"
2026-12-23T05:00:08.5759925Z     Received string:    "v1"
2026-12-23T05:00:08.5760008Z 
2026-12-23T05:00:08.5760183Z       27 |         const headers = r.headers();
2026-12-23T05:00:08.5760399Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:00:08.5760686Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T05:00:08.5760944Z          |                                                                    ^
2026-12-23T05:00:08.5761111Z       30 |         }
2026-12-23T05:00:08.5761347Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T05:00:08.5761613Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:00:08.5761915Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-koNCRN/tests/api.spec.ts:29:68
2026-12-23T05:00:08.5762126Z 
2026-12-23T05:00:08.5762342Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T05:00:08.5762609Z 
2026-12-23T05:00:08.5762890Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:00:08.5763355Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:00:08.5763691Z     Usage:
2026-12-23T05:00:08.5763790Z 
2026-12-23T05:00:08.5764206Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:00:08.5764536Z 
2026-12-23T05:00:08.5764899Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:08.5765137Z 
2026-12-23T05:00:08.5765375Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T05:00:08.5765571Z 
2026-12-23T05:00:08.5765673Z     Error: API-STATUS
2026-12-23T05:00:08.5765791Z 
2026-12-23T05:00:08.5765887Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:00:08.5766019Z 
2026-12-23T05:00:08.5766074Z     Expected: 204
2026-12-23T05:00:08.5766208Z     Received: 200
2026-12-23T05:00:08.5766280Z 
2026-12-23T05:00:08.5766397Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:00:08.5766564Z       24 |         }
2026-12-23T05:00:08.5766854Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:00:08.5767065Z          |                                          ^
2026-12-23T05:00:08.5767379Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:00:08.5767838Z       27 |         const headers = r.headers();
2026-12-23T05:00:08.5768047Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:00:08.5768360Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-koNCRN/tests/api.spec.ts:25:42
2026-12-23T05:00:08.5768559Z 
2026-12-23T05:00:08.5768777Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T05:00:08.5768975Z 
2026-12-23T05:00:08.5769188Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:00:08.5769522Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:00:08.5769727Z     Usage:
2026-12-23T05:00:08.5769792Z 
2026-12-23T05:00:08.5770012Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:00:08.5770212Z 
2026-12-23T05:00:08.5770402Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:08.5770548Z 
2026-12-23T05:00:08.5770751Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T05:00:08.5770938Z 
2026-12-23T05:00:08.5770998Z     Error: API-JSON-PARSE
2026-12-23T05:00:08.5771087Z 
2026-12-23T05:00:08.5771223Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:00:08.5771654Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:00:08.5771979Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:00:08.5772236Z          |                                                           ^
2026-12-23T05:00:08.5772534Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:00:08.5772797Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:00:08.5772997Z       38 |             const value=field(body,check.path);
2026-12-23T05:00:08.5773297Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-koNCRN/tests/api.spec.ts:35:59
2026-12-23T05:00:08.5773659Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-koNCRN/tests/api.spec.ts:35:24
2026-12-23T05:00:08.5773851Z 
2026-12-23T05:00:08.5774082Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T05:00:08.5774279Z 
2026-12-23T05:00:08.5774486Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:00:08.5774906Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:00:08.5775113Z     Usage:
2026-12-23T05:00:08.5775172Z 
2026-12-23T05:00:08.5775398Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:00:08.5775602Z 
2026-12-23T05:00:08.5775807Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:08.5775949Z 
2026-12-23T05:00:08.5776154Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T05:00:08.5776338Z 
2026-12-23T05:00:08.5776390Z     Error: API-STATUS
2026-12-23T05:00:08.5776471Z 
2026-12-23T05:00:08.5776569Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:00:08.5776701Z 
2026-12-23T05:00:08.5776753Z     Expected: 404
2026-12-23T05:00:08.5776869Z     Received: 403
2026-12-23T05:00:08.5776939Z 
2026-12-23T05:00:08.5777047Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:00:08.5786746Z       24 |         }
2026-12-23T05:00:08.5787087Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:00:08.5787416Z          |                                          ^
2026-12-23T05:00:08.5788062Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:00:08.5788460Z       27 |         const headers = r.headers();
2026-12-23T05:00:08.5788789Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:00:08.5789288Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-koNCRN/tests/api.spec.ts:25:42
2026-12-23T05:00:08.5789600Z 
2026-12-23T05:00:08.5790144Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T05:00:08.5790481Z 
2026-12-23T05:00:08.5790807Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:00:08.5791428Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:00:08.5791785Z     Usage:
2026-12-23T05:00:08.5791885Z 
2026-12-23T05:00:08.5792281Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:00:08.5792638Z 
2026-12-23T05:00:08.5792944Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:08.5793183Z 
2026-12-23T05:00:08.5793517Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T05:00:08.5793819Z 
2026-12-23T05:00:08.5793930Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T05:00:08.5794078Z 
2026-12-23T05:00:08.5794211Z     expect(received).toHaveLength(expected)
2026-12-23T05:00:08.5794382Z 
2026-12-23T05:00:08.5794466Z     Expected length: 1
2026-12-23T05:00:08.5794660Z     Received length: 2
2026-12-23T05:00:08.5795028Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T05:00:08.5795309Z 
2026-12-23T05:00:08.5795428Z       40 |         const body=await r.json();
2026-12-23T05:00:08.5795760Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T05:00:08.5796177Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T05:00:08.5796550Z          |                                                   ^
2026-12-23T05:00:08.5797117Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T05:00:08.5797731Z       44 |       });
2026-12-23T05:00:08.5797962Z       45 |     }
2026-12-23T05:00:08.5798371Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-koNCRN/tests/sandbox.spec.ts:42:51
2026-12-23T05:00:08.5798712Z 
2026-12-23T05:00:08.5799041Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:00:08.5799779Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T05:00:08.5800399Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:08.5800632Z 
2026-12-23T05:00:08.5800953Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:00:08.5801520Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T05:00:08.5802099Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:08.5802336Z 
2026-12-23T05:00:08.5802828Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T05:00:08.5803176Z 
2026-12-23T05:00:08.5803501Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:00:08.5804096Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:00:08.5804446Z     Usage:
2026-12-23T05:00:08.5804543Z 
2026-12-23T05:00:08.5804945Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:00:08.5805309Z 
2026-12-23T05:00:08.5805606Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:08.5805835Z 
2026-12-23T05:00:08.5806164Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T05:00:08.5806458Z 
2026-12-23T05:00:08.5806562Z     Error: CRM-RECEIPT-MISSING
2026-12-23T05:00:08.5806697Z 
2026-12-23T05:00:08.5806858Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:00:08.5807049Z 
2026-12-23T05:00:08.5807130Z     - Expected  - 6
2026-12-23T05:00:08.5807319Z     + Received  + 1
2026-12-23T05:00:08.5807422Z 
2026-12-23T05:00:08.5807509Z     - Array [
2026-12-23T05:00:08.5807779Z     -   Object {
2026-12-23T05:00:08.5807995Z     -     "email": "qa@example.invalid",
2026-12-23T05:00:08.5808275Z     -     "message": "Synthetic QA fixture message",
2026-12-23T05:00:08.5808520Z     -   },
2026-12-23T05:00:08.5808679Z     - ]
2026-12-23T05:00:08.5808846Z     + Array []
2026-12-23T05:00:08.5808943Z 
2026-12-23T05:00:08.5809110Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T05:00:08.5809419Z       72 |       const body=await r.json();
2026-12-23T05:00:08.5809964Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T05:00:08.5810490Z          |                                                   ^
2026-12-23T05:00:08.5810741Z       74 |     });
2026-12-23T05:00:08.5810912Z       75 |   });
2026-12-23T05:00:08.5811078Z       76 | }
2026-12-23T05:00:08.5811463Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-koNCRN/tests/sandbox.spec.ts:73:51
2026-12-23T05:00:08.5811950Z 
2026-12-23T05:00:08.5812301Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:00:08.5812902Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T05:00:08.5813516Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:08.5813753Z 
2026-12-23T05:00:08.5814089Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:00:08.5814650Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T05:00:08.5815242Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:08.5815473Z 
2026-12-23T05:00:08.5815845Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T05:00:08.5816205Z 
2026-12-23T05:00:08.5816540Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:00:08.5817104Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:00:08.5817448Z     Usage:
2026-12-23T05:00:08.5817547Z 
2026-12-23T05:00:08.5818029Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:00:08.5818378Z 
2026-12-23T05:00:08.5818682Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:08.5818921Z 
2026-12-23T05:00:08.5818996Z   8 failed
2026-12-23T05:00:08.5819420Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T05:00:08.5820154Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:00:08.5820772Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T05:00:08.5821391Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T05:00:08.5821987Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T05:00:08.5822581Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T05:00:08.5823179Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T05:00:08.5823781Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T05:00:08.5824155Z   8 passed (3.0s)
2026-12-23T05:00:08.9118773Z 
2026-12-23T05:00:08.9125241Z Running 16 tests using 2 workers
2026-12-23T05:00:08.9125523Z 
2026-12-23T05:00:09.2298560Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (31ms)
2026-12-23T05:00:09.2373757Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (29ms)
2026-12-23T05:00:09.2529423Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (18ms)
2026-12-23T05:00:09.2692938Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (11ms)
2026-12-23T05:00:09.2839345Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (29ms)
2026-12-23T05:00:09.2856770Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (6ms)
2026-12-23T05:00:09.2985196Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (11ms)
2026-12-23T05:00:09.3112090Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (7ms)
2026-12-23T05:00:09.6595645Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (281ms)
2026-12-23T05:00:09.6940094Z   ✓  10 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (27ms)
2026-12-23T05:00:09.9442175Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (275ms)
2026-12-23T05:00:10.1019484Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (335ms)
2026-12-23T05:00:11.1245727Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (1.2s)
2026-12-23T05:00:12.8913639Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (2.8s)
2026-12-23T05:00:12.9100060Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (1.8s)
2026-12-23T05:00:13.2092124Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (314ms)
2026-12-23T05:00:13.6564093Z 
2026-12-23T05:00:13.6567921Z 
2026-12-23T05:00:13.6573405Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:00:13.6573735Z 
2026-12-23T05:00:13.6573802Z     Error: API-VALUE items
2026-12-23T05:00:13.6573903Z 
2026-12-23T05:00:13.6574011Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:00:13.6574138Z 
2026-12-23T05:00:13.6574200Z     - Expected  - 1
2026-12-23T05:00:13.6574326Z     + Received  + 1
2026-12-23T05:00:13.6574399Z 
2026-12-23T05:00:13.6574492Z       Array [
2026-12-23T05:00:13.6574675Z         Object {
2026-12-23T05:00:13.6574865Z           "page": 2,
2026-12-23T05:00:13.6575063Z     -     "sku": "T44",
2026-12-23T05:00:13.6575255Z     +     "sku": "T43",
2026-12-23T05:00:13.6575419Z         },
2026-12-23T05:00:13.6575535Z       ]
2026-12-23T05:00:13.6575596Z 
2026-12-23T05:00:13.6575693Z       38 |             const value=field(body,check.path);
2026-12-23T05:00:13.6576099Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:00:13.6576577Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:00:13.6577026Z          |                                                                                             ^
2026-12-23T05:00:13.6577221Z       41 |           }
2026-12-23T05:00:13.6577341Z       42 |         }
2026-12-23T05:00:13.6577968Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:00:13.6578669Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-koNCRN/tests/api.spec.ts:40:93
2026-12-23T05:00:13.6578923Z 
2026-12-23T05:00:13.6579320Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:00:13.6579710Z 
2026-12-23T05:00:13.6580062Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:00:13.6580664Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:00:13.6581029Z     Usage:
2026-12-23T05:00:13.6581136Z 
2026-12-23T05:00:13.6581519Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:00:13.6581850Z 
2026-12-23T05:00:13.6582154Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:00:13.6582408Z 
2026-12-23T05:00:13.6582482Z   1 failed
2026-12-23T05:00:13.6582945Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:00:13.6583346Z   15 passed (4.5s)
2026-12-23T05:00:13.6700490Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T05:00:13.7760291Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T05:00:13.7760586Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T05:00:13.7789116Z shell: /usr/bin/bash -e {0}
2026-12-23T05:00:13.7789256Z ##[endgroup]
2026-12-23T05:00:13.9230261Z TAP version 13
2026-12-23T05:00:13.9477093Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T05:00:13.9479798Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T05:00:13.9480041Z   ---
2026-12-23T05:00:13.9480248Z   duration_ms: 0.572586
2026-12-23T05:00:13.9480462Z   type: 'test'
2026-12-23T05:00:13.9480649Z   ...
2026-12-23T05:00:13.9482969Z # Subtest: API-VALUE price
2026-12-23T05:00:13.9484354Z ok 2 - API-VALUE price
2026-12-23T05:00:13.9484564Z   ---
2026-12-23T05:00:13.9484778Z   duration_ms: 0.215274
2026-12-23T05:00:13.9484984Z   type: 'test'
2026-12-23T05:00:13.9485162Z   ...
2026-12-23T05:00:13.9485350Z # Subtest: ECONNREFUSED
2026-12-23T05:00:13.9486886Z ok 3 - ECONNREFUSED
2026-12-23T05:00:13.9487354Z   ---
2026-12-23T05:00:13.9487744Z   duration_ms: 0.053097
2026-12-23T05:00:13.9487969Z   type: 'test'
2026-12-23T05:00:13.9488149Z   ...
2026-12-23T05:00:13.9488400Z # Subtest: strict mode violation
2026-12-23T05:00:13.9489071Z ok 4 - strict mode violation
2026-12-23T05:00:13.9497325Z   ---
2026-12-23T05:00:13.9497520Z   duration_ms: 0.498748
2026-12-23T05:00:13.9497856Z   type: 'test'
2026-12-23T05:00:13.9498035Z   ...
2026-12-23T05:00:13.9498225Z # Subtest: arbitrary failure
2026-12-23T05:00:13.9498457Z ok 5 - arbitrary failure
2026-12-23T05:00:13.9498642Z   ---
2026-12-23T05:00:13.9498812Z   duration_ms: 0.188976
2026-12-23T05:00:13.9499001Z   type: 'test'
2026-12-23T05:00:13.9499173Z   ...
2026-12-23T05:00:13.9499362Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T05:00:13.9499567Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T05:00:13.9499742Z   ---
2026-12-23T05:00:13.9499855Z   duration_ms: 0.076962
2026-12-23T05:00:13.9499979Z   type: 'test'
2026-12-23T05:00:13.9500086Z   ...
2026-12-23T05:00:13.9500315Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:00:13.9500641Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:00:13.9501085Z   ---
2026-12-23T05:00:13.9501193Z   duration_ms: 0.57561
2026-12-23T05:00:13.9501321Z   type: 'test'
2026-12-23T05:00:13.9501428Z   ...
2026-12-23T05:00:13.9546451Z 1..7
2026-12-23T05:00:13.9546566Z # tests 7
2026-12-23T05:00:13.9546742Z # suites 0
2026-12-23T05:00:13.9546927Z # pass 7
2026-12-23T05:00:13.9547252Z # fail 0
2026-12-23T05:00:13.9547476Z # cancelled 0
2026-12-23T05:00:13.9547856Z # skipped 0
2026-12-23T05:00:13.9548038Z # todo 0
2026-12-23T05:00:13.9548243Z # duration_ms 38.22313
2026-12-23T05:00:14.0153574Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T05:00:14.0153867Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T05:00:14.0185155Z shell: /usr/bin/bash -e {0}
2026-12-23T05:00:14.0185361Z ##[endgroup]
2026-12-23T05:00:14.1629025Z TAP version 13
2026-12-23T05:00:15.0282071Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T05:00:15.0282619Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T05:00:15.0283785Z   ---
2026-12-23T05:00:15.0284053Z   duration_ms: 634.269918
2026-12-23T05:00:15.0284273Z   type: 'test'
2026-12-23T05:00:15.0284446Z   ...
2026-12-23T05:00:15.1306275Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T05:00:15.1308592Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T05:00:15.1308924Z   ---
2026-12-23T05:00:15.1309155Z   duration_ms: 103.135214
2026-12-23T05:00:15.1309416Z   type: 'test'
2026-12-23T05:00:15.1309629Z   ...
2026-12-23T05:00:15.2514729Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:00:15.2528641Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:00:15.2528868Z   ---
2026-12-23T05:00:15.2529004Z   duration_ms: 120.961421
2026-12-23T05:00:15.2529141Z   type: 'test'
2026-12-23T05:00:15.2529251Z   ...
2026-12-23T05:00:15.3447216Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:00:15.3448789Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:00:15.3449089Z   ---
2026-12-23T05:00:15.3449350Z   duration_ms: 93.119597
2026-12-23T05:00:15.3449646Z   type: 'test'
2026-12-23T05:00:15.3449894Z   ...
2026-12-23T05:00:15.4450024Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T05:00:15.4450873Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T05:00:15.4451412Z   ---
2026-12-23T05:00:15.4451774Z   duration_ms: 100.4363
2026-12-23T05:00:15.4452096Z   type: 'test'
2026-12-23T05:00:15.4452397Z   ...
2026-12-23T05:00:15.4619598Z 1..5
2026-12-23T05:00:15.4619820Z # tests 5
2026-12-23T05:00:15.4620011Z # suites 0
2026-12-23T05:00:15.4620196Z # pass 5
2026-12-23T05:00:15.4620375Z # fail 0
2026-12-23T05:00:15.4620556Z # cancelled 0
2026-12-23T05:00:15.4620754Z # skipped 0
2026-12-23T05:00:15.4620928Z # todo 0
2026-12-23T05:00:15.4621159Z # duration_ms 1305.62065
2026-12-23T05:00:15.4687266Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T05:00:15.4687895Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T05:00:15.4718005Z shell: /usr/bin/bash -e {0}
2026-12-23T05:00:15.4718160Z ##[endgroup]
2026-12-23T05:00:15.5018836Z TAP version 13
2026-12-23T05:00:15.7849217Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T05:00:15.7869681Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T05:00:15.7869903Z   ---
2026-12-23T05:00:15.7870042Z   duration_ms: 1.047051
2026-12-23T05:00:15.7870177Z   type: 'test'
2026-12-23T05:00:15.7870288Z   ...
2026-12-23T05:00:15.7870433Z # Subtest: rejects foreign run and site
2026-12-23T05:00:15.7870618Z ok 2 - rejects foreign run and site
2026-12-23T05:00:15.7870757Z   ---
2026-12-23T05:00:15.7870931Z   duration_ms: 0.191498
2026-12-23T05:00:15.7871130Z   type: 'test'
2026-12-23T05:00:15.7871300Z   ...
2026-12-23T05:00:15.7872060Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T05:00:15.7872481Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T05:00:15.7872756Z   ---
2026-12-23T05:00:15.7872937Z   duration_ms: 0.108367
2026-12-23T05:00:15.7873130Z   type: 'test'
2026-12-23T05:00:15.7873297Z   ...
2026-12-23T05:00:15.9869017Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T05:00:15.9870073Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T05:00:15.9870632Z   ---
2026-12-23T05:00:15.9870841Z   duration_ms: 206.936597
2026-12-23T05:00:15.9871046Z   type: 'test'
2026-12-23T05:00:15.9871219Z   ...
2026-12-23T05:00:16.0021277Z 1..4
2026-12-23T05:00:16.0021494Z # tests 4
2026-12-23T05:00:16.0021677Z # suites 0
2026-12-23T05:00:16.0021864Z # pass 4
2026-12-23T05:00:16.0022033Z # fail 0
2026-12-23T05:00:16.0022205Z # cancelled 0
2026-12-23T05:00:16.0022406Z # skipped 0
2026-12-23T05:00:16.0022637Z # todo 0
2026-12-23T05:00:16.0022924Z # duration_ms 506.834626
2026-12-23T05:00:16.0088741Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T05:00:16.0089055Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T05:00:16.0117950Z shell: /usr/bin/bash -e {0}
2026-12-23T05:00:16.0118155Z ##[endgroup]
2026-12-23T05:00:16.0415812Z TAP version 13
2026-12-23T05:00:16.6944540Z # Subtest: Chromium axe and keyboard clean
2026-12-23T05:00:16.6949285Z ok 1 - Chromium axe and keyboard clean
2026-12-23T05:00:16.6949968Z   ---
2026-12-23T05:00:16.6950152Z   duration_ms: 374.914211
2026-12-23T05:00:16.6950292Z   type: 'test'
2026-12-23T05:00:16.6950480Z   ...
2026-12-23T05:00:17.0144676Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T05:00:17.0148403Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T05:00:17.0148686Z   ---
2026-12-23T05:00:17.0148886Z   duration_ms: 320.342758
2026-12-23T05:00:17.0149101Z   type: 'test'
2026-12-23T05:00:17.0149278Z   ...
2026-12-23T05:00:17.0317865Z 1..2
2026-12-23T05:00:17.0318420Z # tests 2
2026-12-23T05:00:17.0328241Z # suites 0
2026-12-23T05:00:17.0329588Z # pass 2
2026-12-23T05:00:17.0329796Z # fail 0
2026-12-23T05:00:17.0329999Z # cancelled 0
2026-12-23T05:00:17.0330201Z # skipped 0
2026-12-23T05:00:17.0330343Z # todo 0
2026-12-23T05:00:17.0330480Z # duration_ms 996.76957
2026-12-23T05:00:17.0426142Z Post job cleanup.
2026-12-23T05:00:17.1149084Z (node:8383) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:00:17.1149529Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:00:17.1263066Z Post job cleanup.
2026-12-23T05:00:17.1845712Z [command]/usr/bin/git version
2026-12-23T05:00:17.1876327Z git version 2.56.1
2026-12-23T05:00:17.1900736Z Temporarily overriding HOME='/home/runner/work/_temp/830e4f6b-f4f1-4c02-97d7-c1942d40710d' before making global git config changes
2026-12-23T05:00:17.1901612Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:00:17.1903527Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:00:17.1936410Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:00:17.1962483Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:00:17.2203251Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:00:17.2242477Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:00:17.2504475Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:00:17.2543490Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:00:17.2884525Z Cleaning up orphan processes
2026-12-23T05:00:17.3166863Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
