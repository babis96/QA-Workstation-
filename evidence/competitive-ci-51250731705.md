2026-12-23T04:51:36.8576366Z Current runner version: '2.338.2'
2026-12-23T04:51:36.8595014Z ##[group]Runner Image Provisioner
2026-12-23T04:51:36.8595524Z Hosted Compute Agent
2026-12-23T04:51:36.8595929Z Version: 20261207.648
2026-12-23T04:51:36.8596360Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T04:51:36.8596773Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T04:51:36.8597258Z Worker ID: {07b35d1c-dff5-48bf-a7da-3e93e0537ad9}
2026-12-23T04:51:36.8597818Z Region: eastus2
2026-12-23T04:51:36.8598164Z Cloud: Azure
2026-12-23T04:51:36.8598518Z ##[endgroup]
2026-12-23T04:51:36.8599735Z ##[group]Operating System
2026-12-23T04:51:36.8600132Z Ubuntu
2026-12-23T04:51:36.8600436Z 26.04.1
2026-12-23T04:51:36.8600726Z LTS
2026-12-23T04:51:36.8601096Z ##[endgroup]
2026-12-23T04:51:36.8601414Z ##[group]Runner Image
2026-12-23T04:51:36.8602075Z Image: ubuntu-26.04
2026-12-23T04:51:36.8602407Z Version: 20261214.36.1
2026-12-23T04:51:36.8603196Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T04:51:36.8603988Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T04:51:36.8604571Z ##[endgroup]
2026-12-23T04:51:36.8605199Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T04:51:36.8606695Z Contents: read
2026-12-23T04:51:36.8607025Z Metadata: read
2026-12-23T04:51:36.8607466Z ##[endgroup]
2026-12-23T04:51:36.8609063Z Secret source: Actions
2026-12-23T04:51:36.8609612Z Cache mode: write
2026-12-23T04:51:36.8610331Z Prepare workflow directory
2026-12-23T04:51:36.8829043Z Prepare all required actions
2026-12-23T04:51:36.8874460Z Getting action download info
2026-12-23T04:51:37.1580635Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T04:51:37.2481526Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T04:51:37.3305651Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T04:51:37.4627331Z Complete job name: dashboard
2026-12-23T04:51:37.5194081Z ##[group]Run actions/checkout@v4
2026-12-23T04:51:37.5194490Z with:
2026-12-23T04:51:37.5194729Z   persist-credentials: false
2026-12-23T04:51:37.5195012Z   repository: babis96/QA-Workstation-
2026-12-23T04:51:37.5197044Z   token: ***
2026-12-23T04:51:37.5197269Z   ssh-strict: true
2026-12-23T04:51:37.5197636Z   ssh-user: git
2026-12-23T04:51:37.5197866Z   clean: true
2026-12-23T04:51:37.5198104Z   sparse-checkout-cone-mode: true
2026-12-23T04:51:37.5198378Z   fetch-depth: 1
2026-12-23T04:51:37.5198607Z   fetch-tags: false
2026-12-23T04:51:37.5198845Z   show-progress: true
2026-12-23T04:51:37.5199084Z   lfs: false
2026-12-23T04:51:37.5199309Z   submodules: false
2026-12-23T04:51:37.5199553Z   set-safe-directory: true
2026-12-23T04:51:37.5199826Z   allow-unsafe-pr-checkout: false
2026-12-23T04:51:37.5200172Z ##[endgroup]
2026-12-23T04:51:37.5874827Z Syncing repository: babis96/QA-Workstation-
2026-12-23T04:51:37.5876838Z ##[group]Getting Git version info
2026-12-23T04:51:37.5877747Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:51:37.5878785Z [command]/usr/bin/git version
2026-12-23T04:51:37.5879253Z git version 2.56.1
2026-12-23T04:51:37.5891569Z ##[endgroup]
2026-12-23T04:51:37.5901942Z Temporarily overriding HOME='/home/runner/work/_temp/8d165fd9-c396-4417-9f62-e29c7a9603b3' before making global git config changes
2026-12-23T04:51:37.5903084Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:51:37.5905437Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:51:37.5963534Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:51:37.5966117Z ##[group]Initializing the repository
2026-12-23T04:51:37.5970336Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:51:37.6058873Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T04:51:37.6060169Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T04:51:37.6060743Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T04:51:37.6061133Z hint: call:
2026-12-23T04:51:37.6061351Z hint:
2026-12-23T04:51:37.6061743Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T04:51:37.6062073Z hint:
2026-12-23T04:51:37.6062382Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T04:51:37.6062870Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T04:51:37.6063355Z hint:
2026-12-23T04:51:37.6063695Z hint: 	git branch -m <name>
2026-12-23T04:51:37.6064071Z hint:
2026-12-23T04:51:37.6064584Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T04:51:37.6065545Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T04:51:37.6076078Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T04:51:37.6177713Z ##[endgroup]
2026-12-23T04:51:37.6178462Z ##[group]Disabling automatic garbage collection
2026-12-23T04:51:37.6189435Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T04:51:37.6227934Z ##[endgroup]
2026-12-23T04:51:37.6228620Z ##[group]Setting up auth
2026-12-23T04:51:37.6233984Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:51:37.6273924Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:51:37.6616291Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:51:37.6645602Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:51:37.6862232Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:51:37.6890762Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:51:37.7111231Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T04:51:37.7146422Z ##[endgroup]
2026-12-23T04:51:37.7146961Z ##[group]Fetching the repository
2026-12-23T04:51:37.7153021Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +5f9eb619354eb33b9381ebd91066b9aee28c41ad:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:51:38.0230259Z From https://github.com/babis96/QA-Workstation-
2026-12-23T04:51:38.0230982Z  * [new ref]         5f9eb619354eb33b9381ebd91066b9aee28c41ad -> origin/design/qa-competitive-advantage
2026-12-23T04:51:38.0233188Z ##[endgroup]
2026-12-23T04:51:38.0233613Z ##[group]Determining the checkout info
2026-12-23T04:51:38.0235138Z ##[endgroup]
2026-12-23T04:51:38.0239764Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T04:51:38.0283308Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T04:51:38.0309758Z ##[group]Checking out the ref
2026-12-23T04:51:38.0318709Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:51:38.0541910Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T04:51:38.0545197Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T04:51:38.0551496Z ##[endgroup]
2026-12-23T04:51:38.0590662Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T04:51:38.0612519Z 5f9eb619354eb33b9381ebd91066b9aee28c41ad
2026-12-23T04:51:38.0620381Z ##[group]Removing auth
2026-12-23T04:51:38.0623236Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:51:38.0649517Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:51:38.0913507Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:51:38.0933360Z http.https://github.com/.extraheader
2026-12-23T04:51:38.0940338Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T04:51:38.0968265Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:51:38.1181813Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:51:38.1239834Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:51:38.1451682Z ##[endgroup]
2026-12-23T04:51:38.1701631Z ##[group]Run actions/setup-node@v4
2026-12-23T04:51:38.1701933Z with:
2026-12-23T04:51:38.1702158Z   node-version: 22
2026-12-23T04:51:38.1702392Z   always-auth: false
2026-12-23T04:51:38.1702631Z   check-latest: false
2026-12-23T04:51:38.1704572Z   token: ***
2026-12-23T04:51:38.1704797Z ##[endgroup]
2026-12-23T04:51:38.2675067Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T04:51:38.2678574Z (node:2183) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:51:38.2679261Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:51:38.2679996Z ##[group]Environment details
2026-12-23T04:51:38.5330004Z node: v22.24.0
2026-12-23T04:51:38.5330627Z npm: 10.9.9
2026-12-23T04:51:38.5331099Z yarn: 1.22.22
2026-12-23T04:51:38.5332269Z ##[endgroup]
2026-12-23T04:51:38.5470571Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T04:51:38.5471910Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T04:51:38.5511214Z shell: /usr/bin/bash -e {0}
2026-12-23T04:51:38.5511887Z ##[endgroup]
2026-12-23T04:51:38.5877968Z TAP version 13
2026-12-23T04:51:38.7545624Z # Subtest: missing approval never reports coverage
2026-12-23T04:51:38.7550074Z ok 1 - missing approval never reports coverage
2026-12-23T04:51:38.7559241Z   ---
2026-12-23T04:51:38.7560391Z   duration_ms: 28.548712
2026-12-23T04:51:38.7561600Z   type: 'test'
2026-12-23T04:51:38.7562577Z   ...
2026-12-23T04:51:38.7563873Z # Subtest: approved scope retains missing requirements
2026-12-23T04:51:38.7565490Z ok 2 - approved scope retains missing requirements
2026-12-23T04:51:38.7566562Z   ---
2026-12-23T04:51:38.7567072Z   duration_ms: 28.680514
2026-12-23T04:51:38.7567939Z   type: 'test'
2026-12-23T04:51:38.7568509Z   ...
2026-12-23T04:51:38.7569136Z # Subtest: wrong run fails closed
2026-12-23T04:51:38.7569837Z ok 3 - wrong run fails closed
2026-12-23T04:51:38.7570442Z   ---
2026-12-23T04:51:38.7570924Z   duration_ms: 26.014625
2026-12-23T04:51:38.7571724Z   type: 'test'
2026-12-23T04:51:38.7572436Z   ...
2026-12-23T04:51:38.7573108Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:51:38.7574088Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:51:38.7574877Z   ---
2026-12-23T04:51:38.7575435Z   duration_ms: 28.277796
2026-12-23T04:51:38.7576104Z   type: 'test'
2026-12-23T04:51:38.7576683Z   ...
2026-12-23T04:51:38.7577321Z # Subtest: out of scope fails closed
2026-12-23T04:51:38.7578464Z ok 5 - out of scope fails closed
2026-12-23T04:51:38.7579168Z   ---
2026-12-23T04:51:38.7579752Z   duration_ms: 27.6377
2026-12-23T04:51:38.7580457Z   type: 'test'
2026-12-23T04:51:38.7581151Z   ...
2026-12-23T04:51:38.7644883Z 1..5
2026-12-23T04:51:38.7645584Z # tests 5
2026-12-23T04:51:38.7646754Z # suites 0
2026-12-23T04:51:38.7648346Z # pass 5
2026-12-23T04:51:38.7648806Z # fail 0
2026-12-23T04:51:38.7649231Z # cancelled 0
2026-12-23T04:51:38.7649701Z # skipped 0
2026-12-23T04:51:38.7650128Z # todo 0
2026-12-23T04:51:38.7650608Z # duration_ms 185.060005
2026-12-23T04:51:38.7728656Z ##[group]Run npm ci --ignore-scripts
2026-12-23T04:51:38.7728983Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T04:51:38.7758719Z shell: /usr/bin/bash -e {0}
2026-12-23T04:51:38.7758964Z ##[endgroup]
2026-12-23T04:51:39.3886481Z 
2026-12-23T04:51:39.3887084Z added 5 packages, and audited 6 packages in 574ms
2026-12-23T04:51:39.3891172Z 
2026-12-23T04:51:39.3891333Z found 0 vulnerabilities
2026-12-23T04:51:39.4262357Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T04:51:39.4262776Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T04:51:39.4294650Z shell: /usr/bin/bash -e {0}
2026-12-23T04:51:39.4294903Z ##[endgroup]
2026-12-23T04:51:39.9070696Z Installing dependencies...
2026-12-23T04:51:39.9141731Z Switching to root user to install dependencies...
2026-12-23T04:51:40.0001564Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:51:40.0448948Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T04:51:40.0465081Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T04:51:40.0488802Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T04:51:40.0558670Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T04:51:40.0604138Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T04:51:40.0779574Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T04:51:40.0939381Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T04:51:40.0991855Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T04:51:40.1058873Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T04:51:40.1077628Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T04:51:40.1078392Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T04:51:40.1079185Z Get:16 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T04:51:40.1080007Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T04:51:40.1084822Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T04:51:40.1092540Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T04:51:40.1166981Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T04:51:40.1213007Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T04:51:40.1639324Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T04:51:40.1663601Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T04:51:40.1667709Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T04:51:40.1679884Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T04:51:40.1685388Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T04:51:42.4544416Z Fetched 6229 kB in 0s (15.9 MB/s)
2026-12-23T04:51:42.9930222Z Reading package lists...
2026-12-23T04:51:43.0151063Z Reading package lists...
2026-12-23T04:51:43.1674002Z Building dependency tree...
2026-12-23T04:51:43.1680894Z Reading state information...
2026-12-23T04:51:43.2026404Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T04:51:43.2026874Z libasound2t64 set to manually installed.
2026-12-23T04:51:43.2027272Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:51:43.2027801Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T04:51:43.2028180Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:51:43.2028529Z libatk1.0-0t64 set to manually installed.
2026-12-23T04:51:43.2028781Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:51:43.2029590Z libatspi2.0-0t64 set to manually installed.
2026-12-23T04:51:43.2029799Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T04:51:43.2030011Z libcairo2 set to manually installed.
2026-12-23T04:51:43.2030233Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T04:51:43.2030463Z libcups2t64 set to manually installed.
2026-12-23T04:51:43.2030685Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T04:51:43.2030897Z libdbus-1-3 set to manually installed.
2026-12-23T04:51:43.2031119Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T04:51:43.2031334Z libdrm2 set to manually installed.
2026-12-23T04:51:43.2031561Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T04:51:43.2031774Z libgbm1 set to manually installed.
2026-12-23T04:51:43.2031998Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T04:51:43.2032227Z libglib2.0-0t64 set to manually installed.
2026-12-23T04:51:43.2032472Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T04:51:43.2032709Z libnspr4 set to manually installed.
2026-12-23T04:51:43.2032922Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T04:51:43.2033127Z libnss3 set to manually installed.
2026-12-23T04:51:43.2033341Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T04:51:43.2033554Z libx11-6 set to manually installed.
2026-12-23T04:51:43.2033751Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T04:51:43.2034056Z libxcb1 set to manually installed.
2026-12-23T04:51:43.2034276Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T04:51:43.2034496Z libxcomposite1 set to manually installed.
2026-12-23T04:51:43.2034707Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T04:51:43.2034905Z libxdamage1 set to manually installed.
2026-12-23T04:51:43.2035117Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T04:51:43.2035319Z libxext6 set to manually installed.
2026-12-23T04:51:43.2035525Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T04:51:43.2035731Z libxfixes3 set to manually installed.
2026-12-23T04:51:43.2035939Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T04:51:43.2036144Z libxkbcommon0 set to manually installed.
2026-12-23T04:51:43.2036357Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T04:51:43.2036563Z libxrandr2 set to manually installed.
2026-12-23T04:51:43.2036775Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T04:51:43.2037041Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T04:51:43.2037320Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T04:51:43.2037759Z libfontconfig1 set to manually installed.
2026-12-23T04:51:43.2037994Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T04:51:43.2038221Z libfreetype6 set to manually installed.
2026-12-23T04:51:43.2038451Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T04:51:43.2038679Z fonts-liberation set to manually installed.
2026-12-23T04:51:43.2517736Z Solving dependencies...
2026-12-23T04:51:43.3211518Z The following additional packages will be installed:
2026-12-23T04:51:43.3217081Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T04:51:43.3224567Z Recommended packages:
2026-12-23T04:51:43.3224819Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T04:51:43.3407800Z The following NEW packages will be installed:
2026-12-23T04:51:43.3408276Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T04:51:43.3414000Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T04:51:43.3414327Z   xfonts-utils
2026-12-23T04:51:43.3418079Z The following packages will be upgraded:
2026-12-23T04:51:43.3421366Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T04:51:43.3597537Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:51:43.3597945Z Need to get 22.2 MB of archives.
2026-12-23T04:51:43.3598304Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T04:51:43.3807520Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:51:43.3808262Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T04:51:43.4125451Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T04:51:43.4625431Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T04:51:43.4642065Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T04:51:43.4961299Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T04:51:43.5700649Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T04:51:43.5708560Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T04:51:43.5717767Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T04:51:43.5749062Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T04:51:43.5788681Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T04:51:43.5798351Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T04:51:43.5828152Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T04:51:44.1130942Z Fetched 22.2 MB in 0s (93.6 MB/s)
2026-12-23T04:51:44.1666923Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T04:51:44.1951959Z (Reading database ... 
2026-12-23T04:51:44.1952394Z (Reading database ... 5%
2026-12-23T04:51:44.1952921Z (Reading database ... 10%
2026-12-23T04:51:44.1953147Z (Reading database ... 15%
2026-12-23T04:51:44.1958412Z (Reading database ... 20%
2026-12-23T04:51:44.1958698Z (Reading database ... 25%
2026-12-23T04:51:44.1958923Z (Reading database ... 30%
2026-12-23T04:51:44.1959068Z (Reading database ... 35%
2026-12-23T04:51:44.1959203Z (Reading database ... 40%
2026-12-23T04:51:44.1959342Z (Reading database ... 45%
2026-12-23T04:51:44.1959479Z (Reading database ... 50%
2026-12-23T04:51:44.4864441Z (Reading database ... 55%
2026-12-23T04:51:44.7775970Z (Reading database ... 60%
2026-12-23T04:51:44.8627952Z (Reading database ... 65%
2026-12-23T04:51:44.9326526Z (Reading database ... 70%
2026-12-23T04:51:44.9879272Z (Reading database ... 75%
2026-12-23T04:51:45.3668226Z (Reading database ... 80%
2026-12-23T04:51:45.9745758Z (Reading database ... 85%
2026-12-23T04:51:46.7066287Z (Reading database ... 90%
2026-12-23T04:51:47.3882575Z (Reading database ... 95%
2026-12-23T04:51:47.3883081Z (Reading database ... 100%
2026-12-23T04:51:47.3883323Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T04:51:47.3919265Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T04:51:47.4338065Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:51:47.5427775Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T04:51:47.5542326Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T04:51:47.5598759Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:51:47.6449804Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T04:51:47.6557755Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T04:51:47.6684196Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:51:47.6893066Z Selecting previously unselected package fonts-unifont.
2026-12-23T04:51:47.7037269Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T04:51:47.7044776Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:51:47.9142111Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T04:51:47.9249623Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T04:51:47.9406631Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:51:48.1047535Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:51:48.1080513Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:51:48.1703729Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:51:48.1965636Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:51:48.2799904Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:51:48.3273654Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:51:48.4381714Z Selecting previously unselected package xfonts-encodings.
2026-12-23T04:51:48.4491635Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T04:51:48.4577238Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:51:48.8771530Z Selecting previously unselected package xfonts-utils.
2026-12-23T04:51:48.8890163Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T04:51:48.8974429Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:51:49.0372019Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T04:51:49.0479232Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T04:51:49.0575515Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:51:49.2478581Z Selecting previously unselected package xfonts-scalable.
2026-12-23T04:51:49.2587733Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T04:51:49.2673727Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:51:49.4251093Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:51:49.4689905Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:51:49.9868522Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:51:50.1169082Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:51:50.1668519Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:51:50.2369002Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:51:50.3233617Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T04:51:50.3775808Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:51:50.3876607Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:51:50.3898432Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:51:50.3979371Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:51:50.5280494Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:51:50.7691442Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:51:50.9885813Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:51:52.7303368Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:51:52.7377011Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:51:52.7389215Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:51:53.8228988Z 
2026-12-23T04:51:53.8229920Z Running kernel seems to be up-to-date.
2026-12-23T04:51:53.8230170Z 
2026-12-23T04:51:53.8230715Z Restarting services...
2026-12-23T04:51:53.8302028Z 
2026-12-23T04:51:53.8302647Z Service restarts being deferred:
2026-12-23T04:51:53.8304341Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:51:53.8304601Z 
2026-12-23T04:51:53.8305063Z No containers need to be restarted.
2026-12-23T04:51:53.8305221Z 
2026-12-23T04:51:53.8305407Z No user sessions are running outdated binaries.
2026-12-23T04:51:53.8305591Z 
2026-12-23T04:51:53.8305836Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:51:54.6061132Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T04:51:54.8764684Z |                                                                                |   0% of 207.9 MiB
2026-12-23T04:51:55.0016549Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T04:51:55.0604845Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T04:51:55.1109230Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T04:51:55.1772837Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T04:51:55.2498830Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T04:51:55.3225306Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T04:51:55.3944088Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T04:51:55.4601910Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T04:51:55.5813563Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T04:51:55.6242512Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T04:51:57.2960667Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T04:51:57.2988856Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T04:51:57.5713808Z |                                                                                |   0% of 2.2 MiB
2026-12-23T04:51:57.5864623Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T04:51:57.5885249Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T04:51:57.5919612Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T04:51:57.5933649Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T04:51:57.5963150Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T04:51:57.5984637Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T04:51:57.5991435Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T04:51:57.5999651Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T04:51:57.6010514Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T04:51:57.6013984Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T04:51:57.6390468Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T04:51:57.6393016Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T04:51:57.9200248Z |                                                                                |   0% of 131.6 MiB
2026-12-23T04:51:58.0234392Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T04:51:58.0548054Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T04:51:58.0880680Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T04:51:58.1101881Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T04:51:58.1402614Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T04:51:58.1714941Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T04:51:58.2042892Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T04:51:58.2319354Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T04:51:58.2567260Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T04:51:58.2818383Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T04:51:59.4999409Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T04:51:59.5238697Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T04:51:59.5238942Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T04:51:59.5271101Z shell: /usr/bin/bash -e {0}
2026-12-23T04:51:59.5271250Z ##[endgroup]
2026-12-23T04:51:59.5471972Z Reading package lists...
2026-12-23T04:51:59.7177799Z Building dependency tree...
2026-12-23T04:51:59.7183745Z Reading state information...
2026-12-23T04:51:59.8052568Z Solving dependencies...
2026-12-23T04:51:59.8818467Z The following additional packages will be installed:
2026-12-23T04:51:59.8825178Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T04:51:59.8833565Z Suggested packages:
2026-12-23T04:51:59.8833933Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T04:51:59.8834325Z   fonts-arphic-uming fonts-nanum
2026-12-23T04:51:59.8980457Z The following NEW packages will be installed:
2026-12-23T04:51:59.8984637Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T04:51:59.9162219Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:51:59.9162646Z Need to get 3607 kB of archives.
2026-12-23T04:51:59.9163026Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T04:51:59.9163459Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:51:59.9712377Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T04:52:00.0268024Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T04:52:00.0342837Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T04:52:00.0728308Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T04:52:00.2789633Z Fetched 3607 kB in 0s (20.6 MB/s)
2026-12-23T04:52:00.2938562Z Selecting previously unselected package poppler-data.
2026-12-23T04:52:00.2981951Z (Reading database ... 
2026-12-23T04:52:00.2982424Z (Reading database ... 5%
2026-12-23T04:52:00.2982635Z (Reading database ... 10%
2026-12-23T04:52:00.2982866Z (Reading database ... 15%
2026-12-23T04:52:00.2983016Z (Reading database ... 20%
2026-12-23T04:52:00.2983150Z (Reading database ... 25%
2026-12-23T04:52:00.2983289Z (Reading database ... 30%
2026-12-23T04:52:00.2983420Z (Reading database ... 35%
2026-12-23T04:52:00.2983561Z (Reading database ... 40%
2026-12-23T04:52:00.2983694Z (Reading database ... 45%
2026-12-23T04:52:00.2983831Z (Reading database ... 50%
2026-12-23T04:52:00.3003950Z (Reading database ... 55%
2026-12-23T04:52:00.3079255Z (Reading database ... 60%
2026-12-23T04:52:00.3094828Z (Reading database ... 65%
2026-12-23T04:52:00.3111801Z (Reading database ... 70%
2026-12-23T04:52:00.3126759Z (Reading database ... 75%
2026-12-23T04:52:00.3166388Z (Reading database ... 80%
2026-12-23T04:52:00.3273024Z (Reading database ... 85%
2026-12-23T04:52:00.3434754Z (Reading database ... 90%
2026-12-23T04:52:00.3517062Z (Reading database ... 95%
2026-12-23T04:52:00.3517303Z (Reading database ... 100%
2026-12-23T04:52:00.3517788Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T04:52:00.3553987Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T04:52:00.3563363Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T04:52:00.4995057Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T04:52:00.5105576Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T04:52:00.5118772Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:52:00.5346317Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T04:52:00.5458520Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:52:00.5465995Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:52:00.5920107Z Selecting previously unselected package poppler-utils.
2026-12-23T04:52:00.6039462Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:52:00.6049741Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:52:00.7158721Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:52:00.7174783Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T04:52:00.7250352Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:52:00.7273043Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:52:00.7293863Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:52:00.7407962Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:52:00.7430487Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:52:00.7587983Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:52:01.2097574Z 
2026-12-23T04:52:01.2098215Z Running kernel seems to be up-to-date.
2026-12-23T04:52:01.2098468Z 
2026-12-23T04:52:01.2098578Z Restarting services...
2026-12-23T04:52:01.2165310Z 
2026-12-23T04:52:01.2165743Z Service restarts being deferred:
2026-12-23T04:52:01.2166239Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:52:01.2166474Z 
2026-12-23T04:52:01.2166707Z No containers need to be restarted.
2026-12-23T04:52:01.2166848Z 
2026-12-23T04:52:01.2166944Z No user sessions are running outdated binaries.
2026-12-23T04:52:01.2167062Z 
2026-12-23T04:52:01.2167311Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:52:02.0401982Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T04:52:02.0402338Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T04:52:02.0434173Z shell: /usr/bin/bash -e {0}
2026-12-23T04:52:02.0434327Z env:
2026-12-23T04:52:02.0434485Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T04:52:02.0434679Z ##[endgroup]
2026-12-23T04:52:02.0778657Z TAP version 13
2026-12-23T04:52:02.6090285Z # Subtest: Chromium renders approved coverage
2026-12-23T04:52:02.6092509Z ok 1 - Chromium renders approved coverage
2026-12-23T04:52:02.6092943Z   ---
2026-12-23T04:52:02.6093312Z   duration_ms: 249.159982
2026-12-23T04:52:02.6093541Z   type: 'test'
2026-12-23T04:52:02.6093724Z   ...
2026-12-23T04:52:02.8577554Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:52:02.8578395Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:52:02.8578893Z   ---
2026-12-23T04:52:02.8579238Z   duration_ms: 194.374061
2026-12-23T04:52:02.8579488Z   type: 'test'
2026-12-23T04:52:02.8579678Z   ...
2026-12-23T04:52:02.8579961Z # Subtest: financial report rejects foreign site
2026-12-23T04:52:02.8580381Z ok 3 - financial report rejects foreign site
2026-12-23T04:52:02.8581131Z   ---
2026-12-23T04:52:02.8581332Z   duration_ms: 28.434015
2026-12-23T04:52:02.8581547Z   type: 'test'
2026-12-23T04:52:02.8581726Z   ...
2026-12-23T04:52:04.2723161Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T04:52:04.2723659Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T04:52:04.2723866Z   ---
2026-12-23T04:52:04.2724260Z   duration_ms: 696.358332
2026-12-23T04:52:04.2724502Z   type: 'test'
2026-12-23T04:52:04.2727999Z   ...
2026-12-23T04:52:04.2728313Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:52:04.2728873Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:52:04.2729293Z   ---
2026-12-23T04:52:04.2729464Z   duration_ms: 743.717223
2026-12-23T04:52:04.2729617Z   type: 'test'
2026-12-23T04:52:04.2729952Z   ...
2026-12-23T04:52:05.1066938Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:52:05.1067861Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:52:05.1068567Z   ---
2026-12-23T04:52:05.1068973Z   duration_ms: 864.251613
2026-12-23T04:52:05.1069674Z   type: 'test'
2026-12-23T04:52:05.1070010Z   ...
2026-12-23T04:52:05.1253896Z 1..6
2026-12-23T04:52:05.1254201Z # tests 6
2026-12-23T04:52:05.1254389Z # suites 0
2026-12-23T04:52:05.1254582Z # pass 6
2026-12-23T04:52:05.1254754Z # fail 0
2026-12-23T04:52:05.1254941Z # cancelled 0
2026-12-23T04:52:05.1255139Z # skipped 0
2026-12-23T04:52:05.1255316Z # todo 0
2026-12-23T04:52:05.1255523Z # duration_ms 3056.440508
2026-12-23T04:52:05.1363286Z ##[group]Run actions/upload-artifact@v4
2026-12-23T04:52:05.1363560Z with:
2026-12-23T04:52:05.1363760Z   name: synthetic-financial-visual-proof
2026-12-23T04:52:05.1364033Z   path: /tmp/competitive-financial*
2026-12-23T04:52:05.1364272Z   retention-days: 1
2026-12-23T04:52:05.1364496Z   if-no-files-found: error
2026-12-23T04:52:05.1364711Z   compression-level: 6
2026-12-23T04:52:05.1364910Z   overwrite: false
2026-12-23T04:52:05.1365105Z   include-hidden-files: false
2026-12-23T04:52:05.1365320Z ##[endgroup]
2026-12-23T04:52:05.2606930Z (node:3524) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:52:05.2607911Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:52:05.2671725Z With the provided path, there will be 5 files uploaded
2026-12-23T04:52:05.2672281Z Artifact name is valid!
2026-12-23T04:52:05.2672553Z Root directory input is valid!
2026-12-23T04:52:05.5002307Z Beginning upload of artifact content to blob storage
2026-12-23T04:52:05.5257713Z (node:3524) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T04:52:05.6039414Z Uploaded bytes 413175
2026-12-23T04:52:05.6170883Z Finished uploading artifact content to blob storage!
2026-12-23T04:52:05.6171531Z SHA256 digest of uploaded artifact zip is 8cde2ec5eedac4608836dbfdb234e1ff7b2da7e160a81e44976fe142bd1981b4
2026-12-23T04:52:05.6172513Z Finalizing artifact upload
2026-12-23T04:52:05.9768258Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17628157352
2026-12-23T04:52:05.9769119Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 413175 bytes. Artifact ID is 17628157352
2026-12-23T04:52:05.9773891Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51250731705/artifacts/17628157352
2026-12-23T04:52:05.9895851Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T04:52:05.9896175Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T04:52:05.9925820Z shell: /usr/bin/bash -e {0}
2026-12-23T04:52:05.9925981Z ##[endgroup]
2026-12-23T04:52:06.0245879Z TAP version 13
2026-12-23T04:52:06.2908392Z # (node:3544) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:52:06.2909096Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:52:07.8517168Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:52:07.8522975Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:52:07.8523553Z   ---
2026-12-23T04:52:07.8523843Z   duration_ms: 1558.764593
2026-12-23T04:52:07.8524075Z   type: 'test'
2026-12-23T04:52:07.8524252Z   ...
2026-12-23T04:52:09.3233555Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:52:09.3234175Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T04:52:09.3234627Z   ---
2026-12-23T04:52:09.3234834Z   duration_ms: 1470.401975
2026-12-23T04:52:09.3235639Z   type: 'test'
2026-12-23T04:52:09.3235820Z   ...
2026-12-23T04:52:09.4397128Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T04:52:09.4397951Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T04:52:09.4398252Z   ---
2026-12-23T04:52:09.4398456Z   duration_ms: 121.245776
2026-12-23T04:52:09.4398613Z   type: 'test'
2026-12-23T04:52:09.4398741Z   ...
2026-12-23T04:52:09.5500067Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T04:52:09.5500639Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T04:52:09.5500920Z   ---
2026-12-23T04:52:09.5501206Z   duration_ms: 110.037295
2026-12-23T04:52:09.5501520Z   type: 'test'
2026-12-23T04:52:09.5501707Z   ...
2026-12-23T04:52:09.6721454Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T04:52:09.6722219Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T04:52:09.6722573Z   ---
2026-12-23T04:52:09.6722769Z   duration_ms: 122.285974
2026-12-23T04:52:09.6722984Z   type: 'test'
2026-12-23T04:52:09.6723182Z   ...
2026-12-23T04:52:09.7831969Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T04:52:09.7833079Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T04:52:09.7833354Z   ---
2026-12-23T04:52:09.7833654Z   duration_ms: 110.794846
2026-12-23T04:52:09.7833883Z   type: 'test'
2026-12-23T04:52:09.7834131Z   ...
2026-12-23T04:52:09.8904975Z # Subtest: Chromium adapter generic unknown
2026-12-23T04:52:09.8905681Z ok 7 - Chromium adapter generic unknown
2026-12-23T04:52:09.8906004Z   ---
2026-12-23T04:52:09.8906185Z   duration_ms: 104.68084
2026-12-23T04:52:09.8906397Z   type: 'test'
2026-12-23T04:52:09.8906575Z   ...
2026-12-23T04:52:09.9916344Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T04:52:09.9919347Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T04:52:09.9919925Z   ---
2026-12-23T04:52:09.9920167Z   duration_ms: 103.306812
2026-12-23T04:52:09.9920426Z   type: 'test'
2026-12-23T04:52:09.9920613Z   ...
2026-12-23T04:52:10.1391234Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T04:52:10.1391738Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T04:52:10.1391940Z   ---
2026-12-23T04:52:10.1392075Z   duration_ms: 146.164544
2026-12-23T04:52:10.1392220Z   type: 'test'
2026-12-23T04:52:10.1392346Z   ...
2026-12-23T04:52:10.2645656Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T04:52:10.2646395Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T04:52:10.2646736Z   ---
2026-12-23T04:52:10.2647249Z   duration_ms: 126.880111
2026-12-23T04:52:10.2647625Z   type: 'test'
2026-12-23T04:52:10.2647915Z   ...
2026-12-23T04:52:10.4042567Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T04:52:10.4043563Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T04:52:10.4044623Z   ---
2026-12-23T04:52:10.4045196Z   duration_ms: 139.651792
2026-12-23T04:52:10.4045592Z   type: 'test'
2026-12-23T04:52:10.4045808Z   ...
2026-12-23T04:52:10.5382593Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T04:52:10.5383194Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T04:52:10.5383499Z   ---
2026-12-23T04:52:10.5383692Z   duration_ms: 134.10918
2026-12-23T04:52:10.5383891Z   type: 'test'
2026-12-23T04:52:10.5384069Z   ...
2026-12-23T04:52:10.6821612Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T04:52:10.6822674Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T04:52:10.6823460Z   ---
2026-12-23T04:52:10.6823882Z   duration_ms: 139.305437
2026-12-23T04:52:10.6824270Z   type: 'test'
2026-12-23T04:52:10.6824606Z   ...
2026-12-23T04:52:10.6825220Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T04:52:10.6825960Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T04:52:10.6826467Z   ---
2026-12-23T04:52:10.6826813Z   duration_ms: 0.607899
2026-12-23T04:52:10.6827746Z   type: 'test'
2026-12-23T04:52:10.6828097Z   ...
2026-12-23T04:52:10.6828888Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T04:52:10.6829331Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T04:52:10.6829616Z   ---
2026-12-23T04:52:10.6829793Z   duration_ms: 0.124308
2026-12-23T04:52:10.6829997Z   type: 'test'
2026-12-23T04:52:10.6830186Z   ...
2026-12-23T04:52:10.6830486Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T04:52:10.6830905Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T04:52:10.6831192Z   ---
2026-12-23T04:52:10.6831365Z   duration_ms: 0.109665
2026-12-23T04:52:10.6831565Z   type: 'test'
2026-12-23T04:52:10.6831761Z   ...
2026-12-23T04:52:10.6832140Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T04:52:10.6832665Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T04:52:10.6833014Z   ---
2026-12-23T04:52:10.6833187Z   duration_ms: 0.367506
2026-12-23T04:52:10.6833388Z   type: 'test'
2026-12-23T04:52:10.6833564Z   ...
2026-12-23T04:52:10.6833906Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T04:52:10.6834393Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T04:52:10.6834707Z   ---
2026-12-23T04:52:10.6834891Z   duration_ms: 0.071194
2026-12-23T04:52:10.6835091Z   type: 'test'
2026-12-23T04:52:10.6835265Z   ...
2026-12-23T04:52:10.6835577Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T04:52:10.6836001Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T04:52:10.6836180Z   ---
2026-12-23T04:52:10.6836302Z   duration_ms: 0.079447
2026-12-23T04:52:10.6836431Z   type: 'test'
2026-12-23T04:52:10.6836546Z   ...
2026-12-23T04:52:12.6285285Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:52:12.6286041Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:52:12.6286298Z   ---
2026-12-23T04:52:12.6286422Z   duration_ms: 1945.69146
2026-12-23T04:52:12.6286573Z   type: 'test'
2026-12-23T04:52:12.6286688Z   ...
2026-12-23T04:52:14.7796327Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:52:14.7797492Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:52:14.7798308Z   ---
2026-12-23T04:52:14.7798549Z   duration_ms: 2150.848043
2026-12-23T04:52:14.7798807Z   type: 'test'
2026-12-23T04:52:14.7798984Z   ...
2026-12-23T04:52:14.7799249Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T04:52:14.7799877Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T04:52:14.7800059Z   ---
2026-12-23T04:52:14.7800173Z   duration_ms: 0.508259
2026-12-23T04:52:14.7800301Z   type: 'test'
2026-12-23T04:52:14.7800430Z   ...
2026-12-23T04:52:16.7771947Z # Subtest: functional guarded platform fixture generic
2026-12-23T04:52:16.7772770Z ok 23 - functional guarded platform fixture generic
2026-12-23T04:52:16.7773080Z   ---
2026-12-23T04:52:16.7773282Z   duration_ms: 1997.714463
2026-12-23T04:52:16.7773528Z   type: 'test'
2026-12-23T04:52:16.7775146Z   ...
2026-12-23T04:52:18.7553898Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T04:52:18.7554667Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T04:52:18.7555193Z   ---
2026-12-23T04:52:18.7555671Z   duration_ms: 1978.344322
2026-12-23T04:52:18.7555923Z   type: 'test'
2026-12-23T04:52:18.7556116Z   ...
2026-12-23T04:52:20.7562257Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T04:52:20.7564137Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T04:52:20.7564329Z   ---
2026-12-23T04:52:20.7564468Z   duration_ms: 2000.907129
2026-12-23T04:52:20.7564607Z   type: 'test'
2026-12-23T04:52:20.7564725Z   ...
2026-12-23T04:52:22.7321994Z # Subtest: functional guarded platform fixture Magento
2026-12-23T04:52:22.7322718Z ok 26 - functional guarded platform fixture Magento
2026-12-23T04:52:22.7323212Z   ---
2026-12-23T04:52:22.7323545Z   duration_ms: 1975.68349
2026-12-23T04:52:22.7323904Z   type: 'test'
2026-12-23T04:52:22.7324208Z   ...
2026-12-23T04:52:24.7708788Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T04:52:24.7709584Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T04:52:24.7722809Z   ---
2026-12-23T04:52:24.7723076Z   duration_ms: 2029.057339
2026-12-23T04:52:24.7723299Z   type: 'test'
2026-12-23T04:52:24.7723476Z   ...
2026-12-23T04:52:24.7723762Z # Subtest: financial threshold boundaries after discount
2026-12-23T04:52:24.7724177Z ok 28 - financial threshold boundaries after discount
2026-12-23T04:52:24.7724432Z   ---
2026-12-23T04:52:24.7724616Z   duration_ms: 0.498586
2026-12-23T04:52:24.7724809Z   type: 'test'
2026-12-23T04:52:24.7724980Z   ...
2026-12-23T04:52:24.7725311Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:52:24.7725771Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:52:24.7726041Z   ---
2026-12-23T04:52:24.7726146Z   duration_ms: 0.194581
2026-12-23T04:52:24.7726274Z   type: 'test'
2026-12-23T04:52:24.7726383Z   ...
2026-12-23T04:52:24.7726569Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T04:52:24.7726838Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T04:52:24.7727015Z   ---
2026-12-23T04:52:24.7727117Z   duration_ms: 0.151486
2026-12-23T04:52:24.7727242Z   type: 'test'
2026-12-23T04:52:24.7727487Z   ...
2026-12-23T04:52:24.7727703Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T04:52:24.7727948Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T04:52:24.7728124Z   ---
2026-12-23T04:52:24.7728230Z   duration_ms: 0.077076
2026-12-23T04:52:24.7728352Z   type: 'test'
2026-12-23T04:52:24.7728466Z   ...
2026-12-23T04:52:24.9429537Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:52:24.9430330Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:52:24.9430793Z   ---
2026-12-23T04:52:24.9431060Z   duration_ms: 180.534172
2026-12-23T04:52:24.9431339Z   type: 'test'
2026-12-23T04:52:24.9431578Z   ...
2026-12-23T04:52:25.9520577Z # Subtest: guarded selector recovery approved
2026-12-23T04:52:25.9521550Z ok 33 - guarded selector recovery approved
2026-12-23T04:52:25.9521846Z   ---
2026-12-23T04:52:25.9522070Z   duration_ms: 1008.923437
2026-12-23T04:52:25.9522379Z   type: 'test'
2026-12-23T04:52:25.9522574Z   ...
2026-12-23T04:52:26.9485733Z # Subtest: guarded selector recovery missing
2026-12-23T04:52:26.9486072Z ok 34 - guarded selector recovery missing
2026-12-23T04:52:26.9486245Z   ---
2026-12-23T04:52:26.9486373Z   duration_ms: 996.458704
2026-12-23T04:52:26.9486511Z   type: 'test'
2026-12-23T04:52:26.9486641Z   ...
2026-12-23T04:52:27.9636460Z # Subtest: guarded selector recovery wrong-path
2026-12-23T04:52:27.9637251Z ok 35 - guarded selector recovery wrong-path
2026-12-23T04:52:27.9637975Z   ---
2026-12-23T04:52:27.9638317Z   duration_ms: 1014.694281
2026-12-23T04:52:27.9638669Z   type: 'test'
2026-12-23T04:52:27.9638985Z   ...
2026-12-23T04:52:28.9754699Z # Subtest: guarded selector recovery ambiguous
2026-12-23T04:52:28.9755265Z ok 36 - guarded selector recovery ambiguous
2026-12-23T04:52:28.9755795Z   ---
2026-12-23T04:52:28.9755980Z   duration_ms: 1012.277647
2026-12-23T04:52:28.9756137Z   type: 'test'
2026-12-23T04:52:28.9756260Z   ...
2026-12-23T04:52:29.9396279Z # Subtest: guarded selector recovery wrong-target
2026-12-23T04:52:29.9396832Z ok 37 - guarded selector recovery wrong-target
2026-12-23T04:52:29.9397119Z   ---
2026-12-23T04:52:29.9397306Z   duration_ms: 967.082861
2026-12-23T04:52:29.9397688Z   type: 'test'
2026-12-23T04:52:29.9397865Z   ...
2026-12-23T04:52:29.9534932Z 1..37
2026-12-23T04:52:29.9535158Z # tests 37
2026-12-23T04:52:29.9537806Z # suites 0
2026-12-23T04:52:29.9548588Z # pass 37
2026-12-23T04:52:29.9548778Z # fail 0
2026-12-23T04:52:29.9548971Z # cancelled 0
2026-12-23T04:52:29.9549209Z # skipped 0
2026-12-23T04:52:29.9549435Z # todo 0
2026-12-23T04:52:29.9549626Z # duration_ms 23936.502799
2026-12-23T04:52:29.9603843Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T04:52:29.9604092Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T04:52:29.9633420Z shell: /usr/bin/bash -e {0}
2026-12-23T04:52:29.9633557Z ##[endgroup]
2026-12-23T04:52:29.9939373Z TAP version 13
2026-12-23T04:52:30.2821723Z # (node:6061) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:52:30.2822464Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:52:30.2902650Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T04:52:30.2906263Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T04:52:30.2906643Z   ---
2026-12-23T04:52:30.2921414Z   duration_ms: 8.412749
2026-12-23T04:52:30.2921675Z   type: 'test'
2026-12-23T04:52:30.2921857Z   ...
2026-12-23T04:52:30.2922294Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:52:30.2922822Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:52:30.2923103Z   ---
2026-12-23T04:52:30.2923278Z   duration_ms: 0.722247
2026-12-23T04:52:30.2923483Z   type: 'test'
2026-12-23T04:52:30.2923656Z   ...
2026-12-23T04:52:30.2923916Z # Subtest: timeout before commit permits safe retry
2026-12-23T04:52:30.2924262Z ok 3 - timeout before commit permits safe retry
2026-12-23T04:52:30.2924426Z   ---
2026-12-23T04:52:30.2924543Z   duration_ms: 0.128564
2026-12-23T04:52:30.2924671Z   type: 'test'
2026-12-23T04:52:30.2924790Z   ...
2026-12-23T04:52:30.2924978Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T04:52:30.2925248Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T04:52:30.2925432Z   ---
2026-12-23T04:52:30.2925545Z   duration_ms: 0.107381
2026-12-23T04:52:30.2925674Z   type: 'test'
2026-12-23T04:52:30.2925790Z   ...
2026-12-23T04:52:30.2925959Z # Subtest: decline and cancellation never create orders
2026-12-23T04:52:30.2926187Z ok 5 - decline and cancellation never create orders
2026-12-23T04:52:30.2926348Z   ---
2026-12-23T04:52:30.2926465Z   duration_ms: 0.140702
2026-12-23T04:52:30.2926593Z   type: 'test'
2026-12-23T04:52:30.2926705Z   ...
2026-12-23T04:52:30.2926919Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:52:30.2927215Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:52:30.2927572Z   ---
2026-12-23T04:52:30.2927749Z   duration_ms: 6.273117
2026-12-23T04:52:30.2927939Z   type: 'test'
2026-12-23T04:52:30.2928054Z   ...
2026-12-23T04:52:30.7730826Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:52:30.7731662Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:52:30.7732067Z   ---
2026-12-23T04:52:30.7732287Z   duration_ms: 736.631781
2026-12-23T04:52:30.7732503Z   type: 'test'
2026-12-23T04:52:30.7732745Z   ...
2026-12-23T04:52:30.7896145Z 1..7
2026-12-23T04:52:30.7896372Z # tests 7
2026-12-23T04:52:30.7896556Z # suites 0
2026-12-23T04:52:30.7896724Z # pass 7
2026-12-23T04:52:30.7896887Z # fail 0
2026-12-23T04:52:30.7897057Z # cancelled 0
2026-12-23T04:52:30.7897239Z # skipped 0
2026-12-23T04:52:30.7897501Z # todo 0
2026-12-23T04:52:30.7897686Z # duration_ms 802.490158
2026-12-23T04:52:30.7963957Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T04:52:30.7964172Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T04:52:30.7993799Z shell: /usr/bin/bash -e {0}
2026-12-23T04:52:30.7993945Z ##[endgroup]
2026-12-23T04:52:30.8412575Z (node:6141) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:52:30.8413275Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:52:31.3524447Z 
2026-12-23T04:52:31.3525298Z Running 16 tests using 2 workers
2026-12-23T04:52:31.3525634Z 
2026-12-23T04:52:31.7149733Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (35ms)
2026-12-23T04:52:31.7331569Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (44ms)
2026-12-23T04:52:31.7429546Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (19ms)
2026-12-23T04:52:31.7559528Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (17ms)
2026-12-23T04:52:31.7622748Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (16ms)
2026-12-23T04:52:31.7735448Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (13ms)
2026-12-23T04:52:31.7872517Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (10ms)
2026-12-23T04:52:31.7946903Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (15ms)
2026-12-23T04:52:31.8056327Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (14ms)
2026-12-23T04:52:32.2280688Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (359ms)
2026-12-23T04:52:32.2294931Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (337ms)
2026-12-23T04:52:32.5049245Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (271ms)
2026-12-23T04:52:32.6264612Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (395ms)
2026-12-23T04:52:32.8228022Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (314ms)
2026-12-23T04:52:32.9354732Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (305ms)
2026-12-23T04:52:33.0532895Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (226ms)
2026-12-23T04:52:33.1041069Z 
2026-12-23T04:52:33.1044300Z   16 passed (1.9s)
2026-12-23T04:52:33.4798684Z 
2026-12-23T04:52:33.4799525Z Running 16 tests using 2 workers
2026-12-23T04:52:33.4800071Z 
2026-12-23T04:52:33.8249395Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (37ms)
2026-12-23T04:52:33.8451870Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (14ms)
2026-12-23T04:52:33.8505719Z   ✘   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (44ms)
2026-12-23T04:52:33.8908256Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (20ms)
2026-12-23T04:52:34.2259469Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (57ms)
2026-12-23T04:52:34.2759638Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (44ms)
2026-12-23T04:52:34.5903699Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (33ms)
2026-12-23T04:52:34.6338062Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (27ms)
2026-12-23T04:52:34.6509028Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (43ms)
2026-12-23T04:52:35.4200023Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (402ms)
2026-12-23T04:52:35.4562150Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (414ms)
2026-12-23T04:52:35.7373328Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (308ms)
2026-12-23T04:52:35.9101045Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (415ms)
2026-12-23T04:52:36.0548006Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (315ms)
2026-12-23T04:52:36.4281398Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (311ms)
2026-12-23T04:52:36.6728418Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (359ms)
2026-12-23T04:52:36.7247248Z 
2026-12-23T04:52:36.7250199Z 
2026-12-23T04:52:36.7255689Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T04:52:36.7256082Z 
2026-12-23T04:52:36.7256250Z     Error: API-TYPE price
2026-12-23T04:52:36.7256396Z 
2026-12-23T04:52:36.7256611Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:52:36.7256827Z 
2026-12-23T04:52:36.7256915Z     Expected: "number"
2026-12-23T04:52:36.7257122Z     Received: "string"
2026-12-23T04:52:36.7257244Z 
2026-12-23T04:52:36.7257486Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:52:36.7257824Z       38 |             const value=field(body,check.path);
2026-12-23T04:52:36.7258479Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:52:36.7259172Z          |                                                                                                                                            ^
2026-12-23T04:52:36.7259763Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:52:36.7260184Z       41 |           }
2026-12-23T04:52:36.7260376Z       42 |         }
2026-12-23T04:52:36.7260801Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-TUektQ/tests/api.spec.ts:39:140
2026-12-23T04:52:36.7261137Z 
2026-12-23T04:52:36.7261224Z     Error: API-VALUE price
2026-12-23T04:52:36.7261355Z 
2026-12-23T04:52:36.7261507Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:52:36.7261703Z 
2026-12-23T04:52:36.7261784Z     Expected: 1200
2026-12-23T04:52:36.7261970Z     Received: "1200"
2026-12-23T04:52:36.7262089Z 
2026-12-23T04:52:36.7262227Z       38 |             const value=field(body,check.path);
2026-12-23T04:52:36.7262843Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:52:36.7263601Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:52:36.7264057Z          |                                                                                             ^
2026-12-23T04:52:36.7264240Z       41 |           }
2026-12-23T04:52:36.7264364Z       42 |         }
2026-12-23T04:52:36.7264786Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:52:36.7265310Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-TUektQ/tests/api.spec.ts:40:93
2026-12-23T04:52:36.7265513Z 
2026-12-23T04:52:36.7267689Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T04:52:36.7267990Z 
2026-12-23T04:52:36.7268388Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:52:36.7269020Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:52:36.7269420Z     Usage:
2026-12-23T04:52:36.7269500Z 
2026-12-23T04:52:36.7269959Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:52:36.7270170Z 
2026-12-23T04:52:36.7270361Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:36.7270510Z 
2026-12-23T04:52:36.7270724Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:52:36.7271038Z 
2026-12-23T04:52:36.7271106Z     Error: API-CONTENT-TYPE
2026-12-23T04:52:36.7271194Z 
2026-12-23T04:52:36.7271274Z     expect(received).toMatch(expected)
2026-12-23T04:52:36.7271379Z 
2026-12-23T04:52:36.7271483Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T04:52:36.7271695Z     Received string:  "application/json-seq"
2026-12-23T04:52:36.7271800Z 
2026-12-23T04:52:36.7271895Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:52:36.7272155Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:52:36.7272504Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:52:36.7272774Z          |                                                 ^
2026-12-23T04:52:36.7273036Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:52:36.7273372Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:52:36.7273639Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:52:36.7273942Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-TUektQ/tests/api.spec.ts:34:49
2026-12-23T04:52:36.7274141Z 
2026-12-23T04:52:36.7274372Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:52:36.7274584Z 
2026-12-23T04:52:36.7274799Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:52:36.7275156Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:52:36.7275376Z     Usage:
2026-12-23T04:52:36.7275441Z 
2026-12-23T04:52:36.7275678Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:52:36.7275899Z 
2026-12-23T04:52:36.7276085Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:36.7276236Z 
2026-12-23T04:52:36.7276481Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T04:52:36.7276662Z 
2026-12-23T04:52:36.7276733Z     Error: API-HEADER X-Stock-Version
2026-12-23T04:52:36.7276837Z 
2026-12-23T04:52:36.7276925Z     expect(received).toContain(expected) // indexOf
2026-12-23T04:52:36.7277042Z 
2026-12-23T04:52:36.7277105Z     Expected substring: "v2"
2026-12-23T04:52:36.7277253Z     Received string:    "v1"
2026-12-23T04:52:36.7277473Z 
2026-12-23T04:52:36.7277725Z       27 |         const headers = r.headers();
2026-12-23T04:52:36.7278082Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:52:36.7278518Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T04:52:36.7278799Z          |                                                                    ^
2026-12-23T04:52:36.7279083Z       30 |         }
2026-12-23T04:52:36.7279317Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T04:52:36.7279584Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:52:36.7279887Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-TUektQ/tests/api.spec.ts:29:68
2026-12-23T04:52:36.7280089Z 
2026-12-23T04:52:36.7280315Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T04:52:36.7280660Z 
2026-12-23T04:52:36.7280872Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:52:36.7281245Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:52:36.7281446Z     Usage:
2026-12-23T04:52:36.7281514Z 
2026-12-23T04:52:36.7281730Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:52:36.7281945Z 
2026-12-23T04:52:36.7282129Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:36.7282276Z 
2026-12-23T04:52:36.7282478Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T04:52:36.7282659Z 
2026-12-23T04:52:36.7282716Z     Error: API-STATUS
2026-12-23T04:52:36.7282793Z 
2026-12-23T04:52:36.7282892Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:52:36.7283020Z 
2026-12-23T04:52:36.7283070Z     Expected: 204
2026-12-23T04:52:36.7283201Z     Received: 200
2026-12-23T04:52:36.7283267Z 
2026-12-23T04:52:36.7283385Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:52:36.7283547Z       24 |         }
2026-12-23T04:52:36.7283731Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:52:36.7283939Z          |                                          ^
2026-12-23T04:52:36.7284258Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:52:36.7284534Z       27 |         const headers = r.headers();
2026-12-23T04:52:36.7284746Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:52:36.7285054Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-TUektQ/tests/api.spec.ts:25:42
2026-12-23T04:52:36.7285255Z 
2026-12-23T04:52:36.7285466Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T04:52:36.7285685Z 
2026-12-23T04:52:36.7285898Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:52:36.7286242Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:52:36.7286442Z     Usage:
2026-12-23T04:52:36.7286506Z 
2026-12-23T04:52:36.7286720Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:52:36.7286998Z 
2026-12-23T04:52:36.7287180Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:36.7287333Z 
2026-12-23T04:52:36.7287719Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T04:52:36.7287903Z 
2026-12-23T04:52:36.7287966Z     Error: API-JSON-PARSE
2026-12-23T04:52:36.7288050Z 
2026-12-23T04:52:36.7288193Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:52:36.7288646Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:52:36.7288979Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:52:36.7289232Z          |                                                           ^
2026-12-23T04:52:36.7289522Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:52:36.7289783Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:52:36.7289986Z       38 |             const value=field(body,check.path);
2026-12-23T04:52:36.7290285Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-TUektQ/tests/api.spec.ts:35:59
2026-12-23T04:52:36.7290650Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-TUektQ/tests/api.spec.ts:35:24
2026-12-23T04:52:36.7290849Z 
2026-12-23T04:52:36.7291070Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T04:52:36.7291276Z 
2026-12-23T04:52:36.7291485Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:52:36.7291828Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:52:36.7292031Z     Usage:
2026-12-23T04:52:36.7292105Z 
2026-12-23T04:52:36.7292334Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:52:36.7292539Z 
2026-12-23T04:52:36.7292719Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:36.7292869Z 
2026-12-23T04:52:36.7293074Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T04:52:36.7293254Z 
2026-12-23T04:52:36.7293310Z     Error: API-STATUS
2026-12-23T04:52:36.7293388Z 
2026-12-23T04:52:36.7293482Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:52:36.7293623Z 
2026-12-23T04:52:36.7293677Z     Expected: 404
2026-12-23T04:52:36.7293793Z     Received: 403
2026-12-23T04:52:36.7293866Z 
2026-12-23T04:52:36.7293975Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:52:36.7294132Z       24 |         }
2026-12-23T04:52:36.7294313Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:52:36.7294529Z          |                                          ^
2026-12-23T04:52:36.7294840Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:52:36.7295095Z       27 |         const headers = r.headers();
2026-12-23T04:52:36.7295311Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:52:36.7295617Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-TUektQ/tests/api.spec.ts:25:42
2026-12-23T04:52:36.7295814Z 
2026-12-23T04:52:36.7296147Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T04:52:36.7296357Z 
2026-12-23T04:52:36.7296566Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:52:36.7296920Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:52:36.7297223Z     Usage:
2026-12-23T04:52:36.7297287Z 
2026-12-23T04:52:36.7297658Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:52:36.7297876Z 
2026-12-23T04:52:36.7298058Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:36.7298207Z 
2026-12-23T04:52:36.7298415Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T04:52:36.7298597Z 
2026-12-23T04:52:36.7298671Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T04:52:36.7298769Z 
2026-12-23T04:52:36.7298858Z     expect(received).toHaveLength(expected)
2026-12-23T04:52:36.7298971Z 
2026-12-23T04:52:36.7299030Z     Expected length: 1
2026-12-23T04:52:36.7299160Z     Received length: 2
2026-12-23T04:52:36.7299386Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T04:52:36.7299559Z 
2026-12-23T04:52:36.7299644Z       40 |         const body=await r.json();
2026-12-23T04:52:36.7299860Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T04:52:36.7300132Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T04:52:36.7300374Z          |                                                   ^
2026-12-23T04:52:36.7300733Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T04:52:36.7301042Z       44 |       });
2026-12-23T04:52:36.7301161Z       45 |     }
2026-12-23T04:52:36.7301446Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-TUektQ/tests/sandbox.spec.ts:42:51
2026-12-23T04:52:36.7301655Z 
2026-12-23T04:52:36.7301864Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:52:36.7302286Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T04:52:36.7302674Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:36.7302826Z 
2026-12-23T04:52:36.7303028Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:52:36.7303385Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T04:52:36.7303753Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:36.7303897Z 
2026-12-23T04:52:36.7304237Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T04:52:36.7304457Z 
2026-12-23T04:52:36.7304660Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:52:36.7305031Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:52:36.7305350Z     Usage:
2026-12-23T04:52:36.7305416Z 
2026-12-23T04:52:36.7305670Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:52:36.7305898Z 
2026-12-23T04:52:36.7306081Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:36.7306230Z 
2026-12-23T04:52:36.7306451Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T04:52:36.7306637Z 
2026-12-23T04:52:36.7306709Z     Error: CRM-RECEIPT-MISSING
2026-12-23T04:52:36.7306807Z 
2026-12-23T04:52:36.7306908Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:52:36.7307033Z 
2026-12-23T04:52:36.7307090Z     - Expected  - 6
2026-12-23T04:52:36.7307216Z     + Received  + 1
2026-12-23T04:52:36.7307290Z 
2026-12-23T04:52:36.7307451Z     - Array [
2026-12-23T04:52:36.7307580Z     -   Object {
2026-12-23T04:52:36.7307721Z     -     "email": "qa@example.invalid",
2026-12-23T04:52:36.7307918Z     -     "message": "Synthetic QA fixture message",
2026-12-23T04:52:36.7308075Z     -   },
2026-12-23T04:52:36.7308276Z     - ]
2026-12-23T04:52:36.7317232Z     + Array []
2026-12-23T04:52:36.7317515Z 
2026-12-23T04:52:36.7317679Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T04:52:36.7317891Z       72 |       const body=await r.json();
2026-12-23T04:52:36.7318244Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T04:52:36.7318576Z          |                                                   ^
2026-12-23T04:52:36.7318745Z       74 |     });
2026-12-23T04:52:36.7318863Z       75 |   });
2026-12-23T04:52:36.7318988Z       76 | }
2026-12-23T04:52:36.7319250Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-TUektQ/tests/sandbox.spec.ts:73:51
2026-12-23T04:52:36.7319474Z 
2026-12-23T04:52:36.7319720Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:52:36.7320118Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T04:52:36.7320494Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:36.7320644Z 
2026-12-23T04:52:36.7320843Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:52:36.7321195Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T04:52:36.7321562Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:36.7321711Z 
2026-12-23T04:52:36.7321937Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T04:52:36.7322141Z 
2026-12-23T04:52:36.7322353Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:52:36.7322919Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:52:36.7323140Z     Usage:
2026-12-23T04:52:36.7323200Z 
2026-12-23T04:52:36.7323439Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:52:36.7323657Z 
2026-12-23T04:52:36.7323843Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:36.7323985Z 
2026-12-23T04:52:36.7324035Z   8 failed
2026-12-23T04:52:36.7324304Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T04:52:36.7324775Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:52:36.7325150Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T04:52:36.7325523Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T04:52:36.7325913Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T04:52:36.7326285Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T04:52:36.7326672Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T04:52:36.7327055Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T04:52:36.7327289Z   8 passed (3.3s)
2026-12-23T04:52:37.0935228Z 
2026-12-23T04:52:37.0949184Z Running 16 tests using 2 workers
2026-12-23T04:52:37.0949371Z 
2026-12-23T04:52:37.4259870Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (35ms)
2026-12-23T04:52:37.4340976Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (34ms)
2026-12-23T04:52:37.4536200Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (20ms)
2026-12-23T04:52:37.4743818Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (16ms)
2026-12-23T04:52:37.4879008Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (7ms)
2026-12-23T04:52:37.4886898Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (30ms)
2026-12-23T04:52:37.5048724Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (12ms)
2026-12-23T04:52:37.5179064Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (10ms)
2026-12-23T04:52:37.8843020Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (289ms)
2026-12-23T04:52:37.9483316Z   ✓  10 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (42ms)
2026-12-23T04:52:38.1630820Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (269ms)
2026-12-23T04:52:38.3498819Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (345ms)
2026-12-23T04:52:38.5700748Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (403ms)
2026-12-23T04:52:38.7123695Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (358ms)
2026-12-23T04:52:38.9128038Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (338ms)
2026-12-23T04:52:38.9593489Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (241ms)
2026-12-23T04:52:39.0103473Z 
2026-12-23T04:52:39.0106332Z 
2026-12-23T04:52:39.0111919Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:52:39.0112289Z 
2026-12-23T04:52:39.0112357Z     Error: API-VALUE items
2026-12-23T04:52:39.0112455Z 
2026-12-23T04:52:39.0112566Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:52:39.0112721Z 
2026-12-23T04:52:39.0112781Z     - Expected  - 1
2026-12-23T04:52:39.0112913Z     + Received  + 1
2026-12-23T04:52:39.0112983Z 
2026-12-23T04:52:39.0113039Z       Array [
2026-12-23T04:52:39.0113162Z         Object {
2026-12-23T04:52:39.0113287Z           "page": 2,
2026-12-23T04:52:39.0113424Z     -     "sku": "T44",
2026-12-23T04:52:39.0113552Z     +     "sku": "T43",
2026-12-23T04:52:39.0113677Z         },
2026-12-23T04:52:39.0113795Z       ]
2026-12-23T04:52:39.0113855Z 
2026-12-23T04:52:39.0113957Z       38 |             const value=field(body,check.path);
2026-12-23T04:52:39.0114375Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:52:39.0114859Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:52:39.0115196Z          |                                                                                             ^
2026-12-23T04:52:39.0115388Z       41 |           }
2026-12-23T04:52:39.0115517Z       42 |         }
2026-12-23T04:52:39.0115949Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:52:39.0116497Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-TUektQ/tests/api.spec.ts:40:93
2026-12-23T04:52:39.0116699Z 
2026-12-23T04:52:39.0117001Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:52:39.0117322Z 
2026-12-23T04:52:39.0117700Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:52:39.0118079Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:52:39.0118456Z     Usage:
2026-12-23T04:52:39.0118573Z 
2026-12-23T04:52:39.0118965Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:52:39.0119341Z 
2026-12-23T04:52:39.0119649Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:39.0119898Z 
2026-12-23T04:52:39.0119976Z   1 failed
2026-12-23T04:52:39.0120289Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:52:39.0120535Z   15 passed (1.9s)
2026-12-23T04:52:39.0265784Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T04:52:39.0406989Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T04:52:39.0407282Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T04:52:39.0438920Z shell: /usr/bin/bash -e {0}
2026-12-23T04:52:39.0439072Z ##[endgroup]
2026-12-23T04:52:39.0771047Z TAP version 13
2026-12-23T04:52:39.1095700Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T04:52:39.1108732Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T04:52:39.1109061Z   ---
2026-12-23T04:52:39.1109295Z   duration_ms: 0.684961
2026-12-23T04:52:39.1109545Z   type: 'test'
2026-12-23T04:52:39.1109734Z   ...
2026-12-23T04:52:39.1109950Z # Subtest: API-VALUE price
2026-12-23T04:52:39.1110201Z ok 2 - API-VALUE price
2026-12-23T04:52:39.1110413Z   ---
2026-12-23T04:52:39.1110599Z   duration_ms: 0.249226
2026-12-23T04:52:39.1110814Z   type: 'test'
2026-12-23T04:52:39.1111008Z   ...
2026-12-23T04:52:39.1111207Z # Subtest: ECONNREFUSED
2026-12-23T04:52:39.1111435Z ok 3 - ECONNREFUSED
2026-12-23T04:52:39.1111713Z   ---
2026-12-23T04:52:39.1111895Z   duration_ms: 0.05995
2026-12-23T04:52:39.1112109Z   type: 'test'
2026-12-23T04:52:39.1112302Z   ...
2026-12-23T04:52:39.1112537Z # Subtest: strict mode violation
2026-12-23T04:52:39.1112807Z ok 4 - strict mode violation
2026-12-23T04:52:39.1113050Z   ---
2026-12-23T04:52:39.1113234Z   duration_ms: 0.653244
2026-12-23T04:52:39.1113446Z   type: 'test'
2026-12-23T04:52:39.1113641Z   ...
2026-12-23T04:52:39.1113847Z # Subtest: arbitrary failure
2026-12-23T04:52:39.1114097Z ok 5 - arbitrary failure
2026-12-23T04:52:39.1114307Z   ---
2026-12-23T04:52:39.1114499Z   duration_ms: 0.187372
2026-12-23T04:52:39.1114715Z   type: 'test'
2026-12-23T04:52:39.1114900Z   ...
2026-12-23T04:52:39.1115173Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T04:52:39.1115526Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T04:52:39.1115802Z   ---
2026-12-23T04:52:39.1115995Z   duration_ms: 0.084227
2026-12-23T04:52:39.1116211Z   type: 'test'
2026-12-23T04:52:39.1116400Z   ...
2026-12-23T04:52:39.1116808Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:52:39.1117550Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:52:39.1119189Z   ---
2026-12-23T04:52:39.1119515Z   duration_ms: 0.669348
2026-12-23T04:52:39.1119977Z   type: 'test'
2026-12-23T04:52:39.1120198Z   ...
2026-12-23T04:52:39.1169737Z 1..7
2026-12-23T04:52:39.1169968Z # tests 7
2026-12-23T04:52:39.1170161Z # suites 0
2026-12-23T04:52:39.1170354Z # pass 7
2026-12-23T04:52:39.1170540Z # fail 0
2026-12-23T04:52:39.1170729Z # cancelled 0
2026-12-23T04:52:39.1170931Z # skipped 0
2026-12-23T04:52:39.1171127Z # todo 0
2026-12-23T04:52:39.1171325Z # duration_ms 47.480479
2026-12-23T04:52:39.1240485Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T04:52:39.1240801Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T04:52:39.1271217Z shell: /usr/bin/bash -e {0}
2026-12-23T04:52:39.1271362Z ##[endgroup]
2026-12-23T04:52:39.1597139Z TAP version 13
2026-12-23T04:52:39.5453058Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T04:52:39.5453433Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T04:52:39.5453625Z   ---
2026-12-23T04:52:39.5453796Z   duration_ms: 134.28506
2026-12-23T04:52:39.5453937Z   type: 'test'
2026-12-23T04:52:39.5454057Z   ...
2026-12-23T04:52:39.6556693Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T04:52:39.6557801Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T04:52:39.6558340Z   ---
2026-12-23T04:52:39.6558705Z   duration_ms: 108.853131
2026-12-23T04:52:39.6559071Z   type: 'test'
2026-12-23T04:52:39.6559414Z   ...
2026-12-23T04:52:39.7845526Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T04:52:39.7846777Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T04:52:39.7847502Z   ---
2026-12-23T04:52:39.7847754Z   duration_ms: 131.030012
2026-12-23T04:52:39.7847983Z   type: 'test'
2026-12-23T04:52:39.7848172Z   ...
2026-12-23T04:52:39.8845551Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T04:52:39.8868642Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T04:52:39.8869378Z   ---
2026-12-23T04:52:39.8869589Z   duration_ms: 99.944961
2026-12-23T04:52:39.8869820Z   type: 'test'
2026-12-23T04:52:39.8870003Z   ...
2026-12-23T04:52:39.9810547Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T04:52:39.9811066Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T04:52:39.9811324Z   ---
2026-12-23T04:52:39.9811546Z   duration_ms: 96.740267
2026-12-23T04:52:39.9811747Z   type: 'test'
2026-12-23T04:52:39.9811916Z   ...
2026-12-23T04:52:39.9986913Z 1..5
2026-12-23T04:52:39.9987126Z # tests 5
2026-12-23T04:52:39.9987306Z # suites 0
2026-12-23T04:52:39.9987571Z # pass 5
2026-12-23T04:52:39.9987737Z # fail 0
2026-12-23T04:52:39.9987910Z # cancelled 0
2026-12-23T04:52:39.9988100Z # skipped 0
2026-12-23T04:52:39.9988268Z # todo 0
2026-12-23T04:52:39.9988495Z # duration_ms 846.528878
2026-12-23T04:52:40.0054813Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T04:52:40.0055127Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T04:52:40.0084902Z shell: /usr/bin/bash -e {0}
2026-12-23T04:52:40.0085051Z ##[endgroup]
2026-12-23T04:52:40.0405001Z TAP version 13
2026-12-23T04:52:40.3140624Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T04:52:40.3163923Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T04:52:40.3164308Z   ---
2026-12-23T04:52:40.3164519Z   duration_ms: 1.087888
2026-12-23T04:52:40.3164746Z   type: 'test'
2026-12-23T04:52:40.3164934Z   ...
2026-12-23T04:52:40.3165169Z # Subtest: rejects foreign run and site
2026-12-23T04:52:40.3184337Z ok 2 - rejects foreign run and site
2026-12-23T04:52:40.3184979Z   ---
2026-12-23T04:52:40.3185347Z   duration_ms: 0.221624
2026-12-23T04:52:40.3185736Z   type: 'test'
2026-12-23T04:52:40.3186067Z   ...
2026-12-23T04:52:40.3186633Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T04:52:40.3187279Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T04:52:40.3187947Z   ---
2026-12-23T04:52:40.3188280Z   duration_ms: 0.128324
2026-12-23T04:52:40.3188632Z   type: 'test'
2026-12-23T04:52:40.3188956Z   ...
2026-12-23T04:52:40.5354061Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T04:52:40.5354691Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T04:52:40.5355181Z   ---
2026-12-23T04:52:40.5355460Z   duration_ms: 227.050202
2026-12-23T04:52:40.5355678Z   type: 'test'
2026-12-23T04:52:40.5355862Z   ...
2026-12-23T04:52:40.5511479Z 1..4
2026-12-23T04:52:40.5511680Z # tests 4
2026-12-23T04:52:40.5511830Z # suites 0
2026-12-23T04:52:40.5511993Z # pass 4
2026-12-23T04:52:40.5512114Z # fail 0
2026-12-23T04:52:40.5512283Z # cancelled 0
2026-12-23T04:52:40.5512451Z # skipped 0
2026-12-23T04:52:40.5512589Z # todo 0
2026-12-23T04:52:40.5513010Z # duration_ms 517.936072
2026-12-23T04:52:40.5629185Z Post job cleanup.
2026-12-23T04:52:40.6472472Z (node:7599) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:52:40.6472966Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:52:40.6645344Z Post job cleanup.
2026-12-23T04:52:40.7256092Z [command]/usr/bin/git version
2026-12-23T04:52:40.7290722Z git version 2.56.1
2026-12-23T04:52:40.7314420Z Temporarily overriding HOME='/home/runner/work/_temp/c64aaade-69e5-4c74-aeba-6ac605f92c6e' before making global git config changes
2026-12-23T04:52:40.7315255Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:52:40.7318161Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:52:40.7353236Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:52:40.7384303Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:52:40.7668533Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:52:40.7728956Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:52:40.8051425Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:52:40.8073899Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:52:40.8429949Z Cleaning up orphan processes
2026-12-23T04:52:40.8708736Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
