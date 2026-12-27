2026-12-23T05:53:36.2258030Z Current runner version: '2.338.2'
2026-12-23T05:53:36.2276693Z ##[group]Runner Image Provisioner
2026-12-23T05:53:36.2277377Z Hosted Compute Agent
2026-12-23T05:53:36.2277782Z Version: 20261207.648
2026-12-23T05:53:36.2278234Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T05:53:36.2278731Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T05:53:36.2279187Z Worker ID: {55bb3e4a-ca99-4f3b-a562-52a513c9168e}
2026-12-23T05:53:36.2279654Z Region: centralus
2026-12-23T05:53:36.2280048Z Cloud: Azure
2026-12-23T05:53:36.2280430Z ##[endgroup]
2026-12-23T05:53:36.2281392Z ##[group]Operating System
2026-12-23T05:53:36.2281793Z Ubuntu
2026-12-23T05:53:36.2282129Z 26.04.1
2026-12-23T05:53:36.2282500Z LTS
2026-12-23T05:53:36.2282866Z ##[endgroup]
2026-12-23T05:53:36.2283484Z ##[group]Runner Image
2026-12-23T05:53:36.2283929Z Image: ubuntu-26.04
2026-12-23T05:53:36.2284300Z Version: 20261214.36.1
2026-12-23T05:53:36.2285190Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T05:53:36.2286206Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T05:53:36.2287062Z ##[endgroup]
2026-12-23T05:53:36.2287823Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T05:53:36.2289553Z Contents: read
2026-12-23T05:53:36.2289956Z Metadata: read
2026-12-23T05:53:36.2290348Z ##[endgroup]
2026-12-23T05:53:36.2291918Z Secret source: Actions
2026-12-23T05:53:36.2292554Z Cache mode: write
2026-12-23T05:53:36.2293020Z Prepare workflow directory
2026-12-23T05:53:36.2538863Z Prepare all required actions
2026-12-23T05:53:36.2589504Z Getting action download info
2026-12-23T05:53:36.5941951Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T05:53:36.6658723Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T05:53:36.7696565Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T05:53:36.9367030Z Complete job name: dashboard
2026-12-23T05:53:36.9993574Z ##[group]Run actions/checkout@v4
2026-12-23T05:53:36.9994166Z with:
2026-12-23T05:53:36.9994585Z   persist-credentials: false
2026-12-23T05:53:36.9995002Z   repository: babis96/QA-Workstation-
2026-12-23T05:53:36.9998200Z   token: ***
2026-12-23T05:53:36.9998566Z   ssh-strict: true
2026-12-23T05:53:36.9998922Z   ssh-user: git
2026-12-23T05:53:36.9999303Z   clean: true
2026-12-23T05:53:36.9999666Z   sparse-checkout-cone-mode: true
2026-12-23T05:53:37.0000098Z   fetch-depth: 1
2026-12-23T05:53:37.0000452Z   fetch-tags: false
2026-12-23T05:53:37.0000804Z   show-progress: true
2026-12-23T05:53:37.0001173Z   lfs: false
2026-12-23T05:53:37.0001505Z   submodules: false
2026-12-23T05:53:37.0001864Z   set-safe-directory: true
2026-12-23T05:53:37.0002282Z   allow-unsafe-pr-checkout: false
2026-12-23T05:53:37.0002823Z ##[endgroup]
2026-12-23T05:53:37.0780280Z Syncing repository: babis96/QA-Workstation-
2026-12-23T05:53:37.0782409Z ##[group]Getting Git version info
2026-12-23T05:53:37.0783482Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:53:37.0784585Z [command]/usr/bin/git version
2026-12-23T05:53:37.0785246Z git version 2.56.1
2026-12-23T05:53:37.0801028Z ##[endgroup]
2026-12-23T05:53:37.0816509Z Temporarily overriding HOME='/home/runner/work/_temp/3e10cb1a-dca1-4b6f-83ed-76bffde57255' before making global git config changes
2026-12-23T05:53:37.0817963Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:53:37.0820640Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:53:37.0870310Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:53:37.0873243Z ##[group]Initializing the repository
2026-12-23T05:53:37.0877001Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:53:37.0973329Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T05:53:37.0974583Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T05:53:37.0975307Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T05:53:37.0975946Z hint: call:
2026-12-23T05:53:37.0976757Z hint:
2026-12-23T05:53:37.0977346Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T05:53:37.0978401Z hint:
2026-12-23T05:53:37.0979483Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T05:53:37.0981213Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T05:53:37.0982704Z hint:
2026-12-23T05:53:37.0983597Z hint: 	git branch -m <name>
2026-12-23T05:53:37.0984401Z hint:
2026-12-23T05:53:37.0985168Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T05:53:37.0997118Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T05:53:37.1005174Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T05:53:37.1181454Z ##[endgroup]
2026-12-23T05:53:37.1182498Z ##[group]Disabling automatic garbage collection
2026-12-23T05:53:37.1184220Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T05:53:37.1213774Z ##[endgroup]
2026-12-23T05:53:37.1214616Z ##[group]Setting up auth
2026-12-23T05:53:37.1219665Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:53:37.1242586Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:53:37.1543913Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:53:37.1566092Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:53:37.1737859Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:53:37.1759638Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:53:37.1931920Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T05:53:37.1965964Z ##[endgroup]
2026-12-23T05:53:37.1966981Z ##[group]Fetching the repository
2026-12-23T05:53:37.1973379Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +8721c4c87de02546b409a4b8627948145ce9b06b:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:53:37.8506520Z From https://github.com/babis96/QA-Workstation-
2026-12-23T05:53:37.8508075Z  * [new ref]         8721c4c87de02546b409a4b8627948145ce9b06b -> origin/design/qa-competitive-advantage
2026-12-23T05:53:37.8513835Z ##[endgroup]
2026-12-23T05:53:37.8515105Z ##[group]Determining the checkout info
2026-12-23T05:53:37.8516123Z ##[endgroup]
2026-12-23T05:53:37.8518620Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T05:53:37.8567212Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T05:53:37.8591996Z ##[group]Checking out the ref
2026-12-23T05:53:37.8596784Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:53:37.8840947Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T05:53:37.8844573Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T05:53:37.8852078Z ##[endgroup]
2026-12-23T05:53:37.8882301Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T05:53:37.8899786Z 8721c4c87de02546b409a4b8627948145ce9b06b
2026-12-23T05:53:37.8905952Z ##[group]Removing auth
2026-12-23T05:53:37.8909734Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:53:37.8929606Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:53:37.9111140Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:53:37.9126039Z http.https://github.com/.extraheader
2026-12-23T05:53:37.9130660Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T05:53:37.9155432Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:53:37.9326185Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:53:37.9347179Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:53:37.9515218Z ##[endgroup]
2026-12-23T05:53:37.9780263Z ##[group]Run actions/setup-node@v4
2026-12-23T05:53:37.9781171Z with:
2026-12-23T05:53:37.9781857Z   node-version: 22
2026-12-23T05:53:37.9782601Z   always-auth: false
2026-12-23T05:53:37.9783355Z   check-latest: false
2026-12-23T05:53:37.9789740Z   token: ***
2026-12-23T05:53:37.9790455Z ##[endgroup]
2026-12-23T05:53:38.0833729Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T05:53:38.0836276Z (node:2195) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:53:38.0838868Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:53:38.0841254Z ##[group]Environment details
2026-12-23T05:53:38.3954948Z node: v22.24.0
2026-12-23T05:53:38.3955309Z npm: 10.9.9
2026-12-23T05:53:38.3955720Z yarn: 1.22.22
2026-12-23T05:53:38.3956922Z ##[endgroup]
2026-12-23T05:53:38.4057205Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T05:53:38.4057816Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T05:53:38.4092172Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:38.4092488Z ##[endgroup]
2026-12-23T05:53:38.4469360Z TAP version 13
2026-12-23T05:53:38.6155591Z # Subtest: missing approval never reports coverage
2026-12-23T05:53:38.6157749Z ok 1 - missing approval never reports coverage
2026-12-23T05:53:38.6158422Z   ---
2026-12-23T05:53:38.6158944Z   duration_ms: 29.537067
2026-12-23T05:53:38.6159329Z   type: 'test'
2026-12-23T05:53:38.6159669Z   ...
2026-12-23T05:53:38.6161341Z # Subtest: approved scope retains missing requirements
2026-12-23T05:53:38.6162587Z ok 2 - approved scope retains missing requirements
2026-12-23T05:53:38.6163258Z   ---
2026-12-23T05:53:38.6163601Z   duration_ms: 29.404531
2026-12-23T05:53:38.6163986Z   type: 'test'
2026-12-23T05:53:38.6164436Z   ...
2026-12-23T05:53:38.6165113Z # Subtest: wrong run fails closed
2026-12-23T05:53:38.6167243Z ok 3 - wrong run fails closed
2026-12-23T05:53:38.6167668Z   ---
2026-12-23T05:53:38.6168074Z   duration_ms: 27.673933
2026-12-23T05:53:38.6168525Z   type: 'test'
2026-12-23T05:53:38.6168842Z   ...
2026-12-23T05:53:38.6169342Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T05:53:38.6169935Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T05:53:38.6170366Z   ---
2026-12-23T05:53:38.6170759Z   duration_ms: 28.324196
2026-12-23T05:53:38.6171155Z   type: 'test'
2026-12-23T05:53:38.6171525Z   ...
2026-12-23T05:53:38.6172859Z # Subtest: out of scope fails closed
2026-12-23T05:53:38.6173484Z ok 5 - out of scope fails closed
2026-12-23T05:53:38.6173887Z   ---
2026-12-23T05:53:38.6174213Z   duration_ms: 24.286693
2026-12-23T05:53:38.6174632Z   type: 'test'
2026-12-23T05:53:38.6174956Z   ...
2026-12-23T05:53:38.6221022Z 1..5
2026-12-23T05:53:38.6221598Z # tests 5
2026-12-23T05:53:38.6222417Z # suites 0
2026-12-23T05:53:38.6222877Z # pass 5
2026-12-23T05:53:38.6223202Z # fail 0
2026-12-23T05:53:38.6223570Z # cancelled 0
2026-12-23T05:53:38.6223945Z # skipped 0
2026-12-23T05:53:38.6224262Z # todo 0
2026-12-23T05:53:38.6224644Z # duration_ms 183.818406
2026-12-23T05:53:38.6296883Z ##[group]Run npm ci --ignore-scripts
2026-12-23T05:53:38.6297287Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T05:53:38.6320204Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:38.6320578Z ##[endgroup]
2026-12-23T05:53:39.3553734Z 
2026-12-23T05:53:39.3554756Z added 5 packages, and audited 6 packages in 684ms
2026-12-23T05:53:39.3559297Z 
2026-12-23T05:53:39.3559788Z found 0 vulnerabilities
2026-12-23T05:53:39.3777777Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T05:53:39.3778245Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T05:53:39.3805453Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:39.3805844Z ##[endgroup]
2026-12-23T05:53:39.8801100Z Installing dependencies...
2026-12-23T05:53:39.8861842Z Switching to root user to install dependencies...
2026-12-23T05:53:39.9568844Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:53:40.0067991Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T05:53:40.0069515Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T05:53:40.0092123Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T05:53:40.0177422Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T05:53:40.0189408Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T05:53:40.0438849Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T05:53:40.0557744Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T05:53:40.0593252Z Get:16 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T05:53:40.0633193Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T05:53:40.0695240Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T05:53:40.0746835Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T05:53:40.0747876Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T05:53:40.0761314Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T05:53:40.0776903Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T05:53:40.0784326Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T05:53:40.0797834Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T05:53:40.0839556Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T05:53:40.1275906Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T05:53:40.1300537Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T05:53:40.1313061Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T05:53:40.1324055Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T05:53:40.1330692Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T05:53:42.8601363Z Fetched 6229 kB in 0s (14.4 MB/s)
2026-12-23T05:53:43.4567711Z Reading package lists...
2026-12-23T05:53:43.4788607Z Reading package lists...
2026-12-23T05:53:43.5963417Z Building dependency tree...
2026-12-23T05:53:43.5969326Z Reading state information...
2026-12-23T05:53:43.6272706Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T05:53:43.6273535Z libasound2t64 set to manually installed.
2026-12-23T05:53:43.6274077Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:53:43.6274654Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T05:53:43.6275180Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:53:43.6275738Z libatk1.0-0t64 set to manually installed.
2026-12-23T05:53:43.6276294Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:53:43.6277647Z libatspi2.0-0t64 set to manually installed.
2026-12-23T05:53:43.6278130Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T05:53:43.6278598Z libcairo2 set to manually installed.
2026-12-23T05:53:43.6279075Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T05:53:43.6279584Z libcups2t64 set to manually installed.
2026-12-23T05:53:43.6280052Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T05:53:43.6281310Z libdbus-1-3 set to manually installed.
2026-12-23T05:53:43.6281813Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T05:53:43.6282268Z libdrm2 set to manually installed.
2026-12-23T05:53:43.6282774Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T05:53:43.6283217Z libgbm1 set to manually installed.
2026-12-23T05:53:43.6283669Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T05:53:43.6284166Z libglib2.0-0t64 set to manually installed.
2026-12-23T05:53:43.6284674Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T05:53:43.6285156Z libnspr4 set to manually installed.
2026-12-23T05:53:43.6285548Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T05:53:43.6285969Z libnss3 set to manually installed.
2026-12-23T05:53:43.6286651Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T05:53:43.6287041Z libx11-6 set to manually installed.
2026-12-23T05:53:43.6287508Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T05:53:43.6288167Z libxcb1 set to manually installed.
2026-12-23T05:53:43.6288608Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T05:53:43.6289115Z libxcomposite1 set to manually installed.
2026-12-23T05:53:43.6289556Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T05:53:43.6290008Z libxdamage1 set to manually installed.
2026-12-23T05:53:43.6290486Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T05:53:43.6290960Z libxext6 set to manually installed.
2026-12-23T05:53:43.6291438Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T05:53:43.6291884Z libxfixes3 set to manually installed.
2026-12-23T05:53:43.6292368Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T05:53:43.6292849Z libxkbcommon0 set to manually installed.
2026-12-23T05:53:43.6293343Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T05:53:43.6293806Z libxrandr2 set to manually installed.
2026-12-23T05:53:43.6294252Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T05:53:43.6294812Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T05:53:43.6295382Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T05:53:43.6295920Z libfontconfig1 set to manually installed.
2026-12-23T05:53:43.6296712Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T05:53:43.6297235Z libfreetype6 set to manually installed.
2026-12-23T05:53:43.6297754Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T05:53:43.6298232Z fonts-liberation set to manually installed.
2026-12-23T05:53:43.6717183Z Solving dependencies...
2026-12-23T05:53:43.7544159Z The following additional packages will be installed:
2026-12-23T05:53:43.7551916Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T05:53:43.7559675Z Recommended packages:
2026-12-23T05:53:43.7560212Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T05:53:43.7720886Z The following NEW packages will be installed:
2026-12-23T05:53:43.7721839Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T05:53:43.7727272Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T05:53:43.7727911Z   xfonts-utils
2026-12-23T05:53:43.7732994Z The following packages will be upgraded:
2026-12-23T05:53:43.7737602Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T05:53:43.7885519Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T05:53:43.7886018Z Need to get 22.2 MB of archives.
2026-12-23T05:53:43.7886510Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T05:53:43.7886958Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:53:43.8195650Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T05:53:43.8428106Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T05:53:43.8957796Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T05:53:43.8978179Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T05:53:43.9311205Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T05:53:44.0300497Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T05:53:44.0318283Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T05:53:44.0333401Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T05:53:44.0388008Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T05:53:44.0434210Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T05:53:44.0456616Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T05:53:44.0618846Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T05:53:44.3122192Z Fetched 22.2 MB in 0s (77.3 MB/s)
2026-12-23T05:53:44.3548260Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T05:53:44.3695014Z (Reading database ... 
2026-12-23T05:53:44.3695659Z (Reading database ... 5%
2026-12-23T05:53:44.3696152Z (Reading database ... 10%
2026-12-23T05:53:44.3696751Z (Reading database ... 15%
2026-12-23T05:53:44.3697094Z (Reading database ... 20%
2026-12-23T05:53:44.3697414Z (Reading database ... 25%
2026-12-23T05:53:44.3697678Z (Reading database ... 30%
2026-12-23T05:53:44.3697920Z (Reading database ... 35%
2026-12-23T05:53:44.3698171Z (Reading database ... 40%
2026-12-23T05:53:44.3698406Z (Reading database ... 45%
2026-12-23T05:53:44.3698680Z (Reading database ... 50%
2026-12-23T05:53:44.4602372Z (Reading database ... 55%
2026-12-23T05:53:44.5747110Z (Reading database ... 60%
2026-12-23T05:53:44.6001439Z (Reading database ... 65%
2026-12-23T05:53:44.6253635Z (Reading database ... 70%
2026-12-23T05:53:44.6503595Z (Reading database ... 75%
2026-12-23T05:53:44.7729261Z (Reading database ... 80%
2026-12-23T05:53:44.9191901Z (Reading database ... 85%
2026-12-23T05:53:45.1397746Z (Reading database ... 90%
2026-12-23T05:53:45.2780764Z (Reading database ... 95%
2026-12-23T05:53:45.2781545Z (Reading database ... 100%
2026-12-23T05:53:45.2782026Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T05:53:45.2827732Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T05:53:45.3144323Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:53:45.4207246Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T05:53:45.4314698Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T05:53:45.4325739Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:53:45.5450495Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T05:53:45.5567374Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T05:53:45.5576012Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:53:45.5791873Z Selecting previously unselected package fonts-unifont.
2026-12-23T05:53:45.5897662Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T05:53:45.5910389Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:53:45.8116808Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T05:53:45.8227320Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T05:53:45.8330820Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:53:46.0255474Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:53:46.0303867Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:53:46.0645875Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:53:46.0676833Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:53:46.1022913Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:53:46.1053667Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:53:46.1306256Z Selecting previously unselected package xfonts-encodings.
2026-12-23T05:53:46.1407700Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T05:53:46.1419339Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:53:46.1902679Z Selecting previously unselected package xfonts-utils.
2026-12-23T05:53:46.2007799Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T05:53:46.2018060Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:53:46.2377920Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T05:53:46.2486076Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T05:53:46.2497652Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:53:46.2850749Z Selecting previously unselected package xfonts-scalable.
2026-12-23T05:53:46.2956210Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T05:53:46.2967803Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:53:46.3511187Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:53:46.3543578Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:53:46.3808590Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:53:46.3835114Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:53:46.3862711Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:53:46.3890288Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:53:46.3947883Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T05:53:46.3967921Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:53:46.3998807Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:53:46.4026651Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:53:46.4055008Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:53:46.4109731Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:53:46.4442550Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:53:46.4723001Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:53:46.6562774Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:53:46.6589843Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:53:46.6607452Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:53:47.1612262Z 
2026-12-23T05:53:47.1613085Z Running kernel seems to be up-to-date.
2026-12-23T05:53:47.1613396Z 
2026-12-23T05:53:47.1613868Z Restarting services...
2026-12-23T05:53:47.1673196Z 
2026-12-23T05:53:47.1673837Z Service restarts being deferred:
2026-12-23T05:53:47.1676178Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:53:47.1676626Z 
2026-12-23T05:53:47.1676840Z No containers need to be restarted.
2026-12-23T05:53:47.1677014Z 
2026-12-23T05:53:47.1677231Z No user sessions are running outdated binaries.
2026-12-23T05:53:47.1677390Z 
2026-12-23T05:53:47.1677620Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:53:47.8956828Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T05:53:48.2398364Z |                                                                                |   0% of 207.9 MiB
2026-12-23T05:53:48.4811707Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T05:53:48.5451818Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T05:53:48.5972508Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T05:53:48.6578010Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T05:53:48.7039995Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T05:53:48.7527951Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T05:53:48.8044821Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T05:53:48.8544259Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T05:53:48.9164550Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T05:53:48.9613657Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T05:53:51.3286673Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T05:53:51.3289151Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T05:53:51.7082271Z |                                                                                |   0% of 2.2 MiB
2026-12-23T05:53:51.7723571Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T05:53:51.7973044Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T05:53:51.8089626Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T05:53:51.8194427Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T05:53:51.8279445Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T05:53:51.8336939Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T05:53:51.8390668Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T05:53:51.8438444Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T05:53:51.8477189Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T05:53:51.8511193Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T05:53:51.8967500Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T05:53:51.8973563Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T05:53:52.2407635Z |                                                                                |   0% of 131.6 MiB
2026-12-23T05:53:52.4823273Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T05:53:52.5173096Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T05:53:52.5607616Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T05:53:52.5932452Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T05:53:52.6254387Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T05:53:52.6581790Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T05:53:52.6925863Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T05:53:52.7281395Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T05:53:52.7621527Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T05:53:52.7955573Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T05:53:54.7414171Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T05:53:54.7582482Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T05:53:54.7582855Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T05:53:54.7603717Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:54.7603977Z ##[endgroup]
2026-12-23T05:53:54.7781959Z Reading package lists...
2026-12-23T05:53:54.8984637Z Building dependency tree...
2026-12-23T05:53:54.8990795Z Reading state information...
2026-12-23T05:53:54.9809267Z Solving dependencies...
2026-12-23T05:53:55.0717468Z The following additional packages will be installed:
2026-12-23T05:53:55.0724732Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T05:53:55.0732545Z Suggested packages:
2026-12-23T05:53:55.0733510Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T05:53:55.0734086Z   fonts-arphic-uming fonts-nanum
2026-12-23T05:53:55.0873289Z The following NEW packages will be installed:
2026-12-23T05:53:55.0878471Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T05:53:55.1046570Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T05:53:55.1047190Z Need to get 3607 kB of archives.
2026-12-23T05:53:55.1047816Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T05:53:55.1048462Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:53:55.1356830Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T05:53:55.1462816Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T05:53:55.1485635Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T05:53:55.1613682Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T05:53:55.3736848Z Fetched 3607 kB in 0s (53.6 MB/s)
2026-12-23T05:53:55.3933636Z Selecting previously unselected package poppler-data.
2026-12-23T05:53:55.3958943Z (Reading database ... 
2026-12-23T05:53:55.3959371Z (Reading database ... 5%
2026-12-23T05:53:55.3959809Z (Reading database ... 10%
2026-12-23T05:53:55.3960175Z (Reading database ... 15%
2026-12-23T05:53:55.3960541Z (Reading database ... 20%
2026-12-23T05:53:55.3960919Z (Reading database ... 25%
2026-12-23T05:53:55.3961275Z (Reading database ... 30%
2026-12-23T05:53:55.3961640Z (Reading database ... 35%
2026-12-23T05:53:55.3962110Z (Reading database ... 40%
2026-12-23T05:53:55.3962439Z (Reading database ... 45%
2026-12-23T05:53:55.3962847Z (Reading database ... 50%
2026-12-23T05:53:55.3982833Z (Reading database ... 55%
2026-12-23T05:53:55.4079843Z (Reading database ... 60%
2026-12-23T05:53:55.4097038Z (Reading database ... 65%
2026-12-23T05:53:55.4110855Z (Reading database ... 70%
2026-12-23T05:53:55.4127274Z (Reading database ... 75%
2026-12-23T05:53:55.4176961Z (Reading database ... 80%
2026-12-23T05:53:55.4302194Z (Reading database ... 85%
2026-12-23T05:53:55.4471589Z (Reading database ... 90%
2026-12-23T05:53:55.4551232Z (Reading database ... 95%
2026-12-23T05:53:55.4552390Z (Reading database ... 100%
2026-12-23T05:53:55.4553056Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T05:53:55.4586557Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T05:53:55.4598188Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T05:53:55.5924078Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T05:53:55.6033339Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T05:53:55.6206800Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:53:55.6424372Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T05:53:55.6529023Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:53:55.6540888Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:53:55.7025545Z Selecting previously unselected package poppler-utils.
2026-12-23T05:53:55.7129389Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:53:55.7140007Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:53:55.7614956Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:53:55.7647320Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T05:53:55.7742937Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:53:55.7773069Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:53:55.7809118Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:53:55.7914421Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:53:55.8144383Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:53:55.8162139Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:53:56.1933249Z 
2026-12-23T05:53:56.1934173Z Running kernel seems to be up-to-date.
2026-12-23T05:53:56.1934476Z 
2026-12-23T05:53:56.1934626Z Restarting services...
2026-12-23T05:53:56.1986256Z 
2026-12-23T05:53:56.1986860Z Service restarts being deferred:
2026-12-23T05:53:56.1987409Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:53:56.1987651Z 
2026-12-23T05:53:56.1988010Z No containers need to be restarted.
2026-12-23T05:53:56.1988150Z 
2026-12-23T05:53:56.1988301Z No user sessions are running outdated binaries.
2026-12-23T05:53:56.1988455Z 
2026-12-23T05:53:56.1988667Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:53:56.9175560Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T05:53:56.9176046Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T05:53:56.9196286Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:56.9196693Z env:
2026-12-23T05:53:56.9197027Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T05:53:56.9197329Z ##[endgroup]
2026-12-23T05:53:56.9523663Z TAP version 13
2026-12-23T05:53:57.5002066Z # Subtest: Chromium renders approved coverage
2026-12-23T05:53:57.5005238Z ok 1 - Chromium renders approved coverage
2026-12-23T05:53:57.5005905Z   ---
2026-12-23T05:53:57.5007008Z   duration_ms: 230.580342
2026-12-23T05:53:57.5007339Z   type: 'test'
2026-12-23T05:53:57.5007649Z   ...
2026-12-23T05:53:57.7490634Z # Subtest: Chromium renders unavailable coverage
2026-12-23T05:53:57.7492227Z ok 2 - Chromium renders unavailable coverage
2026-12-23T05:53:57.7492779Z   ---
2026-12-23T05:53:57.7493297Z   duration_ms: 186.973602
2026-12-23T05:53:57.7493679Z   type: 'test'
2026-12-23T05:53:57.7493960Z   ...
2026-12-23T05:53:57.7494440Z # Subtest: financial report rejects foreign site
2026-12-23T05:53:57.7495284Z ok 3 - financial report rejects foreign site
2026-12-23T05:53:57.7495837Z   ---
2026-12-23T05:53:57.7496990Z   duration_ms: 31.606093
2026-12-23T05:53:57.7497376Z   type: 'test'
2026-12-23T05:53:57.7497636Z   ...
2026-12-23T05:54:00.1903834Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T05:54:00.1905210Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T05:54:00.1905759Z   ---
2026-12-23T05:54:00.1906031Z   duration_ms: 731.552417
2026-12-23T05:54:00.1906480Z   type: 'test'
2026-12-23T05:54:00.1906742Z   ...
2026-12-23T05:54:00.1907279Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:54:00.1908054Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:54:00.1908530Z   ---
2026-12-23T05:54:00.1908822Z   duration_ms: 1743.505846
2026-12-23T05:54:00.1909097Z   type: 'test'
2026-12-23T05:54:00.1909695Z   ...
2026-12-23T05:54:01.0853021Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:54:01.0853691Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:54:01.0853993Z   ---
2026-12-23T05:54:01.0854263Z   duration_ms: 861.3657
2026-12-23T05:54:01.0854525Z   type: 'test'
2026-12-23T05:54:01.0855088Z   ...
2026-12-23T05:54:01.0855351Z # Subtest: evidence report rejects foreign scope
2026-12-23T05:54:01.0855654Z ok 7 - evidence report rejects foreign scope
2026-12-23T05:54:01.0855914Z   ---
2026-12-23T05:54:01.0856111Z   duration_ms: 29.397297
2026-12-23T05:54:01.0856559Z   type: 'test'
2026-12-23T05:54:01.0856871Z   ...
2026-12-23T05:54:02.9564933Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T05:54:02.9566201Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T05:54:02.9567086Z   ---
2026-12-23T05:54:02.9578780Z   duration_ms: 620.454226
2026-12-23T05:54:02.9579356Z   type: 'test'
2026-12-23T05:54:02.9579903Z   ...
2026-12-23T05:54:02.9580607Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T05:54:02.9581340Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T05:54:02.9581953Z   ---
2026-12-23T05:54:02.9582447Z   duration_ms: 653.881178
2026-12-23T05:54:02.9583040Z   type: 'test'
2026-12-23T05:54:02.9583515Z   ...
2026-12-23T05:54:02.9584137Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T05:54:02.9584843Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T05:54:02.9585422Z   ---
2026-12-23T05:54:02.9585856Z   duration_ms: 593.802571
2026-12-23T05:54:02.9586265Z   type: 'test'
2026-12-23T05:54:02.9586782Z   ...
2026-12-23T05:54:04.8217615Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T05:54:04.8218510Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T05:54:04.8219584Z   ---
2026-12-23T05:54:04.8220178Z   duration_ms: 1869.065584
2026-12-23T05:54:04.8220531Z   type: 'test'
2026-12-23T05:54:04.8220817Z   ...
2026-12-23T05:54:06.6404569Z # Subtest: live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:54:06.6405393Z ok 12 - live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:54:06.6405818Z   ---
2026-12-23T05:54:06.6406160Z   duration_ms: 1850.183657
2026-12-23T05:54:06.6406635Z   type: 'test'
2026-12-23T05:54:06.6406992Z   ...
2026-12-23T05:54:06.6531063Z 1..12
2026-12-23T05:54:06.6531486Z # tests 12
2026-12-23T05:54:06.6531794Z # suites 0
2026-12-23T05:54:06.6532064Z # pass 12
2026-12-23T05:54:06.6532321Z # fail 0
2026-12-23T05:54:06.6532558Z # cancelled 0
2026-12-23T05:54:06.6532845Z # skipped 0
2026-12-23T05:54:06.6533107Z # todo 0
2026-12-23T05:54:06.6533441Z # duration_ms 9708.231814
2026-12-23T05:54:06.6622738Z ##[group]Run actions/upload-artifact@v4
2026-12-23T05:54:06.6623072Z with:
2026-12-23T05:54:06.6623331Z   name: synthetic-financial-visual-proof
2026-12-23T05:54:06.6623643Z   path: /tmp/competitive-financial*
2026-12-23T05:54:06.6623919Z   retention-days: 1
2026-12-23T05:54:06.6624151Z   if-no-files-found: error
2026-12-23T05:54:06.6624405Z   compression-level: 6
2026-12-23T05:54:06.6624660Z   overwrite: false
2026-12-23T05:54:06.6624893Z   include-hidden-files: false
2026-12-23T05:54:06.6625134Z ##[endgroup]
2026-12-23T05:54:06.7802723Z (node:4317) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:54:06.7803787Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:54:06.7864401Z With the provided path, there will be 5 files uploaded
2026-12-23T05:54:06.7887627Z Artifact name is valid!
2026-12-23T05:54:06.7890616Z Root directory input is valid!
2026-12-23T05:54:07.0582058Z Beginning upload of artifact content to blob storage
2026-12-23T05:54:07.0884367Z (node:4317) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T05:54:07.3934240Z Uploaded bytes 412810
2026-12-23T05:54:07.4392719Z Finished uploading artifact content to blob storage!
2026-12-23T05:54:07.4393358Z SHA256 digest of uploaded artifact zip is 2380d0f3cc66c02cd8ee40101afd3c2401c9c12b74446995c404ab28c8412bc9
2026-12-23T05:54:07.4395062Z Finalizing artifact upload
2026-12-23T05:54:07.7897330Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17632442266
2026-12-23T05:54:07.7898428Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 412810 bytes. Artifact ID is 17632442266
2026-12-23T05:54:07.7904143Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51260396156/artifacts/17632442266
2026-12-23T05:54:07.8012684Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T05:54:07.8013151Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T05:54:07.8033580Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:07.8033856Z ##[endgroup]
2026-12-23T05:54:07.8373939Z TAP version 13
2026-12-23T05:54:08.1220017Z # (node:4336) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:54:08.1221100Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:54:09.7458758Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:54:09.7464265Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:54:09.7464765Z   ---
2026-12-23T05:54:09.7465090Z   duration_ms: 1621.793978
2026-12-23T05:54:09.7465427Z   type: 'test'
2026-12-23T05:54:09.7465694Z   ...
2026-12-23T05:54:11.4209767Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T05:54:11.4210526Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T05:54:11.4210996Z   ---
2026-12-23T05:54:11.4211409Z   duration_ms: 1672.166949
2026-12-23T05:54:11.4211674Z   type: 'test'
2026-12-23T05:54:11.4211894Z   ...
2026-12-23T05:54:11.5257147Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T05:54:11.5259335Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T05:54:11.5259708Z   ---
2026-12-23T05:54:11.5259947Z   duration_ms: 111.256623
2026-12-23T05:54:11.5260222Z   type: 'test'
2026-12-23T05:54:11.5260453Z   ...
2026-12-23T05:54:11.6218033Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T05:54:11.6218860Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T05:54:11.6225458Z   ---
2026-12-23T05:54:11.6225743Z   duration_ms: 94.699354
2026-12-23T05:54:11.6226041Z   type: 'test'
2026-12-23T05:54:11.6226264Z   ...
2026-12-23T05:54:11.7117739Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T05:54:11.7118602Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T05:54:11.7119347Z   ---
2026-12-23T05:54:11.7119587Z   duration_ms: 91.068769
2026-12-23T05:54:11.7119831Z   type: 'test'
2026-12-23T05:54:11.7120065Z   ...
2026-12-23T05:54:11.8061248Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T05:54:11.8062527Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T05:54:11.8062906Z   ---
2026-12-23T05:54:11.8063200Z   duration_ms: 94.048165
2026-12-23T05:54:11.8063546Z   type: 'test'
2026-12-23T05:54:11.8063827Z   ...
2026-12-23T05:54:11.8990278Z # Subtest: Chromium adapter generic unknown
2026-12-23T05:54:11.8990898Z ok 7 - Chromium adapter generic unknown
2026-12-23T05:54:11.8992659Z   ---
2026-12-23T05:54:11.8993088Z   duration_ms: 91.173502
2026-12-23T05:54:11.9000104Z   type: 'test'
2026-12-23T05:54:11.9000517Z   ...
2026-12-23T05:54:12.0081515Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T05:54:12.0082817Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T05:54:12.0083299Z   ---
2026-12-23T05:54:12.0083627Z   duration_ms: 110.070866
2026-12-23T05:54:12.0084307Z   type: 'test'
2026-12-23T05:54:12.0084547Z   ...
2026-12-23T05:54:12.1523047Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T05:54:12.1523785Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T05:54:12.1524186Z   ---
2026-12-23T05:54:12.1524434Z   duration_ms: 144.496726
2026-12-23T05:54:12.1524742Z   type: 'test'
2026-12-23T05:54:12.1525027Z   ...
2026-12-23T05:54:12.2834140Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T05:54:12.2834909Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T05:54:12.2835505Z   ---
2026-12-23T05:54:12.2835799Z   duration_ms: 131.395087
2026-12-23T05:54:12.2836121Z   type: 'test'
2026-12-23T05:54:12.2837130Z   ...
2026-12-23T05:54:12.4143185Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T05:54:12.4144233Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T05:54:12.4144780Z   ---
2026-12-23T05:54:12.4145169Z   duration_ms: 130.530352
2026-12-23T05:54:12.4145614Z   type: 'test'
2026-12-23T05:54:12.4145960Z   ...
2026-12-23T05:54:12.5540182Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T05:54:12.5541071Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T05:54:12.5541439Z   ---
2026-12-23T05:54:12.5541740Z   duration_ms: 139.869102
2026-12-23T05:54:12.5542024Z   type: 'test'
2026-12-23T05:54:12.5542285Z   ...
2026-12-23T05:54:12.6956151Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T05:54:12.6957693Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T05:54:12.6958552Z   ---
2026-12-23T05:54:12.6958983Z   duration_ms: 136.901353
2026-12-23T05:54:12.6959306Z   type: 'test'
2026-12-23T05:54:12.6959652Z   ...
2026-12-23T05:54:12.6960203Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T05:54:12.6960834Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T05:54:12.6961207Z   ---
2026-12-23T05:54:12.6961444Z   duration_ms: 0.548906
2026-12-23T05:54:12.6961745Z   type: 'test'
2026-12-23T05:54:12.6961969Z   ...
2026-12-23T05:54:12.6962370Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T05:54:12.6962850Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T05:54:12.6963191Z   ---
2026-12-23T05:54:12.6963419Z   duration_ms: 0.168323
2026-12-23T05:54:12.6963702Z   type: 'test'
2026-12-23T05:54:12.6963966Z   ...
2026-12-23T05:54:12.6964524Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T05:54:12.6965175Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T05:54:12.6965619Z   ---
2026-12-23T05:54:12.6966025Z   duration_ms: 0.133013
2026-12-23T05:54:12.6966514Z   type: 'test'
2026-12-23T05:54:12.6966842Z   ...
2026-12-23T05:54:12.6967369Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T05:54:12.6968148Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T05:54:12.6968672Z   ---
2026-12-23T05:54:12.6968968Z   duration_ms: 0.384219
2026-12-23T05:54:12.6969269Z   type: 'test'
2026-12-23T05:54:12.6969547Z   ...
2026-12-23T05:54:12.6969906Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T05:54:12.6970477Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T05:54:12.6970825Z   ---
2026-12-23T05:54:12.6971075Z   duration_ms: 0.069742
2026-12-23T05:54:12.6971365Z   type: 'test'
2026-12-23T05:54:12.6971614Z   ...
2026-12-23T05:54:12.6971960Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T05:54:12.6972424Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T05:54:12.6972767Z   ---
2026-12-23T05:54:12.6973001Z   duration_ms: 0.091519
2026-12-23T05:54:12.6973309Z   type: 'test'
2026-12-23T05:54:12.6973540Z   ...
2026-12-23T05:54:15.1059318Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:54:15.1060240Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:54:15.1060945Z   ---
2026-12-23T05:54:15.1061261Z   duration_ms: 2410.418278
2026-12-23T05:54:15.1061610Z   type: 'test'
2026-12-23T05:54:15.1061903Z   ...
2026-12-23T05:54:17.3887540Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:54:17.3888637Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:54:17.3889250Z   ---
2026-12-23T05:54:17.3889542Z   duration_ms: 2282.954689
2026-12-23T05:54:17.3889850Z   type: 'test'
2026-12-23T05:54:17.3890146Z   ...
2026-12-23T05:54:17.3890544Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T05:54:17.3891421Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T05:54:17.3891824Z   ---
2026-12-23T05:54:17.3892061Z   duration_ms: 0.448269
2026-12-23T05:54:17.3892393Z   type: 'test'
2026-12-23T05:54:17.3892673Z   ...
2026-12-23T05:54:19.5685557Z # Subtest: functional guarded platform fixture generic
2026-12-23T05:54:19.5686902Z ok 23 - functional guarded platform fixture generic
2026-12-23T05:54:19.5687271Z   ---
2026-12-23T05:54:19.5688256Z   duration_ms: 2179.862756
2026-12-23T05:54:19.5688877Z   type: 'test'
2026-12-23T05:54:19.5689430Z   ...
2026-12-23T05:54:21.7465559Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T05:54:21.7466282Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T05:54:21.7467041Z   ---
2026-12-23T05:54:21.7468180Z   duration_ms: 2177.6758
2026-12-23T05:54:21.7468644Z   type: 'test'
2026-12-23T05:54:21.7468931Z   ...
2026-12-23T05:54:23.9313172Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T05:54:23.9314265Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T05:54:23.9314972Z   ---
2026-12-23T05:54:23.9315429Z   duration_ms: 2184.437508
2026-12-23T05:54:23.9315807Z   type: 'test'
2026-12-23T05:54:23.9316066Z   ...
2026-12-23T05:54:26.3826252Z # Subtest: functional guarded platform fixture Magento
2026-12-23T05:54:26.3826911Z ok 26 - functional guarded platform fixture Magento
2026-12-23T05:54:26.3827423Z   ---
2026-12-23T05:54:26.3827737Z   duration_ms: 2450.752326
2026-12-23T05:54:26.3828064Z   type: 'test'
2026-12-23T05:54:26.3828357Z   ...
2026-12-23T05:54:28.5785249Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T05:54:28.5786557Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T05:54:28.5787085Z   ---
2026-12-23T05:54:28.5787410Z   duration_ms: 2181.892558
2026-12-23T05:54:28.5787761Z   type: 'test'
2026-12-23T05:54:28.5788094Z   ...
2026-12-23T05:54:28.5788545Z # Subtest: financial threshold boundaries after discount
2026-12-23T05:54:28.5797268Z ok 28 - financial threshold boundaries after discount
2026-12-23T05:54:28.5797810Z   ---
2026-12-23T05:54:28.5798178Z   duration_ms: 0.544818
2026-12-23T05:54:28.5798656Z   type: 'test'
2026-12-23T05:54:28.5799021Z   ...
2026-12-23T05:54:28.5799541Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:54:28.5800298Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:54:28.5800912Z   ---
2026-12-23T05:54:28.5801327Z   duration_ms: 0.221445
2026-12-23T05:54:28.5802228Z   type: 'test'
2026-12-23T05:54:28.5802904Z   ...
2026-12-23T05:54:28.5803569Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T05:54:28.5804243Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T05:54:28.5804709Z   ---
2026-12-23T05:54:28.5804990Z   duration_ms: 0.180814
2026-12-23T05:54:28.5805324Z   type: 'test'
2026-12-23T05:54:28.5805598Z   ...
2026-12-23T05:54:28.5806049Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T05:54:28.5806793Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T05:54:28.5807693Z   ---
2026-12-23T05:54:28.5808006Z   duration_ms: 0.100424
2026-12-23T05:54:28.5808234Z   type: 'test'
2026-12-23T05:54:28.5808475Z   ...
2026-12-23T05:54:28.7707533Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:54:28.7708212Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:54:28.7708590Z   ---
2026-12-23T05:54:28.7708847Z   duration_ms: 205.139667
2026-12-23T05:54:28.7709088Z   type: 'test'
2026-12-23T05:54:28.7709288Z   ...
2026-12-23T05:54:29.8550230Z # Subtest: guarded selector recovery approved
2026-12-23T05:54:29.8551287Z ok 33 - guarded selector recovery approved
2026-12-23T05:54:29.8551732Z   ---
2026-12-23T05:54:29.8552179Z   duration_ms: 1084.454443
2026-12-23T05:54:29.8552577Z   type: 'test'
2026-12-23T05:54:29.8552836Z   ...
2026-12-23T05:54:30.9282900Z # Subtest: guarded selector recovery missing
2026-12-23T05:54:30.9283647Z ok 34 - guarded selector recovery missing
2026-12-23T05:54:30.9284148Z   ---
2026-12-23T05:54:30.9284416Z   duration_ms: 1073.376052
2026-12-23T05:54:30.9284784Z   type: 'test'
2026-12-23T05:54:30.9285067Z   ...
2026-12-23T05:54:32.0513087Z # Subtest: guarded selector recovery wrong-path
2026-12-23T05:54:32.0513962Z ok 35 - guarded selector recovery wrong-path
2026-12-23T05:54:32.0514820Z   ---
2026-12-23T05:54:32.0515935Z   duration_ms: 1121.365005
2026-12-23T05:54:32.0516742Z   type: 'test'
2026-12-23T05:54:32.0517126Z   ...
2026-12-23T05:54:34.9794540Z # Subtest: guarded selector recovery ambiguous
2026-12-23T05:54:34.9795569Z ok 36 - guarded selector recovery ambiguous
2026-12-23T05:54:34.9796469Z   ---
2026-12-23T05:54:34.9796951Z   duration_ms: 2929.014384
2026-12-23T05:54:34.9797458Z   type: 'test'
2026-12-23T05:54:34.9798625Z   ...
2026-12-23T05:54:36.8635687Z # Subtest: guarded selector recovery wrong-target
2026-12-23T05:54:36.8636428Z ok 37 - guarded selector recovery wrong-target
2026-12-23T05:54:36.8637041Z   ---
2026-12-23T05:54:36.8637339Z   duration_ms: 1884.513346
2026-12-23T05:54:36.8637630Z   type: 'test'
2026-12-23T05:54:36.8637942Z   ...
2026-12-23T05:54:38.3258303Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T05:54:38.3259164Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T05:54:38.3259646Z   ---
2026-12-23T05:54:38.3260115Z   duration_ms: 1364.440678
2026-12-23T05:54:38.3260542Z   type: 'test'
2026-12-23T05:54:38.3261002Z   ...
2026-12-23T05:54:38.7678913Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:54:38.7679858Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:54:38.7680270Z   ---
2026-12-23T05:54:38.7680571Z   duration_ms: 542.546569
2026-12-23T05:54:38.7680875Z   type: 'test'
2026-12-23T05:54:38.7681098Z   ...
2026-12-23T05:54:38.7831146Z 1..39
2026-12-23T05:54:38.7831655Z # tests 39
2026-12-23T05:54:38.7831939Z # suites 0
2026-12-23T05:54:38.7832326Z # pass 39
2026-12-23T05:54:38.7832680Z # fail 0
2026-12-23T05:54:38.7832948Z # cancelled 0
2026-12-23T05:54:38.7833214Z # skipped 0
2026-12-23T05:54:38.7833482Z # todo 0
2026-12-23T05:54:38.7833746Z # duration_ms 30953.394896
2026-12-23T05:54:38.7903236Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T05:54:38.7903757Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T05:54:38.7926837Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:38.7927201Z ##[endgroup]
2026-12-23T05:54:38.8282189Z TAP version 13
2026-12-23T05:54:39.2012290Z # (node:7030) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:54:39.2013212Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:54:39.2119288Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T05:54:39.2125800Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T05:54:39.2126894Z   ---
2026-12-23T05:54:39.2127523Z   duration_ms: 12.19367
2026-12-23T05:54:39.2127835Z   type: 'test'
2026-12-23T05:54:39.2128136Z   ...
2026-12-23T05:54:39.2130801Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:54:39.2131948Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:54:39.2132797Z   ---
2026-12-23T05:54:39.2133070Z   duration_ms: 0.978214
2026-12-23T05:54:39.2133296Z   type: 'test'
2026-12-23T05:54:39.2133508Z   ...
2026-12-23T05:54:39.2134097Z # Subtest: timeout before commit permits safe retry
2026-12-23T05:54:39.2135799Z ok 3 - timeout before commit permits safe retry
2026-12-23T05:54:39.2152822Z   ---
2026-12-23T05:54:39.2153303Z   duration_ms: 0.168071
2026-12-23T05:54:39.2153794Z   type: 'test'
2026-12-23T05:54:39.2154079Z   ...
2026-12-23T05:54:39.2154577Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T05:54:39.2155139Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T05:54:39.2155564Z   ---
2026-12-23T05:54:39.2155897Z   duration_ms: 0.163053
2026-12-23T05:54:39.2156164Z   type: 'test'
2026-12-23T05:54:39.2156568Z   ...
2026-12-23T05:54:39.2156980Z # Subtest: decline and cancellation never create orders
2026-12-23T05:54:39.2157503Z ok 5 - decline and cancellation never create orders
2026-12-23T05:54:39.2157879Z   ---
2026-12-23T05:54:39.2158183Z   duration_ms: 0.1892
2026-12-23T05:54:39.2158529Z   type: 'test'
2026-12-23T05:54:39.2158835Z   ...
2026-12-23T05:54:39.2159471Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:54:39.2160042Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:54:39.2160451Z   ---
2026-12-23T05:54:39.2160807Z   duration_ms: 28.408351
2026-12-23T05:54:39.2161167Z   type: 'test'
2026-12-23T05:54:39.2161481Z   ...
2026-12-23T05:54:39.6899243Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:54:39.6900329Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:54:39.6900934Z   ---
2026-12-23T05:54:39.6901446Z   duration_ms: 785.799876
2026-12-23T05:54:39.6901915Z   type: 'test'
2026-12-23T05:54:39.6902212Z   ...
2026-12-23T05:54:39.7058848Z 1..7
2026-12-23T05:54:39.7059276Z # tests 7
2026-12-23T05:54:39.7059618Z # suites 0
2026-12-23T05:54:39.7059937Z # pass 7
2026-12-23T05:54:39.7060259Z # fail 0
2026-12-23T05:54:39.7060584Z # cancelled 0
2026-12-23T05:54:39.7060910Z # skipped 0
2026-12-23T05:54:39.7061189Z # todo 0
2026-12-23T05:54:39.7061566Z # duration_ms 886.348904
2026-12-23T05:54:39.7155639Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T05:54:39.7156011Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T05:54:39.7179000Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:39.7179404Z ##[endgroup]
2026-12-23T05:54:39.7697780Z (node:7109) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:54:39.7698794Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:54:40.3863610Z 
2026-12-23T05:54:40.3864349Z Running 16 tests using 2 workers
2026-12-23T05:54:40.3864751Z 
2026-12-23T05:54:40.8005660Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (36ms)
2026-12-23T05:54:40.8198675Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (53ms)
2026-12-23T05:54:40.8214448Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (17ms)
2026-12-23T05:54:40.8531138Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (16ms)
2026-12-23T05:54:40.8542892Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (22ms)
2026-12-23T05:54:40.8652582Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (14ms)
2026-12-23T05:54:40.8770676Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (18ms)
2026-12-23T05:54:40.8841460Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (14ms)
2026-12-23T05:54:40.8968121Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (13ms)
2026-12-23T05:54:41.3633471Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (390ms)
2026-12-23T05:54:41.3711363Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (386ms)
2026-12-23T05:54:41.6840990Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (312ms)
2026-12-23T05:54:41.8239378Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (449ms)
2026-12-23T05:54:42.0214168Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (330ms)
2026-12-23T05:54:42.1573518Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (326ms)
2026-12-23T05:54:42.2776962Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (253ms)
2026-12-23T05:54:42.3247025Z 
2026-12-23T05:54:42.3251139Z   16 passed (2.1s)
2026-12-23T05:54:42.7577686Z 
2026-12-23T05:54:42.7583003Z Running 16 tests using 2 workers
2026-12-23T05:54:42.7584899Z 
2026-12-23T05:54:43.1902604Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (40ms)
2026-12-23T05:54:43.1989732Z   ✘   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (51ms)
2026-12-23T05:54:43.2121317Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (17ms)
2026-12-23T05:54:43.2620352Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (24ms)
2026-12-23T05:54:43.6380323Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (42ms)
2026-12-23T05:54:43.7077947Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (43ms)
2026-12-23T05:54:44.0293188Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (40ms)
2026-12-23T05:54:44.0893136Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (33ms)
2026-12-23T05:54:44.0990396Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (44ms)
2026-12-23T05:54:44.8638835Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (380ms)
2026-12-23T05:54:44.8956176Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (423ms)
2026-12-23T05:54:45.1483549Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (277ms)
2026-12-23T05:54:45.3858855Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (452ms)
2026-12-23T05:54:45.4567124Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (307ms)
2026-12-23T05:54:45.8171051Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (281ms)
2026-12-23T05:54:46.1286570Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (339ms)
2026-12-23T05:54:46.1708106Z 
2026-12-23T05:54:46.1711683Z 
2026-12-23T05:54:46.1718141Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T05:54:46.1718706Z 
2026-12-23T05:54:46.1718888Z     Error: API-TYPE price
2026-12-23T05:54:46.1719114Z 
2026-12-23T05:54:46.1719448Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:54:46.1719738Z 
2026-12-23T05:54:46.1719892Z     Expected: "number"
2026-12-23T05:54:46.1720245Z     Received: "string"
2026-12-23T05:54:46.1720456Z 
2026-12-23T05:54:46.1720697Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:54:46.1721165Z       38 |             const value=field(body,check.path);
2026-12-23T05:54:46.1722063Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:54:46.1723473Z          |                                                                                                                                            ^
2026-12-23T05:54:46.1724269Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:54:46.1724947Z       41 |           }
2026-12-23T05:54:46.1725297Z       42 |         }
2026-12-23T05:54:46.1726255Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-MgqDem/tests/api.spec.ts:39:140
2026-12-23T05:54:46.1726776Z 
2026-12-23T05:54:46.1727067Z     Error: API-VALUE price
2026-12-23T05:54:46.1727297Z 
2026-12-23T05:54:46.1727501Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:54:46.1727778Z 
2026-12-23T05:54:46.1727924Z     Expected: 1200
2026-12-23T05:54:46.1728176Z     Received: "1200"
2026-12-23T05:54:46.1728364Z 
2026-12-23T05:54:46.1728502Z       38 |             const value=field(body,check.path);
2026-12-23T05:54:46.1729309Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:54:46.1730151Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:54:46.1730700Z          |                                                                                             ^
2026-12-23T05:54:46.1731011Z       41 |           }
2026-12-23T05:54:46.1731338Z       42 |         }
2026-12-23T05:54:46.1732006Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:54:46.1732776Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-MgqDem/tests/api.spec.ts:40:93
2026-12-23T05:54:46.1733082Z 
2026-12-23T05:54:46.1733967Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T05:54:46.1734278Z 
2026-12-23T05:54:46.1734630Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:54:46.1735158Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:54:46.1735522Z     Usage:
2026-12-23T05:54:46.1735640Z 
2026-12-23T05:54:46.1736284Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:54:46.1738115Z 
2026-12-23T05:54:46.1738612Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:46.1738933Z 
2026-12-23T05:54:46.1739521Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:54:46.1739777Z 
2026-12-23T05:54:46.1739916Z     Error: API-CONTENT-TYPE
2026-12-23T05:54:46.1740206Z 
2026-12-23T05:54:46.1740338Z     expect(received).toMatch(expected)
2026-12-23T05:54:46.1740519Z 
2026-12-23T05:54:46.1740703Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T05:54:46.1741033Z     Received string:  "application/json-seq"
2026-12-23T05:54:46.1741247Z 
2026-12-23T05:54:46.1741386Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:54:46.1741797Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:54:46.1742319Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:54:46.1742752Z          |                                                 ^
2026-12-23T05:54:46.1743178Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:54:46.1743662Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:54:46.1744098Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:54:46.1744598Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-MgqDem/tests/api.spec.ts:34:49
2026-12-23T05:54:46.1744902Z 
2026-12-23T05:54:46.1745252Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:54:46.1745577Z 
2026-12-23T05:54:46.1745905Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:54:46.1746567Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:54:46.1746967Z     Usage:
2026-12-23T05:54:46.1747068Z 
2026-12-23T05:54:46.1747422Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:54:46.1747747Z 
2026-12-23T05:54:46.1748034Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:46.1748261Z 
2026-12-23T05:54:46.1748563Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T05:54:46.1748831Z 
2026-12-23T05:54:46.1748947Z     Error: API-HEADER X-Stock-Version
2026-12-23T05:54:46.1749119Z 
2026-12-23T05:54:46.1749292Z     expect(received).toContain(expected) // indexOf
2026-12-23T05:54:46.1749490Z 
2026-12-23T05:54:46.1749586Z     Expected substring: "v2"
2026-12-23T05:54:46.1750045Z     Received string:    "v1"
2026-12-23T05:54:46.1750242Z 
2026-12-23T05:54:46.1750552Z       27 |         const headers = r.headers();
2026-12-23T05:54:46.1750889Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:54:46.1751370Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T05:54:46.1751782Z          |                                                                    ^
2026-12-23T05:54:46.1752069Z       30 |         }
2026-12-23T05:54:46.1752460Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T05:54:46.1752861Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:54:46.1753304Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-MgqDem/tests/api.spec.ts:29:68
2026-12-23T05:54:46.1753618Z 
2026-12-23T05:54:46.1753924Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T05:54:46.1754398Z 
2026-12-23T05:54:46.1754701Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:54:46.1755223Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:54:46.1755564Z     Usage:
2026-12-23T05:54:46.1755695Z 
2026-12-23T05:54:46.1756044Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:54:46.1756550Z 
2026-12-23T05:54:46.1756938Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:46.1757185Z 
2026-12-23T05:54:46.1757482Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T05:54:46.1757722Z 
2026-12-23T05:54:46.1757828Z     Error: API-STATUS
2026-12-23T05:54:46.1757999Z 
2026-12-23T05:54:46.1758164Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:54:46.1758370Z 
2026-12-23T05:54:46.1758481Z     Expected: 204
2026-12-23T05:54:46.1758725Z     Received: 200
2026-12-23T05:54:46.1758855Z 
2026-12-23T05:54:46.1759017Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:54:46.1759310Z       24 |         }
2026-12-23T05:54:46.1759637Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:54:46.1759974Z          |                                          ^
2026-12-23T05:54:46.1760464Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:54:46.1760877Z       27 |         const headers = r.headers();
2026-12-23T05:54:46.1761259Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:54:46.1761720Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-MgqDem/tests/api.spec.ts:25:42
2026-12-23T05:54:46.1762023Z 
2026-12-23T05:54:46.1762298Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T05:54:46.1762609Z 
2026-12-23T05:54:46.1762912Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:54:46.1763392Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:54:46.1763767Z     Usage:
2026-12-23T05:54:46.1763869Z 
2026-12-23T05:54:46.1764191Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:54:46.1764487Z 
2026-12-23T05:54:46.1764739Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:46.1764978Z 
2026-12-23T05:54:46.1765275Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T05:54:46.1765549Z 
2026-12-23T05:54:46.1765633Z     Error: API-JSON-PARSE
2026-12-23T05:54:46.1765823Z 
2026-12-23T05:54:46.1766046Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:54:46.1766726Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:54:46.1767243Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:54:46.1767704Z          |                                                           ^
2026-12-23T05:54:46.1768154Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:54:46.1768653Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:54:46.1768962Z       38 |             const value=field(body,check.path);
2026-12-23T05:54:46.1769427Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-MgqDem/tests/api.spec.ts:35:59
2026-12-23T05:54:46.1770013Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-MgqDem/tests/api.spec.ts:35:24
2026-12-23T05:54:46.1770265Z 
2026-12-23T05:54:46.1770635Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T05:54:46.1770942Z 
2026-12-23T05:54:46.1771242Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:54:46.1771736Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:54:46.1772079Z     Usage:
2026-12-23T05:54:46.1772254Z 
2026-12-23T05:54:46.1772573Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:54:46.1772876Z 
2026-12-23T05:54:46.1773157Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:46.1773385Z 
2026-12-23T05:54:46.1773679Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T05:54:46.1773910Z 
2026-12-23T05:54:46.1774054Z     Error: API-STATUS
2026-12-23T05:54:46.1774200Z 
2026-12-23T05:54:46.1774365Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:54:46.1774582Z 
2026-12-23T05:54:46.1774693Z     Expected: 404
2026-12-23T05:54:46.1774920Z     Received: 403
2026-12-23T05:54:46.1775059Z 
2026-12-23T05:54:46.1775215Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:54:46.1775523Z       24 |         }
2026-12-23T05:54:46.1775835Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:54:46.1776167Z          |                                          ^
2026-12-23T05:54:46.1776831Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:54:46.1777486Z       27 |         const headers = r.headers();
2026-12-23T05:54:46.1910008Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:54:46.1910586Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-MgqDem/tests/api.spec.ts:25:42
2026-12-23T05:54:46.1910928Z 
2026-12-23T05:54:46.1911665Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T05:54:46.1912019Z 
2026-12-23T05:54:46.1912358Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:54:46.1912950Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:54:46.1913344Z     Usage:
2026-12-23T05:54:46.1913464Z 
2026-12-23T05:54:46.1913904Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:54:46.1914325Z 
2026-12-23T05:54:46.1914651Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:46.1914951Z 
2026-12-23T05:54:46.1915441Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T05:54:46.1915856Z 
2026-12-23T05:54:46.1915992Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T05:54:46.1916192Z 
2026-12-23T05:54:46.1916795Z     expect(received).toHaveLength(expected)
2026-12-23T05:54:46.1917079Z 
2026-12-23T05:54:46.1917192Z     Expected length: 1
2026-12-23T05:54:46.1917480Z     Received length: 2
2026-12-23T05:54:46.1917992Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T05:54:46.1918413Z 
2026-12-23T05:54:46.1918566Z       40 |         const body=await r.json();
2026-12-23T05:54:46.1919081Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T05:54:46.1919797Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T05:54:46.1920221Z          |                                                   ^
2026-12-23T05:54:46.1920885Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T05:54:46.1921351Z       44 |       });
2026-12-23T05:54:46.1921523Z       45 |     }
2026-12-23T05:54:46.1921917Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-MgqDem/tests/sandbox.spec.ts:42:51
2026-12-23T05:54:46.1922201Z 
2026-12-23T05:54:46.1922583Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:54:46.1923521Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T05:54:46.1924174Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:46.1924421Z 
2026-12-23T05:54:46.1924768Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:54:46.1925401Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T05:54:46.1926042Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:46.1926284Z 
2026-12-23T05:54:46.1927154Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T05:54:46.1927603Z 
2026-12-23T05:54:46.1927986Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:54:46.1928680Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:54:46.1929117Z     Usage:
2026-12-23T05:54:46.1929224Z 
2026-12-23T05:54:46.1929725Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:54:46.1930167Z 
2026-12-23T05:54:46.1930466Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:46.1930726Z 
2026-12-23T05:54:46.1931081Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T05:54:46.1931406Z 
2026-12-23T05:54:46.1931519Z     Error: CRM-RECEIPT-MISSING
2026-12-23T05:54:46.1931692Z 
2026-12-23T05:54:46.1931886Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:54:46.1932098Z 
2026-12-23T05:54:46.1932201Z     - Expected  - 6
2026-12-23T05:54:46.1932430Z     + Received  + 1
2026-12-23T05:54:46.1932565Z 
2026-12-23T05:54:46.1932657Z     - Array [
2026-12-23T05:54:46.1932880Z     -   Object {
2026-12-23T05:54:46.1933144Z     -     "email": "qa@example.invalid",
2026-12-23T05:54:46.1933496Z     -     "message": "Synthetic QA fixture message",
2026-12-23T05:54:46.1933782Z     -   },
2026-12-23T05:54:46.1934158Z     - ]
2026-12-23T05:54:46.1934357Z     + Array []
2026-12-23T05:54:46.1934512Z 
2026-12-23T05:54:46.1934713Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T05:54:46.1935107Z       72 |       const body=await r.json();
2026-12-23T05:54:46.1935769Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T05:54:46.1936604Z          |                                                   ^
2026-12-23T05:54:46.1936932Z       74 |     });
2026-12-23T05:54:46.1937144Z       75 |   });
2026-12-23T05:54:46.1937361Z       76 | }
2026-12-23T05:54:46.1937848Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-MgqDem/tests/sandbox.spec.ts:73:51
2026-12-23T05:54:46.1938231Z 
2026-12-23T05:54:46.1938731Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:54:46.1939449Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T05:54:46.1940151Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:46.1940448Z 
2026-12-23T05:54:46.1940841Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:54:46.1941478Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T05:54:46.1942072Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:46.1942332Z 
2026-12-23T05:54:46.1942747Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T05:54:46.1943120Z 
2026-12-23T05:54:46.1943458Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:54:46.1944056Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:54:46.1944443Z     Usage:
2026-12-23T05:54:46.1944550Z 
2026-12-23T05:54:46.1944962Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:54:46.1945341Z 
2026-12-23T05:54:46.1945630Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:46.1945871Z 
2026-12-23T05:54:46.1945945Z   8 failed
2026-12-23T05:54:46.1946633Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T05:54:46.1947487Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:54:46.1948164Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T05:54:46.1948854Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T05:54:46.1949493Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T05:54:46.1950309Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T05:54:46.1950932Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T05:54:46.1951629Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T05:54:46.1952034Z   8 passed (3.4s)
2026-12-23T05:54:46.5536803Z 
2026-12-23T05:54:46.5537401Z Running 16 tests using 2 workers
2026-12-23T05:54:46.5537696Z 
2026-12-23T05:54:46.9261748Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (49ms)
2026-12-23T05:54:46.9320226Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (44ms)
2026-12-23T05:54:46.9527617Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (19ms)
2026-12-23T05:54:46.9707886Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (14ms)
2026-12-23T05:54:46.9837712Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (9ms)
2026-12-23T05:54:46.9960143Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (9ms)
2026-12-23T05:54:46.9998492Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (43ms)
2026-12-23T05:54:47.0083291Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (9ms)
2026-12-23T05:54:47.3900535Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (309ms)
2026-12-23T05:54:47.4918704Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (40ms)
2026-12-23T05:54:47.7139011Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (317ms)
2026-12-23T05:54:47.9375896Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (375ms)
2026-12-23T05:54:48.1088480Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (381ms)
2026-12-23T05:54:48.2926650Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (350ms)
2026-12-23T05:54:48.4493816Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (336ms)
2026-12-23T05:54:48.5442320Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (245ms)
2026-12-23T05:54:48.5918301Z 
2026-12-23T05:54:48.5921613Z 
2026-12-23T05:54:48.5928016Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:54:48.5928428Z 
2026-12-23T05:54:48.5928581Z     Error: API-VALUE items
2026-12-23T05:54:48.5928756Z 
2026-12-23T05:54:48.5928930Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:54:48.5929172Z 
2026-12-23T05:54:48.5929292Z     - Expected  - 1
2026-12-23T05:54:48.5929741Z     + Received  + 1
2026-12-23T05:54:48.5929897Z 
2026-12-23T05:54:48.5929997Z       Array [
2026-12-23T05:54:48.5930197Z         Object {
2026-12-23T05:54:48.5930393Z           "page": 2,
2026-12-23T05:54:48.5930626Z     -     "sku": "T44",
2026-12-23T05:54:48.5930844Z     +     "sku": "T43",
2026-12-23T05:54:48.5931075Z         },
2026-12-23T05:54:48.5931257Z       ]
2026-12-23T05:54:48.5931367Z 
2026-12-23T05:54:48.5931537Z       38 |             const value=field(body,check.path);
2026-12-23T05:54:48.5932255Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:54:48.5933118Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:54:48.5933726Z          |                                                                                             ^
2026-12-23T05:54:48.5934066Z       41 |           }
2026-12-23T05:54:48.5934290Z       42 |         }
2026-12-23T05:54:48.5935065Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:54:48.5936019Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-MgqDem/tests/api.spec.ts:40:93
2026-12-23T05:54:48.5936501Z 
2026-12-23T05:54:48.5937095Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:54:48.5937705Z 
2026-12-23T05:54:48.5938160Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:54:48.5938801Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:54:48.5939163Z     Usage:
2026-12-23T05:54:48.5939284Z 
2026-12-23T05:54:48.5939629Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:54:48.5939913Z 
2026-12-23T05:54:48.5940145Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:54:48.5940327Z 
2026-12-23T05:54:48.5940386Z   1 failed
2026-12-23T05:54:48.5940732Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:54:48.5941027Z   15 passed (2.1s)
2026-12-23T05:54:48.6006086Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T05:54:48.6227914Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T05:54:48.6228282Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T05:54:48.6248709Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:48.6248915Z ##[endgroup]
2026-12-23T05:54:48.6583114Z TAP version 13
2026-12-23T05:54:48.6882263Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T05:54:48.6885149Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T05:54:48.6897664Z   ---
2026-12-23T05:54:48.6898048Z   duration_ms: 0.666646
2026-12-23T05:54:48.6898812Z   type: 'test'
2026-12-23T05:54:48.6899371Z   ...
2026-12-23T05:54:48.6899742Z # Subtest: API-VALUE price
2026-12-23T05:54:48.6900140Z ok 2 - API-VALUE price
2026-12-23T05:54:48.6900552Z   ---
2026-12-23T05:54:48.6900860Z   duration_ms: 0.282875
2026-12-23T05:54:48.6901182Z   type: 'test'
2026-12-23T05:54:48.6901489Z   ...
2026-12-23T05:54:48.6901793Z # Subtest: ECONNREFUSED
2026-12-23T05:54:48.6902132Z ok 3 - ECONNREFUSED
2026-12-23T05:54:48.6902513Z   ---
2026-12-23T05:54:48.6902818Z   duration_ms: 0.065248
2026-12-23T05:54:48.6903144Z   type: 'test'
2026-12-23T05:54:48.6903431Z   ...
2026-12-23T05:54:48.6903761Z # Subtest: strict mode violation
2026-12-23T05:54:48.6904130Z ok 4 - strict mode violation
2026-12-23T05:54:48.6904745Z   ---
2026-12-23T05:54:48.6905028Z   duration_ms: 0.632805
2026-12-23T05:54:48.6905281Z   type: 'test'
2026-12-23T05:54:48.6905481Z   ...
2026-12-23T05:54:48.6905990Z # Subtest: arbitrary failure
2026-12-23T05:54:48.6906300Z ok 5 - arbitrary failure
2026-12-23T05:54:48.6906765Z   ---
2026-12-23T05:54:48.6906984Z   duration_ms: 0.21603
2026-12-23T05:54:48.6907222Z   type: 'test'
2026-12-23T05:54:48.6907411Z   ...
2026-12-23T05:54:48.6907710Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T05:54:48.6908091Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T05:54:48.6908397Z   ---
2026-12-23T05:54:48.6908602Z   duration_ms: 0.096981
2026-12-23T05:54:48.6908831Z   type: 'test'
2026-12-23T05:54:48.6909038Z   ...
2026-12-23T05:54:48.6909476Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:54:48.6910096Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:54:48.6910473Z   ---
2026-12-23T05:54:48.6910653Z   duration_ms: 0.687191
2026-12-23T05:54:48.6910866Z   type: 'test'
2026-12-23T05:54:48.6911055Z   ...
2026-12-23T05:54:48.6947853Z 1..7
2026-12-23T05:54:48.6948106Z # tests 7
2026-12-23T05:54:48.6948321Z # suites 0
2026-12-23T05:54:48.6948503Z # pass 7
2026-12-23T05:54:48.6948642Z # fail 0
2026-12-23T05:54:48.6948782Z # cancelled 0
2026-12-23T05:54:48.6950405Z # skipped 0
2026-12-23T05:54:48.6950584Z # todo 0
2026-12-23T05:54:48.6950742Z # duration_ms 44.061455
2026-12-23T05:54:48.7000804Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T05:54:48.7001177Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T05:54:48.7019871Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:48.7020070Z ##[endgroup]
2026-12-23T05:54:48.7333110Z TAP version 13
2026-12-23T05:54:49.1422345Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T05:54:49.1422795Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T05:54:49.1423348Z   ---
2026-12-23T05:54:49.1423559Z   duration_ms: 125.907891
2026-12-23T05:54:49.1423789Z   type: 'test'
2026-12-23T05:54:49.1423970Z   ...
2026-12-23T05:54:49.2303710Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T05:54:49.2304553Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T05:54:49.2305019Z   ---
2026-12-23T05:54:49.2305402Z   duration_ms: 89.192774
2026-12-23T05:54:49.2305832Z   type: 'test'
2026-12-23T05:54:49.2306153Z   ...
2026-12-23T05:54:49.3661844Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:54:49.3662567Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:54:49.3663351Z   ---
2026-12-23T05:54:49.3663538Z   duration_ms: 135.661744
2026-12-23T05:54:49.3663807Z   type: 'test'
2026-12-23T05:54:49.3664079Z   ...
2026-12-23T05:54:49.4628515Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:54:49.4637888Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:54:49.4638213Z   ---
2026-12-23T05:54:49.4638380Z   duration_ms: 96.880417
2026-12-23T05:54:49.4638598Z   type: 'test'
2026-12-23T05:54:49.4638753Z   ...
2026-12-23T05:54:49.5588848Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T05:54:49.5589742Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T05:54:49.5590249Z   ---
2026-12-23T05:54:49.5590937Z   duration_ms: 96.080986
2026-12-23T05:54:49.5591197Z   type: 'test'
2026-12-23T05:54:49.5591388Z   ...
2026-12-23T05:54:49.5731090Z 1..5
2026-12-23T05:54:49.5731311Z # tests 5
2026-12-23T05:54:49.5731500Z # suites 0
2026-12-23T05:54:49.5731706Z # pass 5
2026-12-23T05:54:49.5731868Z # fail 0
2026-12-23T05:54:49.5732052Z # cancelled 0
2026-12-23T05:54:49.5732240Z # skipped 0
2026-12-23T05:54:49.5733469Z # todo 0
2026-12-23T05:54:49.5733733Z # duration_ms 847.779729
2026-12-23T05:54:49.5787396Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T05:54:49.5787790Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T05:54:49.5808714Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:49.5809043Z ##[endgroup]
2026-12-23T05:54:49.6134277Z TAP version 13
2026-12-23T05:54:49.9067415Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T05:54:49.9071113Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T05:54:49.9089577Z   ---
2026-12-23T05:54:49.9090124Z   duration_ms: 1.059158
2026-12-23T05:54:49.9090383Z   type: 'test'
2026-12-23T05:54:49.9090594Z   ...
2026-12-23T05:54:49.9091106Z # Subtest: rejects foreign run and site
2026-12-23T05:54:49.9117379Z ok 2 - rejects foreign run and site
2026-12-23T05:54:49.9153246Z   ---
2026-12-23T05:54:49.9154435Z   duration_ms: 0.226215
2026-12-23T05:54:49.9154853Z   type: 'test'
2026-12-23T05:54:49.9155180Z   ...
2026-12-23T05:54:49.9156142Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T05:54:49.9156722Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T05:54:49.9156986Z   ---
2026-12-23T05:54:49.9157268Z   duration_ms: 0.143213
2026-12-23T05:54:49.9157495Z   type: 'test'
2026-12-23T05:54:49.9157654Z   ...
2026-12-23T05:54:50.1292613Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T05:54:50.1293256Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T05:54:50.1293598Z   ---
2026-12-23T05:54:50.1293813Z   duration_ms: 229.785373
2026-12-23T05:54:50.1294021Z   type: 'test'
2026-12-23T05:54:50.1294198Z   ...
2026-12-23T05:54:50.1422342Z 1..4
2026-12-23T05:54:50.1422624Z # tests 4
2026-12-23T05:54:50.1422845Z # suites 0
2026-12-23T05:54:50.1423306Z # pass 4
2026-12-23T05:54:50.1423499Z # fail 0
2026-12-23T05:54:50.1423695Z # cancelled 0
2026-12-23T05:54:50.1423911Z # skipped 0
2026-12-23T05:54:50.1424095Z # todo 0
2026-12-23T05:54:50.1424362Z # duration_ms 536.196342
2026-12-23T05:54:50.1485132Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T05:54:50.1485528Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T05:54:50.1505730Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:50.1505956Z ##[endgroup]
2026-12-23T05:54:50.1857131Z TAP version 13
2026-12-23T05:54:50.9344481Z # Subtest: Chromium axe and keyboard clean
2026-12-23T05:54:50.9349156Z ok 1 - Chromium axe and keyboard clean
2026-12-23T05:54:50.9349601Z   ---
2026-12-23T05:54:50.9349806Z   duration_ms: 418.334494
2026-12-23T05:54:50.9350008Z   type: 'test'
2026-12-23T05:54:50.9350170Z   ...
2026-12-23T05:54:51.2908041Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T05:54:51.2908997Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T05:54:51.2909627Z   ---
2026-12-23T05:54:51.2912152Z   duration_ms: 356.583793
2026-12-23T05:54:51.2912445Z   type: 'test'
2026-12-23T05:54:51.2912648Z   ...
2026-12-23T05:54:51.3052811Z 1..2
2026-12-23T05:54:51.3053138Z # tests 2
2026-12-23T05:54:51.3053407Z # suites 0
2026-12-23T05:54:51.3053717Z # pass 2
2026-12-23T05:54:51.3054217Z # fail 0
2026-12-23T05:54:51.3054469Z # cancelled 0
2026-12-23T05:54:51.3054697Z # skipped 0
2026-12-23T05:54:51.3054946Z # todo 0
2026-12-23T05:54:51.3055213Z # duration_ms 1127.12643
2026-12-23T05:54:51.3118153Z ##[group]Run node --test scripts/check-competitive-performance.test.mjs
2026-12-23T05:54:51.3118572Z [36;1mnode --test scripts/check-competitive-performance.test.mjs[0m
2026-12-23T05:54:51.3139217Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:51.3139417Z ##[endgroup]
2026-12-23T05:54:51.3464791Z TAP version 13
2026-12-23T05:54:51.6484146Z # Subtest: lab median rejects invalid samples and detects regression
2026-12-23T05:54:51.6507738Z ok 1 - lab median rejects invalid samples and detects regression
2026-12-23T05:54:51.6567712Z   ---
2026-12-23T05:54:51.6578609Z   duration_ms: 1.018977
2026-12-23T05:54:51.6579244Z   type: 'test'
2026-12-23T05:54:51.6580783Z   ...
2026-12-23T05:54:52.6913402Z # Subtest: Chromium controlled latency on loopback fixture
2026-12-23T05:54:52.6913988Z ok 2 - Chromium controlled latency on loopback fixture
2026-12-23T05:54:52.6914354Z   ---
2026-12-23T05:54:52.6914607Z   duration_ms: 1053.191345
2026-12-23T05:54:52.6915381Z   type: 'test'
2026-12-23T05:54:52.6915683Z   ...
2026-12-23T05:54:52.7075262Z 1..2
2026-12-23T05:54:52.7075520Z # tests 2
2026-12-23T05:54:52.7075730Z # suites 0
2026-12-23T05:54:52.7075951Z # pass 2
2026-12-23T05:54:52.7076911Z # fail 0
2026-12-23T05:54:52.7086939Z # cancelled 0
2026-12-23T05:54:52.7087210Z # skipped 0
2026-12-23T05:54:52.7087403Z # todo 0
2026-12-23T05:54:52.7087614Z # duration_ms 1368.665117
2026-12-23T05:54:52.7181933Z Post job cleanup.
2026-12-23T05:54:52.8075487Z (node:8878) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:54:52.8076058Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:54:52.8305628Z Post job cleanup.
2026-12-23T05:54:52.9008124Z [command]/usr/bin/git version
2026-12-23T05:54:52.9044824Z git version 2.56.1
2026-12-23T05:54:52.9075085Z Temporarily overriding HOME='/home/runner/work/_temp/c52dd67f-90ee-43ba-827d-17bf1f4a8b15' before making global git config changes
2026-12-23T05:54:52.9076183Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:54:52.9078512Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:54:52.9110869Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:54:52.9139994Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:54:52.9365326Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:54:52.9393105Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:54:52.9634760Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:54:52.9665504Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:54:52.9998317Z Cleaning up orphan processes
2026-12-23T05:54:53.0285844Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
