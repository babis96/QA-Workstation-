2026-12-23T04:58:00.7295332Z Current runner version: '2.338.2'
2026-12-23T04:58:00.7313854Z ##[group]Runner Image Provisioner
2026-12-23T04:58:00.7314405Z Hosted Compute Agent
2026-12-23T04:58:00.7314863Z Version: 20261207.648
2026-12-23T04:58:00.7315289Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T04:58:00.7315760Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T04:58:00.7316185Z Worker ID: {c5a7e931-c38a-43f1-80c3-e00f22805536}
2026-12-23T04:58:00.7316625Z Region: westcentralus
2026-12-23T04:58:00.7317054Z Cloud: Azure
2026-12-23T04:58:00.7317428Z ##[endgroup]
2026-12-23T04:58:00.7318256Z ##[group]Operating System
2026-12-23T04:58:00.7318641Z Ubuntu
2026-12-23T04:58:00.7318992Z 26.04.1
2026-12-23T04:58:00.7319375Z LTS
2026-12-23T04:58:00.7319730Z ##[endgroup]
2026-12-23T04:58:00.7320481Z ##[group]Runner Image
2026-12-23T04:58:00.7320901Z Image: ubuntu-26.04
2026-12-23T04:58:00.7321285Z Version: 20261214.36.1
2026-12-23T04:58:00.7322099Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T04:58:00.7322965Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T04:58:00.7323588Z ##[endgroup]
2026-12-23T04:58:00.7324273Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T04:58:00.7325696Z Contents: read
2026-12-23T04:58:00.7326059Z Metadata: read
2026-12-23T04:58:00.7326455Z ##[endgroup]
2026-12-23T04:58:00.7327804Z Secret source: Actions
2026-12-23T04:58:00.7328388Z Cache mode: write
2026-12-23T04:58:00.7328887Z Prepare workflow directory
2026-12-23T04:58:00.7537698Z Prepare all required actions
2026-12-23T04:58:00.7582900Z Getting action download info
2026-12-23T04:58:01.1195480Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T04:58:01.2060243Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T04:58:01.3017485Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T04:58:01.4545564Z Complete job name: dashboard
2026-12-23T04:58:01.5139059Z ##[group]Run actions/checkout@v4
2026-12-23T04:58:01.5139511Z with:
2026-12-23T04:58:01.5139768Z   persist-credentials: false
2026-12-23T04:58:01.5140330Z   repository: babis96/QA-Workstation-
2026-12-23T04:58:01.5142588Z   token: ***
2026-12-23T04:58:01.5142838Z   ssh-strict: true
2026-12-23T04:58:01.5143095Z   ssh-user: git
2026-12-23T04:58:01.5143340Z   clean: true
2026-12-23T04:58:01.5143600Z   sparse-checkout-cone-mode: true
2026-12-23T04:58:01.5143903Z   fetch-depth: 1
2026-12-23T04:58:01.5144152Z   fetch-tags: false
2026-12-23T04:58:01.5144409Z   show-progress: true
2026-12-23T04:58:01.5144669Z   lfs: false
2026-12-23T04:58:01.5144909Z   submodules: false
2026-12-23T04:58:01.5145189Z   set-safe-directory: true
2026-12-23T04:58:01.5145480Z   allow-unsafe-pr-checkout: false
2026-12-23T04:58:01.5145873Z ##[endgroup]
2026-12-23T04:58:01.5857240Z Syncing repository: babis96/QA-Workstation-
2026-12-23T04:58:01.5859034Z ##[group]Getting Git version info
2026-12-23T04:58:01.5859765Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:58:01.5860832Z [command]/usr/bin/git version
2026-12-23T04:58:01.5861267Z git version 2.56.1
2026-12-23T04:58:01.5872592Z ##[endgroup]
2026-12-23T04:58:01.5884855Z Temporarily overriding HOME='/home/runner/work/_temp/550a3c2a-cae5-47ac-8c06-434554fd256f' before making global git config changes
2026-12-23T04:58:01.5886122Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:58:01.5889282Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:58:01.5948062Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:58:01.5951151Z ##[group]Initializing the repository
2026-12-23T04:58:01.5956207Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:58:01.6038697Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T04:58:01.6039701Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T04:58:01.6040567Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T04:58:01.6040977Z hint: call:
2026-12-23T04:58:01.6041624Z hint:
2026-12-23T04:58:01.6041957Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T04:58:01.6042304Z hint:
2026-12-23T04:58:01.6042625Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T04:58:01.6043142Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T04:58:01.6043549Z hint:
2026-12-23T04:58:01.6043782Z hint: 	git branch -m <name>
2026-12-23T04:58:01.6044050Z hint:
2026-12-23T04:58:01.6044402Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T04:58:01.6060166Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T04:58:01.6071386Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T04:58:01.6125616Z ##[endgroup]
2026-12-23T04:58:01.6126367Z ##[group]Disabling automatic garbage collection
2026-12-23T04:58:01.6130137Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T04:58:01.6166777Z ##[endgroup]
2026-12-23T04:58:01.6167507Z ##[group]Setting up auth
2026-12-23T04:58:01.6173433Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:58:01.6205037Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:58:01.6609214Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:58:01.6637882Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:58:01.6865766Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:58:01.6896140Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:58:01.7129599Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T04:58:01.7171108Z ##[endgroup]
2026-12-23T04:58:01.7177524Z ##[group]Fetching the repository
2026-12-23T04:58:01.7178461Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +cccd31170dba175077935ecabed4f1eb1e4e3193:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:58:02.2303345Z From https://github.com/babis96/QA-Workstation-
2026-12-23T04:58:02.2304505Z  * [new ref]         cccd31170dba175077935ecabed4f1eb1e4e3193 -> origin/design/qa-competitive-advantage
2026-12-23T04:58:02.2306984Z ##[endgroup]
2026-12-23T04:58:02.2307861Z ##[group]Determining the checkout info
2026-12-23T04:58:02.2309178Z ##[endgroup]
2026-12-23T04:58:02.2315067Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T04:58:02.2361306Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T04:58:02.2389048Z ##[group]Checking out the ref
2026-12-23T04:58:02.2393627Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:58:02.2732431Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T04:58:02.2733670Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T04:58:02.2741132Z ##[endgroup]
2026-12-23T04:58:02.2782689Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T04:58:02.2807008Z cccd31170dba175077935ecabed4f1eb1e4e3193
2026-12-23T04:58:02.2815343Z ##[group]Removing auth
2026-12-23T04:58:02.2818456Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:58:02.2845319Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:58:02.3077798Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:58:02.3099451Z http.https://github.com/.extraheader
2026-12-23T04:58:02.3105093Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T04:58:02.3136040Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:58:02.3360726Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:58:02.3388034Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:58:02.3610702Z ##[endgroup]
2026-12-23T04:58:02.3890783Z ##[group]Run actions/setup-node@v4
2026-12-23T04:58:02.3891155Z with:
2026-12-23T04:58:02.3891409Z   node-version: 22
2026-12-23T04:58:02.3891684Z   always-auth: false
2026-12-23T04:58:02.3891966Z   check-latest: false
2026-12-23T04:58:02.3894511Z   token: ***
2026-12-23T04:58:02.3894800Z ##[endgroup]
2026-12-23T04:58:02.4910781Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T04:58:02.4914107Z (node:2748) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:58:02.4914812Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:58:02.4916036Z ##[group]Environment details
2026-12-23T04:58:02.7725052Z node: v22.24.0
2026-12-23T04:58:02.7725883Z npm: 10.9.9
2026-12-23T04:58:02.7726578Z yarn: 1.22.22
2026-12-23T04:58:02.7728500Z ##[endgroup]
2026-12-23T04:58:02.7882775Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T04:58:02.7884371Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T04:58:02.7925959Z shell: /usr/bin/bash -e {0}
2026-12-23T04:58:02.7926781Z ##[endgroup]
2026-12-23T04:58:02.8308402Z TAP version 13
2026-12-23T04:58:03.0148044Z # Subtest: missing approval never reports coverage
2026-12-23T04:58:03.0150268Z ok 1 - missing approval never reports coverage
2026-12-23T04:58:03.0151710Z   ---
2026-12-23T04:58:03.0152746Z   duration_ms: 32.707755
2026-12-23T04:58:03.0153796Z   type: 'test'
2026-12-23T04:58:03.0154758Z   ...
2026-12-23T04:58:03.0156262Z # Subtest: approved scope retains missing requirements
2026-12-23T04:58:03.0158001Z ok 2 - approved scope retains missing requirements
2026-12-23T04:58:03.0159349Z   ---
2026-12-23T04:58:03.0160462Z   duration_ms: 33.114228
2026-12-23T04:58:03.0161520Z   type: 'test'
2026-12-23T04:58:03.0162505Z   ...
2026-12-23T04:58:03.0163705Z # Subtest: wrong run fails closed
2026-12-23T04:58:03.0164986Z ok 3 - wrong run fails closed
2026-12-23T04:58:03.0166394Z   ---
2026-12-23T04:58:03.0167299Z   duration_ms: 30.298757
2026-12-23T04:58:03.0168344Z   type: 'test'
2026-12-23T04:58:03.0169239Z   ...
2026-12-23T04:58:03.0170813Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:58:03.0172351Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:58:03.0173819Z   ---
2026-12-23T04:58:03.0174816Z   duration_ms: 29.793626
2026-12-23T04:58:03.0175884Z   type: 'test'
2026-12-23T04:58:03.0176854Z   ...
2026-12-23T04:58:03.0177874Z # Subtest: out of scope fails closed
2026-12-23T04:58:03.0179273Z ok 5 - out of scope fails closed
2026-12-23T04:58:03.0180554Z   ---
2026-12-23T04:58:03.0181435Z   duration_ms: 28.998971
2026-12-23T04:58:03.0182517Z   type: 'test'
2026-12-23T04:58:03.0183458Z   ...
2026-12-23T04:58:03.0229483Z 1..5
2026-12-23T04:58:03.0230415Z # tests 5
2026-12-23T04:58:03.0231687Z # suites 0
2026-12-23T04:58:03.0232262Z # pass 5
2026-12-23T04:58:03.0232806Z # fail 0
2026-12-23T04:58:03.0233363Z # cancelled 0
2026-12-23T04:58:03.0233944Z # skipped 0
2026-12-23T04:58:03.0234485Z # todo 0
2026-12-23T04:58:03.0235056Z # duration_ms 200.946576
2026-12-23T04:58:03.0337562Z ##[group]Run npm ci --ignore-scripts
2026-12-23T04:58:03.0338380Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T04:58:03.0372007Z shell: /usr/bin/bash -e {0}
2026-12-23T04:58:03.0372658Z ##[endgroup]
2026-12-23T04:58:03.7670762Z 
2026-12-23T04:58:03.7672170Z added 5 packages, and audited 6 packages in 686ms
2026-12-23T04:58:03.7676181Z 
2026-12-23T04:58:03.7676805Z found 0 vulnerabilities
2026-12-23T04:58:03.8074742Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T04:58:03.8075944Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T04:58:03.8111117Z shell: /usr/bin/bash -e {0}
2026-12-23T04:58:03.8111765Z ##[endgroup]
2026-12-23T04:58:04.3068924Z Installing dependencies...
2026-12-23T04:58:04.3142364Z Switching to root user to install dependencies...
2026-12-23T04:58:04.4322278Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:58:04.4653998Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T04:58:04.4875839Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T04:58:04.4962341Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T04:58:04.5046487Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T04:58:04.5289237Z Get:8 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T04:58:04.8213990Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T04:58:05.2374930Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T04:58:05.6862781Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T04:58:09.1688225Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T04:58:09.2055879Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T04:58:09.2443725Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T04:58:09.2548402Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T04:58:11.5967982Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T04:58:12.0858064Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T04:58:12.1948491Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T04:58:12.2073352Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T04:58:15.0498258Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T04:58:15.6640364Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T04:58:16.3283493Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T04:58:16.3324046Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T04:58:16.3397284Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T04:58:16.3428198Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T04:58:18.6236451Z Fetched 6229 kB in 12s (520 kB/s)
2026-12-23T04:58:19.2598585Z Reading package lists...
2026-12-23T04:58:19.2853661Z Reading package lists...
2026-12-23T04:58:19.4712441Z Building dependency tree...
2026-12-23T04:58:19.4718542Z Reading state information...
2026-12-23T04:58:19.5071777Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T04:58:19.5072279Z libasound2t64 set to manually installed.
2026-12-23T04:58:19.5072698Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:58:19.5073116Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T04:58:19.5073549Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:58:19.5073954Z libatk1.0-0t64 set to manually installed.
2026-12-23T04:58:19.5074343Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:58:19.5075371Z libatspi2.0-0t64 set to manually installed.
2026-12-23T04:58:19.5075729Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T04:58:19.5076062Z libcairo2 set to manually installed.
2026-12-23T04:58:19.5076433Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T04:58:19.5076799Z libcups2t64 set to manually installed.
2026-12-23T04:58:19.5077166Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T04:58:19.5077512Z libdbus-1-3 set to manually installed.
2026-12-23T04:58:19.5077889Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T04:58:19.5078243Z libdrm2 set to manually installed.
2026-12-23T04:58:19.5078597Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T04:58:19.5078952Z libgbm1 set to manually installed.
2026-12-23T04:58:19.5079314Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T04:58:19.5079688Z libglib2.0-0t64 set to manually installed.
2026-12-23T04:58:19.5080217Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T04:58:19.5080560Z libnspr4 set to manually installed.
2026-12-23T04:58:19.5080909Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T04:58:19.5081240Z libnss3 set to manually installed.
2026-12-23T04:58:19.5081596Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T04:58:19.5081930Z libx11-6 set to manually installed.
2026-12-23T04:58:19.5082272Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T04:58:19.5082666Z libxcb1 set to manually installed.
2026-12-23T04:58:19.5083027Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T04:58:19.5083395Z libxcomposite1 set to manually installed.
2026-12-23T04:58:19.5083744Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T04:58:19.5084074Z libxdamage1 set to manually installed.
2026-12-23T04:58:19.5084427Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T04:58:19.5084765Z libxext6 set to manually installed.
2026-12-23T04:58:19.5085108Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T04:58:19.5085448Z libxfixes3 set to manually installed.
2026-12-23T04:58:19.5085787Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T04:58:19.5086136Z libxkbcommon0 set to manually installed.
2026-12-23T04:58:19.5086492Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T04:58:19.5086831Z libxrandr2 set to manually installed.
2026-12-23T04:58:19.5087180Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T04:58:19.5087614Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T04:58:19.5088085Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T04:58:19.5088463Z libfontconfig1 set to manually installed.
2026-12-23T04:58:19.5088866Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T04:58:19.5089249Z libfreetype6 set to manually installed.
2026-12-23T04:58:19.5089637Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T04:58:19.5090134Z fonts-liberation set to manually installed.
2026-12-23T04:58:19.5669857Z Solving dependencies...
2026-12-23T04:58:19.6500532Z The following additional packages will be installed:
2026-12-23T04:58:19.6506822Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T04:58:19.6515240Z Recommended packages:
2026-12-23T04:58:19.6515520Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T04:58:19.6722882Z The following NEW packages will be installed:
2026-12-23T04:58:19.6723252Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T04:58:19.6733225Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T04:58:19.6733547Z   xfonts-utils
2026-12-23T04:58:19.6742239Z The following packages will be upgraded:
2026-12-23T04:58:19.6748239Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T04:58:19.6981469Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:58:19.6981897Z Need to get 22.2 MB of archives.
2026-12-23T04:58:19.6982280Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T04:58:19.6982733Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:58:19.7512463Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T04:58:20.3797126Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T04:58:21.1400524Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T04:58:21.1699243Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T04:58:21.7099112Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T04:58:22.8300738Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T04:58:22.8500554Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T04:58:22.8700776Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T04:58:22.9201447Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T04:58:23.0201549Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T04:58:23.0401357Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T04:58:23.1101951Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T04:58:23.4021957Z Fetched 22.2 MB in 3s (6420 kB/s)
2026-12-23T04:58:23.4250643Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T04:58:23.4453204Z (Reading database ... 
2026-12-23T04:58:23.4453676Z (Reading database ... 5%
2026-12-23T04:58:23.4454075Z (Reading database ... 10%
2026-12-23T04:58:23.4454519Z (Reading database ... 15%
2026-12-23T04:58:23.4454850Z (Reading database ... 20%
2026-12-23T04:58:23.4455184Z (Reading database ... 25%
2026-12-23T04:58:23.4455605Z (Reading database ... 30%
2026-12-23T04:58:23.4456087Z (Reading database ... 35%
2026-12-23T04:58:23.4456425Z (Reading database ... 40%
2026-12-23T04:58:23.4456757Z (Reading database ... 45%
2026-12-23T04:58:23.4457090Z (Reading database ... 50%
2026-12-23T04:58:23.4643936Z (Reading database ... 55%
2026-12-23T04:58:23.4987972Z (Reading database ... 60%
2026-12-23T04:58:23.5195161Z (Reading database ... 65%
2026-12-23T04:58:23.5385951Z (Reading database ... 70%
2026-12-23T04:58:23.5580604Z (Reading database ... 75%
2026-12-23T04:58:23.6132654Z (Reading database ... 80%
2026-12-23T04:58:23.6542399Z (Reading database ... 85%
2026-12-23T04:58:23.6861998Z (Reading database ... 90%
2026-12-23T04:58:23.7383520Z (Reading database ... 95%
2026-12-23T04:58:23.7384281Z (Reading database ... 100%
2026-12-23T04:58:23.7384692Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T04:58:23.7425091Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T04:58:23.7598737Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:58:23.8989384Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T04:58:23.9165513Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T04:58:23.9191092Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:58:24.0386529Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T04:58:24.0510740Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T04:58:24.0520778Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:58:24.0772329Z Selecting previously unselected package fonts-unifont.
2026-12-23T04:58:24.0890380Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T04:58:24.0898777Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:58:24.3001076Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T04:58:24.3121534Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T04:58:24.3319863Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:58:24.5132159Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:58:24.5171352Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:58:24.5550195Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:58:24.5573126Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:58:24.6172398Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:58:24.6198941Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:58:24.6502038Z Selecting previously unselected package xfonts-encodings.
2026-12-23T04:58:24.6619677Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T04:58:24.6632631Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:58:24.6976977Z Selecting previously unselected package xfonts-utils.
2026-12-23T04:58:24.7095953Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T04:58:24.7105176Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:58:24.7524059Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T04:58:24.7641817Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T04:58:24.7654520Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:58:24.8212034Z Selecting previously unselected package xfonts-scalable.
2026-12-23T04:58:24.8332568Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T04:58:24.8342477Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:58:24.8901540Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:58:24.8926140Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:58:24.9068950Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:58:24.9093754Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:58:24.9121978Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:58:24.9147589Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:58:24.9207055Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T04:58:24.9224402Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:58:24.9250547Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:58:24.9273945Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:58:24.9294553Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:58:24.9358712Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:58:24.9754383Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:58:25.0107378Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:58:25.2012911Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:58:25.2037410Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:58:25.2052887Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:58:25.7754361Z 
2026-12-23T04:58:25.7771753Z Running kernel seems to be up-to-date.
2026-12-23T04:58:25.7771963Z 
2026-12-23T04:58:25.7772375Z Restarting services...
2026-12-23T04:58:25.7836444Z 
2026-12-23T04:58:25.7836690Z Service restarts being deferred:
2026-12-23T04:58:25.7839043Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:58:25.7839193Z 
2026-12-23T04:58:25.7840054Z No containers need to be restarted.
2026-12-23T04:58:25.7840255Z 
2026-12-23T04:58:25.7840424Z No user sessions are running outdated binaries.
2026-12-23T04:58:25.7840619Z 
2026-12-23T04:58:25.7840868Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:58:26.6819628Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T04:58:27.0366359Z |                                                                                |   0% of 207.9 MiB
2026-12-23T04:58:27.2212412Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T04:58:27.2933618Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T04:58:27.3314490Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T04:58:27.3699592Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T04:58:27.4098737Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T04:58:27.4461544Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T04:58:27.4819300Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T04:58:27.5185049Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T04:58:27.5612304Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T04:58:27.6019190Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T04:58:29.4283501Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T04:58:29.4286774Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T04:58:29.7869601Z |                                                                                |   0% of 2.2 MiB
2026-12-23T04:58:29.8378546Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T04:58:29.8800765Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T04:58:29.8942096Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T04:58:29.9037219Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T04:58:29.9123335Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T04:58:29.9487255Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T04:58:29.9552424Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T04:58:29.9608409Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T04:58:29.9668451Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T04:58:29.9701102Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T04:58:30.0105363Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T04:58:30.0107860Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T04:58:30.3498521Z |                                                                                |   0% of 131.6 MiB
2026-12-23T04:58:30.4919571Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T04:58:30.5315918Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T04:58:30.5633243Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T04:58:30.5922223Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T04:58:30.6175560Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T04:58:30.6405148Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T04:58:30.6722296Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T04:58:30.7022747Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T04:58:30.7383463Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T04:58:30.7689485Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T04:58:32.0834287Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T04:58:32.1070068Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T04:58:32.1070403Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T04:58:32.1105503Z shell: /usr/bin/bash -e {0}
2026-12-23T04:58:32.1105670Z ##[endgroup]
2026-12-23T04:58:32.1323488Z Reading package lists...
2026-12-23T04:58:32.3182971Z Building dependency tree...
2026-12-23T04:58:32.3189008Z Reading state information...
2026-12-23T04:58:32.4071349Z Solving dependencies...
2026-12-23T04:58:32.4844958Z The following additional packages will be installed:
2026-12-23T04:58:32.4852187Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T04:58:32.4860914Z Suggested packages:
2026-12-23T04:58:32.4861346Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T04:58:32.4861781Z   fonts-arphic-uming fonts-nanum
2026-12-23T04:58:32.5013372Z The following NEW packages will be installed:
2026-12-23T04:58:32.5017248Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T04:58:32.5212433Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:58:32.5212696Z Need to get 3607 kB of archives.
2026-12-23T04:58:32.5212949Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T04:58:32.5213249Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:58:32.5831302Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T04:58:32.8118775Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T04:58:32.8318357Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T04:58:32.9219209Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T04:58:33.1407021Z Fetched 3607 kB in 0s (8519 kB/s)
2026-12-23T04:58:33.1605968Z Selecting previously unselected package poppler-data.
2026-12-23T04:58:33.1654621Z (Reading database ... 
2026-12-23T04:58:33.1654917Z (Reading database ... 5%
2026-12-23T04:58:33.1655169Z (Reading database ... 10%
2026-12-23T04:58:33.1655410Z (Reading database ... 15%
2026-12-23T04:58:33.1655648Z (Reading database ... 20%
2026-12-23T04:58:33.1655885Z (Reading database ... 25%
2026-12-23T04:58:33.1656116Z (Reading database ... 30%
2026-12-23T04:58:33.1656356Z (Reading database ... 35%
2026-12-23T04:58:33.1656589Z (Reading database ... 40%
2026-12-23T04:58:33.1656822Z (Reading database ... 45%
2026-12-23T04:58:33.1657055Z (Reading database ... 50%
2026-12-23T04:58:33.1673765Z (Reading database ... 55%
2026-12-23T04:58:33.1768672Z (Reading database ... 60%
2026-12-23T04:58:33.1787173Z (Reading database ... 65%
2026-12-23T04:58:33.1803809Z (Reading database ... 70%
2026-12-23T04:58:33.1820907Z (Reading database ... 75%
2026-12-23T04:58:33.1866306Z (Reading database ... 80%
2026-12-23T04:58:33.1994261Z (Reading database ... 85%
2026-12-23T04:58:33.2172342Z (Reading database ... 90%
2026-12-23T04:58:33.2257598Z (Reading database ... 95%
2026-12-23T04:58:33.2257895Z (Reading database ... 100%
2026-12-23T04:58:33.2258302Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T04:58:33.2296783Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T04:58:33.2360312Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T04:58:33.3637474Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T04:58:33.3764606Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T04:58:33.3779329Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:58:33.4040896Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T04:58:33.4157104Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:58:33.4167089Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:58:33.4911935Z Selecting previously unselected package poppler-utils.
2026-12-23T04:58:33.5028674Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:58:33.5036568Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:58:33.5561678Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:58:33.5681992Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T04:58:33.6772764Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:58:33.7519263Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:58:33.7733830Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:58:33.8640422Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:58:33.8660520Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:58:33.8673176Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:58:34.2835758Z 
2026-12-23T04:58:34.2836390Z Running kernel seems to be up-to-date.
2026-12-23T04:58:34.2836645Z 
2026-12-23T04:58:34.2836752Z Restarting services...
2026-12-23T04:58:34.2898835Z 
2026-12-23T04:58:34.2899116Z Service restarts being deferred:
2026-12-23T04:58:34.2899521Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:58:34.2899802Z 
2026-12-23T04:58:34.2900149Z No containers need to be restarted.
2026-12-23T04:58:34.2900355Z 
2026-12-23T04:58:34.2900624Z No user sessions are running outdated binaries.
2026-12-23T04:58:34.2900815Z 
2026-12-23T04:58:34.2901304Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:58:35.1045717Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T04:58:35.1046086Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T04:58:35.1080502Z shell: /usr/bin/bash -e {0}
2026-12-23T04:58:35.1080660Z env:
2026-12-23T04:58:35.1080828Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T04:58:35.1081036Z ##[endgroup]
2026-12-23T04:58:35.1432824Z TAP version 13
2026-12-23T04:58:35.7004336Z # Subtest: Chromium renders approved coverage
2026-12-23T04:58:35.7020618Z ok 1 - Chromium renders approved coverage
2026-12-23T04:58:35.7020934Z   ---
2026-12-23T04:58:35.7021221Z   duration_ms: 245.246803
2026-12-23T04:58:35.7021572Z   type: 'test'
2026-12-23T04:58:35.7021803Z   ...
2026-12-23T04:58:35.9567685Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:58:35.9568355Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:58:35.9568716Z   ---
2026-12-23T04:58:35.9569164Z   duration_ms: 196.337155
2026-12-23T04:58:35.9569470Z   type: 'test'
2026-12-23T04:58:35.9569670Z   ...
2026-12-23T04:58:35.9570149Z # Subtest: financial report rejects foreign site
2026-12-23T04:58:35.9574588Z ok 3 - financial report rejects foreign site
2026-12-23T04:58:35.9574836Z   ---
2026-12-23T04:58:35.9574964Z   duration_ms: 31.076272
2026-12-23T04:58:35.9575109Z   type: 'test'
2026-12-23T04:58:35.9575229Z   ...
2026-12-23T04:58:37.3574462Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T04:58:37.3575080Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T04:58:37.3575421Z   ---
2026-12-23T04:58:37.3575631Z   duration_ms: 694.605984
2026-12-23T04:58:37.3575858Z   type: 'test'
2026-12-23T04:58:37.3576051Z   ...
2026-12-23T04:58:37.3576551Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:58:37.3577105Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:58:37.3577407Z   ---
2026-12-23T04:58:37.3577527Z   duration_ms: 735.833678
2026-12-23T04:58:37.3577665Z   type: 'test'
2026-12-23T04:58:37.3578037Z   ...
2026-12-23T04:58:38.2110804Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:58:38.2111377Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:58:38.2113405Z   ---
2026-12-23T04:58:38.2113603Z   duration_ms: 828.228356
2026-12-23T04:58:38.2113819Z   type: 'test'
2026-12-23T04:58:38.2113998Z   ...
2026-12-23T04:58:38.2120604Z # Subtest: evidence report rejects foreign scope
2026-12-23T04:58:38.2120960Z ok 7 - evidence report rejects foreign scope
2026-12-23T04:58:38.2122867Z   ---
2026-12-23T04:58:38.2123195Z   duration_ms: 27.844472
2026-12-23T04:58:38.2123407Z   type: 'test'
2026-12-23T04:58:38.2123588Z   ...
2026-12-23T04:58:39.9626943Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T04:58:39.9627626Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T04:58:39.9627974Z   ---
2026-12-23T04:58:39.9628193Z   duration_ms: 624.284778
2026-12-23T04:58:39.9628438Z   type: 'test'
2026-12-23T04:58:39.9628621Z   ...
2026-12-23T04:58:39.9637271Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T04:58:39.9637731Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T04:58:39.9637956Z   ---
2026-12-23T04:58:39.9638085Z   duration_ms: 1155.220224
2026-12-23T04:58:39.9638231Z   type: 'test'
2026-12-23T04:58:39.9638348Z   ...
2026-12-23T04:58:39.9826584Z 1..9
2026-12-23T04:58:39.9826794Z # tests 9
2026-12-23T04:58:39.9826979Z # suites 0
2026-12-23T04:58:39.9827157Z # pass 9
2026-12-23T04:58:39.9827331Z # fail 0
2026-12-23T04:58:39.9827509Z # cancelled 0
2026-12-23T04:58:39.9827700Z # skipped 0
2026-12-23T04:58:39.9827880Z # todo 0
2026-12-23T04:58:39.9828100Z # duration_ms 4847.183188
2026-12-23T04:58:40.0341274Z ##[group]Run actions/upload-artifact@v4
2026-12-23T04:58:40.0341472Z with:
2026-12-23T04:58:40.0341614Z   name: synthetic-financial-visual-proof
2026-12-23T04:58:40.0341798Z   path: /tmp/competitive-financial*
2026-12-23T04:58:40.0341966Z   retention-days: 1
2026-12-23T04:58:40.0342099Z   if-no-files-found: error
2026-12-23T04:58:40.0342240Z   compression-level: 6
2026-12-23T04:58:40.0342371Z   overwrite: false
2026-12-23T04:58:40.0342504Z   include-hidden-files: false
2026-12-23T04:58:40.0342663Z ##[endgroup]
2026-12-23T04:58:40.1493244Z (node:4355) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:58:40.1493715Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:58:40.1568171Z With the provided path, there will be 5 files uploaded
2026-12-23T04:58:40.1568627Z Artifact name is valid!
2026-12-23T04:58:40.1568798Z Root directory input is valid!
2026-12-23T04:58:40.4752680Z Beginning upload of artifact content to blob storage
2026-12-23T04:58:40.5007346Z (node:4355) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T04:58:40.9066818Z Uploaded bytes 412549
2026-12-23T04:58:40.9650817Z Finished uploading artifact content to blob storage!
2026-12-23T04:58:40.9651530Z SHA256 digest of uploaded artifact zip is 4a4cae1ecfe291b84e4aeb0c9a723a64b42de3fa8ca9b4b50f1b40e56618a9aa
2026-12-23T04:58:40.9652493Z Finalizing artifact upload
2026-12-23T04:58:41.3430747Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17628787908
2026-12-23T04:58:41.3431610Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 412549 bytes. Artifact ID is 17628787908
2026-12-23T04:58:41.3436196Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51251682776/artifacts/17628787908
2026-12-23T04:58:41.4164333Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T04:58:41.4164976Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T04:58:41.4213308Z shell: /usr/bin/bash -e {0}
2026-12-23T04:58:41.4213468Z ##[endgroup]
2026-12-23T04:58:41.5657935Z TAP version 13
2026-12-23T04:58:41.8239555Z # (node:4374) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:58:41.8240440Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:58:43.6075003Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:58:43.6079452Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:58:43.6080004Z   ---
2026-12-23T04:58:43.6080242Z   duration_ms: 1781.312222
2026-12-23T04:58:43.6080515Z   type: 'test'
2026-12-23T04:58:43.6080714Z   ...
2026-12-23T04:58:45.2890821Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:58:45.2891218Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T04:58:45.2891446Z   ---
2026-12-23T04:58:45.2891599Z   duration_ms: 1679.943828
2026-12-23T04:58:45.2891746Z   type: 'test'
2026-12-23T04:58:45.2891873Z   ...
2026-12-23T04:58:45.4158979Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T04:58:45.4159618Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T04:58:45.4160079Z   ---
2026-12-23T04:58:45.4160335Z   duration_ms: 131.880861
2026-12-23T04:58:45.4160630Z   type: 'test'
2026-12-23T04:58:45.4160860Z   ...
2026-12-23T04:58:45.5304986Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T04:58:45.5305334Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T04:58:45.5305524Z   ---
2026-12-23T04:58:45.5305666Z   duration_ms: 114.104461
2026-12-23T04:58:45.5305814Z   type: 'test'
2026-12-23T04:58:45.5305937Z   ...
2026-12-23T04:58:45.6352575Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T04:58:45.6352957Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T04:58:45.6353332Z   ---
2026-12-23T04:58:45.6353784Z   duration_ms: 105.231651
2026-12-23T04:58:45.6354121Z   type: 'test'
2026-12-23T04:58:45.6354407Z   ...
2026-12-23T04:58:45.7411113Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T04:58:45.7416047Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T04:58:45.7416632Z   ---
2026-12-23T04:58:45.7416844Z   duration_ms: 104.735458
2026-12-23T04:58:45.7417086Z   type: 'test'
2026-12-23T04:58:45.7417351Z   ...
2026-12-23T04:58:45.8472559Z # Subtest: Chromium adapter generic unknown
2026-12-23T04:58:45.8532670Z ok 7 - Chromium adapter generic unknown
2026-12-23T04:58:45.8532980Z   ---
2026-12-23T04:58:45.8533187Z   duration_ms: 106.349441
2026-12-23T04:58:45.8533418Z   type: 'test'
2026-12-23T04:58:45.8533606Z   ...
2026-12-23T04:58:45.9489852Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T04:58:45.9490607Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T04:58:45.9490917Z   ---
2026-12-23T04:58:45.9491128Z   duration_ms: 102.08757
2026-12-23T04:58:45.9491352Z   type: 'test'
2026-12-23T04:58:45.9491563Z   ...
2026-12-23T04:58:46.0915647Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T04:58:46.0916231Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T04:58:46.0916565Z   ---
2026-12-23T04:58:46.0916776Z   duration_ms: 142.497297
2026-12-23T04:58:46.0917004Z   type: 'test'
2026-12-23T04:58:46.0917137Z   ...
2026-12-23T04:58:46.2247910Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T04:58:46.2248499Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T04:58:46.2248719Z   ---
2026-12-23T04:58:46.2248866Z   duration_ms: 133.346992
2026-12-23T04:58:46.2249018Z   type: 'test'
2026-12-23T04:58:46.2249152Z   ...
2026-12-23T04:58:46.3731444Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T04:58:46.3732153Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T04:58:46.3732929Z   ---
2026-12-23T04:58:46.3733364Z   duration_ms: 148.250661
2026-12-23T04:58:46.3733901Z   type: 'test'
2026-12-23T04:58:46.3734125Z   ...
2026-12-23T04:58:46.5043737Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T04:58:46.5044554Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T04:58:46.5044944Z   ---
2026-12-23T04:58:46.5045210Z   duration_ms: 131.275602
2026-12-23T04:58:46.5045550Z   type: 'test'
2026-12-23T04:58:46.5046099Z   ...
2026-12-23T04:58:46.7377802Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T04:58:46.7378771Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T04:58:46.7379438Z   ---
2026-12-23T04:58:46.7379854Z   duration_ms: 228.778691
2026-12-23T04:58:46.7380461Z   type: 'test'
2026-12-23T04:58:46.7380886Z   ...
2026-12-23T04:58:46.7381661Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T04:58:46.7383067Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T04:58:46.7383896Z   ---
2026-12-23T04:58:46.7384141Z   duration_ms: 0.612201
2026-12-23T04:58:46.7384377Z   type: 'test'
2026-12-23T04:58:46.7395350Z   ...
2026-12-23T04:58:46.7398646Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T04:58:46.7398982Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T04:58:46.7399188Z   ---
2026-12-23T04:58:46.7399321Z   duration_ms: 0.13951
2026-12-23T04:58:46.7399464Z   type: 'test'
2026-12-23T04:58:46.7399595Z   ...
2026-12-23T04:58:46.7399804Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T04:58:46.7400300Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T04:58:46.7400502Z   ---
2026-12-23T04:58:46.7400629Z   duration_ms: 0.113621
2026-12-23T04:58:46.7400773Z   type: 'test'
2026-12-23T04:58:46.7400914Z   ...
2026-12-23T04:58:46.7401155Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T04:58:46.7401503Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T04:58:46.7401745Z   ---
2026-12-23T04:58:46.7401866Z   duration_ms: 0.342365
2026-12-23T04:58:46.7402007Z   type: 'test'
2026-12-23T04:58:46.7402134Z   ...
2026-12-23T04:58:46.7402363Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T04:58:46.7402683Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T04:58:46.7402896Z   ---
2026-12-23T04:58:46.7403023Z   duration_ms: 0.065698
2026-12-23T04:58:46.7403162Z   type: 'test'
2026-12-23T04:58:46.7403280Z   ...
2026-12-23T04:58:46.7403487Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T04:58:46.7403766Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T04:58:46.7403960Z   ---
2026-12-23T04:58:46.7404084Z   duration_ms: 0.078759
2026-12-23T04:58:46.7404228Z   type: 'test'
2026-12-23T04:58:46.7404347Z   ...
2026-12-23T04:58:48.9103449Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:58:48.9104224Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:58:48.9104635Z   ---
2026-12-23T04:58:48.9104847Z   duration_ms: 2172.521802
2026-12-23T04:58:48.9105075Z   type: 'test'
2026-12-23T04:58:48.9105279Z   ...
2026-12-23T04:58:51.1048258Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:58:51.1049499Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:58:51.1050237Z   ---
2026-12-23T04:58:51.1050633Z   duration_ms: 2193.313725
2026-12-23T04:58:51.1051018Z   type: 'test'
2026-12-23T04:58:51.1051367Z   ...
2026-12-23T04:58:51.1051891Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T04:58:51.1052890Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T04:58:51.1053373Z   ---
2026-12-23T04:58:51.1053735Z   duration_ms: 0.62545
2026-12-23T04:58:51.1054284Z   type: 'test'
2026-12-23T04:58:51.1054627Z   ...
2026-12-23T04:58:53.3340765Z # Subtest: functional guarded platform fixture generic
2026-12-23T04:58:53.3341767Z ok 23 - functional guarded platform fixture generic
2026-12-23T04:58:53.3342354Z   ---
2026-12-23T04:58:53.3342606Z   duration_ms: 2228.716423
2026-12-23T04:58:53.3342881Z   type: 'test'
2026-12-23T04:58:53.3343101Z   ...
2026-12-23T04:58:55.6083448Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T04:58:55.6083997Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T04:58:55.6084310Z   ---
2026-12-23T04:58:55.6084517Z   duration_ms: 2275.266533
2026-12-23T04:58:55.6084678Z   type: 'test'
2026-12-23T04:58:55.6084804Z   ...
2026-12-23T04:58:57.8007804Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T04:58:57.8008631Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T04:58:57.8009132Z   ---
2026-12-23T04:58:57.8009489Z   duration_ms: 2191.850853
2026-12-23T04:58:57.8010101Z   type: 'test'
2026-12-23T04:58:57.8010429Z   ...
2026-12-23T04:58:59.9998082Z # Subtest: functional guarded platform fixture Magento
2026-12-23T04:58:59.9998966Z ok 26 - functional guarded platform fixture Magento
2026-12-23T04:58:59.9999259Z   ---
2026-12-23T04:58:59.9999536Z   duration_ms: 2199.472379
2026-12-23T04:58:59.9999830Z   type: 'test'
2026-12-23T04:59:00.0000148Z   ...
2026-12-23T04:59:02.3122877Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T04:59:02.3123628Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T04:59:02.3124101Z   ---
2026-12-23T04:59:02.3124352Z   duration_ms: 2305.798521
2026-12-23T04:59:02.3124571Z   type: 'test'
2026-12-23T04:59:02.3124766Z   ...
2026-12-23T04:59:02.3130433Z # Subtest: financial threshold boundaries after discount
2026-12-23T04:59:02.3131934Z ok 28 - financial threshold boundaries after discount
2026-12-23T04:59:02.3160700Z   ---
2026-12-23T04:59:02.3161228Z   duration_ms: 0.568275
2026-12-23T04:59:02.3163515Z   type: 'test'
2026-12-23T04:59:02.3163932Z   ...
2026-12-23T04:59:02.3164336Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:59:02.3164827Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:59:02.3165140Z   ---
2026-12-23T04:59:02.3165323Z   duration_ms: 0.2131
2026-12-23T04:59:02.3165535Z   type: 'test'
2026-12-23T04:59:02.3165723Z   ...
2026-12-23T04:59:02.3166057Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T04:59:02.3166533Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T04:59:02.3166846Z   ---
2026-12-23T04:59:02.3167031Z   duration_ms: 0.156516
2026-12-23T04:59:02.3167239Z   type: 'test'
2026-12-23T04:59:02.3167417Z   ...
2026-12-23T04:59:02.3167735Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T04:59:02.3168155Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T04:59:02.3168436Z   ---
2026-12-23T04:59:02.3168609Z   duration_ms: 0.110667
2026-12-23T04:59:02.3168815Z   type: 'test'
2026-12-23T04:59:02.3168997Z   ...
2026-12-23T04:59:02.5011072Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:59:02.5012166Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:59:02.5012782Z   ---
2026-12-23T04:59:02.5013028Z   duration_ms: 193.605617
2026-12-23T04:59:02.5013292Z   type: 'test'
2026-12-23T04:59:02.5013490Z   ...
2026-12-23T04:59:03.5828142Z # Subtest: guarded selector recovery approved
2026-12-23T04:59:03.5829065Z ok 33 - guarded selector recovery approved
2026-12-23T04:59:03.5829362Z   ---
2026-12-23T04:59:03.5829637Z   duration_ms: 1082.240435
2026-12-23T04:59:03.5830210Z   type: 'test'
2026-12-23T04:59:03.5830398Z   ...
2026-12-23T04:59:04.6368611Z # Subtest: guarded selector recovery missing
2026-12-23T04:59:04.6369110Z ok 34 - guarded selector recovery missing
2026-12-23T04:59:04.6369418Z   ---
2026-12-23T04:59:04.6369611Z   duration_ms: 1053.941648
2026-12-23T04:59:04.6370136Z   type: 'test'
2026-12-23T04:59:04.6370317Z   ...
2026-12-23T04:59:05.6957570Z # Subtest: guarded selector recovery wrong-path
2026-12-23T04:59:05.6958072Z ok 35 - guarded selector recovery wrong-path
2026-12-23T04:59:05.6958343Z   ---
2026-12-23T04:59:05.6958486Z   duration_ms: 1058.878242
2026-12-23T04:59:05.6958642Z   type: 'test'
2026-12-23T04:59:05.6958765Z   ...
2026-12-23T04:59:06.7495042Z # Subtest: guarded selector recovery ambiguous
2026-12-23T04:59:06.7495704Z ok 36 - guarded selector recovery ambiguous
2026-12-23T04:59:06.7496178Z   ---
2026-12-23T04:59:06.7496668Z   duration_ms: 1053.791578
2026-12-23T04:59:06.7496951Z   type: 'test'
2026-12-23T04:59:06.7497162Z   ...
2026-12-23T04:59:07.8097437Z # Subtest: guarded selector recovery wrong-target
2026-12-23T04:59:07.8097870Z ok 37 - guarded selector recovery wrong-target
2026-12-23T04:59:07.8098131Z   ---
2026-12-23T04:59:07.8098358Z   duration_ms: 1059.968552
2026-12-23T04:59:07.8098631Z   type: 'test'
2026-12-23T04:59:07.8098848Z   ...
2026-12-23T04:59:09.2176693Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T04:59:09.2177651Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T04:59:09.2177978Z   ---
2026-12-23T04:59:09.2178172Z   duration_ms: 1338.978093
2026-12-23T04:59:09.2178402Z   type: 'test'
2026-12-23T04:59:09.2178559Z   ...
2026-12-23T04:59:09.6158325Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T04:59:09.6159012Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T04:59:09.6159378Z   ---
2026-12-23T04:59:09.6159579Z   duration_ms: 469.963281
2026-12-23T04:59:09.6159746Z   type: 'test'
2026-12-23T04:59:09.6160089Z   ...
2026-12-23T04:59:09.6334930Z 1..39
2026-12-23T04:59:09.6335213Z # tests 39
2026-12-23T04:59:09.6335411Z # suites 0
2026-12-23T04:59:09.6335598Z # pass 39
2026-12-23T04:59:09.6335778Z # fail 0
2026-12-23T04:59:09.6335969Z # cancelled 0
2026-12-23T04:59:09.6336185Z # skipped 0
2026-12-23T04:59:09.6336368Z # todo 0
2026-12-23T04:59:09.6336577Z # duration_ms 28075.350364
2026-12-23T04:59:09.6407618Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T04:59:09.6407891Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T04:59:09.6439571Z shell: /usr/bin/bash -e {0}
2026-12-23T04:59:09.6439738Z ##[endgroup]
2026-12-23T04:59:09.6770981Z TAP version 13
2026-12-23T04:59:09.9613699Z # (node:7076) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:59:09.9614404Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:59:09.9692990Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T04:59:09.9697126Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T04:59:09.9697513Z   ---
2026-12-23T04:59:09.9698998Z   duration_ms: 10.053186
2026-12-23T04:59:09.9699274Z   type: 'test'
2026-12-23T04:59:09.9699510Z   ...
2026-12-23T04:59:09.9700780Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:59:09.9701612Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:59:09.9702177Z   ---
2026-12-23T04:59:09.9702381Z   duration_ms: 0.741053
2026-12-23T04:59:09.9702740Z   type: 'test'
2026-12-23T04:59:09.9702941Z   ...
2026-12-23T04:59:09.9703400Z # Subtest: timeout before commit permits safe retry
2026-12-23T04:59:09.9704342Z ok 3 - timeout before commit permits safe retry
2026-12-23T04:59:09.9704624Z   ---
2026-12-23T04:59:09.9704820Z   duration_ms: 0.138438
2026-12-23T04:59:09.9705128Z   type: 'test'
2026-12-23T04:59:09.9705393Z   ...
2026-12-23T04:59:09.9705730Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T04:59:09.9706207Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T04:59:09.9706515Z   ---
2026-12-23T04:59:09.9706712Z   duration_ms: 0.112169
2026-12-23T04:59:09.9707361Z   type: 'test'
2026-12-23T04:59:09.9707562Z   ...
2026-12-23T04:59:09.9707880Z # Subtest: decline and cancellation never create orders
2026-12-23T04:59:09.9708282Z ok 5 - decline and cancellation never create orders
2026-12-23T04:59:09.9708567Z   ---
2026-12-23T04:59:09.9708827Z   duration_ms: 0.154182
2026-12-23T04:59:09.9709056Z   type: 'test'
2026-12-23T04:59:09.9709319Z   ...
2026-12-23T04:59:09.9709699Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:59:09.9710448Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:59:09.9710802Z   ---
2026-12-23T04:59:09.9710991Z   duration_ms: 7.350121
2026-12-23T04:59:09.9711215Z   type: 'test'
2026-12-23T04:59:09.9711398Z   ...
2026-12-23T04:59:10.4337814Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:59:10.4338630Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:59:10.4339055Z   ---
2026-12-23T04:59:10.4339325Z   duration_ms: 709.611226
2026-12-23T04:59:10.4339618Z   type: 'test'
2026-12-23T04:59:10.4339824Z   ...
2026-12-23T04:59:10.4502117Z 1..7
2026-12-23T04:59:10.4502351Z # tests 7
2026-12-23T04:59:10.4502534Z # suites 0
2026-12-23T04:59:10.4502719Z # pass 7
2026-12-23T04:59:10.4502895Z # fail 0
2026-12-23T04:59:10.4503075Z # cancelled 0
2026-12-23T04:59:10.4503268Z # skipped 0
2026-12-23T04:59:10.4503448Z # todo 0
2026-12-23T04:59:10.4503652Z # duration_ms 780.241883
2026-12-23T04:59:10.4572492Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T04:59:10.4572748Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T04:59:10.4605641Z shell: /usr/bin/bash -e {0}
2026-12-23T04:59:10.4605799Z ##[endgroup]
2026-12-23T04:59:10.5177450Z (node:7156) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:59:10.5177867Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:59:11.0170757Z 
2026-12-23T04:59:11.0172248Z Running 16 tests using 2 workers
2026-12-23T04:59:11.0172783Z 
2026-12-23T04:59:11.3623296Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (40ms)
2026-12-23T04:59:11.3725837Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (34ms)
2026-12-23T04:59:11.3858114Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (16ms)
2026-12-23T04:59:11.3972085Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (17ms)
2026-12-23T04:59:11.4058527Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (14ms)
2026-12-23T04:59:11.4117284Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (10ms)
2026-12-23T04:59:11.4297670Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (9ms)
2026-12-23T04:59:11.4300572Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (14ms)
2026-12-23T04:59:11.4514927Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (15ms)
2026-12-23T04:59:11.8561441Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (326ms)
2026-12-23T04:59:11.8599716Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (349ms)
2026-12-23T04:59:12.1564768Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (295ms)
2026-12-23T04:59:12.2613006Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (393ms)
2026-12-23T04:59:12.4392468Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (278ms)
2026-12-23T04:59:12.6192652Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (351ms)
2026-12-23T04:59:12.7136260Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (271ms)
2026-12-23T04:59:12.7584459Z 
2026-12-23T04:59:12.7587560Z   16 passed (1.8s)
2026-12-23T04:59:13.1230701Z 
2026-12-23T04:59:13.1231583Z Running 16 tests using 2 workers
2026-12-23T04:59:13.1232009Z 
2026-12-23T04:59:13.4732894Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (33ms)
2026-12-23T04:59:13.4935360Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (14ms)
2026-12-23T04:59:13.5086147Z   ✘   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (58ms)
2026-12-23T04:59:13.6285926Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (112ms)
2026-12-23T04:59:13.9958614Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (121ms)
2026-12-23T04:59:14.0988972Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (101ms)
2026-12-23T04:59:14.3410635Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (41ms)
2026-12-23T04:59:14.4653334Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (108ms)
2026-12-23T04:59:14.5823062Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (108ms)
2026-12-23T04:59:15.8080248Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (682ms)
2026-12-23T04:59:16.0001204Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (767ms)
2026-12-23T04:59:16.4721046Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (599ms)
2026-12-23T04:59:16.5546093Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (587ms)
2026-12-23T04:59:16.7695358Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (292ms)
2026-12-23T04:59:17.2292242Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (378ms)
2026-12-23T04:59:17.3667825Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (370ms)
2026-12-23T04:59:17.4153562Z 
2026-12-23T04:59:17.4156658Z 
2026-12-23T04:59:17.4162510Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T04:59:17.4162797Z 
2026-12-23T04:59:17.4162919Z     Error: API-TYPE price
2026-12-23T04:59:17.4163018Z 
2026-12-23T04:59:17.4163195Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:59:17.4163338Z 
2026-12-23T04:59:17.4163401Z     Expected: "number"
2026-12-23T04:59:17.4163552Z     Received: "string"
2026-12-23T04:59:17.4163669Z 
2026-12-23T04:59:17.4163825Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:59:17.4164102Z       38 |             const value=field(body,check.path);
2026-12-23T04:59:17.4164657Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:59:17.4165242Z          |                                                                                                                                            ^
2026-12-23T04:59:17.4165720Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:59:17.4166018Z       41 |           }
2026-12-23T04:59:17.4166230Z       42 |         }
2026-12-23T04:59:17.4166527Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-azLGDo/tests/api.spec.ts:39:140
2026-12-23T04:59:17.4166746Z 
2026-12-23T04:59:17.4166814Z     Error: API-VALUE price
2026-12-23T04:59:17.4166907Z 
2026-12-23T04:59:17.4167040Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:59:17.4167230Z 
2026-12-23T04:59:17.4167290Z     Expected: 1200
2026-12-23T04:59:17.4167420Z     Received: "1200"
2026-12-23T04:59:17.4167502Z 
2026-12-23T04:59:17.4167593Z       38 |             const value=field(body,check.path);
2026-12-23T04:59:17.4168275Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:59:17.4168776Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:59:17.4169174Z          |                                                                                             ^
2026-12-23T04:59:17.4169483Z       41 |           }
2026-12-23T04:59:17.4169637Z       42 |         }
2026-12-23T04:59:17.4170385Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:59:17.4171145Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-azLGDo/tests/api.spec.ts:40:93
2026-12-23T04:59:17.4171361Z 
2026-12-23T04:59:17.4172052Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T04:59:17.4172329Z 
2026-12-23T04:59:17.4172564Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:59:17.4172949Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:59:17.4173184Z     Usage:
2026-12-23T04:59:17.4173249Z 
2026-12-23T04:59:17.4173645Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:59:17.4173902Z 
2026-12-23T04:59:17.4174210Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:59:17.4174369Z 
2026-12-23T04:59:17.4174630Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:59:17.4174933Z 
2026-12-23T04:59:17.4175028Z     Error: API-CONTENT-TYPE
2026-12-23T04:59:17.4175174Z 
2026-12-23T04:59:17.4175315Z     expect(received).toMatch(expected)
2026-12-23T04:59:17.4175475Z 
2026-12-23T04:59:17.4175652Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T04:59:17.4176000Z     Received string:  "application/json-seq"
2026-12-23T04:59:17.4176185Z 
2026-12-23T04:59:17.4176338Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:59:17.4176770Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:59:17.4177388Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:59:17.4177780Z          |                                                 ^
2026-12-23T04:59:17.4178119Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:59:17.4178494Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:59:17.4178933Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:59:17.4179378Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-azLGDo/tests/api.spec.ts:34:49
2026-12-23T04:59:17.4179593Z 
2026-12-23T04:59:17.4179992Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:59:17.4180240Z 
2026-12-23T04:59:17.4180492Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:59:17.4180872Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:59:17.4181109Z     Usage:
2026-12-23T04:59:17.4181175Z 
2026-12-23T04:59:17.4181437Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:59:17.4181673Z 
2026-12-23T04:59:17.4181873Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:59:17.4182025Z 
2026-12-23T04:59:17.4182295Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T04:59:17.4182498Z 
2026-12-23T04:59:17.4182582Z     Error: API-HEADER X-Stock-Version
2026-12-23T04:59:17.4182697Z 
2026-12-23T04:59:17.4182793Z     expect(received).toContain(expected) // indexOf
2026-12-23T04:59:17.4182921Z 
2026-12-23T04:59:17.4182986Z     Expected substring: "v2"
2026-12-23T04:59:17.4183148Z     Received string:    "v1"
2026-12-23T04:59:17.4183412Z 
2026-12-23T04:59:17.4183495Z       27 |         const headers = r.headers();
2026-12-23T04:59:17.4183732Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:59:17.4184028Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T04:59:17.4184309Z          |                                                                    ^
2026-12-23T04:59:17.4184501Z       30 |         }
2026-12-23T04:59:17.4184750Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T04:59:17.4185039Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:59:17.4185357Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-azLGDo/tests/api.spec.ts:29:68
2026-12-23T04:59:17.4185595Z 
2026-12-23T04:59:17.4185865Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T04:59:17.4186361Z 
2026-12-23T04:59:17.4186678Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:59:17.4187068Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:59:17.4187291Z     Usage:
2026-12-23T04:59:17.4187356Z 
2026-12-23T04:59:17.4187596Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:59:17.4187813Z 
2026-12-23T04:59:17.4188004Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:59:17.4188168Z 
2026-12-23T04:59:17.4188386Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T04:59:17.4188576Z 
2026-12-23T04:59:17.4188634Z     Error: API-STATUS
2026-12-23T04:59:17.4188720Z 
2026-12-23T04:59:17.4188829Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:59:17.4188961Z 
2026-12-23T04:59:17.4189020Z     Expected: 204
2026-12-23T04:59:17.4189156Z     Received: 200
2026-12-23T04:59:17.4189232Z 
2026-12-23T04:59:17.4189356Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:59:17.4189521Z       24 |         }
2026-12-23T04:59:17.4189718Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:59:17.4190081Z          |                                          ^
2026-12-23T04:59:17.4190418Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:59:17.4190819Z       27 |         const headers = r.headers();
2026-12-23T04:59:17.4191050Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:59:17.4191381Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-azLGDo/tests/api.spec.ts:25:42
2026-12-23T04:59:17.4191595Z 
2026-12-23T04:59:17.4191826Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T04:59:17.4192033Z 
2026-12-23T04:59:17.4192263Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:59:17.4192622Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:59:17.4192842Z     Usage:
2026-12-23T04:59:17.4192907Z 
2026-12-23T04:59:17.4193145Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:59:17.4193363Z 
2026-12-23T04:59:17.4193558Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:59:17.4193726Z 
2026-12-23T04:59:17.4193946Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T04:59:17.4194143Z 
2026-12-23T04:59:17.4194204Z     Error: API-JSON-PARSE
2026-12-23T04:59:17.4194300Z 
2026-12-23T04:59:17.4194452Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:59:17.4194938Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:59:17.4195295Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:59:17.4195573Z          |                                                           ^
2026-12-23T04:59:17.4195870Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:59:17.4196147Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:59:17.4196371Z       38 |             const value=field(body,check.path);
2026-12-23T04:59:17.4196687Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-azLGDo/tests/api.spec.ts:35:59
2026-12-23T04:59:17.4197087Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-azLGDo/tests/api.spec.ts:35:24
2026-12-23T04:59:17.4197292Z 
2026-12-23T04:59:17.4197533Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T04:59:17.4197751Z 
2026-12-23T04:59:17.4197970Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:59:17.4198336Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:59:17.4198559Z     Usage:
2026-12-23T04:59:17.4198627Z 
2026-12-23T04:59:17.4198864Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:59:17.4199085Z 
2026-12-23T04:59:17.4199357Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:59:17.4199512Z 
2026-12-23T04:59:17.4199725Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T04:59:17.4200040Z 
2026-12-23T04:59:17.4200100Z     Error: API-STATUS
2026-12-23T04:59:17.4200184Z 
2026-12-23T04:59:17.4200291Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:59:17.4200692Z 
2026-12-23T04:59:17.4200744Z     Expected: 404
2026-12-23T04:59:17.4200877Z     Received: 403
2026-12-23T04:59:17.4200950Z 
2026-12-23T04:59:17.4201070Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:59:17.4201239Z       24 |         }
2026-12-23T04:59:17.4201436Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:59:17.4201660Z          |                                          ^
2026-12-23T04:59:17.4201984Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:59:17.4202303Z       27 |         const headers = r.headers();
2026-12-23T04:59:17.4214947Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:59:17.4215478Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-azLGDo/tests/api.spec.ts:25:42
2026-12-23T04:59:17.4215711Z 
2026-12-23T04:59:17.4216176Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T04:59:17.4216413Z 
2026-12-23T04:59:17.4216643Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:59:17.4217053Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:59:17.4217298Z     Usage:
2026-12-23T04:59:17.4217372Z 
2026-12-23T04:59:17.4217628Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:59:17.4217875Z 
2026-12-23T04:59:17.4218080Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:59:17.4218242Z 
2026-12-23T04:59:17.4218470Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T04:59:17.4218676Z 
2026-12-23T04:59:17.4218761Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T04:59:17.4218861Z 
2026-12-23T04:59:17.4218966Z     expect(received).toHaveLength(expected)
2026-12-23T04:59:17.4219090Z 
2026-12-23T04:59:17.4219152Z     Expected length: 1
2026-12-23T04:59:17.4219301Z     Received length: 2
2026-12-23T04:59:17.4219547Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T04:59:17.4219739Z 
2026-12-23T04:59:17.4219820Z       40 |         const body=await r.json();
2026-12-23T04:59:17.4220242Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T04:59:17.4220540Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T04:59:17.4220808Z          |                                                   ^
2026-12-23T04:59:17.4221257Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T04:59:17.4221591Z       44 |       });
2026-12-23T04:59:17.4221721Z       45 |     }
2026-12-23T04:59:17.4222012Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-azLGDo/tests/sandbox.spec.ts:42:51
2026-12-23T04:59:17.4222235Z 
2026-12-23T04:59:17.4222463Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:59:17.4222887Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T04:59:17.4223296Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:59:17.4223454Z 
2026-12-23T04:59:17.4223666Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:59:17.4224164Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T04:59:17.4224555Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:59:17.4224713Z 
2026-12-23T04:59:17.4225061Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T04:59:17.4225288Z 
2026-12-23T04:59:17.4225503Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:59:17.4225890Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:59:17.4226142Z     Usage:
2026-12-23T04:59:17.4226209Z 
2026-12-23T04:59:17.4226482Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:59:17.4226730Z 
2026-12-23T04:59:17.4226939Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:59:17.4227095Z 
2026-12-23T04:59:17.4227321Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T04:59:17.4227521Z 
2026-12-23T04:59:17.4227596Z     Error: CRM-RECEIPT-MISSING
2026-12-23T04:59:17.4227698Z 
2026-12-23T04:59:17.4227814Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:59:17.4227944Z 
2026-12-23T04:59:17.4228010Z     - Expected  - 6
2026-12-23T04:59:17.4228147Z     + Received  + 1
2026-12-23T04:59:17.4228227Z 
2026-12-23T04:59:17.4228285Z     - Array [
2026-12-23T04:59:17.4228410Z     -   Object {
2026-12-23T04:59:17.4228562Z     -     "email": "qa@example.invalid",
2026-12-23T04:59:17.4228772Z     -     "message": "Synthetic QA fixture message",
2026-12-23T04:59:17.4228944Z     -   },
2026-12-23T04:59:17.4229064Z     - ]
2026-12-23T04:59:17.4229194Z     + Array []
2026-12-23T04:59:17.4229272Z 
2026-12-23T04:59:17.4229388Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T04:59:17.4229604Z       72 |       const body=await r.json();
2026-12-23T04:59:17.4230136Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T04:59:17.4230619Z          |                                                   ^
2026-12-23T04:59:17.4230796Z       74 |     });
2026-12-23T04:59:17.4230926Z       75 |   });
2026-12-23T04:59:17.4231047Z       76 | }
2026-12-23T04:59:17.4231320Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-azLGDo/tests/sandbox.spec.ts:73:51
2026-12-23T04:59:17.4231550Z 
2026-12-23T04:59:17.4231780Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:59:17.4232180Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T04:59:17.4232683Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:59:17.4232865Z 
2026-12-23T04:59:17.4233084Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:59:17.4233455Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T04:59:17.4233846Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:59:17.4233999Z 
2026-12-23T04:59:17.4234238Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T04:59:17.4234460Z 
2026-12-23T04:59:17.4234677Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:59:17.4235054Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:59:17.4235282Z     Usage:
2026-12-23T04:59:17.4235351Z 
2026-12-23T04:59:17.4235613Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:59:17.4235844Z 
2026-12-23T04:59:17.4236041Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:59:17.4236197Z 
2026-12-23T04:59:17.4236247Z   8 failed
2026-12-23T04:59:17.4236536Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T04:59:17.4237035Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:59:17.4237433Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T04:59:17.4237837Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T04:59:17.4238233Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T04:59:17.4238626Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T04:59:17.4239113Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T04:59:17.4239524Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T04:59:17.4239783Z   8 passed (4.3s)
2026-12-23T04:59:17.8190696Z 
2026-12-23T04:59:17.8197547Z Running 16 tests using 2 workers
2026-12-23T04:59:17.8197802Z 
2026-12-23T04:59:18.1585865Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (32ms)
2026-12-23T04:59:18.1607527Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (43ms)
2026-12-23T04:59:18.1828159Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (20ms)
2026-12-23T04:59:18.1995358Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (12ms)
2026-12-23T04:59:18.2076654Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (29ms)
2026-12-23T04:59:18.2182126Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (14ms)
2026-12-23T04:59:18.2302033Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (10ms)
2026-12-23T04:59:18.2398685Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (7ms)
2026-12-23T04:59:18.6024927Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (288ms)
2026-12-23T04:59:18.6606915Z   ✓  10 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (37ms)
2026-12-23T04:59:18.9322824Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (324ms)
2026-12-23T04:59:19.0702078Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (323ms)
2026-12-23T04:59:19.3352937Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (398ms)
2026-12-23T04:59:19.4388536Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (362ms)
2026-12-23T04:59:19.6438734Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (304ms)
2026-12-23T04:59:19.6900061Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (248ms)
2026-12-23T04:59:19.7406875Z 
2026-12-23T04:59:19.7409809Z 
2026-12-23T04:59:19.7415368Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:59:19.7415745Z 
2026-12-23T04:59:19.7415861Z     Error: API-VALUE items
2026-12-23T04:59:19.7416021Z 
2026-12-23T04:59:19.7416187Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:59:19.7416404Z 
2026-12-23T04:59:19.7416505Z     - Expected  - 1
2026-12-23T04:59:19.7416722Z     + Received  + 1
2026-12-23T04:59:19.7416844Z 
2026-12-23T04:59:19.7416972Z       Array [
2026-12-23T04:59:19.7417177Z         Object {
2026-12-23T04:59:19.7417381Z           "page": 2,
2026-12-23T04:59:19.7417599Z     -     "sku": "T44",
2026-12-23T04:59:19.7417808Z     +     "sku": "T43",
2026-12-23T04:59:19.7418009Z         },
2026-12-23T04:59:19.7418195Z       ]
2026-12-23T04:59:19.7418303Z 
2026-12-23T04:59:19.7418466Z       38 |             const value=field(body,check.path);
2026-12-23T04:59:19.7419148Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:59:19.7419736Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:59:19.7420315Z          |                                                                                             ^
2026-12-23T04:59:19.7420524Z       41 |           }
2026-12-23T04:59:19.7420657Z       42 |         }
2026-12-23T04:59:19.7421259Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:59:19.7422085Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-azLGDo/tests/api.spec.ts:40:93
2026-12-23T04:59:19.7422427Z 
2026-12-23T04:59:19.7422980Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:59:19.7423397Z 
2026-12-23T04:59:19.7423684Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:59:19.7424122Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:59:19.7424388Z     Usage:
2026-12-23T04:59:19.7424461Z 
2026-12-23T04:59:19.7424727Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:59:19.7424961Z 
2026-12-23T04:59:19.7425174Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:59:19.7425337Z 
2026-12-23T04:59:19.7425389Z   1 failed
2026-12-23T04:59:19.7425686Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:59:19.7425939Z   15 passed (2.0s)
2026-12-23T04:59:19.7557036Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T04:59:19.7695139Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T04:59:19.7695451Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T04:59:19.7727588Z shell: /usr/bin/bash -e {0}
2026-12-23T04:59:19.7727749Z ##[endgroup]
2026-12-23T04:59:19.8052150Z TAP version 13
2026-12-23T04:59:19.8336384Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T04:59:19.8339465Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T04:59:19.8339997Z   ---
2026-12-23T04:59:19.8340394Z   duration_ms: 0.647973
2026-12-23T04:59:19.8340761Z   type: 'test'
2026-12-23T04:59:19.8341077Z   ...
2026-12-23T04:59:19.8343582Z # Subtest: API-VALUE price
2026-12-23T04:59:19.8345604Z ok 2 - API-VALUE price
2026-12-23T04:59:19.8345867Z   ---
2026-12-23T04:59:19.8346073Z   duration_ms: 0.244918
2026-12-23T04:59:19.8346296Z   type: 'test'
2026-12-23T04:59:19.8346497Z   ...
2026-12-23T04:59:19.8358899Z # Subtest: ECONNREFUSED
2026-12-23T04:59:19.8359152Z ok 3 - ECONNREFUSED
2026-12-23T04:59:19.8359426Z   ---
2026-12-23T04:59:19.8359625Z   duration_ms: 0.059449
2026-12-23T04:59:19.8359832Z   type: 'test'
2026-12-23T04:59:19.8360140Z   ...
2026-12-23T04:59:19.8360374Z # Subtest: strict mode violation
2026-12-23T04:59:19.8360630Z ok 4 - strict mode violation
2026-12-23T04:59:19.8360799Z   ---
2026-12-23T04:59:19.8360915Z   duration_ms: 0.610326
2026-12-23T04:59:19.8361051Z   type: 'test'
2026-12-23T04:59:19.8361169Z   ...
2026-12-23T04:59:19.8361295Z # Subtest: arbitrary failure
2026-12-23T04:59:19.8361463Z ok 5 - arbitrary failure
2026-12-23T04:59:19.8361595Z   ---
2026-12-23T04:59:19.8361711Z   duration_ms: 0.198618
2026-12-23T04:59:19.8361837Z   type: 'test'
2026-12-23T04:59:19.8361960Z   ...
2026-12-23T04:59:19.8362125Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T04:59:19.8362350Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T04:59:19.8362522Z   ---
2026-12-23T04:59:19.8362638Z   duration_ms: 0.085719
2026-12-23T04:59:19.8362770Z   type: 'test'
2026-12-23T04:59:19.8362894Z   ...
2026-12-23T04:59:19.8363143Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:59:19.8363491Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:59:19.8363715Z   ---
2026-12-23T04:59:19.8363830Z   duration_ms: 0.683957
2026-12-23T04:59:19.8363963Z   type: 'test'
2026-12-23T04:59:19.8364082Z   ...
2026-12-23T04:59:19.8411981Z 1..7
2026-12-23T04:59:19.8412210Z # tests 7
2026-12-23T04:59:19.8412411Z # suites 0
2026-12-23T04:59:19.8412948Z # pass 7
2026-12-23T04:59:19.8413147Z # fail 0
2026-12-23T04:59:19.8413336Z # cancelled 0
2026-12-23T04:59:19.8413553Z # skipped 0
2026-12-23T04:59:19.8413742Z # todo 0
2026-12-23T04:59:19.8413944Z # duration_ms 43.349435
2026-12-23T04:59:19.8478164Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T04:59:19.8478489Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T04:59:19.8510485Z shell: /usr/bin/bash -e {0}
2026-12-23T04:59:19.8510645Z ##[endgroup]
2026-12-23T04:59:19.8856112Z TAP version 13
2026-12-23T04:59:20.3007361Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T04:59:20.3010951Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T04:59:20.3012324Z   ---
2026-12-23T04:59:20.3012545Z   duration_ms: 154.872087
2026-12-23T04:59:20.3012777Z   type: 'test'
2026-12-23T04:59:20.3012974Z   ...
2026-12-23T04:59:20.4334985Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T04:59:20.4339151Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T04:59:20.4339619Z   ---
2026-12-23T04:59:20.4340072Z   duration_ms: 133.03228
2026-12-23T04:59:20.4340428Z   type: 'test'
2026-12-23T04:59:20.4340729Z   ...
2026-12-23T04:59:20.5724542Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T04:59:20.5731568Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T04:59:20.5731935Z   ---
2026-12-23T04:59:20.5732149Z   duration_ms: 139.177584
2026-12-23T04:59:20.5732374Z   type: 'test'
2026-12-23T04:59:20.5732557Z   ...
2026-12-23T04:59:20.6998889Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T04:59:20.6999804Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T04:59:20.7001590Z   ---
2026-12-23T04:59:20.7002104Z   duration_ms: 126.726483
2026-12-23T04:59:20.7002384Z   type: 'test'
2026-12-23T04:59:20.7002841Z   ...
2026-12-23T04:59:20.8112487Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T04:59:20.8113786Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T04:59:20.8114078Z   ---
2026-12-23T04:59:20.8114313Z   duration_ms: 112.045593
2026-12-23T04:59:20.8114534Z   type: 'test'
2026-12-23T04:59:20.8114728Z   ...
2026-12-23T04:59:20.8290163Z 1..5
2026-12-23T04:59:20.8290431Z # tests 5
2026-12-23T04:59:20.8290636Z # suites 0
2026-12-23T04:59:20.8290833Z # pass 5
2026-12-23T04:59:20.8291007Z # fail 0
2026-12-23T04:59:20.8291209Z # cancelled 0
2026-12-23T04:59:20.8291409Z # skipped 0
2026-12-23T04:59:20.8291596Z # todo 0
2026-12-23T04:59:20.8291821Z # duration_ms 951.627384
2026-12-23T04:59:20.8369312Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T04:59:20.8369821Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T04:59:20.8404537Z shell: /usr/bin/bash -e {0}
2026-12-23T04:59:20.8404706Z ##[endgroup]
2026-12-23T04:59:20.8745218Z TAP version 13
2026-12-23T04:59:21.1346942Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T04:59:21.1350594Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T04:59:21.1350960Z   ---
2026-12-23T04:59:21.1351165Z   duration_ms: 1.073201
2026-12-23T04:59:21.1351379Z   type: 'test'
2026-12-23T04:59:21.1351565Z   ...
2026-12-23T04:59:21.1370560Z # Subtest: rejects foreign run and site
2026-12-23T04:59:21.1371084Z ok 2 - rejects foreign run and site
2026-12-23T04:59:21.1371560Z   ---
2026-12-23T04:59:21.1371930Z   duration_ms: 0.204857
2026-12-23T04:59:21.1372288Z   type: 'test'
2026-12-23T04:59:21.1372600Z   ...
2026-12-23T04:59:21.1373208Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T04:59:21.1374007Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T04:59:21.1375107Z   ---
2026-12-23T04:59:21.1375300Z   duration_ms: 0.119148
2026-12-23T04:59:21.1375563Z   type: 'test'
2026-12-23T04:59:21.1375762Z   ...
2026-12-23T04:59:21.3567581Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T04:59:21.3568459Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T04:59:21.3568889Z   ---
2026-12-23T04:59:21.3569119Z   duration_ms: 228.823094
2026-12-23T04:59:21.3569350Z   type: 'test'
2026-12-23T04:59:21.3569602Z   ...
2026-12-23T04:59:21.3752270Z 1..4
2026-12-23T04:59:21.3752796Z # tests 4
2026-12-23T04:59:21.3753102Z # suites 0
2026-12-23T04:59:21.3753297Z # pass 4
2026-12-23T04:59:21.3753493Z # fail 0
2026-12-23T04:59:21.3753678Z # cancelled 0
2026-12-23T04:59:21.3753876Z # skipped 0
2026-12-23T04:59:21.3754053Z # todo 0
2026-12-23T04:59:21.3754302Z # duration_ms 509.257672
2026-12-23T04:59:21.3845366Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T04:59:21.3845892Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T04:59:21.3893913Z shell: /usr/bin/bash -e {0}
2026-12-23T04:59:21.3894172Z ##[endgroup]
2026-12-23T04:59:21.4254412Z TAP version 13
2026-12-23T04:59:22.1518281Z # Subtest: Chromium axe and keyboard clean
2026-12-23T04:59:22.1522760Z ok 1 - Chromium axe and keyboard clean
2026-12-23T04:59:22.1523535Z   ---
2026-12-23T04:59:22.1523981Z   duration_ms: 405.867899
2026-12-23T04:59:22.1524384Z   type: 'test'
2026-12-23T04:59:22.1524611Z   ...
2026-12-23T04:59:22.5085209Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T04:59:22.5086017Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T04:59:22.5090488Z   ---
2026-12-23T04:59:22.5090703Z   duration_ms: 356.84786
2026-12-23T04:59:22.5090936Z   type: 'test'
2026-12-23T04:59:22.5091125Z   ...
2026-12-23T04:59:22.5265744Z 1..2
2026-12-23T04:59:22.5266078Z # tests 2
2026-12-23T04:59:22.5267258Z # suites 0
2026-12-23T04:59:22.5267491Z # pass 2
2026-12-23T04:59:22.5267679Z # fail 0
2026-12-23T04:59:22.5267883Z # cancelled 0
2026-12-23T04:59:22.5268197Z # skipped 0
2026-12-23T04:59:22.5268389Z # todo 0
2026-12-23T04:59:22.5268610Z # duration_ms 1109.327894
2026-12-23T04:59:22.5385230Z Post job cleanup.
2026-12-23T04:59:22.6264005Z (node:8786) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:59:22.6264478Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:59:22.6403389Z Post job cleanup.
2026-12-23T04:59:22.7033255Z [command]/usr/bin/git version
2026-12-23T04:59:22.7072092Z git version 2.56.1
2026-12-23T04:59:22.7098743Z Temporarily overriding HOME='/home/runner/work/_temp/98cb3a75-e7ef-4d43-993b-f7c69fd28987' before making global git config changes
2026-12-23T04:59:22.7099469Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:59:22.7102739Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:59:22.7138463Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:59:22.7169622Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:59:22.7425421Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:59:22.7480930Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:59:22.7761634Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:59:22.7792284Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:59:22.8141867Z Cleaning up orphan processes
2026-12-23T04:59:22.8402795Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
