2026-12-23T05:53:34.0311184Z Current runner version: '2.338.2'
2026-12-23T05:53:34.0331282Z ##[group]Runner Image Provisioner
2026-12-23T05:53:34.0331920Z Hosted Compute Agent
2026-12-23T05:53:34.0332336Z Version: 20261207.648
2026-12-23T05:53:34.0332743Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T05:53:34.0333188Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T05:53:34.0333680Z Worker ID: {9edb09eb-3227-432f-af0d-5b20876a9fff}
2026-12-23T05:53:34.0334281Z Region: westus3
2026-12-23T05:53:34.0334658Z Cloud: Azure
2026-12-23T05:53:34.0335009Z ##[endgroup]
2026-12-23T05:53:34.0335857Z ##[group]Operating System
2026-12-23T05:53:34.0336280Z Ubuntu
2026-12-23T05:53:34.0336643Z 26.04.1
2026-12-23T05:53:34.0336957Z LTS
2026-12-23T05:53:34.0337330Z ##[endgroup]
2026-12-23T05:53:34.0337676Z ##[group]Runner Image
2026-12-23T05:53:34.0338430Z Image: ubuntu-26.04
2026-12-23T05:53:34.0338817Z Version: 20261214.36.1
2026-12-23T05:53:34.0339646Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T05:53:34.0340529Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T05:53:34.0341147Z ##[endgroup]
2026-12-23T05:53:34.0341861Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T05:53:34.0343345Z Contents: read
2026-12-23T05:53:34.0343715Z Metadata: read
2026-12-23T05:53:34.0344184Z ##[endgroup]
2026-12-23T05:53:34.0345740Z Secret source: Actions
2026-12-23T05:53:34.0346307Z Cache mode: write
2026-12-23T05:53:34.0346838Z Prepare workflow directory
2026-12-23T05:53:34.0568772Z Prepare all required actions
2026-12-23T05:53:34.0617063Z Getting action download info
2026-12-23T05:53:34.4780574Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T05:53:34.5760680Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T05:53:34.6619574Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T05:53:34.8465012Z Complete job name: dashboard
2026-12-23T05:53:34.9110090Z ##[group]Run actions/checkout@v4
2026-12-23T05:53:34.9110589Z with:
2026-12-23T05:53:34.9110868Z   persist-credentials: false
2026-12-23T05:53:34.9111208Z   repository: babis96/QA-Workstation-
2026-12-23T05:53:34.9113487Z   token: ***
2026-12-23T05:53:34.9113761Z   ssh-strict: true
2026-12-23T05:53:34.9114161Z   ssh-user: git
2026-12-23T05:53:34.9114423Z   clean: true
2026-12-23T05:53:34.9114709Z   sparse-checkout-cone-mode: true
2026-12-23T05:53:34.9115026Z   fetch-depth: 1
2026-12-23T05:53:34.9115305Z   fetch-tags: false
2026-12-23T05:53:34.9115596Z   show-progress: true
2026-12-23T05:53:34.9115875Z   lfs: false
2026-12-23T05:53:34.9116129Z   submodules: false
2026-12-23T05:53:34.9116405Z   set-safe-directory: true
2026-12-23T05:53:34.9116719Z   allow-unsafe-pr-checkout: false
2026-12-23T05:53:34.9117126Z ##[endgroup]
2026-12-23T05:53:34.9861803Z Syncing repository: babis96/QA-Workstation-
2026-12-23T05:53:34.9863753Z ##[group]Getting Git version info
2026-12-23T05:53:34.9864741Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:53:34.9865792Z [command]/usr/bin/git version
2026-12-23T05:53:34.9890146Z git version 2.56.1
2026-12-23T05:53:34.9905642Z ##[endgroup]
2026-12-23T05:53:34.9917677Z Temporarily overriding HOME='/home/runner/work/_temp/57f4ce36-5b97-41c1-a40d-ac980b2891ca' before making global git config changes
2026-12-23T05:53:34.9919265Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:53:34.9922591Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:53:34.9985580Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:53:34.9988842Z ##[group]Initializing the repository
2026-12-23T05:53:34.9997415Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:53:35.0112363Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T05:53:35.0114164Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T05:53:35.0115206Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T05:53:35.0116236Z hint: call:
2026-12-23T05:53:35.0116709Z hint:
2026-12-23T05:53:35.0117341Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T05:53:35.0118080Z hint:
2026-12-23T05:53:35.0118740Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T05:53:35.0119805Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T05:53:35.0121073Z hint:
2026-12-23T05:53:35.0121602Z hint: 	git branch -m <name>
2026-12-23T05:53:35.0122196Z hint:
2026-12-23T05:53:35.0122903Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T05:53:35.0124384Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T05:53:35.0155479Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T05:53:35.0228910Z ##[endgroup]
2026-12-23T05:53:35.0229745Z ##[group]Disabling automatic garbage collection
2026-12-23T05:53:35.0232516Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T05:53:35.0285920Z ##[endgroup]
2026-12-23T05:53:35.0286475Z ##[group]Setting up auth
2026-12-23T05:53:35.0286959Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:53:35.0315354Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:53:35.0707432Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:53:35.0740861Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:53:35.0998397Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:53:35.1035080Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:53:35.1290052Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T05:53:35.1331025Z ##[endgroup]
2026-12-23T05:53:35.1331671Z ##[group]Fetching the repository
2026-12-23T05:53:35.1339038Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +ad7e0c5f7ac8f8a66b40a795cf6bb970a5efdcf2:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:53:36.0401802Z From https://github.com/babis96/QA-Workstation-
2026-12-23T05:53:36.0403776Z  * [new ref]         ad7e0c5f7ac8f8a66b40a795cf6bb970a5efdcf2 -> origin/design/qa-competitive-advantage
2026-12-23T05:53:36.0407399Z ##[endgroup]
2026-12-23T05:53:36.0408461Z ##[group]Determining the checkout info
2026-12-23T05:53:36.0409623Z ##[endgroup]
2026-12-23T05:53:36.0410898Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T05:53:36.0455819Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T05:53:36.0483645Z ##[group]Checking out the ref
2026-12-23T05:53:36.0486676Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:53:36.0793040Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T05:53:36.0795190Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T05:53:36.0802598Z ##[endgroup]
2026-12-23T05:53:36.0952356Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T05:53:36.0978740Z ad7e0c5f7ac8f8a66b40a795cf6bb970a5efdcf2
2026-12-23T05:53:36.0988527Z ##[group]Removing auth
2026-12-23T05:53:36.0991592Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:53:36.1021884Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:53:36.1258947Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:53:36.1281455Z http.https://github.com/.extraheader
2026-12-23T05:53:36.1289509Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T05:53:36.1394614Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:53:36.1566681Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:53:36.1597087Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:53:36.1825949Z ##[endgroup]
2026-12-23T05:53:36.2091654Z ##[group]Run actions/setup-node@v4
2026-12-23T05:53:36.2092374Z with:
2026-12-23T05:53:36.2092904Z   node-version: 22
2026-12-23T05:53:36.2093490Z   always-auth: false
2026-12-23T05:53:36.2094255Z   check-latest: false
2026-12-23T05:53:36.2099898Z   token: ***
2026-12-23T05:53:36.2100450Z ##[endgroup]
2026-12-23T05:53:36.3182035Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T05:53:36.3184969Z (node:2189) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:53:36.3187006Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:53:36.3188480Z ##[group]Environment details
2026-12-23T05:53:36.6125999Z node: v22.24.0
2026-12-23T05:53:36.6126713Z npm: 10.9.9
2026-12-23T05:53:36.6127306Z yarn: 1.22.22
2026-12-23T05:53:36.6128537Z ##[endgroup]
2026-12-23T05:53:36.6274842Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T05:53:36.6276129Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T05:53:36.6319863Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:36.6320516Z ##[endgroup]
2026-12-23T05:53:36.6724910Z TAP version 13
2026-12-23T05:53:36.8593118Z # Subtest: missing approval never reports coverage
2026-12-23T05:53:36.8596279Z ok 1 - missing approval never reports coverage
2026-12-23T05:53:36.8597499Z   ---
2026-12-23T05:53:36.8598358Z   duration_ms: 32.146161
2026-12-23T05:53:36.8599301Z   type: 'test'
2026-12-23T05:53:36.8600107Z   ...
2026-12-23T05:53:36.8601246Z # Subtest: approved scope retains missing requirements
2026-12-23T05:53:36.8602785Z ok 2 - approved scope retains missing requirements
2026-12-23T05:53:36.8605606Z   ---
2026-12-23T05:53:36.8606430Z   duration_ms: 36.632594
2026-12-23T05:53:36.8607360Z   type: 'test'
2026-12-23T05:53:36.8608205Z   ...
2026-12-23T05:53:36.8609135Z # Subtest: wrong run fails closed
2026-12-23T05:53:36.8610217Z ok 3 - wrong run fails closed
2026-12-23T05:53:36.8611174Z   ---
2026-12-23T05:53:36.8611953Z   duration_ms: 28.536022
2026-12-23T05:53:36.8612837Z   type: 'test'
2026-12-23T05:53:36.8613622Z   ...
2026-12-23T05:53:36.8614931Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T05:53:36.8616364Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T05:53:36.8617483Z   ---
2026-12-23T05:53:36.8618207Z   duration_ms: 30.860919
2026-12-23T05:53:36.8619157Z   type: 'test'
2026-12-23T05:53:36.8619949Z   ...
2026-12-23T05:53:36.8620884Z # Subtest: out of scope fails closed
2026-12-23T05:53:36.8622119Z ok 5 - out of scope fails closed
2026-12-23T05:53:36.8623126Z   ---
2026-12-23T05:53:36.8623911Z   duration_ms: 28.118574
2026-12-23T05:53:36.8625207Z   type: 'test'
2026-12-23T05:53:36.8626021Z   ...
2026-12-23T05:53:36.8675106Z 1..5
2026-12-23T05:53:36.8675883Z # tests 5
2026-12-23T05:53:36.8677034Z # suites 0
2026-12-23T05:53:36.8677561Z # pass 5
2026-12-23T05:53:36.8678074Z # fail 0
2026-12-23T05:53:36.8678576Z # cancelled 0
2026-12-23T05:53:36.8679099Z # skipped 0
2026-12-23T05:53:36.8679616Z # todo 0
2026-12-23T05:53:36.8680148Z # duration_ms 204.185993
2026-12-23T05:53:36.8782833Z ##[group]Run npm ci --ignore-scripts
2026-12-23T05:53:36.8783614Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T05:53:36.8819101Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:36.8819732Z ##[endgroup]
2026-12-23T05:53:37.5970949Z 
2026-12-23T05:53:37.5971906Z added 5 packages, and audited 6 packages in 670ms
2026-12-23T05:53:37.5975868Z 
2026-12-23T05:53:37.5976365Z found 0 vulnerabilities
2026-12-23T05:53:37.6420249Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T05:53:37.6420605Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T05:53:37.6454647Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:37.6454825Z ##[endgroup]
2026-12-23T05:53:38.1492533Z Installing dependencies...
2026-12-23T05:53:38.1573183Z Switching to root user to install dependencies...
2026-12-23T05:53:38.2695823Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:53:38.3169660Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T05:53:38.3199694Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T05:53:38.3215971Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T05:53:38.3234169Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T05:53:38.3306064Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T05:53:38.3451751Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T05:53:38.3617823Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T05:53:38.3657423Z Get:16 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T05:53:38.3775962Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T05:53:38.3839254Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T05:53:38.4019898Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T05:53:38.4335308Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T05:53:38.4425967Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T05:53:38.4549294Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T05:53:38.4829043Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T05:53:38.5090089Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T05:53:38.5187166Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T05:53:38.5648021Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T05:53:38.5718356Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T05:53:38.5819241Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T05:53:38.5912001Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T05:53:38.6082077Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T05:53:41.1986799Z Fetched 6229 kB in 0s (14.3 MB/s)
2026-12-23T05:53:41.7650666Z Reading package lists...
2026-12-23T05:53:41.7899948Z Reading package lists...
2026-12-23T05:53:41.9742491Z Building dependency tree...
2026-12-23T05:53:41.9748104Z Reading state information...
2026-12-23T05:53:42.0095417Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T05:53:42.0095872Z libasound2t64 set to manually installed.
2026-12-23T05:53:42.0096280Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:53:42.0096686Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T05:53:42.0097085Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:53:42.0097444Z libatk1.0-0t64 set to manually installed.
2026-12-23T05:53:42.0097833Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:53:42.0098866Z libatspi2.0-0t64 set to manually installed.
2026-12-23T05:53:42.0099201Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T05:53:42.0099525Z libcairo2 set to manually installed.
2026-12-23T05:53:42.0099885Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T05:53:42.0100248Z libcups2t64 set to manually installed.
2026-12-23T05:53:42.0100601Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T05:53:42.0100947Z libdbus-1-3 set to manually installed.
2026-12-23T05:53:42.0101309Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T05:53:42.0101662Z libdrm2 set to manually installed.
2026-12-23T05:53:42.0102013Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T05:53:42.0102357Z libgbm1 set to manually installed.
2026-12-23T05:53:42.0102711Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T05:53:42.0103070Z libglib2.0-0t64 set to manually installed.
2026-12-23T05:53:42.0103441Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T05:53:42.0103778Z libnspr4 set to manually installed.
2026-12-23T05:53:42.0104247Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T05:53:42.0104574Z libnss3 set to manually installed.
2026-12-23T05:53:42.0104920Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T05:53:42.0105247Z libx11-6 set to manually installed.
2026-12-23T05:53:42.0105571Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T05:53:42.0106054Z libxcb1 set to manually installed.
2026-12-23T05:53:42.0106408Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T05:53:42.0106764Z libxcomposite1 set to manually installed.
2026-12-23T05:53:42.0107107Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T05:53:42.0107429Z libxdamage1 set to manually installed.
2026-12-23T05:53:42.0107770Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T05:53:42.0108118Z libxext6 set to manually installed.
2026-12-23T05:53:42.0108479Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T05:53:42.0108818Z libxfixes3 set to manually installed.
2026-12-23T05:53:42.0109151Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T05:53:42.0109484Z libxkbcommon0 set to manually installed.
2026-12-23T05:53:42.0109842Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T05:53:42.0110174Z libxrandr2 set to manually installed.
2026-12-23T05:53:42.0110518Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T05:53:42.0110946Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T05:53:42.0111405Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T05:53:42.0111779Z libfontconfig1 set to manually installed.
2026-12-23T05:53:42.0112174Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T05:53:42.0112551Z libfreetype6 set to manually installed.
2026-12-23T05:53:42.0112931Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T05:53:42.0113357Z fonts-liberation set to manually installed.
2026-12-23T05:53:42.0675069Z Solving dependencies...
2026-12-23T05:53:42.1560411Z The following additional packages will be installed:
2026-12-23T05:53:42.1567724Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T05:53:42.1577665Z Recommended packages:
2026-12-23T05:53:42.1578003Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T05:53:42.1801280Z The following NEW packages will be installed:
2026-12-23T05:53:42.1801981Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T05:53:42.1810460Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T05:53:42.1810874Z   xfonts-utils
2026-12-23T05:53:42.1817038Z The following packages will be upgraded:
2026-12-23T05:53:42.1822836Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T05:53:42.2021050Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T05:53:42.2021424Z Need to get 22.2 MB of archives.
2026-12-23T05:53:42.2021679Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T05:53:42.2021967Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:53:42.2505925Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T05:53:42.3180497Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T05:53:42.3896848Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T05:53:42.3926112Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T05:53:42.4347861Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T05:53:42.5326386Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T05:53:42.5340029Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T05:53:42.5358495Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T05:53:42.5383217Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T05:53:42.5423000Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T05:53:42.5446164Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T05:53:42.5516402Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T05:53:42.8138005Z Fetched 22.2 MB in 0s (60.6 MB/s)
2026-12-23T05:53:42.8507717Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T05:53:42.8710046Z (Reading database ... 
2026-12-23T05:53:42.8710321Z (Reading database ... 5%
2026-12-23T05:53:42.8710619Z (Reading database ... 10%
2026-12-23T05:53:42.8710838Z (Reading database ... 15%
2026-12-23T05:53:42.8711055Z (Reading database ... 20%
2026-12-23T05:53:42.8711271Z (Reading database ... 25%
2026-12-23T05:53:42.8711498Z (Reading database ... 30%
2026-12-23T05:53:42.8711693Z (Reading database ... 35%
2026-12-23T05:53:42.8711908Z (Reading database ... 40%
2026-12-23T05:53:42.8712123Z (Reading database ... 45%
2026-12-23T05:53:42.8712348Z (Reading database ... 50%
2026-12-23T05:53:42.9288722Z (Reading database ... 55%
2026-12-23T05:53:43.0464740Z (Reading database ... 60%
2026-12-23T05:53:43.0717680Z (Reading database ... 65%
2026-12-23T05:53:43.0924920Z (Reading database ... 70%
2026-12-23T05:53:43.1158454Z (Reading database ... 75%
2026-12-23T05:53:43.2249263Z (Reading database ... 80%
2026-12-23T05:53:43.3878561Z (Reading database ... 85%
2026-12-23T05:53:43.5722062Z (Reading database ... 90%
2026-12-23T05:53:43.7428785Z (Reading database ... 95%
2026-12-23T05:53:43.7429463Z (Reading database ... 100%
2026-12-23T05:53:43.7429851Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T05:53:43.7469078Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T05:53:43.7560194Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:53:43.8585267Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T05:53:43.8697661Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T05:53:43.8706209Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:53:43.9806655Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T05:53:43.9923112Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T05:53:43.9929670Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:53:44.0157796Z Selecting previously unselected package fonts-unifont.
2026-12-23T05:53:44.0272375Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T05:53:44.0281074Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:53:44.2406357Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T05:53:44.2522651Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T05:53:44.2655938Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:53:44.4453577Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:53:44.4482508Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:53:44.4866663Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:53:44.4891461Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:53:44.5269121Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:53:44.5292274Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:53:44.5556269Z Selecting previously unselected package xfonts-encodings.
2026-12-23T05:53:44.5675049Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T05:53:44.5682956Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:53:44.6086175Z Selecting previously unselected package xfonts-utils.
2026-12-23T05:53:44.6200892Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T05:53:44.6210347Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:53:44.6534319Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T05:53:44.6650425Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T05:53:44.6657819Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:53:44.6962535Z Selecting previously unselected package xfonts-scalable.
2026-12-23T05:53:44.7077063Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T05:53:44.7085057Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:53:44.7526787Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:53:44.7548029Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:53:44.7686932Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:53:44.7706996Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:53:44.7917431Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:53:44.7934417Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:53:44.7991756Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T05:53:44.8010580Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:53:44.8029872Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:53:44.8048261Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:53:44.8067087Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:53:44.8123425Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:53:44.8523042Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:53:44.8897129Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:53:45.0442334Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:53:45.0465797Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:53:45.0479112Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:53:45.5776432Z 
2026-12-23T05:53:45.5777043Z Running kernel seems to be up-to-date.
2026-12-23T05:53:45.5777316Z 
2026-12-23T05:53:45.5861384Z Restarting services...
2026-12-23T05:53:45.5861584Z 
2026-12-23T05:53:45.5861713Z Service restarts being deferred:
2026-12-23T05:53:45.5863009Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:53:45.5863231Z 
2026-12-23T05:53:45.5863870Z No containers need to be restarted.
2026-12-23T05:53:45.5864166Z 
2026-12-23T05:53:45.5864352Z No user sessions are running outdated binaries.
2026-12-23T05:53:45.5864550Z 
2026-12-23T05:53:45.5864803Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:53:46.5741844Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T05:53:46.9241250Z |                                                                                |   0% of 207.9 MiB
2026-12-23T05:53:47.0529530Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T05:53:47.1112102Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T05:53:47.1714389Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T05:53:47.2219668Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T05:53:47.2614643Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T05:53:47.3053942Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T05:53:47.3525077Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T05:53:47.3912757Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T05:53:47.4362369Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T05:53:47.4766519Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T05:53:49.2551308Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T05:53:49.2554910Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T05:53:49.6662030Z |                                                                                |   0% of 2.2 MiB
2026-12-23T05:53:49.6694180Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T05:53:49.6702310Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T05:53:49.6716628Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T05:53:49.6723639Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T05:53:49.6733377Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T05:53:49.6740141Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T05:53:49.6752913Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T05:53:49.6753714Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T05:53:49.6760935Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T05:53:49.6770637Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T05:53:49.7175402Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T05:53:49.7177698Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T05:53:50.0181863Z |                                                                                |   0% of 131.6 MiB
2026-12-23T05:53:50.0976475Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T05:53:50.1281523Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T05:53:50.1590102Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T05:53:50.1807278Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T05:53:50.2057575Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T05:53:50.2300698Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T05:53:50.2522792Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T05:53:50.2783585Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T05:53:50.3015022Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T05:53:50.3247706Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T05:53:51.6393368Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T05:53:51.6697426Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T05:53:51.6697700Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T05:53:51.6730348Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:51.6730515Z ##[endgroup]
2026-12-23T05:53:51.7086357Z Reading package lists...
2026-12-23T05:53:51.8956044Z Building dependency tree...
2026-12-23T05:53:51.8961835Z Reading state information...
2026-12-23T05:53:51.9894877Z Solving dependencies...
2026-12-23T05:53:52.0770556Z The following additional packages will be installed:
2026-12-23T05:53:52.0776485Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T05:53:52.0784453Z Suggested packages:
2026-12-23T05:53:52.0785023Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T05:53:52.0785719Z   fonts-arphic-uming fonts-nanum
2026-12-23T05:53:52.0971533Z The following NEW packages will be installed:
2026-12-23T05:53:52.0977924Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T05:53:52.1187027Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T05:53:52.1187322Z Need to get 3607 kB of archives.
2026-12-23T05:53:52.1187581Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T05:53:52.1187891Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:53:52.1610236Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T05:53:52.3218615Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T05:53:52.3277838Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T05:53:52.3645515Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T05:53:52.5888335Z Fetched 3607 kB in 0s (13.8 MB/s)
2026-12-23T05:53:52.6070930Z Selecting previously unselected package poppler-data.
2026-12-23T05:53:52.6120839Z (Reading database ... 
2026-12-23T05:53:52.6121205Z (Reading database ... 5%
2026-12-23T05:53:52.6121697Z (Reading database ... 10%
2026-12-23T05:53:52.6122020Z (Reading database ... 15%
2026-12-23T05:53:52.6122375Z (Reading database ... 20%
2026-12-23T05:53:52.6122689Z (Reading database ... 25%
2026-12-23T05:53:52.6122998Z (Reading database ... 30%
2026-12-23T05:53:52.6123209Z (Reading database ... 35%
2026-12-23T05:53:52.6123427Z (Reading database ... 40%
2026-12-23T05:53:52.6123644Z (Reading database ... 45%
2026-12-23T05:53:52.6123855Z (Reading database ... 50%
2026-12-23T05:53:52.6148685Z (Reading database ... 55%
2026-12-23T05:53:52.6247467Z (Reading database ... 60%
2026-12-23T05:53:52.6266372Z (Reading database ... 65%
2026-12-23T05:53:52.6282635Z (Reading database ... 70%
2026-12-23T05:53:52.6300559Z (Reading database ... 75%
2026-12-23T05:53:52.6351019Z (Reading database ... 80%
2026-12-23T05:53:52.6488157Z (Reading database ... 85%
2026-12-23T05:53:52.6687551Z (Reading database ... 90%
2026-12-23T05:53:52.6786813Z (Reading database ... 95%
2026-12-23T05:53:52.6787128Z (Reading database ... 100%
2026-12-23T05:53:52.6787541Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T05:53:52.6827962Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T05:53:52.6838833Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T05:53:52.8248094Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T05:53:52.8367717Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T05:53:52.8385787Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:53:52.8643017Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T05:53:52.8758630Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:53:52.8766150Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:53:52.9250263Z Selecting previously unselected package poppler-utils.
2026-12-23T05:53:52.9366852Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:53:52.9375152Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:53:52.9957633Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:53:52.9978994Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T05:53:53.0039846Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:53:53.0057010Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:53:53.0080042Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:53:53.0191418Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:53:53.0207352Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:53:53.0219971Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:53:53.4472879Z 
2026-12-23T05:53:53.4473548Z Running kernel seems to be up-to-date.
2026-12-23T05:53:53.4473808Z 
2026-12-23T05:53:53.4473915Z Restarting services...
2026-12-23T05:53:53.4544166Z 
2026-12-23T05:53:53.4544751Z Service restarts being deferred:
2026-12-23T05:53:53.4545142Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:53:53.4545348Z 
2026-12-23T05:53:53.4545801Z No containers need to be restarted.
2026-12-23T05:53:53.4545984Z 
2026-12-23T05:53:53.4546111Z No user sessions are running outdated binaries.
2026-12-23T05:53:53.4546242Z 
2026-12-23T05:53:53.4546424Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:53:54.3987728Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T05:53:54.3988109Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T05:53:54.4019543Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:54.4019695Z env:
2026-12-23T05:53:54.4019861Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T05:53:54.4020062Z ##[endgroup]
2026-12-23T05:53:54.4358827Z TAP version 13
2026-12-23T05:53:54.9995658Z # Subtest: Chromium renders approved coverage
2026-12-23T05:53:55.0005013Z ok 1 - Chromium renders approved coverage
2026-12-23T05:53:55.0005353Z   ---
2026-12-23T05:53:55.0005576Z   duration_ms: 259.245314
2026-12-23T05:53:55.0005810Z   type: 'test'
2026-12-23T05:53:55.0006002Z   ...
2026-12-23T05:53:55.2646567Z # Subtest: Chromium renders unavailable coverage
2026-12-23T05:53:55.2647703Z ok 2 - Chromium renders unavailable coverage
2026-12-23T05:53:55.2647995Z   ---
2026-12-23T05:53:55.2648305Z   duration_ms: 207.354856
2026-12-23T05:53:55.2648649Z   type: 'test'
2026-12-23T05:53:55.2648845Z   ...
2026-12-23T05:53:55.2649098Z # Subtest: financial report rejects foreign site
2026-12-23T05:53:55.2650543Z ok 3 - financial report rejects foreign site
2026-12-23T05:53:55.2651453Z   ---
2026-12-23T05:53:55.2651661Z   duration_ms: 30.906898
2026-12-23T05:53:55.2651936Z   type: 'test'
2026-12-23T05:53:55.2652126Z   ...
2026-12-23T05:53:56.7780753Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T05:53:56.7781295Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T05:53:56.7781604Z   ---
2026-12-23T05:53:56.7781811Z   duration_ms: 724.309103
2026-12-23T05:53:56.7782028Z   type: 'test'
2026-12-23T05:53:56.7782211Z   ...
2026-12-23T05:53:56.7782939Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:53:56.7783649Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:53:56.7784557Z   ---
2026-12-23T05:53:56.7784748Z   duration_ms: 817.252443
2026-12-23T05:53:56.7784965Z   type: 'test'
2026-12-23T05:53:56.7785875Z   ...
2026-12-23T05:53:57.6960307Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:53:57.6961052Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:53:57.6962289Z   ---
2026-12-23T05:53:57.6962622Z   duration_ms: 887.465363
2026-12-23T05:53:57.6963010Z   type: 'test'
2026-12-23T05:53:57.6963194Z   ...
2026-12-23T05:53:57.6963522Z # Subtest: evidence report rejects foreign scope
2026-12-23T05:53:57.6963856Z ok 7 - evidence report rejects foreign scope
2026-12-23T05:53:57.6964186Z   ---
2026-12-23T05:53:57.6964375Z   duration_ms: 30.542456
2026-12-23T05:53:57.6964583Z   type: 'test'
2026-12-23T05:53:57.6964772Z   ...
2026-12-23T05:54:00.8454520Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T05:54:00.8455478Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T05:54:00.8456028Z   ---
2026-12-23T05:54:00.8456268Z   duration_ms: 1832.117546
2026-12-23T05:54:00.8456509Z   type: 'test'
2026-12-23T05:54:00.8456712Z   ...
2026-12-23T05:54:00.8457099Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T05:54:00.8457645Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T05:54:00.8458008Z   ---
2026-12-23T05:54:00.8458206Z   duration_ms: 697.237048
2026-12-23T05:54:00.8458444Z   type: 'test'
2026-12-23T05:54:00.8458638Z   ...
2026-12-23T05:54:00.8459003Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T05:54:00.8459575Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T05:54:00.8459929Z   ---
2026-12-23T05:54:00.8460131Z   duration_ms: 611.769545
2026-12-23T05:54:00.8460350Z   type: 'test'
2026-12-23T05:54:00.8460553Z   ...
2026-12-23T05:54:02.7692011Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T05:54:02.7692714Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T05:54:02.7693047Z   ---
2026-12-23T05:54:02.7693249Z   duration_ms: 1927.102987
2026-12-23T05:54:02.7693466Z   type: 'test'
2026-12-23T05:54:02.7693683Z   ...
2026-12-23T05:54:04.6158341Z # Subtest: live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:54:04.6159067Z ok 12 - live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:54:04.6159470Z   ---
2026-12-23T05:54:04.6159706Z   duration_ms: 1882.602322
2026-12-23T05:54:04.6159937Z   type: 'test'
2026-12-23T05:54:04.6160187Z   ...
2026-12-23T05:54:04.6338681Z 1..12
2026-12-23T05:54:04.6338945Z # tests 12
2026-12-23T05:54:04.6339145Z # suites 0
2026-12-23T05:54:04.6339346Z # pass 12
2026-12-23T05:54:04.6339530Z # fail 0
2026-12-23T05:54:04.6339779Z # cancelled 0
2026-12-23T05:54:04.6339990Z # skipped 0
2026-12-23T05:54:04.6340175Z # todo 0
2026-12-23T05:54:04.6340672Z # duration_ms 10205.606534
2026-12-23T05:54:04.6451151Z ##[group]Run actions/upload-artifact@v4
2026-12-23T05:54:04.6451454Z with:
2026-12-23T05:54:04.6451678Z   name: synthetic-financial-visual-proof
2026-12-23T05:54:04.6451993Z   path: /tmp/competitive-financial*
2026-12-23T05:54:04.6452244Z   retention-days: 1
2026-12-23T05:54:04.6452456Z   if-no-files-found: error
2026-12-23T05:54:04.6452687Z   compression-level: 6
2026-12-23T05:54:04.6452963Z   overwrite: false
2026-12-23T05:54:04.6453178Z   include-hidden-files: false
2026-12-23T05:54:04.6453419Z ##[endgroup]
2026-12-23T05:54:04.7643940Z (node:4329) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:54:04.7644617Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:54:04.7704183Z With the provided path, there will be 5 files uploaded
2026-12-23T05:54:04.7704786Z Artifact name is valid!
2026-12-23T05:54:04.7705064Z Root directory input is valid!
2026-12-23T05:54:05.1101070Z Beginning upload of artifact content to blob storage
2026-12-23T05:54:05.1368078Z (node:4329) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T05:54:05.5760357Z Uploaded bytes 413297
2026-12-23T05:54:05.6399442Z Finished uploading artifact content to blob storage!
2026-12-23T05:54:05.6400184Z SHA256 digest of uploaded artifact zip is 773b465e5527f70a0e282018272bc8f2c6c0973297726cb755ce188d6a2b44d4
2026-12-23T05:54:05.6401563Z Finalizing artifact upload
2026-12-23T05:54:06.0355636Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17632158170
2026-12-23T05:54:06.0356529Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 413297 bytes. Artifact ID is 17632158170
2026-12-23T05:54:06.0361286Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51260389297/artifacts/17632158170
2026-12-23T05:54:06.0496471Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T05:54:06.0496825Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T05:54:06.0528545Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:06.0528711Z ##[endgroup]
2026-12-23T05:54:06.0904300Z TAP version 13
2026-12-23T05:54:06.3592137Z # (node:4348) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:54:06.3592870Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:54:08.0268582Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:54:08.0274161Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:54:08.0274799Z   ---
2026-12-23T05:54:08.0275153Z   duration_ms: 1663.905949
2026-12-23T05:54:08.0275386Z   type: 'test'
2026-12-23T05:54:08.0275617Z   ...
2026-12-23T05:54:09.7206885Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T05:54:09.7207875Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T05:54:09.7208296Z   ---
2026-12-23T05:54:09.7218836Z   duration_ms: 1693.892624
2026-12-23T05:54:09.7219174Z   type: 'test'
2026-12-23T05:54:09.7219374Z   ...
2026-12-23T05:54:09.8465981Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T05:54:09.8466723Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T05:54:09.8467212Z   ---
2026-12-23T05:54:09.8467596Z   duration_ms: 130.863138
2026-12-23T05:54:09.8467790Z   type: 'test'
2026-12-23T05:54:09.8467939Z   ...
2026-12-23T05:54:09.9698591Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T05:54:09.9699454Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T05:54:09.9700005Z   ---
2026-12-23T05:54:09.9700486Z   duration_ms: 122.959264
2026-12-23T05:54:09.9700909Z   type: 'test'
2026-12-23T05:54:09.9701260Z   ...
2026-12-23T05:54:10.0865218Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T05:54:10.0865550Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T05:54:10.0865752Z   ---
2026-12-23T05:54:10.0865895Z   duration_ms: 116.721164
2026-12-23T05:54:10.0866053Z   type: 'test'
2026-12-23T05:54:10.0866186Z   ...
2026-12-23T05:54:10.1995481Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T05:54:10.1996529Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T05:54:10.1997095Z   ---
2026-12-23T05:54:10.1997414Z   duration_ms: 112.478582
2026-12-23T05:54:10.1997638Z   type: 'test'
2026-12-23T05:54:10.1997831Z   ...
2026-12-23T05:54:10.3222025Z # Subtest: Chromium adapter generic unknown
2026-12-23T05:54:10.3222660Z ok 7 - Chromium adapter generic unknown
2026-12-23T05:54:10.3222984Z   ---
2026-12-23T05:54:10.3223201Z   duration_ms: 123.028655
2026-12-23T05:54:10.3223485Z   type: 'test'
2026-12-23T05:54:10.3223763Z   ...
2026-12-23T05:54:10.4453054Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T05:54:10.4453621Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T05:54:10.4453826Z   ---
2026-12-23T05:54:10.4453975Z   duration_ms: 122.768622
2026-12-23T05:54:10.4454604Z   type: 'test'
2026-12-23T05:54:10.4454734Z   ...
2026-12-23T05:54:10.5993896Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T05:54:10.5994697Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T05:54:10.5995015Z   ---
2026-12-23T05:54:10.5995214Z   duration_ms: 154.095051
2026-12-23T05:54:10.5995456Z   type: 'test'
2026-12-23T05:54:10.5995633Z   ...
2026-12-23T05:54:10.7418721Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T05:54:10.7419188Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T05:54:10.7419411Z   ---
2026-12-23T05:54:10.7419594Z   duration_ms: 142.449213
2026-12-23T05:54:10.7419754Z   type: 'test'
2026-12-23T05:54:10.7419884Z   ...
2026-12-23T05:54:10.8820358Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T05:54:10.8820780Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T05:54:10.8821008Z   ---
2026-12-23T05:54:10.8821155Z   duration_ms: 140.195036
2026-12-23T05:54:10.8821309Z   type: 'test'
2026-12-23T05:54:10.8821436Z   ...
2026-12-23T05:54:11.0154950Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T05:54:11.0155628Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T05:54:11.0155993Z   ---
2026-12-23T05:54:11.0156207Z   duration_ms: 133.449499
2026-12-23T05:54:11.0156448Z   type: 'test'
2026-12-23T05:54:11.0156642Z   ...
2026-12-23T05:54:11.1672628Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T05:54:11.1673459Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T05:54:11.1673997Z   ---
2026-12-23T05:54:11.1674607Z   duration_ms: 146.356056
2026-12-23T05:54:11.1674979Z   type: 'test'
2026-12-23T05:54:11.1675303Z   ...
2026-12-23T05:54:11.1675893Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T05:54:11.1676625Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T05:54:11.1677121Z   ---
2026-12-23T05:54:11.1677429Z   duration_ms: 0.709099
2026-12-23T05:54:11.1677721Z   type: 'test'
2026-12-23T05:54:11.1677948Z   ...
2026-12-23T05:54:11.1678280Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T05:54:11.1678663Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T05:54:11.1678956Z   ---
2026-12-23T05:54:11.1679186Z   duration_ms: 0.136043
2026-12-23T05:54:11.1679425Z   type: 'test'
2026-12-23T05:54:11.1679651Z   ...
2026-12-23T05:54:11.1679958Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T05:54:11.1680332Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T05:54:11.1680621Z   ---
2026-12-23T05:54:11.1680844Z   duration_ms: 0.115292
2026-12-23T05:54:11.1681083Z   type: 'test'
2026-12-23T05:54:11.1681318Z   ...
2026-12-23T05:54:11.1681664Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T05:54:11.1682112Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T05:54:11.1682429Z   ---
2026-12-23T05:54:11.1682656Z   duration_ms: 0.350453
2026-12-23T05:54:11.1682894Z   type: 'test'
2026-12-23T05:54:11.1683111Z   ...
2026-12-23T05:54:11.1683431Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T05:54:11.1683970Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T05:54:11.1684568Z   ---
2026-12-23T05:54:11.1684870Z   duration_ms: 0.116564
2026-12-23T05:54:11.1685163Z   type: 'test'
2026-12-23T05:54:11.1685386Z   ...
2026-12-23T05:54:11.1688839Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T05:54:11.1691836Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T05:54:11.1692152Z   ---
2026-12-23T05:54:11.1692361Z   duration_ms: 0.091026
2026-12-23T05:54:11.1692574Z   type: 'test'
2026-12-23T05:54:11.1693029Z   ...
2026-12-23T05:54:13.3733557Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:54:13.3734688Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:54:13.3735100Z   ---
2026-12-23T05:54:13.3735290Z   duration_ms: 2205.705474
2026-12-23T05:54:13.3735449Z   type: 'test'
2026-12-23T05:54:13.3735582Z   ...
2026-12-23T05:54:15.6035378Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:54:15.6036517Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:54:15.6037310Z   ---
2026-12-23T05:54:15.6037594Z   duration_ms: 2229.463765
2026-12-23T05:54:15.6037876Z   type: 'test'
2026-12-23T05:54:15.6038118Z   ...
2026-12-23T05:54:15.6038876Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T05:54:15.6039267Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T05:54:15.6039519Z   ---
2026-12-23T05:54:15.6039660Z   duration_ms: 0.604007
2026-12-23T05:54:15.6039828Z   type: 'test'
2026-12-23T05:54:15.6039991Z   ...
2026-12-23T05:54:17.8413063Z # Subtest: functional guarded platform fixture generic
2026-12-23T05:54:17.8413559Z ok 23 - functional guarded platform fixture generic
2026-12-23T05:54:17.8413850Z   ---
2026-12-23T05:54:17.8414729Z   duration_ms: 2238.225492
2026-12-23T05:54:17.8414955Z   type: 'test'
2026-12-23T05:54:17.8415154Z   ...
2026-12-23T05:54:20.0676051Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T05:54:20.0676510Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T05:54:20.0676823Z   ---
2026-12-23T05:54:20.0677080Z   duration_ms: 2226.234371
2026-12-23T05:54:20.0677373Z   type: 'test'
2026-12-23T05:54:20.0677582Z   ...
2026-12-23T05:54:22.3121148Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T05:54:22.3121758Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T05:54:22.3122121Z   ---
2026-12-23T05:54:22.3122341Z   duration_ms: 2244.103175
2026-12-23T05:54:22.3122577Z   type: 'test'
2026-12-23T05:54:22.3122785Z   ...
2026-12-23T05:54:24.5378437Z # Subtest: functional guarded platform fixture Magento
2026-12-23T05:54:24.5379267Z ok 26 - functional guarded platform fixture Magento
2026-12-23T05:54:24.5379807Z   ---
2026-12-23T05:54:24.5380077Z   duration_ms: 2225.562281
2026-12-23T05:54:24.5380352Z   type: 'test'
2026-12-23T05:54:24.5380571Z   ...
2026-12-23T05:54:26.8138426Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T05:54:26.8145443Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T05:54:26.8145820Z   ---
2026-12-23T05:54:26.8146036Z   duration_ms: 2272.16818
2026-12-23T05:54:26.8146318Z   type: 'test'
2026-12-23T05:54:26.8146601Z   ...
2026-12-23T05:54:26.8147369Z # Subtest: financial threshold boundaries after discount
2026-12-23T05:54:26.8148245Z ok 28 - financial threshold boundaries after discount
2026-12-23T05:54:26.8154451Z   ---
2026-12-23T05:54:26.8154736Z   duration_ms: 0.638466
2026-12-23T05:54:26.8155059Z   type: 'test'
2026-12-23T05:54:26.8155247Z   ...
2026-12-23T05:54:26.8155614Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:54:26.8156100Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:54:26.8156412Z   ---
2026-12-23T05:54:26.8156598Z   duration_ms: 0.239052
2026-12-23T05:54:26.8156815Z   type: 'test'
2026-12-23T05:54:26.8156999Z   ...
2026-12-23T05:54:26.8157320Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T05:54:26.8157781Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T05:54:26.8158087Z   ---
2026-12-23T05:54:26.8158268Z   duration_ms: 0.177048
2026-12-23T05:54:26.8158483Z   type: 'test'
2026-12-23T05:54:26.8158668Z   ...
2026-12-23T05:54:26.8158988Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T05:54:26.8159422Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T05:54:26.8159915Z   ---
2026-12-23T05:54:26.8160036Z   duration_ms: 0.121784
2026-12-23T05:54:26.8160175Z   type: 'test'
2026-12-23T05:54:26.8160300Z   ...
2026-12-23T05:54:27.0161958Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:54:27.0162994Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:54:27.0163637Z   ---
2026-12-23T05:54:27.0163885Z   duration_ms: 204.666335
2026-12-23T05:54:27.0164255Z   type: 'test'
2026-12-23T05:54:27.0164445Z   ...
2026-12-23T05:54:28.1555346Z # Subtest: guarded selector recovery approved
2026-12-23T05:54:28.1556576Z ok 33 - guarded selector recovery approved
2026-12-23T05:54:28.1556899Z   ---
2026-12-23T05:54:28.1557182Z   duration_ms: 1139.613363
2026-12-23T05:54:28.1557419Z   type: 'test'
2026-12-23T05:54:28.1557553Z   ...
2026-12-23T05:54:29.2407861Z # Subtest: guarded selector recovery missing
2026-12-23T05:54:29.2408549Z ok 34 - guarded selector recovery missing
2026-12-23T05:54:29.2408795Z   ---
2026-12-23T05:54:29.2408941Z   duration_ms: 1085.400347
2026-12-23T05:54:29.2409106Z   type: 'test'
2026-12-23T05:54:29.2409233Z   ...
2026-12-23T05:54:30.3341266Z # Subtest: guarded selector recovery wrong-path
2026-12-23T05:54:30.3342152Z ok 35 - guarded selector recovery wrong-path
2026-12-23T05:54:30.3342539Z   ---
2026-12-23T05:54:30.3342869Z   duration_ms: 1091.60892
2026-12-23T05:54:30.3343243Z   type: 'test'
2026-12-23T05:54:30.3343553Z   ...
2026-12-23T05:54:32.9342846Z # Subtest: guarded selector recovery ambiguous
2026-12-23T05:54:32.9343609Z ok 36 - guarded selector recovery ambiguous
2026-12-23T05:54:32.9344392Z   ---
2026-12-23T05:54:32.9344817Z   duration_ms: 2601.193351
2026-12-23T05:54:32.9345238Z   type: 'test'
2026-12-23T05:54:32.9345602Z   ...
2026-12-23T05:54:34.6139329Z # Subtest: guarded selector recovery wrong-target
2026-12-23T05:54:34.6139865Z ok 37 - guarded selector recovery wrong-target
2026-12-23T05:54:34.6145060Z   ---
2026-12-23T05:54:34.6145224Z   duration_ms: 1679.937341
2026-12-23T05:54:34.6145384Z   type: 'test'
2026-12-23T05:54:34.6145512Z   ...
2026-12-23T05:54:36.0071203Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T05:54:36.0071846Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T05:54:36.0072457Z   ---
2026-12-23T05:54:36.0072766Z   duration_ms: 1319.815543
2026-12-23T05:54:36.0073015Z   type: 'test'
2026-12-23T05:54:36.0073211Z   ...
2026-12-23T05:54:36.4093356Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:54:36.4094151Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:54:36.4094521Z   ---
2026-12-23T05:54:36.4094726Z   duration_ms: 479.25057
2026-12-23T05:54:36.4094956Z   type: 'test'
2026-12-23T05:54:36.4095142Z   ...
2026-12-23T05:54:36.4284368Z 1..39
2026-12-23T05:54:36.4284596Z # tests 39
2026-12-23T05:54:36.4284763Z # suites 0
2026-12-23T05:54:36.4285053Z # pass 39
2026-12-23T05:54:36.4285242Z # fail 0
2026-12-23T05:54:36.4285428Z # cancelled 0
2026-12-23T05:54:36.4287000Z # skipped 0
2026-12-23T05:54:36.4287219Z # todo 0
2026-12-23T05:54:36.4287494Z # duration_ms 30345.84295
2026-12-23T05:54:36.4361248Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T05:54:36.4361520Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T05:54:36.4392355Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:36.4392512Z ##[endgroup]
2026-12-23T05:54:36.4749034Z TAP version 13
2026-12-23T05:54:36.7803420Z # (node:7056) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:54:36.7804276Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:54:36.7889278Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T05:54:36.7892871Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T05:54:36.7893334Z   ---
2026-12-23T05:54:36.7894219Z   duration_ms: 9.37196
2026-12-23T05:54:36.7894554Z   type: 'test'
2026-12-23T05:54:36.7894765Z   ...
2026-12-23T05:54:36.7896207Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:54:36.7896931Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:54:36.7897626Z   ---
2026-12-23T05:54:36.7897837Z   duration_ms: 0.819919
2026-12-23T05:54:36.7898167Z   type: 'test'
2026-12-23T05:54:36.7898374Z   ...
2026-12-23T05:54:36.7898760Z # Subtest: timeout before commit permits safe retry
2026-12-23T05:54:36.7899744Z ok 3 - timeout before commit permits safe retry
2026-12-23T05:54:36.7900417Z   ---
2026-12-23T05:54:36.7900618Z   duration_ms: 0.165189
2026-12-23T05:54:36.7900840Z   type: 'test'
2026-12-23T05:54:36.7901044Z   ...
2026-12-23T05:54:36.7901446Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T05:54:36.7901953Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T05:54:36.7902312Z   ---
2026-12-23T05:54:36.7902510Z   duration_ms: 0.12567
2026-12-23T05:54:36.7902758Z   type: 'test'
2026-12-23T05:54:36.7902957Z   ...
2026-12-23T05:54:36.7903269Z # Subtest: decline and cancellation never create orders
2026-12-23T05:54:36.7903719Z ok 5 - decline and cancellation never create orders
2026-12-23T05:54:36.7904265Z   ---
2026-12-23T05:54:36.7904513Z   duration_ms: 0.190308
2026-12-23T05:54:36.7904737Z   type: 'test'
2026-12-23T05:54:36.7904969Z   ...
2026-12-23T05:54:36.7905349Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:54:36.7905888Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:54:36.7906220Z   ---
2026-12-23T05:54:36.7906417Z   duration_ms: 6.99133
2026-12-23T05:54:36.7906631Z   type: 'test'
2026-12-23T05:54:36.7906829Z   ...
2026-12-23T05:54:37.2672467Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:54:37.2673147Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:54:37.2673510Z   ---
2026-12-23T05:54:37.2673750Z   duration_ms: 744.376395
2026-12-23T05:54:37.2674153Z   type: 'test'
2026-12-23T05:54:37.2674360Z   ...
2026-12-23T05:54:37.2892471Z 1..7
2026-12-23T05:54:37.2892704Z # tests 7
2026-12-23T05:54:37.2892887Z # suites 0
2026-12-23T05:54:37.2893052Z # pass 7
2026-12-23T05:54:37.2893213Z # fail 0
2026-12-23T05:54:37.2893402Z # cancelled 0
2026-12-23T05:54:37.2893570Z # skipped 0
2026-12-23T05:54:37.2893730Z # todo 0
2026-12-23T05:54:37.2893882Z # duration_ms 822.169552
2026-12-23T05:54:37.2968316Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T05:54:37.2968567Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T05:54:37.3000469Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:37.3000634Z ##[endgroup]
2026-12-23T05:54:37.3467462Z (node:7136) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:54:37.3468180Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:54:37.8876578Z 
2026-12-23T05:54:37.8877132Z Running 16 tests using 2 workers
2026-12-23T05:54:37.8877538Z 
2026-12-23T05:54:38.2445976Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (34ms)
2026-12-23T05:54:38.2580715Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (43ms)
2026-12-23T05:54:38.2658138Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (15ms)
2026-12-23T05:54:38.2886381Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (14ms)
2026-12-23T05:54:38.2926933Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (25ms)
2026-12-23T05:54:38.3066606Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (15ms)
2026-12-23T05:54:38.3146323Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (16ms)
2026-12-23T05:54:38.3216139Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (11ms)
2026-12-23T05:54:38.3329389Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (10ms)
2026-12-23T05:54:38.7864439Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (352ms)
2026-12-23T05:54:38.8209002Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (436ms)
2026-12-23T05:54:39.1022549Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (309ms)
2026-12-23T05:54:39.2081569Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (380ms)
2026-12-23T05:54:39.4251559Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (319ms)
2026-12-23T05:54:39.5612357Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (343ms)
2026-12-23T05:54:39.6681251Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (239ms)
2026-12-23T05:54:39.7158945Z 
2026-12-23T05:54:39.7162220Z   16 passed (1.9s)
2026-12-23T05:54:40.1140088Z 
2026-12-23T05:54:40.1140736Z Running 16 tests using 2 workers
2026-12-23T05:54:40.1141018Z 
2026-12-23T05:54:40.4740318Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (40ms)
2026-12-23T05:54:40.5044438Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (23ms)
2026-12-23T05:54:40.5081418Z   ✘   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (56ms)
2026-12-23T05:54:40.5588678Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (28ms)
2026-12-23T05:54:40.9229343Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (74ms)
2026-12-23T05:54:40.9642462Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (43ms)
2026-12-23T05:54:41.2844569Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (50ms)
2026-12-23T05:54:41.3397055Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (35ms)
2026-12-23T05:54:41.3693581Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (41ms)
2026-12-23T05:54:42.1756774Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (409ms)
2026-12-23T05:54:42.2384865Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (420ms)
2026-12-23T05:54:42.5026451Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (316ms)
2026-12-23T05:54:42.7336847Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (446ms)
2026-12-23T05:54:42.8164761Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (307ms)
2026-12-23T05:54:43.2166550Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (302ms)
2026-12-23T05:54:43.5322430Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (349ms)
2026-12-23T05:54:43.5854265Z 
2026-12-23T05:54:43.5857557Z 
2026-12-23T05:54:43.5863940Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T05:54:43.5864566Z 
2026-12-23T05:54:43.5864731Z     Error: API-TYPE price
2026-12-23T05:54:43.5864892Z 
2026-12-23T05:54:43.5865138Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:54:43.5865374Z 
2026-12-23T05:54:43.5865479Z     Expected: "number"
2026-12-23T05:54:43.5865717Z     Received: "string"
2026-12-23T05:54:43.5865855Z 
2026-12-23T05:54:43.5866012Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:54:43.5866401Z       38 |             const value=field(body,check.path);
2026-12-23T05:54:43.5867140Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:54:43.5868231Z          |                                                                                                                                            ^
2026-12-23T05:54:43.5868895Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:54:43.5869357Z       41 |           }
2026-12-23T05:54:43.5869579Z       42 |         }
2026-12-23T05:54:43.5870048Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-T2LLBp/tests/api.spec.ts:39:140
2026-12-23T05:54:43.5870412Z 
2026-12-23T05:54:43.5870512Z     Error: API-VALUE price
2026-12-23T05:54:43.5870665Z 
2026-12-23T05:54:43.5870831Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:54:43.5871037Z 
2026-12-23T05:54:43.5871133Z     Expected: 1200
2026-12-23T05:54:43.5871341Z     Received: "1200"
2026-12-23T05:54:43.5871464Z 
2026-12-23T05:54:43.5871573Z       38 |             const value=field(body,check.path);
2026-12-23T05:54:43.5872201Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:54:43.5872843Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:54:43.5873380Z          |                                                                                             ^
2026-12-23T05:54:43.5873693Z       41 |           }
2026-12-23T05:54:43.5873906Z       42 |         }
2026-12-23T05:54:43.5874812Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:54:43.5875745Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-T2LLBp/tests/api.spec.ts:40:93
2026-12-23T05:54:43.5876171Z 
2026-12-23T05:54:43.5877047Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T05:54:43.5877422Z 
2026-12-23T05:54:43.5877808Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:54:43.5878419Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:54:43.5878786Z     Usage:
2026-12-23T05:54:43.5878916Z 
2026-12-23T05:54:43.5879620Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:54:43.5879984Z 
2026-12-23T05:54:43.5880250Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:43.5880435Z 
2026-12-23T05:54:43.5880678Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:54:43.5880878Z 
2026-12-23T05:54:43.5880944Z     Error: API-CONTENT-TYPE
2026-12-23T05:54:43.5881189Z 
2026-12-23T05:54:43.5881275Z     expect(received).toMatch(expected)
2026-12-23T05:54:43.5881382Z 
2026-12-23T05:54:43.5881501Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T05:54:43.5881737Z     Received string:  "application/json-seq"
2026-12-23T05:54:43.5881857Z 
2026-12-23T05:54:43.5881959Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:54:43.5882237Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:54:43.5882602Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:54:43.5882893Z          |                                                 ^
2026-12-23T05:54:43.5883170Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:54:43.5883523Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:54:43.5883818Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:54:43.5884490Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-T2LLBp/tests/api.spec.ts:34:49
2026-12-23T05:54:43.5884836Z 
2026-12-23T05:54:43.5885171Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:54:43.5885428Z 
2026-12-23T05:54:43.5885669Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:54:43.5886045Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:54:43.5886282Z     Usage:
2026-12-23T05:54:43.5886350Z 
2026-12-23T05:54:43.5886607Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:54:43.5886840Z 
2026-12-23T05:54:43.5887078Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:43.5887245Z 
2026-12-23T05:54:43.5887481Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T05:54:43.5887692Z 
2026-12-23T05:54:43.5887770Z     Error: API-HEADER X-Stock-Version
2026-12-23T05:54:43.5887884Z 
2026-12-23T05:54:43.5887985Z     expect(received).toContain(expected) // indexOf
2026-12-23T05:54:43.5888112Z 
2026-12-23T05:54:43.5888180Z     Expected substring: "v2"
2026-12-23T05:54:43.5888340Z     Received string:    "v1"
2026-12-23T05:54:43.5888445Z 
2026-12-23T05:54:43.5888693Z       27 |         const headers = r.headers();
2026-12-23T05:54:43.5888928Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:54:43.5889236Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T05:54:43.5889513Z          |                                                                    ^
2026-12-23T05:54:43.5889698Z       30 |         }
2026-12-23T05:54:43.5889959Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T05:54:43.5890239Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:54:43.5890556Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-T2LLBp/tests/api.spec.ts:29:68
2026-12-23T05:54:43.5890858Z 
2026-12-23T05:54:43.5891089Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T05:54:43.5891333Z 
2026-12-23T05:54:43.5891557Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:54:43.5891921Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:54:43.5892142Z     Usage:
2026-12-23T05:54:43.5892214Z 
2026-12-23T05:54:43.5892445Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:54:43.5892662Z 
2026-12-23T05:54:43.5892970Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:43.5893129Z 
2026-12-23T05:54:43.5893343Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T05:54:43.5893537Z 
2026-12-23T05:54:43.5893599Z     Error: API-STATUS
2026-12-23T05:54:43.5893708Z 
2026-12-23T05:54:43.5893816Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:54:43.5893956Z 
2026-12-23T05:54:43.5894157Z     Expected: 204
2026-12-23T05:54:43.5894324Z     Received: 200
2026-12-23T05:54:43.5894398Z 
2026-12-23T05:54:43.5894529Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:54:43.5894702Z       24 |         }
2026-12-23T05:54:43.5894921Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:54:43.5895155Z          |                                          ^
2026-12-23T05:54:43.5895503Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:54:43.5895792Z       27 |         const headers = r.headers();
2026-12-23T05:54:43.5896020Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:54:43.5896425Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-T2LLBp/tests/api.spec.ts:25:42
2026-12-23T05:54:43.5896656Z 
2026-12-23T05:54:43.5896970Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T05:54:43.5897291Z 
2026-12-23T05:54:43.5897581Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:54:43.5898010Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:54:43.5898365Z     Usage:
2026-12-23T05:54:43.5898458Z 
2026-12-23T05:54:43.5910005Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:54:43.5910352Z 
2026-12-23T05:54:43.5910707Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:43.5910946Z 
2026-12-23T05:54:43.5911293Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T05:54:43.5911587Z 
2026-12-23T05:54:43.5911681Z     Error: API-JSON-PARSE
2026-12-23T05:54:43.5911822Z 
2026-12-23T05:54:43.5912052Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:54:43.5912782Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:54:43.5913335Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:54:43.5913753Z          |                                                           ^
2026-12-23T05:54:43.5914344Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:54:43.5914903Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:54:43.5915239Z       38 |             const value=field(body,check.path);
2026-12-23T05:54:43.5915719Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-T2LLBp/tests/api.spec.ts:35:59
2026-12-23T05:54:43.5916351Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-T2LLBp/tests/api.spec.ts:35:24
2026-12-23T05:54:43.5916675Z 
2026-12-23T05:54:43.5917057Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T05:54:43.5917380Z 
2026-12-23T05:54:43.5917732Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:54:43.5918296Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:54:43.5918646Z     Usage:
2026-12-23T05:54:43.5918753Z 
2026-12-23T05:54:43.5919129Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:54:43.5919489Z 
2026-12-23T05:54:43.5919804Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:43.5920038Z 
2026-12-23T05:54:43.5920371Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T05:54:43.5920664Z 
2026-12-23T05:54:43.5920746Z     Error: API-STATUS
2026-12-23T05:54:43.5920873Z 
2026-12-23T05:54:43.5921035Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:54:43.5921258Z 
2026-12-23T05:54:43.5921337Z     Expected: 404
2026-12-23T05:54:43.5921536Z     Received: 403
2026-12-23T05:54:43.5921644Z 
2026-12-23T05:54:43.5921823Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:54:43.5922073Z       24 |         }
2026-12-23T05:54:43.5922366Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:54:43.5922705Z          |                                          ^
2026-12-23T05:54:43.5923216Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:54:43.5923635Z       27 |         const headers = r.headers();
2026-12-23T05:54:43.5923975Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:54:43.5924575Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-T2LLBp/tests/api.spec.ts:25:42
2026-12-23T05:54:43.5924903Z 
2026-12-23T05:54:43.5925404Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T05:54:43.5925745Z 
2026-12-23T05:54:43.5926088Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:54:43.5926667Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:54:43.5927017Z     Usage:
2026-12-23T05:54:43.5927121Z 
2026-12-23T05:54:43.5927510Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:54:43.5927875Z 
2026-12-23T05:54:43.5928182Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:43.5928469Z 
2026-12-23T05:54:43.5928813Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T05:54:43.5929119Z 
2026-12-23T05:54:43.5929232Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T05:54:43.5929383Z 
2026-12-23T05:54:43.5929523Z     expect(received).toHaveLength(expected)
2026-12-23T05:54:43.5929698Z 
2026-12-23T05:54:43.5929783Z     Expected length: 1
2026-12-23T05:54:43.5929993Z     Received length: 2
2026-12-23T05:54:43.5930356Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T05:54:43.5930636Z 
2026-12-23T05:54:43.5930751Z       40 |         const body=await r.json();
2026-12-23T05:54:43.5931099Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T05:54:43.5931721Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T05:54:43.5932102Z          |                                                   ^
2026-12-23T05:54:43.5932697Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T05:54:43.5933194Z       44 |       });
2026-12-23T05:54:43.5933381Z       45 |     }
2026-12-23T05:54:43.5933812Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-T2LLBp/tests/sandbox.spec.ts:42:51
2026-12-23T05:54:43.5934253Z 
2026-12-23T05:54:43.5934599Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:54:43.5935233Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T05:54:43.5935880Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:43.5936135Z 
2026-12-23T05:54:43.5936462Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:54:43.5937052Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T05:54:43.5937657Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:43.5937901Z 
2026-12-23T05:54:43.5938411Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T05:54:43.5938772Z 
2026-12-23T05:54:43.5939118Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:54:43.5939712Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:54:43.5940091Z     Usage:
2026-12-23T05:54:43.5940186Z 
2026-12-23T05:54:43.5940608Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:54:43.5941001Z 
2026-12-23T05:54:43.5941338Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:43.5941582Z 
2026-12-23T05:54:43.5941929Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T05:54:43.5942239Z 
2026-12-23T05:54:43.5942348Z     Error: CRM-RECEIPT-MISSING
2026-12-23T05:54:43.5942503Z 
2026-12-23T05:54:43.5942673Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:54:43.5942869Z 
2026-12-23T05:54:43.5942963Z     - Expected  - 6
2026-12-23T05:54:43.5943163Z     + Received  + 1
2026-12-23T05:54:43.5943284Z 
2026-12-23T05:54:43.5943373Z     - Array [
2026-12-23T05:54:43.5943563Z     -   Object {
2026-12-23T05:54:43.5943793Z     -     "email": "qa@example.invalid",
2026-12-23T05:54:43.5944206Z     -     "message": "Synthetic QA fixture message",
2026-12-23T05:54:43.5944469Z     -   },
2026-12-23T05:54:43.5944780Z     - ]
2026-12-23T05:54:43.5944956Z     + Array []
2026-12-23T05:54:43.5945065Z 
2026-12-23T05:54:43.5945240Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T05:54:43.5945566Z       72 |       const body=await r.json();
2026-12-23T05:54:43.5946141Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T05:54:43.5946700Z          |                                                   ^
2026-12-23T05:54:43.5946966Z       74 |     });
2026-12-23T05:54:43.5947161Z       75 |   });
2026-12-23T05:54:43.5947349Z       76 | }
2026-12-23T05:54:43.5947765Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-T2LLBp/tests/sandbox.spec.ts:73:51
2026-12-23T05:54:43.5948112Z 
2026-12-23T05:54:43.5948465Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:54:43.5949085Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T05:54:43.5949712Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:43.5949967Z 
2026-12-23T05:54:43.5950306Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:54:43.5950882Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T05:54:43.5951485Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:43.5951733Z 
2026-12-23T05:54:43.5952109Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T05:54:43.5952452Z 
2026-12-23T05:54:43.5952795Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:54:43.5953379Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:54:43.5953750Z     Usage:
2026-12-23T05:54:43.5953853Z 
2026-12-23T05:54:43.5954353Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:54:43.5954718Z 
2026-12-23T05:54:43.5955035Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:43.5955279Z 
2026-12-23T05:54:43.5955355Z   8 failed
2026-12-23T05:54:43.5955805Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T05:54:43.5956562Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:54:43.5957202Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T05:54:43.5957838Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T05:54:43.5958453Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T05:54:43.5959179Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T05:54:43.5959812Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T05:54:43.5960444Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T05:54:43.5960841Z   8 passed (3.5s)
2026-12-23T05:54:43.9656868Z 
2026-12-23T05:54:43.9657696Z Running 16 tests using 2 workers
2026-12-23T05:54:43.9658136Z 
2026-12-23T05:54:44.3216038Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (34ms)
2026-12-23T05:54:44.3359735Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (37ms)
2026-12-23T05:54:44.3441429Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (19ms)
2026-12-23T05:54:44.3665993Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (14ms)
2026-12-23T05:54:44.3862148Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (9ms)
2026-12-23T05:54:44.3999719Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (41ms)
2026-12-23T05:54:44.4029952Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (13ms)
2026-12-23T05:54:44.4165165Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (10ms)
2026-12-23T05:54:44.8509941Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (359ms)
2026-12-23T05:54:44.9097429Z   ✓  10 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (44ms)
2026-12-23T05:54:45.2147882Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (358ms)
2026-12-23T05:54:45.3835876Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (389ms)
2026-12-23T05:54:45.6097452Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (388ms)
2026-12-23T05:54:45.7800304Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (388ms)
2026-12-23T05:54:45.9922810Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (376ms)
2026-12-23T05:54:46.0377367Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (254ms)
2026-12-23T05:54:46.0954626Z 
2026-12-23T05:54:46.0957594Z 
2026-12-23T05:54:46.0963153Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:54:46.0963469Z 
2026-12-23T05:54:46.0963555Z     Error: API-VALUE items
2026-12-23T05:54:46.0963668Z 
2026-12-23T05:54:46.0963795Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:54:46.0964163Z 
2026-12-23T05:54:46.0964260Z     - Expected  - 1
2026-12-23T05:54:46.0964639Z     + Received  + 1
2026-12-23T05:54:46.0964718Z 
2026-12-23T05:54:46.0964817Z       Array [
2026-12-23T05:54:46.0965016Z         Object {
2026-12-23T05:54:46.0965205Z           "page": 2,
2026-12-23T05:54:46.0965389Z     -     "sku": "T44",
2026-12-23T05:54:46.0965594Z     +     "sku": "T43",
2026-12-23T05:54:46.0965816Z         },
2026-12-23T05:54:46.0965956Z       ]
2026-12-23T05:54:46.0966022Z 
2026-12-23T05:54:46.0966137Z       38 |             const value=field(body,check.path);
2026-12-23T05:54:46.0966618Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:54:46.0967176Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:54:46.0967562Z          |                                                                                             ^
2026-12-23T05:54:46.0967775Z       41 |           }
2026-12-23T05:54:46.0967931Z       42 |         }
2026-12-23T05:54:46.0968423Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:54:46.0969057Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-T2LLBp/tests/api.spec.ts:40:93
2026-12-23T05:54:46.0969276Z 
2026-12-23T05:54:46.0969828Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:54:46.0970342Z 
2026-12-23T05:54:46.0970742Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:54:46.0971431Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:54:46.0971818Z     Usage:
2026-12-23T05:54:46.0971920Z 
2026-12-23T05:54:46.0972189Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:54:46.0972437Z 
2026-12-23T05:54:46.0972654Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:46.0972820Z 
2026-12-23T05:54:46.0972877Z   1 failed
2026-12-23T05:54:46.0973202Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:54:46.0973484Z   15 passed (2.2s)
2026-12-23T05:54:46.1095013Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T05:54:46.1246352Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T05:54:46.1246672Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T05:54:46.1278292Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:46.1278540Z ##[endgroup]
2026-12-23T05:54:46.1641200Z TAP version 13
2026-12-23T05:54:46.1934205Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T05:54:46.1934779Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T05:54:46.1935330Z   ---
2026-12-23T05:54:46.1935811Z   duration_ms: 0.690485
2026-12-23T05:54:46.1936097Z   type: 'test'
2026-12-23T05:54:46.1936311Z   ...
2026-12-23T05:54:46.1936544Z # Subtest: API-VALUE price
2026-12-23T05:54:46.1936821Z ok 2 - API-VALUE price
2026-12-23T05:54:46.1937051Z   ---
2026-12-23T05:54:46.1937250Z   duration_ms: 0.257951
2026-12-23T05:54:46.1937468Z   type: 'test'
2026-12-23T05:54:46.1937669Z   ...
2026-12-23T05:54:46.1940961Z # Subtest: ECONNREFUSED
2026-12-23T05:54:46.1941899Z ok 3 - ECONNREFUSED
2026-12-23T05:54:46.1942390Z   ---
2026-12-23T05:54:46.1942597Z   duration_ms: 0.059711
2026-12-23T05:54:46.1942918Z   type: 'test'
2026-12-23T05:54:46.1943136Z   ...
2026-12-23T05:54:46.1943386Z # Subtest: strict mode violation
2026-12-23T05:54:46.1943825Z ok 4 - strict mode violation
2026-12-23T05:54:46.1944348Z   ---
2026-12-23T05:54:46.1944548Z   duration_ms: 0.629112
2026-12-23T05:54:46.1944840Z   type: 'test'
2026-12-23T05:54:46.1945054Z   ...
2026-12-23T05:54:46.1946195Z # Subtest: arbitrary failure
2026-12-23T05:54:46.1946475Z ok 5 - arbitrary failure
2026-12-23T05:54:46.1946784Z   ---
2026-12-23T05:54:46.1947552Z   duration_ms: 0.213853
2026-12-23T05:54:46.1947781Z   type: 'test'
2026-12-23T05:54:46.1947991Z   ...
2026-12-23T05:54:46.1948328Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T05:54:46.1948749Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T05:54:46.1949069Z   ---
2026-12-23T05:54:46.1949273Z   duration_ms: 0.086511
2026-12-23T05:54:46.1949497Z   type: 'test'
2026-12-23T05:54:46.1949746Z   ...
2026-12-23T05:54:46.1951507Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:54:46.1952123Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:54:46.1952569Z   ---
2026-12-23T05:54:46.1952771Z   duration_ms: 0.64026
2026-12-23T05:54:46.1953049Z   type: 'test'
2026-12-23T05:54:46.1953252Z   ...
2026-12-23T05:54:46.2011047Z 1..7
2026-12-23T05:54:46.2011278Z # tests 7
2026-12-23T05:54:46.2011482Z # suites 0
2026-12-23T05:54:46.2011669Z # pass 7
2026-12-23T05:54:46.2011852Z # fail 0
2026-12-23T05:54:46.2012037Z # cancelled 0
2026-12-23T05:54:46.2012243Z # skipped 0
2026-12-23T05:54:46.2012429Z # todo 0
2026-12-23T05:54:46.2012636Z # duration_ms 45.183896
2026-12-23T05:54:46.2091313Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T05:54:46.2091832Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T05:54:46.2133460Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:46.2133643Z ##[endgroup]
2026-12-23T05:54:46.2496977Z TAP version 13
2026-12-23T05:54:46.6472505Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T05:54:46.6476761Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T05:54:46.6477666Z   ---
2026-12-23T05:54:46.6477869Z   duration_ms: 133.095981
2026-12-23T05:54:46.6478492Z   type: 'test'
2026-12-23T05:54:46.7692165Z   ...
2026-12-23T05:54:46.7692623Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T05:54:46.7693054Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T05:54:46.7706786Z   ---
2026-12-23T05:54:46.7707607Z   duration_ms: 123.202761
2026-12-23T05:54:46.7707888Z   type: 'test'
2026-12-23T05:54:46.7708073Z   ...
2026-12-23T05:54:46.8989044Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:54:46.8989486Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:54:46.8989725Z   ---
2026-12-23T05:54:46.8989876Z   duration_ms: 128.39377
2026-12-23T05:54:46.8990029Z   type: 'test'
2026-12-23T05:54:46.8990158Z   ...
2026-12-23T05:54:47.0176008Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:54:47.0176659Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:54:47.0177523Z   ---
2026-12-23T05:54:47.0177768Z   duration_ms: 120.146543
2026-12-23T05:54:47.0178036Z   type: 'test'
2026-12-23T05:54:47.0178222Z   ...
2026-12-23T05:54:47.1252718Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T05:54:47.1269304Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T05:54:47.1270097Z   ---
2026-12-23T05:54:47.1270560Z   duration_ms: 105.017949
2026-12-23T05:54:47.1271086Z   type: 'test'
2026-12-23T05:54:47.1271453Z   ...
2026-12-23T05:54:47.1462374Z 1..5
2026-12-23T05:54:47.1462649Z # tests 5
2026-12-23T05:54:47.1462853Z # suites 0
2026-12-23T05:54:47.1463065Z # pass 5
2026-12-23T05:54:47.1463245Z # fail 0
2026-12-23T05:54:47.1463441Z # cancelled 0
2026-12-23T05:54:47.1463668Z # skipped 0
2026-12-23T05:54:47.1463872Z # todo 0
2026-12-23T05:54:47.1464275Z # duration_ms 904.25598
2026-12-23T05:54:47.1536200Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T05:54:47.1536522Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T05:54:47.1567587Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:47.1567892Z ##[endgroup]
2026-12-23T05:54:47.1900882Z TAP version 13
2026-12-23T05:54:47.4599553Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T05:54:47.4623043Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T05:54:47.4623744Z   ---
2026-12-23T05:54:47.4624267Z   duration_ms: 1.087156
2026-12-23T05:54:47.4624482Z   type: 'test'
2026-12-23T05:54:47.4624697Z   ...
2026-12-23T05:54:47.4624965Z # Subtest: rejects foreign run and site
2026-12-23T05:54:47.4625283Z ok 2 - rejects foreign run and site
2026-12-23T05:54:47.4625522Z   ---
2026-12-23T05:54:47.4625723Z   duration_ms: 0.207975
2026-12-23T05:54:47.4625936Z   type: 'test'
2026-12-23T05:54:47.4626125Z   ...
2026-12-23T05:54:47.4626523Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T05:54:47.4626972Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T05:54:47.4627266Z   ---
2026-12-23T05:54:47.4627458Z   duration_ms: 0.121514
2026-12-23T05:54:47.4627689Z   type: 'test'
2026-12-23T05:54:47.4627878Z   ...
2026-12-23T05:54:47.7000597Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T05:54:47.7001164Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T05:54:47.7001450Z   ---
2026-12-23T05:54:47.7001650Z   duration_ms: 245.906536
2026-12-23T05:54:47.7001899Z   type: 'test'
2026-12-23T05:54:47.7002098Z   ...
2026-12-23T05:54:47.7190185Z 1..4
2026-12-23T05:54:47.7190479Z # tests 4
2026-12-23T05:54:47.7190700Z # suites 0
2026-12-23T05:54:47.7190900Z # pass 4
2026-12-23T05:54:47.7191094Z # fail 0
2026-12-23T05:54:47.7191292Z # cancelled 0
2026-12-23T05:54:47.7191525Z # skipped 0
2026-12-23T05:54:47.7191714Z # todo 0
2026-12-23T05:54:47.7191975Z # duration_ms 536.192949
2026-12-23T05:54:47.7270320Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T05:54:47.7270666Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T05:54:47.7301866Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:47.7302030Z ##[endgroup]
2026-12-23T05:54:47.7626411Z TAP version 13
2026-12-23T05:54:48.5073257Z # Subtest: Chromium axe and keyboard clean
2026-12-23T05:54:48.5078190Z ok 1 - Chromium axe and keyboard clean
2026-12-23T05:54:48.5079353Z   ---
2026-12-23T05:54:48.5079611Z   duration_ms: 419.29479
2026-12-23T05:54:48.5079919Z   type: 'test'
2026-12-23T05:54:48.5090489Z   ...
2026-12-23T05:54:48.8689199Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T05:54:48.8690058Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T05:54:48.8690617Z   ---
2026-12-23T05:54:48.8690839Z   duration_ms: 361.909583
2026-12-23T05:54:48.8691074Z   type: 'test'
2026-12-23T05:54:48.8691271Z   ...
2026-12-23T05:54:48.8869354Z 1..2
2026-12-23T05:54:48.8869583Z # tests 2
2026-12-23T05:54:48.8869824Z # suites 0
2026-12-23T05:54:48.8870328Z # pass 2
2026-12-23T05:54:48.8870562Z # fail 0
2026-12-23T05:54:48.8870774Z # cancelled 0
2026-12-23T05:54:48.8871009Z # skipped 0
2026-12-23T05:54:48.8871238Z # todo 0
2026-12-23T05:54:48.8871515Z # duration_ms 1131.810938
2026-12-23T05:54:48.8940849Z ##[group]Run node --test scripts/check-competitive-performance.test.mjs
2026-12-23T05:54:48.8941173Z [36;1mnode --test scripts/check-competitive-performance.test.mjs[0m
2026-12-23T05:54:48.8972347Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:48.8972513Z ##[endgroup]
2026-12-23T05:54:48.9295766Z TAP version 13
2026-12-23T05:54:49.1992105Z # Subtest: lab median rejects invalid samples and detects regression
2026-12-23T05:54:49.1996530Z ok 1 - lab median rejects invalid samples and detects regression
2026-12-23T05:54:49.2003217Z   ---
2026-12-23T05:54:49.2003468Z   duration_ms: 0.983139
2026-12-23T05:54:49.2003719Z   type: 'test'
2026-12-23T05:54:49.2003922Z   ...
2026-12-23T05:54:50.2622525Z # Subtest: Chromium controlled latency on loopback fixture
2026-12-23T05:54:50.2623214Z ok 2 - Chromium controlled latency on loopback fixture
2026-12-23T05:54:50.2623587Z   ---
2026-12-23T05:54:50.2623805Z   duration_ms: 1079.314259
2026-12-23T05:54:50.2624635Z   type: 'test'
2026-12-23T05:54:50.2624870Z   ...
2026-12-23T05:54:50.2797123Z 1..2
2026-12-23T05:54:50.2797357Z # tests 2
2026-12-23T05:54:50.2797564Z # suites 0
2026-12-23T05:54:50.2797757Z # pass 2
2026-12-23T05:54:50.2798219Z # fail 0
2026-12-23T05:54:50.2798473Z # cancelled 0
2026-12-23T05:54:50.2798706Z # skipped 0
2026-12-23T05:54:50.2798911Z # todo 0
2026-12-23T05:54:50.2799166Z # duration_ms 1357.57292
2026-12-23T05:54:50.2903071Z Post job cleanup.
2026-12-23T05:54:50.3761711Z (node:8917) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:54:50.3762182Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:54:50.3933807Z Post job cleanup.
2026-12-23T05:54:50.4579751Z [command]/usr/bin/git version
2026-12-23T05:54:50.4616229Z git version 2.56.1
2026-12-23T05:54:50.4643377Z Temporarily overriding HOME='/home/runner/work/_temp/5c0c059e-e79f-4860-925d-0e7e0c4546a3' before making global git config changes
2026-12-23T05:54:50.4644491Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:54:50.4647519Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:54:50.4686783Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:54:50.4719076Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:54:50.5017115Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:54:50.5059136Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:54:50.5322737Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:54:50.5357699Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:54:50.5716570Z Cleaning up orphan processes
2026-12-23T05:54:50.5975578Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
