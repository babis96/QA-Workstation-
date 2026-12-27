2026-12-23T05:57:07.0516830Z Current runner version: '2.338.2'
2026-12-23T05:57:07.0537723Z ##[group]Runner Image Provisioner
2026-12-23T05:57:07.0538403Z Hosted Compute Agent
2026-12-23T05:57:07.0538981Z Version: 20261207.648
2026-12-23T05:57:07.0539498Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T05:57:07.0540064Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T05:57:07.0540674Z Worker ID: {a91d5ceb-cf7c-4125-9900-763f10948830}
2026-12-23T05:57:07.0541281Z Region: eastus2
2026-12-23T05:57:07.0541794Z Cloud: Azure
2026-12-23T05:57:07.0542238Z ##[endgroup]
2026-12-23T05:57:07.0543552Z ##[group]Operating System
2026-12-23T05:57:07.0544143Z Ubuntu
2026-12-23T05:57:07.0544575Z 26.04.1
2026-12-23T05:57:07.0545050Z LTS
2026-12-23T05:57:07.0545483Z ##[endgroup]
2026-12-23T05:57:07.0545931Z ##[group]Runner Image
2026-12-23T05:57:07.0547010Z Image: ubuntu-26.04
2026-12-23T05:57:07.0547520Z Version: 20261214.36.1
2026-12-23T05:57:07.0548620Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T05:57:07.0549832Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T05:57:07.0550608Z ##[endgroup]
2026-12-23T05:57:07.0551501Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T05:57:07.0553307Z Contents: read
2026-12-23T05:57:07.0553797Z Metadata: read
2026-12-23T05:57:07.0554318Z ##[endgroup]
2026-12-23T05:57:07.0555962Z Secret source: Actions
2026-12-23T05:57:07.0557352Z Cache mode: write
2026-12-23T05:57:07.0558353Z Prepare workflow directory
2026-12-23T05:57:07.0827677Z Prepare all required actions
2026-12-23T05:57:07.0882372Z Getting action download info
2026-12-23T05:57:07.3509336Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T05:57:07.4569699Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T05:57:07.5477030Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T05:57:07.7761302Z Complete job name: dashboard
2026-12-23T05:57:07.8524915Z ##[group]Run actions/checkout@v4
2026-12-23T05:57:07.8525563Z with:
2026-12-23T05:57:07.8525923Z   persist-credentials: false
2026-12-23T05:57:07.8526363Z   repository: babis96/QA-Workstation-
2026-12-23T05:57:07.8529821Z   token: ***
2026-12-23T05:57:07.8530179Z   ssh-strict: true
2026-12-23T05:57:07.8530537Z   ssh-user: git
2026-12-23T05:57:07.8530870Z   clean: true
2026-12-23T05:57:07.8531226Z   sparse-checkout-cone-mode: true
2026-12-23T05:57:07.8531638Z   fetch-depth: 1
2026-12-23T05:57:07.8531984Z   fetch-tags: false
2026-12-23T05:57:07.8532337Z   show-progress: true
2026-12-23T05:57:07.8532693Z   lfs: false
2026-12-23T05:57:07.8533021Z   submodules: false
2026-12-23T05:57:07.8533375Z   set-safe-directory: true
2026-12-23T05:57:07.8533778Z   allow-unsafe-pr-checkout: false
2026-12-23T05:57:07.8534350Z ##[endgroup]
2026-12-23T05:57:07.9374965Z Syncing repository: babis96/QA-Workstation-
2026-12-23T05:57:07.9377333Z ##[group]Getting Git version info
2026-12-23T05:57:07.9378350Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:57:07.9379727Z [command]/usr/bin/git version
2026-12-23T05:57:07.9395855Z git version 2.56.1
2026-12-23T05:57:07.9415933Z ##[endgroup]
2026-12-23T05:57:07.9427122Z Temporarily overriding HOME='/home/runner/work/_temp/ce82df35-b5b1-411d-86f7-d36228a23771' before making global git config changes
2026-12-23T05:57:07.9428848Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:57:07.9432853Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:57:07.9531147Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:57:07.9534430Z ##[group]Initializing the repository
2026-12-23T05:57:07.9539435Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:57:07.9636070Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T05:57:07.9638142Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T05:57:07.9639564Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T05:57:07.9646987Z hint: call:
2026-12-23T05:57:07.9654570Z hint:
2026-12-23T05:57:07.9655611Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T05:57:07.9656802Z hint:
2026-12-23T05:57:07.9657806Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T05:57:07.9659223Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T05:57:07.9661544Z hint:
2026-12-23T05:57:07.9662479Z hint: 	git branch -m <name>
2026-12-23T05:57:07.9663101Z hint:
2026-12-23T05:57:07.9663714Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T05:57:07.9664578Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T05:57:07.9666424Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T05:57:07.9704482Z ##[endgroup]
2026-12-23T05:57:07.9705396Z ##[group]Disabling automatic garbage collection
2026-12-23T05:57:07.9707443Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T05:57:07.9744104Z ##[endgroup]
2026-12-23T05:57:07.9744705Z ##[group]Setting up auth
2026-12-23T05:57:07.9750252Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:57:07.9796067Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:57:08.0271125Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:57:08.0303321Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:57:08.0543059Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:57:08.0571815Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:57:08.0821578Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T05:57:08.0967366Z ##[endgroup]
2026-12-23T05:57:08.0967995Z ##[group]Fetching the repository
2026-12-23T05:57:08.0977575Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +ec49feab0c28b4a604c835fb5183afbfe106bc75:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:57:08.7529835Z From https://github.com/babis96/QA-Workstation-
2026-12-23T05:57:08.7531702Z  * [new ref]         ec49feab0c28b4a604c835fb5183afbfe106bc75 -> origin/design/qa-competitive-advantage
2026-12-23T05:57:08.7536193Z ##[endgroup]
2026-12-23T05:57:08.7537489Z ##[group]Determining the checkout info
2026-12-23T05:57:08.7538620Z ##[endgroup]
2026-12-23T05:57:08.7542943Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T05:57:08.7606175Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T05:57:08.7634071Z ##[group]Checking out the ref
2026-12-23T05:57:08.7638515Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:57:08.7987586Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T05:57:08.7990820Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T05:57:08.7999271Z ##[endgroup]
2026-12-23T05:57:08.8039566Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T05:57:08.8061194Z ec49feab0c28b4a604c835fb5183afbfe106bc75
2026-12-23T05:57:08.8069402Z ##[group]Removing auth
2026-12-23T05:57:08.8072144Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:57:08.8098437Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:57:08.8410251Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:57:08.8413293Z http.https://github.com/.extraheader
2026-12-23T05:57:08.8416449Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T05:57:08.8422063Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:57:08.8625209Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:57:08.8652928Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:57:08.8878713Z ##[endgroup]
2026-12-23T05:57:08.9180752Z ##[group]Run actions/setup-node@v4
2026-12-23T05:57:08.9181688Z with:
2026-12-23T05:57:08.9182320Z   node-version: 22
2026-12-23T05:57:08.9183011Z   always-auth: false
2026-12-23T05:57:08.9183737Z   check-latest: false
2026-12-23T05:57:08.9192413Z   token: ***
2026-12-23T05:57:08.9193077Z ##[endgroup]
2026-12-23T05:57:09.0337193Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T05:57:09.0340101Z (node:2199) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:57:09.0342891Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:57:09.0345066Z ##[group]Environment details
2026-12-23T05:57:09.3483210Z node: v22.24.0
2026-12-23T05:57:09.3483743Z npm: 10.9.9
2026-12-23T05:57:09.3484160Z yarn: 1.22.22
2026-12-23T05:57:09.3485015Z ##[endgroup]
2026-12-23T05:57:09.3610618Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T05:57:09.3611273Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T05:57:09.3653766Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:09.3654160Z ##[endgroup]
2026-12-23T05:57:09.4068096Z TAP version 13
2026-12-23T05:57:09.6074341Z # Subtest: missing approval never reports coverage
2026-12-23T05:57:09.6079385Z ok 1 - missing approval never reports coverage
2026-12-23T05:57:09.6080455Z   ---
2026-12-23T05:57:09.6081034Z   duration_ms: 34.386587
2026-12-23T05:57:09.6081593Z   type: 'test'
2026-12-23T05:57:09.6082091Z   ...
2026-12-23T05:57:09.6085897Z # Subtest: approved scope retains missing requirements
2026-12-23T05:57:09.6088179Z ok 2 - approved scope retains missing requirements
2026-12-23T05:57:09.6088737Z   ---
2026-12-23T05:57:09.6089110Z   duration_ms: 33.793295
2026-12-23T05:57:09.6089458Z   type: 'test'
2026-12-23T05:57:09.6090039Z   ...
2026-12-23T05:57:09.6090671Z # Subtest: wrong run fails closed
2026-12-23T05:57:09.6092297Z ok 3 - wrong run fails closed
2026-12-23T05:57:09.6093223Z   ---
2026-12-23T05:57:09.6093545Z   duration_ms: 36.99074
2026-12-23T05:57:09.6093872Z   type: 'test'
2026-12-23T05:57:09.6094984Z   ...
2026-12-23T05:57:09.6095371Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T05:57:09.6100129Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T05:57:09.6100753Z   ---
2026-12-23T05:57:09.6101237Z   duration_ms: 33.187513
2026-12-23T05:57:09.6101752Z   type: 'test'
2026-12-23T05:57:09.6102224Z   ...
2026-12-23T05:57:09.6102751Z # Subtest: out of scope fails closed
2026-12-23T05:57:09.6103478Z ok 5 - out of scope fails closed
2026-12-23T05:57:09.6103976Z   ---
2026-12-23T05:57:09.6104391Z   duration_ms: 29.880143
2026-12-23T05:57:09.6104808Z   type: 'test'
2026-12-23T05:57:09.6105155Z   ...
2026-12-23T05:57:09.6168417Z 1..5
2026-12-23T05:57:09.6168848Z # tests 5
2026-12-23T05:57:09.6170701Z # suites 0
2026-12-23T05:57:09.6171036Z # pass 5
2026-12-23T05:57:09.6171313Z # fail 0
2026-12-23T05:57:09.6171600Z # cancelled 0
2026-12-23T05:57:09.6171902Z # skipped 0
2026-12-23T05:57:09.6172184Z # todo 0
2026-12-23T05:57:09.6172506Z # duration_ms 220.139686
2026-12-23T05:57:09.6254602Z ##[group]Run npm ci --ignore-scripts
2026-12-23T05:57:09.6255011Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T05:57:09.6288975Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:09.6289317Z ##[endgroup]
2026-12-23T05:57:10.4005870Z 
2026-12-23T05:57:10.4006831Z added 5 packages, and audited 6 packages in 726ms
2026-12-23T05:57:10.4013884Z 
2026-12-23T05:57:10.4014107Z found 0 vulnerabilities
2026-12-23T05:57:10.4423344Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T05:57:10.4423775Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T05:57:10.4461866Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:10.4462110Z ##[endgroup]
2026-12-23T05:57:11.0708620Z Installing dependencies...
2026-12-23T05:57:11.0782273Z Switching to root user to install dependencies...
2026-12-23T05:57:11.1765140Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:57:11.2185106Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T05:57:11.2466346Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T05:57:11.2492021Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T05:57:11.2759627Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T05:57:11.2947981Z Get:15 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T05:57:11.3642275Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T05:57:11.3680972Z Get:16 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T05:57:11.3868196Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T05:57:11.4410476Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T05:57:11.5008902Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T05:57:11.6263312Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T05:57:11.6299514Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T05:57:11.6437641Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T05:57:11.6468752Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T05:57:11.6508191Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T05:57:11.6556980Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T05:57:11.6628905Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T05:57:11.7118933Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T05:57:11.7147944Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T05:57:11.7216039Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T05:57:11.7249607Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T05:57:11.7273635Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T05:57:14.4059086Z Fetched 6229 kB in 1s (8763 kB/s)
2026-12-23T05:57:15.0117234Z Reading package lists...
2026-12-23T05:57:15.0352363Z Reading package lists...
2026-12-23T05:57:15.1938813Z Building dependency tree...
2026-12-23T05:57:15.1944913Z Reading state information...
2026-12-23T05:57:15.2245158Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T05:57:15.2245574Z libasound2t64 set to manually installed.
2026-12-23T05:57:15.2245951Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:57:15.2246344Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T05:57:15.2246939Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:57:15.2247265Z libatk1.0-0t64 set to manually installed.
2026-12-23T05:57:15.2247604Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:57:15.2248458Z libatspi2.0-0t64 set to manually installed.
2026-12-23T05:57:15.2248786Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T05:57:15.2249069Z libcairo2 set to manually installed.
2026-12-23T05:57:15.2249401Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T05:57:15.2249728Z libcups2t64 set to manually installed.
2026-12-23T05:57:15.2250050Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T05:57:15.2250351Z libdbus-1-3 set to manually installed.
2026-12-23T05:57:15.2250674Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T05:57:15.2250993Z libdrm2 set to manually installed.
2026-12-23T05:57:15.2251303Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T05:57:15.2251603Z libgbm1 set to manually installed.
2026-12-23T05:57:15.2251912Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T05:57:15.2252227Z libglib2.0-0t64 set to manually installed.
2026-12-23T05:57:15.2252567Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T05:57:15.2252878Z libnspr4 set to manually installed.
2026-12-23T05:57:15.2253179Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T05:57:15.2253467Z libnss3 set to manually installed.
2026-12-23T05:57:15.2253790Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T05:57:15.2254087Z libx11-6 set to manually installed.
2026-12-23T05:57:15.2254381Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T05:57:15.2254669Z libxcb1 set to manually installed.
2026-12-23T05:57:15.2254978Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T05:57:15.2255297Z libxcomposite1 set to manually installed.
2026-12-23T05:57:15.2255600Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T05:57:15.2255882Z libxdamage1 set to manually installed.
2026-12-23T05:57:15.2256786Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T05:57:15.2257341Z libxext6 set to manually installed.
2026-12-23T05:57:15.2257648Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T05:57:15.2257954Z libxfixes3 set to manually installed.
2026-12-23T05:57:15.2258249Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T05:57:15.2258551Z libxkbcommon0 set to manually installed.
2026-12-23T05:57:15.2258867Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T05:57:15.2259156Z libxrandr2 set to manually installed.
2026-12-23T05:57:15.2259453Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T05:57:15.2259831Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T05:57:15.2260230Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T05:57:15.2260544Z libfontconfig1 set to manually installed.
2026-12-23T05:57:15.2260894Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T05:57:15.2261221Z libfreetype6 set to manually installed.
2026-12-23T05:57:15.2261556Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T05:57:15.2261884Z fonts-liberation set to manually installed.
2026-12-23T05:57:15.2774482Z Solving dependencies...
2026-12-23T05:57:15.3542760Z The following additional packages will be installed:
2026-12-23T05:57:15.3547727Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T05:57:15.3552263Z Recommended packages:
2026-12-23T05:57:15.3552897Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T05:57:15.3745973Z The following NEW packages will be installed:
2026-12-23T05:57:15.3746779Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T05:57:15.3751508Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T05:57:15.3752033Z   xfonts-utils
2026-12-23T05:57:15.3755572Z The following packages will be upgraded:
2026-12-23T05:57:15.3759082Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T05:57:15.3930735Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T05:57:15.3931288Z Need to get 22.2 MB of archives.
2026-12-23T05:57:15.3931813Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T05:57:15.3932408Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:57:15.4123907Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T05:57:15.5106012Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T05:57:15.5644725Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T05:57:15.5663732Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T05:57:15.5924401Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T05:57:15.6872413Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T05:57:15.6884554Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T05:57:15.6902092Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T05:57:15.6949270Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T05:57:15.7057839Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T05:57:15.7082291Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T05:57:15.7127648Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T05:57:15.9822086Z Fetched 22.2 MB in 0s (66.3 MB/s)
2026-12-23T05:57:16.0039168Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T05:57:16.0242546Z (Reading database ... 
2026-12-23T05:57:16.0242963Z (Reading database ... 5%
2026-12-23T05:57:16.0243316Z (Reading database ... 10%
2026-12-23T05:57:16.0243584Z (Reading database ... 15%
2026-12-23T05:57:16.0243847Z (Reading database ... 20%
2026-12-23T05:57:16.0244109Z (Reading database ... 25%
2026-12-23T05:57:16.0244394Z (Reading database ... 30%
2026-12-23T05:57:16.0244668Z (Reading database ... 35%
2026-12-23T05:57:16.0244971Z (Reading database ... 40%
2026-12-23T05:57:16.0245283Z (Reading database ... 45%
2026-12-23T05:57:16.0245554Z (Reading database ... 50%
2026-12-23T05:57:16.0770033Z (Reading database ... 55%
2026-12-23T05:57:16.1893648Z (Reading database ... 60%
2026-12-23T05:57:16.2086662Z (Reading database ... 65%
2026-12-23T05:57:16.2257883Z (Reading database ... 70%
2026-12-23T05:57:16.2444669Z (Reading database ... 75%
2026-12-23T05:57:16.3324333Z (Reading database ... 80%
2026-12-23T05:57:16.4875283Z (Reading database ... 85%
2026-12-23T05:57:16.6337408Z (Reading database ... 90%
2026-12-23T05:57:16.7828382Z (Reading database ... 95%
2026-12-23T05:57:16.7828975Z (Reading database ... 100%
2026-12-23T05:57:16.7829348Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T05:57:16.7870872Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T05:57:16.8026024Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:57:16.9291723Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T05:57:16.9414278Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T05:57:16.9422371Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:57:17.0395328Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T05:57:17.0519361Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T05:57:17.0526891Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:57:17.0826411Z Selecting previously unselected package fonts-unifont.
2026-12-23T05:57:17.0947427Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T05:57:17.0954650Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:57:17.3143299Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T05:57:17.3266437Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T05:57:17.3389667Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:57:17.5035460Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:57:17.5066315Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:57:17.5468739Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:57:17.5491041Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:57:17.6214917Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:57:17.6238177Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:57:17.6513758Z Selecting previously unselected package xfonts-encodings.
2026-12-23T05:57:17.6637578Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T05:57:17.6644497Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:57:17.6996372Z Selecting previously unselected package xfonts-utils.
2026-12-23T05:57:17.7115776Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T05:57:17.7123117Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:57:17.7415713Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T05:57:17.7538456Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T05:57:17.7546899Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:57:17.8037203Z Selecting previously unselected package xfonts-scalable.
2026-12-23T05:57:17.8160805Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T05:57:17.8167950Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:57:17.8670480Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:57:17.8750013Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:57:17.8898028Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:57:17.8923522Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:57:17.8967937Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:57:17.8987638Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:57:17.9053985Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T05:57:17.9069651Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:57:17.9087631Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:57:17.9106226Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:57:17.9124200Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:57:17.9194157Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:57:17.9949980Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:57:18.0312711Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:57:18.2994751Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:57:18.3016083Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:57:18.3029720Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:57:18.8883588Z 
2026-12-23T05:57:18.8884497Z Running kernel seems to be up-to-date.
2026-12-23T05:57:18.8884752Z 
2026-12-23T05:57:18.8885247Z Restarting services...
2026-12-23T05:57:18.8965149Z 
2026-12-23T05:57:18.8965714Z Service restarts being deferred:
2026-12-23T05:57:18.8967815Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:57:18.8968112Z 
2026-12-23T05:57:18.8968845Z No containers need to be restarted.
2026-12-23T05:57:18.8969113Z 
2026-12-23T05:57:18.8969384Z No user sessions are running outdated binaries.
2026-12-23T05:57:18.8969667Z 
2026-12-23T05:57:18.8970044Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:57:19.7442180Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T05:57:20.0763992Z |                                                                                |   0% of 207.9 MiB
2026-12-23T05:57:20.2031026Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T05:57:20.2819383Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T05:57:20.3349104Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T05:57:20.3863533Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T05:57:20.4403455Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T05:57:20.4931049Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T05:57:20.5408502Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T05:57:20.5909729Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T05:57:20.6394567Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T05:57:20.6877285Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T05:57:22.7215472Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T05:57:22.7218639Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T05:57:23.0137050Z |                                                                                |   0% of 2.2 MiB
2026-12-23T05:57:23.0254229Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T05:57:23.0300366Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T05:57:23.0324647Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T05:57:23.0353247Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T05:57:23.0372681Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T05:57:23.0386279Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T05:57:23.0409905Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T05:57:23.0418456Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T05:57:23.0426009Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T05:57:23.0438551Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T05:57:23.0935941Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T05:57:23.0939049Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T05:57:23.4059946Z |                                                                                |   0% of 131.6 MiB
2026-12-23T05:57:23.5214365Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T05:57:23.5656286Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T05:57:23.6142076Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T05:57:23.6480914Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T05:57:23.6812608Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T05:57:23.7150218Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T05:57:23.7539513Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T05:57:23.7986380Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T05:57:23.8392493Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T05:57:23.8810096Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T05:57:25.3759540Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T05:57:25.4138173Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T05:57:25.4138518Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T05:57:25.4171477Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:25.4171697Z ##[endgroup]
2026-12-23T05:57:25.4458347Z Reading package lists...
2026-12-23T05:57:25.6146027Z Building dependency tree...
2026-12-23T05:57:25.6152555Z Reading state information...
2026-12-23T05:57:25.7018861Z Solving dependencies...
2026-12-23T05:57:25.7810725Z The following additional packages will be installed:
2026-12-23T05:57:25.7816725Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T05:57:25.7821606Z Suggested packages:
2026-12-23T05:57:25.7822163Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T05:57:25.7822749Z   fonts-arphic-uming fonts-nanum
2026-12-23T05:57:25.8039608Z The following NEW packages will be installed:
2026-12-23T05:57:25.8043839Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T05:57:25.8221813Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T05:57:25.8222189Z Need to get 3607 kB of archives.
2026-12-23T05:57:25.8222548Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T05:57:25.8222956Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:57:25.8503851Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T05:57:25.8626238Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T05:57:25.8642016Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T05:57:25.8725886Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T05:57:26.0956364Z Fetched 3607 kB in 0s (57.6 MB/s)
2026-12-23T05:57:26.1173232Z Selecting previously unselected package poppler-data.
2026-12-23T05:57:26.1224059Z (Reading database ... 
2026-12-23T05:57:26.1224814Z (Reading database ... 5%
2026-12-23T05:57:26.1225193Z (Reading database ... 10%
2026-12-23T05:57:26.1225527Z (Reading database ... 15%
2026-12-23T05:57:26.1225856Z (Reading database ... 20%
2026-12-23T05:57:26.1226176Z (Reading database ... 25%
2026-12-23T05:57:26.1226613Z (Reading database ... 30%
2026-12-23T05:57:26.1226920Z (Reading database ... 35%
2026-12-23T05:57:26.1227248Z (Reading database ... 40%
2026-12-23T05:57:26.1227562Z (Reading database ... 45%
2026-12-23T05:57:26.1227869Z (Reading database ... 50%
2026-12-23T05:57:26.1245691Z (Reading database ... 55%
2026-12-23T05:57:26.1345426Z (Reading database ... 60%
2026-12-23T05:57:26.1367020Z (Reading database ... 65%
2026-12-23T05:57:26.1384829Z (Reading database ... 70%
2026-12-23T05:57:26.1404449Z (Reading database ... 75%
2026-12-23T05:57:26.1457957Z (Reading database ... 80%
2026-12-23T05:57:26.1590554Z (Reading database ... 85%
2026-12-23T05:57:26.1765544Z (Reading database ... 90%
2026-12-23T05:57:26.1846366Z (Reading database ... 95%
2026-12-23T05:57:26.1846804Z (Reading database ... 100%
2026-12-23T05:57:26.1847335Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T05:57:26.1885900Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T05:57:26.1893884Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T05:57:26.3450866Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T05:57:26.3575879Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T05:57:26.3589602Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:57:26.3818996Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T05:57:26.3939976Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:57:26.3947055Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:57:26.4470936Z Selecting previously unselected package poppler-utils.
2026-12-23T05:57:26.4594314Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:57:26.4601066Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:57:26.5278157Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:57:26.5317627Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T05:57:26.5376945Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:57:26.5393989Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:57:26.5414870Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:57:26.5527551Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:57:26.5542896Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:57:26.5555424Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:57:27.0264950Z 
2026-12-23T05:57:27.0265668Z Running kernel seems to be up-to-date.
2026-12-23T05:57:27.0265992Z 
2026-12-23T05:57:27.0275658Z Restarting services...
2026-12-23T05:57:27.0339398Z 
2026-12-23T05:57:27.0339874Z Service restarts being deferred:
2026-12-23T05:57:27.0340442Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:57:27.0340747Z 
2026-12-23T05:57:27.0341180Z No containers need to be restarted.
2026-12-23T05:57:27.0341403Z 
2026-12-23T05:57:27.0341699Z No user sessions are running outdated binaries.
2026-12-23T05:57:27.0341969Z 
2026-12-23T05:57:27.0342379Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:57:27.8857385Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T05:57:27.8857863Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T05:57:27.8889969Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:27.8890173Z env:
2026-12-23T05:57:27.8890395Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T05:57:27.8890664Z ##[endgroup]
2026-12-23T05:57:27.9262374Z TAP version 13
2026-12-23T05:57:28.5558477Z # Subtest: Chromium renders approved coverage
2026-12-23T05:57:28.5574847Z ok 1 - Chromium renders approved coverage
2026-12-23T05:57:28.5575134Z   ---
2026-12-23T05:57:28.5575315Z   duration_ms: 269.239538
2026-12-23T05:57:28.5575517Z   type: 'test'
2026-12-23T05:57:28.5575683Z   ...
2026-12-23T05:57:28.8208030Z # Subtest: Chromium renders unavailable coverage
2026-12-23T05:57:28.8209125Z ok 2 - Chromium renders unavailable coverage
2026-12-23T05:57:28.8209639Z   ---
2026-12-23T05:57:28.8210136Z   duration_ms: 203.023187
2026-12-23T05:57:28.8210446Z   type: 'test'
2026-12-23T05:57:28.8210703Z   ...
2026-12-23T05:57:28.8215510Z # Subtest: financial report rejects foreign site
2026-12-23T05:57:28.8215862Z ok 3 - financial report rejects foreign site
2026-12-23T05:57:28.8216105Z   ---
2026-12-23T05:57:28.8216276Z   duration_ms: 34.332066
2026-12-23T05:57:28.8217005Z   type: 'test'
2026-12-23T05:57:28.8217179Z   ...
2026-12-23T05:57:30.6141894Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T05:57:30.6142834Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T05:57:30.6143593Z   ---
2026-12-23T05:57:30.6144037Z   duration_ms: 958.52395
2026-12-23T05:57:30.6144475Z   type: 'test'
2026-12-23T05:57:30.6144797Z   ...
2026-12-23T05:57:30.6146286Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:57:30.6147673Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:57:30.6148282Z   ---
2026-12-23T05:57:30.6148538Z   duration_ms: 863.921985
2026-12-23T05:57:30.6148827Z   type: 'test'
2026-12-23T05:57:30.6149265Z   ...
2026-12-23T05:57:32.3543732Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:57:32.3544543Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:57:32.3544979Z   ---
2026-12-23T05:57:32.3545230Z   duration_ms: 1707.024605
2026-12-23T05:57:32.3545533Z   type: 'test'
2026-12-23T05:57:32.3545738Z   ...
2026-12-23T05:57:32.3546184Z # Subtest: evidence report rejects foreign scope
2026-12-23T05:57:32.3547159Z ok 7 - evidence report rejects foreign scope
2026-12-23T05:57:32.3547601Z   ---
2026-12-23T05:57:32.3547888Z   duration_ms: 32.502515
2026-12-23T05:57:32.3548227Z   type: 'test'
2026-12-23T05:57:32.3548525Z   ...
2026-12-23T05:57:34.4978845Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T05:57:34.4979949Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T05:57:34.4980744Z   ---
2026-12-23T05:57:34.4981227Z   duration_ms: 689.656215
2026-12-23T05:57:34.4981680Z   type: 'test'
2026-12-23T05:57:34.4982094Z   ...
2026-12-23T05:57:34.4983387Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T05:57:34.4984470Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T05:57:34.4984946Z   ---
2026-12-23T05:57:34.4996885Z   duration_ms: 774.396598
2026-12-23T05:57:34.4997279Z   type: 'test'
2026-12-23T05:57:34.4997599Z   ...
2026-12-23T05:57:34.4998111Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T05:57:34.4998837Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T05:57:34.4999283Z   ---
2026-12-23T05:57:34.4999519Z   duration_ms: 672.108975
2026-12-23T05:57:34.4999809Z   type: 'test'
2026-12-23T05:57:34.5000045Z   ...
2026-12-23T05:57:36.5224643Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T05:57:36.5229566Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T05:57:36.5230080Z   ---
2026-12-23T05:57:36.5230348Z   duration_ms: 2029.328634
2026-12-23T05:57:36.5230650Z   type: 'test'
2026-12-23T05:57:36.5230910Z   ...
2026-12-23T05:57:38.5349864Z # Subtest: live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:57:38.5350722Z ok 12 - live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:57:38.5351189Z   ---
2026-12-23T05:57:38.5351480Z   duration_ms: 2013.99372
2026-12-23T05:57:38.5351788Z   type: 'test'
2026-12-23T05:57:38.5352047Z   ...
2026-12-23T05:57:43.9565583Z # Subtest: live guarded Chromium performance runner to client PDF
2026-12-23T05:57:43.9566652Z ok 13 - live guarded Chromium performance runner to client PDF
2026-12-23T05:57:43.9567450Z   ---
2026-12-23T05:57:43.9567923Z   duration_ms: 5455.867362
2026-12-23T05:57:43.9568267Z   type: 'test'
2026-12-23T05:57:43.9568592Z   ...
2026-12-23T05:57:43.9759969Z 1..13
2026-12-23T05:57:43.9760177Z # tests 13
2026-12-23T05:57:43.9761038Z # suites 0
2026-12-23T05:57:43.9761269Z # pass 13
2026-12-23T05:57:43.9761541Z # fail 0
2026-12-23T05:57:43.9761786Z # cancelled 0
2026-12-23T05:57:43.9762032Z # skipped 0
2026-12-23T05:57:43.9762255Z # todo 0
2026-12-23T05:57:43.9762519Z # duration_ms 16058.535906
2026-12-23T05:57:43.9885900Z ##[group]Run actions/upload-artifact@v4
2026-12-23T05:57:43.9886280Z with:
2026-12-23T05:57:43.9886766Z   name: synthetic-financial-visual-proof
2026-12-23T05:57:43.9887158Z   path: /tmp/competitive-financial*
2026-12-23T05:57:43.9887501Z   retention-days: 1
2026-12-23T05:57:43.9887779Z   if-no-files-found: error
2026-12-23T05:57:43.9888084Z   compression-level: 6
2026-12-23T05:57:43.9888382Z   overwrite: false
2026-12-23T05:57:43.9888666Z   include-hidden-files: false
2026-12-23T05:57:43.9888968Z ##[endgroup]
2026-12-23T05:57:44.1240984Z (node:4509) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:57:44.1241645Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:57:44.1306072Z With the provided path, there will be 5 files uploaded
2026-12-23T05:57:44.1310539Z Artifact name is valid!
2026-12-23T05:57:44.1311213Z Root directory input is valid!
2026-12-23T05:57:44.3368526Z Beginning upload of artifact content to blob storage
2026-12-23T05:57:44.3677218Z (node:4509) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T05:57:44.4179042Z Uploaded bytes 413061
2026-12-23T05:57:44.4324900Z Finished uploading artifact content to blob storage!
2026-12-23T05:57:44.4325822Z SHA256 digest of uploaded artifact zip is 69d707b8dfaadb21b9fe0c990d7d52edcf049c560b9979d3abf3efd2bd9ec67e
2026-12-23T05:57:44.4327705Z Finalizing artifact upload
2026-12-23T05:57:44.7489857Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17631144271
2026-12-23T05:57:44.7490909Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 413061 bytes. Artifact ID is 17631144271
2026-12-23T05:57:44.7495461Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51260939074/artifacts/17631144271
2026-12-23T05:57:44.7627805Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T05:57:44.7628257Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T05:57:44.7660226Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:44.7660447Z ##[endgroup]
2026-12-23T05:57:44.8028343Z TAP version 13
2026-12-23T05:57:45.1376259Z # (node:4528) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:57:45.1377464Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:57:46.9452045Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:57:46.9456846Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:57:46.9457762Z   ---
2026-12-23T05:57:46.9458196Z   duration_ms: 1805.018738
2026-12-23T05:57:46.9458668Z   type: 'test'
2026-12-23T05:57:46.9459111Z   ...
2026-12-23T05:57:48.7894714Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T05:57:48.7895525Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T05:57:48.7896700Z   ---
2026-12-23T05:57:48.7896900Z   duration_ms: 1842.32479
2026-12-23T05:57:48.7897174Z   type: 'test'
2026-12-23T05:57:48.7897358Z   ...
2026-12-23T05:57:48.9204345Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T05:57:48.9205467Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T05:57:48.9226661Z   ---
2026-12-23T05:57:48.9227230Z   duration_ms: 136.785596
2026-12-23T05:57:48.9227527Z   type: 'test'
2026-12-23T05:57:48.9227738Z   ...
2026-12-23T05:57:49.0401521Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T05:57:49.0402455Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T05:57:49.0403166Z   ---
2026-12-23T05:57:49.0403703Z   duration_ms: 119.841489
2026-12-23T05:57:49.0404090Z   type: 'test'
2026-12-23T05:57:49.0404376Z   ...
2026-12-23T05:57:49.1533420Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T05:57:49.1534353Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T05:57:49.1534751Z   ---
2026-12-23T05:57:49.1535017Z   duration_ms: 113.132935
2026-12-23T05:57:49.1535331Z   type: 'test'
2026-12-23T05:57:49.1535589Z   ...
2026-12-23T05:57:49.2659006Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T05:57:49.2659947Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T05:57:49.2660524Z   ---
2026-12-23T05:57:49.2661065Z   duration_ms: 112.316898
2026-12-23T05:57:49.2661553Z   type: 'test'
2026-12-23T05:57:49.2661962Z   ...
2026-12-23T05:57:49.3788522Z # Subtest: Chromium adapter generic unknown
2026-12-23T05:57:49.3789492Z ok 7 - Chromium adapter generic unknown
2026-12-23T05:57:49.3789976Z   ---
2026-12-23T05:57:49.3790758Z   duration_ms: 112.340142
2026-12-23T05:57:49.3791207Z   type: 'test'
2026-12-23T05:57:49.3791569Z   ...
2026-12-23T05:57:49.4926797Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T05:57:49.4927640Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T05:57:49.4928046Z   ---
2026-12-23T05:57:49.4928330Z   duration_ms: 113.725442
2026-12-23T05:57:49.4928650Z   type: 'test'
2026-12-23T05:57:49.4928920Z   ...
2026-12-23T05:57:49.6365606Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T05:57:49.6366339Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T05:57:49.6367225Z   ---
2026-12-23T05:57:49.6367489Z   duration_ms: 144.169589
2026-12-23T05:57:49.6367785Z   type: 'test'
2026-12-23T05:57:49.6368031Z   ...
2026-12-23T05:57:49.7779920Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T05:57:49.7780736Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T05:57:49.7781223Z   ---
2026-12-23T05:57:49.7781413Z   duration_ms: 141.480302
2026-12-23T05:57:49.7781620Z   type: 'test'
2026-12-23T05:57:49.7781789Z   ...
2026-12-23T05:57:49.9166891Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T05:57:49.9167730Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T05:57:49.9168203Z   ---
2026-12-23T05:57:49.9168523Z   duration_ms: 138.56597
2026-12-23T05:57:49.9168872Z   type: 'test'
2026-12-23T05:57:49.9169163Z   ...
2026-12-23T05:57:50.0682244Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T05:57:50.0683056Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T05:57:50.0683485Z   ---
2026-12-23T05:57:50.0683842Z   duration_ms: 151.557809
2026-12-23T05:57:50.0684249Z   type: 'test'
2026-12-23T05:57:50.0684919Z   ...
2026-12-23T05:57:50.2301689Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T05:57:50.2317524Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T05:57:50.2318184Z   ---
2026-12-23T05:57:50.2318466Z   duration_ms: 156.733216
2026-12-23T05:57:50.2318883Z   type: 'test'
2026-12-23T05:57:50.2319151Z   ...
2026-12-23T05:57:50.2319697Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T05:57:50.2320506Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T05:57:50.2320993Z   ---
2026-12-23T05:57:50.2321232Z   duration_ms: 0.571145
2026-12-23T05:57:50.2321506Z   type: 'test'
2026-12-23T05:57:50.2321752Z   ...
2026-12-23T05:57:50.2322201Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T05:57:50.2322812Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T05:57:50.2323222Z   ---
2026-12-23T05:57:50.2323466Z   duration_ms: 0.142871
2026-12-23T05:57:50.2323746Z   type: 'test'
2026-12-23T05:57:50.2324001Z   ...
2026-12-23T05:57:50.2324424Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T05:57:50.2325006Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T05:57:50.2325409Z   ---
2026-12-23T05:57:50.2325668Z   duration_ms: 0.143312
2026-12-23T05:57:50.2325946Z   type: 'test'
2026-12-23T05:57:50.2326209Z   ...
2026-12-23T05:57:50.2326864Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T05:57:50.2327594Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T05:57:50.2328043Z   ---
2026-12-23T05:57:50.2328290Z   duration_ms: 0.408695
2026-12-23T05:57:50.2328557Z   type: 'test'
2026-12-23T05:57:50.2328793Z   ...
2026-12-23T05:57:50.2329281Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T05:57:50.2329999Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T05:57:50.2330434Z   ---
2026-12-23T05:57:50.2330676Z   duration_ms: 0.099377
2026-12-23T05:57:50.2330948Z   type: 'test'
2026-12-23T05:57:50.2331560Z   ...
2026-12-23T05:57:50.2331985Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T05:57:50.2332579Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T05:57:50.2332969Z   ---
2026-12-23T05:57:50.2333212Z   duration_ms: 0.14885
2026-12-23T05:57:50.2333491Z   type: 'test'
2026-12-23T05:57:50.2333724Z   ...
2026-12-23T05:57:52.7098111Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:57:52.7099103Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:57:52.7099668Z   ---
2026-12-23T05:57:52.7099951Z   duration_ms: 2479.99627
2026-12-23T05:57:52.7100237Z   type: 'test'
2026-12-23T05:57:52.7100411Z   ...
2026-12-23T05:57:55.0950623Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:57:55.0951926Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:57:55.0952873Z   ---
2026-12-23T05:57:55.0953071Z   duration_ms: 2384.472136
2026-12-23T05:57:55.0953334Z   type: 'test'
2026-12-23T05:57:55.0953587Z   ...
2026-12-23T05:57:55.0954164Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T05:57:55.0955126Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T05:57:55.0955532Z   ---
2026-12-23T05:57:55.0955804Z   duration_ms: 0.448551
2026-12-23T05:57:55.0956140Z   type: 'test'
2026-12-23T05:57:55.0956390Z   ...
2026-12-23T05:57:57.4300549Z # Subtest: functional guarded platform fixture generic
2026-12-23T05:57:57.4301254Z ok 23 - functional guarded platform fixture generic
2026-12-23T05:57:57.4301751Z   ---
2026-12-23T05:57:57.4302025Z   duration_ms: 2335.44691
2026-12-23T05:57:57.4302336Z   type: 'test'
2026-12-23T05:57:57.4302617Z   ...
2026-12-23T05:57:59.7670900Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T05:57:59.7672014Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T05:57:59.7672722Z   ---
2026-12-23T05:57:59.7673036Z   duration_ms: 2336.302763
2026-12-23T05:57:59.7673368Z   type: 'test'
2026-12-23T05:57:59.7673580Z   ...
2026-12-23T05:58:02.1024989Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T05:58:02.1025706Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T05:58:02.1026097Z   ---
2026-12-23T05:58:02.1026354Z   duration_ms: 2334.610135
2026-12-23T05:58:02.1026814Z   type: 'test'
2026-12-23T05:58:02.1027061Z   ...
2026-12-23T05:58:05.8276919Z # Subtest: functional guarded platform fixture Magento
2026-12-23T05:58:05.8277721Z ok 26 - functional guarded platform fixture Magento
2026-12-23T05:58:05.8300400Z   ---
2026-12-23T05:58:05.8300690Z   duration_ms: 3726.195227
2026-12-23T05:58:05.8300998Z   type: 'test'
2026-12-23T05:58:05.8301240Z   ...
2026-12-23T05:58:09.1181664Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T05:58:09.1182735Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T05:58:09.1183221Z   ---
2026-12-23T05:58:09.1183457Z   duration_ms: 3286.46051
2026-12-23T05:58:09.1183772Z   type: 'test'
2026-12-23T05:58:09.1184078Z   ...
2026-12-23T05:58:09.1184686Z # Subtest: financial threshold boundaries after discount
2026-12-23T05:58:09.1187268Z ok 28 - financial threshold boundaries after discount
2026-12-23T05:58:09.1187630Z   ---
2026-12-23T05:58:09.1187929Z   duration_ms: 0.482853
2026-12-23T05:58:09.1188281Z   type: 'test'
2026-12-23T05:58:09.1188579Z   ...
2026-12-23T05:58:09.1188985Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:58:09.1189895Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:58:09.1197182Z   ---
2026-12-23T05:58:09.1197442Z   duration_ms: 0.254276
2026-12-23T05:58:09.1197721Z   type: 'test'
2026-12-23T05:58:09.1197970Z   ...
2026-12-23T05:58:09.1198317Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T05:58:09.1198735Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T05:58:09.1199263Z   ---
2026-12-23T05:58:09.1199425Z   duration_ms: 0.205514
2026-12-23T05:58:09.1199609Z   type: 'test'
2026-12-23T05:58:09.1199766Z   ...
2026-12-23T05:58:09.1200049Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T05:58:09.1200433Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T05:58:09.1200696Z   ---
2026-12-23T05:58:09.1200870Z   duration_ms: 0.116341
2026-12-23T05:58:09.1201062Z   type: 'test'
2026-12-23T05:58:09.1201229Z   ...
2026-12-23T05:58:09.3042932Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:58:09.3044091Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:58:09.3044507Z   ---
2026-12-23T05:58:09.3044705Z   duration_ms: 188.75586
2026-12-23T05:58:09.3044955Z   type: 'test'
2026-12-23T05:58:09.3045139Z   ...
2026-12-23T05:58:10.4781264Z # Subtest: guarded selector recovery approved
2026-12-23T05:58:10.4783152Z ok 33 - guarded selector recovery approved
2026-12-23T05:58:10.4784120Z   ---
2026-12-23T05:58:10.4784388Z   duration_ms: 1173.735361
2026-12-23T05:58:10.4784688Z   type: 'test'
2026-12-23T05:58:10.4784929Z   ...
2026-12-23T05:58:11.6276841Z # Subtest: guarded selector recovery missing
2026-12-23T05:58:11.6277823Z ok 34 - guarded selector recovery missing
2026-12-23T05:58:11.6278428Z   ---
2026-12-23T05:58:11.6278729Z   duration_ms: 1149.557958
2026-12-23T05:58:11.6279061Z   type: 'test'
2026-12-23T05:58:11.6279316Z   ...
2026-12-23T05:58:12.8019681Z # Subtest: guarded selector recovery wrong-path
2026-12-23T05:58:12.8020522Z ok 35 - guarded selector recovery wrong-path
2026-12-23T05:58:12.8021118Z   ---
2026-12-23T05:58:12.8021419Z   duration_ms: 1173.526087
2026-12-23T05:58:12.8021749Z   type: 'test'
2026-12-23T05:58:12.8022023Z   ...
2026-12-23T05:58:13.9549717Z # Subtest: guarded selector recovery ambiguous
2026-12-23T05:58:13.9550500Z ok 36 - guarded selector recovery ambiguous
2026-12-23T05:58:13.9551014Z   ---
2026-12-23T05:58:13.9551494Z   duration_ms: 1153.594593
2026-12-23T05:58:13.9551836Z   type: 'test'
2026-12-23T05:58:13.9552112Z   ...
2026-12-23T05:58:15.1077956Z # Subtest: guarded selector recovery wrong-target
2026-12-23T05:58:15.1078665Z ok 37 - guarded selector recovery wrong-target
2026-12-23T05:58:15.1080394Z   ---
2026-12-23T05:58:15.1080690Z   duration_ms: 1152.842162
2026-12-23T05:58:15.1081009Z   type: 'test'
2026-12-23T05:58:15.1081262Z   ...
2026-12-23T05:58:16.6216084Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T05:58:16.6217128Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T05:58:16.6217733Z   ---
2026-12-23T05:58:16.6218016Z   duration_ms: 1426.041785
2026-12-23T05:58:16.6218341Z   type: 'test'
2026-12-23T05:58:16.6218601Z   ...
2026-12-23T05:58:17.0528660Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:58:17.0529949Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:58:17.0530754Z   ---
2026-12-23T05:58:17.0531048Z   duration_ms: 522.304339
2026-12-23T05:58:17.0531368Z   type: 'test'
2026-12-23T05:58:17.0531634Z   ...
2026-12-23T05:58:17.0715858Z 1..39
2026-12-23T05:58:17.0716190Z # tests 39
2026-12-23T05:58:17.0716444Z # suites 0
2026-12-23T05:58:17.0716951Z # pass 39
2026-12-23T05:58:17.0718437Z # fail 0
2026-12-23T05:58:17.0719110Z # cancelled 0
2026-12-23T05:58:17.0719405Z # skipped 0
2026-12-23T05:58:17.0719657Z # todo 0
2026-12-23T05:58:17.0719951Z # duration_ms 32277.615501
2026-12-23T05:58:17.0796356Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T05:58:17.0796973Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T05:58:17.0829622Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:17.0829844Z ##[endgroup]
2026-12-23T05:58:17.1213389Z TAP version 13
2026-12-23T05:58:17.5009802Z # (node:7218) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:58:17.5011923Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:58:17.5123598Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T05:58:17.5129417Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T05:58:17.5130030Z   ---
2026-12-23T05:58:17.5130407Z   duration_ms: 10.366859
2026-12-23T05:58:17.5130700Z   type: 'test'
2026-12-23T05:58:17.5130949Z   ...
2026-12-23T05:58:17.5133857Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:58:17.5135111Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:58:17.5136680Z   ---
2026-12-23T05:58:17.5136933Z   duration_ms: 0.959708
2026-12-23T05:58:17.5137224Z   type: 'test'
2026-12-23T05:58:17.5137466Z   ...
2026-12-23T05:58:17.5139432Z # Subtest: timeout before commit permits safe retry
2026-12-23T05:58:17.5147162Z ok 3 - timeout before commit permits safe retry
2026-12-23T05:58:17.5160120Z   ---
2026-12-23T05:58:17.5160391Z   duration_ms: 0.179906
2026-12-23T05:58:17.5160699Z   type: 'test'
2026-12-23T05:58:17.5160944Z   ...
2026-12-23T05:58:17.5161394Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T05:58:17.5162016Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T05:58:17.5162446Z   ---
2026-12-23T05:58:17.5162699Z   duration_ms: 0.141278
2026-12-23T05:58:17.5162964Z   type: 'test'
2026-12-23T05:58:17.5163232Z   ...
2026-12-23T05:58:17.5163596Z # Subtest: decline and cancellation never create orders
2026-12-23T05:58:17.5164106Z ok 5 - decline and cancellation never create orders
2026-12-23T05:58:17.5164454Z   ---
2026-12-23T05:58:17.5164664Z   duration_ms: 0.191994
2026-12-23T05:58:17.5164914Z   type: 'test'
2026-12-23T05:58:17.5165144Z   ...
2026-12-23T05:58:17.5165600Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:58:17.5166296Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:58:17.5166880Z   ---
2026-12-23T05:58:17.5167118Z   duration_ms: 7.767859
2026-12-23T05:58:17.5167371Z   type: 'test'
2026-12-23T05:58:17.5167606Z   ...
2026-12-23T05:58:18.0288408Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:58:18.0289313Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:58:18.0289802Z   ---
2026-12-23T05:58:18.0290067Z   duration_ms: 854.901882
2026-12-23T05:58:18.0290383Z   type: 'test'
2026-12-23T05:58:18.0290645Z   ...
2026-12-23T05:58:18.0470973Z 1..7
2026-12-23T05:58:18.0471255Z # tests 7
2026-12-23T05:58:18.0471470Z # suites 0
2026-12-23T05:58:18.0471676Z # pass 7
2026-12-23T05:58:18.0471921Z # fail 0
2026-12-23T05:58:18.0472377Z # cancelled 0
2026-12-23T05:58:18.0472695Z # skipped 0
2026-12-23T05:58:18.0472994Z # todo 0
2026-12-23T05:58:18.0473303Z # duration_ms 934.570577
2026-12-23T05:58:18.0545318Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T05:58:18.0545616Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T05:58:18.0578592Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:18.0578812Z ##[endgroup]
2026-12-23T05:58:18.1097832Z (node:7297) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:58:18.1098430Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:58:18.7532107Z 
2026-12-23T05:58:18.7532460Z Running 16 tests using 2 workers
2026-12-23T05:58:18.7534251Z 
2026-12-23T05:58:19.1789653Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (45ms)
2026-12-23T05:58:19.1790686Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (35ms)
2026-12-23T05:58:19.2098444Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (24ms)
2026-12-23T05:58:19.2147899Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (23ms)
2026-12-23T05:58:19.2358995Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (11ms)
2026-12-23T05:58:19.2367233Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (17ms)
2026-12-23T05:58:19.2534239Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (14ms)
2026-12-23T05:58:19.2562350Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (14ms)
2026-12-23T05:58:19.2716654Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (14ms)
2026-12-23T05:58:19.7078371Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (365ms)
2026-12-23T05:58:19.7614775Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (406ms)
2026-12-23T05:58:20.0212295Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (312ms)
2026-12-23T05:58:20.1858649Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (417ms)
2026-12-23T05:58:20.3841356Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (358ms)
2026-12-23T05:58:20.6241883Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (435ms)
2026-12-23T05:58:20.6601561Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (270ms)
2026-12-23T05:58:20.7071944Z 
2026-12-23T05:58:20.7075532Z   16 passed (2.1s)
2026-12-23T05:58:21.1636042Z 
2026-12-23T05:58:21.1637042Z Running 16 tests using 2 workers
2026-12-23T05:58:21.1637542Z 
2026-12-23T05:58:21.5998301Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (41ms)
2026-12-23T05:58:21.6180261Z   ✘   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (57ms)
2026-12-23T05:58:21.6298303Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (22ms)
2026-12-23T05:58:21.6945753Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (36ms)
2026-12-23T05:58:22.1148204Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (55ms)
2026-12-23T05:58:22.1554976Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (52ms)
2026-12-23T05:58:22.5402760Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (40ms)
2026-12-23T05:58:22.6028646Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (36ms)
2026-12-23T05:58:22.6437875Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (54ms)
2026-12-23T05:58:23.4924811Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (436ms)
2026-12-23T05:58:23.5474208Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (435ms)
2026-12-23T05:58:23.8184978Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (320ms)
2026-12-23T05:58:24.0740442Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (480ms)
2026-12-23T05:58:24.1699440Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (344ms)
2026-12-23T05:58:24.5228611Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (290ms)
2026-12-23T05:58:24.9201487Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (346ms)
2026-12-23T05:58:24.9748802Z 
2026-12-23T05:58:24.9752825Z 
2026-12-23T05:58:24.9759891Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T05:58:24.9760659Z 
2026-12-23T05:58:24.9760838Z     Error: API-TYPE price
2026-12-23T05:58:24.9761055Z 
2026-12-23T05:58:24.9761360Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:58:24.9761685Z 
2026-12-23T05:58:24.9761808Z     Expected: "number"
2026-12-23T05:58:24.9762438Z     Received: "string"
2026-12-23T05:58:24.9762621Z 
2026-12-23T05:58:24.9762839Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:58:24.9763334Z       38 |             const value=field(body,check.path);
2026-12-23T05:58:24.9764327Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:58:24.9765393Z          |                                                                                                                                            ^
2026-12-23T05:58:24.9766316Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:58:24.9767162Z       41 |           }
2026-12-23T05:58:24.9767446Z       42 |         }
2026-12-23T05:58:24.9768092Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-VZeUa7/tests/api.spec.ts:39:140
2026-12-23T05:58:24.9768622Z 
2026-12-23T05:58:24.9768766Z     Error: API-VALUE price
2026-12-23T05:58:24.9768973Z 
2026-12-23T05:58:24.9769201Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:58:24.9769501Z 
2026-12-23T05:58:24.9769632Z     Expected: 1200
2026-12-23T05:58:24.9769936Z     Received: "1200"
2026-12-23T05:58:24.9770109Z 
2026-12-23T05:58:24.9770315Z       38 |             const value=field(body,check.path);
2026-12-23T05:58:24.9770921Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:58:24.9771598Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:58:24.9772092Z          |                                                                                             ^
2026-12-23T05:58:24.9772372Z       41 |           }
2026-12-23T05:58:24.9772546Z       42 |         }
2026-12-23T05:58:24.9773181Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:58:24.9773973Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-VZeUa7/tests/api.spec.ts:40:93
2026-12-23T05:58:24.9774270Z 
2026-12-23T05:58:24.9775014Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T05:58:24.9775491Z 
2026-12-23T05:58:24.9776049Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:24.9777132Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:58:24.9777644Z     Usage:
2026-12-23T05:58:24.9777793Z 
2026-12-23T05:58:24.9778730Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:58:24.9779302Z 
2026-12-23T05:58:24.9779954Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:24.9780345Z 
2026-12-23T05:58:24.9780884Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:58:24.9781313Z 
2026-12-23T05:58:24.9781445Z     Error: API-CONTENT-TYPE
2026-12-23T05:58:24.9781690Z 
2026-12-23T05:58:24.9781851Z     expect(received).toMatch(expected)
2026-12-23T05:58:24.9782056Z 
2026-12-23T05:58:24.9782287Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T05:58:24.9782760Z     Received string:  "application/json-seq"
2026-12-23T05:58:24.9782996Z 
2026-12-23T05:58:24.9783177Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:58:24.9783605Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:58:24.9784213Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:58:24.9784661Z          |                                                 ^
2026-12-23T05:58:24.9785047Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:58:24.9785524Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:58:24.9785913Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:58:24.9786353Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-VZeUa7/tests/api.spec.ts:34:49
2026-12-23T05:58:24.9786846Z 
2026-12-23T05:58:24.9787237Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:58:24.9787560Z 
2026-12-23T05:58:24.9787879Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:24.9788400Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:58:24.9788749Z     Usage:
2026-12-23T05:58:24.9788840Z 
2026-12-23T05:58:24.9789196Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:58:24.9789511Z 
2026-12-23T05:58:24.9789782Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:24.9789998Z 
2026-12-23T05:58:24.9790338Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T05:58:24.9790602Z 
2026-12-23T05:58:24.9790714Z     Error: API-HEADER X-Stock-Version
2026-12-23T05:58:24.9790862Z 
2026-12-23T05:58:24.9790993Z     expect(received).toContain(expected) // indexOf
2026-12-23T05:58:24.9791175Z 
2026-12-23T05:58:24.9791265Z     Expected substring: "v2"
2026-12-23T05:58:24.9791480Z     Received string:    "v1"
2026-12-23T05:58:24.9791605Z 
2026-12-23T05:58:24.9791893Z       27 |         const headers = r.headers();
2026-12-23T05:58:24.9792220Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:58:24.9792665Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T05:58:24.9793137Z          |                                                                    ^
2026-12-23T05:58:24.9793393Z       30 |         }
2026-12-23T05:58:24.9793734Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T05:58:24.9794118Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:58:24.9794559Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-VZeUa7/tests/api.spec.ts:29:68
2026-12-23T05:58:24.9794850Z 
2026-12-23T05:58:24.9795185Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T05:58:24.9795604Z 
2026-12-23T05:58:24.9795929Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:24.9796775Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:58:24.9797090Z     Usage:
2026-12-23T05:58:24.9797187Z 
2026-12-23T05:58:24.9797520Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:58:24.9797819Z 
2026-12-23T05:58:24.9798083Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:24.9798304Z 
2026-12-23T05:58:24.9798620Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T05:58:24.9798887Z 
2026-12-23T05:58:24.9798976Z     Error: API-STATUS
2026-12-23T05:58:24.9799092Z 
2026-12-23T05:58:24.9799264Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:58:24.9799452Z 
2026-12-23T05:58:24.9799528Z     Expected: 204
2026-12-23T05:58:24.9799716Z     Received: 200
2026-12-23T05:58:24.9799817Z 
2026-12-23T05:58:24.9799985Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:58:24.9800229Z       24 |         }
2026-12-23T05:58:24.9800492Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:58:24.9800807Z          |                                          ^
2026-12-23T05:58:24.9801264Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:58:24.9801654Z       27 |         const headers = r.headers();
2026-12-23T05:58:24.9801962Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:58:24.9802423Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-VZeUa7/tests/api.spec.ts:25:42
2026-12-23T05:58:24.9802783Z 
2026-12-23T05:58:24.9812533Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T05:58:24.9812912Z 
2026-12-23T05:58:24.9813303Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:24.9813848Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:58:24.9814178Z     Usage:
2026-12-23T05:58:24.9814275Z 
2026-12-23T05:58:24.9814613Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:58:24.9814922Z 
2026-12-23T05:58:24.9815193Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:24.9815414Z 
2026-12-23T05:58:24.9815723Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T05:58:24.9815983Z 
2026-12-23T05:58:24.9816077Z     Error: API-JSON-PARSE
2026-12-23T05:58:24.9816205Z 
2026-12-23T05:58:24.9816414Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:58:24.9817271Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:58:24.9817880Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:58:24.9818271Z          |                                                           ^
2026-12-23T05:58:24.9818680Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:58:24.9819068Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:58:24.9819380Z       38 |             const value=field(body,check.path);
2026-12-23T05:58:24.9819822Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-VZeUa7/tests/api.spec.ts:35:59
2026-12-23T05:58:24.9820373Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-VZeUa7/tests/api.spec.ts:35:24
2026-12-23T05:58:24.9820654Z 
2026-12-23T05:58:24.9821009Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T05:58:24.9821306Z 
2026-12-23T05:58:24.9821612Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:24.9822136Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:58:24.9822452Z     Usage:
2026-12-23T05:58:24.9822550Z 
2026-12-23T05:58:24.9822881Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:58:24.9823190Z 
2026-12-23T05:58:24.9823461Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:24.9823676Z 
2026-12-23T05:58:24.9823972Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T05:58:24.9824237Z 
2026-12-23T05:58:24.9824327Z     Error: API-STATUS
2026-12-23T05:58:24.9824437Z 
2026-12-23T05:58:24.9824587Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:58:24.9824789Z 
2026-12-23T05:58:24.9824865Z     Expected: 404
2026-12-23T05:58:24.9825045Z     Received: 403
2026-12-23T05:58:24.9825151Z 
2026-12-23T05:58:24.9825318Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:58:24.9825576Z       24 |         }
2026-12-23T05:58:24.9825861Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:58:24.9826172Z          |                                          ^
2026-12-23T05:58:24.9826856Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:58:24.9827255Z       27 |         const headers = r.headers();
2026-12-23T05:58:24.9827564Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:58:24.9828032Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-VZeUa7/tests/api.spec.ts:25:42
2026-12-23T05:58:24.9828321Z 
2026-12-23T05:58:24.9828808Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T05:58:24.9829124Z 
2026-12-23T05:58:24.9829443Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:24.9829964Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:58:24.9830282Z     Usage:
2026-12-23T05:58:24.9830377Z 
2026-12-23T05:58:24.9830722Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:58:24.9831040Z 
2026-12-23T05:58:24.9831310Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:24.9831534Z 
2026-12-23T05:58:24.9831834Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T05:58:24.9832107Z 
2026-12-23T05:58:24.9832216Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T05:58:24.9832346Z 
2026-12-23T05:58:24.9832478Z     expect(received).toHaveLength(expected)
2026-12-23T05:58:24.9832640Z 
2026-12-23T05:58:24.9832718Z     Expected length: 1
2026-12-23T05:58:24.9833030Z     Received length: 2
2026-12-23T05:58:24.9833359Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T05:58:24.9833608Z 
2026-12-23T05:58:24.9833715Z       40 |         const body=await r.json();
2026-12-23T05:58:24.9834039Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T05:58:24.9834436Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T05:58:24.9834789Z          |                                                   ^
2026-12-23T05:58:24.9835320Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T05:58:24.9835758Z       44 |       });
2026-12-23T05:58:24.9835941Z       45 |     }
2026-12-23T05:58:24.9836330Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-VZeUa7/tests/sandbox.spec.ts:42:51
2026-12-23T05:58:24.9836944Z 
2026-12-23T05:58:24.9837259Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:58:24.9837838Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T05:58:24.9838394Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:24.9838614Z 
2026-12-23T05:58:24.9838898Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:58:24.9839421Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T05:58:24.9839942Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:24.9840157Z 
2026-12-23T05:58:24.9840639Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T05:58:24.9840967Z 
2026-12-23T05:58:24.9841272Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:24.9841817Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:58:24.9842156Z     Usage:
2026-12-23T05:58:24.9842243Z 
2026-12-23T05:58:24.9842629Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:58:24.9842968Z 
2026-12-23T05:58:24.9843232Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:24.9843441Z 
2026-12-23T05:58:24.9843743Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T05:58:24.9844009Z 
2026-12-23T05:58:24.9844110Z     Error: CRM-RECEIPT-MISSING
2026-12-23T05:58:24.9844248Z 
2026-12-23T05:58:24.9844409Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:58:24.9844590Z 
2026-12-23T05:58:24.9844668Z     - Expected  - 6
2026-12-23T05:58:24.9844965Z     + Received  + 1
2026-12-23T05:58:24.9845073Z 
2026-12-23T05:58:24.9845150Z     - Array [
2026-12-23T05:58:24.9845323Z     -   Object {
2026-12-23T05:58:24.9845530Z     -     "email": "qa@example.invalid",
2026-12-23T05:58:24.9845805Z     -     "message": "Synthetic QA fixture message",
2026-12-23T05:58:24.9846038Z     -   },
2026-12-23T05:58:24.9846195Z     - ]
2026-12-23T05:58:24.9846358Z     + Array []
2026-12-23T05:58:24.9846449Z 
2026-12-23T05:58:24.9846841Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T05:58:24.9847139Z       72 |       const body=await r.json();
2026-12-23T05:58:24.9847653Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T05:58:24.9848134Z          |                                                   ^
2026-12-23T05:58:24.9848376Z       74 |     });
2026-12-23T05:58:24.9848551Z       75 |   });
2026-12-23T05:58:24.9848719Z       76 | }
2026-12-23T05:58:24.9849100Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-VZeUa7/tests/sandbox.spec.ts:73:51
2026-12-23T05:58:24.9849406Z 
2026-12-23T05:58:24.9849727Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:58:24.9850272Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T05:58:24.9850801Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:24.9851018Z 
2026-12-23T05:58:24.9851308Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:58:24.9851800Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T05:58:24.9852324Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:24.9852530Z 
2026-12-23T05:58:24.9852858Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T05:58:24.9853172Z 
2026-12-23T05:58:24.9853475Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:24.9853984Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:58:24.9854298Z     Usage:
2026-12-23T05:58:24.9854400Z 
2026-12-23T05:58:24.9854747Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:58:24.9855055Z 
2026-12-23T05:58:24.9855322Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:24.9855539Z 
2026-12-23T05:58:24.9855608Z   8 failed
2026-12-23T05:58:24.9856002Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T05:58:24.9856848Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:58:24.9857613Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T05:58:24.9858153Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T05:58:24.9858680Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T05:58:24.9859215Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T05:58:24.9859757Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T05:58:24.9860298Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T05:58:24.9860635Z   8 passed (3.8s)
2026-12-23T05:58:25.4403558Z 
2026-12-23T05:58:25.4404375Z Running 16 tests using 2 workers
2026-12-23T05:58:25.4404875Z 
2026-12-23T05:58:25.8574010Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (36ms)
2026-12-23T05:58:25.8575576Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (43ms)
2026-12-23T05:58:25.8868546Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (19ms)
2026-12-23T05:58:25.9037453Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (13ms)
2026-12-23T05:58:25.9187768Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (12ms)
2026-12-23T05:58:25.9313237Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (44ms)
2026-12-23T05:58:25.9356070Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (13ms)
2026-12-23T05:58:25.9482780Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (10ms)
2026-12-23T05:58:26.3647294Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (339ms)
2026-12-23T05:58:26.5159555Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (52ms)
2026-12-23T05:58:26.7498630Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (367ms)
2026-12-23T05:58:26.9582697Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (368ms)
2026-12-23T05:58:27.1845994Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (429ms)
2026-12-23T05:58:27.3062417Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (342ms)
2026-12-23T05:58:27.5297352Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (337ms)
2026-12-23T05:58:27.5696767Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (259ms)
2026-12-23T05:58:27.6224720Z 
2026-12-23T05:58:27.6228708Z 
2026-12-23T05:58:27.6235100Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:58:27.6235978Z 
2026-12-23T05:58:27.6236137Z     Error: API-VALUE items
2026-12-23T05:58:27.6236342Z 
2026-12-23T05:58:27.6236751Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:58:27.6237061Z 
2026-12-23T05:58:27.6237187Z     - Expected  - 1
2026-12-23T05:58:27.6237433Z     + Received  + 1
2026-12-23T05:58:27.6237531Z 
2026-12-23T05:58:27.6237617Z       Array [
2026-12-23T05:58:27.6237795Z         Object {
2026-12-23T05:58:27.6237985Z           "page": 2,
2026-12-23T05:58:27.6238176Z     -     "sku": "T44",
2026-12-23T05:58:27.6238364Z     +     "sku": "T43",
2026-12-23T05:58:27.6238555Z         },
2026-12-23T05:58:27.6238712Z       ]
2026-12-23T05:58:27.6238802Z 
2026-12-23T05:58:27.6238942Z       38 |             const value=field(body,check.path);
2026-12-23T05:58:27.6239549Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:58:27.6240271Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:58:27.6240764Z          |                                                                                             ^
2026-12-23T05:58:27.6241039Z       41 |           }
2026-12-23T05:58:27.6241224Z       42 |         }
2026-12-23T05:58:27.6241853Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:58:27.6242627Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-VZeUa7/tests/api.spec.ts:40:93
2026-12-23T05:58:27.6242927Z 
2026-12-23T05:58:27.6243380Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:58:27.6243838Z 
2026-12-23T05:58:27.6244157Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:27.6244708Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:58:27.6245031Z     Usage:
2026-12-23T05:58:27.6245126Z 
2026-12-23T05:58:27.6245487Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:58:27.6245800Z 
2026-12-23T05:58:27.6246080Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:27.6246304Z 
2026-12-23T05:58:27.6246377Z   1 failed
2026-12-23T05:58:27.6246992Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:58:27.6247338Z   15 passed (2.2s)
2026-12-23T05:58:27.6364907Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T05:58:27.6605041Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T05:58:27.6605474Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T05:58:27.6638348Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:27.6638565Z ##[endgroup]
2026-12-23T05:58:27.7012447Z TAP version 13
2026-12-23T05:58:27.7333651Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T05:58:27.7336932Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T05:58:27.7361910Z   ---
2026-12-23T05:58:27.7362305Z   duration_ms: 0.81872
2026-12-23T05:58:27.7362570Z   type: 'test'
2026-12-23T05:58:27.7362750Z   ...
2026-12-23T05:58:27.7362955Z # Subtest: API-VALUE price
2026-12-23T05:58:27.7363176Z ok 2 - API-VALUE price
2026-12-23T05:58:27.7363358Z   ---
2026-12-23T05:58:27.7363529Z   duration_ms: 0.293193
2026-12-23T05:58:27.7363723Z   type: 'test'
2026-12-23T05:58:27.7363892Z   ...
2026-12-23T05:58:27.7364065Z # Subtest: ECONNREFUSED
2026-12-23T05:58:27.7364273Z ok 3 - ECONNREFUSED
2026-12-23T05:58:27.7364505Z   ---
2026-12-23T05:58:27.7364668Z   duration_ms: 0.078557
2026-12-23T05:58:27.7365196Z   type: 'test'
2026-12-23T05:58:27.7365359Z   ...
2026-12-23T05:58:27.7365559Z # Subtest: strict mode violation
2026-12-23T05:58:27.7365786Z ok 4 - strict mode violation
2026-12-23T05:58:27.7365984Z   ---
2026-12-23T05:58:27.7366146Z   duration_ms: 0.733023
2026-12-23T05:58:27.7366324Z   type: 'test'
2026-12-23T05:58:27.7366665Z   ...
2026-12-23T05:58:27.7366934Z # Subtest: arbitrary failure
2026-12-23T05:58:27.7367279Z ok 5 - arbitrary failure
2026-12-23T05:58:27.7367592Z   ---
2026-12-23T05:58:27.7367871Z   duration_ms: 0.229109
2026-12-23T05:58:27.7368171Z   type: 'test'
2026-12-23T05:58:27.7368443Z   ...
2026-12-23T05:58:27.7368857Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T05:58:27.7369404Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T05:58:27.7369812Z   ---
2026-12-23T05:58:27.7370090Z   duration_ms: 0.111465
2026-12-23T05:58:27.7370407Z   type: 'test'
2026-12-23T05:58:27.7370678Z   ...
2026-12-23T05:58:27.7371324Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:58:27.7372235Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:58:27.7372579Z   ---
2026-12-23T05:58:27.7372758Z   duration_ms: 0.788355
2026-12-23T05:58:27.7372956Z   type: 'test'
2026-12-23T05:58:27.7373156Z   ...
2026-12-23T05:58:27.7418348Z 1..7
2026-12-23T05:58:27.7418776Z # tests 7
2026-12-23T05:58:27.7419031Z # suites 0
2026-12-23T05:58:27.7419291Z # pass 7
2026-12-23T05:58:27.7419534Z # fail 0
2026-12-23T05:58:27.7419807Z # cancelled 0
2026-12-23T05:58:27.7420110Z # skipped 0
2026-12-23T05:58:27.7420384Z # todo 0
2026-12-23T05:58:27.7420735Z # duration_ms 49.584999
2026-12-23T05:58:27.7489793Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T05:58:27.7490204Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T05:58:27.7522578Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:27.7522788Z ##[endgroup]
2026-12-23T05:58:27.7904770Z TAP version 13
2026-12-23T05:58:28.2618096Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T05:58:28.2619060Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T05:58:28.2619499Z   ---
2026-12-23T05:58:28.2619832Z   duration_ms: 147.705677
2026-12-23T05:58:28.2620131Z   type: 'test'
2026-12-23T05:58:28.2620374Z   ...
2026-12-23T05:58:28.3767242Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T05:58:28.3769040Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T05:58:28.3769661Z   ---
2026-12-23T05:58:28.3770219Z   duration_ms: 115.686491
2026-12-23T05:58:28.3770728Z   type: 'test'
2026-12-23T05:58:28.3771152Z   ...
2026-12-23T05:58:28.5108599Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:58:28.5119922Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:58:28.5120741Z   ---
2026-12-23T05:58:28.5120995Z   duration_ms: 134.255587
2026-12-23T05:58:28.5121265Z   type: 'test'
2026-12-23T05:58:28.5121511Z   ...
2026-12-23T05:58:28.6287010Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:58:28.6287859Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:58:28.6288332Z   ---
2026-12-23T05:58:28.6297492Z   duration_ms: 118.0608
2026-12-23T05:58:28.6298038Z   type: 'test'
2026-12-23T05:58:28.6298252Z   ...
2026-12-23T05:58:28.7397491Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T05:58:28.7398414Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T05:58:28.7398856Z   ---
2026-12-23T05:58:28.7399196Z   duration_ms: 111.132029
2026-12-23T05:58:28.7399508Z   type: 'test'
2026-12-23T05:58:28.7399768Z   ...
2026-12-23T05:58:28.7584716Z 1..5
2026-12-23T05:58:28.7585023Z # tests 5
2026-12-23T05:58:28.7585278Z # suites 0
2026-12-23T05:58:28.7585517Z # pass 5
2026-12-23T05:58:28.7585755Z # fail 0
2026-12-23T05:58:28.7585988Z # cancelled 0
2026-12-23T05:58:28.7586859Z # skipped 0
2026-12-23T05:58:28.7587105Z # todo 0
2026-12-23T05:58:28.7587381Z # duration_ms 977.695318
2026-12-23T05:58:28.7668687Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T05:58:28.7669334Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T05:58:28.7710973Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:28.7711203Z ##[endgroup]
2026-12-23T05:58:28.8083897Z TAP version 13
2026-12-23T05:58:29.1448328Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T05:58:29.1456711Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T05:58:29.1457170Z   ---
2026-12-23T05:58:29.1457455Z   duration_ms: 1.254584
2026-12-23T05:58:29.1457758Z   type: 'test'
2026-12-23T05:58:29.1458010Z   ...
2026-12-23T05:58:29.1459917Z # Subtest: rejects foreign run and site
2026-12-23T05:58:29.1482200Z ok 2 - rejects foreign run and site
2026-12-23T05:58:29.1482511Z   ---
2026-12-23T05:58:29.1482726Z   duration_ms: 0.25704
2026-12-23T05:58:29.1483033Z   type: 'test'
2026-12-23T05:58:29.1483264Z   ...
2026-12-23T05:58:29.1483784Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T05:58:29.1484366Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T05:58:29.1484827Z   ---
2026-12-23T05:58:29.1485081Z   duration_ms: 0.172886
2026-12-23T05:58:29.1485356Z   type: 'test'
2026-12-23T05:58:29.1485603Z   ...
2026-12-23T05:58:29.3862233Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T05:58:29.3863177Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T05:58:29.3863761Z   ---
2026-12-23T05:58:29.3864040Z   duration_ms: 248.941179
2026-12-23T05:58:29.3864429Z   type: 'test'
2026-12-23T05:58:29.3864710Z   ...
2026-12-23T05:58:29.4020665Z 1..4
2026-12-23T05:58:29.4021074Z # tests 4
2026-12-23T05:58:29.4021732Z # suites 0
2026-12-23T05:58:29.4022043Z # pass 4
2026-12-23T05:58:29.4022425Z # fail 0
2026-12-23T05:58:29.4022779Z # cancelled 0
2026-12-23T05:58:29.4023119Z # skipped 0
2026-12-23T05:58:29.4023520Z # todo 0
2026-12-23T05:58:29.4023938Z # duration_ms 602.576141
2026-12-23T05:58:29.4105556Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T05:58:29.4106263Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T05:58:29.4151855Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:29.4152197Z ##[endgroup]
2026-12-23T05:58:29.4529130Z TAP version 13
2026-12-23T05:58:30.2722001Z # Subtest: Chromium axe and keyboard clean
2026-12-23T05:58:30.2729380Z ok 1 - Chromium axe and keyboard clean
2026-12-23T05:58:30.2729952Z   ---
2026-12-23T05:58:30.2730330Z   duration_ms: 432.911678
2026-12-23T05:58:30.2742704Z   type: 'test'
2026-12-23T05:58:30.2743036Z   ...
2026-12-23T05:58:30.6625400Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T05:58:30.6628132Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T05:58:30.6628635Z   ---
2026-12-23T05:58:30.6628915Z   duration_ms: 390.300696
2026-12-23T05:58:30.6629262Z   type: 'test'
2026-12-23T05:58:30.6629522Z   ...
2026-12-23T05:58:30.6810526Z 1..2
2026-12-23T05:58:30.6811339Z # tests 2
2026-12-23T05:58:30.6812311Z # suites 0
2026-12-23T05:58:30.6812555Z # pass 2
2026-12-23T05:58:30.6812815Z # fail 0
2026-12-23T05:58:30.6813514Z # cancelled 0
2026-12-23T05:58:30.6813938Z # skipped 0
2026-12-23T05:58:30.6814291Z # todo 0
2026-12-23T05:58:30.6814695Z # duration_ms 1237.096227
2026-12-23T05:58:30.6890469Z ##[group]Run node --test scripts/check-competitive-performance.test.mjs
2026-12-23T05:58:30.6890905Z [36;1mnode --test scripts/check-competitive-performance.test.mjs[0m
2026-12-23T05:58:30.6923464Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:30.6923687Z ##[endgroup]
2026-12-23T05:58:30.7299510Z TAP version 13
2026-12-23T05:58:31.0549052Z # Subtest: lab median rejects invalid samples and detects regression
2026-12-23T05:58:31.0557272Z ok 1 - lab median rejects invalid samples and detects regression
2026-12-23T05:58:31.0596039Z   ---
2026-12-23T05:58:31.0636687Z   duration_ms: 1.181937
2026-12-23T05:58:31.0657042Z   type: 'test'
2026-12-23T05:58:31.0657312Z   ...
2026-12-23T05:58:32.1195398Z # Subtest: Chromium controlled latency on loopback fixture
2026-12-23T05:58:32.1196952Z ok 2 - Chromium controlled latency on loopback fixture
2026-12-23T05:58:32.1198373Z   ---
2026-12-23T05:58:32.1198570Z   duration_ms: 1077.272278
2026-12-23T05:58:32.1198781Z   type: 'test'
2026-12-23T05:58:32.1199027Z   ...
2026-12-23T05:58:32.1383662Z 1..2
2026-12-23T05:58:32.1383868Z # tests 2
2026-12-23T05:58:32.1384756Z # suites 0
2026-12-23T05:58:32.1385230Z # pass 2
2026-12-23T05:58:32.1385640Z # fail 0
2026-12-23T05:58:32.1386034Z # cancelled 0
2026-12-23T05:58:32.1386396Z # skipped 0
2026-12-23T05:58:32.1387237Z # todo 0
2026-12-23T05:58:32.1387581Z # duration_ms 1417.434537
2026-12-23T05:58:32.1503207Z Post job cleanup.
2026-12-23T05:58:32.2493211Z (node:9108) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:58:32.2493906Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:58:32.2662015Z Post job cleanup.
2026-12-23T05:58:32.3400493Z [command]/usr/bin/git version
2026-12-23T05:58:32.3438326Z git version 2.56.1
2026-12-23T05:58:32.3467667Z Temporarily overriding HOME='/home/runner/work/_temp/4ba70587-4cbb-475f-aed7-b0ecb88349d7' before making global git config changes
2026-12-23T05:58:32.3468842Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:58:32.3471508Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:58:32.3505375Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:58:32.3537416Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:58:32.3808207Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:58:32.3843101Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:58:32.4142234Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:58:32.4174484Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:58:32.4555888Z Cleaning up orphan processes
2026-12-23T05:58:32.4864001Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
