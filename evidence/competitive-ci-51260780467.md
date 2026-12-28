2026-12-23T05:56:06.6151414Z Current runner version: '2.338.2'
2026-12-23T05:56:06.6175977Z ##[group]Runner Image Provisioner
2026-12-23T05:56:06.6176973Z Hosted Compute Agent
2026-12-23T05:56:06.6177611Z Version: 20261207.648
2026-12-23T05:56:06.6178254Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T05:56:06.6179054Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T05:56:06.6179807Z Worker ID: {5963f14a-9e5d-4894-8a0f-768d6d3c9bfb}
2026-12-23T05:56:06.6180514Z Region: westus
2026-12-23T05:56:06.6181142Z Cloud: Azure
2026-12-23T05:56:06.6181696Z ##[endgroup]
2026-12-23T05:56:06.6183459Z ##[group]Operating System
2026-12-23T05:56:06.6184181Z Ubuntu
2026-12-23T05:56:06.6184736Z 26.04.1
2026-12-23T05:56:06.6185335Z LTS
2026-12-23T05:56:06.6185852Z ##[endgroup]
2026-12-23T05:56:06.6186799Z ##[group]Runner Image
2026-12-23T05:56:06.6187486Z Image: ubuntu-26.04
2026-12-23T05:56:06.6188059Z Version: 20261214.36.1
2026-12-23T05:56:06.6189418Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T05:56:06.6191018Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T05:56:06.6192238Z ##[endgroup]
2026-12-23T05:56:06.6193532Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T05:56:06.6195670Z Contents: read
2026-12-23T05:56:06.6196290Z Metadata: read
2026-12-23T05:56:06.6196978Z ##[endgroup]
2026-12-23T05:56:06.6199053Z Secret source: Actions
2026-12-23T05:56:06.6200116Z Cache mode: write
2026-12-23T05:56:06.6200808Z Prepare workflow directory
2026-12-23T05:56:06.6528472Z Prepare all required actions
2026-12-23T05:56:06.6596892Z Getting action download info
2026-12-23T05:56:07.1269823Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T05:56:07.2547969Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T05:56:07.3235550Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T05:56:07.5126272Z Complete job name: dashboard
2026-12-23T05:56:07.6068882Z ##[group]Run actions/checkout@v4
2026-12-23T05:56:07.6069797Z with:
2026-12-23T05:56:07.6070274Z   persist-credentials: false
2026-12-23T05:56:07.6070842Z   repository: babis96/QA-Workstation-
2026-12-23T05:56:07.6075073Z   token: ***
2026-12-23T05:56:07.6075535Z   ssh-strict: true
2026-12-23T05:56:07.6075991Z   ssh-user: git
2026-12-23T05:56:07.6076437Z   clean: true
2026-12-23T05:56:07.6076895Z   sparse-checkout-cone-mode: true
2026-12-23T05:56:07.6077439Z   fetch-depth: 1
2026-12-23T05:56:07.6077889Z   fetch-tags: false
2026-12-23T05:56:07.6078354Z   show-progress: true
2026-12-23T05:56:07.6078823Z   lfs: false
2026-12-23T05:56:07.6079277Z   submodules: false
2026-12-23T05:56:07.6079751Z   set-safe-directory: true
2026-12-23T05:56:07.6080293Z   allow-unsafe-pr-checkout: false
2026-12-23T05:56:07.6081078Z ##[endgroup]
2026-12-23T05:56:07.7196964Z Syncing repository: babis96/QA-Workstation-
2026-12-23T05:56:07.7199633Z ##[group]Getting Git version info
2026-12-23T05:56:07.7200900Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:56:07.7242296Z [command]/usr/bin/git version
2026-12-23T05:56:07.7293424Z git version 2.56.1
2026-12-23T05:56:07.7316110Z ##[endgroup]
2026-12-23T05:56:07.7334193Z Temporarily overriding HOME='/home/runner/work/_temp/690f6591-9c4a-4e8b-a9d1-eb64fe34749f' before making global git config changes
2026-12-23T05:56:07.7336989Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:56:07.7342432Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:56:07.7439852Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:56:07.7443531Z ##[group]Initializing the repository
2026-12-23T05:56:07.7449270Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:56:07.7576613Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T05:56:07.7579153Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T05:56:07.7581226Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T05:56:07.7583122Z hint: call:
2026-12-23T05:56:07.7584124Z hint:
2026-12-23T05:56:07.7585403Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T05:56:07.7586856Z hint:
2026-12-23T05:56:07.7588273Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T05:56:07.7590339Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T05:56:07.7593408Z hint:
2026-12-23T05:56:07.7594537Z hint: 	git branch -m <name>
2026-12-23T05:56:07.7595741Z hint:
2026-12-23T05:56:07.7597196Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T05:56:07.7599696Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T05:56:07.7615605Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T05:56:07.7688220Z ##[endgroup]
2026-12-23T05:56:07.7689042Z ##[group]Disabling automatic garbage collection
2026-12-23T05:56:07.7694071Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T05:56:07.7731035Z ##[endgroup]
2026-12-23T05:56:07.7732325Z ##[group]Setting up auth
2026-12-23T05:56:07.7745712Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:56:07.7785586Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:56:07.8272248Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:56:07.8309709Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:56:07.8588175Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:56:07.8624437Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:56:07.8899097Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T05:56:07.8938830Z ##[endgroup]
2026-12-23T05:56:07.8940126Z ##[group]Fetching the repository
2026-12-23T05:56:07.8949254Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +8e0f322aa341fc6fd0b4bcf32bd55bfc745d9ff3:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:56:08.6317317Z From https://github.com/babis96/QA-Workstation-
2026-12-23T05:56:08.6320371Z  * [new ref]         8e0f322aa341fc6fd0b4bcf32bd55bfc745d9ff3 -> origin/design/qa-competitive-advantage
2026-12-23T05:56:08.6326020Z ##[endgroup]
2026-12-23T05:56:08.6328077Z ##[group]Determining the checkout info
2026-12-23T05:56:08.6330494Z ##[endgroup]
2026-12-23T05:56:08.6334768Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T05:56:08.6392229Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T05:56:08.6424640Z ##[group]Checking out the ref
2026-12-23T05:56:08.6436498Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:56:08.6819769Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T05:56:08.6825354Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T05:56:08.6835258Z ##[endgroup]
2026-12-23T05:56:08.6885380Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T05:56:08.6912785Z 8e0f322aa341fc6fd0b4bcf32bd55bfc745d9ff3
2026-12-23T05:56:08.6925929Z ##[group]Removing auth
2026-12-23T05:56:08.6929295Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:56:08.6964287Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:56:08.7251411Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:56:08.7275786Z http.https://github.com/.extraheader
2026-12-23T05:56:08.7283825Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T05:56:08.7319013Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:56:08.7597700Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:56:08.7628465Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:56:08.7894035Z ##[endgroup]
2026-12-23T05:56:08.8260612Z ##[group]Run actions/setup-node@v4
2026-12-23T05:56:08.8262013Z with:
2026-12-23T05:56:08.8262884Z   node-version: 22
2026-12-23T05:56:08.8263863Z   always-auth: false
2026-12-23T05:56:08.8264885Z   check-latest: false
2026-12-23T05:56:08.8275997Z   token: ***
2026-12-23T05:56:08.8276933Z ##[endgroup]
2026-12-23T05:56:08.9835217Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T05:56:08.9840116Z (node:2426) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:56:08.9840977Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:56:08.9842905Z ##[group]Environment details
2026-12-23T05:56:09.3880013Z node: v22.24.0
2026-12-23T05:56:09.3880745Z npm: 10.9.9
2026-12-23T05:56:09.3881226Z yarn: 1.22.22
2026-12-23T05:56:09.3882525Z ##[endgroup]
2026-12-23T05:56:09.4080840Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T05:56:09.4081520Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T05:56:09.4130686Z shell: /usr/bin/bash -e {0}
2026-12-23T05:56:09.4131025Z ##[endgroup]
2026-12-23T05:56:09.4674299Z TAP version 13
2026-12-23T05:56:09.7174854Z # Subtest: missing approval never reports coverage
2026-12-23T05:56:09.7178772Z ok 1 - missing approval never reports coverage
2026-12-23T05:56:09.7179576Z   ---
2026-12-23T05:56:09.7180294Z   duration_ms: 42.488249
2026-12-23T05:56:09.7180935Z   type: 'test'
2026-12-23T05:56:09.7181499Z   ...
2026-12-23T05:56:09.7182605Z # Subtest: approved scope retains missing requirements
2026-12-23T05:56:09.7183647Z ok 2 - approved scope retains missing requirements
2026-12-23T05:56:09.7184346Z   ---
2026-12-23T05:56:09.7184816Z   duration_ms: 40.282641
2026-12-23T05:56:09.7185303Z   type: 'test'
2026-12-23T05:56:09.7185771Z   ...
2026-12-23T05:56:09.7186504Z # Subtest: wrong run fails closed
2026-12-23T05:56:09.7187242Z ok 3 - wrong run fails closed
2026-12-23T05:56:09.7187878Z   ---
2026-12-23T05:56:09.7188391Z   duration_ms: 38.159075
2026-12-23T05:56:09.7188987Z   type: 'test'
2026-12-23T05:56:09.7189461Z   ...
2026-12-23T05:56:09.7190198Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T05:56:09.7191176Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T05:56:09.7192031Z   ---
2026-12-23T05:56:09.7192590Z   duration_ms: 44.694519
2026-12-23T05:56:09.7193140Z   type: 'test'
2026-12-23T05:56:09.7193621Z   ...
2026-12-23T05:56:09.7194251Z # Subtest: out of scope fails closed
2026-12-23T05:56:09.7195173Z ok 5 - out of scope fails closed
2026-12-23T05:56:09.7195786Z   ---
2026-12-23T05:56:09.7196322Z   duration_ms: 41.453763
2026-12-23T05:56:09.7196980Z   type: 'test'
2026-12-23T05:56:09.7197612Z   ...
2026-12-23T05:56:09.7280251Z 1..5
2026-12-23T05:56:09.7280763Z # tests 5
2026-12-23T05:56:09.7292978Z # suites 0
2026-12-23T05:56:09.7302958Z # pass 5
2026-12-23T05:56:09.7305378Z # fail 0
2026-12-23T05:56:09.7305989Z # cancelled 0
2026-12-23T05:56:09.7306463Z # skipped 0
2026-12-23T05:56:09.7306744Z # todo 0
2026-12-23T05:56:09.7307043Z # duration_ms 274.286201
2026-12-23T05:56:09.7411242Z ##[group]Run npm ci --ignore-scripts
2026-12-23T05:56:09.7412046Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T05:56:09.7461681Z shell: /usr/bin/bash -e {0}
2026-12-23T05:56:09.7462257Z ##[endgroup]
2026-12-23T05:56:11.1071053Z 
2026-12-23T05:56:11.1071966Z added 5 packages, and audited 6 packages in 1s
2026-12-23T05:56:11.1078860Z 
2026-12-23T05:56:11.1079174Z found 0 vulnerabilities
2026-12-23T05:56:11.1524743Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T05:56:11.1525285Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T05:56:11.1564405Z shell: /usr/bin/bash -e {0}
2026-12-23T05:56:11.1564683Z ##[endgroup]
2026-12-23T05:56:11.9767315Z Installing dependencies...
2026-12-23T05:56:11.9871435Z Switching to root user to install dependencies...
2026-12-23T05:56:12.1364127Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:56:12.1616338Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T05:56:12.2326470Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T05:56:12.2554564Z Get:8 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T05:56:12.4661251Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T05:56:12.4685522Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T05:56:12.4711247Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T05:56:12.4735230Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T05:56:12.4912199Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T05:56:12.4985343Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T05:56:12.5040894Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T05:56:12.5052198Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T05:56:12.5065949Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T05:56:12.5114777Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T05:56:12.5128947Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T05:56:12.5189616Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T05:56:12.5201637Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T05:56:12.5259848Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T05:56:12.5700398Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T05:56:12.5728785Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T05:56:12.5740123Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T05:56:12.5756622Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T05:56:12.5771168Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T05:56:15.9845767Z Fetched 6229 kB in 1s (8106 kB/s)
2026-12-23T05:56:16.7663127Z Reading package lists...
2026-12-23T05:56:16.7942536Z Reading package lists...
2026-12-23T05:56:16.9621299Z Building dependency tree...
2026-12-23T05:56:16.9628896Z Reading state information...
2026-12-23T05:56:16.9972209Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T05:56:16.9973442Z libasound2t64 set to manually installed.
2026-12-23T05:56:16.9974564Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:56:16.9975923Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T05:56:16.9977227Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:56:16.9978418Z libatk1.0-0t64 set to manually installed.
2026-12-23T05:56:16.9979704Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:56:16.9981566Z libatspi2.0-0t64 set to manually installed.
2026-12-23T05:56:16.9982572Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T05:56:16.9983133Z libcairo2 set to manually installed.
2026-12-23T05:56:16.9983679Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T05:56:16.9984267Z libcups2t64 set to manually installed.
2026-12-23T05:56:16.9984803Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T05:56:16.9985314Z libdbus-1-3 set to manually installed.
2026-12-23T05:56:16.9985876Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T05:56:16.9986407Z libdrm2 set to manually installed.
2026-12-23T05:56:16.9986934Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T05:56:16.9987445Z libgbm1 set to manually installed.
2026-12-23T05:56:16.9987974Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T05:56:16.9988522Z libglib2.0-0t64 set to manually installed.
2026-12-23T05:56:16.9989091Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T05:56:16.9989604Z libnspr4 set to manually installed.
2026-12-23T05:56:16.9990121Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T05:56:16.9990619Z libnss3 set to manually installed.
2026-12-23T05:56:16.9991138Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T05:56:16.9991645Z libx11-6 set to manually installed.
2026-12-23T05:56:16.9992516Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T05:56:16.9992899Z libxcb1 set to manually installed.
2026-12-23T05:56:16.9993318Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T05:56:16.9993732Z libxcomposite1 set to manually installed.
2026-12-23T05:56:16.9994134Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T05:56:16.9994526Z libxdamage1 set to manually installed.
2026-12-23T05:56:16.9994925Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T05:56:16.9995338Z libxext6 set to manually installed.
2026-12-23T05:56:16.9995729Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T05:56:16.9996115Z libxfixes3 set to manually installed.
2026-12-23T05:56:16.9996491Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T05:56:16.9996871Z libxkbcommon0 set to manually installed.
2026-12-23T05:56:16.9997280Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T05:56:16.9997668Z libxrandr2 set to manually installed.
2026-12-23T05:56:16.9998067Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T05:56:16.9998562Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T05:56:16.9999079Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T05:56:16.9999496Z libfontconfig1 set to manually installed.
2026-12-23T05:56:16.9999950Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T05:56:17.0000384Z libfreetype6 set to manually installed.
2026-12-23T05:56:17.0000864Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T05:56:17.0001295Z fonts-liberation set to manually installed.
2026-12-23T05:56:17.0582815Z Solving dependencies...
2026-12-23T05:56:17.1479078Z The following additional packages will be installed:
2026-12-23T05:56:17.1484887Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T05:56:17.1491097Z Recommended packages:
2026-12-23T05:56:17.1491601Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T05:56:17.1712231Z The following NEW packages will be installed:
2026-12-23T05:56:17.1713436Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T05:56:17.1718339Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T05:56:17.1719143Z   xfonts-utils
2026-12-23T05:56:17.1724751Z The following packages will be upgraded:
2026-12-23T05:56:17.1729138Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T05:56:17.1932587Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T05:56:17.1933123Z Need to get 22.2 MB of archives.
2026-12-23T05:56:17.1933649Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T05:56:17.1934247Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:56:17.2108150Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T05:56:17.2530156Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T05:56:17.3252242Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T05:56:17.3272868Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T05:56:17.3537700Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T05:56:17.5264921Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T05:56:17.5274529Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T05:56:17.5286423Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T05:56:17.5316062Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T05:56:17.5372224Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T05:56:17.5402482Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T05:56:17.5490115Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T05:56:18.3604829Z Fetched 22.2 MB in 0s (59.2 MB/s)
2026-12-23T05:56:18.3911459Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T05:56:18.4249618Z (Reading database ... 
2026-12-23T05:56:18.4250160Z (Reading database ... 5%
2026-12-23T05:56:18.4250658Z (Reading database ... 10%
2026-12-23T05:56:18.4251110Z (Reading database ... 15%
2026-12-23T05:56:18.4251549Z (Reading database ... 20%
2026-12-23T05:56:18.4252909Z (Reading database ... 25%
2026-12-23T05:56:18.4253222Z (Reading database ... 30%
2026-12-23T05:56:18.4253508Z (Reading database ... 35%
2026-12-23T05:56:18.4253786Z (Reading database ... 40%
2026-12-23T05:56:18.4254061Z (Reading database ... 45%
2026-12-23T05:56:18.4254335Z (Reading database ... 50%
2026-12-23T05:56:18.6993706Z (Reading database ... 55%
2026-12-23T05:56:18.8833256Z (Reading database ... 60%
2026-12-23T05:56:18.9734746Z (Reading database ... 65%
2026-12-23T05:56:19.1088096Z (Reading database ... 70%
2026-12-23T05:56:19.2056052Z (Reading database ... 75%
2026-12-23T05:56:19.4598127Z (Reading database ... 80%
2026-12-23T05:56:20.0930569Z (Reading database ... 85%
2026-12-23T05:56:21.2661385Z (Reading database ... 90%
2026-12-23T05:56:22.7737624Z (Reading database ... 95%
2026-12-23T05:56:22.7738167Z (Reading database ... 100%
2026-12-23T05:56:22.7739259Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T05:56:22.7780650Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T05:56:22.7879300Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:56:22.8635243Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T05:56:22.8783210Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T05:56:22.8793743Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:56:22.9793568Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T05:56:22.9988165Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T05:56:22.9996425Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:56:23.0270919Z Selecting previously unselected package fonts-unifont.
2026-12-23T05:56:23.0414362Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T05:56:23.0423705Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:56:23.1644261Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T05:56:23.1787800Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T05:56:23.2001173Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:56:23.3172762Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:56:23.3216973Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:56:23.4143370Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:56:23.4177973Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:56:23.4608414Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:56:23.4663436Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:56:23.4974811Z Selecting previously unselected package xfonts-encodings.
2026-12-23T05:56:23.5116911Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T05:56:23.5126450Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:56:23.5465724Z Selecting previously unselected package xfonts-utils.
2026-12-23T05:56:23.5610940Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T05:56:23.5620654Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:56:23.6064839Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T05:56:23.6206694Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T05:56:23.6216487Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:56:23.6587053Z Selecting previously unselected package xfonts-scalable.
2026-12-23T05:56:23.6726254Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T05:56:23.6734909Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:56:23.7246603Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:56:23.7298721Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:56:23.7462624Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:56:23.7485202Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:56:23.7504424Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:56:23.7526280Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:56:23.7590665Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T05:56:23.7609973Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:56:23.7632604Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:56:23.7653838Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:56:23.7674733Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:56:23.7754304Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:56:23.8685102Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:56:23.9122805Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:56:23.9652370Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:56:23.9720273Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:56:23.9735689Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:56:25.2561933Z 
2026-12-23T05:56:25.2562564Z Running kernel seems to be up-to-date.
2026-12-23T05:56:25.2562949Z 
2026-12-23T05:56:25.2563403Z Restarting services...
2026-12-23T05:56:25.2656972Z 
2026-12-23T05:56:25.2657323Z Service restarts being deferred:
2026-12-23T05:56:25.2661037Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:56:25.2661454Z 
2026-12-23T05:56:25.2662185Z No containers need to be restarted.
2026-12-23T05:56:25.2662503Z 
2026-12-23T05:56:25.2662836Z No user sessions are running outdated binaries.
2026-12-23T05:56:25.2663208Z 
2026-12-23T05:56:25.2663713Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:56:26.1592147Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T05:56:26.5679779Z |                                                                                |   0% of 207.9 MiB
2026-12-23T05:56:26.8630237Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T05:56:27.0262550Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T05:56:27.1487057Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T05:56:27.3026722Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T05:56:27.4146345Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T05:56:27.5438616Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T05:56:27.6801227Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T05:56:27.8321477Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T05:56:28.0041123Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T05:56:28.1748825Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T05:56:30.8707026Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T05:56:30.8711160Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T05:56:31.2719465Z |                                                                                |   0% of 2.2 MiB
2026-12-23T05:56:31.2900352Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T05:56:31.2988779Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T05:56:31.3029999Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T05:56:31.3064000Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T05:56:31.3075847Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T05:56:31.3108986Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T05:56:31.3122371Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T05:56:31.3140399Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T05:56:31.3169359Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T05:56:31.3184488Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T05:56:31.3796768Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T05:56:31.3801191Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T05:56:31.8076199Z |                                                                                |   0% of 131.6 MiB
2026-12-23T05:56:31.9928471Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T05:56:32.0833497Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T05:56:32.2440364Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T05:56:32.3715000Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T05:56:32.4874330Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T05:56:32.5511560Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T05:56:32.6151512Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T05:56:32.7292487Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T05:56:32.7881404Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T05:56:32.8752808Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T05:56:34.8963357Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T05:56:34.9249461Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T05:56:34.9249889Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T05:56:34.9288143Z shell: /usr/bin/bash -e {0}
2026-12-23T05:56:34.9288407Z ##[endgroup]
2026-12-23T05:56:34.9549582Z Reading package lists...
2026-12-23T05:56:35.1424940Z Building dependency tree...
2026-12-23T05:56:35.1437552Z Reading state information...
2026-12-23T05:56:35.2537871Z Solving dependencies...
2026-12-23T05:56:35.3502204Z The following additional packages will be installed:
2026-12-23T05:56:35.3508826Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T05:56:35.3516401Z Suggested packages:
2026-12-23T05:56:35.3517127Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T05:56:35.3517918Z   fonts-arphic-uming fonts-nanum
2026-12-23T05:56:35.3754371Z The following NEW packages will be installed:
2026-12-23T05:56:35.3760934Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T05:56:35.3971378Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T05:56:35.3972249Z Need to get 3607 kB of archives.
2026-12-23T05:56:35.3972997Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T05:56:35.3973854Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:56:35.4199308Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T05:56:35.4352426Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T05:56:35.4369183Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T05:56:35.4445856Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T05:56:35.7252026Z Fetched 3607 kB in 0s (58.3 MB/s)
2026-12-23T05:56:35.7467185Z Selecting previously unselected package poppler-data.
2026-12-23T05:56:35.7522783Z (Reading database ... 
2026-12-23T05:56:35.7523440Z (Reading database ... 5%
2026-12-23T05:56:35.7524343Z (Reading database ... 10%
2026-12-23T05:56:35.7525133Z (Reading database ... 15%
2026-12-23T05:56:35.7525843Z (Reading database ... 20%
2026-12-23T05:56:35.7526624Z (Reading database ... 25%
2026-12-23T05:56:35.7527386Z (Reading database ... 30%
2026-12-23T05:56:35.7528112Z (Reading database ... 35%
2026-12-23T05:56:35.7529193Z (Reading database ... 40%
2026-12-23T05:56:35.7529956Z (Reading database ... 45%
2026-12-23T05:56:35.7530645Z (Reading database ... 50%
2026-12-23T05:56:35.7560837Z (Reading database ... 55%
2026-12-23T05:56:35.7683466Z (Reading database ... 60%
2026-12-23T05:56:35.7706932Z (Reading database ... 65%
2026-12-23T05:56:35.7727306Z (Reading database ... 70%
2026-12-23T05:56:35.7750281Z (Reading database ... 75%
2026-12-23T05:56:35.7814594Z (Reading database ... 80%
2026-12-23T05:56:35.7990818Z (Reading database ... 85%
2026-12-23T05:56:35.8216778Z (Reading database ... 90%
2026-12-23T05:56:35.8317753Z (Reading database ... 95%
2026-12-23T05:56:35.8318619Z (Reading database ... 100%
2026-12-23T05:56:35.8319716Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T05:56:35.8361947Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T05:56:35.8373961Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T05:56:35.9715168Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T05:56:35.9881119Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T05:56:35.9898717Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:56:36.0172448Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T05:56:36.0312207Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:56:36.0321054Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:56:36.0766710Z Selecting previously unselected package poppler-utils.
2026-12-23T05:56:36.0907397Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:56:36.0915369Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:56:36.1507104Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:56:36.1535085Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T05:56:36.1609008Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:56:36.1632226Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:56:36.1668399Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:56:36.1800288Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:56:36.1837084Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:56:36.1852359Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:56:36.7681397Z 
2026-12-23T05:56:36.7682464Z Running kernel seems to be up-to-date.
2026-12-23T05:56:36.7682877Z 
2026-12-23T05:56:36.7683070Z Restarting services...
2026-12-23T05:56:36.7780031Z 
2026-12-23T05:56:36.7780810Z Service restarts being deferred:
2026-12-23T05:56:36.7781509Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:56:36.7782137Z 
2026-12-23T05:56:36.7782400Z No containers need to be restarted.
2026-12-23T05:56:36.7782738Z 
2026-12-23T05:56:36.7783052Z No user sessions are running outdated binaries.
2026-12-23T05:56:36.7783435Z 
2026-12-23T05:56:36.7783934Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:56:37.7337811Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T05:56:37.7338450Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T05:56:37.7375838Z shell: /usr/bin/bash -e {0}
2026-12-23T05:56:37.7376098Z env:
2026-12-23T05:56:37.7376377Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T05:56:37.7376740Z ##[endgroup]
2026-12-23T05:56:37.7840080Z TAP version 13
2026-12-23T05:56:38.6095656Z # Subtest: Chromium renders approved coverage
2026-12-23T05:56:38.6104293Z ok 1 - Chromium renders approved coverage
2026-12-23T05:56:38.6104713Z   ---
2026-12-23T05:56:38.6104964Z   duration_ms: 353.319765
2026-12-23T05:56:38.6105247Z   type: 'test'
2026-12-23T05:56:38.6105501Z   ...
2026-12-23T05:56:38.9482301Z # Subtest: Chromium renders unavailable coverage
2026-12-23T05:56:38.9483641Z ok 2 - Chromium renders unavailable coverage
2026-12-23T05:56:38.9484550Z   ---
2026-12-23T05:56:38.9485434Z   duration_ms: 256.496157
2026-12-23T05:56:38.9486195Z   type: 'test'
2026-12-23T05:56:38.9486747Z   ...
2026-12-23T05:56:38.9487949Z # Subtest: financial report rejects foreign site
2026-12-23T05:56:38.9491620Z ok 3 - financial report rejects foreign site
2026-12-23T05:56:38.9492717Z   ---
2026-12-23T05:56:38.9493320Z   duration_ms: 42.358103
2026-12-23T05:56:38.9493756Z   type: 'test'
2026-12-23T05:56:38.9494061Z   ...
2026-12-23T05:56:41.3090302Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T05:56:41.3091390Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T05:56:41.3103031Z   ---
2026-12-23T05:56:41.3103642Z   duration_ms: 1001.716255
2026-12-23T05:56:41.3104377Z   type: 'test'
2026-12-23T05:56:41.3104915Z   ...
2026-12-23T05:56:41.3105946Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:56:41.3107423Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:56:41.3108402Z   ---
2026-12-23T05:56:41.3108904Z   duration_ms: 1401.33349
2026-12-23T05:56:41.3109485Z   type: 'test'
2026-12-23T05:56:41.3109958Z   ...
2026-12-23T05:56:42.6116266Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:56:42.6117818Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:56:42.6118788Z   ---
2026-12-23T05:56:42.6119347Z   duration_ms: 1264.235056
2026-12-23T05:56:42.6120023Z   type: 'test'
2026-12-23T05:56:42.6120599Z   ...
2026-12-23T05:56:42.6121377Z # Subtest: evidence report rejects foreign scope
2026-12-23T05:56:42.6122426Z ok 7 - evidence report rejects foreign scope
2026-12-23T05:56:42.6122932Z   ---
2026-12-23T05:56:42.6123252Z   duration_ms: 39.641355
2026-12-23T05:56:42.6123540Z   type: 'test'
2026-12-23T05:56:42.6123749Z   ...
2026-12-23T05:56:45.4560655Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T05:56:45.4583663Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T05:56:45.4593248Z   ---
2026-12-23T05:56:45.4594967Z   duration_ms: 870.768041
2026-12-23T05:56:45.4597583Z   type: 'test'
2026-12-23T05:56:45.4597976Z   ...
2026-12-23T05:56:45.4598723Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T05:56:45.4599924Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T05:56:45.4600583Z   ---
2026-12-23T05:56:45.4603629Z   duration_ms: 998.73842
2026-12-23T05:56:45.4604359Z   type: 'test'
2026-12-23T05:56:45.4604705Z   ...
2026-12-23T05:56:45.4605400Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T05:56:45.4606440Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T05:56:45.4607091Z   ---
2026-12-23T05:56:45.4607409Z   duration_ms: 960.032244
2026-12-23T05:56:45.4607795Z   type: 'test'
2026-12-23T05:56:45.4608114Z   ...
2026-12-23T05:56:47.9283871Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T05:56:47.9285314Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T05:56:47.9286232Z   ---
2026-12-23T05:56:47.9286764Z   duration_ms: 2480.476103
2026-12-23T05:56:47.9287318Z   type: 'test'
2026-12-23T05:56:47.9287824Z   ...
2026-12-23T05:56:50.3371309Z # Subtest: live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:56:50.3374159Z ok 12 - live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:56:50.3374614Z   ---
2026-12-23T05:56:50.3374840Z   duration_ms: 2411.642017
2026-12-23T05:56:50.3375090Z   type: 'test'
2026-12-23T05:56:50.3375289Z   ...
2026-12-23T05:56:56.4834954Z # Subtest: live guarded Chromium performance runner to client PDF
2026-12-23T05:56:56.4836041Z ok 13 - live guarded Chromium performance runner to client PDF
2026-12-23T05:56:56.4836708Z   ---
2026-12-23T05:56:56.4837125Z   duration_ms: 6189.133693
2026-12-23T05:56:56.4837591Z   type: 'test'
2026-12-23T05:56:56.4837992Z   ...
2026-12-23T05:56:56.5011117Z 1..13
2026-12-23T05:56:56.5011591Z # tests 13
2026-12-23T05:56:56.5012442Z # suites 0
2026-12-23T05:56:56.5013014Z # pass 13
2026-12-23T05:56:56.5013603Z # fail 0
2026-12-23T05:56:56.5014209Z # cancelled 0
2026-12-23T05:56:56.5014742Z # skipped 0
2026-12-23T05:56:56.5015312Z # todo 0
2026-12-23T05:56:56.5015944Z # duration_ms 18729.047563
2026-12-23T05:56:56.5159135Z ##[group]Run actions/upload-artifact@v4
2026-12-23T05:56:56.5159440Z with:
2026-12-23T05:56:56.5159666Z   name: synthetic-financial-visual-proof
2026-12-23T05:56:56.5159974Z   path: /tmp/competitive-financial*
2026-12-23T05:56:56.5160235Z   retention-days: 1
2026-12-23T05:56:56.5160454Z   if-no-files-found: error
2026-12-23T05:56:56.5160689Z   compression-level: 6
2026-12-23T05:56:56.5160901Z   overwrite: false
2026-12-23T05:56:56.5161115Z   include-hidden-files: false
2026-12-23T05:56:56.5161349Z ##[endgroup]
2026-12-23T05:56:56.6984375Z (node:4699) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:56:56.6986242Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:56:56.7089395Z With the provided path, there will be 5 files uploaded
2026-12-23T05:56:56.7112629Z Artifact name is valid!
2026-12-23T05:56:56.7118480Z Root directory input is valid!
2026-12-23T05:56:57.1156524Z Beginning upload of artifact content to blob storage
2026-12-23T05:56:57.1560475Z (node:4699) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T05:56:57.7228899Z Uploaded bytes 413446
2026-12-23T05:56:57.8046938Z Finished uploading artifact content to blob storage!
2026-12-23T05:56:57.8048622Z SHA256 digest of uploaded artifact zip is 2c11f5772a3effb58c418ef45f39a7cbcb1d98524e1c68840c13c30cbe8e7db3
2026-12-23T05:56:57.8049916Z Finalizing artifact upload
2026-12-23T05:56:58.1623893Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17632751724
2026-12-23T05:56:58.1625461Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 413446 bytes. Artifact ID is 17632751724
2026-12-23T05:56:58.1632472Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51260780467/artifacts/17632751724
2026-12-23T05:56:58.1777015Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T05:56:58.1777611Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T05:56:58.1814292Z shell: /usr/bin/bash -e {0}
2026-12-23T05:56:58.1814554Z ##[endgroup]
2026-12-23T05:56:58.2273396Z TAP version 13
2026-12-23T05:56:58.6483537Z # (node:4718) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:56:58.6486895Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:57:00.8478755Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:57:00.8486458Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:57:00.8487271Z   ---
2026-12-23T05:57:00.8487640Z   duration_ms: 2197.511854
2026-12-23T05:57:00.8488063Z   type: 'test'
2026-12-23T05:57:00.8488411Z   ...
2026-12-23T05:57:03.2662130Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T05:57:03.2663410Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T05:57:03.2664274Z   ---
2026-12-23T05:57:03.2667494Z   duration_ms: 2415.555013
2026-12-23T05:57:03.2667970Z   type: 'test'
2026-12-23T05:57:03.2668342Z   ...
2026-12-23T05:57:03.4245908Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T05:57:03.4247718Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T05:57:03.4248282Z   ---
2026-12-23T05:57:03.4248637Z   duration_ms: 165.42314
2026-12-23T05:57:03.4249037Z   type: 'test'
2026-12-23T05:57:03.4249392Z   ...
2026-12-23T05:57:03.5692925Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T05:57:03.5694884Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T05:57:03.5704910Z   ---
2026-12-23T05:57:03.5705298Z   duration_ms: 144.754613
2026-12-23T05:57:03.5705724Z   type: 'test'
2026-12-23T05:57:03.5706075Z   ...
2026-12-23T05:57:03.7114120Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T05:57:03.7118000Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T05:57:03.7118521Z   ---
2026-12-23T05:57:03.7118899Z   duration_ms: 141.715787
2026-12-23T05:57:03.7119153Z   type: 'test'
2026-12-23T05:57:03.7119363Z   ...
2026-12-23T05:57:03.8410232Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T05:57:03.8416489Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T05:57:03.8417413Z   ---
2026-12-23T05:57:03.8418343Z   duration_ms: 129.320539
2026-12-23T05:57:03.8418970Z   type: 'test'
2026-12-23T05:57:03.8419434Z   ...
2026-12-23T05:57:03.9843532Z # Subtest: Chromium adapter generic unknown
2026-12-23T05:57:03.9844534Z ok 7 - Chromium adapter generic unknown
2026-12-23T05:57:03.9845186Z   ---
2026-12-23T05:57:03.9845969Z   duration_ms: 142.459605
2026-12-23T05:57:03.9846396Z   type: 'test'
2026-12-23T05:57:03.9846764Z   ...
2026-12-23T05:57:04.1153630Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T05:57:04.1154897Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T05:57:04.1156219Z   ---
2026-12-23T05:57:04.1156760Z   duration_ms: 131.44622
2026-12-23T05:57:04.1157109Z   type: 'test'
2026-12-23T05:57:04.1157387Z   ...
2026-12-23T05:57:04.2965316Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T05:57:04.2968633Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T05:57:04.2969064Z   ---
2026-12-23T05:57:04.2969288Z   duration_ms: 181.353848
2026-12-23T05:57:04.2969544Z   type: 'test'
2026-12-23T05:57:04.2969752Z   ...
2026-12-23T05:57:04.4598663Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T05:57:04.4600240Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T05:57:04.4601454Z   ---
2026-12-23T05:57:04.4602280Z   duration_ms: 163.157282
2026-12-23T05:57:04.4602644Z   type: 'test'
2026-12-23T05:57:04.4602866Z   ...
2026-12-23T05:57:04.6346928Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T05:57:04.6353240Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T05:57:04.6354460Z   ---
2026-12-23T05:57:04.6355228Z   duration_ms: 175.095094
2026-12-23T05:57:04.6355580Z   type: 'test'
2026-12-23T05:57:04.6355795Z   ...
2026-12-23T05:57:04.8087100Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T05:57:04.8088836Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T05:57:04.8089685Z   ---
2026-12-23T05:57:04.8090134Z   duration_ms: 173.941473
2026-12-23T05:57:04.8090610Z   type: 'test'
2026-12-23T05:57:04.8090930Z   ...
2026-12-23T05:57:04.9965776Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T05:57:04.9972177Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T05:57:04.9989930Z   ---
2026-12-23T05:57:04.9992651Z   duration_ms: 182.105077
2026-12-23T05:57:04.9993104Z   type: 'test'
2026-12-23T05:57:04.9993448Z   ...
2026-12-23T05:57:04.9994229Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T05:57:04.9995360Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T05:57:04.9996029Z   ---
2026-12-23T05:57:04.9996370Z   duration_ms: 0.731257
2026-12-23T05:57:04.9996764Z   type: 'test'
2026-12-23T05:57:04.9997110Z   ...
2026-12-23T05:57:04.9997734Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T05:57:04.9998600Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T05:57:04.9999157Z   ---
2026-12-23T05:57:04.9999477Z   duration_ms: 0.184364
2026-12-23T05:57:04.9999850Z   type: 'test'
2026-12-23T05:57:05.0000175Z   ...
2026-12-23T05:57:05.0000752Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T05:57:05.0001611Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T05:57:05.0002373Z   ---
2026-12-23T05:57:05.0002707Z   duration_ms: 0.182892
2026-12-23T05:57:05.0003076Z   type: 'test'
2026-12-23T05:57:05.0003416Z   ...
2026-12-23T05:57:05.0004357Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T05:57:05.0005520Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T05:57:05.0006301Z   ---
2026-12-23T05:57:05.0006734Z   duration_ms: 0.659824
2026-12-23T05:57:05.0007201Z   type: 'test'
2026-12-23T05:57:05.0007613Z   ...
2026-12-23T05:57:05.0008378Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T05:57:05.0009456Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T05:57:05.0010186Z   ---
2026-12-23T05:57:05.0010602Z   duration_ms: 0.130343
2026-12-23T05:57:05.0011083Z   type: 'test'
2026-12-23T05:57:05.0012094Z   ...
2026-12-23T05:57:05.0012749Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T05:57:05.0013446Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T05:57:05.0013793Z   ---
2026-12-23T05:57:05.0014009Z   duration_ms: 0.172432
2026-12-23T05:57:05.0014351Z   type: 'test'
2026-12-23T05:57:05.0014718Z   ...
2026-12-23T05:57:08.0839017Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:57:08.0840887Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:57:08.0842003Z   ---
2026-12-23T05:57:08.0842423Z   duration_ms: 3086.534126
2026-12-23T05:57:08.0842867Z   type: 'test'
2026-12-23T05:57:08.0843236Z   ...
2026-12-23T05:57:10.7527806Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:57:10.7528708Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:57:10.7529198Z   ---
2026-12-23T05:57:10.7529419Z   duration_ms: 2668.312232
2026-12-23T05:57:10.7529664Z   type: 'test'
2026-12-23T05:57:10.7529870Z   ...
2026-12-23T05:57:10.7530245Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T05:57:10.7531047Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T05:57:10.7531408Z   ---
2026-12-23T05:57:10.7531609Z   duration_ms: 0.638003
2026-12-23T05:57:10.7532068Z   type: 'test'
2026-12-23T05:57:10.7532282Z   ...
2026-12-23T05:57:13.4357478Z # Subtest: functional guarded platform fixture generic
2026-12-23T05:57:13.4359111Z ok 23 - functional guarded platform fixture generic
2026-12-23T05:57:13.4360649Z   ---
2026-12-23T05:57:13.4361094Z   duration_ms: 2683.96416
2026-12-23T05:57:13.4361589Z   type: 'test'
2026-12-23T05:57:13.4362250Z   ...
2026-12-23T05:57:16.1140867Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T05:57:16.1142968Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T05:57:16.1143585Z   ---
2026-12-23T05:57:16.1144107Z   duration_ms: 2678.266203
2026-12-23T05:57:16.1144602Z   type: 'test'
2026-12-23T05:57:16.1145008Z   ...
2026-12-23T05:57:18.8178379Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T05:57:18.8179350Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T05:57:18.8179948Z   ---
2026-12-23T05:57:18.8180320Z   duration_ms: 2703.093018
2026-12-23T05:57:18.8180746Z   type: 'test'
2026-12-23T05:57:18.8181108Z   ...
2026-12-23T05:57:21.5103920Z # Subtest: functional guarded platform fixture Magento
2026-12-23T05:57:21.5107319Z ok 26 - functional guarded platform fixture Magento
2026-12-23T05:57:21.5107932Z   ---
2026-12-23T05:57:21.5108320Z   duration_ms: 2692.692891
2026-12-23T05:57:21.5108775Z   type: 'test'
2026-12-23T05:57:21.5109137Z   ...
2026-12-23T05:57:24.1920484Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T05:57:24.1922260Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T05:57:24.1922996Z   ---
2026-12-23T05:57:24.1923320Z   duration_ms: 2676.188208
2026-12-23T05:57:24.1923666Z   type: 'test'
2026-12-23T05:57:24.1923956Z   ...
2026-12-23T05:57:24.1926950Z # Subtest: financial threshold boundaries after discount
2026-12-23T05:57:24.1928371Z ok 28 - financial threshold boundaries after discount
2026-12-23T05:57:24.1929747Z   ---
2026-12-23T05:57:24.1930169Z   duration_ms: 0.621829
2026-12-23T05:57:24.1930665Z   type: 'test'
2026-12-23T05:57:24.1931132Z   ...
2026-12-23T05:57:24.1937200Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:57:24.1938196Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:57:24.1938831Z   ---
2026-12-23T05:57:24.1939183Z   duration_ms: 0.330356
2026-12-23T05:57:24.1939598Z   type: 'test'
2026-12-23T05:57:24.1939933Z   ...
2026-12-23T05:57:24.1940541Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T05:57:24.1941106Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T05:57:24.1952872Z   ---
2026-12-23T05:57:24.1953229Z   duration_ms: 0.277678
2026-12-23T05:57:24.1953600Z   type: 'test'
2026-12-23T05:57:24.1953907Z   ...
2026-12-23T05:57:24.1954492Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T05:57:24.1955285Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T05:57:24.1955818Z   ---
2026-12-23T05:57:24.1956130Z   duration_ms: 0.165439
2026-12-23T05:57:24.1956476Z   type: 'test'
2026-12-23T05:57:24.1956778Z   ...
2026-12-23T05:57:24.4242889Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:57:24.4244144Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:57:24.4244863Z   ---
2026-12-23T05:57:24.4245210Z   duration_ms: 236.123544
2026-12-23T05:57:24.4245611Z   type: 'test'
2026-12-23T05:57:24.4245958Z   ...
2026-12-23T05:57:25.7538102Z # Subtest: guarded selector recovery approved
2026-12-23T05:57:25.7540474Z ok 33 - guarded selector recovery approved
2026-12-23T05:57:25.7540987Z   ---
2026-12-23T05:57:25.7541510Z   duration_ms: 1329.560156
2026-12-23T05:57:25.7542172Z   type: 'test'
2026-12-23T05:57:25.7542585Z   ...
2026-12-23T05:57:27.0749960Z # Subtest: guarded selector recovery missing
2026-12-23T05:57:27.0751077Z ok 34 - guarded selector recovery missing
2026-12-23T05:57:27.0751916Z   ---
2026-12-23T05:57:27.0752264Z   duration_ms: 1320.817089
2026-12-23T05:57:27.0752736Z   type: 'test'
2026-12-23T05:57:27.0753178Z   ...
2026-12-23T05:57:28.3949971Z # Subtest: guarded selector recovery wrong-path
2026-12-23T05:57:28.3951119Z ok 35 - guarded selector recovery wrong-path
2026-12-23T05:57:28.3952417Z   ---
2026-12-23T05:57:28.3953174Z   duration_ms: 1319.04569
2026-12-23T05:57:28.3953634Z   type: 'test'
2026-12-23T05:57:28.3953990Z   ...
2026-12-23T05:57:29.7113109Z # Subtest: guarded selector recovery ambiguous
2026-12-23T05:57:29.7114825Z ok 36 - guarded selector recovery ambiguous
2026-12-23T05:57:29.7115458Z   ---
2026-12-23T05:57:29.7115945Z   duration_ms: 1317.406391
2026-12-23T05:57:29.7116499Z   type: 'test'
2026-12-23T05:57:29.7116948Z   ...
2026-12-23T05:57:31.0196420Z # Subtest: guarded selector recovery wrong-target
2026-12-23T05:57:31.0198118Z ok 37 - guarded selector recovery wrong-target
2026-12-23T05:57:31.0198683Z   ---
2026-12-23T05:57:31.0199035Z   duration_ms: 1307.944901
2026-12-23T05:57:31.0199560Z   type: 'test'
2026-12-23T05:57:31.0199986Z   ...
2026-12-23T05:57:32.7722257Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T05:57:32.7724265Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T05:57:32.7724931Z   ---
2026-12-23T05:57:32.7725674Z   duration_ms: 1636.714642
2026-12-23T05:57:32.7726146Z   type: 'test'
2026-12-23T05:57:32.7726548Z   ...
2026-12-23T05:57:33.2945977Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:57:33.2947268Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:57:33.2948019Z   ---
2026-12-23T05:57:33.2948368Z   duration_ms: 641.77101
2026-12-23T05:57:33.2948767Z   type: 'test'
2026-12-23T05:57:33.2949108Z   ...
2026-12-23T05:57:33.3161411Z 1..39
2026-12-23T05:57:33.3161711Z # tests 39
2026-12-23T05:57:33.3162210Z # suites 0
2026-12-23T05:57:33.3162865Z # pass 39
2026-12-23T05:57:33.3163426Z # fail 0
2026-12-23T05:57:33.3164079Z # cancelled 0
2026-12-23T05:57:33.3164644Z # skipped 0
2026-12-23T05:57:33.3165245Z # todo 0
2026-12-23T05:57:33.3165863Z # duration_ms 35101.417473
2026-12-23T05:57:33.3276077Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T05:57:33.3277087Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T05:57:33.3319118Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:33.3319482Z ##[endgroup]
2026-12-23T05:57:33.3792429Z TAP version 13
2026-12-23T05:57:33.8304612Z # (node:7366) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:57:33.8306635Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:57:33.8438344Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T05:57:33.8444382Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T05:57:33.8445459Z   ---
2026-12-23T05:57:33.8449231Z   duration_ms: 11.427961
2026-12-23T05:57:33.8450364Z   type: 'test'
2026-12-23T05:57:33.8451500Z   ...
2026-12-23T05:57:33.8452820Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:57:33.8454182Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:57:33.8455311Z   ---
2026-12-23T05:57:33.8478015Z   duration_ms: 1.253974
2026-12-23T05:57:33.8483597Z   type: 'test'
2026-12-23T05:57:33.8484153Z   ...
2026-12-23T05:57:33.8485127Z # Subtest: timeout before commit permits safe retry
2026-12-23T05:57:33.8486030Z ok 3 - timeout before commit permits safe retry
2026-12-23T05:57:33.8486719Z   ---
2026-12-23T05:57:33.8487392Z   duration_ms: 1.009787
2026-12-23T05:57:33.8488008Z   type: 'test'
2026-12-23T05:57:33.8488577Z   ...
2026-12-23T05:57:33.8489339Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T05:57:33.8490401Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T05:57:33.8490904Z   ---
2026-12-23T05:57:33.8491202Z   duration_ms: 0.196488
2026-12-23T05:57:33.8491635Z   type: 'test'
2026-12-23T05:57:33.8492401Z   ...
2026-12-23T05:57:33.8492969Z # Subtest: decline and cancellation never create orders
2026-12-23T05:57:33.8494024Z ok 5 - decline and cancellation never create orders
2026-12-23T05:57:33.8494673Z   ---
2026-12-23T05:57:33.8495251Z   duration_ms: 0.270175
2026-12-23T05:57:33.8495847Z   type: 'test'
2026-12-23T05:57:33.8496458Z   ...
2026-12-23T05:57:33.8497318Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:57:33.8498612Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:57:33.8499455Z   ---
2026-12-23T05:57:33.8499944Z   duration_ms: 10.655607
2026-12-23T05:57:33.8500619Z   type: 'test'
2026-12-23T05:57:33.8501129Z   ...
2026-12-23T05:57:34.3892597Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:57:34.3894177Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:57:34.3898820Z   ---
2026-12-23T05:57:34.3899703Z   duration_ms: 942.760967
2026-12-23T05:57:34.3900586Z   type: 'test'
2026-12-23T05:57:34.3901612Z   ...
2026-12-23T05:57:34.4109805Z 1..7
2026-12-23T05:57:34.4110283Z # tests 7
2026-12-23T05:57:34.4110835Z # suites 0
2026-12-23T05:57:34.4111424Z # pass 7
2026-12-23T05:57:34.4112567Z # fail 0
2026-12-23T05:57:34.4113127Z # cancelled 0
2026-12-23T05:57:34.4113659Z # skipped 0
2026-12-23T05:57:34.4114075Z # todo 0
2026-12-23T05:57:34.4114519Z # duration_ms 1043.858631
2026-12-23T05:57:34.4223377Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T05:57:34.4224062Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T05:57:34.4278444Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:34.4278908Z ##[endgroup]
2026-12-23T05:57:34.4934846Z (node:7448) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:57:34.4935880Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:57:35.3376098Z 
2026-12-23T05:57:35.3376741Z Running 16 tests using 2 workers
2026-12-23T05:57:35.3377974Z 
2026-12-23T05:57:35.8904386Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (58ms)
2026-12-23T05:57:35.9256888Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (28ms)
2026-12-23T05:57:35.9501300Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (54ms)
2026-12-23T05:57:35.9728589Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (38ms)
2026-12-23T05:57:35.9819624Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (23ms)
2026-12-23T05:57:35.9911429Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (13ms)
2026-12-23T05:57:36.0114188Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (22ms)
2026-12-23T05:57:36.0314098Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (34ms)
2026-12-23T05:57:36.0345658Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (19ms)
2026-12-23T05:57:36.6078755Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (463ms)
2026-12-23T05:57:36.6125946Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (452ms)
2026-12-23T05:57:36.9763770Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (355ms)
2026-12-23T05:57:37.1414442Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (517ms)
2026-12-23T05:57:37.4284396Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (447ms)
2026-12-23T05:57:37.5665054Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (415ms)
2026-12-23T05:57:37.7455323Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (312ms)
2026-12-23T05:57:37.8018119Z 
2026-12-23T05:57:37.8022776Z   16 passed (2.6s)
2026-12-23T05:57:38.3925735Z 
2026-12-23T05:57:38.3926725Z Running 16 tests using 2 workers
2026-12-23T05:57:38.3927416Z 
2026-12-23T05:57:38.9303681Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (46ms)
2026-12-23T05:57:38.9581097Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (22ms)
2026-12-23T05:57:39.0177540Z   ✘   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (90ms)
2026-12-23T05:57:39.0389405Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (41ms)
2026-12-23T05:57:39.6043605Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (57ms)
2026-12-23T05:57:39.6388389Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (77ms)
2026-12-23T05:57:40.1423980Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (50ms)
2026-12-23T05:57:40.2093558Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (38ms)
2026-12-23T05:57:40.2404614Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (69ms)
2026-12-23T05:57:41.3544156Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (532ms)
2026-12-23T05:57:41.3635383Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (580ms)
2026-12-23T05:57:41.7812779Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (413ms)
2026-12-23T05:57:42.0091079Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (563ms)
2026-12-23T05:57:42.2140583Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (425ms)
2026-12-23T05:57:42.6993208Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (376ms)
2026-12-23T05:57:43.1244465Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (457ms)
2026-12-23T05:57:43.1929220Z 
2026-12-23T05:57:43.1935527Z 
2026-12-23T05:57:43.1944222Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T05:57:43.1945031Z 
2026-12-23T05:57:43.1945277Z     Error: API-TYPE price
2026-12-23T05:57:43.1945567Z 
2026-12-23T05:57:43.1945971Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:57:43.1946428Z 
2026-12-23T05:57:43.1946608Z     Expected: "number"
2026-12-23T05:57:43.1947947Z     Received: "string"
2026-12-23T05:57:43.1948206Z 
2026-12-23T05:57:43.1948523Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:57:43.1949276Z       38 |             const value=field(body,check.path);
2026-12-23T05:57:43.1950718Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:57:43.1952631Z          |                                                                                                                                            ^
2026-12-23T05:57:43.1954006Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:57:43.1954994Z       41 |           }
2026-12-23T05:57:43.1955409Z       42 |         }
2026-12-23T05:57:43.1956354Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-JRlijX/tests/api.spec.ts:39:140
2026-12-23T05:57:43.1957136Z 
2026-12-23T05:57:43.1957345Z     Error: API-VALUE price
2026-12-23T05:57:43.1957653Z 
2026-12-23T05:57:43.1958007Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:57:43.1958452Z 
2026-12-23T05:57:43.1958647Z     Expected: 1200
2026-12-23T05:57:43.1959095Z     Received: "1200"
2026-12-23T05:57:43.1959356Z 
2026-12-23T05:57:43.1959686Z       38 |             const value=field(body,check.path);
2026-12-23T05:57:43.1961113Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:57:43.1963086Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:57:43.1964334Z          |                                                                                             ^
2026-12-23T05:57:43.1965019Z       41 |           }
2026-12-23T05:57:43.1965445Z       42 |         }
2026-12-23T05:57:43.1967021Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:57:43.1968948Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-JRlijX/tests/api.spec.ts:40:93
2026-12-23T05:57:43.1969710Z 
2026-12-23T05:57:43.1972912Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T05:57:43.1973663Z 
2026-12-23T05:57:43.1974438Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:57:43.1975598Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:57:43.1976278Z     Usage:
2026-12-23T05:57:43.1976463Z 
2026-12-23T05:57:43.1977522Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:57:43.1978429Z 
2026-12-23T05:57:43.1979061Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:43.1979544Z 
2026-12-23T05:57:43.1980231Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:57:43.1980858Z 
2026-12-23T05:57:43.1981025Z     Error: API-CONTENT-TYPE
2026-12-23T05:57:43.1981296Z 
2026-12-23T05:57:43.1981524Z     expect(received).toMatch(expected)
2026-12-23T05:57:43.1982042Z 
2026-12-23T05:57:43.1982379Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T05:57:43.1983094Z     Received string:  "application/json-seq"
2026-12-23T05:57:43.1983442Z 
2026-12-23T05:57:43.1983711Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:57:43.1984477Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:57:43.1985550Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:57:43.1986442Z          |                                                 ^
2026-12-23T05:57:43.1987271Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:57:43.1988412Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:57:43.1989260Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:57:43.1990236Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-JRlijX/tests/api.spec.ts:34:49
2026-12-23T05:57:43.1990906Z 
2026-12-23T05:57:43.1991694Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:57:43.1992577Z 
2026-12-23T05:57:43.1993258Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:57:43.1994382Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:57:43.1995086Z     Usage:
2026-12-23T05:57:43.1995265Z 
2026-12-23T05:57:43.1996072Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:57:43.1996808Z 
2026-12-23T05:57:43.1997417Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:43.1997898Z 
2026-12-23T05:57:43.1998640Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T05:57:43.1999243Z 
2026-12-23T05:57:43.1999469Z     Error: API-HEADER X-Stock-Version
2026-12-23T05:57:43.1999785Z 
2026-12-23T05:57:43.2000058Z     expect(received).toContain(expected) // indexOf
2026-12-23T05:57:43.2000429Z 
2026-12-23T05:57:43.2000598Z     Expected substring: "v2"
2026-12-23T05:57:43.2001015Z     Received string:    "v1"
2026-12-23T05:57:43.2001263Z 
2026-12-23T05:57:43.2001911Z       27 |         const headers = r.headers();
2026-12-23T05:57:43.2002612Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:57:43.2003554Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T05:57:43.2004385Z          |                                                                    ^
2026-12-23T05:57:43.2004901Z       30 |         }
2026-12-23T05:57:43.2005649Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T05:57:43.2006528Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:57:43.2007549Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-JRlijX/tests/api.spec.ts:29:68
2026-12-23T05:57:43.2008227Z 
2026-12-23T05:57:43.2008956Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T05:57:43.2009723Z 
2026-12-23T05:57:43.2010441Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:57:43.2012008Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:57:43.2012687Z     Usage:
2026-12-23T05:57:43.2012875Z 
2026-12-23T05:57:43.2013622Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:57:43.2014292Z 
2026-12-23T05:57:43.2014877Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:43.2015364Z 
2026-12-23T05:57:43.2016008Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T05:57:43.2016580Z 
2026-12-23T05:57:43.2030074Z     Error: API-STATUS
2026-12-23T05:57:43.2030345Z 
2026-12-23T05:57:43.2030668Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:57:43.2031091Z 
2026-12-23T05:57:43.2031251Z     Expected: 204
2026-12-23T05:57:43.2031651Z     Received: 200
2026-12-23T05:57:43.2032025Z 
2026-12-23T05:57:43.2032394Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:57:43.2032896Z       24 |         }
2026-12-23T05:57:43.2033477Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:57:43.2034160Z          |                                          ^
2026-12-23T05:57:43.2035179Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:57:43.2035988Z       27 |         const headers = r.headers();
2026-12-23T05:57:43.2036629Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:57:43.2037596Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-JRlijX/tests/api.spec.ts:25:42
2026-12-23T05:57:43.2038289Z 
2026-12-23T05:57:43.2039007Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T05:57:43.2039674Z 
2026-12-23T05:57:43.2040390Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:57:43.2041513Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:57:43.2042291Z     Usage:
2026-12-23T05:57:43.2042469Z 
2026-12-23T05:57:43.2043175Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:57:43.2043830Z 
2026-12-23T05:57:43.2044402Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:43.2044871Z 
2026-12-23T05:57:43.2045566Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T05:57:43.2046268Z 
2026-12-23T05:57:43.2046440Z     Error: API-JSON-PARSE
2026-12-23T05:57:43.2046700Z 
2026-12-23T05:57:43.2047148Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:57:43.2048508Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:57:43.2049776Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:57:43.2050551Z          |                                                           ^
2026-12-23T05:57:43.2051389Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:57:43.2052408Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:57:43.2053019Z       38 |             const value=field(body,check.path);
2026-12-23T05:57:43.2054003Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-JRlijX/tests/api.spec.ts:35:59
2026-12-23T05:57:43.2055305Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-JRlijX/tests/api.spec.ts:35:24
2026-12-23T05:57:43.2055987Z 
2026-12-23T05:57:43.2056740Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T05:57:43.2057416Z 
2026-12-23T05:57:43.2058080Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:57:43.2059194Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:57:43.2059837Z     Usage:
2026-12-23T05:57:43.2060013Z 
2026-12-23T05:57:43.2060753Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:57:43.2061424Z 
2026-12-23T05:57:43.2062150Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:43.2062616Z 
2026-12-23T05:57:43.2063270Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T05:57:43.2063870Z 
2026-12-23T05:57:43.2064019Z     Error: API-STATUS
2026-12-23T05:57:43.2064239Z 
2026-12-23T05:57:43.2064534Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:57:43.2064945Z 
2026-12-23T05:57:43.2065083Z     Expected: 404
2026-12-23T05:57:43.2065424Z     Received: 403
2026-12-23T05:57:43.2065644Z 
2026-12-23T05:57:43.2065984Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:57:43.2066471Z       24 |         }
2026-12-23T05:57:43.2067038Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:57:43.2067686Z          |                                          ^
2026-12-23T05:57:43.2068667Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:57:43.2069478Z       27 |         const headers = r.headers();
2026-12-23T05:57:43.2070131Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:57:43.2071128Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-JRlijX/tests/api.spec.ts:25:42
2026-12-23T05:57:43.2071915Z 
2026-12-23T05:57:43.2072880Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T05:57:43.2073586Z 
2026-12-23T05:57:43.2074286Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:57:43.2075435Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:57:43.2076109Z     Usage:
2026-12-23T05:57:43.2076284Z 
2026-12-23T05:57:43.2077139Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:57:43.2077837Z 
2026-12-23T05:57:43.2078464Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:43.2078969Z 
2026-12-23T05:57:43.2079621Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T05:57:43.2080209Z 
2026-12-23T05:57:43.2080406Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T05:57:43.2080691Z 
2026-12-23T05:57:43.2080954Z     expect(received).toHaveLength(expected)
2026-12-23T05:57:43.2081300Z 
2026-12-23T05:57:43.2081450Z     Expected length: 1
2026-12-23T05:57:43.2082201Z     Received length: 2
2026-12-23T05:57:43.2082936Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T05:57:43.2083526Z 
2026-12-23T05:57:43.2083751Z       40 |         const body=await r.json();
2026-12-23T05:57:43.2084447Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T05:57:43.2085317Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T05:57:43.2086042Z          |                                                   ^
2026-12-23T05:57:43.2087178Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T05:57:43.2088140Z       44 |       });
2026-12-23T05:57:43.2088493Z       45 |     }
2026-12-23T05:57:43.2089347Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-JRlijX/tests/sandbox.spec.ts:42:51
2026-12-23T05:57:43.2090072Z 
2026-12-23T05:57:43.2090814Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:57:43.2092492Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T05:57:43.2093738Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:43.2094211Z 
2026-12-23T05:57:43.2094833Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:57:43.2095998Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T05:57:43.2097249Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:43.2097747Z 
2026-12-23T05:57:43.2098777Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T05:57:43.2099552Z 
2026-12-23T05:57:43.2100260Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:57:43.2101440Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:57:43.2102314Z     Usage:
2026-12-23T05:57:43.2102484Z 
2026-12-23T05:57:43.2103317Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:57:43.2104124Z 
2026-12-23T05:57:43.2104738Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:43.2105231Z 
2026-12-23T05:57:43.2105936Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T05:57:43.2106572Z 
2026-12-23T05:57:43.2106779Z     Error: CRM-RECEIPT-MISSING
2026-12-23T05:57:43.2107073Z 
2026-12-23T05:57:43.2107391Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:57:43.2107793Z 
2026-12-23T05:57:43.2107943Z     - Expected  - 6
2026-12-23T05:57:43.2108486Z     + Received  + 1
2026-12-23T05:57:43.2108693Z 
2026-12-23T05:57:43.2108836Z     - Array [
2026-12-23T05:57:43.2109155Z     -   Object {
2026-12-23T05:57:43.2109546Z     -     "email": "qa@example.invalid",
2026-12-23T05:57:43.2110135Z     -     "message": "Synthetic QA fixture message",
2026-12-23T05:57:43.2110628Z     -   },
2026-12-23T05:57:43.2110939Z     - ]
2026-12-23T05:57:43.2111247Z     + Array []
2026-12-23T05:57:43.2111439Z 
2026-12-23T05:57:43.2111916Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T05:57:43.2112560Z       72 |       const body=await r.json();
2026-12-23T05:57:43.2113698Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T05:57:43.2114775Z          |                                                   ^
2026-12-23T05:57:43.2115257Z       74 |     });
2026-12-23T05:57:43.2115588Z       75 |   });
2026-12-23T05:57:43.2115901Z       76 | }
2026-12-23T05:57:43.2116718Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-JRlijX/tests/sandbox.spec.ts:73:51
2026-12-23T05:57:43.2117409Z 
2026-12-23T05:57:43.2118116Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:57:43.2119333Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T05:57:43.2120538Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:43.2121028Z 
2026-12-23T05:57:43.2121663Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:57:43.2122970Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T05:57:43.2124142Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:43.2124613Z 
2026-12-23T05:57:43.2125343Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T05:57:43.2126056Z 
2026-12-23T05:57:43.2126750Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:57:43.2127933Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:57:43.2128657Z     Usage:
2026-12-23T05:57:43.2128843Z 
2026-12-23T05:57:43.2129634Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:57:43.2130324Z 
2026-12-23T05:57:43.2130896Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:43.2131375Z 
2026-12-23T05:57:43.2131502Z   8 failed
2026-12-23T05:57:43.2132530Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T05:57:43.2134007Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:57:43.2135456Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T05:57:43.2136692Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T05:57:43.2137896Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T05:57:43.2139160Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T05:57:43.2140473Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T05:57:43.2141937Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T05:57:43.2142727Z   8 passed (4.8s)
2026-12-23T05:57:43.7931953Z 
2026-12-23T05:57:43.7932872Z Running 16 tests using 2 workers
2026-12-23T05:57:43.7934424Z 
2026-12-23T05:57:44.3923838Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (68ms)
2026-12-23T05:57:44.4442998Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (37ms)
2026-12-23T05:57:44.4509913Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (62ms)
2026-12-23T05:57:44.5142674Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (54ms)
2026-12-23T05:57:44.5474144Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (60ms)
2026-12-23T05:57:44.5574245Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (29ms)
2026-12-23T05:57:44.5796027Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (18ms)
2026-12-23T05:57:44.6017584Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (16ms)
2026-12-23T05:57:45.2748981Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (559ms)
2026-12-23T05:57:45.3183634Z   ✓  10 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (60ms)
2026-12-23T05:57:45.7534422Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (465ms)
2026-12-23T05:57:46.0653880Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (606ms)
2026-12-23T05:57:46.2694536Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (506ms)
2026-12-23T05:57:46.5269345Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (458ms)
2026-12-23T05:57:46.7232226Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (446ms)
2026-12-23T05:57:46.8298354Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (297ms)
2026-12-23T05:57:46.9002212Z 
2026-12-23T05:57:46.9006409Z 
2026-12-23T05:57:46.9014282Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:57:46.9015305Z 
2026-12-23T05:57:46.9015473Z     Error: API-VALUE items
2026-12-23T05:57:46.9015678Z 
2026-12-23T05:57:46.9015902Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:57:46.9016330Z 
2026-12-23T05:57:46.9016457Z     - Expected  - 1
2026-12-23T05:57:46.9016726Z     + Received  + 1
2026-12-23T05:57:46.9016885Z 
2026-12-23T05:57:46.9016989Z       Array [
2026-12-23T05:57:46.9017226Z         Object {
2026-12-23T05:57:46.9017478Z           "page": 2,
2026-12-23T05:57:46.9017738Z     -     "sku": "T44",
2026-12-23T05:57:46.9018009Z     +     "sku": "T43",
2026-12-23T05:57:46.9018263Z         },
2026-12-23T05:57:46.9018486Z       ]
2026-12-23T05:57:46.9018710Z 
2026-12-23T05:57:46.9018944Z       38 |             const value=field(body,check.path);
2026-12-23T05:57:46.9019915Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:57:46.9021091Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:57:46.9022221Z          |                                                                                             ^
2026-12-23T05:57:46.9022637Z       41 |           }
2026-12-23T05:57:46.9022877Z       42 |         }
2026-12-23T05:57:46.9023847Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:57:46.9025322Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-JRlijX/tests/api.spec.ts:40:93
2026-12-23T05:57:46.9026081Z 
2026-12-23T05:57:46.9027101Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:57:46.9028051Z 
2026-12-23T05:57:46.9028597Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:57:46.9029555Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:57:46.9030047Z     Usage:
2026-12-23T05:57:46.9030167Z 
2026-12-23T05:57:46.9030703Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:57:46.9031201Z 
2026-12-23T05:57:46.9031600Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:46.9032139Z 
2026-12-23T05:57:46.9032238Z   1 failed
2026-12-23T05:57:46.9032766Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:57:46.9033227Z   15 passed (3.2s)
2026-12-23T05:57:46.9156153Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T05:57:46.9307368Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T05:57:46.9307929Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T05:57:46.9344671Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:46.9344930Z ##[endgroup]
2026-12-23T05:57:46.9792940Z TAP version 13
2026-12-23T05:57:47.0237078Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T05:57:47.0244413Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T05:57:47.0245148Z   ---
2026-12-23T05:57:47.0246415Z   duration_ms: 1.129831
2026-12-23T05:57:47.0246855Z   type: 'test'
2026-12-23T05:57:47.0247195Z   ...
2026-12-23T05:57:47.0263245Z # Subtest: API-VALUE price
2026-12-23T05:57:47.0264006Z ok 2 - API-VALUE price
2026-12-23T05:57:47.0264603Z   ---
2026-12-23T05:57:47.0265141Z   duration_ms: 0.379749
2026-12-23T05:57:47.0265741Z   type: 'test'
2026-12-23T05:57:47.0266270Z   ...
2026-12-23T05:57:47.0266821Z # Subtest: ECONNREFUSED
2026-12-23T05:57:47.0267381Z ok 3 - ECONNREFUSED
2026-12-23T05:57:47.0267816Z   ---
2026-12-23T05:57:47.0268230Z   duration_ms: 0.116908
2026-12-23T05:57:47.0269271Z   type: 'test'
2026-12-23T05:57:47.0269641Z   ...
2026-12-23T05:57:47.0270064Z # Subtest: strict mode violation
2026-12-23T05:57:47.0270500Z ok 4 - strict mode violation
2026-12-23T05:57:47.0270884Z   ---
2026-12-23T05:57:47.0271217Z   duration_ms: 0.891225
2026-12-23T05:57:47.0271581Z   type: 'test'
2026-12-23T05:57:47.0272175Z   ...
2026-12-23T05:57:47.0272559Z # Subtest: arbitrary failure
2026-12-23T05:57:47.0273382Z ok 5 - arbitrary failure
2026-12-23T05:57:47.0282711Z   ---
2026-12-23T05:57:47.0294370Z   duration_ms: 0.289451
2026-12-23T05:57:47.0302543Z   type: 'test'
2026-12-23T05:57:47.0303081Z   ...
2026-12-23T05:57:47.0303777Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T05:57:47.0304702Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T05:57:47.0305398Z   ---
2026-12-23T05:57:47.0305773Z   duration_ms: 0.184284
2026-12-23T05:57:47.0306267Z   type: 'test'
2026-12-23T05:57:47.0306889Z   ...
2026-12-23T05:57:47.0308028Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:57:47.0309471Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:57:47.0310485Z   ---
2026-12-23T05:57:47.0311048Z   duration_ms: 1.168453
2026-12-23T05:57:47.0311695Z   type: 'test'
2026-12-23T05:57:47.0312486Z   ...
2026-12-23T05:57:47.0384670Z 1..7
2026-12-23T05:57:47.0385026Z # tests 7
2026-12-23T05:57:47.0385456Z # suites 0
2026-12-23T05:57:47.0386222Z # pass 7
2026-12-23T05:57:47.0386762Z # fail 0
2026-12-23T05:57:47.0387313Z # cancelled 0
2026-12-23T05:57:47.0387830Z # skipped 0
2026-12-23T05:57:47.0388336Z # todo 0
2026-12-23T05:57:47.0388896Z # duration_ms 71.206232
2026-12-23T05:57:47.0470557Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T05:57:47.0471106Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T05:57:47.0508307Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:47.0508575Z ##[endgroup]
2026-12-23T05:57:47.0972876Z TAP version 13
2026-12-23T05:57:47.6961269Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T05:57:47.6969039Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T05:57:47.6970379Z   ---
2026-12-23T05:57:47.6971438Z   duration_ms: 181.851382
2026-12-23T05:57:47.6975224Z   type: 'test'
2026-12-23T05:57:47.6975879Z   ...
2026-12-23T05:57:47.8383756Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T05:57:47.8385803Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T05:57:47.8386737Z   ---
2026-12-23T05:57:47.8387101Z   duration_ms: 143.307404
2026-12-23T05:57:47.8387519Z   type: 'test'
2026-12-23T05:57:47.9951594Z   ...
2026-12-23T05:57:47.9954265Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:57:47.9957203Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:57:47.9958966Z   ---
2026-12-23T05:57:47.9963602Z   duration_ms: 156.653749
2026-12-23T05:57:47.9964460Z   type: 'test'
2026-12-23T05:57:47.9965323Z   ...
2026-12-23T05:57:48.1360742Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:57:48.1361531Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:57:48.1362334Z   ---
2026-12-23T05:57:48.1362584Z   duration_ms: 141.01913
2026-12-23T05:57:48.1362833Z   type: 'test'
2026-12-23T05:57:48.1363038Z   ...
2026-12-23T05:57:48.2780990Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T05:57:48.2782972Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T05:57:48.2783614Z   ---
2026-12-23T05:57:48.2784058Z   duration_ms: 142.495535
2026-12-23T05:57:48.2784528Z   type: 'test'
2026-12-23T05:57:48.2784907Z   ...
2026-12-23T05:57:48.2992772Z 1..5
2026-12-23T05:57:48.2993082Z # tests 5
2026-12-23T05:57:48.2993538Z # suites 0
2026-12-23T05:57:48.2994269Z # pass 5
2026-12-23T05:57:48.2994693Z # fail 0
2026-12-23T05:57:48.2995270Z # cancelled 0
2026-12-23T05:57:48.2995983Z # skipped 0
2026-12-23T05:57:48.2996322Z # todo 0
2026-12-23T05:57:48.2996977Z # duration_ms 1214.103985
2026-12-23T05:57:48.3081710Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T05:57:48.3082816Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T05:57:48.3119408Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:48.3119669Z ##[endgroup]
2026-12-23T05:57:48.3580292Z TAP version 13
2026-12-23T05:57:48.7900347Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T05:57:48.7911050Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T05:57:48.7911710Z   ---
2026-12-23T05:57:48.7912321Z   duration_ms: 1.688575
2026-12-23T05:57:48.7912747Z   type: 'test'
2026-12-23T05:57:48.7913103Z   ...
2026-12-23T05:57:48.7915869Z # Subtest: rejects foreign run and site
2026-12-23T05:57:48.7918538Z ok 2 - rejects foreign run and site
2026-12-23T05:57:48.7919374Z   ---
2026-12-23T05:57:48.7919726Z   duration_ms: 0.345696
2026-12-23T05:57:48.7920174Z   type: 'test'
2026-12-23T05:57:48.7942455Z   ...
2026-12-23T05:57:48.7943195Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T05:57:48.7944507Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T05:57:48.7945222Z   ---
2026-12-23T05:57:48.7945568Z   duration_ms: 0.26757
2026-12-23T05:57:48.7945955Z   type: 'test'
2026-12-23T05:57:48.7946301Z   ...
2026-12-23T05:57:49.0853441Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T05:57:49.0854870Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T05:57:49.0855471Z   ---
2026-12-23T05:57:49.0855921Z   duration_ms: 304.583995
2026-12-23T05:57:49.0856373Z   type: 'test'
2026-12-23T05:57:49.0856859Z   ...
2026-12-23T05:57:49.1055233Z 1..4
2026-12-23T05:57:49.1055528Z # tests 4
2026-12-23T05:57:49.1056088Z # suites 0
2026-12-23T05:57:49.1056655Z # pass 4
2026-12-23T05:57:49.1057426Z # fail 0
2026-12-23T05:57:49.1057850Z # cancelled 0
2026-12-23T05:57:49.1058491Z # skipped 0
2026-12-23T05:57:49.1059044Z # todo 0
2026-12-23T05:57:49.1059813Z # duration_ms 759.34082
2026-12-23T05:57:49.1149511Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T05:57:49.1150078Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T05:57:49.1186526Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:49.1186783Z ##[endgroup]
2026-12-23T05:57:49.1657690Z TAP version 13
2026-12-23T05:57:50.2209283Z # Subtest: Chromium axe and keyboard clean
2026-12-23T05:57:50.2218983Z ok 1 - Chromium axe and keyboard clean
2026-12-23T05:57:50.2220243Z   ---
2026-12-23T05:57:50.2220573Z   duration_ms: 542.222484
2026-12-23T05:57:50.2220966Z   type: 'test'
2026-12-23T05:57:50.2221306Z   ...
2026-12-23T05:57:50.6899280Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T05:57:50.6900928Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T05:57:50.6901632Z   ---
2026-12-23T05:57:50.6902274Z   duration_ms: 469.191058
2026-12-23T05:57:50.6902798Z   type: 'test'
2026-12-23T05:57:50.6903211Z   ...
2026-12-23T05:57:50.7143677Z 1..2
2026-12-23T05:57:50.7144254Z # tests 2
2026-12-23T05:57:50.7145594Z # suites 0
2026-12-23T05:57:50.7146413Z # pass 2
2026-12-23T05:57:50.7147193Z # fail 0
2026-12-23T05:57:50.7147969Z # cancelled 0
2026-12-23T05:57:50.7149519Z # skipped 0
2026-12-23T05:57:50.7149875Z # todo 0
2026-12-23T05:57:50.7151225Z # duration_ms 1560.377115
2026-12-23T05:57:50.7235617Z ##[group]Run node --test scripts/check-competitive-performance.test.mjs
2026-12-23T05:57:50.7236195Z [36;1mnode --test scripts/check-competitive-performance.test.mjs[0m
2026-12-23T05:57:50.7273244Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:50.7273509Z ##[endgroup]
2026-12-23T05:57:50.7755995Z TAP version 13
2026-12-23T05:57:51.2173353Z # Subtest: lab median rejects invalid samples and detects regression
2026-12-23T05:57:51.2175114Z ok 1 - lab median rejects invalid samples and detects regression
2026-12-23T05:57:51.2175709Z   ---
2026-12-23T05:57:51.2209531Z   duration_ms: 1.671532
2026-12-23T05:57:51.2240269Z   type: 'test'
2026-12-23T05:57:51.2252811Z   ...
2026-12-23T05:57:52.4028189Z # Subtest: Chromium controlled latency on loopback fixture
2026-12-23T05:57:52.4032246Z ok 2 - Chromium controlled latency on loopback fixture
2026-12-23T05:57:52.4032803Z   ---
2026-12-23T05:57:52.4033109Z   duration_ms: 1202.655961
2026-12-23T05:57:52.4033354Z   type: 'test'
2026-12-23T05:57:52.4033827Z   ...
2026-12-23T05:57:52.4268022Z 1..2
2026-12-23T05:57:52.4268764Z # tests 2
2026-12-23T05:57:52.4269685Z # suites 0
2026-12-23T05:57:52.4270446Z # pass 2
2026-12-23T05:57:52.4271025Z # fail 0
2026-12-23T05:57:52.4274052Z # cancelled 0
2026-12-23T05:57:52.4274553Z # skipped 0
2026-12-23T05:57:52.4274817Z # todo 0
2026-12-23T05:57:52.4275091Z # duration_ms 1663.153978
2026-12-23T05:57:52.4410690Z Post job cleanup.
2026-12-23T05:57:52.5680287Z (node:9213) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:57:52.5681379Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:57:52.5889719Z Post job cleanup.
2026-12-23T05:57:52.6845787Z [command]/usr/bin/git version
2026-12-23T05:57:52.6892944Z git version 2.56.1
2026-12-23T05:57:52.6933707Z Temporarily overriding HOME='/home/runner/work/_temp/64ce28da-8c81-49ee-b5d3-09323fd2a19c' before making global git config changes
2026-12-23T05:57:52.6935276Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:57:52.6943028Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:57:52.6984223Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:57:52.7026587Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:57:52.7356510Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:57:52.7414651Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:57:52.7827938Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:57:52.7893510Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:57:52.8364726Z Cleaning up orphan processes
2026-12-23T05:57:52.8764569Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
