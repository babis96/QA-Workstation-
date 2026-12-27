2026-12-23T06:10:23.4279070Z Current runner version: '2.338.2'
2026-12-23T06:10:23.4304836Z ##[group]Runner Image Provisioner
2026-12-23T06:10:23.4305726Z Hosted Compute Agent
2026-12-23T06:10:23.4306310Z Version: 20261207.648
2026-12-23T06:10:23.4307081Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T06:10:23.4307820Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T06:10:23.4308602Z Worker ID: {9a060c32-9e2e-4b3e-88d9-6bbdef2dc44e}
2026-12-23T06:10:23.4309324Z Region: westus2
2026-12-23T06:10:23.4309863Z Cloud: Azure
2026-12-23T06:10:23.4310500Z ##[endgroup]
2026-12-23T06:10:23.4312025Z ##[group]Operating System
2026-12-23T06:10:23.4313235Z Ubuntu
2026-12-23T06:10:23.4313810Z 26.04.1
2026-12-23T06:10:23.4314331Z LTS
2026-12-23T06:10:23.4315326Z ##[endgroup]
2026-12-23T06:10:23.4315905Z ##[group]Runner Image
2026-12-23T06:10:23.4316594Z Image: ubuntu-26.04
2026-12-23T06:10:23.4317188Z Version: 20261214.36.1
2026-12-23T06:10:23.4318504Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T06:10:23.4320112Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T06:10:23.4321254Z ##[endgroup]
2026-12-23T06:10:23.4322612Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T06:10:23.4325075Z Contents: read
2026-12-23T06:10:23.4325728Z Metadata: read
2026-12-23T06:10:23.4326292Z ##[endgroup]
2026-12-23T06:10:23.4328569Z Secret source: Actions
2026-12-23T06:10:23.4329582Z Cache mode: write
2026-12-23T06:10:23.4330345Z Prepare workflow directory
2026-12-23T06:10:23.4691616Z Prepare all required actions
2026-12-23T06:10:23.4763737Z Getting action download info
2026-12-23T06:10:23.9455191Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T06:10:24.0763664Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T06:10:24.1444448Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T06:10:24.3404828Z Complete job name: dashboard
2026-12-23T06:10:24.4383060Z ##[group]Run actions/checkout@v4
2026-12-23T06:10:24.4384021Z with:
2026-12-23T06:10:24.4384490Z   persist-credentials: false
2026-12-23T06:10:24.4385051Z   repository: babis96/QA-Workstation-
2026-12-23T06:10:24.4389058Z   token: ***
2026-12-23T06:10:24.4389867Z   ssh-strict: true
2026-12-23T06:10:24.4390372Z   ssh-user: git
2026-12-23T06:10:24.4390923Z   clean: true
2026-12-23T06:10:24.4391480Z   sparse-checkout-cone-mode: true
2026-12-23T06:10:24.4392022Z   fetch-depth: 1
2026-12-23T06:10:24.4392615Z   fetch-tags: false
2026-12-23T06:10:24.4393078Z   show-progress: true
2026-12-23T06:10:24.4393537Z   lfs: false
2026-12-23T06:10:24.4393965Z   submodules: false
2026-12-23T06:10:24.4394471Z   set-safe-directory: true
2026-12-23T06:10:24.4395001Z   allow-unsafe-pr-checkout: false
2026-12-23T06:10:24.4395868Z ##[endgroup]
2026-12-23T06:10:24.5546449Z Syncing repository: babis96/QA-Workstation-
2026-12-23T06:10:24.5548762Z ##[group]Getting Git version info
2026-12-23T06:10:24.5549690Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T06:10:24.5550894Z [command]/usr/bin/git version
2026-12-23T06:10:24.5564028Z git version 2.56.1
2026-12-23T06:10:24.5590739Z ##[endgroup]
2026-12-23T06:10:24.5609896Z Temporarily overriding HOME='/home/runner/work/_temp/dbb6a91e-e5ed-492c-9174-4ad02331ebd6' before making global git config changes
2026-12-23T06:10:24.5612255Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T06:10:24.5616470Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:10:24.5705534Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T06:10:24.5710080Z ##[group]Initializing the repository
2026-12-23T06:10:24.5717335Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:10:24.5919958Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T06:10:24.5922245Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T06:10:24.5923970Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T06:10:24.5925207Z hint: call:
2026-12-23T06:10:24.5925930Z hint:
2026-12-23T06:10:24.5926782Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T06:10:24.5927795Z hint:
2026-12-23T06:10:24.5928747Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T06:10:24.5930283Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T06:10:24.5931484Z hint:
2026-12-23T06:10:24.5932193Z hint: 	git branch -m <name>
2026-12-23T06:10:24.5933225Z hint:
2026-12-23T06:10:24.5934283Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T06:10:24.5936068Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T06:10:24.5951464Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T06:10:24.6043092Z ##[endgroup]
2026-12-23T06:10:24.6044503Z ##[group]Disabling automatic garbage collection
2026-12-23T06:10:24.6053878Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T06:10:24.6132098Z ##[endgroup]
2026-12-23T06:10:24.6133738Z ##[group]Setting up auth
2026-12-23T06:10:24.6135063Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:10:24.6182698Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:10:24.6709866Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:10:24.6748575Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:10:24.7034355Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:10:24.7072049Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:10:24.7361100Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T06:10:24.7405096Z ##[endgroup]
2026-12-23T06:10:24.7405954Z ##[group]Fetching the repository
2026-12-23T06:10:24.7415485Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +97b81657c2b2d50a73f98f8b2a959f4ad18023e1:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T06:10:25.6724757Z From https://github.com/babis96/QA-Workstation-
2026-12-23T06:10:25.6727059Z  * [new ref]         97b81657c2b2d50a73f98f8b2a959f4ad18023e1 -> origin/design/qa-competitive-advantage
2026-12-23T06:10:25.6736417Z ##[endgroup]
2026-12-23T06:10:25.6738121Z ##[group]Determining the checkout info
2026-12-23T06:10:25.6740068Z ##[endgroup]
2026-12-23T06:10:25.6743700Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T06:10:25.6820449Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T06:10:25.6864251Z ##[group]Checking out the ref
2026-12-23T06:10:25.6871099Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T06:10:25.7536338Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T06:10:25.7539303Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T06:10:25.7554770Z ##[endgroup]
2026-12-23T06:10:25.7557617Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T06:10:25.7563590Z 97b81657c2b2d50a73f98f8b2a959f4ad18023e1
2026-12-23T06:10:25.7574709Z ##[group]Removing auth
2026-12-23T06:10:25.7578665Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:10:25.7623040Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:10:25.7961311Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:10:25.7988425Z http.https://github.com/.extraheader
2026-12-23T06:10:25.7997625Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T06:10:25.8037394Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:10:25.8343217Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:10:25.8380599Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:10:25.8673776Z ##[endgroup]
2026-12-23T06:10:25.9123322Z ##[group]Run actions/setup-node@v4
2026-12-23T06:10:25.9124566Z with:
2026-12-23T06:10:25.9125442Z   node-version: 22
2026-12-23T06:10:25.9126407Z   always-auth: false
2026-12-23T06:10:25.9127392Z   check-latest: false
2026-12-23T06:10:25.9137580Z   token: ***
2026-12-23T06:10:25.9138506Z ##[endgroup]
2026-12-23T06:10:26.0743699Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T06:10:26.0747093Z (node:2865) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:10:26.0750831Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:10:26.0753901Z ##[group]Environment details
2026-12-23T06:10:26.5496889Z node: v22.24.0
2026-12-23T06:10:26.5498818Z npm: 10.9.9
2026-12-23T06:10:26.5499627Z yarn: 1.22.22
2026-12-23T06:10:26.5501268Z ##[endgroup]
2026-12-23T06:10:26.5660376Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T06:10:26.5661052Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T06:10:26.5712038Z shell: /usr/bin/bash -e {0}
2026-12-23T06:10:26.5712665Z ##[endgroup]
2026-12-23T06:10:26.6248701Z TAP version 13
2026-12-23T06:10:26.8776625Z # Subtest: missing approval never reports coverage
2026-12-23T06:10:26.8790684Z ok 1 - missing approval never reports coverage
2026-12-23T06:10:26.8792161Z   ---
2026-12-23T06:10:26.8793131Z   duration_ms: 42.713369
2026-12-23T06:10:26.8793758Z   type: 'test'
2026-12-23T06:10:26.8794277Z   ...
2026-12-23T06:10:26.8795964Z # Subtest: approved scope retains missing requirements
2026-12-23T06:10:26.8824175Z ok 2 - approved scope retains missing requirements
2026-12-23T06:10:26.8827016Z   ---
2026-12-23T06:10:26.8827477Z   duration_ms: 42.304696
2026-12-23T06:10:26.8828053Z   type: 'test'
2026-12-23T06:10:26.8828597Z   ...
2026-12-23T06:10:26.8829052Z # Subtest: wrong run fails closed
2026-12-23T06:10:26.8829440Z ok 3 - wrong run fails closed
2026-12-23T06:10:26.8829913Z   ---
2026-12-23T06:10:26.8830387Z   duration_ms: 39.933629
2026-12-23T06:10:26.8831041Z   type: 'test'
2026-12-23T06:10:26.8831624Z   ...
2026-12-23T06:10:26.8832248Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T06:10:26.8833223Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T06:10:26.8833788Z   ---
2026-12-23T06:10:26.8834223Z   duration_ms: 43.455708
2026-12-23T06:10:26.8834693Z   type: 'test'
2026-12-23T06:10:26.8835117Z   ...
2026-12-23T06:10:26.8835637Z # Subtest: out of scope fails closed
2026-12-23T06:10:26.8836297Z ok 5 - out of scope fails closed
2026-12-23T06:10:26.8836767Z   ---
2026-12-23T06:10:26.8837178Z   duration_ms: 40.237423
2026-12-23T06:10:26.8837646Z   type: 'test'
2026-12-23T06:10:26.8838102Z   ...
2026-12-23T06:10:26.8887516Z 1..5
2026-12-23T06:10:26.8887879Z # tests 5
2026-12-23T06:10:26.8888901Z # suites 0
2026-12-23T06:10:26.8889307Z # pass 5
2026-12-23T06:10:26.8889625Z # fail 0
2026-12-23T06:10:26.8890031Z # cancelled 0
2026-12-23T06:10:26.8890799Z # skipped 0
2026-12-23T06:10:26.8891401Z # todo 0
2026-12-23T06:10:26.8891957Z # duration_ms 277.465139
2026-12-23T06:10:26.8993379Z ##[group]Run npm ci --ignore-scripts
2026-12-23T06:10:26.8993890Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T06:10:26.9035943Z shell: /usr/bin/bash -e {0}
2026-12-23T06:10:26.9036270Z ##[endgroup]
2026-12-23T06:10:27.9873288Z 
2026-12-23T06:10:27.9874239Z added 5 packages, and audited 6 packages in 1s
2026-12-23T06:10:27.9882185Z 
2026-12-23T06:10:27.9883121Z found 0 vulnerabilities
2026-12-23T06:10:28.0341774Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T06:10:28.0342324Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T06:10:28.0382699Z shell: /usr/bin/bash -e {0}
2026-12-23T06:10:28.0382986Z ##[endgroup]
2026-12-23T06:10:28.8213802Z Installing dependencies...
2026-12-23T06:10:28.8317682Z Switching to root user to install dependencies...
2026-12-23T06:10:28.9418753Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:10:28.9695367Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T06:10:28.9844351Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T06:10:28.9961328Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T06:10:29.0022673Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T06:10:29.0041479Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T06:10:29.0083712Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T06:10:29.0404262Z Get:8 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T06:10:29.0561666Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T06:10:29.0682045Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T06:10:29.0704473Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T06:10:29.0738592Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T06:10:29.0740244Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T06:10:29.0763628Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T06:10:29.0793664Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T06:10:29.0795685Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T06:10:29.0975746Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T06:10:29.1003204Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T06:10:29.1534098Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T06:10:29.1614072Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T06:10:29.1625602Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T06:10:29.1673633Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T06:10:29.1675557Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T06:10:32.4594013Z Fetched 6229 kB in 1s (11.8 MB/s)
2026-12-23T06:10:33.2376278Z Reading package lists...
2026-12-23T06:10:33.2682252Z Reading package lists...
2026-12-23T06:10:33.4718881Z Building dependency tree...
2026-12-23T06:10:33.4726112Z Reading state information...
2026-12-23T06:10:33.5173319Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T06:10:33.5174300Z libasound2t64 set to manually installed.
2026-12-23T06:10:33.5175326Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:10:33.5176445Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T06:10:33.5177501Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:10:33.5178453Z libatk1.0-0t64 set to manually installed.
2026-12-23T06:10:33.5179407Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:10:33.5180434Z libatspi2.0-0t64 set to manually installed.
2026-12-23T06:10:33.5180985Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T06:10:33.5181498Z libcairo2 set to manually installed.
2026-12-23T06:10:33.5182084Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T06:10:33.5182931Z libcups2t64 set to manually installed.
2026-12-23T06:10:33.5183534Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T06:10:33.5184112Z libdbus-1-3 set to manually installed.
2026-12-23T06:10:33.5184712Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T06:10:33.5185277Z libdrm2 set to manually installed.
2026-12-23T06:10:33.5185676Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T06:10:33.5186076Z libgbm1 set to manually installed.
2026-12-23T06:10:33.5186484Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T06:10:33.5186909Z libglib2.0-0t64 set to manually installed.
2026-12-23T06:10:33.5187351Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T06:10:33.5187741Z libnspr4 set to manually installed.
2026-12-23T06:10:33.5188129Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T06:10:33.5188500Z libnss3 set to manually installed.
2026-12-23T06:10:33.5188892Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T06:10:33.5189273Z libx11-6 set to manually installed.
2026-12-23T06:10:33.5189639Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T06:10:33.5190000Z libxcb1 set to manually installed.
2026-12-23T06:10:33.5190402Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T06:10:33.5190814Z libxcomposite1 set to manually installed.
2026-12-23T06:10:33.5191208Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T06:10:33.5191583Z libxdamage1 set to manually installed.
2026-12-23T06:10:33.5191980Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T06:10:33.5192686Z libxext6 set to manually installed.
2026-12-23T06:10:33.5193455Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T06:10:33.5194165Z libxfixes3 set to manually installed.
2026-12-23T06:10:33.5194610Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T06:10:33.5195001Z libxkbcommon0 set to manually installed.
2026-12-23T06:10:33.5195405Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T06:10:33.5195786Z libxrandr2 set to manually installed.
2026-12-23T06:10:33.5196170Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T06:10:33.5196662Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T06:10:33.5197186Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T06:10:33.5197596Z libfontconfig1 set to manually installed.
2026-12-23T06:10:33.5198037Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T06:10:33.5198465Z libfreetype6 set to manually installed.
2026-12-23T06:10:33.5198892Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T06:10:33.5199323Z fonts-liberation set to manually installed.
2026-12-23T06:10:33.5873725Z Solving dependencies...
2026-12-23T06:10:33.6833528Z The following additional packages will be installed:
2026-12-23T06:10:33.6838630Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T06:10:33.6845703Z Recommended packages:
2026-12-23T06:10:33.6846139Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T06:10:33.7102735Z The following NEW packages will be installed:
2026-12-23T06:10:33.7103732Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T06:10:33.7113005Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T06:10:33.7119510Z   xfonts-utils
2026-12-23T06:10:33.7119906Z The following packages will be upgraded:
2026-12-23T06:10:33.7124988Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T06:10:33.7352978Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T06:10:33.7353535Z Need to get 22.2 MB of archives.
2026-12-23T06:10:33.7354057Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T06:10:33.7354661Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:10:33.7571451Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T06:10:33.9159013Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T06:10:34.1358159Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T06:10:34.1406968Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T06:10:34.2551362Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T06:10:34.6093660Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T06:10:34.6115383Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T06:10:34.6231611Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T06:10:34.6383104Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T06:10:34.6721450Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T06:10:34.6784362Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T06:10:34.7008624Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T06:10:35.0770310Z Fetched 22.2 MB in 1s (22.3 MB/s)
2026-12-23T06:10:35.1031849Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T06:10:35.1349040Z (Reading database ... 
2026-12-23T06:10:35.1349654Z (Reading database ... 5%
2026-12-23T06:10:35.1350151Z (Reading database ... 10%
2026-12-23T06:10:35.1350600Z (Reading database ... 15%
2026-12-23T06:10:35.1351012Z (Reading database ... 20%
2026-12-23T06:10:35.1351598Z (Reading database ... 25%
2026-12-23T06:10:35.1352213Z (Reading database ... 30%
2026-12-23T06:10:35.1353051Z (Reading database ... 35%
2026-12-23T06:10:35.1353479Z (Reading database ... 40%
2026-12-23T06:10:35.1353891Z (Reading database ... 45%
2026-12-23T06:10:35.1354157Z (Reading database ... 50%
2026-12-23T06:10:35.2328365Z (Reading database ... 55%
2026-12-23T06:10:35.3395042Z (Reading database ... 60%
2026-12-23T06:10:35.3913709Z (Reading database ... 65%
2026-12-23T06:10:35.4376864Z (Reading database ... 70%
2026-12-23T06:10:35.4876329Z (Reading database ... 75%
2026-12-23T06:10:35.5843969Z (Reading database ... 80%
2026-12-23T06:10:35.7850254Z (Reading database ... 85%
2026-12-23T06:10:35.9765950Z (Reading database ... 90%
2026-12-23T06:10:36.1857531Z (Reading database ... 95%
2026-12-23T06:10:36.1858365Z (Reading database ... 100%
2026-12-23T06:10:36.1858930Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T06:10:36.1908822Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T06:10:36.2017496Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T06:10:36.2743410Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T06:10:36.2886303Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T06:10:36.2895053Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T06:10:36.3806284Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T06:10:36.3950464Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T06:10:36.3958855Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T06:10:36.4269910Z Selecting previously unselected package fonts-unifont.
2026-12-23T06:10:36.4416679Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T06:10:36.4426503Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T06:10:36.5599990Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T06:10:36.5748936Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T06:10:36.5909403Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T06:10:36.7010612Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:10:36.7050785Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:10:36.7467331Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:10:36.7493085Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:10:36.7909642Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:10:36.7952219Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:10:36.8241855Z Selecting previously unselected package xfonts-encodings.
2026-12-23T06:10:36.8387917Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T06:10:36.8398393Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T06:10:36.8715975Z Selecting previously unselected package xfonts-utils.
2026-12-23T06:10:36.8861412Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T06:10:36.8871650Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T06:10:36.9307134Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T06:10:36.9579797Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T06:10:36.9603403Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T06:10:36.9978804Z Selecting previously unselected package xfonts-scalable.
2026-12-23T06:10:37.0117554Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T06:10:37.0142978Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T06:10:37.0668381Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:10:37.0692929Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T06:10:37.0848618Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T06:10:37.0868291Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T06:10:37.0888806Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T06:10:37.0911505Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T06:10:37.0981494Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T06:10:37.1001718Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:10:37.1023907Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:10:37.1043614Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T06:10:37.1064899Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T06:10:37.1127562Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T06:10:37.1589760Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T06:10:37.2015971Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T06:10:37.2366386Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T06:10:37.2392704Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T06:10:37.2406334Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T06:10:38.0243021Z 
2026-12-23T06:10:38.0243724Z Running kernel seems to be up-to-date.
2026-12-23T06:10:38.0244214Z 
2026-12-23T06:10:38.0244720Z Restarting services...
2026-12-23T06:10:38.0340781Z 
2026-12-23T06:10:38.0341118Z Service restarts being deferred:
2026-12-23T06:10:38.0344771Z  systemctl restart hosted-compute-agent.service
2026-12-23T06:10:38.0345292Z 
2026-12-23T06:10:38.0345749Z No containers need to be restarted.
2026-12-23T06:10:38.0346095Z 
2026-12-23T06:10:38.0346328Z No user sessions are running outdated binaries.
2026-12-23T06:10:38.0346566Z 
2026-12-23T06:10:38.0346873Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T06:10:39.0707813Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T06:10:39.4769686Z |                                                                                |   0% of 207.9 MiB
2026-12-23T06:10:39.8721095Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T06:10:40.1004901Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T06:10:40.2075247Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T06:10:40.3437038Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T06:10:40.4539632Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T06:10:40.5735557Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T06:10:40.7030627Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T06:10:40.8307144Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T06:10:40.9329813Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T06:10:41.0372217Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T06:10:43.7264896Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T06:10:43.7268116Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T06:10:44.1756732Z |                                                                                |   0% of 2.2 MiB
2026-12-23T06:10:44.2247132Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T06:10:44.2472310Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T06:10:44.2608758Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T06:10:44.2719415Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T06:10:44.2790475Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T06:10:44.2857215Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T06:10:44.2991089Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T06:10:44.3112197Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T06:10:44.3196057Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T06:10:44.3239443Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T06:10:44.3843350Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T06:10:44.3848107Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T06:10:44.7804760Z |                                                                                |   0% of 131.6 MiB
2026-12-23T06:10:44.9255561Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T06:10:45.0034903Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T06:10:45.0783494Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T06:10:45.1555718Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T06:10:45.2316108Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T06:10:45.3009399Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T06:10:45.3729162Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T06:10:45.4449649Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T06:10:45.5187112Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T06:10:45.6096811Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T06:10:47.5765882Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T06:10:47.6009955Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T06:10:47.6010409Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T06:10:47.6048628Z shell: /usr/bin/bash -e {0}
2026-12-23T06:10:47.6048909Z ##[endgroup]
2026-12-23T06:10:47.6313180Z Reading package lists...
2026-12-23T06:10:47.8238278Z Building dependency tree...
2026-12-23T06:10:47.8245638Z Reading state information...
2026-12-23T06:10:47.9382224Z Solving dependencies...
2026-12-23T06:10:48.0255703Z The following additional packages will be installed:
2026-12-23T06:10:48.0260758Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T06:10:48.0266968Z Suggested packages:
2026-12-23T06:10:48.0267930Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T06:10:48.0268631Z   fonts-arphic-uming fonts-nanum
2026-12-23T06:10:48.0443129Z The following NEW packages will be installed:
2026-12-23T06:10:48.0447421Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T06:10:48.0650301Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T06:10:48.0650810Z Need to get 3607 kB of archives.
2026-12-23T06:10:48.0651304Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T06:10:48.0651871Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:10:48.0891180Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T06:10:48.7146781Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T06:10:48.7627332Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T06:10:49.1828256Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T06:10:49.5216803Z Fetched 3607 kB in 1s (2995 kB/s)
2026-12-23T06:10:49.5441470Z Selecting previously unselected package poppler-data.
2026-12-23T06:10:49.5498264Z (Reading database ... 
2026-12-23T06:10:49.5499339Z (Reading database ... 5%
2026-12-23T06:10:49.5500037Z (Reading database ... 10%
2026-12-23T06:10:49.5500689Z (Reading database ... 15%
2026-12-23T06:10:49.5501427Z (Reading database ... 20%
2026-12-23T06:10:49.5502097Z (Reading database ... 25%
2026-12-23T06:10:49.5503036Z (Reading database ... 30%
2026-12-23T06:10:49.5503767Z (Reading database ... 35%
2026-12-23T06:10:49.5504404Z (Reading database ... 40%
2026-12-23T06:10:49.5505065Z (Reading database ... 45%
2026-12-23T06:10:49.5505660Z (Reading database ... 50%
2026-12-23T06:10:49.5530806Z (Reading database ... 55%
2026-12-23T06:10:49.5663573Z (Reading database ... 60%
2026-12-23T06:10:49.5686635Z (Reading database ... 65%
2026-12-23T06:10:49.5706213Z (Reading database ... 70%
2026-12-23T06:10:49.5727278Z (Reading database ... 75%
2026-12-23T06:10:49.5783258Z (Reading database ... 80%
2026-12-23T06:10:49.5943263Z (Reading database ... 85%
2026-12-23T06:10:49.6175270Z (Reading database ... 90%
2026-12-23T06:10:49.6274903Z (Reading database ... 95%
2026-12-23T06:10:49.6275576Z (Reading database ... 100%
2026-12-23T06:10:49.6276657Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T06:10:49.6318919Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T06:10:49.6330085Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T06:10:49.7500697Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T06:10:49.7649402Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T06:10:49.7666542Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T06:10:49.7937019Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T06:10:49.8079782Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T06:10:49.8088595Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T06:10:49.8474410Z Selecting previously unselected package poppler-utils.
2026-12-23T06:10:49.8614921Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T06:10:49.8622682Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T06:10:49.9125461Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T06:10:49.9147373Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T06:10:49.9220034Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T06:10:49.9240774Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T06:10:49.9263531Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T06:10:49.9388387Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T06:10:49.9405101Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T06:10:49.9416819Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T06:10:50.5289518Z 
2026-12-23T06:10:50.5290425Z Running kernel seems to be up-to-date.
2026-12-23T06:10:50.5290984Z 
2026-12-23T06:10:50.5291169Z Restarting services...
2026-12-23T06:10:50.5376186Z 
2026-12-23T06:10:50.5376698Z Service restarts being deferred:
2026-12-23T06:10:50.5377364Z  systemctl restart hosted-compute-agent.service
2026-12-23T06:10:50.5377751Z 
2026-12-23T06:10:50.5378243Z No containers need to be restarted.
2026-12-23T06:10:50.5378552Z 
2026-12-23T06:10:50.5378848Z No user sessions are running outdated binaries.
2026-12-23T06:10:50.5379205Z 
2026-12-23T06:10:50.5379608Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T06:10:51.6448253Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T06:10:51.6448913Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T06:10:51.6486542Z shell: /usr/bin/bash -e {0}
2026-12-23T06:10:51.6486803Z env:
2026-12-23T06:10:51.6487085Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T06:10:51.6487434Z ##[endgroup]
2026-12-23T06:10:51.6942819Z TAP version 13
2026-12-23T06:10:52.5279665Z # Subtest: Chromium renders approved coverage
2026-12-23T06:10:52.5280595Z ok 1 - Chromium renders approved coverage
2026-12-23T06:10:52.5280982Z   ---
2026-12-23T06:10:52.5281242Z   duration_ms: 368.536754
2026-12-23T06:10:52.5281531Z   type: 'test'
2026-12-23T06:10:52.5281764Z   ...
2026-12-23T06:10:52.8678652Z # Subtest: Chromium renders unavailable coverage
2026-12-23T06:10:52.8680041Z ok 2 - Chromium renders unavailable coverage
2026-12-23T06:10:52.8680675Z   ---
2026-12-23T06:10:52.8681251Z   duration_ms: 260.018465
2026-12-23T06:10:52.8681654Z   type: 'test'
2026-12-23T06:10:52.8681875Z   ...
2026-12-23T06:10:52.8685482Z # Subtest: financial report rejects foreign site
2026-12-23T06:10:52.8688323Z ok 3 - financial report rejects foreign site
2026-12-23T06:10:52.8690015Z   ---
2026-12-23T06:10:52.8690354Z   duration_ms: 40.618112
2026-12-23T06:10:52.8690618Z   type: 'test'
2026-12-23T06:10:52.8691039Z   ...
2026-12-23T06:10:54.9213279Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T06:10:54.9214462Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T06:10:54.9215219Z   ---
2026-12-23T06:10:54.9215622Z   duration_ms: 984.637474
2026-12-23T06:10:54.9216451Z   type: 'test'
2026-12-23T06:10:54.9216827Z   ...
2026-12-23T06:10:54.9218545Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T06:10:54.9219956Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T06:10:54.9220960Z   ---
2026-12-23T06:10:54.9221426Z   duration_ms: 1107.955231
2026-12-23T06:10:54.9221920Z   type: 'test'
2026-12-23T06:10:54.9223122Z   ...
2026-12-23T06:10:56.2317271Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T06:10:56.2318736Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T06:10:56.2319745Z   ---
2026-12-23T06:10:56.2320104Z   duration_ms: 1268.955992
2026-12-23T06:10:56.2320503Z   type: 'test'
2026-12-23T06:10:56.2320838Z   ...
2026-12-23T06:10:56.2326662Z # Subtest: evidence report rejects foreign scope
2026-12-23T06:10:56.2334056Z ok 7 - evidence report rejects foreign scope
2026-12-23T06:10:56.2334554Z   ---
2026-12-23T06:10:56.2334877Z   duration_ms: 40.101149
2026-12-23T06:10:56.2335145Z   type: 'test'
2026-12-23T06:10:56.2335367Z   ...
2026-12-23T06:10:58.9826380Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T06:10:58.9827993Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T06:10:58.9829286Z   ---
2026-12-23T06:10:58.9830015Z   duration_ms: 899.294986
2026-12-23T06:10:58.9830753Z   type: 'test'
2026-12-23T06:10:58.9831412Z   ...
2026-12-23T06:10:58.9832734Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T06:10:58.9834151Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T06:10:58.9834964Z   ---
2026-12-23T06:10:58.9835475Z   duration_ms: 963.979617
2026-12-23T06:10:58.9836068Z   type: 'test'
2026-12-23T06:10:58.9836615Z   ...
2026-12-23T06:10:58.9837509Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T06:10:58.9838666Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T06:10:58.9839430Z   ---
2026-12-23T06:10:58.9839888Z   duration_ms: 875.694437
2026-12-23T06:10:58.9840386Z   type: 'test'
2026-12-23T06:10:58.9840817Z   ...
2026-12-23T06:11:01.4725061Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T06:11:01.4725943Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T06:11:01.4726365Z   ---
2026-12-23T06:11:01.4726593Z   duration_ms: 2498.16224
2026-12-23T06:11:01.4726847Z   type: 'test'
2026-12-23T06:11:01.4727058Z   ...
2026-12-23T06:11:03.9129228Z # Subtest: live reserved Chromium accessibility runner reaches private PDF
2026-12-23T06:11:03.9130312Z ok 12 - live reserved Chromium accessibility runner reaches private PDF
2026-12-23T06:11:03.9131405Z   ---
2026-12-23T06:11:03.9131764Z   duration_ms: 2441.788361
2026-12-23T06:11:03.9132167Z   type: 'test'
2026-12-23T06:11:03.9132848Z   ...
2026-12-23T06:11:09.7562690Z # (node:3601) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:11:09.7564213Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:11:09.7565305Z # Subtest: live guarded Chromium performance runner to client PDF
2026-12-23T06:11:09.7569370Z ok 13 - live guarded Chromium performance runner to client PDF
2026-12-23T06:11:09.7569740Z   ---
2026-12-23T06:11:09.7569960Z   duration_ms: 5841.919763
2026-12-23T06:11:09.7570234Z   type: 'test'
2026-12-23T06:11:09.7570436Z   ...
2026-12-23T06:11:14.2526926Z # Subtest: live reserved desktop/mobile visual discrepancies to client PDF
2026-12-23T06:11:14.2528419Z ok 14 - live reserved desktop/mobile visual discrepancies to client PDF
2026-12-23T06:11:14.2529556Z   ---
2026-12-23T06:11:14.2530156Z   duration_ms: 4496.049302
2026-12-23T06:11:14.2530740Z   type: 'test'
2026-12-23T06:11:14.2531269Z   ...
2026-12-23T06:11:16.2834230Z # Subtest: live reserved localization runner to client PDF
2026-12-23T06:11:16.2838200Z not ok 15 - live reserved localization runner to client PDF
2026-12-23T06:11:16.2838868Z   ---
2026-12-23T06:11:16.2839232Z   duration_ms: 2073.600005
2026-12-23T06:11:16.2843113Z   type: 'test'
2026-12-23T06:11:16.2845637Z   location: '/home/runner/work/QA-Workstation-/QA-Workstation-/scripts/check-competitive-dashboard-browser.test.mjs:225:1'
2026-12-23T06:11:16.2846483Z   failureType: 'testCodeFailure'
2026-12-23T06:11:16.2846830Z   error: |-
2026-12-23T06:11:16.2848310Z     Command failed: /opt/hostedtoolcache/node/22.24.0/x64/bin/node /home/runner/work/QA-Workstation-/QA-Workstation-/scripts/client-report.mjs /tmp/qa-dashboard-Jr4ttc/results.json Fixture /tmp/qa-dashboard-Jr4ttc/localization-delivery
2026-12-23T06:11:16.2849551Z     file:///home/runner/work/QA-Workstation-/QA-Workstation-/dashboard.mjs:235
2026-12-23T06:11:16.2851260Z      const findings=r.findings.map(f=>{if(!['locale-mismatch','direction-mismatch','missing-price','currency-format-mismatch','missing-text','text-overflow','page-overflow'].includes(f.kind)||f.selector!==undefined&&!/^#[a-zA-Z][\\w-]{0,63}$/.test(f.selector))throw Error('INVALID_LOCALIZATION_FINDING');return {kind:f.kind,selector:f.selector};});
2026-12-23T06:11:16.2853313Z                                                                                                                                                                                                                                                                           ^
2026-12-23T06:11:16.2853896Z     
2026-12-23T06:11:16.2854134Z     Error: INVALID_LOCALIZATION_FINDING
2026-12-23T06:11:16.2854634Z         at file:///home/runner/work/QA-Workstation-/QA-Workstation-/dashboard.mjs:235:263
2026-12-23T06:11:16.2855115Z         at Array.map (<anonymous>)
2026-12-23T06:11:16.2855575Z         at file:///home/runner/work/QA-Workstation-/QA-Workstation-/dashboard.mjs:235:28
2026-12-23T06:11:16.2856034Z         at Array.map (<anonymous>)
2026-12-23T06:11:16.2856480Z         at file:///home/runner/work/QA-Workstation-/QA-Workstation-/dashboard.mjs:233:30
2026-12-23T06:11:16.2857046Z         at ModuleJob.run (node:internal/modules/esm/module_job:343:25)
2026-12-23T06:11:16.2857676Z         at async onImport.tracePromise.__proto__ (node:internal/modules/esm/loader:681:26)
2026-12-23T06:11:16.2858672Z         at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:117:5)
2026-12-23T06:11:16.2859129Z     
2026-12-23T06:11:16.2859325Z     Node.js v22.24.0
2026-12-23T06:11:16.2859579Z     node:internal/errors:983
2026-12-23T06:11:16.2859872Z       const err = new Error(message);
2026-12-23T06:11:16.2860155Z                   ^
2026-12-23T06:11:16.2860368Z     
2026-12-23T06:11:16.2860996Z     Error: Command failed: /opt/hostedtoolcache/node/22.24.0/x64/bin/node /home/runner/work/QA-Workstation-/QA-Workstation-/dashboard.mjs
2026-12-23T06:11:16.2861733Z         at genericNodeError (node:internal/errors:983:15)
2026-12-23T06:11:16.2862132Z         at wrappedFn (node:internal/errors:537:14)
2026-12-23T06:11:16.2862846Z         at checkExecSyncError (node:child_process:916:11)
2026-12-23T06:11:16.2863241Z         at execFileSync (node:child_process:952:15)
2026-12-23T06:11:16.2863803Z         at file:///home/runner/work/QA-Workstation-/QA-Workstation-/scripts/client-report.mjs:121:5
2026-12-23T06:11:16.2864491Z         at ModuleJob.run (node:internal/modules/esm/module_job:343:25)
2026-12-23T06:11:16.2865106Z         at async onImport.tracePromise.__proto__ (node:internal/modules/esm/loader:681:26)
2026-12-23T06:11:16.2865754Z         at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:117:5) {
2026-12-23T06:11:16.2866233Z       status: 1,
2026-12-23T06:11:16.2866468Z       signal: null,
2026-12-23T06:11:16.2866758Z       output: [ null, null, null ],
2026-12-23T06:11:16.2867024Z       pid: 5663,
2026-12-23T06:11:16.2867259Z       stdout: null,
2026-12-23T06:11:16.2867477Z       stderr: null
2026-12-23T06:11:16.2867709Z     }
2026-12-23T06:11:16.2867892Z     
2026-12-23T06:11:16.2868114Z     Node.js v22.24.0
2026-12-23T06:11:16.2868325Z     
2026-12-23T06:11:16.2868541Z   code: 1
2026-12-23T06:11:16.2868742Z   stack: |-
2026-12-23T06:11:16.2869182Z     file:///home/runner/work/QA-Workstation-/QA-Workstation-/dashboard.mjs:235:263
2026-12-23T06:11:16.2869617Z     Array.map (<anonymous>)
2026-12-23T06:11:16.2870072Z     file:///home/runner/work/QA-Workstation-/QA-Workstation-/dashboard.mjs:235:28
2026-12-23T06:11:16.2870524Z     Array.map (<anonymous>)
2026-12-23T06:11:16.2871200Z     file:///home/runner/work/QA-Workstation-/QA-Workstation-/dashboard.mjs:233:30
2026-12-23T06:11:16.2871764Z     ModuleJob.run (node:internal/modules/esm/module_job:343:25)
2026-12-23T06:11:16.2872623Z     async onImport.tracePromise.__proto__ (node:internal/modules/esm/loader:681:26)
2026-12-23T06:11:16.2873318Z     async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:117:5)
2026-12-23T06:11:16.2873848Z     genericNodeError (node:internal/errors:983:15)
2026-12-23T06:11:16.2874219Z     wrappedFn (node:internal/errors:537:14)
2026-12-23T06:11:16.2874590Z     checkExecSyncError (node:child_process:916:11)
2026-12-23T06:11:16.2874959Z     execFileSync (node:child_process:952:15)
2026-12-23T06:11:16.2875500Z     file:///home/runner/work/QA-Workstation-/QA-Workstation-/scripts/client-report.mjs:121:5
2026-12-23T06:11:16.2876082Z     ModuleJob.run (node:internal/modules/esm/module_job:343:25)
2026-12-23T06:11:16.2876658Z     async onImport.tracePromise.__proto__ (node:internal/modules/esm/loader:681:26)
2026-12-23T06:11:16.2877322Z     async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:117:5) {
2026-12-23T06:11:16.2877881Z     genericNodeError (node:internal/errors:983:15)
2026-12-23T06:11:16.2878397Z     wrappedFn (node:internal/errors:537:14)
2026-12-23T06:11:16.2878811Z     ChildProcess.exithandler (node:child_process:417:12)
2026-12-23T06:11:16.2879210Z     ChildProcess.emit (node:events:519:28)
2026-12-23T06:11:16.2879585Z     maybeClose (node:internal/child_process:1101:16)
2026-12-23T06:11:16.2880067Z     ChildProcess._handle.onexit (node:internal/child_process:304:5)
2026-12-23T06:11:16.2880578Z     Process.callbackTrampoline (node:internal/async_hooks:130:17)
2026-12-23T06:11:16.2880948Z   ...
2026-12-23T06:11:16.3033450Z 1..15
2026-12-23T06:11:16.3033935Z # tests 15
2026-12-23T06:11:16.3034876Z # suites 0
2026-12-23T06:11:16.3035300Z # pass 14
2026-12-23T06:11:16.3035658Z # fail 1
2026-12-23T06:11:16.3036011Z # cancelled 0
2026-12-23T06:11:16.3036434Z # skipped 0
2026-12-23T06:11:16.3036922Z # todo 0
2026-12-23T06:11:16.3037590Z # duration_ms 24620.769429
2026-12-23T06:11:16.3108332Z ##[error]Process completed with exit code 1.
2026-12-23T06:11:16.3315609Z Post job cleanup.
2026-12-23T06:11:16.4212784Z [command]/usr/bin/git version
2026-12-23T06:11:16.4264324Z git version 2.56.1
2026-12-23T06:11:16.4313257Z Temporarily overriding HOME='/home/runner/work/_temp/e03a3a97-2e0e-4704-8a81-b18da5c67e0f' before making global git config changes
2026-12-23T06:11:16.4315349Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T06:11:16.4319789Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:11:16.4369514Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:11:16.4414355Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:11:16.4781006Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:11:16.4826265Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:11:16.5177591Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:11:16.5219668Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:11:16.5718065Z Cleaning up orphan processes
2026-12-23T06:11:16.6281337Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
