2026-12-23T04:50:59.7077040Z Current runner version: '2.338.2'
2026-12-23T04:50:59.7103400Z ##[group]Runner Image Provisioner
2026-12-23T04:50:59.7104147Z Hosted Compute Agent
2026-12-23T04:50:59.7104648Z Version: 20261207.648
2026-12-23T04:50:59.7105227Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T04:50:59.7105824Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T04:50:59.7106360Z Worker ID: {9f54ec44-b792-472e-a5c8-7d902aebd5dc}
2026-12-23T04:50:59.7107016Z Region: westus2
2026-12-23T04:50:59.7107710Z Cloud: Azure
2026-12-23T04:50:59.7108246Z ##[endgroup]
2026-12-23T04:50:59.7109395Z ##[group]Operating System
2026-12-23T04:50:59.7109886Z Ubuntu
2026-12-23T04:50:59.7110418Z 26.04.1
2026-12-23T04:50:59.7110842Z LTS
2026-12-23T04:50:59.7111292Z ##[endgroup]
2026-12-23T04:50:59.7111753Z ##[group]Runner Image
2026-12-23T04:50:59.7112236Z Image: ubuntu-26.04
2026-12-23T04:50:59.7113104Z Version: 20261214.36.1
2026-12-23T04:50:59.7114129Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T04:50:59.7115382Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T04:50:59.7116180Z ##[endgroup]
2026-12-23T04:50:59.7117172Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T04:50:59.7119115Z Contents: read
2026-12-23T04:50:59.7119702Z Metadata: read
2026-12-23T04:50:59.7120160Z ##[endgroup]
2026-12-23T04:50:59.7121986Z Secret source: Actions
2026-12-23T04:50:59.7122780Z Cache mode: write
2026-12-23T04:50:59.7123424Z Prepare workflow directory
2026-12-23T04:50:59.7386311Z Prepare all required actions
2026-12-23T04:50:59.7446945Z Getting action download info
2026-12-23T04:51:00.2054492Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T04:51:00.3097778Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T04:51:00.4620371Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T04:51:00.7007121Z Complete job name: dashboard
2026-12-23T04:51:00.8023924Z ##[group]Run actions/checkout@v4
2026-12-23T04:51:00.8025009Z with:
2026-12-23T04:51:00.8025667Z   persist-credentials: false
2026-12-23T04:51:00.8026495Z   repository: babis96/QA-Workstation-
2026-12-23T04:51:00.8033360Z   token: ***
2026-12-23T04:51:00.8034014Z   ssh-strict: true
2026-12-23T04:51:00.8034690Z   ssh-user: git
2026-12-23T04:51:00.8035343Z   clean: true
2026-12-23T04:51:00.8036031Z   sparse-checkout-cone-mode: true
2026-12-23T04:51:00.8036859Z   fetch-depth: 1
2026-12-23T04:51:00.8037735Z   fetch-tags: false
2026-12-23T04:51:00.8038438Z   show-progress: true
2026-12-23T04:51:00.8039122Z   lfs: false
2026-12-23T04:51:00.8039748Z   submodules: false
2026-12-23T04:51:00.8040444Z   set-safe-directory: true
2026-12-23T04:51:00.8041229Z   allow-unsafe-pr-checkout: false
2026-12-23T04:51:00.8042263Z ##[endgroup]
2026-12-23T04:51:00.9010640Z Syncing repository: babis96/QA-Workstation-
2026-12-23T04:51:00.9014332Z ##[group]Getting Git version info
2026-12-23T04:51:00.9016471Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:51:00.9019368Z [command]/usr/bin/git version
2026-12-23T04:51:00.9020622Z git version 2.56.1
2026-12-23T04:51:00.9041233Z ##[endgroup]
2026-12-23T04:51:00.9062858Z Temporarily overriding HOME='/home/runner/work/_temp/ab55ffc8-42e8-4b22-b1f1-d05c1d1d47c9' before making global git config changes
2026-12-23T04:51:00.9066189Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:51:00.9069317Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:51:00.9133943Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:51:00.9138096Z ##[group]Initializing the repository
2026-12-23T04:51:00.9143027Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:51:00.9355382Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T04:51:00.9358389Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T04:51:00.9360984Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T04:51:00.9363017Z hint: call:
2026-12-23T04:51:00.9364680Z hint:
2026-12-23T04:51:00.9367543Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T04:51:00.9368987Z hint:
2026-12-23T04:51:00.9370498Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T04:51:00.9372560Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T04:51:00.9375081Z hint:
2026-12-23T04:51:00.9376218Z hint: 	git branch -m <name>
2026-12-23T04:51:00.9377548Z hint:
2026-12-23T04:51:00.9379096Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T04:51:00.9380976Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T04:51:00.9383900Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T04:51:00.9481601Z ##[endgroup]
2026-12-23T04:51:00.9483372Z ##[group]Disabling automatic garbage collection
2026-12-23T04:51:00.9484843Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T04:51:00.9511018Z ##[endgroup]
2026-12-23T04:51:00.9512675Z ##[group]Setting up auth
2026-12-23T04:51:00.9516448Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:51:00.9569568Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:51:00.9946744Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:51:00.9978602Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:51:01.0224813Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:51:01.0257209Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:51:01.0505258Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T04:51:01.0541465Z ##[endgroup]
2026-12-23T04:51:01.0548873Z ##[group]Fetching the repository
2026-12-23T04:51:01.0551522Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +03bfeaebe2d47b377ca00d7323e1b8fe9635ef31:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:51:01.4512214Z From https://github.com/babis96/QA-Workstation-
2026-12-23T04:51:01.4515738Z  * [new ref]         03bfeaebe2d47b377ca00d7323e1b8fe9635ef31 -> origin/design/qa-competitive-advantage
2026-12-23T04:51:01.4522591Z ##[endgroup]
2026-12-23T04:51:01.4524347Z ##[group]Determining the checkout info
2026-12-23T04:51:01.4525707Z ##[endgroup]
2026-12-23T04:51:01.4528264Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T04:51:01.4579930Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T04:51:01.4609764Z ##[group]Checking out the ref
2026-12-23T04:51:01.4614864Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:51:01.4882158Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T04:51:01.4892442Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T04:51:01.4898492Z ##[endgroup]
2026-12-23T04:51:01.4941779Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T04:51:01.4966615Z 03bfeaebe2d47b377ca00d7323e1b8fe9635ef31
2026-12-23T04:51:01.4976305Z ##[group]Removing auth
2026-12-23T04:51:01.4980414Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:51:01.5009843Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:51:01.5257873Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:51:01.5279204Z http.https://github.com/.extraheader
2026-12-23T04:51:01.5285401Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T04:51:01.5318765Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:51:01.5559343Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:51:01.5586663Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:51:01.5826241Z ##[endgroup]
2026-12-23T04:51:01.6184946Z ##[group]Run actions/setup-node@v4
2026-12-23T04:51:01.6185844Z with:
2026-12-23T04:51:01.6186518Z   node-version: 22
2026-12-23T04:51:01.6187259Z   always-auth: false
2026-12-23T04:51:01.6188132Z   check-latest: false
2026-12-23T04:51:01.6194379Z   token: ***
2026-12-23T04:51:01.6195088Z ##[endgroup]
2026-12-23T04:51:01.7429311Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T04:51:01.7432454Z (node:2196) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:51:01.7434663Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:51:01.7436508Z ##[group]Environment details
2026-12-23T04:51:02.6551146Z node: v22.24.0
2026-12-23T04:51:02.6551832Z npm: 10.9.9
2026-12-23T04:51:02.6552399Z yarn: 1.22.22
2026-12-23T04:51:02.6553383Z ##[endgroup]
2026-12-23T04:51:02.6692127Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T04:51:02.6692790Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T04:51:02.6738182Z shell: /usr/bin/bash -e {0}
2026-12-23T04:51:02.6738585Z ##[endgroup]
2026-12-23T04:51:02.7210747Z TAP version 13
2026-12-23T04:51:02.9309232Z # Subtest: missing approval never reports coverage
2026-12-23T04:51:02.9314869Z ok 1 - missing approval never reports coverage
2026-12-23T04:51:02.9316722Z   ---
2026-12-23T04:51:02.9317487Z   duration_ms: 38.037386
2026-12-23T04:51:02.9318055Z   type: 'test'
2026-12-23T04:51:02.9318555Z   ...
2026-12-23T04:51:02.9321422Z # Subtest: approved scope retains missing requirements
2026-12-23T04:51:02.9323359Z ok 2 - approved scope retains missing requirements
2026-12-23T04:51:02.9324076Z   ---
2026-12-23T04:51:02.9335616Z   duration_ms: 36.018026
2026-12-23T04:51:02.9336131Z   type: 'test'
2026-12-23T04:51:02.9336608Z   ...
2026-12-23T04:51:02.9337221Z # Subtest: wrong run fails closed
2026-12-23T04:51:02.9338220Z ok 3 - wrong run fails closed
2026-12-23T04:51:02.9338698Z   ---
2026-12-23T04:51:02.9339155Z   duration_ms: 33.232206
2026-12-23T04:51:02.9339651Z   type: 'test'
2026-12-23T04:51:02.9340099Z   ...
2026-12-23T04:51:02.9340700Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:51:02.9341440Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:51:02.9342001Z   ---
2026-12-23T04:51:02.9342425Z   duration_ms: 36.861356
2026-12-23T04:51:02.9342892Z   type: 'test'
2026-12-23T04:51:02.9343322Z   ...
2026-12-23T04:51:02.9343822Z # Subtest: out of scope fails closed
2026-12-23T04:51:02.9344461Z ok 5 - out of scope fails closed
2026-12-23T04:51:02.9344946Z   ---
2026-12-23T04:51:02.9345378Z   duration_ms: 32.970798
2026-12-23T04:51:02.9345799Z   type: 'test'
2026-12-23T04:51:02.9346127Z   ...
2026-12-23T04:51:02.9438975Z 1..5
2026-12-23T04:51:02.9439820Z # tests 5
2026-12-23T04:51:02.9440911Z # suites 0
2026-12-23T04:51:02.9441503Z # pass 5
2026-12-23T04:51:02.9442060Z # fail 0
2026-12-23T04:51:02.9442606Z # cancelled 0
2026-12-23T04:51:02.9443150Z # skipped 0
2026-12-23T04:51:02.9443670Z # todo 0
2026-12-23T04:51:02.9444347Z # duration_ms 233.476566
2026-12-23T04:51:03.0141658Z ##[group]Run npm ci --ignore-scripts
2026-12-23T04:51:03.0142136Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T04:51:03.0178438Z shell: /usr/bin/bash -e {0}
2026-12-23T04:51:03.0178806Z ##[endgroup]
2026-12-23T04:51:04.4283668Z 
2026-12-23T04:51:04.4284807Z added 5 packages, and audited 6 packages in 1s
2026-12-23T04:51:04.4290080Z 
2026-12-23T04:51:04.4290837Z found 0 vulnerabilities
2026-12-23T04:51:04.4972970Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T04:51:04.4973446Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T04:51:04.5011627Z shell: /usr/bin/bash -e {0}
2026-12-23T04:51:04.5011929Z ##[endgroup]
2026-12-23T04:51:05.1659723Z Installing dependencies...
2026-12-23T04:51:05.2049587Z Switching to root user to install dependencies...
2026-12-23T04:51:05.2914942Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:51:05.3244393Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T04:51:05.3479975Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T04:51:05.3529583Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T04:51:05.3634325Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T04:51:05.3915673Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T04:51:05.4481346Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T04:51:05.4610467Z Get:16 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T04:51:05.5219384Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T04:51:05.5703388Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T04:51:05.7201986Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T04:51:05.7799542Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T04:51:05.9180193Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T04:51:05.9499282Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T04:51:05.9579983Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T04:51:05.9739383Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T04:51:05.9785224Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T04:51:06.0543584Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T04:51:06.1463724Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T04:51:06.1962561Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T04:51:06.2545337Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T04:51:06.2568956Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T04:51:06.2589029Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T04:51:09.6007834Z Fetched 6229 kB in 1s (6148 kB/s)
2026-12-23T04:51:10.3266828Z Reading package lists...
2026-12-23T04:51:10.3509462Z Reading package lists...
2026-12-23T04:51:10.5539373Z Building dependency tree...
2026-12-23T04:51:10.5546104Z Reading state information...
2026-12-23T04:51:10.5939978Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T04:51:10.5940500Z libasound2t64 set to manually installed.
2026-12-23T04:51:10.5941017Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:51:10.5941522Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T04:51:10.5942000Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:51:10.5942438Z libatk1.0-0t64 set to manually installed.
2026-12-23T04:51:10.5942897Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:51:10.5943920Z libatspi2.0-0t64 set to manually installed.
2026-12-23T04:51:10.5944380Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T04:51:10.5944685Z libcairo2 set to manually installed.
2026-12-23T04:51:10.5945021Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T04:51:10.5945360Z libcups2t64 set to manually installed.
2026-12-23T04:51:10.5945695Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T04:51:10.5946020Z libdbus-1-3 set to manually installed.
2026-12-23T04:51:10.5946366Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T04:51:10.5946687Z libdrm2 set to manually installed.
2026-12-23T04:51:10.5947010Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T04:51:10.5947542Z libgbm1 set to manually installed.
2026-12-23T04:51:10.5947936Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T04:51:10.5948272Z libglib2.0-0t64 set to manually installed.
2026-12-23T04:51:10.5948907Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T04:51:10.5949224Z libnspr4 set to manually installed.
2026-12-23T04:51:10.5949536Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T04:51:10.5949830Z libnss3 set to manually installed.
2026-12-23T04:51:10.5950155Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T04:51:10.5950468Z libx11-6 set to manually installed.
2026-12-23T04:51:10.5950767Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T04:51:10.5951055Z libxcb1 set to manually installed.
2026-12-23T04:51:10.5951375Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T04:51:10.5951699Z libxcomposite1 set to manually installed.
2026-12-23T04:51:10.5952008Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T04:51:10.5952311Z libxdamage1 set to manually installed.
2026-12-23T04:51:10.5952615Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T04:51:10.5952923Z libxext6 set to manually installed.
2026-12-23T04:51:10.5953230Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T04:51:10.5953536Z libxfixes3 set to manually installed.
2026-12-23T04:51:10.5953848Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T04:51:10.5954163Z libxkbcommon0 set to manually installed.
2026-12-23T04:51:10.5954483Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T04:51:10.5954780Z libxrandr2 set to manually installed.
2026-12-23T04:51:10.5955088Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T04:51:10.5955471Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T04:51:10.5955876Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T04:51:10.5956198Z libfontconfig1 set to manually installed.
2026-12-23T04:51:10.5956542Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T04:51:10.5956877Z libfreetype6 set to manually installed.
2026-12-23T04:51:10.5957226Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T04:51:10.5957733Z fonts-liberation set to manually installed.
2026-12-23T04:51:10.6623836Z Solving dependencies...
2026-12-23T04:51:10.7573464Z The following additional packages will be installed:
2026-12-23T04:51:10.7580586Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T04:51:10.7588027Z Recommended packages:
2026-12-23T04:51:10.7588390Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T04:51:10.7816306Z The following NEW packages will be installed:
2026-12-23T04:51:10.7816832Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T04:51:10.7825095Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T04:51:10.7825580Z   xfonts-utils
2026-12-23T04:51:10.7830999Z The following packages will be upgraded:
2026-12-23T04:51:10.7835717Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T04:51:10.8046534Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:51:10.8047073Z Need to get 22.2 MB of archives.
2026-12-23T04:51:10.8047779Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T04:51:10.8048405Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:51:10.8254097Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T04:51:10.8499614Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T04:51:10.8791917Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T04:51:10.8821954Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T04:51:10.9063989Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T04:51:10.9483015Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T04:51:10.9497046Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T04:51:10.9515494Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T04:51:10.9545079Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T04:51:10.9590579Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T04:51:10.9612085Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T04:51:10.9649162Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T04:51:11.2856635Z Fetched 22.2 MB in 0s (127 MB/s)
2026-12-23T04:51:11.4292471Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T04:51:11.4504519Z (Reading database ... 
2026-12-23T04:51:11.4504908Z (Reading database ... 5%
2026-12-23T04:51:11.4505274Z (Reading database ... 10%
2026-12-23T04:51:11.4505597Z (Reading database ... 15%
2026-12-23T04:51:11.4505895Z (Reading database ... 20%
2026-12-23T04:51:11.4506196Z (Reading database ... 25%
2026-12-23T04:51:11.4506506Z (Reading database ... 30%
2026-12-23T04:51:11.4506806Z (Reading database ... 35%
2026-12-23T04:51:11.4507102Z (Reading database ... 40%
2026-12-23T04:51:11.4507547Z (Reading database ... 45%
2026-12-23T04:51:11.4507790Z (Reading database ... 50%
2026-12-23T04:51:11.6223794Z (Reading database ... 55%
2026-12-23T04:51:11.8202527Z (Reading database ... 60%
2026-12-23T04:51:11.8431273Z (Reading database ... 65%
2026-12-23T04:51:11.9477871Z (Reading database ... 70%
2026-12-23T04:51:11.9789524Z (Reading database ... 75%
2026-12-23T04:51:12.0649735Z (Reading database ... 80%
2026-12-23T04:51:12.2607539Z (Reading database ... 85%
2026-12-23T04:51:12.4679852Z (Reading database ... 90%
2026-12-23T04:51:12.6236991Z (Reading database ... 95%
2026-12-23T04:51:12.6237504Z (Reading database ... 100%
2026-12-23T04:51:12.6238183Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T04:51:12.6282954Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T04:51:12.6458940Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:51:12.7527000Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T04:51:12.7654065Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T04:51:12.7659971Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:51:13.0648680Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T04:51:13.0777201Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T04:51:13.0783545Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:51:13.0992239Z Selecting previously unselected package fonts-unifont.
2026-12-23T04:51:13.1119400Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T04:51:13.1127252Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:51:13.3133499Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T04:51:13.3263904Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T04:51:13.3403751Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:51:13.8765245Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:51:13.8792780Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:51:13.9309468Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:51:13.9330589Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:51:13.9716339Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:51:13.9737808Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:51:14.0024872Z Selecting previously unselected package xfonts-encodings.
2026-12-23T04:51:14.0155248Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T04:51:14.0163458Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:51:14.1826785Z Selecting previously unselected package xfonts-utils.
2026-12-23T04:51:14.1956367Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T04:51:14.1962979Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:51:14.2278008Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T04:51:14.2406174Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T04:51:14.2413125Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:51:14.2842257Z Selecting previously unselected package xfonts-scalable.
2026-12-23T04:51:14.2971078Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T04:51:14.2979018Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:51:14.3639426Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:51:14.3854494Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:51:14.3999594Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:51:14.4108057Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:51:14.4223837Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:51:14.4281540Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:51:14.4351513Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T04:51:14.4373159Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:51:14.4393439Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:51:14.4417978Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:51:14.4437008Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:51:14.4505650Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:51:14.4985179Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:51:14.6517403Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:51:14.9950814Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:51:14.9971264Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:51:14.9983267Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:51:16.0437146Z 
2026-12-23T04:51:16.0437953Z Running kernel seems to be up-to-date.
2026-12-23T04:51:16.0438258Z 
2026-12-23T04:51:16.0438769Z Restarting services...
2026-12-23T04:51:16.0531409Z 
2026-12-23T04:51:16.0531961Z Service restarts being deferred:
2026-12-23T04:51:16.0535567Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:51:16.0535875Z 
2026-12-23T04:51:16.0537053Z No containers need to be restarted.
2026-12-23T04:51:16.0537386Z 
2026-12-23T04:51:16.0537661Z No user sessions are running outdated binaries.
2026-12-23T04:51:16.0537925Z 
2026-12-23T04:51:16.0538224Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:51:17.1710602Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T04:51:17.5063139Z |                                                                                |   0% of 207.9 MiB
2026-12-23T04:51:17.6650099Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T04:51:17.8169730Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T04:51:18.0318597Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T04:51:18.2159781Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T04:51:18.4097988Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T04:51:18.5535306Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T04:51:18.6883188Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T04:51:18.8077964Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T04:51:18.9305259Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T04:51:19.0446579Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T04:51:21.1463540Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T04:51:21.1467089Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T04:51:21.4551209Z |                                                                                |   0% of 2.2 MiB
2026-12-23T04:51:21.4666562Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T04:51:21.4707551Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T04:51:21.4737990Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T04:51:21.4756268Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T04:51:21.4783199Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T04:51:21.4788816Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T04:51:21.4804780Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T04:51:21.4813921Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T04:51:21.4822813Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T04:51:21.4829423Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T04:51:21.5318378Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T04:51:21.5322347Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T04:51:21.8728368Z |                                                                                |   0% of 131.6 MiB
2026-12-23T04:51:21.9933460Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T04:51:22.0885864Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T04:51:22.1566534Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T04:51:22.2390912Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T04:51:22.3169301Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T04:51:22.3923364Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T04:51:22.4845251Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T04:51:22.5631932Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T04:51:22.6396190Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T04:51:22.7140108Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T04:51:24.2739292Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T04:51:24.3008177Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T04:51:24.3008801Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T04:51:24.3053846Z shell: /usr/bin/bash -e {0}
2026-12-23T04:51:24.3054198Z ##[endgroup]
2026-12-23T04:51:24.3300526Z Reading package lists...
2026-12-23T04:51:24.5667385Z Building dependency tree...
2026-12-23T04:51:24.5674780Z Reading state information...
2026-12-23T04:51:24.6901517Z Solving dependencies...
2026-12-23T04:51:24.7879835Z The following additional packages will be installed:
2026-12-23T04:51:24.7887402Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T04:51:24.7893863Z Suggested packages:
2026-12-23T04:51:24.7894421Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T04:51:24.7895027Z   fonts-arphic-uming fonts-nanum
2026-12-23T04:51:24.8069887Z The following NEW packages will be installed:
2026-12-23T04:51:24.8075108Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T04:51:24.8269974Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:51:24.8270566Z Need to get 3607 kB of archives.
2026-12-23T04:51:24.8271097Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T04:51:24.8271704Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:51:24.8516175Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T04:51:25.0021537Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T04:51:25.0153154Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T04:51:25.1081601Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T04:51:25.3870851Z Fetched 3607 kB in 0s (11.6 MB/s)
2026-12-23T04:51:25.4348643Z Selecting previously unselected package poppler-data.
2026-12-23T04:51:25.4401994Z (Reading database ... 
2026-12-23T04:51:25.4402375Z (Reading database ... 5%
2026-12-23T04:51:25.4402805Z (Reading database ... 10%
2026-12-23T04:51:25.4403521Z (Reading database ... 15%
2026-12-23T04:51:25.4403925Z (Reading database ... 20%
2026-12-23T04:51:25.4404302Z (Reading database ... 25%
2026-12-23T04:51:25.4404665Z (Reading database ... 30%
2026-12-23T04:51:25.4405039Z (Reading database ... 35%
2026-12-23T04:51:25.4405372Z (Reading database ... 40%
2026-12-23T04:51:25.4405699Z (Reading database ... 45%
2026-12-23T04:51:25.4406033Z (Reading database ... 50%
2026-12-23T04:51:25.4435602Z (Reading database ... 55%
2026-12-23T04:51:25.4554526Z (Reading database ... 60%
2026-12-23T04:51:25.4577689Z (Reading database ... 65%
2026-12-23T04:51:25.4598111Z (Reading database ... 70%
2026-12-23T04:51:25.4620619Z (Reading database ... 75%
2026-12-23T04:51:25.4684056Z (Reading database ... 80%
2026-12-23T04:51:25.4851161Z (Reading database ... 85%
2026-12-23T04:51:25.5077657Z (Reading database ... 90%
2026-12-23T04:51:25.5200365Z (Reading database ... 95%
2026-12-23T04:51:25.5200764Z (Reading database ... 100%
2026-12-23T04:51:25.5201161Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T04:51:25.5254717Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T04:51:25.5263730Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T04:51:25.8172953Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T04:51:25.8304173Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T04:51:25.8317698Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:51:25.8552460Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T04:51:25.8680104Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:51:25.8688430Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:51:26.0005473Z Selecting previously unselected package poppler-utils.
2026-12-23T04:51:26.0133009Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:51:26.0139041Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:51:26.0688320Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:51:26.0815994Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T04:51:26.0882814Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:51:26.0900017Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:51:26.0926726Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:51:26.1052510Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:51:26.1069810Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:51:26.1083459Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:51:26.6009934Z 
2026-12-23T04:51:26.6010644Z Running kernel seems to be up-to-date.
2026-12-23T04:51:26.6010961Z 
2026-12-23T04:51:26.6011087Z Restarting services...
2026-12-23T04:51:26.6092188Z 
2026-12-23T04:51:26.6092819Z Service restarts being deferred:
2026-12-23T04:51:26.6093615Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:51:26.6093920Z 
2026-12-23T04:51:26.6094263Z No containers need to be restarted.
2026-12-23T04:51:26.6094492Z 
2026-12-23T04:51:26.6094776Z No user sessions are running outdated binaries.
2026-12-23T04:51:26.6095045Z 
2026-12-23T04:51:26.6095539Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:51:27.8503427Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T04:51:27.8503926Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T04:51:27.8536930Z shell: /usr/bin/bash -e {0}
2026-12-23T04:51:27.8537145Z env:
2026-12-23T04:51:27.8537568Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T04:51:27.8537853Z ##[endgroup]
2026-12-23T04:51:27.8924690Z TAP version 13
2026-12-23T04:51:28.6095120Z # Subtest: Chromium renders approved coverage
2026-12-23T04:51:28.6099586Z ok 1 - Chromium renders approved coverage
2026-12-23T04:51:28.6100094Z   ---
2026-12-23T04:51:28.6100381Z   duration_ms: 310.794435
2026-12-23T04:51:28.6100755Z   type: 'test'
2026-12-23T04:51:28.6101012Z   ...
2026-12-23T04:51:28.9009412Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:51:28.9013130Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:51:28.9013535Z   ---
2026-12-23T04:51:28.9013918Z   duration_ms: 222.466821
2026-12-23T04:51:28.9015037Z   type: 'test'
2026-12-23T04:51:28.9015289Z   ...
2026-12-23T04:51:28.9016148Z # Subtest: financial report rejects foreign site
2026-12-23T04:51:28.9019355Z ok 3 - financial report rejects foreign site
2026-12-23T04:51:28.9019719Z   ---
2026-12-23T04:51:28.9019969Z   duration_ms: 36.156371
2026-12-23T04:51:28.9020266Z   type: 'test'
2026-12-23T04:51:28.9020520Z   ...
2026-12-23T04:51:30.5792554Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T04:51:30.5793292Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T04:51:30.5793746Z   ---
2026-12-23T04:51:30.5794018Z   duration_ms: 791.510159
2026-12-23T04:51:30.5794339Z   type: 'test'
2026-12-23T04:51:30.5794609Z   ...
2026-12-23T04:51:30.5798302Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:51:30.5799152Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:51:30.5799807Z   ---
2026-12-23T04:51:30.5800102Z   duration_ms: 919.091377
2026-12-23T04:51:30.5800422Z   type: 'test'
2026-12-23T04:51:30.5800680Z   ...
2026-12-23T04:51:31.6088677Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:51:31.6089641Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:51:31.6090197Z   ---
2026-12-23T04:51:31.6090495Z   duration_ms: 1065.835204
2026-12-23T04:51:31.6090874Z   type: 'test'
2026-12-23T04:51:31.6091220Z   ...
2026-12-23T04:51:31.6281580Z 1..6
2026-12-23T04:51:31.6281883Z # tests 6
2026-12-23T04:51:31.6282074Z # suites 0
2026-12-23T04:51:31.6288015Z # pass 6
2026-12-23T04:51:31.6288325Z # fail 0
2026-12-23T04:51:31.6288584Z # cancelled 0
2026-12-23T04:51:31.6288864Z # skipped 0
2026-12-23T04:51:31.6289121Z # todo 0
2026-12-23T04:51:31.6289410Z # duration_ms 3744.760042
2026-12-23T04:51:31.6383548Z ##[group]Run actions/upload-artifact@v4
2026-12-23T04:51:31.6383790Z with:
2026-12-23T04:51:31.6383984Z   name: synthetic-financial-visual-proof
2026-12-23T04:51:31.6384239Z   path: /tmp/competitive-financial*
2026-12-23T04:51:31.6384457Z   retention-days: 1
2026-12-23T04:51:31.6384663Z   if-no-files-found: error
2026-12-23T04:51:31.6384859Z   compression-level: 6
2026-12-23T04:51:31.6385045Z   overwrite: false
2026-12-23T04:51:31.6385224Z   include-hidden-files: false
2026-12-23T04:51:31.6385433Z ##[endgroup]
2026-12-23T04:51:31.7844869Z (node:3529) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:51:31.7845885Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:51:31.7938462Z With the provided path, there will be 5 files uploaded
2026-12-23T04:51:31.7948656Z Artifact name is valid!
2026-12-23T04:51:31.7949111Z Root directory input is valid!
2026-12-23T04:51:32.1578915Z Beginning upload of artifact content to blob storage
2026-12-23T04:51:32.1890134Z (node:3529) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T04:51:32.7314278Z Uploaded bytes 413337
2026-12-23T04:51:32.8175022Z Finished uploading artifact content to blob storage!
2026-12-23T04:51:32.8175968Z SHA256 digest of uploaded artifact zip is 631d5d14d03500ea8f2a994e0692c44f2973e201536a355dbf78c3fa34921145
2026-12-23T04:51:32.8176700Z Finalizing artifact upload
2026-12-23T04:51:33.1989972Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17627909759
2026-12-23T04:51:33.1991154Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 413337 bytes. Artifact ID is 17627909759
2026-12-23T04:51:33.1996377Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51250634319/artifacts/17627909759
2026-12-23T04:51:33.2127254Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T04:51:33.2127889Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T04:51:33.2160754Z shell: /usr/bin/bash -e {0}
2026-12-23T04:51:33.2160989Z ##[endgroup]
2026-12-23T04:51:33.2547506Z TAP version 13
2026-12-23T04:51:33.6047848Z # (node:3549) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:51:33.6049385Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:51:36.1194202Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:51:36.1200070Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:51:36.1200594Z   ---
2026-12-23T04:51:36.1201138Z   duration_ms: 2511.992233
2026-12-23T04:51:36.1201460Z   type: 'test'
2026-12-23T04:51:36.1201723Z   ...
2026-12-23T04:51:37.8276721Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:51:37.8277815Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T04:51:37.8278279Z   ---
2026-12-23T04:51:37.8278503Z   duration_ms: 1706.459575
2026-12-23T04:51:37.8279131Z   type: 'test'
2026-12-23T04:51:37.8279330Z   ...
2026-12-23T04:51:37.9599667Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T04:51:37.9600648Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T04:51:37.9601028Z   ---
2026-12-23T04:51:37.9601291Z   duration_ms: 138.395721
2026-12-23T04:51:37.9601562Z   type: 'test'
2026-12-23T04:51:37.9601750Z   ...
2026-12-23T04:51:38.1084369Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T04:51:38.1091935Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T04:51:38.1092355Z   ---
2026-12-23T04:51:38.1092611Z   duration_ms: 148.359325
2026-12-23T04:51:38.1092903Z   type: 'test'
2026-12-23T04:51:38.1093083Z   ...
2026-12-23T04:51:38.3781659Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T04:51:38.3782312Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T04:51:38.3782745Z   ---
2026-12-23T04:51:38.3783029Z   duration_ms: 269.631664
2026-12-23T04:51:38.3783325Z   type: 'test'
2026-12-23T04:51:38.3783587Z   ...
2026-12-23T04:51:38.6204789Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T04:51:38.6205808Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T04:51:38.6206282Z   ---
2026-12-23T04:51:38.6206484Z   duration_ms: 242.195077
2026-12-23T04:51:38.6206708Z   type: 'test'
2026-12-23T04:51:38.6206893Z   ...
2026-12-23T04:51:38.7430342Z # Subtest: Chromium adapter generic unknown
2026-12-23T04:51:38.7431086Z ok 7 - Chromium adapter generic unknown
2026-12-23T04:51:38.7431443Z   ---
2026-12-23T04:51:38.7431744Z   duration_ms: 121.168652
2026-12-23T04:51:38.7432131Z   type: 'test'
2026-12-23T04:51:38.7432415Z   ...
2026-12-23T04:51:38.8684943Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T04:51:38.8685590Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T04:51:38.8699076Z   ---
2026-12-23T04:51:38.8699384Z   duration_ms: 126.318597
2026-12-23T04:51:38.8699794Z   type: 'test'
2026-12-23T04:51:38.8711904Z   ...
2026-12-23T04:51:39.0264658Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T04:51:39.0265950Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T04:51:39.0266373Z   ---
2026-12-23T04:51:39.0266706Z   duration_ms: 158.175758
2026-12-23T04:51:39.0267192Z   type: 'test'
2026-12-23T04:51:39.0267566Z   ...
2026-12-23T04:51:39.2269643Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T04:51:39.2270500Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T04:51:39.2270954Z   ---
2026-12-23T04:51:39.2271238Z   duration_ms: 200.31082
2026-12-23T04:51:39.2271552Z   type: 'test'
2026-12-23T04:51:39.2271811Z   ...
2026-12-23T04:51:39.3804979Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T04:51:39.3805612Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T04:51:39.3805930Z   ---
2026-12-23T04:51:39.3806133Z   duration_ms: 153.362949
2026-12-23T04:51:39.3806365Z   type: 'test'
2026-12-23T04:51:39.3806568Z   ...
2026-12-23T04:51:39.5280930Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T04:51:39.5282264Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T04:51:39.5283077Z   ---
2026-12-23T04:51:39.5283454Z   duration_ms: 147.592046
2026-12-23T04:51:39.5283772Z   type: 'test'
2026-12-23T04:51:39.5284030Z   ...
2026-12-23T04:51:39.6898846Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T04:51:39.6900017Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T04:51:39.6900720Z   ---
2026-12-23T04:51:39.6901189Z   duration_ms: 156.381192
2026-12-23T04:51:39.6901698Z   type: 'test'
2026-12-23T04:51:39.6902175Z   ...
2026-12-23T04:51:39.6903007Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T04:51:39.6903988Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T04:51:39.6904699Z   ---
2026-12-23T04:51:39.6905148Z   duration_ms: 0.649794
2026-12-23T04:51:39.6906050Z   type: 'test'
2026-12-23T04:51:39.6906517Z   ...
2026-12-23T04:51:39.6907219Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T04:51:39.6908292Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T04:51:39.6908937Z   ---
2026-12-23T04:51:39.6909397Z   duration_ms: 0.164547
2026-12-23T04:51:39.6909899Z   type: 'test'
2026-12-23T04:51:39.6910334Z   ...
2026-12-23T04:51:39.6910888Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T04:51:39.6911516Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T04:51:39.6911923Z   ---
2026-12-23T04:51:39.6912192Z   duration_ms: 0.142531
2026-12-23T04:51:39.6912502Z   type: 'test'
2026-12-23T04:51:39.6912777Z   ...
2026-12-23T04:51:39.6913296Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T04:51:39.6914042Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T04:51:39.6914572Z   ---
2026-12-23T04:51:39.6914822Z   duration_ms: 0.494663
2026-12-23T04:51:39.6915119Z   type: 'test'
2026-12-23T04:51:39.6915389Z   ...
2026-12-23T04:51:39.6922212Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T04:51:39.6923164Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T04:51:39.6924009Z   ---
2026-12-23T04:51:39.6924515Z   duration_ms: 0.104319
2026-12-23T04:51:39.6925005Z   type: 'test'
2026-12-23T04:51:39.6925456Z   ...
2026-12-23T04:51:39.6925949Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T04:51:39.6926495Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T04:51:39.6926907Z   ---
2026-12-23T04:51:39.6927225Z   duration_ms: 0.132204
2026-12-23T04:51:39.6927782Z   type: 'test'
2026-12-23T04:51:39.6928039Z   ...
2026-12-23T04:51:41.9039317Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:51:41.9040437Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:51:41.9041362Z   ---
2026-12-23T04:51:41.9041808Z   duration_ms: 2214.115141
2026-12-23T04:51:41.9042067Z   type: 'test'
2026-12-23T04:51:41.9042263Z   ...
2026-12-23T04:51:44.2053389Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:51:44.2054618Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:51:44.2055414Z   ---
2026-12-23T04:51:44.2055819Z   duration_ms: 2301.576546
2026-12-23T04:51:44.2056268Z   type: 'test'
2026-12-23T04:51:44.2056653Z   ...
2026-12-23T04:51:44.2057406Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T04:51:44.2058577Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T04:51:44.2058925Z   ---
2026-12-23T04:51:44.2059114Z   duration_ms: 0.542906
2026-12-23T04:51:44.2059322Z   type: 'test'
2026-12-23T04:51:44.2059529Z   ...
2026-12-23T04:51:46.3961735Z # Subtest: functional guarded platform fixture generic
2026-12-23T04:51:46.3962423Z ok 23 - functional guarded platform fixture generic
2026-12-23T04:51:46.3962820Z   ---
2026-12-23T04:51:46.3963773Z   duration_ms: 2190.500042
2026-12-23T04:51:46.3964084Z   type: 'test'
2026-12-23T04:51:46.3964346Z   ...
2026-12-23T04:51:48.6184713Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T04:51:48.6185483Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T04:51:48.6186119Z   ---
2026-12-23T04:51:48.6186386Z   duration_ms: 2222.197828
2026-12-23T04:51:48.6186703Z   type: 'test'
2026-12-23T04:51:48.6186955Z   ...
2026-12-23T04:51:50.9295832Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T04:51:50.9296615Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T04:51:50.9297115Z   ---
2026-12-23T04:51:50.9297613Z   duration_ms: 2310.909854
2026-12-23T04:51:50.9298075Z   type: 'test'
2026-12-23T04:51:50.9298426Z   ...
2026-12-23T04:51:53.1869910Z # Subtest: functional guarded platform fixture Magento
2026-12-23T04:51:53.1872235Z ok 26 - functional guarded platform fixture Magento
2026-12-23T04:51:53.1898446Z   ---
2026-12-23T04:51:53.1898676Z   duration_ms: 2257.533621
2026-12-23T04:51:53.1898910Z   type: 'test'
2026-12-23T04:51:53.1899104Z   ...
2026-12-23T04:51:55.4515437Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T04:51:55.4538365Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T04:51:55.4539124Z   ---
2026-12-23T04:51:55.4539616Z   duration_ms: 2259.808821
2026-12-23T04:51:55.4540020Z   type: 'test'
2026-12-23T04:51:55.4540403Z   ...
2026-12-23T04:51:55.4540900Z # Subtest: financial threshold boundaries after discount
2026-12-23T04:51:55.4541637Z ok 28 - financial threshold boundaries after discount
2026-12-23T04:51:55.4542113Z   ---
2026-12-23T04:51:55.4542486Z   duration_ms: 0.565711
2026-12-23T04:51:55.4542873Z   type: 'test'
2026-12-23T04:51:55.4543263Z   ...
2026-12-23T04:51:55.4543883Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:51:55.4544681Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:51:55.4545226Z   ---
2026-12-23T04:51:55.4545612Z   duration_ms: 0.263757
2026-12-23T04:51:55.4546006Z   type: 'test'
2026-12-23T04:51:55.4546387Z   ...
2026-12-23T04:51:55.4546940Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T04:51:55.4547941Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T04:51:55.4548470Z   ---
2026-12-23T04:51:55.4548850Z   duration_ms: 0.27269
2026-12-23T04:51:55.4549234Z   type: 'test'
2026-12-23T04:51:55.4549614Z   ...
2026-12-23T04:51:55.4550159Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T04:51:55.4550920Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T04:51:55.4551418Z   ---
2026-12-23T04:51:55.4551797Z   duration_ms: 0.130066
2026-12-23T04:51:55.4552183Z   type: 'test'
2026-12-23T04:51:55.4552566Z   ...
2026-12-23T04:51:55.7906888Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:51:55.7908247Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:51:55.7908941Z   ---
2026-12-23T04:51:55.7909445Z   duration_ms: 342.210809
2026-12-23T04:51:55.7909718Z   type: 'test'
2026-12-23T04:51:55.7909907Z   ...
2026-12-23T04:51:57.1784177Z # Subtest: guarded selector recovery approved
2026-12-23T04:51:57.1786010Z ok 33 - guarded selector recovery approved
2026-12-23T04:51:57.1786623Z   ---
2026-12-23T04:51:57.1787208Z   duration_ms: 1387.532378
2026-12-23T04:51:57.1787876Z   type: 'test'
2026-12-23T04:51:57.1788278Z   ...
2026-12-23T04:51:58.3180504Z # Subtest: guarded selector recovery missing
2026-12-23T04:51:58.3181284Z ok 34 - guarded selector recovery missing
2026-12-23T04:51:58.3181833Z   ---
2026-12-23T04:51:58.3182037Z   duration_ms: 1139.539504
2026-12-23T04:51:58.3182260Z   type: 'test'
2026-12-23T04:51:58.3182471Z   ...
2026-12-23T04:51:59.4878605Z # Subtest: guarded selector recovery wrong-path
2026-12-23T04:51:59.4887977Z ok 35 - guarded selector recovery wrong-path
2026-12-23T04:51:59.4906340Z   ---
2026-12-23T04:51:59.4906662Z   duration_ms: 1168.461816
2026-12-23T04:51:59.4906996Z   type: 'test'
2026-12-23T04:51:59.4907413Z   ...
2026-12-23T04:52:00.7241509Z # Subtest: guarded selector recovery ambiguous
2026-12-23T04:52:00.7242144Z ok 36 - guarded selector recovery ambiguous
2026-12-23T04:52:00.7242498Z   ---
2026-12-23T04:52:00.7242751Z   duration_ms: 1238.161598
2026-12-23T04:52:00.7243077Z   type: 'test'
2026-12-23T04:52:00.7243352Z   ...
2026-12-23T04:52:01.7935103Z # Subtest: guarded selector recovery wrong-target
2026-12-23T04:52:01.7935784Z ok 37 - guarded selector recovery wrong-target
2026-12-23T04:52:01.7936164Z   ---
2026-12-23T04:52:01.7936435Z   duration_ms: 1072.151045
2026-12-23T04:52:01.7936727Z   type: 'test'
2026-12-23T04:52:01.7936953Z   ...
2026-12-23T04:52:01.8092914Z 1..37
2026-12-23T04:52:01.8093221Z # tests 37
2026-12-23T04:52:01.8093476Z # suites 0
2026-12-23T04:52:01.8093720Z # pass 37
2026-12-23T04:52:01.8093960Z # fail 0
2026-12-23T04:52:01.8094202Z # cancelled 0
2026-12-23T04:52:01.8094459Z # skipped 0
2026-12-23T04:52:01.8094715Z # todo 0
2026-12-23T04:52:01.8094990Z # duration_ms 28563.678368
2026-12-23T04:52:01.8170987Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T04:52:01.8171361Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T04:52:01.8204311Z shell: /usr/bin/bash -e {0}
2026-12-23T04:52:01.8204541Z ##[endgroup]
2026-12-23T04:52:01.8579346Z TAP version 13
2026-12-23T04:52:02.6104954Z # (node:6097) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:52:02.6106393Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:52:02.6220709Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T04:52:02.6226934Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T04:52:02.6227629Z   ---
2026-12-23T04:52:02.6227939Z   duration_ms: 10.097494
2026-12-23T04:52:02.6247937Z   type: 'test'
2026-12-23T04:52:02.6248185Z   ...
2026-12-23T04:52:02.6248804Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:52:02.6249457Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:52:02.6249871Z   ---
2026-12-23T04:52:02.6250152Z   duration_ms: 1.069956
2026-12-23T04:52:02.6250495Z   type: 'test'
2026-12-23T04:52:02.6250795Z   ...
2026-12-23T04:52:02.6251160Z # Subtest: timeout before commit permits safe retry
2026-12-23T04:52:02.6251665Z ok 3 - timeout before commit permits safe retry
2026-12-23T04:52:02.6252029Z   ---
2026-12-23T04:52:02.6252267Z   duration_ms: 0.923697
2026-12-23T04:52:02.6252541Z   type: 'test'
2026-12-23T04:52:02.6252781Z   ...
2026-12-23T04:52:02.6253212Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T04:52:02.6253819Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T04:52:02.6254215Z   ---
2026-12-23T04:52:02.6254462Z   duration_ms: 0.128012
2026-12-23T04:52:02.6254734Z   type: 'test'
2026-12-23T04:52:02.6254977Z   ...
2026-12-23T04:52:02.6255364Z # Subtest: decline and cancellation never create orders
2026-12-23T04:52:02.6255871Z ok 5 - decline and cancellation never create orders
2026-12-23T04:52:02.6256214Z   ---
2026-12-23T04:52:02.6256384Z   duration_ms: 0.216905
2026-12-23T04:52:02.6256589Z   type: 'test'
2026-12-23T04:52:02.6256765Z   ...
2026-12-23T04:52:02.6257078Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:52:02.6257825Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:52:02.6258272Z   ---
2026-12-23T04:52:02.6258527Z   duration_ms: 219.848221
2026-12-23T04:52:02.6258829Z   type: 'test'
2026-12-23T04:52:02.6259079Z   ...
2026-12-23T04:52:03.1153365Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:52:03.1154223Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:52:03.1154651Z   ---
2026-12-23T04:52:03.1154983Z   duration_ms: 990.323865
2026-12-23T04:52:03.1155371Z   type: 'test'
2026-12-23T04:52:03.1155674Z   ...
2026-12-23T04:52:03.1362917Z 1..7
2026-12-23T04:52:03.1363273Z # tests 7
2026-12-23T04:52:03.1363551Z # suites 0
2026-12-23T04:52:03.1363824Z # pass 7
2026-12-23T04:52:03.1364094Z # fail 0
2026-12-23T04:52:03.1364351Z # cancelled 0
2026-12-23T04:52:03.1364647Z # skipped 0
2026-12-23T04:52:03.1364914Z # todo 0
2026-12-23T04:52:03.1378619Z # duration_ms 1287.141908
2026-12-23T04:52:03.1442081Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T04:52:03.1442420Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T04:52:03.1481498Z shell: /usr/bin/bash -e {0}
2026-12-23T04:52:03.1481728Z ##[endgroup]
2026-12-23T04:52:03.3638179Z (node:6184) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:52:03.3639494Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:52:04.0196978Z 
2026-12-23T04:52:04.0197758Z Running 16 tests using 2 workers
2026-12-23T04:52:04.0198097Z 
2026-12-23T04:52:04.4688747Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (48ms)
2026-12-23T04:52:04.4765769Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (44ms)
2026-12-23T04:52:04.4989857Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (24ms)
2026-12-23T04:52:04.5125193Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (27ms)
2026-12-23T04:52:04.5247609Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (15ms)
2026-12-23T04:52:04.5376943Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (17ms)
2026-12-23T04:52:04.5508162Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (13ms)
2026-12-23T04:52:04.5548196Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (11ms)
2026-12-23T04:52:04.5769897Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (23ms)
2026-12-23T04:52:05.0514650Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (378ms)
2026-12-23T04:52:05.0849013Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (450ms)
2026-12-23T04:52:05.3720910Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (311ms)
2026-12-23T04:52:05.5039044Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (414ms)
2026-12-23T04:52:05.7153241Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (338ms)
2026-12-23T04:52:05.8479067Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (339ms)
2026-12-23T04:52:05.9828934Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (263ms)
2026-12-23T04:52:06.0281944Z 
2026-12-23T04:52:06.0285688Z   16 passed (2.1s)
2026-12-23T04:52:06.5068089Z 
2026-12-23T04:52:06.5068710Z Running 16 tests using 2 workers
2026-12-23T04:52:06.9529808Z 
2026-12-23T04:52:06.9531056Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (39ms)
2026-12-23T04:52:06.9796168Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (19ms)
2026-12-23T04:52:07.0345652Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (26ms)
2026-12-23T04:52:07.0379077Z   ✘   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (115ms)
2026-12-23T04:52:07.6179927Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (47ms)
2026-12-23T04:52:07.7294024Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (160ms)
2026-12-23T04:52:08.0629336Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (37ms)
2026-12-23T04:52:08.1994883Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (115ms)
2026-12-23T04:52:08.3156258Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (117ms)
2026-12-23T04:52:09.2898991Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (587ms)
2026-12-23T04:52:09.4920835Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (503ms)
2026-12-23T04:52:09.8233450Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (396ms)
2026-12-23T04:52:10.0675318Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (511ms)
2026-12-23T04:52:10.1664703Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (338ms)
2026-12-23T04:52:10.5163534Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (291ms)
2026-12-23T04:52:10.9218958Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (362ms)
2026-12-23T04:52:10.9769182Z 
2026-12-23T04:52:10.9773099Z 
2026-12-23T04:52:10.9780571Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T04:52:10.9781142Z 
2026-12-23T04:52:10.9781301Z     Error: API-TYPE price
2026-12-23T04:52:10.9781519Z 
2026-12-23T04:52:10.9781828Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:52:10.9782139Z 
2026-12-23T04:52:10.9782281Z     Expected: "number"
2026-12-23T04:52:10.9782597Z     Received: "string"
2026-12-23T04:52:10.9782781Z 
2026-12-23T04:52:10.9783004Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:52:10.9783506Z       38 |             const value=field(body,check.path);
2026-12-23T04:52:10.9784491Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:52:10.9785551Z          |                                                                                                                                            ^
2026-12-23T04:52:10.9786444Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:52:10.9787087Z       41 |           }
2026-12-23T04:52:10.9787542Z       42 |         }
2026-12-23T04:52:10.9788196Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-B2VNeA/tests/api.spec.ts:39:140
2026-12-23T04:52:10.9788701Z 
2026-12-23T04:52:10.9788849Z     Error: API-VALUE price
2026-12-23T04:52:10.9789049Z 
2026-12-23T04:52:10.9789283Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:52:10.9789605Z 
2026-12-23T04:52:10.9789724Z     Expected: 1200
2026-12-23T04:52:10.9790035Z     Received: "1200"
2026-12-23T04:52:10.9790210Z 
2026-12-23T04:52:10.9790438Z       38 |             const value=field(body,check.path);
2026-12-23T04:52:10.9791367Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:52:10.9792459Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:52:10.9793262Z          |                                                                                             ^
2026-12-23T04:52:10.9793693Z       41 |           }
2026-12-23T04:52:10.9793975Z       42 |         }
2026-12-23T04:52:10.9795013Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:52:10.9796309Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-B2VNeA/tests/api.spec.ts:40:93
2026-12-23T04:52:10.9796802Z 
2026-12-23T04:52:10.9797963Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T04:52:10.9798454Z 
2026-12-23T04:52:10.9798977Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:52:10.9799699Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:52:10.9800106Z     Usage:
2026-12-23T04:52:10.9800246Z 
2026-12-23T04:52:10.9801093Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:52:10.9801446Z 
2026-12-23T04:52:10.9801750Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:10.9801984Z 
2026-12-23T04:52:10.9802308Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:52:10.9802718Z 
2026-12-23T04:52:10.9802817Z     Error: API-CONTENT-TYPE
2026-12-23T04:52:10.9802953Z 
2026-12-23T04:52:10.9803067Z     expect(received).toMatch(expected)
2026-12-23T04:52:10.9803230Z 
2026-12-23T04:52:10.9803387Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T04:52:10.9803703Z     Received string:  "application/json-seq"
2026-12-23T04:52:10.9803862Z 
2026-12-23T04:52:10.9804000Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:52:10.9804392Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:52:10.9804898Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:52:10.9805302Z          |                                                 ^
2026-12-23T04:52:10.9805678Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:52:10.9806166Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:52:10.9806731Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:52:10.9807259Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-B2VNeA/tests/api.spec.ts:34:49
2026-12-23T04:52:10.9808034Z 
2026-12-23T04:52:10.9808474Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:52:10.9808834Z 
2026-12-23T04:52:10.9809167Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:52:10.9809697Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:52:10.9810023Z     Usage:
2026-12-23T04:52:10.9810117Z 
2026-12-23T04:52:10.9810470Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:52:10.9810797Z 
2026-12-23T04:52:10.9811069Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:10.9811291Z 
2026-12-23T04:52:10.9811633Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T04:52:10.9811896Z 
2026-12-23T04:52:10.9812015Z     Error: API-HEADER X-Stock-Version
2026-12-23T04:52:10.9812161Z 
2026-12-23T04:52:10.9812301Z     expect(received).toContain(expected) // indexOf
2026-12-23T04:52:10.9812478Z 
2026-12-23T04:52:10.9812566Z     Expected substring: "v2"
2026-12-23T04:52:10.9812785Z     Received string:    "v1"
2026-12-23T04:52:10.9813080Z 
2026-12-23T04:52:10.9813207Z       27 |         const headers = r.headers();
2026-12-23T04:52:10.9813528Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:52:10.9813932Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T04:52:10.9814450Z          |                                                                    ^
2026-12-23T04:52:10.9814708Z       30 |         }
2026-12-23T04:52:10.9815053Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T04:52:10.9815434Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:52:10.9815881Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-B2VNeA/tests/api.spec.ts:29:68
2026-12-23T04:52:10.9816170Z 
2026-12-23T04:52:10.9816505Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T04:52:10.9816837Z 
2026-12-23T04:52:10.9817161Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:52:10.9817964Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:52:10.9818305Z     Usage:
2026-12-23T04:52:10.9818409Z 
2026-12-23T04:52:10.9818742Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:52:10.9819047Z 
2026-12-23T04:52:10.9819324Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:10.9819549Z 
2026-12-23T04:52:10.9819852Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T04:52:10.9820110Z 
2026-12-23T04:52:10.9820203Z     Error: API-STATUS
2026-12-23T04:52:10.9820325Z 
2026-12-23T04:52:10.9820471Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:52:10.9820658Z 
2026-12-23T04:52:10.9820746Z     Expected: 204
2026-12-23T04:52:10.9820967Z     Received: 200
2026-12-23T04:52:10.9821077Z 
2026-12-23T04:52:10.9821247Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:52:10.9821497Z       24 |         }
2026-12-23T04:52:10.9821766Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:52:10.9822086Z          |                                          ^
2026-12-23T04:52:10.9822546Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:52:10.9822924Z       27 |         const headers = r.headers();
2026-12-23T04:52:10.9823250Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:52:10.9823716Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-B2VNeA/tests/api.spec.ts:25:42
2026-12-23T04:52:10.9824008Z 
2026-12-23T04:52:10.9824318Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T04:52:10.9824605Z 
2026-12-23T04:52:10.9824921Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:52:10.9825413Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:52:10.9825706Z     Usage:
2026-12-23T04:52:10.9825807Z 
2026-12-23T04:52:10.9826128Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:52:10.9826561Z 
2026-12-23T04:52:10.9826833Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:10.9827057Z 
2026-12-23T04:52:10.9827539Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T04:52:10.9827799Z 
2026-12-23T04:52:10.9827893Z     Error: API-JSON-PARSE
2026-12-23T04:52:10.9828024Z 
2026-12-23T04:52:10.9828232Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:52:10.9828840Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:52:10.9829339Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:52:10.9829725Z          |                                                           ^
2026-12-23T04:52:10.9830156Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:52:10.9830547Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:52:10.9830845Z       38 |             const value=field(body,check.path);
2026-12-23T04:52:10.9831284Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-B2VNeA/tests/api.spec.ts:35:59
2026-12-23T04:52:10.9831827Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-B2VNeA/tests/api.spec.ts:35:24
2026-12-23T04:52:10.9832112Z 
2026-12-23T04:52:10.9832459Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T04:52:10.9832754Z 
2026-12-23T04:52:10.9833067Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:52:10.9833572Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:52:10.9833890Z     Usage:
2026-12-23T04:52:10.9833991Z 
2026-12-23T04:52:10.9834323Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:52:10.9834664Z 
2026-12-23T04:52:10.9834940Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:10.9835154Z 
2026-12-23T04:52:10.9835462Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T04:52:10.9835732Z 
2026-12-23T04:52:10.9835812Z     Error: API-STATUS
2026-12-23T04:52:10.9835931Z 
2026-12-23T04:52:10.9836080Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:52:10.9836301Z 
2026-12-23T04:52:10.9836379Z     Expected: 404
2026-12-23T04:52:10.9836566Z     Received: 403
2026-12-23T04:52:10.9836667Z 
2026-12-23T04:52:10.9836841Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:52:10.9837086Z       24 |         }
2026-12-23T04:52:10.9837506Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:52:10.9837831Z          |                                          ^
2026-12-23T04:52:10.9838290Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:52:10.9838672Z       27 |         const headers = r.headers();
2026-12-23T04:52:10.9838986Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:52:10.9839441Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-B2VNeA/tests/api.spec.ts:25:42
2026-12-23T04:52:10.9839733Z 
2026-12-23T04:52:10.9840192Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T04:52:10.9840494Z 
2026-12-23T04:52:10.9840800Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:52:10.9841313Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:52:10.9841747Z     Usage:
2026-12-23T04:52:10.9841839Z 
2026-12-23T04:52:10.9842188Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:52:10.9842500Z 
2026-12-23T04:52:10.9842767Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:10.9842982Z 
2026-12-23T04:52:10.9843327Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T04:52:10.9843607Z 
2026-12-23T04:52:10.9843712Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T04:52:10.9843853Z 
2026-12-23T04:52:10.9843986Z     expect(received).toHaveLength(expected)
2026-12-23T04:52:10.9844154Z 
2026-12-23T04:52:10.9844235Z     Expected length: 1
2026-12-23T04:52:10.9844424Z     Received length: 2
2026-12-23T04:52:10.9844773Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T04:52:10.9845026Z 
2026-12-23T04:52:10.9845145Z       40 |         const body=await r.json();
2026-12-23T04:52:10.9845466Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T04:52:10.9845867Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T04:52:10.9846219Z          |                                                   ^
2026-12-23T04:52:10.9846836Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T04:52:10.9847540Z       44 |       });
2026-12-23T04:52:10.9847919Z       45 |     }
2026-12-23T04:52:10.9848411Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-B2VNeA/tests/sandbox.spec.ts:42:51
2026-12-23T04:52:10.9848782Z 
2026-12-23T04:52:10.9859995Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:52:10.9860978Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T04:52:10.9861609Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:10.9861850Z 
2026-12-23T04:52:10.9862160Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:52:10.9862713Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T04:52:10.9863270Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:10.9863494Z 
2026-12-23T04:52:10.9864038Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T04:52:10.9864381Z 
2026-12-23T04:52:10.9864695Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:52:10.9865259Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:52:10.9865725Z     Usage:
2026-12-23T04:52:10.9865828Z 
2026-12-23T04:52:10.9866208Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:52:10.9866550Z 
2026-12-23T04:52:10.9866840Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:10.9867063Z 
2026-12-23T04:52:10.9867539Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T04:52:10.9867820Z 
2026-12-23T04:52:10.9867940Z     Error: CRM-RECEIPT-MISSING
2026-12-23T04:52:10.9868078Z 
2026-12-23T04:52:10.9868245Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:52:10.9868433Z 
2026-12-23T04:52:10.9868518Z     - Expected  - 6
2026-12-23T04:52:10.9868721Z     + Received  + 1
2026-12-23T04:52:10.9868827Z 
2026-12-23T04:52:10.9868913Z     - Array [
2026-12-23T04:52:10.9869096Z     -   Object {
2026-12-23T04:52:10.9869323Z     -     "email": "qa@example.invalid",
2026-12-23T04:52:10.9869620Z     -     "message": "Synthetic QA fixture message",
2026-12-23T04:52:10.9869864Z     -   },
2026-12-23T04:52:10.9870034Z     - ]
2026-12-23T04:52:10.9870217Z     + Array []
2026-12-23T04:52:10.9870320Z 
2026-12-23T04:52:10.9870487Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T04:52:10.9870796Z       72 |       const body=await r.json();
2026-12-23T04:52:10.9871315Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T04:52:10.9871804Z          |                                                   ^
2026-12-23T04:52:10.9872060Z       74 |     });
2026-12-23T04:52:10.9872242Z       75 |   });
2026-12-23T04:52:10.9872423Z       76 | }
2026-12-23T04:52:10.9872805Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-B2VNeA/tests/sandbox.spec.ts:73:51
2026-12-23T04:52:10.9873119Z 
2026-12-23T04:52:10.9873445Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:52:10.9874030Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T04:52:10.9874586Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:10.9874804Z 
2026-12-23T04:52:10.9875102Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:52:10.9875600Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T04:52:10.9876131Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:10.9876348Z 
2026-12-23T04:52:10.9876671Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T04:52:10.9876977Z 
2026-12-23T04:52:10.9877429Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:52:10.9878086Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:52:10.9878411Z     Usage:
2026-12-23T04:52:10.9878514Z 
2026-12-23T04:52:10.9878864Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:52:10.9879173Z 
2026-12-23T04:52:10.9879451Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:10.9879673Z 
2026-12-23T04:52:10.9879752Z   8 failed
2026-12-23T04:52:10.9880156Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T04:52:10.9880867Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:52:10.9881437Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T04:52:10.9881977Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T04:52:10.9882525Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T04:52:10.9883064Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T04:52:10.9883618Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T04:52:10.9884179Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T04:52:10.9884529Z   8 passed (4.5s)
2026-12-23T04:52:11.4590345Z 
2026-12-23T04:52:11.4591274Z Running 16 tests using 2 workers
2026-12-23T04:52:11.4592118Z 
2026-12-23T04:52:11.8765746Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (40ms)
2026-12-23T04:52:11.9008354Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (19ms)
2026-12-23T04:52:11.9189995Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (38ms)
2026-12-23T04:52:11.9449115Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (20ms)
2026-12-23T04:52:11.9689175Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (14ms)
2026-12-23T04:52:11.9706588Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (42ms)
2026-12-23T04:52:11.9851418Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (9ms)
2026-12-23T04:52:12.0019351Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (12ms)
2026-12-23T04:52:12.4906098Z   ✓  10 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (55ms)
2026-12-23T04:52:12.6979116Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (623ms)
2026-12-23T04:52:12.9101010Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (365ms)
2026-12-23T04:52:13.0315928Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (326ms)
2026-12-23T04:52:13.3083423Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (391ms)
2026-12-23T04:52:13.3900091Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (352ms)
2026-12-23T04:52:13.6700919Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (356ms)
2026-12-23T04:52:13.6793620Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (284ms)
2026-12-23T04:52:13.7409408Z 
2026-12-23T04:52:13.7412628Z 
2026-12-23T04:52:13.7419088Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:52:13.7419572Z 
2026-12-23T04:52:13.7419673Z     Error: API-VALUE items
2026-12-23T04:52:13.7419823Z 
2026-12-23T04:52:13.7419989Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:52:13.7420209Z 
2026-12-23T04:52:13.7420322Z     - Expected  - 1
2026-12-23T04:52:13.7420542Z     + Received  + 1
2026-12-23T04:52:13.7420658Z 
2026-12-23T04:52:13.7420743Z       Array [
2026-12-23T04:52:13.7420930Z         Object {
2026-12-23T04:52:13.7421116Z           "page": 2,
2026-12-23T04:52:13.7421329Z     -     "sku": "T44",
2026-12-23T04:52:13.7421534Z     +     "sku": "T43",
2026-12-23T04:52:13.7421832Z         },
2026-12-23T04:52:13.7422044Z       ]
2026-12-23T04:52:13.7422141Z 
2026-12-23T04:52:13.7422290Z       38 |             const value=field(body,check.path);
2026-12-23T04:52:13.7422887Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:52:13.7423608Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:52:13.7424102Z          |                                                                                             ^
2026-12-23T04:52:13.7424386Z       41 |           }
2026-12-23T04:52:13.7424583Z       42 |         }
2026-12-23T04:52:13.7425220Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:52:13.7425992Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-B2VNeA/tests/api.spec.ts:40:93
2026-12-23T04:52:13.7426293Z 
2026-12-23T04:52:13.7426888Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:52:13.7427618Z 
2026-12-23T04:52:13.7428119Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:52:13.7429012Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:52:13.7429392Z     Usage:
2026-12-23T04:52:13.7429525Z 
2026-12-23T04:52:13.7429933Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:52:13.7430259Z 
2026-12-23T04:52:13.7430627Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:52:13.7430905Z 
2026-12-23T04:52:13.7430983Z   1 failed
2026-12-23T04:52:13.7431387Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:52:13.7431731Z   15 passed (2.3s)
2026-12-23T04:52:13.7576812Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T04:52:13.7731570Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T04:52:13.7731991Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T04:52:13.7765491Z shell: /usr/bin/bash -e {0}
2026-12-23T04:52:13.7765897Z ##[endgroup]
2026-12-23T04:52:13.8181242Z TAP version 13
2026-12-23T04:52:13.8540636Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T04:52:13.8543474Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T04:52:13.8543990Z   ---
2026-12-23T04:52:13.8544271Z   duration_ms: 0.908264
2026-12-23T04:52:13.8544704Z   type: 'test'
2026-12-23T04:52:13.8544997Z   ...
2026-12-23T04:52:13.8549191Z # Subtest: API-VALUE price
2026-12-23T04:52:13.8550326Z ok 2 - API-VALUE price
2026-12-23T04:52:13.8551004Z   ---
2026-12-23T04:52:13.8551262Z   duration_ms: 0.327702
2026-12-23T04:52:13.8551578Z   type: 'test'
2026-12-23T04:52:13.8569141Z   ...
2026-12-23T04:52:13.8569503Z # Subtest: ECONNREFUSED
2026-12-23T04:52:13.8569856Z ok 3 - ECONNREFUSED
2026-12-23T04:52:13.8570236Z   ---
2026-12-23T04:52:13.8570513Z   duration_ms: 0.086309
2026-12-23T04:52:13.8570814Z   type: 'test'
2026-12-23T04:52:13.8571094Z   ...
2026-12-23T04:52:13.8571428Z # Subtest: strict mode violation
2026-12-23T04:52:13.8571792Z ok 4 - strict mode violation
2026-12-23T04:52:13.8572129Z   ---
2026-12-23T04:52:13.8572382Z   duration_ms: 0.869116
2026-12-23T04:52:13.8572670Z   type: 'test'
2026-12-23T04:52:13.8572928Z   ...
2026-12-23T04:52:13.8573229Z # Subtest: arbitrary failure
2026-12-23T04:52:13.8573584Z ok 5 - arbitrary failure
2026-12-23T04:52:13.8573874Z   ---
2026-12-23T04:52:13.8574136Z   duration_ms: 0.272189
2026-12-23T04:52:13.8574426Z   type: 'test'
2026-12-23T04:52:13.8574684Z   ...
2026-12-23T04:52:13.8575051Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T04:52:13.8575563Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T04:52:13.8575926Z   ---
2026-12-23T04:52:13.8576191Z   duration_ms: 0.127882
2026-12-23T04:52:13.8576510Z   type: 'test'
2026-12-23T04:52:13.8576772Z   ...
2026-12-23T04:52:13.8578051Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:52:13.8578937Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:52:13.8579434Z   ---
2026-12-23T04:52:13.8579710Z   duration_ms: 0.868404
2026-12-23T04:52:13.8580017Z   type: 'test'
2026-12-23T04:52:13.8580287Z   ...
2026-12-23T04:52:13.8641312Z 1..7
2026-12-23T04:52:13.8641607Z # tests 7
2026-12-23T04:52:13.8641875Z # suites 0
2026-12-23T04:52:13.8642118Z # pass 7
2026-12-23T04:52:13.8642346Z # fail 0
2026-12-23T04:52:13.8642604Z # cancelled 0
2026-12-23T04:52:13.8642866Z # skipped 0
2026-12-23T04:52:13.8643226Z # todo 0
2026-12-23T04:52:13.8643508Z # duration_ms 55.396932
2026-12-23T04:52:13.8720434Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T04:52:13.8720928Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T04:52:13.8754656Z shell: /usr/bin/bash -e {0}
2026-12-23T04:52:13.8754892Z ##[endgroup]
2026-12-23T04:52:13.9149784Z TAP version 13
2026-12-23T04:52:14.4273944Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T04:52:14.4285371Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T04:52:14.4286134Z   ---
2026-12-23T04:52:14.4286637Z   duration_ms: 189.296012
2026-12-23T04:52:14.4287076Z   type: 'test'
2026-12-23T04:52:14.4287818Z   ...
2026-12-23T04:52:14.5479396Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T04:52:14.5484566Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T04:52:14.5485139Z   ---
2026-12-23T04:52:14.5485540Z   duration_ms: 121.732964
2026-12-23T04:52:14.5485982Z   type: 'test'
2026-12-23T04:52:14.5486364Z   ...
2026-12-23T04:52:14.6924058Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T04:52:14.6925028Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T04:52:14.6926356Z   ---
2026-12-23T04:52:14.6926617Z   duration_ms: 144.03012
2026-12-23T04:52:14.6926917Z   type: 'test'
2026-12-23T04:52:14.6927164Z   ...
2026-12-23T04:52:14.8085800Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T04:52:14.8091455Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T04:52:14.8092103Z   ---
2026-12-23T04:52:14.8092295Z   duration_ms: 116.529343
2026-12-23T04:52:14.8092504Z   type: 'test'
2026-12-23T04:52:14.8092686Z   ...
2026-12-23T04:52:15.0924175Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T04:52:15.0924845Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T04:52:15.0925261Z   ---
2026-12-23T04:52:15.0925560Z   duration_ms: 283.995248
2026-12-23T04:52:15.0925858Z   type: 'test'
2026-12-23T04:52:15.0926114Z   ...
2026-12-23T04:52:15.1114502Z 1..5
2026-12-23T04:52:15.1114788Z # tests 5
2026-12-23T04:52:15.1115038Z # suites 0
2026-12-23T04:52:15.1115257Z # pass 5
2026-12-23T04:52:15.1115456Z # fail 0
2026-12-23T04:52:15.1115698Z # cancelled 0
2026-12-23T04:52:15.1115958Z # skipped 0
2026-12-23T04:52:15.1116183Z # todo 0
2026-12-23T04:52:15.1116420Z # duration_ms 1205.971176
2026-12-23T04:52:15.1185474Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T04:52:15.1185915Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T04:52:15.1218865Z shell: /usr/bin/bash -e {0}
2026-12-23T04:52:15.1219095Z ##[endgroup]
2026-12-23T04:52:15.1600915Z TAP version 13
2026-12-23T04:52:15.1953957Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T04:52:15.1963399Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T04:52:15.1963984Z   ---
2026-12-23T04:52:15.1964419Z   duration_ms: 1.280593
2026-12-23T04:52:15.1964868Z   type: 'test'
2026-12-23T04:52:15.1965259Z   ...
2026-12-23T04:52:15.1966237Z # Subtest: rejects foreign run and site
2026-12-23T04:52:15.1970114Z ok 2 - rejects foreign run and site
2026-12-23T04:52:15.1971880Z   ---
2026-12-23T04:52:15.1972149Z   duration_ms: 0.263616
2026-12-23T04:52:15.1972436Z   type: 'test'
2026-12-23T04:52:15.1972698Z   ...
2026-12-23T04:52:15.1973866Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T04:52:15.1975848Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T04:52:15.1976436Z   ---
2026-12-23T04:52:15.1976691Z   duration_ms: 0.171587
2026-12-23T04:52:15.1977004Z   type: 'test'
2026-12-23T04:52:15.1977257Z   ...
2026-12-23T04:52:15.2043739Z 1..3
2026-12-23T04:52:15.2044035Z # tests 3
2026-12-23T04:52:15.2044313Z # suites 0
2026-12-23T04:52:15.2045388Z # pass 3
2026-12-23T04:52:15.2045719Z # fail 0
2026-12-23T04:52:15.2046124Z # cancelled 0
2026-12-23T04:52:15.2046590Z # skipped 0
2026-12-23T04:52:15.2046853Z # todo 0
2026-12-23T04:52:15.2047225Z # duration_ms 53.834641
2026-12-23T04:52:15.2163693Z Post job cleanup.
2026-12-23T04:52:15.3195733Z (node:7571) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:52:15.3196429Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:52:15.3376428Z Post job cleanup.
2026-12-23T04:52:15.4152613Z [command]/usr/bin/git version
2026-12-23T04:52:15.4190747Z git version 2.56.1
2026-12-23T04:52:15.4220933Z Temporarily overriding HOME='/home/runner/work/_temp/c870fc07-bf89-4b8b-90f0-8e7e44c6fdc4' before making global git config changes
2026-12-23T04:52:15.4222034Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:52:15.4225740Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:52:15.4265135Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:52:15.4298924Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:52:15.4580075Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:52:15.4615613Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:52:15.4898072Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:52:15.4934884Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:52:15.5320524Z Cleaning up orphan processes
2026-12-23T04:52:15.5646066Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
