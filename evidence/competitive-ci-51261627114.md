2026-12-23T06:01:27.6942879Z Current runner version: '2.338.2'
2026-12-23T06:01:27.6969995Z ##[group]Runner Image Provisioner
2026-12-23T06:01:27.6970863Z Hosted Compute Agent
2026-12-23T06:01:27.6971649Z Version: 20261207.648
2026-12-23T06:01:27.6972266Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T06:01:27.6972982Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T06:01:27.6973725Z Worker ID: {0aaf75f4-d899-435b-8cad-b7eb24fd5208}
2026-12-23T06:01:27.6974420Z Region: eastus
2026-12-23T06:01:27.6975075Z Cloud: Azure
2026-12-23T06:01:27.6975610Z ##[endgroup]
2026-12-23T06:01:27.6977210Z ##[group]Operating System
2026-12-23T06:01:27.6977939Z Ubuntu
2026-12-23T06:01:27.6978446Z 26.04.1
2026-12-23T06:01:27.6979392Z LTS
2026-12-23T06:01:27.6980118Z ##[endgroup]
2026-12-23T06:01:27.6980709Z ##[group]Runner Image
2026-12-23T06:01:27.6981367Z Image: ubuntu-26.04
2026-12-23T06:01:27.6981929Z Version: 20261214.36.1
2026-12-23T06:01:27.6983265Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T06:01:27.6984777Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T06:01:27.6985771Z ##[endgroup]
2026-12-23T06:01:27.6986907Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T06:01:27.6989130Z Contents: read
2026-12-23T06:01:27.6989894Z Metadata: read
2026-12-23T06:01:27.6990531Z ##[endgroup]
2026-12-23T06:01:27.6993233Z Secret source: Actions
2026-12-23T06:01:27.6994339Z Cache mode: write
2026-12-23T06:01:27.6995580Z Prepare workflow directory
2026-12-23T06:01:27.7330966Z Prepare all required actions
2026-12-23T06:01:27.7400712Z Getting action download info
2026-12-23T06:01:27.9848066Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T06:01:28.1262792Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T06:01:28.1960330Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T06:01:28.3900241Z Complete job name: dashboard
2026-12-23T06:01:28.4857433Z ##[group]Run actions/checkout@v4
2026-12-23T06:01:28.4858338Z with:
2026-12-23T06:01:28.4858782Z   persist-credentials: false
2026-12-23T06:01:28.4859325Z   repository: babis96/QA-Workstation-
2026-12-23T06:01:28.4863130Z   token: ***
2026-12-23T06:01:28.4863552Z   ssh-strict: true
2026-12-23T06:01:28.4863991Z   ssh-user: git
2026-12-23T06:01:28.4864405Z   clean: true
2026-12-23T06:01:28.4864835Z   sparse-checkout-cone-mode: true
2026-12-23T06:01:28.4865351Z   fetch-depth: 1
2026-12-23T06:01:28.4865788Z   fetch-tags: false
2026-12-23T06:01:28.4866231Z   show-progress: true
2026-12-23T06:01:28.4866668Z   lfs: false
2026-12-23T06:01:28.4867068Z   submodules: false
2026-12-23T06:01:28.4867515Z   set-safe-directory: true
2026-12-23T06:01:28.4868013Z   allow-unsafe-pr-checkout: false
2026-12-23T06:01:28.4869162Z ##[endgroup]
2026-12-23T06:01:28.5936478Z Syncing repository: babis96/QA-Workstation-
2026-12-23T06:01:28.5939160Z ##[group]Getting Git version info
2026-12-23T06:01:28.5940800Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T06:01:28.5942668Z [command]/usr/bin/git version
2026-12-23T06:01:28.5943517Z git version 2.56.1
2026-12-23T06:01:28.5949068Z ##[endgroup]
2026-12-23T06:01:28.5964675Z Temporarily overriding HOME='/home/runner/work/_temp/aec6e811-0620-4a05-b7c3-007fd54fdf8b' before making global git config changes
2026-12-23T06:01:28.5967119Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T06:01:28.5969200Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:01:28.6038760Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T06:01:28.6042407Z ##[group]Initializing the repository
2026-12-23T06:01:28.6047622Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:01:28.6164291Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T06:01:28.6166448Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T06:01:28.6167488Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T06:01:28.6168303Z hint: call:
2026-12-23T06:01:28.6169249Z hint:
2026-12-23T06:01:28.6170064Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T06:01:28.6170707Z hint:
2026-12-23T06:01:28.6171551Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T06:01:28.6172529Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T06:01:28.6173474Z hint:
2026-12-23T06:01:28.6174232Z hint: 	git branch -m <name>
2026-12-23T06:01:28.6175069Z hint:
2026-12-23T06:01:28.6176160Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T06:01:28.6177955Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T06:01:28.6191942Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T06:01:28.6249479Z ##[endgroup]
2026-12-23T06:01:28.6250998Z ##[group]Disabling automatic garbage collection
2026-12-23T06:01:28.6253765Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T06:01:28.6290603Z ##[endgroup]
2026-12-23T06:01:28.6291553Z ##[group]Setting up auth
2026-12-23T06:01:28.6302382Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:01:28.6341669Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:01:28.6892649Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:01:28.6945718Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:01:28.7250109Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:01:28.7303161Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:01:28.7608222Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T06:01:28.7653276Z ##[endgroup]
2026-12-23T06:01:28.7654268Z ##[group]Fetching the repository
2026-12-23T06:01:28.7667597Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +6fec86749b600ea5f80ce9c1f693095581033813:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T06:01:29.3822440Z From https://github.com/babis96/QA-Workstation-
2026-12-23T06:01:29.3824931Z  * [new ref]         6fec86749b600ea5f80ce9c1f693095581033813 -> origin/design/qa-competitive-advantage
2026-12-23T06:01:29.3831566Z ##[endgroup]
2026-12-23T06:01:29.3833259Z ##[group]Determining the checkout info
2026-12-23T06:01:29.3834870Z ##[endgroup]
2026-12-23T06:01:29.3839318Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T06:01:29.3899157Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T06:01:29.3934942Z ##[group]Checking out the ref
2026-12-23T06:01:29.3947561Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T06:01:29.4351868Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T06:01:29.4355614Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T06:01:29.4364571Z ##[endgroup]
2026-12-23T06:01:29.4493588Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T06:01:29.4495795Z 6fec86749b600ea5f80ce9c1f693095581033813
2026-12-23T06:01:29.4498247Z ##[group]Removing auth
2026-12-23T06:01:29.4500614Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:01:29.4506846Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:01:29.4773561Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:01:29.4797134Z http.https://github.com/.extraheader
2026-12-23T06:01:29.4805033Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T06:01:29.4839275Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:01:29.5131885Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:01:29.5168135Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:01:29.5455403Z ##[endgroup]
2026-12-23T06:01:29.5878615Z ##[group]Run actions/setup-node@v4
2026-12-23T06:01:29.5879925Z with:
2026-12-23T06:01:29.5880711Z   node-version: 22
2026-12-23T06:01:29.5881576Z   always-auth: false
2026-12-23T06:01:29.5882480Z   check-latest: false
2026-12-23T06:01:29.5892000Z   token: ***
2026-12-23T06:01:29.5892824Z ##[endgroup]
2026-12-23T06:01:29.7519389Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T06:01:29.7523568Z (node:2439) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:01:29.7527688Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:01:29.7531905Z ##[group]Environment details
2026-12-23T06:01:30.2057512Z node: v22.24.0
2026-12-23T06:01:30.2058405Z npm: 10.9.9
2026-12-23T06:01:30.2059078Z yarn: 1.22.22
2026-12-23T06:01:30.2060670Z ##[endgroup]
2026-12-23T06:01:30.2247918Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T06:01:30.2248823Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T06:01:30.2297418Z shell: /usr/bin/bash -e {0}
2026-12-23T06:01:30.2297940Z ##[endgroup]
2026-12-23T06:01:30.2836182Z TAP version 13
2026-12-23T06:01:30.5460656Z # Subtest: missing approval never reports coverage
2026-12-23T06:01:30.5471941Z ok 1 - missing approval never reports coverage
2026-12-23T06:01:30.5473868Z   ---
2026-12-23T06:01:30.5475239Z   duration_ms: 46.399815
2026-12-23T06:01:30.5476657Z   type: 'test'
2026-12-23T06:01:30.5477966Z   ...
2026-12-23T06:01:30.5479538Z # Subtest: approved scope retains missing requirements
2026-12-23T06:01:30.5481491Z ok 2 - approved scope retains missing requirements
2026-12-23T06:01:30.5482930Z   ---
2026-12-23T06:01:30.5484188Z   duration_ms: 52.024483
2026-12-23T06:01:30.5485506Z   type: 'test'
2026-12-23T06:01:30.5486753Z   ...
2026-12-23T06:01:30.5488234Z # Subtest: wrong run fails closed
2026-12-23T06:01:30.5489956Z ok 3 - wrong run fails closed
2026-12-23T06:01:30.5491382Z   ---
2026-12-23T06:01:30.5492576Z   duration_ms: 42.113034
2026-12-23T06:01:30.5493892Z   type: 'test'
2026-12-23T06:01:30.5495093Z   ...
2026-12-23T06:01:30.5496673Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T06:01:30.5498436Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T06:01:30.5500096Z   ---
2026-12-23T06:01:30.5501332Z   duration_ms: 42.230977
2026-12-23T06:01:30.5502620Z   type: 'test'
2026-12-23T06:01:30.5503796Z   ...
2026-12-23T06:01:30.5505118Z # Subtest: out of scope fails closed
2026-12-23T06:01:30.5506691Z ok 5 - out of scope fails closed
2026-12-23T06:01:30.5507941Z   ---
2026-12-23T06:01:30.5508906Z   duration_ms: 40.040648
2026-12-23T06:01:30.5510153Z   type: 'test'
2026-12-23T06:01:30.5511344Z   ...
2026-12-23T06:01:30.5583688Z 1..5
2026-12-23T06:01:30.5584549Z # tests 5
2026-12-23T06:01:30.5585814Z # suites 0
2026-12-23T06:01:30.5586688Z # pass 5
2026-12-23T06:01:30.5587462Z # fail 0
2026-12-23T06:01:30.5588288Z # cancelled 0
2026-12-23T06:01:30.5589112Z # skipped 0
2026-12-23T06:01:30.5590104Z # todo 0
2026-12-23T06:01:30.5590991Z # duration_ms 289.753156
2026-12-23T06:01:30.5696963Z ##[group]Run npm ci --ignore-scripts
2026-12-23T06:01:30.5697540Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T06:01:30.5736559Z shell: /usr/bin/bash -e {0}
2026-12-23T06:01:30.5737022Z ##[endgroup]
2026-12-23T06:01:32.1795516Z 
2026-12-23T06:01:32.1796645Z added 5 packages, and audited 6 packages in 2s
2026-12-23T06:01:32.1806886Z 
2026-12-23T06:01:32.1807232Z found 0 vulnerabilities
2026-12-23T06:01:32.2259274Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T06:01:32.2260139Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T06:01:32.2298933Z shell: /usr/bin/bash -e {0}
2026-12-23T06:01:32.2299255Z ##[endgroup]
2026-12-23T06:01:33.3358681Z Installing dependencies...
2026-12-23T06:01:33.3456708Z Switching to root user to install dependencies...
2026-12-23T06:01:33.4681423Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:01:33.4991713Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T06:01:33.5162803Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T06:01:33.5233313Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T06:01:33.5280989Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T06:01:33.5323293Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T06:01:33.5466343Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T06:01:33.5687391Z Get:8 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T06:01:33.5812601Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T06:01:33.5921217Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T06:01:33.5985392Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T06:01:33.6031990Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T06:01:33.6052267Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T06:01:33.6187391Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T06:01:33.6189223Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T06:01:33.6201079Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T06:01:33.6230892Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T06:01:33.6253835Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T06:01:33.6758136Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T06:01:33.6795640Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T06:01:33.6821202Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T06:01:33.6836868Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T06:01:33.6851073Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T06:01:36.8130248Z Fetched 6229 kB in 1s (11.4 MB/s)
2026-12-23T06:01:37.6000613Z Reading package lists...
2026-12-23T06:01:37.6283342Z Reading package lists...
2026-12-23T06:01:37.8301947Z Building dependency tree...
2026-12-23T06:01:37.8309246Z Reading state information...
2026-12-23T06:01:37.8681808Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T06:01:37.8682507Z libasound2t64 set to manually installed.
2026-12-23T06:01:37.8683181Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:01:37.8683856Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T06:01:37.8684501Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:01:37.8685094Z libatk1.0-0t64 set to manually installed.
2026-12-23T06:01:37.8685724Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:01:37.8686847Z libatspi2.0-0t64 set to manually installed.
2026-12-23T06:01:37.8687418Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T06:01:37.8687938Z libcairo2 set to manually installed.
2026-12-23T06:01:37.8688522Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T06:01:37.8689103Z libcups2t64 set to manually installed.
2026-12-23T06:01:37.8690010Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T06:01:37.8690577Z libdbus-1-3 set to manually installed.
2026-12-23T06:01:37.8691173Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T06:01:37.8691736Z libdrm2 set to manually installed.
2026-12-23T06:01:37.8692296Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T06:01:37.8692733Z libgbm1 set to manually installed.
2026-12-23T06:01:37.8693178Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T06:01:37.8693594Z libglib2.0-0t64 set to manually installed.
2026-12-23T06:01:37.8694034Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T06:01:37.8694425Z libnspr4 set to manually installed.
2026-12-23T06:01:37.8694816Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T06:01:37.8695392Z libnss3 set to manually installed.
2026-12-23T06:01:37.8695785Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T06:01:37.8696164Z libx11-6 set to manually installed.
2026-12-23T06:01:37.8696535Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T06:01:37.8696992Z libxcb1 set to manually installed.
2026-12-23T06:01:37.8697407Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T06:01:37.8697832Z libxcomposite1 set to manually installed.
2026-12-23T06:01:37.8698224Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T06:01:37.8698597Z libxdamage1 set to manually installed.
2026-12-23T06:01:37.8698984Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T06:01:37.8699357Z libxext6 set to manually installed.
2026-12-23T06:01:37.8699864Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T06:01:37.8700255Z libxfixes3 set to manually installed.
2026-12-23T06:01:37.8700632Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T06:01:37.8701006Z libxkbcommon0 set to manually installed.
2026-12-23T06:01:37.8701410Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T06:01:37.8701785Z libxrandr2 set to manually installed.
2026-12-23T06:01:37.8702175Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T06:01:37.8702670Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T06:01:37.8703185Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T06:01:37.8703591Z libfontconfig1 set to manually installed.
2026-12-23T06:01:37.8704029Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T06:01:37.8704453Z libfreetype6 set to manually installed.
2026-12-23T06:01:37.8704889Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T06:01:37.8705314Z fonts-liberation set to manually installed.
2026-12-23T06:01:37.9344254Z Solving dependencies...
2026-12-23T06:01:38.0215430Z The following additional packages will be installed:
2026-12-23T06:01:38.0221245Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T06:01:38.0228399Z Recommended packages:
2026-12-23T06:01:38.0228903Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T06:01:38.0463872Z The following NEW packages will be installed:
2026-12-23T06:01:38.0464652Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T06:01:38.0471240Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T06:01:38.0471707Z   xfonts-utils
2026-12-23T06:01:38.0477349Z The following packages will be upgraded:
2026-12-23T06:01:38.0482876Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T06:01:38.0692053Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T06:01:38.0692848Z Need to get 22.2 MB of archives.
2026-12-23T06:01:38.0693602Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T06:01:38.0694481Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:01:38.0894084Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T06:01:38.1184487Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T06:01:38.1507659Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T06:01:38.1530771Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T06:01:38.1758862Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T06:01:38.2249327Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T06:01:38.2264716Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T06:01:38.2282596Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T06:01:38.2313589Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T06:01:38.2363719Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T06:01:38.2385093Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T06:01:38.2425048Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T06:01:38.5660914Z Fetched 22.2 MB in 0s (118 MB/s)
2026-12-23T06:01:38.5919155Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T06:01:38.6205264Z (Reading database ... 
2026-12-23T06:01:38.6205811Z (Reading database ... 5%
2026-12-23T06:01:38.6206300Z (Reading database ... 10%
2026-12-23T06:01:38.6207151Z (Reading database ... 15%
2026-12-23T06:01:38.6207839Z (Reading database ... 20%
2026-12-23T06:01:38.6208337Z (Reading database ... 25%
2026-12-23T06:01:38.6208703Z (Reading database ... 30%
2026-12-23T06:01:38.6209064Z (Reading database ... 35%
2026-12-23T06:01:38.6209418Z (Reading database ... 40%
2026-12-23T06:01:38.6210225Z (Reading database ... 45%
2026-12-23T06:01:38.6210708Z (Reading database ... 50%
2026-12-23T06:01:38.6961523Z (Reading database ... 55%
2026-12-23T06:01:38.7978503Z (Reading database ... 60%
2026-12-23T06:01:38.8320527Z (Reading database ... 65%
2026-12-23T06:01:38.8648404Z (Reading database ... 70%
2026-12-23T06:01:38.8976651Z (Reading database ... 75%
2026-12-23T06:01:39.0015640Z (Reading database ... 80%
2026-12-23T06:01:39.2019296Z (Reading database ... 85%
2026-12-23T06:01:39.3504866Z (Reading database ... 90%
2026-12-23T06:01:39.5637349Z (Reading database ... 95%
2026-12-23T06:01:39.5637876Z (Reading database ... 100%
2026-12-23T06:01:39.5639024Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T06:01:39.5681015Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T06:01:39.5785414Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T06:01:39.6473688Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T06:01:39.6612163Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T06:01:39.6621684Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T06:01:39.7461887Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T06:01:39.7600529Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T06:01:39.7608964Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T06:01:39.7846718Z Selecting previously unselected package fonts-unifont.
2026-12-23T06:01:39.7981093Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T06:01:39.7989040Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T06:01:39.9062617Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T06:01:39.9210346Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T06:01:39.9360401Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T06:01:40.0420814Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:01:40.0457475Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:01:40.0873097Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:01:40.0906518Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:01:40.1319810Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:01:40.1371585Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:01:40.1634323Z Selecting previously unselected package xfonts-encodings.
2026-12-23T06:01:40.1770393Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T06:01:40.1778762Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T06:01:40.2097963Z Selecting previously unselected package xfonts-utils.
2026-12-23T06:01:40.2243322Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T06:01:40.2252392Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T06:01:40.2636600Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T06:01:40.2774323Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T06:01:40.2784369Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T06:01:40.3152803Z Selecting previously unselected package xfonts-scalable.
2026-12-23T06:01:40.3290540Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T06:01:40.3300878Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T06:01:40.3803535Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:01:40.3830124Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T06:01:40.3983941Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T06:01:40.4027081Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T06:01:40.4028243Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T06:01:40.4052601Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T06:01:40.4119518Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T06:01:40.4135119Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:01:40.4159733Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:01:40.4182151Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T06:01:40.4210303Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T06:01:40.4284120Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T06:01:40.4729353Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T06:01:40.5137078Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T06:01:40.5418165Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T06:01:40.5440555Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T06:01:40.5452886Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T06:01:41.2745185Z 
2026-12-23T06:01:41.2745960Z Running kernel seems to be up-to-date.
2026-12-23T06:01:41.2746366Z 
2026-12-23T06:01:41.2746870Z Restarting services...
2026-12-23T06:01:41.2839184Z 
2026-12-23T06:01:41.2839773Z Service restarts being deferred:
2026-12-23T06:01:41.2842747Z  systemctl restart hosted-compute-agent.service
2026-12-23T06:01:41.2844581Z 
2026-12-23T06:01:41.2844902Z No containers need to be restarted.
2026-12-23T06:01:41.2845254Z 
2026-12-23T06:01:41.2845603Z No user sessions are running outdated binaries.
2026-12-23T06:01:41.2845848Z 
2026-12-23T06:01:41.2846156Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T06:01:42.2906146Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T06:01:42.6658206Z |                                                                                |   0% of 207.9 MiB
2026-12-23T06:01:42.8467296Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T06:01:42.9459943Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T06:01:43.0176546Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T06:01:43.0874910Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T06:01:43.1526828Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T06:01:43.2300088Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T06:01:43.2934449Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T06:01:43.3582958Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T06:01:43.4257715Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T06:01:43.4939335Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T06:01:46.1578392Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T06:01:46.1581925Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T06:01:46.5185592Z |                                                                                |   0% of 2.2 MiB
2026-12-23T06:01:46.5243927Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T06:01:46.5301967Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T06:01:46.5311666Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T06:01:46.5325427Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T06:01:46.5381113Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T06:01:46.5412500Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T06:01:46.5440555Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T06:01:46.5442318Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T06:01:46.5443988Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T06:01:46.5480543Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T06:01:46.6445151Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T06:01:46.6447116Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T06:01:47.0235976Z |                                                                                |   0% of 131.6 MiB
2026-12-23T06:01:47.2147501Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T06:01:47.2859847Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T06:01:47.3584865Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T06:01:47.4077707Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T06:01:47.4655914Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T06:01:47.5159482Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T06:01:47.5619268Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T06:01:47.6113212Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T06:01:47.6699027Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T06:01:47.7234685Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T06:01:49.7347518Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T06:01:49.7627201Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T06:01:49.7627628Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T06:01:49.7667431Z shell: /usr/bin/bash -e {0}
2026-12-23T06:01:49.7667858Z ##[endgroup]
2026-12-23T06:01:49.7919081Z Reading package lists...
2026-12-23T06:01:49.9729380Z Building dependency tree...
2026-12-23T06:01:49.9736928Z Reading state information...
2026-12-23T06:01:50.0724706Z Solving dependencies...
2026-12-23T06:01:50.1585521Z The following additional packages will be installed:
2026-12-23T06:01:50.1591441Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T06:01:50.1597633Z Suggested packages:
2026-12-23T06:01:50.1598393Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T06:01:50.1599217Z   fonts-arphic-uming fonts-nanum
2026-12-23T06:01:50.1767256Z The following NEW packages will be installed:
2026-12-23T06:01:50.1771245Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T06:01:50.1976486Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T06:01:50.1977042Z Need to get 3607 kB of archives.
2026-12-23T06:01:50.1977496Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T06:01:50.1978019Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:01:50.3027094Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T06:01:50.3171662Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T06:01:50.3195688Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T06:01:50.3399021Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T06:01:50.5940539Z Fetched 3607 kB in 0s (22.8 MB/s)
2026-12-23T06:01:50.6146281Z Selecting previously unselected package poppler-data.
2026-12-23T06:01:50.6201600Z (Reading database ... 
2026-12-23T06:01:50.6202311Z (Reading database ... 5%
2026-12-23T06:01:50.6203012Z (Reading database ... 10%
2026-12-23T06:01:50.6203647Z (Reading database ... 15%
2026-12-23T06:01:50.6204251Z (Reading database ... 20%
2026-12-23T06:01:50.6204865Z (Reading database ... 25%
2026-12-23T06:01:50.6205476Z (Reading database ... 30%
2026-12-23T06:01:50.6206087Z (Reading database ... 35%
2026-12-23T06:01:50.6206702Z (Reading database ... 40%
2026-12-23T06:01:50.6207327Z (Reading database ... 45%
2026-12-23T06:01:50.6207937Z (Reading database ... 50%
2026-12-23T06:01:50.6227288Z (Reading database ... 55%
2026-12-23T06:01:50.6346354Z (Reading database ... 60%
2026-12-23T06:01:50.6368787Z (Reading database ... 65%
2026-12-23T06:01:50.6388131Z (Reading database ... 70%
2026-12-23T06:01:50.6409046Z (Reading database ... 75%
2026-12-23T06:01:50.6466760Z (Reading database ... 80%
2026-12-23T06:01:50.6630072Z (Reading database ... 85%
2026-12-23T06:01:50.6848327Z (Reading database ... 90%
2026-12-23T06:01:50.6940839Z (Reading database ... 95%
2026-12-23T06:01:50.6941335Z (Reading database ... 100%
2026-12-23T06:01:50.6942076Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T06:01:50.6981971Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T06:01:50.6993278Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T06:01:50.8191026Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T06:01:50.8327074Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T06:01:50.8344717Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T06:01:50.8620782Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T06:01:50.8756793Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T06:01:50.8765842Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T06:01:50.9171211Z Selecting previously unselected package poppler-utils.
2026-12-23T06:01:50.9306321Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T06:01:50.9317139Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T06:01:50.9840481Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T06:01:50.9865223Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T06:01:50.9936616Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T06:01:50.9962419Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T06:01:50.9987784Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T06:01:51.0121423Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T06:01:51.0138852Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T06:01:51.0150445Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T06:01:51.5917182Z 
2026-12-23T06:01:51.5917876Z Running kernel seems to be up-to-date.
2026-12-23T06:01:51.5918164Z 
2026-12-23T06:01:51.5918300Z Restarting services...
2026-12-23T06:01:51.6001263Z 
2026-12-23T06:01:51.6001757Z Service restarts being deferred:
2026-12-23T06:01:51.6002372Z  systemctl restart hosted-compute-agent.service
2026-12-23T06:01:51.6002754Z 
2026-12-23T06:01:51.6003197Z No containers need to be restarted.
2026-12-23T06:01:51.6003526Z 
2026-12-23T06:01:51.6003837Z No user sessions are running outdated binaries.
2026-12-23T06:01:51.6004213Z 
2026-12-23T06:01:51.6004567Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T06:01:52.5902640Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T06:01:52.5903270Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T06:01:52.5938891Z shell: /usr/bin/bash -e {0}
2026-12-23T06:01:52.5939145Z env:
2026-12-23T06:01:52.5939422Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T06:01:52.5939887Z ##[endgroup]
2026-12-23T06:01:52.6406124Z TAP version 13
2026-12-23T06:01:53.4310737Z # Subtest: Chromium renders approved coverage
2026-12-23T06:01:53.4316545Z ok 1 - Chromium renders approved coverage
2026-12-23T06:01:53.4317638Z   ---
2026-12-23T06:01:53.4317972Z   duration_ms: 323.583679
2026-12-23T06:01:53.4318335Z   type: 'test'
2026-12-23T06:01:53.4318634Z   ...
2026-12-23T06:01:53.7415612Z # Subtest: Chromium renders unavailable coverage
2026-12-23T06:01:53.7417211Z ok 2 - Chromium renders unavailable coverage
2026-12-23T06:01:53.7417990Z   ---
2026-12-23T06:01:53.7418433Z   duration_ms: 236.103149
2026-12-23T06:01:53.7418856Z   type: 'test'
2026-12-23T06:01:53.7419375Z   ...
2026-12-23T06:01:53.7421666Z # Subtest: financial report rejects foreign site
2026-12-23T06:01:53.7424270Z ok 3 - financial report rejects foreign site
2026-12-23T06:01:53.7425017Z   ---
2026-12-23T06:01:53.7425354Z   duration_ms: 39.422105
2026-12-23T06:01:53.7425737Z   type: 'test'
2026-12-23T06:01:53.7426078Z   ...
2026-12-23T06:01:55.7187791Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T06:01:55.7188877Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T06:01:55.7190162Z   ---
2026-12-23T06:01:55.7190509Z   duration_ms: 928.662744
2026-12-23T06:01:55.7190914Z   type: 'test'
2026-12-23T06:01:55.7191264Z   ...
2026-12-23T06:01:55.7196370Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T06:01:55.7197828Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T06:01:55.7198686Z   ---
2026-12-23T06:01:55.7199018Z   duration_ms: 1085.283674
2026-12-23T06:01:55.7199396Z   type: 'test'
2026-12-23T06:01:55.7199918Z   ...
2026-12-23T06:01:56.9698225Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T06:01:56.9701115Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T06:01:56.9701848Z   ---
2026-12-23T06:01:56.9702224Z   duration_ms: 1211.931562
2026-12-23T06:01:56.9702653Z   type: 'test'
2026-12-23T06:01:56.9703008Z   ...
2026-12-23T06:01:56.9704007Z # Subtest: evidence report rejects foreign scope
2026-12-23T06:01:56.9704967Z ok 7 - evidence report rejects foreign scope
2026-12-23T06:01:56.9706197Z   ---
2026-12-23T06:01:56.9706542Z   duration_ms: 38.456997
2026-12-23T06:01:56.9706939Z   type: 'test'
2026-12-23T06:01:56.9707208Z   ...
2026-12-23T06:01:59.6501663Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T06:01:59.6503491Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T06:01:59.6511602Z   ---
2026-12-23T06:01:59.6512107Z   duration_ms: 879.817629
2026-12-23T06:01:59.6512714Z   type: 'test'
2026-12-23T06:01:59.6513246Z   ...
2026-12-23T06:01:59.6514148Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T06:01:59.6515336Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T06:01:59.6516112Z   ---
2026-12-23T06:01:59.6516559Z   duration_ms: 946.079391
2026-12-23T06:01:59.6517030Z   type: 'test'
2026-12-23T06:01:59.6517478Z   ...
2026-12-23T06:01:59.6518268Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T06:01:59.6519398Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T06:01:59.6520448Z   ---
2026-12-23T06:01:59.6520922Z   duration_ms: 846.08753
2026-12-23T06:01:59.6521439Z   type: 'test'
2026-12-23T06:01:59.6521921Z   ...
2026-12-23T06:02:02.0885362Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T06:02:02.0886878Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T06:02:02.0887977Z   ---
2026-12-23T06:02:02.0888328Z   duration_ms: 2440.984503
2026-12-23T06:02:02.0888719Z   type: 'test'
2026-12-23T06:02:02.0889035Z   ...
2026-12-23T06:02:04.9160534Z # Subtest: live reserved Chromium accessibility runner reaches private PDF
2026-12-23T06:02:04.9162950Z ok 12 - live reserved Chromium accessibility runner reaches private PDF
2026-12-23T06:02:04.9163626Z   ---
2026-12-23T06:02:04.9164009Z   duration_ms: 2829.803527
2026-12-23T06:02:04.9164421Z   type: 'test'
2026-12-23T06:02:04.9164749Z   ...
2026-12-23T06:02:10.7053059Z # Subtest: live guarded Chromium performance runner to client PDF
2026-12-23T06:02:10.7055026Z ok 13 - live guarded Chromium performance runner to client PDF
2026-12-23T06:02:10.7055427Z   ---
2026-12-23T06:02:10.7055658Z   duration_ms: 5833.377285
2026-12-23T06:02:10.7055907Z   type: 'test'
2026-12-23T06:02:10.7056130Z   ...
2026-12-23T06:02:10.7245567Z 1..13
2026-12-23T06:02:10.7245960Z # tests 13
2026-12-23T06:02:10.7246291Z # suites 0
2026-12-23T06:02:10.7246607Z # pass 13
2026-12-23T06:02:10.7247209Z # fail 0
2026-12-23T06:02:10.7247893Z # cancelled 0
2026-12-23T06:02:10.7248454Z # skipped 0
2026-12-23T06:02:10.7249043Z # todo 0
2026-12-23T06:02:10.7249871Z # duration_ms 18096.130825
2026-12-23T06:02:10.7375838Z ##[group]Run actions/upload-artifact@v4
2026-12-23T06:02:10.7376154Z with:
2026-12-23T06:02:10.7376383Z   name: synthetic-financial-visual-proof
2026-12-23T06:02:10.7376699Z   path: /tmp/competitive-financial*
2026-12-23T06:02:10.7376964Z   retention-days: 1
2026-12-23T06:02:10.7377184Z   if-no-files-found: error
2026-12-23T06:02:10.7377415Z   compression-level: 6
2026-12-23T06:02:10.7377630Z   overwrite: false
2026-12-23T06:02:10.7377889Z   include-hidden-files: false
2026-12-23T06:02:10.7378140Z ##[endgroup]
2026-12-23T06:02:10.9128856Z (node:4722) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:02:10.9130618Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:02:10.9223198Z With the provided path, there will be 5 files uploaded
2026-12-23T06:02:10.9224225Z Artifact name is valid!
2026-12-23T06:02:10.9225130Z Root directory input is valid!
2026-12-23T06:02:11.1252501Z Beginning upload of artifact content to blob storage
2026-12-23T06:02:11.1666509Z (node:4722) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T06:02:11.2162364Z Uploaded bytes 412990
2026-12-23T06:02:11.2328598Z Finished uploading artifact content to blob storage!
2026-12-23T06:02:11.2330159Z SHA256 digest of uploaded artifact zip is 6bbea09e5ceeee93c741a832c2b14131936dd328890bf92fbbdac7dc1e9f0af8
2026-12-23T06:02:11.2331573Z Finalizing artifact upload
2026-12-23T06:02:11.5798138Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17632932146
2026-12-23T06:02:11.5800262Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 412990 bytes. Artifact ID is 17632932146
2026-12-23T06:02:11.5806675Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51261627114/artifacts/17632932146
2026-12-23T06:02:11.5962050Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T06:02:11.5962663Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T06:02:11.5998576Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:11.5998840Z ##[endgroup]
2026-12-23T06:02:11.6474026Z TAP version 13
2026-12-23T06:02:12.0951630Z # (node:4741) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:02:12.0963181Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:02:14.3360929Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T06:02:14.3375737Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T06:02:14.3376543Z   ---
2026-12-23T06:02:14.3376785Z   duration_ms: 2238.056024
2026-12-23T06:02:14.3377049Z   type: 'test'
2026-12-23T06:02:14.3377262Z   ...
2026-12-23T06:02:16.6071951Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T06:02:16.6073510Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T06:02:16.6074317Z   ---
2026-12-23T06:02:16.6074754Z   duration_ms: 2268.702134
2026-12-23T06:02:16.6075293Z   type: 'test'
2026-12-23T06:02:16.6075724Z   ...
2026-12-23T06:02:16.7693691Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T06:02:16.7694617Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T06:02:16.7695121Z   ---
2026-12-23T06:02:16.7695459Z   duration_ms: 168.902552
2026-12-23T06:02:16.7695876Z   type: 'test'
2026-12-23T06:02:16.7696214Z   ...
2026-12-23T06:02:16.9121017Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T06:02:16.9122376Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T06:02:16.9123194Z   ---
2026-12-23T06:02:16.9123584Z   duration_ms: 143.311191
2026-12-23T06:02:16.9124020Z   type: 'test'
2026-12-23T06:02:16.9124390Z   ...
2026-12-23T06:02:17.0478829Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T06:02:17.0479886Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T06:02:17.0481379Z   ---
2026-12-23T06:02:17.0481770Z   duration_ms: 135.732508
2026-12-23T06:02:17.0482205Z   type: 'test'
2026-12-23T06:02:17.0482578Z   ...
2026-12-23T06:02:17.1857067Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T06:02:17.1858145Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T06:02:17.1858895Z   ---
2026-12-23T06:02:17.1859421Z   duration_ms: 137.460584
2026-12-23T06:02:17.1860220Z   type: 'test'
2026-12-23T06:02:17.1860554Z   ...
2026-12-23T06:02:17.3233710Z # Subtest: Chromium adapter generic unknown
2026-12-23T06:02:17.3234196Z ok 7 - Chromium adapter generic unknown
2026-12-23T06:02:17.3234493Z   ---
2026-12-23T06:02:17.3235192Z   duration_ms: 136.037307
2026-12-23T06:02:17.3235449Z   type: 'test'
2026-12-23T06:02:17.3235649Z   ...
2026-12-23T06:02:17.4583573Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T06:02:17.4584590Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T06:02:17.4585089Z   ---
2026-12-23T06:02:17.4585329Z   duration_ms: 136.087102
2026-12-23T06:02:17.4585591Z   type: 'test'
2026-12-23T06:02:17.4585804Z   ...
2026-12-23T06:02:17.6370844Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T06:02:17.6372806Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T06:02:17.6373366Z   ---
2026-12-23T06:02:17.6373603Z   duration_ms: 178.924189
2026-12-23T06:02:17.6373850Z   type: 'test'
2026-12-23T06:02:17.6374059Z   ...
2026-12-23T06:02:17.8060788Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T06:02:17.8061873Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T06:02:17.8062592Z   ---
2026-12-23T06:02:17.8062963Z   duration_ms: 168.47652
2026-12-23T06:02:17.8063384Z   type: 'test'
2026-12-23T06:02:17.8063724Z   ...
2026-12-23T06:02:17.9737100Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T06:02:17.9741059Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T06:02:17.9741771Z   ---
2026-12-23T06:02:17.9742127Z   duration_ms: 167.735118
2026-12-23T06:02:17.9742400Z   type: 'test'
2026-12-23T06:02:17.9742623Z   ...
2026-12-23T06:02:18.1431404Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T06:02:18.1432464Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T06:02:18.1433118Z   ---
2026-12-23T06:02:18.1433486Z   duration_ms: 169.580221
2026-12-23T06:02:18.1433917Z   type: 'test'
2026-12-23T06:02:18.1434260Z   ...
2026-12-23T06:02:18.3331366Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T06:02:18.3332893Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T06:02:18.3333814Z   ---
2026-12-23T06:02:18.3334416Z   duration_ms: 182.690911
2026-12-23T06:02:18.3335058Z   type: 'test'
2026-12-23T06:02:18.3335593Z   ...
2026-12-23T06:02:18.3336556Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T06:02:18.3337868Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T06:02:18.3338765Z   ---
2026-12-23T06:02:18.3339309Z   duration_ms: 0.730375
2026-12-23T06:02:18.3340125Z   type: 'test'
2026-12-23T06:02:18.3340843Z   ...
2026-12-23T06:02:18.3341674Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T06:02:18.3342789Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T06:02:18.3343612Z   ---
2026-12-23T06:02:18.3344156Z   duration_ms: 0.195877
2026-12-23T06:02:18.3344775Z   type: 'test'
2026-12-23T06:02:18.3345310Z   ...
2026-12-23T06:02:18.3346092Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T06:02:18.3347203Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T06:02:18.3347988Z   ---
2026-12-23T06:02:18.3348523Z   duration_ms: 0.254927
2026-12-23T06:02:18.3349110Z   type: 'test'
2026-12-23T06:02:18.3349930Z   ...
2026-12-23T06:02:18.3350917Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T06:02:18.3352251Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T06:02:18.3353185Z   ---
2026-12-23T06:02:18.3353745Z   duration_ms: 0.554426
2026-12-23T06:02:18.3354346Z   type: 'test'
2026-12-23T06:02:18.3354889Z   ...
2026-12-23T06:02:18.3355786Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T06:02:18.3357025Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T06:02:18.3357920Z   ---
2026-12-23T06:02:18.3358509Z   duration_ms: 0.130074
2026-12-23T06:02:18.3359181Z   type: 'test'
2026-12-23T06:02:18.3360280Z   ...
2026-12-23T06:02:18.3360952Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T06:02:18.3361846Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T06:02:18.3362486Z   ---
2026-12-23T06:02:18.3362838Z   duration_ms: 0.205464
2026-12-23T06:02:18.3363234Z   type: 'test'
2026-12-23T06:02:18.3363569Z   ...
2026-12-23T06:02:21.6080269Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T06:02:21.6082062Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T06:02:21.6082929Z   ---
2026-12-23T06:02:21.6083292Z   duration_ms: 3276.200417
2026-12-23T06:02:21.6083708Z   type: 'test'
2026-12-23T06:02:21.6084048Z   ...
2026-12-23T06:02:24.2777620Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T06:02:24.2779388Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T06:02:24.2780433Z   ---
2026-12-23T06:02:24.2785215Z   duration_ms: 2669.497049
2026-12-23T06:02:24.2785641Z   type: 'test'
2026-12-23T06:02:24.2786005Z   ...
2026-12-23T06:02:24.2786626Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T06:02:24.2787846Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T06:02:24.2788510Z   ---
2026-12-23T06:02:24.2788843Z   duration_ms: 0.603268
2026-12-23T06:02:24.2789249Z   type: 'test'
2026-12-23T06:02:24.2789770Z   ...
2026-12-23T06:02:26.9674204Z # Subtest: functional guarded platform fixture generic
2026-12-23T06:02:26.9675693Z ok 23 - functional guarded platform fixture generic
2026-12-23T06:02:26.9676734Z   ---
2026-12-23T06:02:26.9677705Z   duration_ms: 2689.555565
2026-12-23T06:02:26.9678152Z   type: 'test'
2026-12-23T06:02:26.9678505Z   ...
2026-12-23T06:02:29.6642771Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T06:02:29.6643651Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T06:02:29.6644277Z   ---
2026-12-23T06:02:29.6644630Z   duration_ms: 2694.77665
2026-12-23T06:02:29.6645036Z   type: 'test'
2026-12-23T06:02:29.6645368Z   ...
2026-12-23T06:02:32.4413265Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T06:02:32.4414471Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T06:02:32.4415284Z   ---
2026-12-23T06:02:32.4415783Z   duration_ms: 2777.434824
2026-12-23T06:02:32.4416205Z   type: 'test'
2026-12-23T06:02:32.4416539Z   ...
2026-12-23T06:02:35.1096517Z # Subtest: functional guarded platform fixture Magento
2026-12-23T06:02:35.1098694Z ok 26 - functional guarded platform fixture Magento
2026-12-23T06:02:35.1100533Z   ---
2026-12-23T06:02:35.1100877Z   duration_ms: 2669.662285
2026-12-23T06:02:35.1101275Z   type: 'test'
2026-12-23T06:02:35.1101614Z   ...
2026-12-23T06:02:37.7935762Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T06:02:37.7937819Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T06:02:37.7938540Z   ---
2026-12-23T06:02:37.7938800Z   duration_ms: 2678.412531
2026-12-23T06:02:37.7939081Z   type: 'test'
2026-12-23T06:02:37.7939312Z   ...
2026-12-23T06:02:37.7942695Z # Subtest: financial threshold boundaries after discount
2026-12-23T06:02:37.7943945Z ok 28 - financial threshold boundaries after discount
2026-12-23T06:02:37.7945227Z   ---
2026-12-23T06:02:37.7945473Z   duration_ms: 0.659714
2026-12-23T06:02:37.7945746Z   type: 'test'
2026-12-23T06:02:37.7945983Z   ...
2026-12-23T06:02:37.7949227Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T06:02:37.7950893Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T06:02:37.7951469Z   ---
2026-12-23T06:02:37.7951677Z   duration_ms: 0.332382
2026-12-23T06:02:37.7951919Z   type: 'test'
2026-12-23T06:02:37.7952116Z   ...
2026-12-23T06:02:37.7953544Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T06:02:37.7956645Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T06:02:37.7957678Z   ---
2026-12-23T06:02:37.7960534Z   duration_ms: 0.315009
2026-12-23T06:02:37.7960954Z   type: 'test'
2026-12-23T06:02:37.7961285Z   ...
2026-12-23T06:02:37.7961926Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T06:02:37.7962817Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T06:02:37.7963392Z   ---
2026-12-23T06:02:37.7963724Z   duration_ms: 0.185377
2026-12-23T06:02:37.7964112Z   type: 'test'
2026-12-23T06:02:37.7964441Z   ...
2026-12-23T06:02:38.0300719Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T06:02:38.0302234Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T06:02:38.0303188Z   ---
2026-12-23T06:02:38.0303792Z   duration_ms: 240.30989
2026-12-23T06:02:38.0304118Z   type: 'test'
2026-12-23T06:02:38.0304341Z   ...
2026-12-23T06:02:39.3350236Z # Subtest: guarded selector recovery approved
2026-12-23T06:02:39.3353062Z ok 33 - guarded selector recovery approved
2026-12-23T06:02:39.3353514Z   ---
2026-12-23T06:02:39.3353754Z   duration_ms: 1305.353571
2026-12-23T06:02:39.3354014Z   type: 'test'
2026-12-23T06:02:39.3354219Z   ...
2026-12-23T06:02:40.6394833Z # Subtest: guarded selector recovery missing
2026-12-23T06:02:40.6397695Z ok 34 - guarded selector recovery missing
2026-12-23T06:02:40.6398373Z   ---
2026-12-23T06:02:40.6398825Z   duration_ms: 1304.216388
2026-12-23T06:02:40.6399294Z   type: 'test'
2026-12-23T06:02:40.6399912Z   ...
2026-12-23T06:02:41.9421494Z # Subtest: guarded selector recovery wrong-path
2026-12-23T06:02:41.9423096Z ok 35 - guarded selector recovery wrong-path
2026-12-23T06:02:41.9423687Z   ---
2026-12-23T06:02:41.9424079Z   duration_ms: 1302.733414
2026-12-23T06:02:41.9424373Z   type: 'test'
2026-12-23T06:02:41.9424591Z   ...
2026-12-23T06:02:43.2357822Z # Subtest: guarded selector recovery ambiguous
2026-12-23T06:02:43.2359260Z ok 36 - guarded selector recovery ambiguous
2026-12-23T06:02:43.2360084Z   ---
2026-12-23T06:02:43.2360446Z   duration_ms: 1293.746947
2026-12-23T06:02:43.2360853Z   type: 'test'
2026-12-23T06:02:43.2361159Z   ...
2026-12-23T06:02:44.5332112Z # Subtest: guarded selector recovery wrong-target
2026-12-23T06:02:44.5333478Z ok 37 - guarded selector recovery wrong-target
2026-12-23T06:02:44.5334011Z   ---
2026-12-23T06:02:44.5334525Z   duration_ms: 1297.009921
2026-12-23T06:02:44.5334951Z   type: 'test'
2026-12-23T06:02:44.5335285Z   ...
2026-12-23T06:02:46.2575935Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T06:02:46.2579191Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T06:02:46.2579813Z   ---
2026-12-23T06:02:46.2580079Z   duration_ms: 1614.991894
2026-12-23T06:02:46.2580369Z   type: 'test'
2026-12-23T06:02:46.2580605Z   ...
2026-12-23T06:02:46.7663120Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T06:02:46.7664717Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T06:02:46.7665709Z   ---
2026-12-23T06:02:46.7666152Z   duration_ms: 621.252404
2026-12-23T06:02:46.7666616Z   type: 'test'
2026-12-23T06:02:46.7667142Z   ...
2026-12-23T06:02:46.7864348Z 1..39
2026-12-23T06:02:46.7864684Z # tests 39
2026-12-23T06:02:46.7865162Z # suites 0
2026-12-23T06:02:46.7865924Z # pass 39
2026-12-23T06:02:46.7866377Z # fail 0
2026-12-23T06:02:46.7867002Z # cancelled 0
2026-12-23T06:02:46.7867725Z # skipped 0
2026-12-23T06:02:46.7868203Z # todo 0
2026-12-23T06:02:46.7868883Z # duration_ms 35152.167468
2026-12-23T06:02:46.7969512Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T06:02:46.7970334Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T06:02:46.8005792Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:46.8006049Z ##[endgroup]
2026-12-23T06:02:46.8468808Z TAP version 13
2026-12-23T06:02:47.3064152Z # (node:7404) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:02:47.3066691Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:02:47.3196390Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T06:02:47.3202284Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T06:02:47.3210480Z   ---
2026-12-23T06:02:47.3220806Z   duration_ms: 11.106288
2026-12-23T06:02:47.3221427Z   type: 'test'
2026-12-23T06:02:47.3221950Z   ...
2026-12-23T06:02:47.3222944Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T06:02:47.3224294Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T06:02:47.3225189Z   ---
2026-12-23T06:02:47.3225703Z   duration_ms: 1.287918
2026-12-23T06:02:47.3226240Z   type: 'test'
2026-12-23T06:02:47.3226703Z   ...
2026-12-23T06:02:47.3227449Z # Subtest: timeout before commit permits safe retry
2026-12-23T06:02:47.3233387Z ok 3 - timeout before commit permits safe retry
2026-12-23T06:02:47.3234737Z   ---
2026-12-23T06:02:47.3235466Z   duration_ms: 0.250759
2026-12-23T06:02:47.3236062Z   type: 'test'
2026-12-23T06:02:47.3236440Z   ...
2026-12-23T06:02:47.3237101Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T06:02:47.3238025Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T06:02:47.3238634Z   ---
2026-12-23T06:02:47.3239016Z   duration_ms: 0.17675
2026-12-23T06:02:47.3239450Z   type: 'test'
2026-12-23T06:02:47.3240051Z   ...
2026-12-23T06:02:47.3240641Z # Subtest: decline and cancellation never create orders
2026-12-23T06:02:47.3241474Z ok 5 - decline and cancellation never create orders
2026-12-23T06:02:47.3242068Z   ---
2026-12-23T06:02:47.3242443Z   duration_ms: 0.297856
2026-12-23T06:02:47.3242872Z   type: 'test'
2026-12-23T06:02:47.3243228Z   ...
2026-12-23T06:02:47.3243949Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T06:02:47.3245061Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T06:02:47.3245791Z   ---
2026-12-23T06:02:47.3246146Z   duration_ms: 8.709493
2026-12-23T06:02:47.3246563Z   type: 'test'
2026-12-23T06:02:47.3246942Z   ...
2026-12-23T06:02:47.8503887Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T06:02:47.8505156Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T06:02:47.8505879Z   ---
2026-12-23T06:02:47.8506259Z   duration_ms: 940.377425
2026-12-23T06:02:47.8506718Z   type: 'test'
2026-12-23T06:02:47.8507085Z   ...
2026-12-23T06:02:47.8703749Z 1..7
2026-12-23T06:02:47.8704125Z # tests 7
2026-12-23T06:02:47.8704373Z # suites 0
2026-12-23T06:02:47.8704985Z # pass 7
2026-12-23T06:02:47.8705406Z # fail 0
2026-12-23T06:02:47.8705997Z # cancelled 0
2026-12-23T06:02:47.8706572Z # skipped 0
2026-12-23T06:02:47.8707070Z # todo 0
2026-12-23T06:02:47.8707643Z # duration_ms 1035.556146
2026-12-23T06:02:47.8789840Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T06:02:47.8790308Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T06:02:47.8826622Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:47.8826885Z ##[endgroup]
2026-12-23T06:02:47.9460975Z (node:7484) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:02:47.9462239Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:02:48.7641147Z 
2026-12-23T06:02:48.7641742Z Running 16 tests using 2 workers
2026-12-23T06:02:48.7642930Z 
2026-12-23T06:02:49.2891696Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (54ms)
2026-12-23T06:02:49.3025030Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (54ms)
2026-12-23T06:02:49.3273962Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (30ms)
2026-12-23T06:02:49.3477325Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (37ms)
2026-12-23T06:02:49.3561615Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (21ms)
2026-12-23T06:02:49.3767606Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (15ms)
2026-12-23T06:02:49.3841100Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (24ms)
2026-12-23T06:02:49.4031150Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (21ms)
2026-12-23T06:02:49.4054178Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (15ms)
2026-12-23T06:02:49.9972628Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (486ms)
2026-12-23T06:02:50.0094540Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (492ms)
2026-12-23T06:02:50.3452619Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (331ms)
2026-12-23T06:02:50.5120909Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (496ms)
2026-12-23T06:02:50.8089190Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (454ms)
2026-12-23T06:02:50.9212247Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (397ms)
2026-12-23T06:02:51.1250583Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (311ms)
2026-12-23T06:02:51.1824000Z 
2026-12-23T06:02:51.1828519Z   16 passed (2.6s)
2026-12-23T06:02:51.7720388Z 
2026-12-23T06:02:51.7721211Z Running 16 tests using 2 workers
2026-12-23T06:02:51.7722766Z 
2026-12-23T06:02:52.3152174Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (51ms)
2026-12-23T06:02:52.3476410Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (24ms)
2026-12-23T06:02:52.3785722Z   ✘   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (80ms)
2026-12-23T06:02:52.4149894Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (35ms)
2026-12-23T06:02:52.9941486Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (74ms)
2026-12-23T06:02:53.0354112Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (75ms)
2026-12-23T06:02:53.5571403Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (50ms)
2026-12-23T06:02:53.6226073Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (36ms)
2026-12-23T06:02:53.6340674Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (75ms)
2026-12-23T06:02:54.7447079Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (532ms)
2026-12-23T06:02:54.7553005Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (559ms)
2026-12-23T06:02:55.1322595Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (381ms)
2026-12-23T06:02:55.4450595Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (590ms)
2026-12-23T06:02:55.5095312Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (371ms)
2026-12-23T06:02:55.8976252Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (328ms)
2026-12-23T06:02:56.5216170Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (469ms)
2026-12-23T06:02:56.5880390Z 
2026-12-23T06:02:56.5886368Z 
2026-12-23T06:02:56.5895270Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T06:02:56.5896090Z 
2026-12-23T06:02:56.5896335Z     Error: API-TYPE price
2026-12-23T06:02:56.5896630Z 
2026-12-23T06:02:56.5897019Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T06:02:56.5897480Z 
2026-12-23T06:02:56.5897664Z     Expected: "number"
2026-12-23T06:02:56.5898597Z     Received: "string"
2026-12-23T06:02:56.5898871Z 
2026-12-23T06:02:56.5899178Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T06:02:56.5900192Z       38 |             const value=field(body,check.path);
2026-12-23T06:02:56.5901662Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T06:02:56.5903275Z          |                                                                                                                                            ^
2026-12-23T06:02:56.5904643Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T06:02:56.5905632Z       41 |           }
2026-12-23T06:02:56.5906057Z       42 |         }
2026-12-23T06:02:56.5907032Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-QnDeTH/tests/api.spec.ts:39:140
2026-12-23T06:02:56.5907860Z 
2026-12-23T06:02:56.5908061Z     Error: API-VALUE price
2026-12-23T06:02:56.5908362Z 
2026-12-23T06:02:56.5908709Z     expect(received).toEqual(expected) // deep equality
2026-12-23T06:02:56.5909156Z 
2026-12-23T06:02:56.5909346Z     Expected: 1200
2026-12-23T06:02:56.5909921Z     Received: "1200"
2026-12-23T06:02:56.5910187Z 
2026-12-23T06:02:56.5910514Z       38 |             const value=field(body,check.path);
2026-12-23T06:02:56.5911911Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T06:02:56.5913755Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T06:02:56.5915035Z          |                                                                                             ^
2026-12-23T06:02:56.5915720Z       41 |           }
2026-12-23T06:02:56.5916146Z       42 |         }
2026-12-23T06:02:56.5917760Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T06:02:56.5920001Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-QnDeTH/tests/api.spec.ts:40:93
2026-12-23T06:02:56.5920860Z 
2026-12-23T06:02:56.5922512Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T06:02:56.5923357Z 
2026-12-23T06:02:56.5924112Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:56.5925286Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T06:02:56.5925956Z     Usage:
2026-12-23T06:02:56.5926139Z 
2026-12-23T06:02:56.5927207Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T06:02:56.5928128Z 
2026-12-23T06:02:56.5928747Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:56.5929233Z 
2026-12-23T06:02:56.5930121Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T06:02:56.5930747Z 
2026-12-23T06:02:56.5930921Z     Error: API-CONTENT-TYPE
2026-12-23T06:02:56.5931181Z 
2026-12-23T06:02:56.5931403Z     expect(received).toMatch(expected)
2026-12-23T06:02:56.5931728Z 
2026-12-23T06:02:56.5932048Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T06:02:56.5932709Z     Received string:  "application/json-seq"
2026-12-23T06:02:56.5933051Z 
2026-12-23T06:02:56.5933327Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T06:02:56.5934192Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T06:02:56.5935272Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T06:02:56.5936104Z          |                                                 ^
2026-12-23T06:02:56.5936873Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T06:02:56.5937974Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T06:02:56.5938857Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T06:02:56.5940023Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-QnDeTH/tests/api.spec.ts:34:49
2026-12-23T06:02:56.5940709Z 
2026-12-23T06:02:56.5941515Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T06:02:56.5942204Z 
2026-12-23T06:02:56.5942885Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:56.5944026Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:02:56.5944790Z     Usage:
2026-12-23T06:02:56.5944955Z 
2026-12-23T06:02:56.5945763Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:02:56.5946510Z 
2026-12-23T06:02:56.5947126Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:56.5947624Z 
2026-12-23T06:02:56.5948358Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T06:02:56.5948982Z 
2026-12-23T06:02:56.5949193Z     Error: API-HEADER X-Stock-Version
2026-12-23T06:02:56.5949511Z 
2026-12-23T06:02:56.5949940Z     expect(received).toContain(expected) // indexOf
2026-12-23T06:02:56.5950315Z 
2026-12-23T06:02:56.5950487Z     Expected substring: "v2"
2026-12-23T06:02:56.5950900Z     Received string:    "v1"
2026-12-23T06:02:56.5951160Z 
2026-12-23T06:02:56.5951609Z       27 |         const headers = r.headers();
2026-12-23T06:02:56.5952309Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T06:02:56.5953210Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T06:02:56.5954027Z          |                                                                    ^
2026-12-23T06:02:56.5954554Z       30 |         }
2026-12-23T06:02:56.5955299Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T06:02:56.5956168Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T06:02:56.5957164Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-QnDeTH/tests/api.spec.ts:29:68
2026-12-23T06:02:56.5957863Z 
2026-12-23T06:02:56.5958656Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T06:02:56.5959463Z 
2026-12-23T06:02:56.5960382Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:56.5961871Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T06:02:56.5962533Z     Usage:
2026-12-23T06:02:56.5962719Z 
2026-12-23T06:02:56.5963474Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T06:02:56.5964227Z 
2026-12-23T06:02:56.5964887Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:56.5977543Z 
2026-12-23T06:02:56.5978305Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T06:02:56.5978931Z 
2026-12-23T06:02:56.5979096Z     Error: API-STATUS
2026-12-23T06:02:56.5979322Z 
2026-12-23T06:02:56.5979818Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T06:02:56.5980245Z 
2026-12-23T06:02:56.5980399Z     Expected: 204
2026-12-23T06:02:56.5980828Z     Received: 200
2026-12-23T06:02:56.5981056Z 
2026-12-23T06:02:56.5981419Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T06:02:56.5981905Z       24 |         }
2026-12-23T06:02:56.5982462Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T06:02:56.5983099Z          |                                          ^
2026-12-23T06:02:56.5984116Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T06:02:56.5984968Z       27 |         const headers = r.headers();
2026-12-23T06:02:56.5985614Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T06:02:56.5986674Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-QnDeTH/tests/api.spec.ts:25:42
2026-12-23T06:02:56.5987384Z 
2026-12-23T06:02:56.5988138Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T06:02:56.5988793Z 
2026-12-23T06:02:56.5989471Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:56.5990727Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T06:02:56.5991378Z     Usage:
2026-12-23T06:02:56.5991567Z 
2026-12-23T06:02:56.5992345Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T06:02:56.5993049Z 
2026-12-23T06:02:56.5993669Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:56.5994171Z 
2026-12-23T06:02:56.5994865Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T06:02:56.5995481Z 
2026-12-23T06:02:56.5995635Z     Error: API-JSON-PARSE
2026-12-23T06:02:56.5995889Z 
2026-12-23T06:02:56.5996325Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T06:02:56.5997635Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T06:02:56.5998957Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T06:02:56.5999947Z          |                                                           ^
2026-12-23T06:02:56.6000871Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T06:02:56.6001759Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T06:02:56.6002403Z       38 |             const value=field(body,check.path);
2026-12-23T06:02:56.6003348Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-QnDeTH/tests/api.spec.ts:35:59
2026-12-23T06:02:56.6004583Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-QnDeTH/tests/api.spec.ts:35:24
2026-12-23T06:02:56.6005246Z 
2026-12-23T06:02:56.6006030Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T06:02:56.6006735Z 
2026-12-23T06:02:56.6007441Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:56.6008598Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T06:02:56.6009239Z     Usage:
2026-12-23T06:02:56.6009417Z 
2026-12-23T06:02:56.6010395Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T06:02:56.6011103Z 
2026-12-23T06:02:56.6011685Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:56.6012179Z 
2026-12-23T06:02:56.6012853Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T06:02:56.6013466Z 
2026-12-23T06:02:56.6013619Z     Error: API-STATUS
2026-12-23T06:02:56.6013846Z 
2026-12-23T06:02:56.6014141Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T06:02:56.6014555Z 
2026-12-23T06:02:56.6014701Z     Expected: 404
2026-12-23T06:02:56.6015047Z     Received: 403
2026-12-23T06:02:56.6015259Z 
2026-12-23T06:02:56.6015580Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T06:02:56.6016049Z       24 |         }
2026-12-23T06:02:56.6016604Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T06:02:56.6017240Z          |                                          ^
2026-12-23T06:02:56.6018197Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T06:02:56.6019009Z       27 |         const headers = r.headers();
2026-12-23T06:02:56.6019782Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T06:02:56.6020803Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-QnDeTH/tests/api.spec.ts:25:42
2026-12-23T06:02:56.6021475Z 
2026-12-23T06:02:56.6022436Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T06:02:56.6023170Z 
2026-12-23T06:02:56.6023846Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:56.6025012Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T06:02:56.6025718Z     Usage:
2026-12-23T06:02:56.6025905Z 
2026-12-23T06:02:56.6026734Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T06:02:56.6027483Z 
2026-12-23T06:02:56.6028065Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:56.6028538Z 
2026-12-23T06:02:56.6029252Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T06:02:56.6030083Z 
2026-12-23T06:02:56.6030300Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T06:02:56.6030579Z 
2026-12-23T06:02:56.6030831Z     expect(received).toHaveLength(expected)
2026-12-23T06:02:56.6031165Z 
2026-12-23T06:02:56.6031307Z     Expected length: 1
2026-12-23T06:02:56.6031863Z     Received length: 2
2026-12-23T06:02:56.6032553Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T06:02:56.6033116Z 
2026-12-23T06:02:56.6033327Z       40 |         const body=await r.json();
2026-12-23T06:02:56.6034008Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T06:02:56.6034924Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T06:02:56.6035720Z          |                                                   ^
2026-12-23T06:02:56.6036967Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T06:02:56.6038020Z       44 |       });
2026-12-23T06:02:56.6038347Z       45 |     }
2026-12-23T06:02:56.6039169Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-QnDeTH/tests/sandbox.spec.ts:42:51
2026-12-23T06:02:56.6040026Z 
2026-12-23T06:02:56.6040724Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T06:02:56.6042064Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T06:02:56.6043391Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:56.6043899Z 
2026-12-23T06:02:56.6044643Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T06:02:56.6045854Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T06:02:56.6047054Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:56.6047542Z 
2026-12-23T06:02:56.6048558Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T06:02:56.6049343Z 
2026-12-23T06:02:56.6050191Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:56.6051496Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T06:02:56.6052267Z     Usage:
2026-12-23T06:02:56.6052436Z 
2026-12-23T06:02:56.6053288Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T06:02:56.6054076Z 
2026-12-23T06:02:56.6054674Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:56.6055172Z 
2026-12-23T06:02:56.6055888Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T06:02:56.6056541Z 
2026-12-23T06:02:56.6056742Z     Error: CRM-RECEIPT-MISSING
2026-12-23T06:02:56.6057033Z 
2026-12-23T06:02:56.6057356Z     expect(received).toEqual(expected) // deep equality
2026-12-23T06:02:56.6057763Z 
2026-12-23T06:02:56.6057927Z     - Expected  - 6
2026-12-23T06:02:56.6058479Z     + Received  + 1
2026-12-23T06:02:56.6058699Z 
2026-12-23T06:02:56.6058845Z     - Array [
2026-12-23T06:02:56.6059180Z     -   Object {
2026-12-23T06:02:56.6059725Z     -     "email": "qa@example.invalid",
2026-12-23T06:02:56.6060303Z     -     "message": "Synthetic QA fixture message",
2026-12-23T06:02:56.6060788Z     -   },
2026-12-23T06:02:56.6061086Z     - ]
2026-12-23T06:02:56.6061381Z     + Array []
2026-12-23T06:02:56.6061563Z 
2026-12-23T06:02:56.6061882Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T06:02:56.6062522Z       72 |       const body=await r.json();
2026-12-23T06:02:56.6063728Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T06:02:56.6064845Z          |                                                   ^
2026-12-23T06:02:56.6065317Z       74 |     });
2026-12-23T06:02:56.6065644Z       75 |   });
2026-12-23T06:02:56.6065963Z       76 | }
2026-12-23T06:02:56.6066787Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-QnDeTH/tests/sandbox.spec.ts:73:51
2026-12-23T06:02:56.6067517Z 
2026-12-23T06:02:56.6068224Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T06:02:56.6069456Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T06:02:56.6070888Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:56.6071261Z 
2026-12-23T06:02:56.6071724Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T06:02:56.6072528Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T06:02:56.6073337Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:56.6073661Z 
2026-12-23T06:02:56.6074141Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T06:02:56.6074609Z 
2026-12-23T06:02:56.6075032Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:56.6075778Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T06:02:56.6076235Z     Usage:
2026-12-23T06:02:56.6076355Z 
2026-12-23T06:02:56.6076907Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T06:02:56.6077393Z 
2026-12-23T06:02:56.6077774Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:56.6078087Z 
2026-12-23T06:02:56.6078174Z   8 failed
2026-12-23T06:02:56.6078737Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T06:02:56.6079951Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T06:02:56.6080937Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T06:02:56.6081738Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T06:02:56.6082519Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T06:02:56.6083308Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T06:02:56.6084094Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T06:02:56.6084859Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T06:02:56.6085338Z   8 passed (4.9s)
2026-12-23T06:02:57.1821461Z 
2026-12-23T06:02:57.1822244Z Running 16 tests using 2 workers
2026-12-23T06:02:57.1822796Z 
2026-12-23T06:02:57.7472684Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (54ms)
2026-12-23T06:02:57.7485974Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (61ms)
2026-12-23T06:02:57.7848264Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (29ms)
2026-12-23T06:02:57.8211736Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (26ms)
2026-12-23T06:02:57.8453709Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (15ms)
2026-12-23T06:02:57.8517465Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (61ms)
2026-12-23T06:02:57.8741707Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (23ms)
2026-12-23T06:02:57.8935118Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (14ms)
2026-12-23T06:02:58.3621848Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (375ms)
2026-12-23T06:02:58.6222754Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (65ms)
2026-12-23T06:02:58.7244364Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (347ms)
2026-12-23T06:02:59.1450993Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (428ms)
2026-12-23T06:02:59.1967665Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (465ms)
2026-12-23T06:02:59.5681801Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (410ms)
2026-12-23T06:02:59.6521788Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (445ms)
2026-12-23T06:02:59.8648867Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (292ms)
2026-12-23T06:02:59.9320542Z 
2026-12-23T06:02:59.9326621Z 
2026-12-23T06:02:59.9336469Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T06:02:59.9337712Z 
2026-12-23T06:02:59.9338327Z     Error: API-VALUE items
2026-12-23T06:02:59.9338902Z 
2026-12-23T06:02:59.9339531Z     expect(received).toEqual(expected) // deep equality
2026-12-23T06:02:59.9340703Z 
2026-12-23T06:02:59.9341135Z     - Expected  - 1
2026-12-23T06:02:59.9341851Z     + Received  + 1
2026-12-23T06:02:59.9342132Z 
2026-12-23T06:02:59.9342300Z       Array [
2026-12-23T06:02:59.9342691Z         Object {
2026-12-23T06:02:59.9343118Z           "page": 2,
2026-12-23T06:02:59.9343547Z     -     "sku": "T44",
2026-12-23T06:02:59.9343987Z     +     "sku": "T43",
2026-12-23T06:02:59.9344416Z         },
2026-12-23T06:02:59.9344794Z       ]
2026-12-23T06:02:59.9344993Z 
2026-12-23T06:02:59.9345315Z       38 |             const value=field(body,check.path);
2026-12-23T06:02:59.9346794Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T06:02:59.9348411Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T06:02:59.9349077Z          |                                                                                             ^
2026-12-23T06:02:59.9349446Z       41 |           }
2026-12-23T06:02:59.9350230Z       42 |         }
2026-12-23T06:02:59.9351127Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T06:02:59.9352302Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-QnDeTH/tests/api.spec.ts:40:93
2026-12-23T06:02:59.9353064Z 
2026-12-23T06:02:59.9354014Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T06:02:59.9355019Z 
2026-12-23T06:02:59.9355696Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:59.9356824Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:02:59.9357674Z     Usage:
2026-12-23T06:02:59.9357876Z 
2026-12-23T06:02:59.9358817Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:02:59.9359849Z 
2026-12-23T06:02:59.9360562Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:59.9361128Z 
2026-12-23T06:02:59.9361294Z   1 failed
2026-12-23T06:02:59.9362378Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T06:02:59.9363262Z   15 passed (2.8s)
2026-12-23T06:02:59.9476508Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T06:02:59.9625889Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T06:02:59.9626461Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T06:02:59.9662470Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:59.9662733Z ##[endgroup]
2026-12-23T06:03:00.0112109Z TAP version 13
2026-12-23T06:03:00.0521446Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T06:03:00.0526326Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T06:03:00.0526835Z   ---
2026-12-23T06:03:00.0527244Z   duration_ms: 1.120626
2026-12-23T06:03:00.0527689Z   type: 'test'
2026-12-23T06:03:00.0528075Z   ...
2026-12-23T06:03:00.0533000Z # Subtest: API-VALUE price
2026-12-23T06:03:00.0536558Z ok 2 - API-VALUE price
2026-12-23T06:03:00.0539082Z   ---
2026-12-23T06:03:00.0539941Z   duration_ms: 0.399777
2026-12-23T06:03:00.0543736Z   type: 'test'
2026-12-23T06:03:00.0544402Z   ...
2026-12-23T06:03:00.0544977Z # Subtest: ECONNREFUSED
2026-12-23T06:03:00.0545612Z ok 3 - ECONNREFUSED
2026-12-23T06:03:00.0546199Z   ---
2026-12-23T06:03:00.0546691Z   duration_ms: 0.118051
2026-12-23T06:03:00.0547667Z   type: 'test'
2026-12-23T06:03:00.0548165Z   ...
2026-12-23T06:03:00.0548797Z # Subtest: strict mode violation
2026-12-23T06:03:00.0549802Z ok 4 - strict mode violation
2026-12-23T06:03:00.0550625Z   ---
2026-12-23T06:03:00.0551224Z   duration_ms: 0.830252
2026-12-23T06:03:00.0551918Z   type: 'test'
2026-12-23T06:03:00.0552494Z   ...
2026-12-23T06:03:00.0553179Z # Subtest: arbitrary failure
2026-12-23T06:03:00.0553913Z ok 5 - arbitrary failure
2026-12-23T06:03:00.0554494Z   ---
2026-12-23T06:03:00.0555036Z   duration_ms: 0.29437
2026-12-23T06:03:00.0555685Z   type: 'test'
2026-12-23T06:03:00.0556288Z   ...
2026-12-23T06:03:00.0557062Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T06:03:00.0558044Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T06:03:00.0558823Z   ---
2026-12-23T06:03:00.0559418Z   duration_ms: 0.159207
2026-12-23T06:03:00.0560300Z   type: 'test'
2026-12-23T06:03:00.0560891Z   ...
2026-12-23T06:03:00.0561981Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T06:03:00.0563555Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T06:03:00.0564634Z   ---
2026-12-23T06:03:00.0565228Z   duration_ms: 1.022622
2026-12-23T06:03:00.0565884Z   type: 'test'
2026-12-23T06:03:00.0566475Z   ...
2026-12-23T06:03:00.0650911Z 1..7
2026-12-23T06:03:00.0651406Z # tests 7
2026-12-23T06:03:00.0651796Z # suites 0
2026-12-23T06:03:00.0652153Z # pass 7
2026-12-23T06:03:00.0652643Z # fail 0
2026-12-23T06:03:00.0653371Z # cancelled 0
2026-12-23T06:03:00.0653989Z # skipped 0
2026-12-23T06:03:00.0654622Z # todo 0
2026-12-23T06:03:00.0655324Z # duration_ms 65.876802
2026-12-23T06:03:00.0736033Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T06:03:00.0736584Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T06:03:00.0772700Z shell: /usr/bin/bash -e {0}
2026-12-23T06:03:00.0772963Z ##[endgroup]
2026-12-23T06:03:00.1242074Z TAP version 13
2026-12-23T06:03:00.7127456Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T06:03:00.7138202Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T06:03:00.7140469Z   ---
2026-12-23T06:03:00.7140879Z   duration_ms: 178.023948
2026-12-23T06:03:00.7141339Z   type: 'test'
2026-12-23T06:03:00.7141582Z   ...
2026-12-23T06:03:00.8548858Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T06:03:00.8554692Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T06:03:00.8555355Z   ---
2026-12-23T06:03:00.8555785Z   duration_ms: 142.658488
2026-12-23T06:03:00.8556267Z   type: 'test'
2026-12-23T06:03:00.8556662Z   ...
2026-12-23T06:03:01.0120853Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T06:03:01.0125919Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T06:03:01.0126367Z   ---
2026-12-23T06:03:01.0126599Z   duration_ms: 157.186393
2026-12-23T06:03:01.0126856Z   type: 'test'
2026-12-23T06:03:01.0127087Z   ...
2026-12-23T06:03:01.1426934Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T06:03:01.1428294Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T06:03:01.1429127Z   ---
2026-12-23T06:03:01.1430829Z   duration_ms: 130.684077
2026-12-23T06:03:01.1448390Z   type: 'test'
2026-12-23T06:03:01.1448744Z   ...
2026-12-23T06:03:01.2653789Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T06:03:01.2654928Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T06:03:01.2656188Z   ---
2026-12-23T06:03:01.2656591Z   duration_ms: 122.854703
2026-12-23T06:03:01.2657003Z   type: 'test'
2026-12-23T06:03:01.2657338Z   ...
2026-12-23T06:03:01.2865186Z 1..5
2026-12-23T06:03:01.2865605Z # tests 5
2026-12-23T06:03:01.2865974Z # suites 0
2026-12-23T06:03:01.2866330Z # pass 5
2026-12-23T06:03:01.2866700Z # fail 0
2026-12-23T06:03:01.2870490Z # cancelled 0
2026-12-23T06:03:01.2871373Z # skipped 0
2026-12-23T06:03:01.2871748Z # todo 0
2026-12-23T06:03:01.2872169Z # duration_ms 1174.554073
2026-12-23T06:03:01.2952229Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T06:03:01.2952771Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T06:03:01.2988393Z shell: /usr/bin/bash -e {0}
2026-12-23T06:03:01.2988651Z ##[endgroup]
2026-12-23T06:03:01.3464013Z TAP version 13
2026-12-23T06:03:01.7760540Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T06:03:01.7766961Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T06:03:01.7767606Z   ---
2026-12-23T06:03:01.7770329Z   duration_ms: 1.90945
2026-12-23T06:03:01.7770769Z   type: 'test'
2026-12-23T06:03:01.7771102Z   ...
2026-12-23T06:03:01.7794981Z # Subtest: rejects foreign run and site
2026-12-23T06:03:01.7797353Z ok 2 - rejects foreign run and site
2026-12-23T06:03:01.7798891Z   ---
2026-12-23T06:03:01.7799291Z   duration_ms: 0.361806
2026-12-23T06:03:01.7799990Z   type: 'test'
2026-12-23T06:03:01.7800362Z   ...
2026-12-23T06:03:01.7801380Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T06:03:01.7804598Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T06:03:01.7806394Z   ---
2026-12-23T06:03:01.7806731Z   duration_ms: 0.247954
2026-12-23T06:03:01.7807105Z   type: 'test'
2026-12-23T06:03:01.7807410Z   ...
2026-12-23T06:03:02.0650092Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T06:03:02.0651421Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T06:03:02.0652251Z   ---
2026-12-23T06:03:02.0652682Z   duration_ms: 298.329177
2026-12-23T06:03:02.0653259Z   type: 'test'
2026-12-23T06:03:02.0653759Z   ...
2026-12-23T06:03:02.0834273Z 1..4
2026-12-23T06:03:02.0835342Z # tests 4
2026-12-23T06:03:02.0835933Z # suites 0
2026-12-23T06:03:02.0836649Z # pass 4
2026-12-23T06:03:02.0837198Z # fail 0
2026-12-23T06:03:02.0837828Z # cancelled 0
2026-12-23T06:03:02.0838395Z # skipped 0
2026-12-23T06:03:02.0838973Z # todo 0
2026-12-23T06:03:02.0839877Z # duration_ms 748.96423
2026-12-23T06:03:02.0924703Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T06:03:02.0925293Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T06:03:02.0962315Z shell: /usr/bin/bash -e {0}
2026-12-23T06:03:02.0962575Z ##[endgroup]
2026-12-23T06:03:02.1404988Z TAP version 13
2026-12-23T06:03:03.1761542Z # Subtest: Chromium axe and keyboard clean
2026-12-23T06:03:03.1770585Z ok 1 - Chromium axe and keyboard clean
2026-12-23T06:03:03.1772487Z   ---
2026-12-23T06:03:03.1772906Z   duration_ms: 537.466311
2026-12-23T06:03:03.1773298Z   type: 'test'
2026-12-23T06:03:03.1773614Z   ...
2026-12-23T06:03:03.6588704Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T06:03:03.6590174Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T06:03:03.6590962Z   ---
2026-12-23T06:03:03.6591360Z   duration_ms: 482.977391
2026-12-23T06:03:03.6591856Z   type: 'test'
2026-12-23T06:03:03.6592219Z   ...
2026-12-23T06:03:03.6811049Z 1..2
2026-12-23T06:03:03.6812356Z # tests 2
2026-12-23T06:03:03.6813307Z # suites 0
2026-12-23T06:03:03.6814116Z # pass 2
2026-12-23T06:03:03.6814898Z # fail 0
2026-12-23T06:03:03.6816381Z # cancelled 0
2026-12-23T06:03:03.6817063Z # skipped 0
2026-12-23T06:03:03.6817783Z # todo 0
2026-12-23T06:03:03.6818548Z # duration_ms 1552.368851
2026-12-23T06:03:03.6902554Z ##[group]Run node --test scripts/check-competitive-performance.test.mjs
2026-12-23T06:03:03.6903126Z [36;1mnode --test scripts/check-competitive-performance.test.mjs[0m
2026-12-23T06:03:03.6939177Z shell: /usr/bin/bash -e {0}
2026-12-23T06:03:03.6939436Z ##[endgroup]
2026-12-23T06:03:03.7398632Z TAP version 13
2026-12-23T06:03:04.1818443Z # Subtest: lab median rejects invalid samples and detects regression
2026-12-23T06:03:04.1861089Z ok 1 - lab median rejects invalid samples and detects regression
2026-12-23T06:03:04.1861922Z   ---
2026-12-23T06:03:04.1891196Z   duration_ms: 1.655906
2026-12-23T06:03:04.1910200Z   type: 'test'
2026-12-23T06:03:04.1940149Z   ...
2026-12-23T06:03:05.3406637Z # Subtest: Chromium controlled latency on loopback fixture
2026-12-23T06:03:05.3409142Z ok 2 - Chromium controlled latency on loopback fixture
2026-12-23T06:03:05.3410094Z   ---
2026-12-23T06:03:05.3418374Z   duration_ms: 1172.977306
2026-12-23T06:03:05.3418793Z   type: 'test'
2026-12-23T06:03:05.3419194Z   ...
2026-12-23T06:03:05.3626284Z 1..2
2026-12-23T06:03:05.3626727Z # tests 2
2026-12-23T06:03:05.3628461Z # suites 0
2026-12-23T06:03:05.3629261Z # pass 2
2026-12-23T06:03:05.3629956Z # fail 0
2026-12-23T06:03:05.3630725Z # cancelled 0
2026-12-23T06:03:05.3631371Z # skipped 0
2026-12-23T06:03:05.3632084Z # todo 0
2026-12-23T06:03:05.3632743Z # duration_ms 1634.768313
2026-12-23T06:03:05.3719197Z ##[group]Run node --test scripts/check-competitive-visual.test.mjs
2026-12-23T06:03:05.3720298Z [36;1mnode --test scripts/check-competitive-visual.test.mjs[0m
2026-12-23T06:03:05.3756651Z shell: /usr/bin/bash -e {0}
2026-12-23T06:03:05.3757070Z ##[endgroup]
2026-12-23T06:03:05.4213851Z TAP version 13
2026-12-23T06:03:06.4236123Z # Subtest: guarded visual desktop
2026-12-23T06:03:06.4237721Z ok 1 - guarded visual desktop
2026-12-23T06:03:06.4238788Z   ---
2026-12-23T06:03:06.4239941Z   duration_ms: 570.790309
2026-12-23T06:03:06.4240840Z   type: 'test'
2026-12-23T06:03:06.4241578Z   ...
2026-12-23T06:03:06.8354851Z # Subtest: guarded visual mobile
2026-12-23T06:03:06.8366411Z ok 2 - guarded visual mobile
2026-12-23T06:03:06.8367386Z   ---
2026-12-23T06:03:06.8368258Z   duration_ms: 415.689924
2026-12-23T06:03:06.8369046Z   type: 'test'
2026-12-23T06:03:06.8372099Z   ...
2026-12-23T06:03:06.8588205Z 1..2
2026-12-23T06:03:06.8589278Z # tests 2
2026-12-23T06:03:06.8590590Z # suites 0
2026-12-23T06:03:06.8591506Z # pass 2
2026-12-23T06:03:06.8592071Z # fail 0
2026-12-23T06:03:06.8593461Z # cancelled 0
2026-12-23T06:03:06.8594168Z # skipped 0
2026-12-23T06:03:06.8594866Z # todo 0
2026-12-23T06:03:06.8600797Z # duration_ms 1449.420074
2026-12-23T06:03:06.8737309Z Post job cleanup.
2026-12-23T06:03:07.0000148Z (node:9437) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:03:07.0001045Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:03:07.0157584Z Post job cleanup.
2026-12-23T06:03:07.1082100Z [command]/usr/bin/git version
2026-12-23T06:03:07.1127488Z git version 2.56.1
2026-12-23T06:03:07.1168690Z Temporarily overriding HOME='/home/runner/work/_temp/732de106-b513-49b0-9dd1-c88d14e4045c' before making global git config changes
2026-12-23T06:03:07.1170953Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T06:03:07.1174968Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:03:07.1219205Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:03:07.1259344Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:03:07.1587862Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:03:07.1626070Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:03:07.2026799Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:03:07.2112079Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:03:07.2579153Z Cleaning up orphan processes
2026-12-23T06:03:07.2964967Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
