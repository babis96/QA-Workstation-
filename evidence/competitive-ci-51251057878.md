2026-12-23T04:53:46.0212020Z Current runner version: '2.338.2'
2026-12-23T04:53:46.0233729Z ##[group]Runner Image Provisioner
2026-12-23T04:53:46.0234519Z Hosted Compute Agent
2026-12-23T04:53:46.0235026Z Version: 20261207.648
2026-12-23T04:53:46.0235590Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T04:53:46.0236268Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T04:53:46.0236840Z Worker ID: {7242b21a-ce7c-4a8e-a7bd-a2fbe84377d0}
2026-12-23T04:53:46.0237413Z Region: centralus
2026-12-23T04:53:46.0237950Z Cloud: Azure
2026-12-23T04:53:46.0238461Z ##[endgroup]
2026-12-23T04:53:46.0239956Z ##[group]Operating System
2026-12-23T04:53:46.0240466Z Ubuntu
2026-12-23T04:53:46.0240887Z 26.04.1
2026-12-23T04:53:46.0241360Z LTS
2026-12-23T04:53:46.0241821Z ##[endgroup]
2026-12-23T04:53:46.0242299Z ##[group]Runner Image
2026-12-23T04:53:46.0242800Z Image: ubuntu-26.04
2026-12-23T04:53:46.0243269Z Version: 20261214.36.1
2026-12-23T04:53:46.0244750Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T04:53:46.0246098Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T04:53:46.0246921Z ##[endgroup]
2026-12-23T04:53:46.0247910Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T04:53:46.0249961Z Contents: read
2026-12-23T04:53:46.0250312Z Metadata: read
2026-12-23T04:53:46.0250709Z ##[endgroup]
2026-12-23T04:53:46.0252056Z Secret source: Actions
2026-12-23T04:53:46.0252648Z Cache mode: write
2026-12-23T04:53:46.0253046Z Prepare workflow directory
2026-12-23T04:53:46.0502376Z Prepare all required actions
2026-12-23T04:53:46.0563897Z Getting action download info
2026-12-23T04:53:46.3658866Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T04:53:46.4534972Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T04:53:46.5349078Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T04:53:46.6827804Z Complete job name: dashboard
2026-12-23T04:53:46.7346231Z ##[group]Run actions/checkout@v4
2026-12-23T04:53:46.7346694Z with:
2026-12-23T04:53:46.7346926Z   persist-credentials: false
2026-12-23T04:53:46.7347212Z   repository: babis96/QA-Workstation-
2026-12-23T04:53:46.7349250Z   token: ***
2026-12-23T04:53:46.7349593Z   ssh-strict: true
2026-12-23T04:53:46.7349824Z   ssh-user: git
2026-12-23T04:53:46.7350046Z   clean: true
2026-12-23T04:53:46.7350280Z   sparse-checkout-cone-mode: true
2026-12-23T04:53:46.7350557Z   fetch-depth: 1
2026-12-23T04:53:46.7350791Z   fetch-tags: false
2026-12-23T04:53:46.7351030Z   show-progress: true
2026-12-23T04:53:46.7351267Z   lfs: false
2026-12-23T04:53:46.7351489Z   submodules: false
2026-12-23T04:53:46.7351731Z   set-safe-directory: true
2026-12-23T04:53:46.7352000Z   allow-unsafe-pr-checkout: false
2026-12-23T04:53:46.7352347Z ##[endgroup]
2026-12-23T04:53:46.7991204Z Syncing repository: babis96/QA-Workstation-
2026-12-23T04:53:46.7992295Z ##[group]Getting Git version info
2026-12-23T04:53:46.7992747Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:53:46.7993344Z [command]/usr/bin/git version
2026-12-23T04:53:46.7993620Z git version 2.56.1
2026-12-23T04:53:46.8002681Z ##[endgroup]
2026-12-23T04:53:46.8013017Z Temporarily overriding HOME='/home/runner/work/_temp/41b4bf89-7407-4931-9168-3b9b17b5baf7' before making global git config changes
2026-12-23T04:53:46.8013792Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:53:46.8016370Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:53:46.8080157Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:53:46.8086116Z ##[group]Initializing the repository
2026-12-23T04:53:46.8086865Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:53:46.8194158Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T04:53:46.8195296Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T04:53:46.8196127Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T04:53:46.8196751Z hint: call:
2026-12-23T04:53:46.8197077Z hint:
2026-12-23T04:53:46.8197504Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T04:53:46.8198033Z hint:
2026-12-23T04:53:46.8198532Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T04:53:46.8199302Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T04:53:46.8200096Z hint:
2026-12-23T04:53:46.8200441Z hint: 	git branch -m <name>
2026-12-23T04:53:46.8200844Z hint:
2026-12-23T04:53:46.8201350Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T04:53:46.8205698Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T04:53:46.8217731Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T04:53:46.8264295Z ##[endgroup]
2026-12-23T04:53:46.8264949Z ##[group]Disabling automatic garbage collection
2026-12-23T04:53:46.8267546Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T04:53:46.8297899Z ##[endgroup]
2026-12-23T04:53:46.8298525Z ##[group]Setting up auth
2026-12-23T04:53:46.8303280Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:53:46.8342023Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:53:46.8706359Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:53:46.8733400Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:53:46.8938124Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:53:46.8964152Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:53:46.9167676Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T04:53:46.9199592Z ##[endgroup]
2026-12-23T04:53:46.9200193Z ##[group]Fetching the repository
2026-12-23T04:53:46.9205943Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +7738d25789998f9e7c5f632fbcda6b64bf364597:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:53:47.4214425Z From https://github.com/babis96/QA-Workstation-
2026-12-23T04:53:47.4215145Z  * [new ref]         7738d25789998f9e7c5f632fbcda6b64bf364597 -> origin/design/qa-competitive-advantage
2026-12-23T04:53:47.4217734Z ##[endgroup]
2026-12-23T04:53:47.4218197Z ##[group]Determining the checkout info
2026-12-23T04:53:47.4219752Z ##[endgroup]
2026-12-23T04:53:47.4224032Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T04:53:47.4269734Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T04:53:47.4292761Z ##[group]Checking out the ref
2026-12-23T04:53:47.4295177Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:53:47.4517840Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T04:53:47.4522419Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T04:53:47.4527636Z ##[endgroup]
2026-12-23T04:53:47.4562253Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T04:53:47.4580817Z 7738d25789998f9e7c5f632fbcda6b64bf364597
2026-12-23T04:53:47.4587544Z ##[group]Removing auth
2026-12-23T04:53:47.4589674Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:53:47.4612801Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:53:47.4834705Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:53:47.4852182Z http.https://github.com/.extraheader
2026-12-23T04:53:47.4857670Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T04:53:47.4885075Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:53:47.5108962Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:53:47.5132274Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:53:47.5403781Z ##[endgroup]
2026-12-23T04:53:47.5901894Z ##[group]Run actions/setup-node@v4
2026-12-23T04:53:47.5902245Z with:
2026-12-23T04:53:47.5902489Z   node-version: 22
2026-12-23T04:53:47.5903313Z   always-auth: false
2026-12-23T04:53:47.5904062Z   check-latest: false
2026-12-23T04:53:47.5907213Z   token: ***
2026-12-23T04:53:47.5907482Z ##[endgroup]
2026-12-23T04:53:47.6810251Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T04:53:47.6813291Z (node:2219) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:53:47.6814490Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:53:47.6815561Z ##[group]Environment details
2026-12-23T04:53:47.9715409Z node: v22.24.0
2026-12-23T04:53:47.9716415Z npm: 10.9.9
2026-12-23T04:53:47.9717186Z yarn: 1.22.22
2026-12-23T04:53:47.9718774Z ##[endgroup]
2026-12-23T04:53:47.9852157Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T04:53:47.9853645Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T04:53:47.9895078Z shell: /usr/bin/bash -e {0}
2026-12-23T04:53:47.9895825Z ##[endgroup]
2026-12-23T04:53:48.0246268Z TAP version 13
2026-12-23T04:53:48.1846200Z # Subtest: missing approval never reports coverage
2026-12-23T04:53:48.1847950Z ok 1 - missing approval never reports coverage
2026-12-23T04:53:48.1849112Z   ---
2026-12-23T04:53:48.1850245Z   duration_ms: 26.949642
2026-12-23T04:53:48.1851322Z   type: 'test'
2026-12-23T04:53:48.1852234Z   ...
2026-12-23T04:53:48.1853441Z # Subtest: approved scope retains missing requirements
2026-12-23T04:53:48.1854809Z ok 2 - approved scope retains missing requirements
2026-12-23T04:53:48.1855958Z   ---
2026-12-23T04:53:48.1856868Z   duration_ms: 28.49639
2026-12-23T04:53:48.1857844Z   type: 'test'
2026-12-23T04:53:48.1858823Z   ...
2026-12-23T04:53:48.1860143Z # Subtest: wrong run fails closed
2026-12-23T04:53:48.1861243Z ok 3 - wrong run fails closed
2026-12-23T04:53:48.1861972Z   ---
2026-12-23T04:53:48.1862626Z   duration_ms: 26.137265
2026-12-23T04:53:48.1863331Z   type: 'test'
2026-12-23T04:53:48.1863985Z   ...
2026-12-23T04:53:48.1864800Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:53:48.1865913Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:53:48.1866835Z   ---
2026-12-23T04:53:48.1867457Z   duration_ms: 26.02842
2026-12-23T04:53:48.1868141Z   type: 'test'
2026-12-23T04:53:48.1868722Z   ...
2026-12-23T04:53:48.1869739Z # Subtest: out of scope fails closed
2026-12-23T04:53:48.1870573Z ok 5 - out of scope fails closed
2026-12-23T04:53:48.1871209Z   ---
2026-12-23T04:53:48.1871708Z   duration_ms: 25.277375
2026-12-23T04:53:48.1872293Z   type: 'test'
2026-12-23T04:53:48.1872844Z   ...
2026-12-23T04:53:48.1908611Z 1..5
2026-12-23T04:53:48.1909238Z # tests 5
2026-12-23T04:53:48.1910124Z # suites 0
2026-12-23T04:53:48.1910627Z # pass 5
2026-12-23T04:53:48.1911113Z # fail 0
2026-12-23T04:53:48.1911599Z # cancelled 0
2026-12-23T04:53:48.1920202Z # skipped 0
2026-12-23T04:53:48.1920813Z # todo 0
2026-12-23T04:53:48.1921329Z # duration_ms 174.248145
2026-12-23T04:53:48.2004253Z ##[group]Run npm ci --ignore-scripts
2026-12-23T04:53:48.2004983Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T04:53:48.2036514Z shell: /usr/bin/bash -e {0}
2026-12-23T04:53:48.2037092Z ##[endgroup]
2026-12-23T04:53:48.8840439Z 
2026-12-23T04:53:48.8841745Z added 5 packages, and audited 6 packages in 642ms
2026-12-23T04:53:48.8845354Z 
2026-12-23T04:53:48.9156051Z found 0 vulnerabilities
2026-12-23T04:53:48.9207463Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T04:53:48.9208582Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T04:53:48.9241136Z shell: /usr/bin/bash -e {0}
2026-12-23T04:53:48.9241716Z ##[endgroup]
2026-12-23T04:53:49.3656254Z Installing dependencies...
2026-12-23T04:53:49.3721877Z Switching to root user to install dependencies...
2026-12-23T04:53:49.4551660Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:53:49.4901449Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T04:53:49.5072243Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T04:53:49.5095861Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T04:53:49.5124278Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T04:53:49.5155151Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T04:53:49.5213023Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T04:53:49.5466080Z Get:8 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T04:53:49.5529819Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T04:53:49.5626434Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T04:53:49.5780594Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T04:53:49.5788671Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T04:53:49.5804668Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T04:53:49.5870594Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T04:53:49.5880530Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T04:53:49.5881627Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T04:53:49.5882683Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T04:53:49.5925853Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T04:53:49.6408236Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T04:53:49.6434102Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T04:53:49.6447719Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T04:53:49.6460797Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T04:53:49.6470285Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T04:53:51.5972621Z Fetched 6229 kB in 0s (16.0 MB/s)
2026-12-23T04:53:52.0794333Z Reading package lists...
2026-12-23T04:53:52.1029800Z Reading package lists...
2026-12-23T04:53:52.2420635Z Building dependency tree...
2026-12-23T04:53:52.2445781Z Reading state information...
2026-12-23T04:53:52.2671282Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T04:53:52.2671726Z libasound2t64 set to manually installed.
2026-12-23T04:53:52.2672145Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:53:52.2672558Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T04:53:52.2672951Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:53:52.2673314Z libatk1.0-0t64 set to manually installed.
2026-12-23T04:53:52.2673689Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:53:52.2674355Z libatspi2.0-0t64 set to manually installed.
2026-12-23T04:53:52.2674591Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T04:53:52.2674823Z libcairo2 set to manually installed.
2026-12-23T04:53:52.2675082Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T04:53:52.2675354Z libcups2t64 set to manually installed.
2026-12-23T04:53:52.2675605Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T04:53:52.2675846Z libdbus-1-3 set to manually installed.
2026-12-23T04:53:52.2676104Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T04:53:52.2676357Z libdrm2 set to manually installed.
2026-12-23T04:53:52.2676601Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T04:53:52.2676852Z libgbm1 set to manually installed.
2026-12-23T04:53:52.2677097Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T04:53:52.2677357Z libglib2.0-0t64 set to manually installed.
2026-12-23T04:53:52.2677623Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T04:53:52.2677867Z libnspr4 set to manually installed.
2026-12-23T04:53:52.2678109Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T04:53:52.2678348Z libnss3 set to manually installed.
2026-12-23T04:53:52.2678594Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T04:53:52.2678836Z libx11-6 set to manually installed.
2026-12-23T04:53:52.2679067Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T04:53:52.2679296Z libxcb1 set to manually installed.
2026-12-23T04:53:52.2679850Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T04:53:52.2680242Z libxcomposite1 set to manually installed.
2026-12-23T04:53:52.2680605Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T04:53:52.2680947Z libxdamage1 set to manually installed.
2026-12-23T04:53:52.2681306Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T04:53:52.2681664Z libxext6 set to manually installed.
2026-12-23T04:53:52.2682021Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T04:53:52.2682383Z libxfixes3 set to manually installed.
2026-12-23T04:53:52.2682618Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T04:53:52.2682861Z libxkbcommon0 set to manually installed.
2026-12-23T04:53:52.2683109Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T04:53:52.2683352Z libxrandr2 set to manually installed.
2026-12-23T04:53:52.2683685Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T04:53:52.2684158Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T04:53:52.2684665Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T04:53:52.2684944Z libfontconfig1 set to manually installed.
2026-12-23T04:53:52.2685222Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T04:53:52.2685495Z libfreetype6 set to manually installed.
2026-12-23T04:53:52.2685762Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T04:53:52.2686028Z fonts-liberation set to manually installed.
2026-12-23T04:53:52.3090298Z Solving dependencies...
2026-12-23T04:53:52.3747829Z The following additional packages will be installed:
2026-12-23T04:53:52.3752891Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T04:53:52.3759090Z Recommended packages:
2026-12-23T04:53:52.3759656Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T04:53:52.3939495Z The following NEW packages will be installed:
2026-12-23T04:53:52.3939853Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T04:53:52.3942962Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T04:53:52.3943224Z   xfonts-utils
2026-12-23T04:53:52.3945612Z The following packages will be upgraded:
2026-12-23T04:53:52.3947978Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T04:53:52.4109924Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:53:52.4110435Z Need to get 22.2 MB of archives.
2026-12-23T04:53:52.4113435Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T04:53:52.4113761Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:53:52.4318803Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T04:53:52.4900489Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T04:53:52.7193066Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T04:53:52.7801977Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T04:53:52.8787788Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T04:53:53.1692917Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T04:53:53.2079814Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T04:53:53.2795730Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T04:53:53.2840517Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T04:53:53.2947286Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T04:53:53.2964738Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T04:53:53.3012979Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T04:53:53.5488494Z Fetched 22.2 MB in 1s (24.6 MB/s)
2026-12-23T04:53:53.5708286Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T04:53:53.5936758Z (Reading database ... 
2026-12-23T04:53:53.5937225Z (Reading database ... 5%
2026-12-23T04:53:53.5937535Z (Reading database ... 10%
2026-12-23T04:53:53.5937772Z (Reading database ... 15%
2026-12-23T04:53:53.5937998Z (Reading database ... 20%
2026-12-23T04:53:53.5938171Z (Reading database ... 25%
2026-12-23T04:53:53.5938326Z (Reading database ... 30%
2026-12-23T04:53:53.5938476Z (Reading database ... 35%
2026-12-23T04:53:53.5938623Z (Reading database ... 40%
2026-12-23T04:53:53.5938771Z (Reading database ... 45%
2026-12-23T04:53:53.5938922Z (Reading database ... 50%
2026-12-23T04:53:53.6459986Z (Reading database ... 55%
2026-12-23T04:53:53.7021306Z (Reading database ... 60%
2026-12-23T04:53:53.7326334Z (Reading database ... 65%
2026-12-23T04:53:53.7637411Z (Reading database ... 70%
2026-12-23T04:53:53.7933484Z (Reading database ... 75%
2026-12-23T04:53:53.8595958Z (Reading database ... 80%
2026-12-23T04:53:53.9500705Z (Reading database ... 85%
2026-12-23T04:53:54.1049907Z (Reading database ... 90%
2026-12-23T04:53:54.2141489Z (Reading database ... 95%
2026-12-23T04:53:54.2142173Z (Reading database ... 100%
2026-12-23T04:53:54.2142573Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T04:53:54.2179200Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T04:53:54.2259613Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:53:54.3228064Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T04:53:54.3334603Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T04:53:54.3340966Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:53:54.4142496Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T04:53:54.4250078Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T04:53:54.4256065Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:53:54.4460243Z Selecting previously unselected package fonts-unifont.
2026-12-23T04:53:54.4565108Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T04:53:54.4571493Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:53:54.6545219Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T04:53:54.6650587Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T04:53:54.6766182Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:53:54.8232350Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:53:54.8262325Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:53:54.8592062Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:53:54.8610630Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:53:54.8919201Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:53:54.8937845Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:53:54.9148095Z Selecting previously unselected package xfonts-encodings.
2026-12-23T04:53:54.9253197Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T04:53:54.9259121Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:53:54.9492308Z Selecting previously unselected package xfonts-utils.
2026-12-23T04:53:54.9597540Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T04:53:54.9603100Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:53:54.9906903Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T04:53:55.0014221Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T04:53:55.0021396Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:53:55.0334349Z Selecting previously unselected package xfonts-scalable.
2026-12-23T04:53:55.0441441Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T04:53:55.0486746Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:53:55.0872956Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:53:55.0892792Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:53:55.1008857Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:53:55.1024917Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:53:55.1039615Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:53:55.1054129Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:53:55.1099972Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T04:53:55.1112564Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:53:55.1127930Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:53:55.1143759Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:53:55.1158601Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:53:55.1202866Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:53:55.1545641Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:53:55.1859910Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:53:55.3719156Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:53:55.3740253Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:53:55.3749123Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:53:55.8721855Z 
2026-12-23T04:53:55.8722418Z Running kernel seems to be up-to-date.
2026-12-23T04:53:55.8722688Z 
2026-12-23T04:53:55.8723140Z Restarting services...
2026-12-23T04:53:55.8791794Z 
2026-12-23T04:53:55.8792124Z Service restarts being deferred:
2026-12-23T04:53:55.8794981Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:53:55.8795226Z 
2026-12-23T04:53:55.8795867Z No containers need to be restarted.
2026-12-23T04:53:55.8796090Z 
2026-12-23T04:53:55.8796284Z No user sessions are running outdated binaries.
2026-12-23T04:53:55.8796493Z 
2026-12-23T04:53:55.8796758Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:53:56.5397886Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T04:53:56.8661883Z |                                                                                |   0% of 207.9 MiB
2026-12-23T04:53:57.1597419Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T04:53:57.2189878Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T04:53:57.2862400Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T04:53:57.3489032Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T04:53:57.4065459Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T04:53:57.4673779Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T04:53:57.5330978Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T04:53:57.5869699Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T04:53:57.6387115Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T04:53:57.6923703Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T04:53:59.3081527Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T04:53:59.3082746Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T04:53:59.5743262Z |                                                                                |   0% of 2.2 MiB
2026-12-23T04:53:59.5979512Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T04:53:59.6091708Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T04:53:59.6148607Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T04:53:59.6188454Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T04:53:59.6222776Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T04:53:59.6255082Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T04:53:59.6277642Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T04:53:59.6295874Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T04:53:59.6313870Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T04:53:59.6328206Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T04:53:59.6687186Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T04:53:59.6689115Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T04:53:59.9743988Z |                                                                                |   0% of 131.6 MiB
2026-12-23T04:54:00.2022219Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T04:54:00.2320569Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T04:54:00.2684614Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T04:54:00.3064741Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T04:54:00.3520081Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T04:54:00.3939497Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T04:54:00.4356523Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T04:54:00.4733657Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T04:54:00.5125824Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T04:54:00.5519568Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T04:54:01.7738869Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T04:54:01.7944203Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T04:54:01.7944596Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T04:54:01.7983308Z shell: /usr/bin/bash -e {0}
2026-12-23T04:54:01.7983551Z ##[endgroup]
2026-12-23T04:54:01.8194712Z Reading package lists...
2026-12-23T04:54:01.9664832Z Building dependency tree...
2026-12-23T04:54:01.9670006Z Reading state information...
2026-12-23T04:54:02.0740757Z Solving dependencies...
2026-12-23T04:54:02.1437055Z The following additional packages will be installed:
2026-12-23T04:54:02.1446657Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T04:54:02.1448474Z Suggested packages:
2026-12-23T04:54:02.1448899Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T04:54:02.1449518Z   fonts-arphic-uming fonts-nanum
2026-12-23T04:54:02.1582132Z The following NEW packages will be installed:
2026-12-23T04:54:02.1585769Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T04:54:02.1749288Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:54:02.1749924Z Need to get 3607 kB of archives.
2026-12-23T04:54:02.1750352Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T04:54:02.1750853Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:54:02.2026246Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T04:54:02.2743328Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T04:54:02.2805803Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T04:54:02.3528051Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T04:54:02.5344899Z Fetched 3607 kB in 0s (18.3 MB/s)
2026-12-23T04:54:02.5501670Z Selecting previously unselected package poppler-data.
2026-12-23T04:54:02.5546593Z (Reading database ... 
2026-12-23T04:54:02.5547597Z (Reading database ... 5%
2026-12-23T04:54:02.5548135Z (Reading database ... 10%
2026-12-23T04:54:02.5548649Z (Reading database ... 15%
2026-12-23T04:54:02.5549186Z (Reading database ... 20%
2026-12-23T04:54:02.5549792Z (Reading database ... 25%
2026-12-23T04:54:02.5550300Z (Reading database ... 30%
2026-12-23T04:54:02.5550833Z (Reading database ... 35%
2026-12-23T04:54:02.5551357Z (Reading database ... 40%
2026-12-23T04:54:02.5551809Z (Reading database ... 45%
2026-12-23T04:54:02.5552316Z (Reading database ... 50%
2026-12-23T04:54:02.5571045Z (Reading database ... 55%
2026-12-23T04:54:02.5654181Z (Reading database ... 60%
2026-12-23T04:54:02.5670895Z (Reading database ... 65%
2026-12-23T04:54:02.5684748Z (Reading database ... 70%
2026-12-23T04:54:02.5699980Z (Reading database ... 75%
2026-12-23T04:54:02.5740617Z (Reading database ... 80%
2026-12-23T04:54:02.5842946Z (Reading database ... 85%
2026-12-23T04:54:02.5982412Z (Reading database ... 90%
2026-12-23T04:54:02.6048816Z (Reading database ... 95%
2026-12-23T04:54:02.6049121Z (Reading database ... 100%
2026-12-23T04:54:02.6049675Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T04:54:02.6083430Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T04:54:02.6091083Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T04:54:02.7231056Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T04:54:02.7338653Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T04:54:02.7348650Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:54:02.7562774Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T04:54:02.7665887Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:54:02.7671782Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:54:02.8003948Z Selecting previously unselected package poppler-utils.
2026-12-23T04:54:02.8119288Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:54:02.8127387Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:54:02.8519659Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:54:02.8537953Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T04:54:02.8595676Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:54:02.8611889Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:54:02.8628738Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:54:02.8725867Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:54:02.8738816Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:54:02.8747219Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:54:03.2431287Z 
2026-12-23T04:54:03.2432079Z Running kernel seems to be up-to-date.
2026-12-23T04:54:03.2432353Z 
2026-12-23T04:54:03.2432426Z Restarting services...
2026-12-23T04:54:03.2488579Z 
2026-12-23T04:54:03.2488963Z Service restarts being deferred:
2026-12-23T04:54:03.2489242Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:54:03.2489552Z 
2026-12-23T04:54:03.2489746Z No containers need to be restarted.
2026-12-23T04:54:03.2489918Z 
2026-12-23T04:54:03.2490053Z No user sessions are running outdated binaries.
2026-12-23T04:54:03.2490192Z 
2026-12-23T04:54:03.2490365Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:54:03.9388517Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T04:54:03.9388941Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T04:54:03.9419722Z shell: /usr/bin/bash -e {0}
2026-12-23T04:54:03.9419879Z env:
2026-12-23T04:54:03.9420053Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T04:54:03.9420273Z ##[endgroup]
2026-12-23T04:54:03.9724268Z TAP version 13
2026-12-23T04:54:04.4666990Z # Subtest: Chromium renders approved coverage
2026-12-23T04:54:04.4670764Z ok 1 - Chromium renders approved coverage
2026-12-23T04:54:04.4671714Z   ---
2026-12-23T04:54:04.4671919Z   duration_ms: 230.381886
2026-12-23T04:54:04.4672134Z   type: 'test'
2026-12-23T04:54:04.4672314Z   ...
2026-12-23T04:54:04.7069923Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:54:04.7070479Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:54:04.7070841Z   ---
2026-12-23T04:54:04.7071249Z   duration_ms: 188.912992
2026-12-23T04:54:04.7086073Z   type: 'test'
2026-12-23T04:54:04.7086295Z   ...
2026-12-23T04:54:04.7086564Z # Subtest: financial report rejects foreign site
2026-12-23T04:54:04.7086961Z ok 3 - financial report rejects foreign site
2026-12-23T04:54:04.7087207Z   ---
2026-12-23T04:54:04.7087330Z   duration_ms: 27.697783
2026-12-23T04:54:04.7087474Z   type: 'test'
2026-12-23T04:54:04.7087589Z   ...
2026-12-23T04:54:06.0150526Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T04:54:06.0151212Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T04:54:06.0151531Z   ---
2026-12-23T04:54:06.0151727Z   duration_ms: 642.87299
2026-12-23T04:54:06.0151981Z   type: 'test'
2026-12-23T04:54:06.0152213Z   ...
2026-12-23T04:54:06.0152924Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:54:06.0153798Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:54:06.0154299Z   ---
2026-12-23T04:54:06.0162212Z   duration_ms: 692.256955
2026-12-23T04:54:06.0163916Z   type: 'test'
2026-12-23T04:54:06.0164349Z   ...
2026-12-23T04:54:06.8362466Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:54:06.8363396Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:54:06.8363786Z   ---
2026-12-23T04:54:06.8363977Z   duration_ms: 794.842319
2026-12-23T04:54:06.8364213Z   type: 'test'
2026-12-23T04:54:06.8364393Z   ...
2026-12-23T04:54:06.8364650Z # Subtest: evidence report rejects foreign scope
2026-12-23T04:54:06.8365453Z ok 7 - evidence report rejects foreign scope
2026-12-23T04:54:06.8366226Z   ---
2026-12-23T04:54:06.8366417Z   duration_ms: 26.457649
2026-12-23T04:54:06.8366676Z   type: 'test'
2026-12-23T04:54:06.8366878Z   ...
2026-12-23T04:54:08.0036278Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T04:54:08.0044314Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T04:54:08.0044748Z   ---
2026-12-23T04:54:08.0045127Z   duration_ms: 553.369594
2026-12-23T04:54:08.0045381Z   type: 'test'
2026-12-23T04:54:08.0045592Z   ...
2026-12-23T04:54:08.0046001Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T04:54:08.0046594Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T04:54:08.0046991Z   ---
2026-12-23T04:54:08.0047176Z   duration_ms: 641.520928
2026-12-23T04:54:08.0047380Z   type: 'test'
2026-12-23T04:54:08.0047552Z   ...
2026-12-23T04:54:08.0235481Z 1..9
2026-12-23T04:54:08.0235701Z # tests 9
2026-12-23T04:54:08.0235888Z # suites 0
2026-12-23T04:54:08.0236347Z # pass 9
2026-12-23T04:54:08.0236524Z # fail 0
2026-12-23T04:54:08.0238307Z # cancelled 0
2026-12-23T04:54:08.0238606Z # skipped 0
2026-12-23T04:54:08.0238785Z # todo 0
2026-12-23T04:54:08.0238982Z # duration_ms 4057.878442
2026-12-23T04:54:08.0336243Z ##[group]Run actions/upload-artifact@v4
2026-12-23T04:54:08.0336420Z with:
2026-12-23T04:54:08.0336559Z   name: synthetic-financial-visual-proof
2026-12-23T04:54:08.0336753Z   path: /tmp/competitive-financial*
2026-12-23T04:54:08.0336931Z   retention-days: 1
2026-12-23T04:54:08.0337075Z   if-no-files-found: error
2026-12-23T04:54:08.0337220Z   compression-level: 6
2026-12-23T04:54:08.0337351Z   overwrite: false
2026-12-23T04:54:08.0337482Z   include-hidden-files: false
2026-12-23T04:54:08.0337637Z ##[endgroup]
2026-12-23T04:54:08.1400512Z (node:3814) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:54:08.1401337Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:54:08.1453697Z With the provided path, there will be 5 files uploaded
2026-12-23T04:54:08.1457308Z Artifact name is valid!
2026-12-23T04:54:08.1457720Z Root directory input is valid!
2026-12-23T04:54:08.3980200Z Beginning upload of artifact content to blob storage
2026-12-23T04:54:08.4209041Z (node:3814) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T04:54:08.7132476Z Uploaded bytes 413279
2026-12-23T04:54:08.7570183Z Finished uploading artifact content to blob storage!
2026-12-23T04:54:08.7570837Z SHA256 digest of uploaded artifact zip is 948e0c285c71d1d4d42a8c73d1525c7d3257673ddf0eb3ce8444a3d25e037b14
2026-12-23T04:54:08.7572196Z Finalizing artifact upload
2026-12-23T04:54:09.1223155Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17627048820
2026-12-23T04:54:09.1224021Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 413279 bytes. Artifact ID is 17627048820
2026-12-23T04:54:09.1228093Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51251057878/artifacts/17627048820
2026-12-23T04:54:09.1343459Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T04:54:09.1343854Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T04:54:09.1374844Z shell: /usr/bin/bash -e {0}
2026-12-23T04:54:09.1375016Z ##[endgroup]
2026-12-23T04:54:09.1692289Z TAP version 13
2026-12-23T04:54:09.4037104Z # (node:3833) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:54:09.4037811Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:54:10.7535247Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:54:10.7541260Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:54:10.7541688Z   ---
2026-12-23T04:54:10.7541910Z   duration_ms: 1347.314121
2026-12-23T04:54:10.7542139Z   type: 'test'
2026-12-23T04:54:10.7542329Z   ...
2026-12-23T04:54:12.1160028Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:54:12.1160731Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T04:54:12.1161006Z   ---
2026-12-23T04:54:12.1161174Z   duration_ms: 1361.821175
2026-12-23T04:54:12.1161331Z   type: 'test'
2026-12-23T04:54:12.1161460Z   ...
2026-12-23T04:54:12.2275830Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T04:54:12.2276336Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T04:54:12.2276641Z   ---
2026-12-23T04:54:12.2276835Z   duration_ms: 115.885361
2026-12-23T04:54:12.2277049Z   type: 'test'
2026-12-23T04:54:12.2277243Z   ...
2026-12-23T04:54:12.3295121Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T04:54:12.3295618Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T04:54:12.3295908Z   ---
2026-12-23T04:54:12.3296116Z   duration_ms: 101.785073
2026-12-23T04:54:12.3296337Z   type: 'test'
2026-12-23T04:54:12.3296517Z   ...
2026-12-23T04:54:12.4290060Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T04:54:12.4290583Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T04:54:12.4290946Z   ---
2026-12-23T04:54:12.4291239Z   duration_ms: 99.485258
2026-12-23T04:54:12.4291474Z   type: 'test'
2026-12-23T04:54:12.4291653Z   ...
2026-12-23T04:54:12.5214177Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T04:54:12.5214638Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T04:54:12.5214839Z   ---
2026-12-23T04:54:12.5215002Z   duration_ms: 92.33492
2026-12-23T04:54:12.5215215Z   type: 'test'
2026-12-23T04:54:12.5215342Z   ...
2026-12-23T04:54:12.6264411Z # Subtest: Chromium adapter generic unknown
2026-12-23T04:54:12.6267463Z ok 7 - Chromium adapter generic unknown
2026-12-23T04:54:12.6269129Z   ---
2026-12-23T04:54:12.6274797Z   duration_ms: 103.928452
2026-12-23T04:54:12.6275285Z   type: 'test'
2026-12-23T04:54:12.6275507Z   ...
2026-12-23T04:54:12.7354924Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T04:54:12.7355468Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T04:54:12.7355715Z   ---
2026-12-23T04:54:12.7355871Z   duration_ms: 109.680574
2026-12-23T04:54:12.7356064Z   type: 'test'
2026-12-23T04:54:12.7356206Z   ...
2026-12-23T04:54:12.8688523Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T04:54:12.8689248Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T04:54:12.8690133Z   ---
2026-12-23T04:54:12.8690470Z   duration_ms: 133.332178
2026-12-23T04:54:12.8690794Z   type: 'test'
2026-12-23T04:54:12.8691177Z   ...
2026-12-23T04:54:12.9940418Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T04:54:12.9941357Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T04:54:12.9941780Z   ---
2026-12-23T04:54:12.9942079Z   duration_ms: 125.323715
2026-12-23T04:54:12.9942426Z   type: 'test'
2026-12-23T04:54:12.9942699Z   ...
2026-12-23T04:54:13.1184139Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T04:54:13.1184608Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T04:54:13.1184854Z   ---
2026-12-23T04:54:13.1185004Z   duration_ms: 124.248712
2026-12-23T04:54:13.1185277Z   type: 'test'
2026-12-23T04:54:13.1185401Z   ...
2026-12-23T04:54:13.2436489Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T04:54:13.2437252Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T04:54:13.2437672Z   ---
2026-12-23T04:54:13.2437929Z   duration_ms: 125.196413
2026-12-23T04:54:13.2438223Z   type: 'test'
2026-12-23T04:54:13.2438442Z   ...
2026-12-23T04:54:13.3763904Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T04:54:13.3764826Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T04:54:13.3765563Z   ---
2026-12-23T04:54:13.3765976Z   duration_ms: 128.237229
2026-12-23T04:54:13.3766368Z   type: 'test'
2026-12-23T04:54:13.3766712Z   ...
2026-12-23T04:54:13.3767329Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T04:54:13.3768102Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T04:54:13.3768665Z   ---
2026-12-23T04:54:13.3768991Z   duration_ms: 0.566917
2026-12-23T04:54:13.3769474Z   type: 'test'
2026-12-23T04:54:13.3769793Z   ...
2026-12-23T04:54:13.3770137Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T04:54:13.3770616Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T04:54:13.3770932Z   ---
2026-12-23T04:54:13.3771129Z   duration_ms: 0.11233
2026-12-23T04:54:13.3771334Z   type: 'test'
2026-12-23T04:54:13.3771512Z   ...
2026-12-23T04:54:13.3771822Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T04:54:13.3772286Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T04:54:13.3772600Z   ---
2026-12-23T04:54:13.3772780Z   duration_ms: 0.101653
2026-12-23T04:54:13.3772999Z   type: 'test'
2026-12-23T04:54:13.3773186Z   ...
2026-12-23T04:54:13.3773563Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T04:54:13.3774158Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T04:54:13.3774539Z   ---
2026-12-23T04:54:13.3774712Z   duration_ms: 0.340524
2026-12-23T04:54:13.3774927Z   type: 'test'
2026-12-23T04:54:13.3775106Z   ...
2026-12-23T04:54:13.3775456Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T04:54:13.3776004Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T04:54:13.3776356Z   ---
2026-12-23T04:54:13.3776538Z   duration_ms: 0.064838
2026-12-23T04:54:13.3776741Z   type: 'test'
2026-12-23T04:54:13.3776928Z   ...
2026-12-23T04:54:13.3777238Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T04:54:13.3777693Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T04:54:13.3778014Z   ---
2026-12-23T04:54:13.3778192Z   duration_ms: 0.074693
2026-12-23T04:54:13.3778400Z   type: 'test'
2026-12-23T04:54:13.3778585Z   ...
2026-12-23T04:54:15.1477444Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:54:15.1478367Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:54:15.1478829Z   ---
2026-12-23T04:54:15.1479039Z   duration_ms: 1771.051294
2026-12-23T04:54:15.1479266Z   type: 'test'
2026-12-23T04:54:15.1479575Z   ...
2026-12-23T04:54:17.1225596Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:54:17.1226657Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:54:17.1227488Z   ---
2026-12-23T04:54:17.1227708Z   duration_ms: 1974.877417
2026-12-23T04:54:17.1227879Z   type: 'test'
2026-12-23T04:54:17.1228006Z   ...
2026-12-23T04:54:17.1228243Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T04:54:17.1228833Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T04:54:17.1229052Z   ---
2026-12-23T04:54:17.1229174Z   duration_ms: 0.404862
2026-12-23T04:54:17.1229602Z   type: 'test'
2026-12-23T04:54:17.1229729Z   ...
2026-12-23T04:54:19.0747784Z # Subtest: functional guarded platform fixture generic
2026-12-23T04:54:19.0748389Z ok 23 - functional guarded platform fixture generic
2026-12-23T04:54:19.0748631Z   ---
2026-12-23T04:54:19.0748786Z   duration_ms: 1951.643658
2026-12-23T04:54:19.0748973Z   type: 'test'
2026-12-23T04:54:19.0749100Z   ...
2026-12-23T04:54:21.1370003Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T04:54:21.1370874Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T04:54:21.1371192Z   ---
2026-12-23T04:54:21.1371332Z   duration_ms: 2062.59818
2026-12-23T04:54:21.1371494Z   type: 'test'
2026-12-23T04:54:21.1371617Z   ...
2026-12-23T04:54:23.0908156Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T04:54:23.0908965Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T04:54:23.0909656Z   ---
2026-12-23T04:54:23.0910053Z   duration_ms: 1953.810215
2026-12-23T04:54:23.0910393Z   type: 'test'
2026-12-23T04:54:23.0910552Z   ...
2026-12-23T04:54:25.1556404Z # Subtest: functional guarded platform fixture Magento
2026-12-23T04:54:25.1557125Z ok 26 - functional guarded platform fixture Magento
2026-12-23T04:54:25.1557432Z   ---
2026-12-23T04:54:25.1557631Z   duration_ms: 2064.575719
2026-12-23T04:54:25.1557852Z   type: 'test'
2026-12-23T04:54:25.1558044Z   ...
2026-12-23T04:54:28.1688099Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T04:54:28.1688863Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T04:54:28.1689560Z   ---
2026-12-23T04:54:28.1689912Z   duration_ms: 3009.604661
2026-12-23T04:54:28.1690274Z   type: 'test'
2026-12-23T04:54:28.1690599Z   ...
2026-12-23T04:54:28.1691040Z # Subtest: financial threshold boundaries after discount
2026-12-23T04:54:28.1691654Z ok 28 - financial threshold boundaries after discount
2026-12-23T04:54:28.1692080Z   ---
2026-12-23T04:54:28.1692387Z   duration_ms: 0.449259
2026-12-23T04:54:28.1692731Z   type: 'test'
2026-12-23T04:54:28.1693065Z   ...
2026-12-23T04:54:28.1693580Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:54:28.1695010Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:54:28.1695510Z   ---
2026-12-23T04:54:28.1695826Z   duration_ms: 0.221335
2026-12-23T04:54:28.1696180Z   type: 'test'
2026-12-23T04:54:28.1696493Z   ...
2026-12-23T04:54:28.1696977Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T04:54:28.1697635Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T04:54:28.1698093Z   ---
2026-12-23T04:54:28.1698400Z   duration_ms: 0.162726
2026-12-23T04:54:28.1698751Z   type: 'test'
2026-12-23T04:54:28.1699062Z   ...
2026-12-23T04:54:28.1699671Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T04:54:28.1700293Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T04:54:28.1700729Z   ---
2026-12-23T04:54:28.1701032Z   duration_ms: 0.076856
2026-12-23T04:54:28.1701378Z   type: 'test'
2026-12-23T04:54:28.1701684Z   ...
2026-12-23T04:54:28.3413801Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:54:28.3415246Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:54:28.3415716Z   ---
2026-12-23T04:54:28.3415865Z   duration_ms: 174.726196
2026-12-23T04:54:28.3416079Z   type: 'test'
2026-12-23T04:54:28.3416216Z   ...
2026-12-23T04:54:29.3206960Z # Subtest: guarded selector recovery approved
2026-12-23T04:54:29.3207663Z ok 33 - guarded selector recovery approved
2026-12-23T04:54:29.3208260Z   ---
2026-12-23T04:54:29.3208431Z   duration_ms: 979.544672
2026-12-23T04:54:29.3208599Z   type: 'test'
2026-12-23T04:54:29.3208731Z   ...
2026-12-23T04:54:30.2909001Z # Subtest: guarded selector recovery missing
2026-12-23T04:54:30.2909855Z ok 34 - guarded selector recovery missing
2026-12-23T04:54:30.2910361Z   ---
2026-12-23T04:54:30.2910813Z   duration_ms: 970.256442
2026-12-23T04:54:30.2911371Z   type: 'test'
2026-12-23T04:54:30.2911669Z   ...
2026-12-23T04:54:31.2515793Z # Subtest: guarded selector recovery wrong-path
2026-12-23T04:54:31.2516304Z ok 35 - guarded selector recovery wrong-path
2026-12-23T04:54:31.2516506Z   ---
2026-12-23T04:54:31.2516647Z   duration_ms: 960.548211
2026-12-23T04:54:31.2516799Z   type: 'test'
2026-12-23T04:54:31.2516929Z   ...
2026-12-23T04:54:32.2222838Z # Subtest: guarded selector recovery ambiguous
2026-12-23T04:54:32.2223413Z ok 36 - guarded selector recovery ambiguous
2026-12-23T04:54:32.2223651Z   ---
2026-12-23T04:54:32.2223797Z   duration_ms: 970.644169
2026-12-23T04:54:32.2223960Z   type: 'test'
2026-12-23T04:54:32.2224119Z   ...
2026-12-23T04:54:33.1956133Z # Subtest: guarded selector recovery wrong-target
2026-12-23T04:54:33.1959028Z ok 37 - guarded selector recovery wrong-target
2026-12-23T04:54:33.1959525Z   ---
2026-12-23T04:54:33.1959719Z   duration_ms: 976.353317
2026-12-23T04:54:33.1959944Z   type: 'test'
2026-12-23T04:54:33.1960143Z   ...
2026-12-23T04:54:33.2092827Z 1..37
2026-12-23T04:54:33.2093147Z # tests 37
2026-12-23T04:54:33.2093423Z # suites 0
2026-12-23T04:54:33.2093625Z # pass 37
2026-12-23T04:54:33.2093849Z # fail 0
2026-12-23T04:54:33.2094035Z # cancelled 0
2026-12-23T04:54:33.2094273Z # skipped 0
2026-12-23T04:54:33.2094454Z # todo 0
2026-12-23T04:54:33.2094658Z # duration_ms 24047.091387
2026-12-23T04:54:33.2172803Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T04:54:33.2173102Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T04:54:33.2202632Z shell: /usr/bin/bash -e {0}
2026-12-23T04:54:33.2202797Z ##[endgroup]
2026-12-23T04:54:33.2548492Z TAP version 13
2026-12-23T04:54:33.5283310Z # (node:6358) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:54:33.5283976Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:54:33.5365867Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T04:54:33.5373001Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T04:54:33.5400190Z   ---
2026-12-23T04:54:33.5401318Z   duration_ms: 8.532004
2026-12-23T04:54:33.5401787Z   type: 'test'
2026-12-23T04:54:33.5402010Z   ...
2026-12-23T04:54:33.5402505Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:54:33.5403088Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:54:33.5403454Z   ---
2026-12-23T04:54:33.5403640Z   duration_ms: 0.73415
2026-12-23T04:54:33.5403902Z   type: 'test'
2026-12-23T04:54:33.5404078Z   ...
2026-12-23T04:54:33.5404342Z # Subtest: timeout before commit permits safe retry
2026-12-23T04:54:33.5404741Z ok 3 - timeout before commit permits safe retry
2026-12-23T04:54:33.5405010Z   ---
2026-12-23T04:54:33.5405195Z   duration_ms: 0.650082
2026-12-23T04:54:33.5405394Z   type: 'test'
2026-12-23T04:54:33.5405566Z   ...
2026-12-23T04:54:33.5405869Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T04:54:33.5406356Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T04:54:33.5406676Z   ---
2026-12-23T04:54:33.5406857Z   duration_ms: 0.091549
2026-12-23T04:54:33.5407073Z   type: 'test'
2026-12-23T04:54:33.5407279Z   ...
2026-12-23T04:54:33.5407565Z # Subtest: decline and cancellation never create orders
2026-12-23T04:54:33.5407970Z ok 5 - decline and cancellation never create orders
2026-12-23T04:54:33.5408273Z   ---
2026-12-23T04:54:33.5408458Z   duration_ms: 0.146792
2026-12-23T04:54:33.5408678Z   type: 'test'
2026-12-23T04:54:33.5408862Z   ...
2026-12-23T04:54:33.5409236Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:54:33.5409985Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:54:33.5410359Z   ---
2026-12-23T04:54:33.5410548Z   duration_ms: 6.025026
2026-12-23T04:54:33.5410759Z   type: 'test'
2026-12-23T04:54:33.5410951Z   ...
2026-12-23T04:54:34.0169864Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:54:34.0170846Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:54:34.0171237Z   ---
2026-12-23T04:54:34.0171441Z   duration_ms: 718.291711
2026-12-23T04:54:34.0171727Z   type: 'test'
2026-12-23T04:54:34.0171924Z   ...
2026-12-23T04:54:34.0346714Z 1..7
2026-12-23T04:54:34.0346929Z # tests 7
2026-12-23T04:54:34.0347114Z # suites 0
2026-12-23T04:54:34.0347264Z # pass 7
2026-12-23T04:54:34.0347433Z # fail 0
2026-12-23T04:54:34.0347621Z # cancelled 0
2026-12-23T04:54:34.0347801Z # skipped 0
2026-12-23T04:54:34.0347931Z # todo 0
2026-12-23T04:54:34.0348080Z # duration_ms 786.700773
2026-12-23T04:54:34.0426178Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T04:54:34.0426424Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T04:54:34.0458022Z shell: /usr/bin/bash -e {0}
2026-12-23T04:54:34.0458193Z ##[endgroup]
2026-12-23T04:54:34.0888523Z (node:6441) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:54:34.0889311Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:54:34.5810513Z 
2026-12-23T04:54:34.5815314Z Running 16 tests using 2 workers
2026-12-23T04:54:34.5815509Z 
2026-12-23T04:54:34.8855056Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (30ms)
2026-12-23T04:54:34.9115440Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (21ms)
2026-12-23T04:54:34.9174680Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (38ms)
2026-12-23T04:54:34.9482490Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (22ms)
2026-12-23T04:54:34.9508191Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (27ms)
2026-12-23T04:54:34.9533470Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (9ms)
2026-12-23T04:54:34.9698475Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (10ms)
2026-12-23T04:54:34.9723880Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (15ms)
2026-12-23T04:54:34.9866679Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (13ms)
2026-12-23T04:54:35.3650179Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (326ms)
2026-12-23T04:54:35.4121934Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (357ms)
2026-12-23T04:54:35.6543094Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (282ms)
2026-12-23T04:54:35.8015329Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (380ms)
2026-12-23T04:54:35.9580600Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (297ms)
2026-12-23T04:54:36.1123039Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (305ms)
2026-12-23T04:54:36.1935590Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (232ms)
2026-12-23T04:54:36.2340437Z 
2026-12-23T04:54:36.2343651Z   16 passed (1.8s)
2026-12-23T04:54:36.5909010Z 
2026-12-23T04:54:36.5921182Z Running 16 tests using 2 workers
2026-12-23T04:54:36.5921594Z 
2026-12-23T04:54:36.9249471Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (42ms)
2026-12-23T04:54:36.9480542Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (19ms)
2026-12-23T04:54:36.9556306Z   ✘   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (44ms)
2026-12-23T04:54:36.9836214Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (20ms)
2026-12-23T04:54:37.3335825Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (41ms)
2026-12-23T04:54:37.3711613Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (47ms)
2026-12-23T04:54:37.6791176Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (45ms)
2026-12-23T04:54:37.7238477Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (26ms)
2026-12-23T04:54:37.7509803Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (38ms)
2026-12-23T04:54:38.5021808Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (402ms)
2026-12-23T04:54:38.5091574Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (367ms)
2026-12-23T04:54:38.7769890Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (271ms)
2026-12-23T04:54:38.9688568Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (411ms)
2026-12-23T04:54:39.0786912Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (295ms)
2026-12-23T04:54:39.4672447Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (316ms)
2026-12-23T04:54:39.6929738Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (352ms)
2026-12-23T04:54:39.7373403Z 
2026-12-23T04:54:39.7376204Z 
2026-12-23T04:54:39.7381928Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T04:54:39.7382374Z 
2026-12-23T04:54:39.7382568Z     Error: API-TYPE price
2026-12-23T04:54:39.7382734Z 
2026-12-23T04:54:39.7382974Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:54:39.7383218Z 
2026-12-23T04:54:39.7383317Z     Expected: "number"
2026-12-23T04:54:39.7383549Z     Received: "string"
2026-12-23T04:54:39.7383687Z 
2026-12-23T04:54:39.7383846Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:54:39.7384259Z       38 |             const value=field(body,check.path);
2026-12-23T04:54:39.7385061Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:54:39.7385943Z          |                                                                                                                                            ^
2026-12-23T04:54:39.7386660Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:54:39.7387166Z       41 |           }
2026-12-23T04:54:39.7387378Z       42 |         }
2026-12-23T04:54:39.7387863Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-Cm4zv3/tests/api.spec.ts:39:140
2026-12-23T04:54:39.7388234Z 
2026-12-23T04:54:39.7388334Z     Error: API-VALUE price
2026-12-23T04:54:39.7388505Z 
2026-12-23T04:54:39.7388666Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:54:39.7388888Z 
2026-12-23T04:54:39.7388954Z     Expected: 1200
2026-12-23T04:54:39.7389090Z     Received: "1200"
2026-12-23T04:54:39.7389232Z 
2026-12-23T04:54:39.7389528Z       38 |             const value=field(body,check.path);
2026-12-23T04:54:39.7390247Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:54:39.7391175Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:54:39.7391794Z          |                                                                                             ^
2026-12-23T04:54:39.7392131Z       41 |           }
2026-12-23T04:54:39.7392334Z       42 |         }
2026-12-23T04:54:39.7393148Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:54:39.7394454Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-Cm4zv3/tests/api.spec.ts:40:93
2026-12-23T04:54:39.7394874Z 
2026-12-23T04:54:39.7395555Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T04:54:39.7395938Z 
2026-12-23T04:54:39.7396202Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:54:39.7396650Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:54:39.7396908Z     Usage:
2026-12-23T04:54:39.7396980Z 
2026-12-23T04:54:39.7397387Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:54:39.7397665Z 
2026-12-23T04:54:39.7397872Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:39.7398057Z 
2026-12-23T04:54:39.7398315Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:54:39.7398558Z 
2026-12-23T04:54:39.7398622Z     Error: API-CONTENT-TYPE
2026-12-23T04:54:39.7398729Z 
2026-12-23T04:54:39.7398813Z     expect(received).toMatch(expected)
2026-12-23T04:54:39.7398938Z 
2026-12-23T04:54:39.7399057Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T04:54:39.7399307Z     Received string:  "application/json-seq"
2026-12-23T04:54:39.7399620Z 
2026-12-23T04:54:39.7399772Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:54:39.7400202Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:54:39.7400667Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:54:39.7401009Z          |                                                 ^
2026-12-23T04:54:39.7401319Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:54:39.7401755Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:54:39.7402093Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:54:39.7402462Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-Cm4zv3/tests/api.spec.ts:34:49
2026-12-23T04:54:39.7402736Z 
2026-12-23T04:54:39.7403017Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:54:39.7403300Z 
2026-12-23T04:54:39.7403549Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:54:39.7403995Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:54:39.7404262Z     Usage:
2026-12-23T04:54:39.7404332Z 
2026-12-23T04:54:39.7404613Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:54:39.7405010Z 
2026-12-23T04:54:39.7405215Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:39.7405408Z 
2026-12-23T04:54:39.7405680Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T04:54:39.7405926Z 
2026-12-23T04:54:39.7406004Z     Error: API-HEADER X-Stock-Version
2026-12-23T04:54:39.7406128Z 
2026-12-23T04:54:39.7406228Z     expect(received).toContain(expected) // indexOf
2026-12-23T04:54:39.7406377Z 
2026-12-23T04:54:39.7406445Z     Expected substring: "v2"
2026-12-23T04:54:39.7406606Z     Received string:    "v1"
2026-12-23T04:54:39.7406707Z 
2026-12-23T04:54:39.7406893Z       27 |         const headers = r.headers();
2026-12-23T04:54:39.7407152Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:54:39.7407490Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T04:54:39.7407828Z          |                                                                    ^
2026-12-23T04:54:39.7408033Z       30 |         }
2026-12-23T04:54:39.7408304Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T04:54:39.7408641Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:54:39.7409007Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-Cm4zv3/tests/api.spec.ts:29:68
2026-12-23T04:54:39.7409283Z 
2026-12-23T04:54:39.7409699Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T04:54:39.7410107Z 
2026-12-23T04:54:39.7410354Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:54:39.7410802Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:54:39.7411053Z     Usage:
2026-12-23T04:54:39.7411123Z 
2026-12-23T04:54:39.7411393Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:54:39.7411667Z 
2026-12-23T04:54:39.7411871Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:39.7412057Z 
2026-12-23T04:54:39.7412295Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T04:54:39.7412535Z 
2026-12-23T04:54:39.7412592Z     Error: API-STATUS
2026-12-23T04:54:39.7412678Z 
2026-12-23T04:54:39.7412787Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:54:39.7412949Z 
2026-12-23T04:54:39.7413000Z     Expected: 204
2026-12-23T04:54:39.7413142Z     Received: 200
2026-12-23T04:54:39.7413216Z 
2026-12-23T04:54:39.7413340Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:54:39.7413527Z       24 |         }
2026-12-23T04:54:39.7413740Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:54:39.7414002Z          |                                          ^
2026-12-23T04:54:39.7414557Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:54:39.7415052Z       27 |         const headers = r.headers();
2026-12-23T04:54:39.7415419Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:54:39.7415998Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-Cm4zv3/tests/api.spec.ts:25:42
2026-12-23T04:54:39.7416390Z 
2026-12-23T04:54:39.7416765Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T04:54:39.7417140Z 
2026-12-23T04:54:39.7417522Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:54:39.7418146Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:54:39.7418508Z     Usage:
2026-12-23T04:54:39.7418729Z 
2026-12-23T04:54:39.7419127Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:54:39.7419632Z 
2026-12-23T04:54:39.7419953Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:39.7420233Z 
2026-12-23T04:54:39.7420597Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T04:54:39.7420949Z 
2026-12-23T04:54:39.7421043Z     Error: API-JSON-PARSE
2026-12-23T04:54:39.7421184Z 
2026-12-23T04:54:39.7421433Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:54:39.7422205Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:54:39.7422833Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:54:39.7423292Z          |                                                           ^
2026-12-23T04:54:39.7423809Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:54:39.7424311Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:54:39.7424663Z       38 |             const value=field(body,check.path);
2026-12-23T04:54:39.7425202Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-Cm4zv3/tests/api.spec.ts:35:59
2026-12-23T04:54:39.7425955Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-Cm4zv3/tests/api.spec.ts:35:24
2026-12-23T04:54:39.7426343Z 
2026-12-23T04:54:39.7426752Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T04:54:39.7427148Z 
2026-12-23T04:54:39.7427523Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:54:39.7428151Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:54:39.7428532Z     Usage:
2026-12-23T04:54:39.7428632Z 
2026-12-23T04:54:39.7429046Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:54:39.7429599Z 
2026-12-23T04:54:39.7429922Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:39.7430205Z 
2026-12-23T04:54:39.7430564Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T04:54:39.7430920Z 
2026-12-23T04:54:39.7431004Z     Error: API-STATUS
2026-12-23T04:54:39.7431132Z 
2026-12-23T04:54:39.7431291Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:54:39.7431538Z 
2026-12-23T04:54:39.7431618Z     Expected: 404
2026-12-23T04:54:39.7431807Z     Received: 403
2026-12-23T04:54:39.7431924Z 
2026-12-23T04:54:39.7432090Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:54:39.7432368Z       24 |         }
2026-12-23T04:54:39.7432791Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:54:39.7433155Z          |                                          ^
2026-12-23T04:54:39.7433709Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:54:39.7434188Z       27 |         const headers = r.headers();
2026-12-23T04:54:39.7434553Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:54:39.7435136Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-Cm4zv3/tests/api.spec.ts:25:42
2026-12-23T04:54:39.7435529Z 
2026-12-23T04:54:39.7436034Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T04:54:39.7436440Z 
2026-12-23T04:54:39.7436811Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:54:39.7437459Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:54:39.7437866Z     Usage:
2026-12-23T04:54:39.7437966Z 
2026-12-23T04:54:39.7438614Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:54:39.7439039Z 
2026-12-23T04:54:39.7439446Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:39.7439730Z 
2026-12-23T04:54:39.7440100Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T04:54:39.7440461Z 
2026-12-23T04:54:39.7440575Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T04:54:39.7440733Z 
2026-12-23T04:54:39.7440866Z     expect(received).toHaveLength(expected)
2026-12-23T04:54:39.7441059Z 
2026-12-23T04:54:39.7441144Z     Expected length: 1
2026-12-23T04:54:39.7441354Z     Received length: 2
2026-12-23T04:54:39.7441755Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T04:54:39.7442105Z 
2026-12-23T04:54:39.7442224Z       40 |         const body=await r.json();
2026-12-23T04:54:39.7442598Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T04:54:39.7443084Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T04:54:39.7443520Z          |                                                   ^
2026-12-23T04:54:39.7444229Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T04:54:39.7444839Z       44 |       });
2026-12-23T04:54:39.7445031Z       45 |     }
2026-12-23T04:54:39.7445505Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-Cm4zv3/tests/sandbox.spec.ts:42:51
2026-12-23T04:54:39.7445923Z 
2026-12-23T04:54:39.7446306Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:54:39.7447048Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T04:54:39.7447881Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:39.7448177Z 
2026-12-23T04:54:39.7448545Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:54:39.7449226Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T04:54:39.7450008Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:39.7450301Z 
2026-12-23T04:54:39.7450856Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T04:54:39.7451294Z 
2026-12-23T04:54:39.7451664Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:54:39.7452359Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:54:39.7452803Z     Usage:
2026-12-23T04:54:39.7452916Z 
2026-12-23T04:54:39.7453386Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:54:39.7453849Z 
2026-12-23T04:54:39.7454171Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:39.7454462Z 
2026-12-23T04:54:39.7454827Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T04:54:39.7455198Z 
2026-12-23T04:54:39.7455314Z     Error: CRM-RECEIPT-MISSING
2026-12-23T04:54:39.7455469Z 
2026-12-23T04:54:39.7467659Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:54:39.7467934Z 
2026-12-23T04:54:39.7468032Z     - Expected  - 6
2026-12-23T04:54:39.7468251Z     + Received  + 1
2026-12-23T04:54:39.7468370Z 
2026-12-23T04:54:39.7468455Z     - Array [
2026-12-23T04:54:39.7468641Z     -   Object {
2026-12-23T04:54:39.7468894Z     -     "email": "qa@example.invalid",
2026-12-23T04:54:39.7469227Z     -     "message": "Synthetic QA fixture message",
2026-12-23T04:54:39.7469618Z     -   },
2026-12-23T04:54:39.7469789Z     - ]
2026-12-23T04:54:39.7469974Z     + Array []
2026-12-23T04:54:39.7470085Z 
2026-12-23T04:54:39.7470273Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T04:54:39.7470625Z       72 |       const body=await r.json();
2026-12-23T04:54:39.7471285Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T04:54:39.7471933Z          |                                                   ^
2026-12-23T04:54:39.7472224Z       74 |     });
2026-12-23T04:54:39.7472411Z       75 |   });
2026-12-23T04:54:39.7472598Z       76 | }
2026-12-23T04:54:39.7473055Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-Cm4zv3/tests/sandbox.spec.ts:73:51
2026-12-23T04:54:39.7473476Z 
2026-12-23T04:54:39.7473879Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:54:39.7474586Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T04:54:39.7475308Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:39.7475602Z 
2026-12-23T04:54:39.7476026Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:54:39.7476683Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T04:54:39.7477364Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:39.7477657Z 
2026-12-23T04:54:39.7478066Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T04:54:39.7478478Z 
2026-12-23T04:54:39.7478854Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:54:39.7479767Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:54:39.7480170Z     Usage:
2026-12-23T04:54:39.7480280Z 
2026-12-23T04:54:39.7480726Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:54:39.7481161Z 
2026-12-23T04:54:39.7481492Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:39.7481790Z 
2026-12-23T04:54:39.7481870Z   8 failed
2026-12-23T04:54:39.7482346Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T04:54:39.7483171Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:54:39.7483898Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T04:54:39.7484611Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T04:54:39.7485341Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T04:54:39.7486059Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T04:54:39.7486797Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T04:54:39.7487623Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T04:54:39.7488078Z   8 passed (3.2s)
2026-12-23T04:54:40.0823254Z 
2026-12-23T04:54:40.0830678Z Running 16 tests using 2 workers
2026-12-23T04:54:40.0839758Z 
2026-12-23T04:54:40.3941953Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (36ms)
2026-12-23T04:54:40.4205168Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (18ms)
2026-12-23T04:54:40.4273673Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (39ms)
2026-12-23T04:54:40.4481157Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (15ms)
2026-12-23T04:54:40.4679140Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (10ms)
2026-12-23T04:54:40.4795394Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (38ms)
2026-12-23T04:54:40.4819727Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (11ms)
2026-12-23T04:54:40.4926607Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (8ms)
2026-12-23T04:54:40.8335602Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (286ms)
2026-12-23T04:54:40.9070133Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (37ms)
2026-12-23T04:54:41.0884035Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (251ms)
2026-12-23T04:54:41.3161435Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (343ms)
2026-12-23T04:54:41.4521536Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (357ms)
2026-12-23T04:54:41.6548047Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (334ms)
2026-12-23T04:54:41.7801443Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (322ms)
2026-12-23T04:54:41.8946813Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (234ms)
2026-12-23T04:54:41.9443432Z 
2026-12-23T04:54:41.9446031Z 
2026-12-23T04:54:41.9450956Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:54:41.9451281Z 
2026-12-23T04:54:41.9451363Z     Error: API-VALUE items
2026-12-23T04:54:41.9451491Z 
2026-12-23T04:54:41.9451611Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:54:41.9451841Z 
2026-12-23T04:54:41.9451949Z     - Expected  - 1
2026-12-23T04:54:41.9452128Z     + Received  + 1
2026-12-23T04:54:41.9452208Z 
2026-12-23T04:54:41.9452311Z       Array [
2026-12-23T04:54:41.9452528Z         Object {
2026-12-23T04:54:41.9452671Z           "page": 2,
2026-12-23T04:54:41.9452883Z     -     "sku": "T44",
2026-12-23T04:54:41.9453096Z     +     "sku": "T43",
2026-12-23T04:54:41.9453252Z         },
2026-12-23T04:54:41.9453369Z       ]
2026-12-23T04:54:41.9453438Z 
2026-12-23T04:54:41.9453545Z       38 |             const value=field(body,check.path);
2026-12-23T04:54:41.9454073Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:54:41.9454712Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:54:41.9455164Z          |                                                                                             ^
2026-12-23T04:54:41.9455394Z       41 |           }
2026-12-23T04:54:41.9455528Z       42 |         }
2026-12-23T04:54:41.9456152Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:54:41.9457054Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-Cm4zv3/tests/api.spec.ts:40:93
2026-12-23T04:54:41.9457418Z 
2026-12-23T04:54:41.9457909Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:54:41.9458526Z 
2026-12-23T04:54:41.9458948Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:54:41.9459710Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:54:41.9460293Z     Usage:
2026-12-23T04:54:41.9460391Z 
2026-12-23T04:54:41.9460843Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:54:41.9461278Z 
2026-12-23T04:54:41.9461607Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:41.9461892Z 
2026-12-23T04:54:41.9461971Z   1 failed
2026-12-23T04:54:41.9462440Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:54:41.9462883Z   15 passed (1.9s)
2026-12-23T04:54:41.9558348Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T04:54:41.9696350Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T04:54:41.9696698Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T04:54:41.9726089Z shell: /usr/bin/bash -e {0}
2026-12-23T04:54:41.9726264Z ##[endgroup]
2026-12-23T04:54:42.0024279Z TAP version 13
2026-12-23T04:54:42.0296732Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T04:54:42.0299067Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T04:54:42.0303949Z   ---
2026-12-23T04:54:42.0304222Z   duration_ms: 0.621119
2026-12-23T04:54:42.0304459Z   type: 'test'
2026-12-23T04:54:42.0304650Z   ...
2026-12-23T04:54:42.0304870Z # Subtest: API-VALUE price
2026-12-23T04:54:42.0305138Z ok 2 - API-VALUE price
2026-12-23T04:54:42.0305351Z   ---
2026-12-23T04:54:42.0305543Z   duration_ms: 0.228455
2026-12-23T04:54:42.0305768Z   type: 'test'
2026-12-23T04:54:42.0305953Z   ...
2026-12-23T04:54:42.0306181Z # Subtest: ECONNREFUSED
2026-12-23T04:54:42.0306814Z ok 3 - ECONNREFUSED
2026-12-23T04:54:42.0307427Z   ---
2026-12-23T04:54:42.0307615Z   duration_ms: 0.054753
2026-12-23T04:54:42.0307830Z   type: 'test'
2026-12-23T04:54:42.0308026Z   ...
2026-12-23T04:54:42.0308262Z # Subtest: strict mode violation
2026-12-23T04:54:42.0308843Z ok 4 - strict mode violation
2026-12-23T04:54:42.0309152Z   ---
2026-12-23T04:54:42.0309481Z   duration_ms: 0.543221
2026-12-23T04:54:42.0309682Z   type: 'test'
2026-12-23T04:54:42.0309861Z   ...
2026-12-23T04:54:42.0311339Z # Subtest: arbitrary failure
2026-12-23T04:54:42.0319201Z ok 5 - arbitrary failure
2026-12-23T04:54:42.0320279Z   ---
2026-12-23T04:54:42.0320487Z   duration_ms: 0.169656
2026-12-23T04:54:42.0320713Z   type: 'test'
2026-12-23T04:54:42.0320911Z   ...
2026-12-23T04:54:42.0321185Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T04:54:42.0321554Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T04:54:42.0321828Z   ---
2026-12-23T04:54:42.0322005Z   duration_ms: 0.077137
2026-12-23T04:54:42.0322214Z   type: 'test'
2026-12-23T04:54:42.0322400Z   ...
2026-12-23T04:54:42.0322817Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:54:42.0323431Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:54:42.0323830Z   ---
2026-12-23T04:54:42.0324021Z   duration_ms: 0.616321
2026-12-23T04:54:42.0324240Z   type: 'test'
2026-12-23T04:54:42.0324423Z   ...
2026-12-23T04:54:42.0371571Z 1..7
2026-12-23T04:54:42.0371762Z # tests 7
2026-12-23T04:54:42.0371942Z # suites 0
2026-12-23T04:54:42.0372119Z # pass 7
2026-12-23T04:54:42.0372287Z # fail 0
2026-12-23T04:54:42.0372575Z # cancelled 0
2026-12-23T04:54:42.0372766Z # skipped 0
2026-12-23T04:54:42.0372943Z # todo 0
2026-12-23T04:54:42.0373193Z # duration_ms 41.44832
2026-12-23T04:54:42.0433947Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T04:54:42.0434306Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T04:54:42.0463721Z shell: /usr/bin/bash -e {0}
2026-12-23T04:54:42.0463884Z ##[endgroup]
2026-12-23T04:54:42.0812397Z TAP version 13
2026-12-23T04:54:42.4366331Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T04:54:42.4370342Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T04:54:42.4371337Z   ---
2026-12-23T04:54:42.4371528Z   duration_ms: 125.360333
2026-12-23T04:54:42.4371682Z   type: 'test'
2026-12-23T04:54:42.4371893Z   ...
2026-12-23T04:54:42.5421843Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T04:54:42.5422335Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T04:54:42.5422631Z   ---
2026-12-23T04:54:42.5422844Z   duration_ms: 105.293522
2026-12-23T04:54:42.5423094Z   type: 'test'
2026-12-23T04:54:42.5423290Z   ...
2026-12-23T04:54:42.6551794Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T04:54:42.6552503Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T04:54:42.6552901Z   ---
2026-12-23T04:54:42.6553111Z   duration_ms: 112.809096
2026-12-23T04:54:42.6553346Z   type: 'test'
2026-12-23T04:54:42.6553526Z   ...
2026-12-23T04:54:42.7649830Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T04:54:42.7650559Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T04:54:42.7650928Z   ---
2026-12-23T04:54:42.7651126Z   duration_ms: 110.260397
2026-12-23T04:54:42.7651346Z   type: 'test'
2026-12-23T04:54:42.7651530Z   ...
2026-12-23T04:54:42.8669880Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T04:54:42.8670994Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T04:54:42.8671697Z   ---
2026-12-23T04:54:42.8672137Z   duration_ms: 102.350796
2026-12-23T04:54:42.8690291Z   type: 'test'
2026-12-23T04:54:42.8699008Z   ...
2026-12-23T04:54:42.8859718Z 1..5
2026-12-23T04:54:42.8859935Z # tests 5
2026-12-23T04:54:42.8860599Z # suites 0
2026-12-23T04:54:42.8860790Z # pass 5
2026-12-23T04:54:42.8860968Z # fail 0
2026-12-23T04:54:42.8861159Z # cancelled 0
2026-12-23T04:54:42.8869919Z # skipped 0
2026-12-23T04:54:42.8870145Z # todo 0
2026-12-23T04:54:42.8870356Z # duration_ms 814.945584
2026-12-23T04:54:42.8930278Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T04:54:42.8930662Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T04:54:42.8959846Z shell: /usr/bin/bash -e {0}
2026-12-23T04:54:42.8960004Z ##[endgroup]
2026-12-23T04:54:42.9287035Z TAP version 13
2026-12-23T04:54:43.1684117Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T04:54:43.1705006Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T04:54:43.1705606Z   ---
2026-12-23T04:54:43.1705828Z   duration_ms: 1.149316
2026-12-23T04:54:43.1706083Z   type: 'test'
2026-12-23T04:54:43.1706278Z   ...
2026-12-23T04:54:43.1706515Z # Subtest: rejects foreign run and site
2026-12-23T04:54:43.1706840Z ok 2 - rejects foreign run and site
2026-12-23T04:54:43.1707084Z   ---
2026-12-23T04:54:43.1707266Z   duration_ms: 0.194584
2026-12-23T04:54:43.1707477Z   type: 'test'
2026-12-23T04:54:43.1707652Z   ...
2026-12-23T04:54:43.1708037Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T04:54:43.1708549Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T04:54:43.1708878Z   ---
2026-12-23T04:54:43.1709068Z   duration_ms: 0.114272
2026-12-23T04:54:43.1709280Z   type: 'test'
2026-12-23T04:54:43.1709582Z   ...
2026-12-23T04:54:43.3896431Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T04:54:43.3897594Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T04:54:43.3898257Z   ---
2026-12-23T04:54:43.3898632Z   duration_ms: 226.717586
2026-12-23T04:54:43.3898821Z   type: 'test'
2026-12-23T04:54:43.3898950Z   ...
2026-12-23T04:54:43.4038832Z 1..4
2026-12-23T04:54:43.4039042Z # tests 4
2026-12-23T04:54:43.4039608Z # suites 0
2026-12-23T04:54:43.4039795Z # pass 4
2026-12-23T04:54:43.4039971Z # fail 0
2026-12-23T04:54:43.4040275Z # cancelled 0
2026-12-23T04:54:43.4040489Z # skipped 0
2026-12-23T04:54:43.4040673Z # todo 0
2026-12-23T04:54:43.4040952Z # duration_ms 481.978242
2026-12-23T04:54:43.4149500Z Post job cleanup.
2026-12-23T04:54:43.4900814Z (node:7898) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:54:43.4901484Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:54:43.5048200Z Post job cleanup.
2026-12-23T04:54:43.5723469Z [command]/usr/bin/git version
2026-12-23T04:54:43.5750133Z git version 2.56.1
2026-12-23T04:54:43.5774750Z Temporarily overriding HOME='/home/runner/work/_temp/6d2dc8b1-1ca3-412b-a8fb-8e029b8ab5fc' before making global git config changes
2026-12-23T04:54:43.5775803Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:54:43.5778137Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:54:43.5816134Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:54:43.5850475Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:54:43.6192833Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:54:43.6275577Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:54:43.6662077Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:54:43.6694397Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:54:43.7066955Z Cleaning up orphan processes
2026-12-23T04:54:43.7315432Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
