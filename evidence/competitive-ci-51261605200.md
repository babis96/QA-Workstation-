2026-12-23T06:01:21.9378316Z Current runner version: '2.338.2'
2026-12-23T06:01:21.9401230Z ##[group]Runner Image Provisioner
2026-12-23T06:01:21.9402135Z Hosted Compute Agent
2026-12-23T06:01:21.9402993Z Version: 20261207.648
2026-12-23T06:01:21.9403573Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T06:01:21.9404276Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T06:01:21.9404891Z Worker ID: {467cf025-8255-4a7d-98c6-0db27fd8a7bb}
2026-12-23T06:01:21.9405605Z Region: westus
2026-12-23T06:01:21.9406144Z Cloud: Azure
2026-12-23T06:01:21.9406635Z ##[endgroup]
2026-12-23T06:01:21.9408075Z ##[group]Operating System
2026-12-23T06:01:21.9408682Z Ubuntu
2026-12-23T06:01:21.9409157Z 26.04.1
2026-12-23T06:01:21.9409657Z LTS
2026-12-23T06:01:21.9410131Z ##[endgroup]
2026-12-23T06:01:21.9410949Z ##[group]Runner Image
2026-12-23T06:01:21.9411608Z Image: ubuntu-26.04
2026-12-23T06:01:21.9412256Z Version: 20261214.36.1
2026-12-23T06:01:21.9413697Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T06:01:21.9415057Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T06:01:21.9415925Z ##[endgroup]
2026-12-23T06:01:21.9416957Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T06:01:21.9419046Z Contents: read
2026-12-23T06:01:21.9419598Z Metadata: read
2026-12-23T06:01:21.9420164Z ##[endgroup]
2026-12-23T06:01:21.9422093Z Secret source: Actions
2026-12-23T06:01:21.9423238Z Cache mode: write
2026-12-23T06:01:21.9423861Z Prepare workflow directory
2026-12-23T06:01:21.9742783Z Prepare all required actions
2026-12-23T06:01:21.9843999Z Getting action download info
2026-12-23T06:01:22.4200742Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T06:01:22.5068013Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T06:01:22.5595944Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T06:01:22.7194509Z Complete job name: dashboard
2026-12-23T06:01:22.8167856Z ##[group]Run actions/checkout@v4
2026-12-23T06:01:22.8168747Z with:
2026-12-23T06:01:22.8169242Z   persist-credentials: false
2026-12-23T06:01:22.8169826Z   repository: babis96/QA-Workstation-
2026-12-23T06:01:22.8174263Z   token: ***
2026-12-23T06:01:22.8174741Z   ssh-strict: true
2026-12-23T06:01:22.8175213Z   ssh-user: git
2026-12-23T06:01:22.8175691Z   clean: true
2026-12-23T06:01:22.8176189Z   sparse-checkout-cone-mode: true
2026-12-23T06:01:22.8176756Z   fetch-depth: 1
2026-12-23T06:01:22.8177232Z   fetch-tags: false
2026-12-23T06:01:22.8177731Z   show-progress: true
2026-12-23T06:01:22.8178220Z   lfs: false
2026-12-23T06:01:22.8178677Z   submodules: false
2026-12-23T06:01:22.8179164Z   set-safe-directory: true
2026-12-23T06:01:22.8179722Z   allow-unsafe-pr-checkout: false
2026-12-23T06:01:22.8180525Z ##[endgroup]
2026-12-23T06:01:22.9216564Z Syncing repository: babis96/QA-Workstation-
2026-12-23T06:01:22.9219951Z ##[group]Getting Git version info
2026-12-23T06:01:22.9221740Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T06:01:22.9224351Z [command]/usr/bin/git version
2026-12-23T06:01:22.9261244Z git version 2.56.1
2026-12-23T06:01:22.9287767Z ##[endgroup]
2026-12-23T06:01:22.9299657Z Temporarily overriding HOME='/home/runner/work/_temp/2a928ac9-5ebb-451c-8561-df6810445c54' before making global git config changes
2026-12-23T06:01:22.9302738Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T06:01:22.9306683Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:01:22.9373479Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T06:01:22.9376815Z ##[group]Initializing the repository
2026-12-23T06:01:22.9380991Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:01:22.9526969Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T06:01:22.9529102Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T06:01:22.9530998Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T06:01:22.9532630Z hint: call:
2026-12-23T06:01:22.9533781Z hint:
2026-12-23T06:01:22.9534879Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T06:01:22.9535558Z hint:
2026-12-23T06:01:22.9536233Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T06:01:22.9538116Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T06:01:22.9539860Z hint:
2026-12-23T06:01:22.9540793Z hint: 	git branch -m <name>
2026-12-23T06:01:22.9541910Z hint:
2026-12-23T06:01:22.9543506Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T06:01:22.9545866Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T06:01:22.9550301Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T06:01:22.9597616Z ##[endgroup]
2026-12-23T06:01:22.9599453Z ##[group]Disabling automatic garbage collection
2026-12-23T06:01:22.9601541Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T06:01:22.9634124Z ##[endgroup]
2026-12-23T06:01:22.9635948Z ##[group]Setting up auth
2026-12-23T06:01:22.9640625Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:01:22.9679601Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:01:23.0165574Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:01:23.0207134Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:01:23.0433659Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:01:23.0465321Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:01:23.0698809Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T06:01:23.0760921Z ##[endgroup]
2026-12-23T06:01:23.0763493Z ##[group]Fetching the repository
2026-12-23T06:01:23.0773674Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +1a6c7aa13a83a6c36c3dfa506cf5521ca08b77c1:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T06:01:23.8555702Z From https://github.com/babis96/QA-Workstation-
2026-12-23T06:01:23.8557900Z  * [new ref]         1a6c7aa13a83a6c36c3dfa506cf5521ca08b77c1 -> origin/design/qa-competitive-advantage
2026-12-23T06:01:23.8575216Z ##[endgroup]
2026-12-23T06:01:23.8582334Z ##[group]Determining the checkout info
2026-12-23T06:01:23.8584213Z ##[endgroup]
2026-12-23T06:01:23.8585154Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T06:01:23.8625978Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T06:01:23.8650434Z ##[group]Checking out the ref
2026-12-23T06:01:23.8655814Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T06:01:23.8989755Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T06:01:23.8995761Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T06:01:23.9001860Z ##[endgroup]
2026-12-23T06:01:23.9041662Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T06:01:23.9061130Z 1a6c7aa13a83a6c36c3dfa506cf5521ca08b77c1
2026-12-23T06:01:23.9074404Z ##[group]Removing auth
2026-12-23T06:01:23.9077395Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:01:23.9102337Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:01:23.9313523Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:01:23.9331430Z http.https://github.com/.extraheader
2026-12-23T06:01:23.9338320Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T06:01:23.9364711Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:01:23.9566788Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:01:23.9591729Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:01:23.9790798Z ##[endgroup]
2026-12-23T06:01:24.0121477Z ##[group]Run actions/setup-node@v4
2026-12-23T06:01:24.0122741Z with:
2026-12-23T06:01:24.0123573Z   node-version: 22
2026-12-23T06:01:24.0124487Z   always-auth: false
2026-12-23T06:01:24.0125424Z   check-latest: false
2026-12-23T06:01:24.0135495Z   token: ***
2026-12-23T06:01:24.0136354Z ##[endgroup]
2026-12-23T06:01:24.1584102Z (node:2417) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:01:24.1586967Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:01:24.1589795Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T06:01:24.1591656Z ##[group]Environment details
2026-12-23T06:01:24.5833798Z node: v22.24.0
2026-12-23T06:01:24.5835274Z npm: 10.9.9
2026-12-23T06:01:24.5836753Z yarn: 1.22.22
2026-12-23T06:01:24.5839418Z ##[endgroup]
2026-12-23T06:01:24.6000880Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T06:01:24.6002992Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T06:01:24.6042183Z shell: /usr/bin/bash -e {0}
2026-12-23T06:01:24.6043467Z ##[endgroup]
2026-12-23T06:01:24.6537591Z TAP version 13
2026-12-23T06:01:24.8831167Z # Subtest: missing approval never reports coverage
2026-12-23T06:01:24.8836828Z ok 1 - missing approval never reports coverage
2026-12-23T06:01:24.8838504Z   ---
2026-12-23T06:01:24.8839559Z   duration_ms: 38.072586
2026-12-23T06:01:24.8841008Z   type: 'test'
2026-12-23T06:01:24.8842013Z   ...
2026-12-23T06:01:24.8844944Z # Subtest: approved scope retains missing requirements
2026-12-23T06:01:24.8847422Z ok 2 - approved scope retains missing requirements
2026-12-23T06:01:24.8849285Z   ---
2026-12-23T06:01:24.8850526Z   duration_ms: 37.546874
2026-12-23T06:01:24.8852084Z   type: 'test'
2026-12-23T06:01:24.8853697Z   ...
2026-12-23T06:01:24.8855304Z # Subtest: wrong run fails closed
2026-12-23T06:01:24.8856592Z ok 3 - wrong run fails closed
2026-12-23T06:01:24.8857559Z   ---
2026-12-23T06:01:24.8858367Z   duration_ms: 34.616537
2026-12-23T06:01:24.8859292Z   type: 'test'
2026-12-23T06:01:24.8860117Z   ...
2026-12-23T06:01:24.8861303Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T06:01:24.8869307Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T06:01:24.8870511Z   ---
2026-12-23T06:01:24.8871317Z   duration_ms: 42.352526
2026-12-23T06:01:24.8872252Z   type: 'test'
2026-12-23T06:01:24.8873271Z   ...
2026-12-23T06:01:24.8874173Z # Subtest: out of scope fails closed
2026-12-23T06:01:24.8875427Z ok 5 - out of scope fails closed
2026-12-23T06:01:24.8876553Z   ---
2026-12-23T06:01:24.8877485Z   duration_ms: 38.633787
2026-12-23T06:01:24.8878570Z   type: 'test'
2026-12-23T06:01:24.8879572Z   ...
2026-12-23T06:01:24.8931272Z 1..5
2026-12-23T06:01:24.8932950Z # tests 5
2026-12-23T06:01:24.8934919Z # suites 0
2026-12-23T06:01:24.8935905Z # pass 5
2026-12-23T06:01:24.8936773Z # fail 0
2026-12-23T06:01:24.8937640Z # cancelled 0
2026-12-23T06:01:24.8938540Z # skipped 0
2026-12-23T06:01:24.8939404Z # todo 0
2026-12-23T06:01:24.8940315Z # duration_ms 251.41755
2026-12-23T06:01:24.9047643Z ##[group]Run npm ci --ignore-scripts
2026-12-23T06:01:24.9048810Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T06:01:24.9075651Z shell: /usr/bin/bash -e {0}
2026-12-23T06:01:24.9076608Z ##[endgroup]
2026-12-23T06:01:25.8706912Z 
2026-12-23T06:01:25.8707794Z added 5 packages, and audited 6 packages in 909ms
2026-12-23T06:01:25.8713856Z 
2026-12-23T06:01:25.8714137Z found 0 vulnerabilities
2026-12-23T06:01:25.8962873Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T06:01:25.8963463Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T06:01:25.8988895Z shell: /usr/bin/bash -e {0}
2026-12-23T06:01:25.8989197Z ##[endgroup]
2026-12-23T06:01:26.5972194Z Installing dependencies...
2026-12-23T06:01:26.6065497Z Switching to root user to install dependencies...
2026-12-23T06:01:26.7297938Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:01:26.7424118Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T06:01:26.7552811Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T06:01:26.7581960Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T06:01:26.7627625Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T06:01:26.7683923Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T06:01:26.7979678Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T06:01:26.8233023Z Get:8 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T06:01:26.8367403Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T06:01:26.8467273Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T06:01:26.8473416Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T06:01:26.8505073Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T06:01:26.8518398Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T06:01:26.8543972Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T06:01:26.8552164Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T06:01:26.8574035Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T06:01:26.8632036Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T06:01:26.8678122Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T06:01:26.9174385Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T06:01:26.9201745Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T06:01:26.9212887Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T06:01:26.9227761Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T06:01:26.9241430Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T06:01:29.8964944Z Fetched 6229 kB in 1s (11.3 MB/s)
2026-12-23T06:01:30.6688539Z Reading package lists...
2026-12-23T06:01:30.6950343Z Reading package lists...
2026-12-23T06:01:30.8611748Z Building dependency tree...
2026-12-23T06:01:30.8619743Z Reading state information...
2026-12-23T06:01:30.8952721Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T06:01:30.8953657Z libasound2t64 set to manually installed.
2026-12-23T06:01:30.8954339Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:01:30.8955038Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T06:01:30.8955676Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:01:30.8956268Z libatk1.0-0t64 set to manually installed.
2026-12-23T06:01:30.8956891Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:01:30.8958100Z libatspi2.0-0t64 set to manually installed.
2026-12-23T06:01:30.8958676Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T06:01:30.8959203Z libcairo2 set to manually installed.
2026-12-23T06:01:30.8959799Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T06:01:30.8960399Z libcups2t64 set to manually installed.
2026-12-23T06:01:30.8960983Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T06:01:30.8961549Z libdbus-1-3 set to manually installed.
2026-12-23T06:01:30.8962158Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T06:01:30.8962901Z libdrm2 set to manually installed.
2026-12-23T06:01:30.8963475Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T06:01:30.8964071Z libgbm1 set to manually installed.
2026-12-23T06:01:30.8964693Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T06:01:30.8965298Z libglib2.0-0t64 set to manually installed.
2026-12-23T06:01:30.8965911Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T06:01:30.8966471Z libnspr4 set to manually installed.
2026-12-23T06:01:30.8967035Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T06:01:30.8967591Z libnss3 set to manually installed.
2026-12-23T06:01:30.8968165Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T06:01:30.8968710Z libx11-6 set to manually installed.
2026-12-23T06:01:30.8969244Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T06:01:30.8969768Z libxcb1 set to manually installed.
2026-12-23T06:01:30.8970313Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T06:01:30.8970974Z libxcomposite1 set to manually installed.
2026-12-23T06:01:30.8971530Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T06:01:30.8972038Z libxdamage1 set to manually installed.
2026-12-23T06:01:30.8972754Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T06:01:30.8973320Z libxext6 set to manually installed.
2026-12-23T06:01:30.8973870Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T06:01:30.8974421Z libxfixes3 set to manually installed.
2026-12-23T06:01:30.8974974Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T06:01:30.8975539Z libxkbcommon0 set to manually installed.
2026-12-23T06:01:30.8976119Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T06:01:30.8976675Z libxrandr2 set to manually installed.
2026-12-23T06:01:30.8977239Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T06:01:30.8977953Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T06:01:30.8978705Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T06:01:30.8979304Z libfontconfig1 set to manually installed.
2026-12-23T06:01:30.8979952Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T06:01:30.8980576Z libfreetype6 set to manually installed.
2026-12-23T06:01:30.8981202Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T06:01:30.8981815Z fonts-liberation set to manually installed.
2026-12-23T06:01:30.9519358Z Solving dependencies...
2026-12-23T06:01:31.0418031Z The following additional packages will be installed:
2026-12-23T06:01:31.0426360Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T06:01:31.0434635Z Recommended packages:
2026-12-23T06:01:31.0435255Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T06:01:31.0636307Z The following NEW packages will be installed:
2026-12-23T06:01:31.0637733Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T06:01:31.0647061Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T06:01:31.0647822Z   xfonts-utils
2026-12-23T06:01:31.0653143Z The following packages will be upgraded:
2026-12-23T06:01:31.0658848Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T06:01:31.0836721Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T06:01:31.0837205Z Need to get 22.2 MB of archives.
2026-12-23T06:01:31.0837765Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T06:01:31.0838297Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:01:31.1011774Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T06:01:31.1229462Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T06:01:31.1536942Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T06:01:31.1587319Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T06:01:31.1962863Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T06:01:31.2502561Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T06:01:31.2511705Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T06:01:31.2533104Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T06:01:31.2553764Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T06:01:31.2596687Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T06:01:31.2612195Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T06:01:31.2643612Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T06:01:31.5814560Z Fetched 22.2 MB in 0s (115 MB/s)
2026-12-23T06:01:31.6033355Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T06:01:31.6258839Z (Reading database ... 
2026-12-23T06:01:31.6259410Z (Reading database ... 5%
2026-12-23T06:01:31.6259886Z (Reading database ... 10%
2026-12-23T06:01:31.6260334Z (Reading database ... 15%
2026-12-23T06:01:31.6260715Z (Reading database ... 20%
2026-12-23T06:01:31.6261018Z (Reading database ... 25%
2026-12-23T06:01:31.6261280Z (Reading database ... 30%
2026-12-23T06:01:31.6261535Z (Reading database ... 35%
2026-12-23T06:01:31.6261840Z (Reading database ... 40%
2026-12-23T06:01:31.6262150Z (Reading database ... 45%
2026-12-23T06:01:31.6262693Z (Reading database ... 50%
2026-12-23T06:01:31.7032313Z (Reading database ... 55%
2026-12-23T06:01:31.8078909Z (Reading database ... 60%
2026-12-23T06:01:31.8477984Z (Reading database ... 65%
2026-12-23T06:01:31.8881707Z (Reading database ... 70%
2026-12-23T06:01:31.9267878Z (Reading database ... 75%
2026-12-23T06:01:32.0501212Z (Reading database ... 80%
2026-12-23T06:01:32.2015461Z (Reading database ... 85%
2026-12-23T06:01:32.4086831Z (Reading database ... 90%
2026-12-23T06:01:32.6234317Z (Reading database ... 95%
2026-12-23T06:01:32.6235031Z (Reading database ... 100%
2026-12-23T06:01:32.6235550Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T06:01:32.6280118Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T06:01:32.6360779Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T06:01:32.6946026Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T06:01:32.7062232Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T06:01:32.7068969Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T06:01:32.7784313Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T06:01:32.7899741Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T06:01:32.7911428Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T06:01:32.8062922Z Selecting previously unselected package fonts-unifont.
2026-12-23T06:01:32.8179200Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T06:01:32.8186524Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T06:01:32.9140923Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T06:01:32.9256800Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T06:01:32.9444964Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T06:01:33.0383877Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:01:33.0425732Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:01:33.0738619Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:01:33.0764166Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:01:33.1075163Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:01:33.1107743Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:01:33.1287196Z Selecting previously unselected package xfonts-encodings.
2026-12-23T06:01:33.1401836Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T06:01:33.1414093Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T06:01:33.1607943Z Selecting previously unselected package xfonts-utils.
2026-12-23T06:01:33.1723717Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T06:01:33.1737649Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T06:01:33.2116239Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T06:01:33.2232523Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T06:01:33.2244405Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T06:01:33.2467401Z Selecting previously unselected package xfonts-scalable.
2026-12-23T06:01:33.2585196Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T06:01:33.2592180Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T06:01:33.2947966Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:01:33.2973016Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T06:01:33.3107547Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T06:01:33.3130354Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T06:01:33.3148208Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T06:01:33.3165434Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T06:01:33.3218391Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T06:01:33.3232800Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:01:33.3251024Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:01:33.3355177Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T06:01:33.3356136Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T06:01:33.3356594Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T06:01:33.3843724Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T06:01:33.4165247Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T06:01:33.4786106Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T06:01:33.4807807Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T06:01:33.4821195Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T06:01:34.1378214Z 
2026-12-23T06:01:34.1378836Z Running kernel seems to be up-to-date.
2026-12-23T06:01:34.1379238Z 
2026-12-23T06:01:34.1379638Z Restarting services...
2026-12-23T06:01:34.1450234Z 
2026-12-23T06:01:34.1450789Z Service restarts being deferred:
2026-12-23T06:01:34.1454610Z  systemctl restart hosted-compute-agent.service
2026-12-23T06:01:34.1455016Z 
2026-12-23T06:01:34.1455440Z No containers need to be restarted.
2026-12-23T06:01:34.1455769Z 
2026-12-23T06:01:34.1456118Z No user sessions are running outdated binaries.
2026-12-23T06:01:34.1456503Z 
2026-12-23T06:01:34.1457016Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T06:01:35.0850800Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T06:01:35.5472338Z |                                                                                |   0% of 207.9 MiB
2026-12-23T06:01:35.8713395Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T06:01:36.0732862Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T06:01:36.1963045Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T06:01:36.3430128Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T06:01:36.4713216Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T06:01:36.7105193Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T06:01:36.8569274Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T06:01:36.9826935Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T06:01:37.1207503Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T06:01:37.2479008Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T06:01:39.6802944Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T06:01:39.6806056Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T06:01:40.0223989Z |                                                                                |   0% of 2.2 MiB
2026-12-23T06:01:40.0232728Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T06:01:40.0256431Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T06:01:40.0263818Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T06:01:40.0287151Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T06:01:40.0303098Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T06:01:40.0312095Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T06:01:40.0338895Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T06:01:40.0378434Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T06:01:40.0402720Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T06:01:40.0417528Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T06:01:40.1013915Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T06:01:40.1017234Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T06:01:40.4929421Z |                                                                                |   0% of 131.6 MiB
2026-12-23T06:01:40.6519571Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T06:01:40.7070465Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T06:01:40.7924079Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T06:01:40.8730257Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T06:01:40.9502789Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T06:01:41.0712315Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T06:01:41.1516373Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T06:01:41.2260776Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T06:01:41.2948732Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T06:01:41.3807822Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T06:01:43.1617307Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T06:01:43.1854387Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T06:01:43.1854786Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T06:01:43.1876045Z shell: /usr/bin/bash -e {0}
2026-12-23T06:01:43.1876318Z ##[endgroup]
2026-12-23T06:01:43.2114617Z Reading package lists...
2026-12-23T06:01:43.3955370Z Building dependency tree...
2026-12-23T06:01:43.3961930Z Reading state information...
2026-12-23T06:01:43.4857349Z Solving dependencies...
2026-12-23T06:01:43.5823558Z The following additional packages will be installed:
2026-12-23T06:01:43.5829800Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T06:01:43.5838118Z Suggested packages:
2026-12-23T06:01:43.5838871Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T06:01:43.5839488Z   fonts-arphic-uming fonts-nanum
2026-12-23T06:01:43.5988550Z The following NEW packages will be installed:
2026-12-23T06:01:43.5994361Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T06:01:43.6165533Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T06:01:43.6165985Z Need to get 3607 kB of archives.
2026-12-23T06:01:43.6166407Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T06:01:43.6166885Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:01:43.6382785Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T06:01:43.6505005Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T06:01:43.6529537Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T06:01:43.6612077Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T06:01:43.9002225Z Fetched 3607 kB in 0s (64.7 MB/s)
2026-12-23T06:01:43.9192300Z Selecting previously unselected package poppler-data.
2026-12-23T06:01:43.9220097Z (Reading database ... 
2026-12-23T06:01:43.9220693Z (Reading database ... 5%
2026-12-23T06:01:43.9221219Z (Reading database ... 10%
2026-12-23T06:01:43.9221778Z (Reading database ... 15%
2026-12-23T06:01:43.9222285Z (Reading database ... 20%
2026-12-23T06:01:43.9222946Z (Reading database ... 25%
2026-12-23T06:01:43.9223476Z (Reading database ... 30%
2026-12-23T06:01:43.9223982Z (Reading database ... 35%
2026-12-23T06:01:43.9224535Z (Reading database ... 40%
2026-12-23T06:01:43.9225029Z (Reading database ... 45%
2026-12-23T06:01:43.9225546Z (Reading database ... 50%
2026-12-23T06:01:43.9247843Z (Reading database ... 55%
2026-12-23T06:01:43.9354861Z (Reading database ... 60%
2026-12-23T06:01:43.9374834Z (Reading database ... 65%
2026-12-23T06:01:43.9391325Z (Reading database ... 70%
2026-12-23T06:01:43.9409987Z (Reading database ... 75%
2026-12-23T06:01:43.9463184Z (Reading database ... 80%
2026-12-23T06:01:43.9601059Z (Reading database ... 85%
2026-12-23T06:01:43.9821036Z (Reading database ... 90%
2026-12-23T06:01:43.9930043Z (Reading database ... 95%
2026-12-23T06:01:43.9930654Z (Reading database ... 100%
2026-12-23T06:01:43.9931351Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T06:01:43.9980006Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T06:01:43.9990276Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T06:01:44.0790668Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T06:01:44.0909380Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T06:01:44.0921216Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T06:01:44.1121480Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T06:01:44.1279329Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T06:01:44.1289430Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T06:01:44.1591347Z Selecting previously unselected package poppler-utils.
2026-12-23T06:01:44.1708301Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T06:01:44.1718662Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T06:01:44.2124183Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T06:01:44.2154254Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T06:01:44.2224282Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T06:01:44.2242970Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T06:01:44.2265648Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T06:01:44.2362916Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T06:01:44.2378001Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T06:01:44.2389572Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T06:01:44.7219044Z 
2026-12-23T06:01:44.7219916Z Running kernel seems to be up-to-date.
2026-12-23T06:01:44.7222033Z 
2026-12-23T06:01:44.7222599Z Restarting services...
2026-12-23T06:01:44.7291311Z 
2026-12-23T06:01:44.7291815Z Service restarts being deferred:
2026-12-23T06:01:44.7292539Z  systemctl restart hosted-compute-agent.service
2026-12-23T06:01:44.7292819Z 
2026-12-23T06:01:44.7293139Z No containers need to be restarted.
2026-12-23T06:01:44.7293413Z 
2026-12-23T06:01:44.7293812Z No user sessions are running outdated binaries.
2026-12-23T06:01:44.7294086Z 
2026-12-23T06:01:44.7294436Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T06:01:45.6096959Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T06:01:45.6097654Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T06:01:45.6120742Z shell: /usr/bin/bash -e {0}
2026-12-23T06:01:45.6121016Z env:
2026-12-23T06:01:45.6121302Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T06:01:45.6121645Z ##[endgroup]
2026-12-23T06:01:45.6566298Z TAP version 13
2026-12-23T06:01:46.4167497Z # Subtest: Chromium renders approved coverage
2026-12-23T06:01:46.4172026Z ok 1 - Chromium renders approved coverage
2026-12-23T06:01:46.4172916Z   ---
2026-12-23T06:01:46.4173290Z   duration_ms: 324.76627
2026-12-23T06:01:46.4173717Z   type: 'test'
2026-12-23T06:01:46.4174030Z   ...
2026-12-23T06:01:46.7208421Z # Subtest: Chromium renders unavailable coverage
2026-12-23T06:01:46.7209727Z ok 2 - Chromium renders unavailable coverage
2026-12-23T06:01:46.7210366Z   ---
2026-12-23T06:01:46.7210781Z   duration_ms: 228.703069
2026-12-23T06:01:46.7211190Z   type: 'test'
2026-12-23T06:01:46.7211526Z   ...
2026-12-23T06:01:46.7213922Z # Subtest: financial report rejects foreign site
2026-12-23T06:01:46.7215430Z ok 3 - financial report rejects foreign site
2026-12-23T06:01:46.7216719Z   ---
2026-12-23T06:01:46.7217078Z   duration_ms: 38.633001
2026-12-23T06:01:46.7217469Z   type: 'test'
2026-12-23T06:01:46.7217809Z   ...
2026-12-23T06:01:48.5215224Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T06:01:48.5216210Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T06:01:48.5227736Z   ---
2026-12-23T06:01:48.5230228Z   duration_ms: 862.436415
2026-12-23T06:01:48.5231025Z   type: 'test'
2026-12-23T06:01:48.5231372Z   ...
2026-12-23T06:01:48.5232167Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T06:01:48.5233457Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T06:01:48.5234171Z   ---
2026-12-23T06:01:48.5234546Z   duration_ms: 972.960837
2026-12-23T06:01:48.5235016Z   type: 'test'
2026-12-23T06:01:48.5235362Z   ...
2026-12-23T06:01:49.6708121Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T06:01:49.6709053Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T06:01:49.6709534Z   ---
2026-12-23T06:01:49.6709757Z   duration_ms: 1115.719609
2026-12-23T06:01:49.6710007Z   type: 'test'
2026-12-23T06:01:49.6710216Z   ...
2026-12-23T06:01:49.6710506Z # Subtest: evidence report rejects foreign scope
2026-12-23T06:01:49.6710889Z ok 7 - evidence report rejects foreign scope
2026-12-23T06:01:49.6711217Z   ---
2026-12-23T06:01:49.6711432Z   duration_ms: 35.606621
2026-12-23T06:01:49.6711668Z   type: 'test'
2026-12-23T06:01:49.6711877Z   ...
2026-12-23T06:01:52.1247709Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T06:01:52.1249267Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T06:01:52.1250069Z   ---
2026-12-23T06:01:52.1250615Z   duration_ms: 805.774361
2026-12-23T06:01:52.1251554Z   type: 'test'
2026-12-23T06:01:52.1252038Z   ...
2026-12-23T06:01:52.1252999Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T06:01:52.1254263Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T06:01:52.1255022Z   ---
2026-12-23T06:01:52.1255397Z   duration_ms: 864.678283
2026-12-23T06:01:52.1255821Z   type: 'test'
2026-12-23T06:01:52.1256187Z   ...
2026-12-23T06:01:52.1256869Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T06:01:52.1257867Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T06:01:52.1258511Z   ---
2026-12-23T06:01:52.1258851Z   duration_ms: 772.141733
2026-12-23T06:01:52.1259256Z   type: 'test'
2026-12-23T06:01:52.1259575Z   ...
2026-12-23T06:01:54.3771857Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T06:01:54.3775934Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T06:01:54.3776722Z   ---
2026-12-23T06:01:54.3777624Z   duration_ms: 2255.389225
2026-12-23T06:01:54.3778065Z   type: 'test'
2026-12-23T06:01:54.3778390Z   ...
2026-12-23T06:01:56.6469494Z # Subtest: live reserved Chromium accessibility runner reaches private PDF
2026-12-23T06:01:56.6470625Z ok 12 - live reserved Chromium accessibility runner reaches private PDF
2026-12-23T06:01:56.6471280Z   ---
2026-12-23T06:01:56.6471633Z   duration_ms: 2276.128784
2026-12-23T06:01:56.6471971Z   type: 'test'
2026-12-23T06:01:56.6472178Z   ...
2026-12-23T06:02:02.2777082Z # Subtest: live guarded Chromium performance runner to client PDF
2026-12-23T06:02:02.2777998Z ok 13 - live guarded Chromium performance runner to client PDF
2026-12-23T06:02:02.2778558Z   ---
2026-12-23T06:02:02.2778891Z   duration_ms: 5669.892606
2026-12-23T06:02:02.2779311Z   type: 'test'
2026-12-23T06:02:02.2779702Z   ...
2026-12-23T06:02:02.2931426Z 1..13
2026-12-23T06:02:02.2931805Z # tests 13
2026-12-23T06:02:02.2932141Z # suites 0
2026-12-23T06:02:02.2932760Z # pass 13
2026-12-23T06:02:02.2933166Z # fail 0
2026-12-23T06:02:02.2934999Z # cancelled 0
2026-12-23T06:02:02.2935474Z # skipped 0
2026-12-23T06:02:02.2935789Z # todo 0
2026-12-23T06:02:02.2936170Z # duration_ms 16647.100775
2026-12-23T06:02:02.3035408Z ##[group]Run actions/upload-artifact@v4
2026-12-23T06:02:02.3035696Z with:
2026-12-23T06:02:02.3035933Z   name: synthetic-financial-visual-proof
2026-12-23T06:02:02.3036236Z   path: /tmp/competitive-financial*
2026-12-23T06:02:02.3036507Z   retention-days: 1
2026-12-23T06:02:02.3036742Z   if-no-files-found: error
2026-12-23T06:02:02.3036987Z   compression-level: 6
2026-12-23T06:02:02.3037213Z   overwrite: false
2026-12-23T06:02:02.3037442Z   include-hidden-files: false
2026-12-23T06:02:02.3037702Z ##[endgroup]
2026-12-23T06:02:02.4648842Z (node:4713) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:02:02.4650155Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:02:02.4727920Z With the provided path, there will be 5 files uploaded
2026-12-23T06:02:02.4728489Z Artifact name is valid!
2026-12-23T06:02:02.4728783Z Root directory input is valid!
2026-12-23T06:02:02.8563807Z Beginning upload of artifact content to blob storage
2026-12-23T06:02:02.8938565Z (node:4713) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T06:02:03.3933969Z Uploaded bytes 412960
2026-12-23T06:02:03.4657782Z Finished uploading artifact content to blob storage!
2026-12-23T06:02:03.4659013Z SHA256 digest of uploaded artifact zip is fdf50329678401000ee748a6a6b33de0c8fb37a56850ebcdf5f908b56bb002a8
2026-12-23T06:02:03.4661194Z Finalizing artifact upload
2026-12-23T06:02:03.8665684Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17632309223
2026-12-23T06:02:03.8667539Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 412960 bytes. Artifact ID is 17632309223
2026-12-23T06:02:03.8674503Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51261605200/artifacts/17632309223
2026-12-23T06:02:03.8795422Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T06:02:03.8796079Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T06:02:03.8820189Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:03.8820529Z ##[endgroup]
2026-12-23T06:02:03.9253465Z TAP version 13
2026-12-23T06:02:04.3239592Z # (node:4732) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:02:04.3241055Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:02:06.4033140Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T06:02:06.4040484Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T06:02:06.4041207Z   ---
2026-12-23T06:02:06.4041580Z   duration_ms: 2077.611108
2026-12-23T06:02:06.4041907Z   type: 'test'
2026-12-23T06:02:06.4042120Z   ...
2026-12-23T06:02:08.5000987Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T06:02:08.5006657Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T06:02:08.5007271Z   ---
2026-12-23T06:02:08.5007639Z   duration_ms: 2092.647765
2026-12-23T06:02:08.5008060Z   type: 'test'
2026-12-23T06:02:08.5008282Z   ...
2026-12-23T06:02:08.6417095Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T06:02:08.6420708Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T06:02:08.6421182Z   ---
2026-12-23T06:02:08.6421442Z   duration_ms: 149.314669
2026-12-23T06:02:08.6421881Z   type: 'test'
2026-12-23T06:02:08.6422217Z   ...
2026-12-23T06:02:08.7665907Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T06:02:08.7667110Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T06:02:08.7667957Z   ---
2026-12-23T06:02:08.7668465Z   duration_ms: 124.451882
2026-12-23T06:02:08.7669038Z   type: 'test'
2026-12-23T06:02:08.7669544Z   ...
2026-12-23T06:02:08.8945849Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T06:02:08.8947816Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T06:02:08.8949093Z   ---
2026-12-23T06:02:08.8949903Z   duration_ms: 128.35421
2026-12-23T06:02:08.8950590Z   type: 'test'
2026-12-23T06:02:08.8951148Z   ...
2026-12-23T06:02:09.0084599Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T06:02:09.0085820Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T06:02:09.0086494Z   ---
2026-12-23T06:02:09.0087452Z   duration_ms: 113.312966
2026-12-23T06:02:09.0087909Z   type: 'test'
2026-12-23T06:02:09.0088241Z   ...
2026-12-23T06:02:09.1284001Z # Subtest: Chromium adapter generic unknown
2026-12-23T06:02:09.1284876Z ok 7 - Chromium adapter generic unknown
2026-12-23T06:02:09.1285472Z   ---
2026-12-23T06:02:09.1286360Z   duration_ms: 119.438586
2026-12-23T06:02:09.1286862Z   type: 'test'
2026-12-23T06:02:09.1287304Z   ...
2026-12-23T06:02:09.2465944Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T06:02:09.2466923Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T06:02:09.2467524Z   ---
2026-12-23T06:02:09.2467966Z   duration_ms: 118.514889
2026-12-23T06:02:09.2468851Z   type: 'test'
2026-12-23T06:02:09.2469260Z   ...
2026-12-23T06:02:09.4118416Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T06:02:09.4119629Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T06:02:09.4120176Z   ---
2026-12-23T06:02:09.4120545Z   duration_ms: 165.450871
2026-12-23T06:02:09.4121111Z   type: 'test'
2026-12-23T06:02:09.4121463Z   ...
2026-12-23T06:02:09.5702949Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T06:02:09.5726066Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T06:02:09.5727003Z   ---
2026-12-23T06:02:09.5727538Z   duration_ms: 158.191033
2026-12-23T06:02:09.5728430Z   type: 'test'
2026-12-23T06:02:09.5728909Z   ...
2026-12-23T06:02:09.7270086Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T06:02:09.7276361Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T06:02:09.7277117Z   ---
2026-12-23T06:02:09.7277550Z   duration_ms: 156.732569
2026-12-23T06:02:09.7277985Z   type: 'test'
2026-12-23T06:02:09.7278371Z   ...
2026-12-23T06:02:09.8888228Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T06:02:09.8889135Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T06:02:09.8903544Z   ---
2026-12-23T06:02:09.8904757Z   duration_ms: 161.822854
2026-12-23T06:02:09.8905775Z   type: 'test'
2026-12-23T06:02:09.8906175Z   ...
2026-12-23T06:02:10.0484844Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T06:02:10.0503641Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T06:02:10.0512719Z   ---
2026-12-23T06:02:10.0530523Z   duration_ms: 153.261014
2026-12-23T06:02:10.0531248Z   type: 'test'
2026-12-23T06:02:10.0531711Z   ...
2026-12-23T06:02:10.0532708Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T06:02:10.0534020Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T06:02:10.0534695Z   ---
2026-12-23T06:02:10.0535049Z   duration_ms: 0.901081
2026-12-23T06:02:10.0535515Z   type: 'test'
2026-12-23T06:02:10.0535917Z   ...
2026-12-23T06:02:10.0536562Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T06:02:10.0537104Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T06:02:10.0537434Z   ---
2026-12-23T06:02:10.0537640Z   duration_ms: 0.282005
2026-12-23T06:02:10.0537867Z   type: 'test'
2026-12-23T06:02:10.0538081Z   ...
2026-12-23T06:02:10.0538416Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T06:02:10.0538894Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T06:02:10.0539207Z   ---
2026-12-23T06:02:10.0539415Z   duration_ms: 0.213108
2026-12-23T06:02:10.0539645Z   type: 'test'
2026-12-23T06:02:10.0539863Z   ...
2026-12-23T06:02:10.0540269Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T06:02:10.0540848Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T06:02:10.0541222Z   ---
2026-12-23T06:02:10.0541435Z   duration_ms: 0.728073
2026-12-23T06:02:10.0541666Z   type: 'test'
2026-12-23T06:02:10.0541873Z   ...
2026-12-23T06:02:10.0542251Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T06:02:10.0543272Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T06:02:10.0543689Z   ---
2026-12-23T06:02:10.0543904Z   duration_ms: 0.155525
2026-12-23T06:02:10.0544147Z   type: 'test'
2026-12-23T06:02:10.0544728Z   ...
2026-12-23T06:02:10.0545082Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T06:02:10.0545600Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T06:02:10.0545927Z   ---
2026-12-23T06:02:10.0546157Z   duration_ms: 0.191896
2026-12-23T06:02:10.0546392Z   type: 'test'
2026-12-23T06:02:10.0546596Z   ...
2026-12-23T06:02:12.9226766Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T06:02:12.9228104Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T06:02:12.9229046Z   ---
2026-12-23T06:02:12.9229353Z   duration_ms: 2875.002662
2026-12-23T06:02:12.9229659Z   type: 'test'
2026-12-23T06:02:12.9229915Z   ...
2026-12-23T06:02:15.4428122Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T06:02:15.4429642Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T06:02:15.4430622Z   ---
2026-12-23T06:02:15.4431102Z   duration_ms: 2519.694827
2026-12-23T06:02:15.4431608Z   type: 'test'
2026-12-23T06:02:15.4432058Z   ...
2026-12-23T06:02:15.4432990Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T06:02:15.4434175Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T06:02:15.4434838Z   ---
2026-12-23T06:02:15.4435277Z   duration_ms: 0.595907
2026-12-23T06:02:15.4435771Z   type: 'test'
2026-12-23T06:02:15.4436202Z   ...
2026-12-23T06:02:18.9146255Z # Subtest: functional guarded platform fixture generic
2026-12-23T06:02:18.9147104Z ok 23 - functional guarded platform fixture generic
2026-12-23T06:02:18.9147593Z   ---
2026-12-23T06:02:18.9147948Z   duration_ms: 3471.919016
2026-12-23T06:02:18.9148348Z   type: 'test'
2026-12-23T06:02:18.9148582Z   ...
2026-12-23T06:02:21.4523022Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T06:02:21.4523885Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T06:02:21.4524498Z   ---
2026-12-23T06:02:21.4524832Z   duration_ms: 2537.423411
2026-12-23T06:02:21.4525116Z   type: 'test'
2026-12-23T06:02:21.4525331Z   ...
2026-12-23T06:02:23.9822741Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T06:02:23.9825268Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T06:02:23.9825766Z   ---
2026-12-23T06:02:23.9825992Z   duration_ms: 2529.918781
2026-12-23T06:02:23.9826240Z   type: 'test'
2026-12-23T06:02:23.9826456Z   ...
2026-12-23T06:02:26.5054374Z # Subtest: functional guarded platform fixture Magento
2026-12-23T06:02:26.5055756Z ok 26 - functional guarded platform fixture Magento
2026-12-23T06:02:26.5056540Z   ---
2026-12-23T06:02:26.5057177Z   duration_ms: 2522.683776
2026-12-23T06:02:26.5057612Z   type: 'test'
2026-12-23T06:02:26.5057975Z   ...
2026-12-23T06:02:29.0840182Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T06:02:29.0842082Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T06:02:29.0842699Z   ---
2026-12-23T06:02:29.0843050Z   duration_ms: 2572.945493
2026-12-23T06:02:29.0843729Z   type: 'test'
2026-12-23T06:02:29.0844035Z   ...
2026-12-23T06:02:29.0844799Z # Subtest: financial threshold boundaries after discount
2026-12-23T06:02:29.0847909Z ok 28 - financial threshold boundaries after discount
2026-12-23T06:02:29.0848540Z   ---
2026-12-23T06:02:29.0848818Z   duration_ms: 0.570653
2026-12-23T06:02:29.0849349Z   type: 'test'
2026-12-23T06:02:29.0849803Z   ...
2026-12-23T06:02:29.0855660Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T06:02:29.0863480Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T06:02:29.0864473Z   ---
2026-12-23T06:02:29.0864818Z   duration_ms: 0.320582
2026-12-23T06:02:29.0865238Z   type: 'test'
2026-12-23T06:02:29.0865587Z   ...
2026-12-23T06:02:29.0866269Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T06:02:29.0867251Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T06:02:29.0868209Z   ---
2026-12-23T06:02:29.0868559Z   duration_ms: 0.247652
2026-12-23T06:02:29.0868974Z   type: 'test'
2026-12-23T06:02:29.0869342Z   ...
2026-12-23T06:02:29.0869960Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T06:02:29.0870820Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T06:02:29.0871363Z   ---
2026-12-23T06:02:29.0871670Z   duration_ms: 0.154724
2026-12-23T06:02:29.0872038Z   type: 'test'
2026-12-23T06:02:29.0872544Z   ...
2026-12-23T06:02:29.2961760Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T06:02:29.2963369Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T06:02:29.2964051Z   ---
2026-12-23T06:02:29.2964320Z   duration_ms: 216.514352
2026-12-23T06:02:29.2964568Z   type: 'test'
2026-12-23T06:02:29.2964783Z   ...
2026-12-23T06:02:30.5616196Z # Subtest: guarded selector recovery approved
2026-12-23T06:02:30.5619678Z ok 33 - guarded selector recovery approved
2026-12-23T06:02:30.5620127Z   ---
2026-12-23T06:02:30.5620369Z   duration_ms: 1265.327021
2026-12-23T06:02:30.5620625Z   type: 'test'
2026-12-23T06:02:30.5620837Z   ...
2026-12-23T06:02:31.7931529Z # Subtest: guarded selector recovery missing
2026-12-23T06:02:31.7932268Z ok 34 - guarded selector recovery missing
2026-12-23T06:02:31.7933205Z   ---
2026-12-23T06:02:31.7933500Z   duration_ms: 1231.492326
2026-12-23T06:02:31.7933764Z   type: 'test'
2026-12-23T06:02:31.7933989Z   ...
2026-12-23T06:02:33.0197715Z # Subtest: guarded selector recovery wrong-path
2026-12-23T06:02:33.0198473Z ok 35 - guarded selector recovery wrong-path
2026-12-23T06:02:33.0198999Z   ---
2026-12-23T06:02:33.0199371Z   duration_ms: 1225.723114
2026-12-23T06:02:33.0199823Z   type: 'test'
2026-12-23T06:02:33.0200167Z   ...
2026-12-23T06:02:34.2505589Z # Subtest: guarded selector recovery ambiguous
2026-12-23T06:02:34.2506413Z ok 36 - guarded selector recovery ambiguous
2026-12-23T06:02:34.2506923Z   ---
2026-12-23T06:02:34.2507280Z   duration_ms: 1231.817242
2026-12-23T06:02:34.2507704Z   type: 'test'
2026-12-23T06:02:34.2508058Z   ...
2026-12-23T06:02:35.4904144Z # Subtest: guarded selector recovery wrong-target
2026-12-23T06:02:35.4905482Z ok 37 - guarded selector recovery wrong-target
2026-12-23T06:02:35.4906200Z   ---
2026-12-23T06:02:35.4907046Z   duration_ms: 1239.447339
2026-12-23T06:02:35.4907593Z   type: 'test'
2026-12-23T06:02:35.4907960Z   ...
2026-12-23T06:02:37.1297713Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T06:02:37.1299395Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T06:02:37.1299782Z   ---
2026-12-23T06:02:37.1300017Z   duration_ms: 1535.974584
2026-12-23T06:02:37.1300274Z   type: 'test'
2026-12-23T06:02:37.1300491Z   ...
2026-12-23T06:02:37.6298680Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T06:02:37.6299805Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T06:02:37.6300251Z   ---
2026-12-23T06:02:37.6300498Z   duration_ms: 606.342724
2026-12-23T06:02:37.6300751Z   type: 'test'
2026-12-23T06:02:37.6300962Z   ...
2026-12-23T06:02:37.6453544Z 1..39
2026-12-23T06:02:37.6453952Z # tests 39
2026-12-23T06:02:37.6454295Z # suites 0
2026-12-23T06:02:37.6454639Z # pass 39
2026-12-23T06:02:37.6454957Z # fail 0
2026-12-23T06:02:37.6455291Z # cancelled 0
2026-12-23T06:02:37.6455650Z # skipped 0
2026-12-23T06:02:37.6455986Z # todo 0
2026-12-23T06:02:37.6456436Z # duration_ms 33730.805387
2026-12-23T06:02:37.6546113Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T06:02:37.6546686Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T06:02:37.6567781Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:37.6568057Z ##[endgroup]
2026-12-23T06:02:37.6999360Z TAP version 13
2026-12-23T06:02:38.1276798Z # (node:7393) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:02:38.1279353Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:02:38.1422630Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T06:02:38.1431846Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T06:02:38.1432589Z   ---
2026-12-23T06:02:38.1442981Z   duration_ms: 9.707453
2026-12-23T06:02:38.1443275Z   type: 'test'
2026-12-23T06:02:38.1443530Z   ...
2026-12-23T06:02:38.1444114Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T06:02:38.1444675Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T06:02:38.1445035Z   ---
2026-12-23T06:02:38.1445252Z   duration_ms: 1.12001
2026-12-23T06:02:38.1445482Z   type: 'test'
2026-12-23T06:02:38.1445689Z   ...
2026-12-23T06:02:38.1446232Z # Subtest: timeout before commit permits safe retry
2026-12-23T06:02:38.1446924Z ok 3 - timeout before commit permits safe retry
2026-12-23T06:02:38.1447451Z   ---
2026-12-23T06:02:38.1447815Z   duration_ms: 0.214085
2026-12-23T06:02:38.1448221Z   type: 'test'
2026-12-23T06:02:38.1448559Z   ...
2026-12-23T06:02:38.1449176Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T06:02:38.1450496Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T06:02:38.1451064Z   ---
2026-12-23T06:02:38.1451411Z   duration_ms: 0.165813
2026-12-23T06:02:38.1451821Z   type: 'test'
2026-12-23T06:02:38.1452168Z   ...
2026-12-23T06:02:38.1453244Z # Subtest: decline and cancellation never create orders
2026-12-23T06:02:38.1457777Z ok 5 - decline and cancellation never create orders
2026-12-23T06:02:38.1458354Z   ---
2026-12-23T06:02:38.1458738Z   duration_ms: 0.265435
2026-12-23T06:02:38.1459234Z   type: 'test'
2026-12-23T06:02:38.1459671Z   ...
2026-12-23T06:02:38.1460377Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T06:02:38.1461865Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T06:02:38.1462751Z   ---
2026-12-23T06:02:38.1462965Z   duration_ms: 6.5668
2026-12-23T06:02:38.1463218Z   type: 'test'
2026-12-23T06:02:38.1470794Z   ...
2026-12-23T06:02:38.6698122Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T06:02:38.6698783Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T06:02:38.6699168Z   ---
2026-12-23T06:02:38.6699401Z   duration_ms: 911.917476
2026-12-23T06:02:38.6699792Z   type: 'test'
2026-12-23T06:02:38.6700104Z   ...
2026-12-23T06:02:38.6854432Z 1..7
2026-12-23T06:02:38.6854817Z # tests 7
2026-12-23T06:02:38.6855176Z # suites 0
2026-12-23T06:02:38.6855571Z # pass 7
2026-12-23T06:02:38.6855887Z # fail 0
2026-12-23T06:02:38.6856219Z # cancelled 0
2026-12-23T06:02:38.6856582Z # skipped 0
2026-12-23T06:02:38.6856905Z # todo 0
2026-12-23T06:02:38.6857277Z # duration_ms 995.854948
2026-12-23T06:02:38.6926148Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T06:02:38.6926519Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T06:02:38.6950541Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:38.6950830Z ##[endgroup]
2026-12-23T06:02:38.7523961Z (node:7474) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:02:38.7524674Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:02:39.5090654Z 
2026-12-23T06:02:39.5091277Z Running 16 tests using 2 workers
2026-12-23T06:02:39.5091949Z 
2026-12-23T06:02:40.0333516Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (55ms)
2026-12-23T06:02:40.0335117Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (59ms)
2026-12-23T06:02:40.0647118Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (25ms)
2026-12-23T06:02:40.0778495Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (35ms)
2026-12-23T06:02:40.0898015Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (17ms)
2026-12-23T06:02:40.1064134Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (18ms)
2026-12-23T06:02:40.1112318Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (17ms)
2026-12-23T06:02:40.1264416Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (11ms)
2026-12-23T06:02:40.1314077Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (16ms)
2026-12-23T06:02:40.6544390Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (421ms)
2026-12-23T06:02:40.6735319Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (457ms)
2026-12-23T06:02:41.0037785Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (342ms)
2026-12-23T06:02:41.1517193Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (473ms)
2026-12-23T06:02:41.4819682Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (472ms)
2026-12-23T06:02:41.5913538Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (432ms)
2026-12-23T06:02:41.7476680Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (262ms)
2026-12-23T06:02:41.7947319Z 
2026-12-23T06:02:41.7951394Z   16 passed (2.4s)
2026-12-23T06:02:42.3445671Z 
2026-12-23T06:02:42.3447034Z Running 16 tests using 2 workers
2026-12-23T06:02:42.3447806Z 
2026-12-23T06:02:42.8955832Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (42ms)
2026-12-23T06:02:42.9003005Z   ✘   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (78ms)
2026-12-23T06:02:42.9239225Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (21ms)
2026-12-23T06:02:42.9903671Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (41ms)
2026-12-23T06:02:43.4665312Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (67ms)
2026-12-23T06:02:43.5495740Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (54ms)
2026-12-23T06:02:44.0024408Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (51ms)
2026-12-23T06:02:44.0695983Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (42ms)
2026-12-23T06:02:44.1285620Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (63ms)
2026-12-23T06:02:45.1205232Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (478ms)
2026-12-23T06:02:45.2285308Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (524ms)
2026-12-23T06:02:45.5245002Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (394ms)
2026-12-23T06:02:45.8775448Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (560ms)
2026-12-23T06:02:45.8940758Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (364ms)
2026-12-23T06:02:46.2570239Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (314ms)
2026-12-23T06:02:46.8451669Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (399ms)
2026-12-23T06:02:46.8996708Z 
2026-12-23T06:02:46.9001157Z 
2026-12-23T06:02:46.9008795Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T06:02:46.9009259Z 
2026-12-23T06:02:46.9009437Z     Error: API-TYPE price
2026-12-23T06:02:46.9009623Z 
2026-12-23T06:02:46.9009916Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T06:02:46.9010291Z 
2026-12-23T06:02:46.9010454Z     Expected: "number"
2026-12-23T06:02:46.9011096Z     Received: "string"
2026-12-23T06:02:46.9011322Z 
2026-12-23T06:02:46.9011586Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T06:02:46.9012219Z       38 |             const value=field(body,check.path);
2026-12-23T06:02:46.9013574Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T06:02:46.9014984Z          |                                                                                                                                            ^
2026-12-23T06:02:46.9016177Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T06:02:46.9017347Z       41 |           }
2026-12-23T06:02:46.9017734Z       42 |         }
2026-12-23T06:02:46.9018577Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-V7NWyh/tests/api.spec.ts:39:140
2026-12-23T06:02:46.9019274Z 
2026-12-23T06:02:46.9019462Z     Error: API-VALUE price
2026-12-23T06:02:46.9019725Z 
2026-12-23T06:02:46.9020022Z     expect(received).toEqual(expected) // deep equality
2026-12-23T06:02:46.9020420Z 
2026-12-23T06:02:46.9020559Z     Expected: 1200
2026-12-23T06:02:46.9020786Z     Received: "1200"
2026-12-23T06:02:46.9020928Z 
2026-12-23T06:02:46.9021089Z       38 |             const value=field(body,check.path);
2026-12-23T06:02:46.9022001Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T06:02:46.9023230Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T06:02:46.9024032Z          |                                                                                             ^
2026-12-23T06:02:46.9024379Z       41 |           }
2026-12-23T06:02:46.9024605Z       42 |         }
2026-12-23T06:02:46.9025413Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T06:02:46.9026396Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-V7NWyh/tests/api.spec.ts:40:93
2026-12-23T06:02:46.9026777Z 
2026-12-23T06:02:46.9027747Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T06:02:46.9028314Z 
2026-12-23T06:02:46.9028968Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:46.9030052Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T06:02:46.9030756Z     Usage:
2026-12-23T06:02:46.9030953Z 
2026-12-23T06:02:46.9032038Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T06:02:46.9032909Z 
2026-12-23T06:02:46.9033712Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:46.9034218Z 
2026-12-23T06:02:46.9034892Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T06:02:46.9035500Z 
2026-12-23T06:02:46.9035675Z     Error: API-CONTENT-TYPE
2026-12-23T06:02:46.9035947Z 
2026-12-23T06:02:46.9036191Z     expect(received).toMatch(expected)
2026-12-23T06:02:46.9036502Z 
2026-12-23T06:02:46.9036858Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T06:02:46.9037505Z     Received string:  "application/json-seq"
2026-12-23T06:02:46.9037828Z 
2026-12-23T06:02:46.9038115Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T06:02:46.9038887Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T06:02:46.9039879Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T06:02:46.9040716Z          |                                                 ^
2026-12-23T06:02:46.9041553Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T06:02:46.9042759Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T06:02:46.9043327Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T06:02:46.9043897Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-V7NWyh/tests/api.spec.ts:34:49
2026-12-23T06:02:46.9044281Z 
2026-12-23T06:02:46.9044807Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T06:02:46.9045200Z 
2026-12-23T06:02:46.9045608Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:46.9046282Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:02:46.9046708Z     Usage:
2026-12-23T06:02:46.9046835Z 
2026-12-23T06:02:46.9047278Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:02:46.9047689Z 
2026-12-23T06:02:46.9048020Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:46.9048292Z 
2026-12-23T06:02:46.9048670Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T06:02:46.9049008Z 
2026-12-23T06:02:46.9049150Z     Error: API-HEADER X-Stock-Version
2026-12-23T06:02:46.9049366Z 
2026-12-23T06:02:46.9049533Z     expect(received).toContain(expected) // indexOf
2026-12-23T06:02:46.9049758Z 
2026-12-23T06:02:46.9049865Z     Expected substring: "v2"
2026-12-23T06:02:46.9050143Z     Received string:    "v1"
2026-12-23T06:02:46.9050303Z 
2026-12-23T06:02:46.9050657Z       27 |         const headers = r.headers();
2026-12-23T06:02:46.9051065Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T06:02:46.9051601Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T06:02:46.9052091Z          |                                                                    ^
2026-12-23T06:02:46.9052590Z       30 |         }
2026-12-23T06:02:46.9053049Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T06:02:46.9053544Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T06:02:46.9054106Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-V7NWyh/tests/api.spec.ts:29:68
2026-12-23T06:02:46.9054491Z 
2026-12-23T06:02:46.9054922Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T06:02:46.9055384Z 
2026-12-23T06:02:46.9055779Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:46.9056806Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T06:02:46.9057428Z     Usage:
2026-12-23T06:02:46.9057604Z 
2026-12-23T06:02:46.9058282Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T06:02:46.9058939Z 
2026-12-23T06:02:46.9059538Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:46.9060003Z 
2026-12-23T06:02:46.9060614Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T06:02:46.9061176Z 
2026-12-23T06:02:46.9061340Z     Error: API-STATUS
2026-12-23T06:02:46.9061571Z 
2026-12-23T06:02:46.9061852Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T06:02:46.9062232Z 
2026-12-23T06:02:46.9062506Z     Expected: 204
2026-12-23T06:02:46.9062898Z     Received: 200
2026-12-23T06:02:46.9063122Z 
2026-12-23T06:02:46.9063456Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T06:02:46.9063991Z       24 |         }
2026-12-23T06:02:46.9064559Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T06:02:46.9065192Z          |                                          ^
2026-12-23T06:02:46.9066167Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T06:02:46.9066996Z       27 |         const headers = r.headers();
2026-12-23T06:02:46.9067574Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T06:02:46.9068473Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-V7NWyh/tests/api.spec.ts:25:42
2026-12-23T06:02:46.9069115Z 
2026-12-23T06:02:46.9069850Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T06:02:46.9070500Z 
2026-12-23T06:02:46.9071220Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:46.9072287Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T06:02:46.9073022Z     Usage:
2026-12-23T06:02:46.9073202Z 
2026-12-23T06:02:46.9073876Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T06:02:46.9074486Z 
2026-12-23T06:02:46.9075051Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:46.9075509Z 
2026-12-23T06:02:46.9076120Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T06:02:46.9076679Z 
2026-12-23T06:02:46.9076852Z     Error: API-JSON-PARSE
2026-12-23T06:02:46.9077092Z 
2026-12-23T06:02:46.9077512Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T06:02:46.9078676Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T06:02:46.9079801Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T06:02:46.9080560Z          |                                                           ^
2026-12-23T06:02:46.9081394Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T06:02:46.9082206Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T06:02:46.9082953Z       38 |             const value=field(body,check.path);
2026-12-23T06:02:46.9083910Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-V7NWyh/tests/api.spec.ts:35:59
2026-12-23T06:02:46.9085168Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-V7NWyh/tests/api.spec.ts:35:24
2026-12-23T06:02:46.9085854Z 
2026-12-23T06:02:46.9086658Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T06:02:46.9087410Z 
2026-12-23T06:02:46.9088143Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:46.9089296Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T06:02:46.9090003Z     Usage:
2026-12-23T06:02:46.9090195Z 
2026-12-23T06:02:46.9090990Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T06:02:46.9091714Z 
2026-12-23T06:02:46.9092456Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:46.9092980Z 
2026-12-23T06:02:46.9093686Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T06:02:46.9094324Z 
2026-12-23T06:02:46.9094495Z     Error: API-STATUS
2026-12-23T06:02:46.9094747Z 
2026-12-23T06:02:46.9095087Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T06:02:46.9095526Z 
2026-12-23T06:02:46.9095703Z     Expected: 404
2026-12-23T06:02:46.9096107Z     Received: 403
2026-12-23T06:02:46.9096364Z 
2026-12-23T06:02:46.9096702Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T06:02:46.9097188Z       24 |         }
2026-12-23T06:02:46.9097740Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T06:02:46.9098377Z          |                                          ^
2026-12-23T06:02:46.9099351Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T06:02:46.9100199Z       27 |         const headers = r.headers();
2026-12-23T06:02:46.9100859Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T06:02:46.9101818Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-V7NWyh/tests/api.spec.ts:25:42
2026-12-23T06:02:46.9102571Z 
2026-12-23T06:02:46.9103473Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T06:02:46.9104126Z 
2026-12-23T06:02:46.9104780Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:46.9105869Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T06:02:46.9106549Z     Usage:
2026-12-23T06:02:46.9106720Z 
2026-12-23T06:02:46.9107469Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T06:02:46.9108141Z 
2026-12-23T06:02:46.9108685Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:46.9109132Z 
2026-12-23T06:02:46.9109784Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T06:02:46.9110439Z 
2026-12-23T06:02:46.9110668Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T06:02:46.9110983Z 
2026-12-23T06:02:46.9111269Z     expect(received).toHaveLength(expected)
2026-12-23T06:02:46.9111634Z 
2026-12-23T06:02:46.9111814Z     Expected length: 1
2026-12-23T06:02:46.9112471Z     Received length: 2
2026-12-23T06:02:46.9113231Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T06:02:46.9113825Z 
2026-12-23T06:02:46.9114076Z       40 |         const body=await r.json();
2026-12-23T06:02:46.9114790Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T06:02:46.9115714Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T06:02:46.9116511Z          |                                                   ^
2026-12-23T06:02:46.9117726Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T06:02:46.9118762Z       44 |       });
2026-12-23T06:02:46.9119133Z       45 |     }
2026-12-23T06:02:46.9120019Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-V7NWyh/tests/sandbox.spec.ts:42:51
2026-12-23T06:02:46.9120746Z 
2026-12-23T06:02:46.9121532Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T06:02:46.9122986Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T06:02:46.9124097Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:46.9124537Z 
2026-12-23T06:02:46.9125151Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T06:02:46.9126373Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T06:02:46.9127664Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:46.9128187Z 
2026-12-23T06:02:46.9129130Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T06:02:46.9129782Z 
2026-12-23T06:02:46.9130376Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:46.9131625Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T06:02:46.9132515Z     Usage:
2026-12-23T06:02:46.9132698Z 
2026-12-23T06:02:46.9133511Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T06:02:46.9134246Z 
2026-12-23T06:02:46.9134839Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:46.9135322Z 
2026-12-23T06:02:46.9136046Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T06:02:46.9136629Z 
2026-12-23T06:02:46.9136834Z     Error: CRM-RECEIPT-MISSING
2026-12-23T06:02:46.9137132Z 
2026-12-23T06:02:46.9137438Z     expect(received).toEqual(expected) // deep equality
2026-12-23T06:02:46.9137809Z 
2026-12-23T06:02:46.9137967Z     - Expected  - 6
2026-12-23T06:02:46.9138473Z     + Received  + 1
2026-12-23T06:02:46.9138683Z 
2026-12-23T06:02:46.9138831Z     - Array [
2026-12-23T06:02:46.9139159Z     -   Object {
2026-12-23T06:02:46.9139564Z     -     "email": "qa@example.invalid",
2026-12-23T06:02:46.9140126Z     -     "message": "Synthetic QA fixture message",
2026-12-23T06:02:46.9140613Z     -   },
2026-12-23T06:02:46.9140938Z     - ]
2026-12-23T06:02:46.9141246Z     + Array []
2026-12-23T06:02:46.9141446Z 
2026-12-23T06:02:46.9141767Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T06:02:46.9142523Z       72 |       const body=await r.json();
2026-12-23T06:02:46.9143693Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T06:02:46.9144824Z          |                                                   ^
2026-12-23T06:02:46.9145257Z       74 |     });
2026-12-23T06:02:46.9145565Z       75 |   });
2026-12-23T06:02:46.9145886Z       76 | }
2026-12-23T06:02:46.9146591Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-V7NWyh/tests/sandbox.spec.ts:73:51
2026-12-23T06:02:46.9147228Z 
2026-12-23T06:02:46.9147974Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T06:02:46.9149268Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T06:02:46.9150524Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:46.9150962Z 
2026-12-23T06:02:46.9151556Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T06:02:46.9152753Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T06:02:46.9153999Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:46.9154520Z 
2026-12-23T06:02:46.9155301Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T06:02:46.9156003Z 
2026-12-23T06:02:46.9156599Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:46.9157651Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T06:02:46.9158395Z     Usage:
2026-12-23T06:02:46.9158603Z 
2026-12-23T06:02:46.9159446Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T06:02:46.9160191Z 
2026-12-23T06:02:46.9160704Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:46.9161114Z 
2026-12-23T06:02:46.9161246Z   8 failed
2026-12-23T06:02:46.9162018Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T06:02:46.9163482Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T06:02:46.9164783Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T06:02:46.9165745Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T06:02:46.9166428Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T06:02:46.9167111Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T06:02:46.9167820Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T06:02:46.9168567Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T06:02:46.9169011Z   8 passed (4.6s)
2026-12-23T06:02:47.4531578Z 
2026-12-23T06:02:47.4548677Z Running 16 tests using 2 workers
2026-12-23T06:02:47.4549415Z 
2026-12-23T06:02:47.9775413Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (61ms)
2026-12-23T06:02:47.9801853Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (50ms)
2026-12-23T06:02:48.0129709Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (25ms)
2026-12-23T06:02:48.0454586Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (25ms)
2026-12-23T06:02:48.0694047Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (13ms)
2026-12-23T06:02:48.0714273Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (61ms)
2026-12-23T06:02:48.0913366Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (17ms)
2026-12-23T06:02:48.1121515Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (16ms)
2026-12-23T06:02:48.5548677Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (355ms)
2026-12-23T06:02:48.7502710Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (42ms)
2026-12-23T06:02:48.9369563Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (373ms)
2026-12-23T06:02:49.2802567Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (442ms)
2026-12-23T06:02:49.4044287Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (454ms)
2026-12-23T06:02:49.7158147Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (428ms)
2026-12-23T06:02:49.8840721Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (476ms)
2026-12-23T06:02:49.9971153Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (277ms)
2026-12-23T06:02:50.0534757Z 
2026-12-23T06:02:50.0539431Z 
2026-12-23T06:02:50.0548476Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T06:02:50.0549603Z 
2026-12-23T06:02:50.0549812Z     Error: API-VALUE items
2026-12-23T06:02:50.0550104Z 
2026-12-23T06:02:50.0550397Z     expect(received).toEqual(expected) // deep equality
2026-12-23T06:02:50.0550787Z 
2026-12-23T06:02:50.0550947Z     - Expected  - 1
2026-12-23T06:02:50.0551310Z     + Received  + 1
2026-12-23T06:02:50.0551526Z 
2026-12-23T06:02:50.0551677Z       Array [
2026-12-23T06:02:50.0552015Z         Object {
2026-12-23T06:02:50.0552516Z           "page": 2,
2026-12-23T06:02:50.0552929Z     -     "sku": "T44",
2026-12-23T06:02:50.0553314Z     +     "sku": "T43",
2026-12-23T06:02:50.0553684Z         },
2026-12-23T06:02:50.0554014Z       ]
2026-12-23T06:02:50.0554200Z 
2026-12-23T06:02:50.0554475Z       38 |             const value=field(body,check.path);
2026-12-23T06:02:50.0555716Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T06:02:50.0557221Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T06:02:50.0558287Z          |                                                                                             ^
2026-12-23T06:02:50.0558842Z       41 |           }
2026-12-23T06:02:50.0559171Z       42 |         }
2026-12-23T06:02:50.0560415Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T06:02:50.0562136Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-V7NWyh/tests/api.spec.ts:40:93
2026-12-23T06:02:50.0562876Z 
2026-12-23T06:02:50.0563845Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T06:02:50.0564614Z 
2026-12-23T06:02:50.0565331Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:02:50.0566532Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:02:50.0567243Z     Usage:
2026-12-23T06:02:50.0567439Z 
2026-12-23T06:02:50.0568251Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:02:50.0568988Z 
2026-12-23T06:02:50.0569596Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:02:50.0570089Z 
2026-12-23T06:02:50.0570238Z   1 failed
2026-12-23T06:02:50.0571105Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T06:02:50.0571871Z   15 passed (2.6s)
2026-12-23T06:02:50.0661679Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T06:02:50.0773709Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T06:02:50.0774234Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T06:02:50.0795520Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:50.0795802Z ##[endgroup]
2026-12-23T06:02:50.1225813Z TAP version 13
2026-12-23T06:02:50.1614157Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T06:02:50.1618597Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T06:02:50.1619103Z   ---
2026-12-23T06:02:50.1619956Z   duration_ms: 0.985931
2026-12-23T06:02:50.1620386Z   type: 'test'
2026-12-23T06:02:50.1620754Z   ...
2026-12-23T06:02:50.1621449Z # Subtest: API-VALUE price
2026-12-23T06:02:50.1627237Z ok 2 - API-VALUE price
2026-12-23T06:02:50.1633672Z   ---
2026-12-23T06:02:50.1634100Z   duration_ms: 0.368768
2026-12-23T06:02:50.1643767Z   type: 'test'
2026-12-23T06:02:50.1644344Z   ...
2026-12-23T06:02:50.1645009Z # Subtest: ECONNREFUSED
2026-12-23T06:02:50.1645782Z ok 3 - ECONNREFUSED
2026-12-23T06:02:50.1646488Z   ---
2026-12-23T06:02:50.1647019Z   duration_ms: 0.097166
2026-12-23T06:02:50.1648051Z   type: 'test'
2026-12-23T06:02:50.1648542Z   ...
2026-12-23T06:02:50.1649143Z # Subtest: strict mode violation
2026-12-23T06:02:50.1649795Z ok 4 - strict mode violation
2026-12-23T06:02:50.1650381Z   ---
2026-12-23T06:02:50.1650864Z   duration_ms: 0.832686
2026-12-23T06:02:50.1651398Z   type: 'test'
2026-12-23T06:02:50.1651898Z   ...
2026-12-23T06:02:50.1652570Z # Subtest: arbitrary failure
2026-12-23T06:02:50.1653236Z ok 5 - arbitrary failure
2026-12-23T06:02:50.1653776Z   ---
2026-12-23T06:02:50.1654268Z   duration_ms: 0.272081
2026-12-23T06:02:50.1654815Z   type: 'test'
2026-12-23T06:02:50.1655304Z   ...
2026-12-23T06:02:50.1655944Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T06:02:50.1656766Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T06:02:50.1657411Z   ---
2026-12-23T06:02:50.1657882Z   duration_ms: 0.129005
2026-12-23T06:02:50.1658423Z   type: 'test'
2026-12-23T06:02:50.1658907Z   ...
2026-12-23T06:02:50.1659817Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T06:02:50.1661078Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T06:02:50.1661907Z   ---
2026-12-23T06:02:50.1662579Z   duration_ms: 0.945287
2026-12-23T06:02:50.1663156Z   type: 'test'
2026-12-23T06:02:50.1663615Z   ...
2026-12-23T06:02:50.1728458Z 1..7
2026-12-23T06:02:50.1728835Z # tests 7
2026-12-23T06:02:50.1729196Z # suites 0
2026-12-23T06:02:50.1729881Z # pass 7
2026-12-23T06:02:50.1730224Z # fail 0
2026-12-23T06:02:50.1730511Z # cancelled 0
2026-12-23T06:02:50.1730812Z # skipped 0
2026-12-23T06:02:50.1731068Z # todo 0
2026-12-23T06:02:50.1731418Z # duration_ms 60.890691
2026-12-23T06:02:50.1796304Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T06:02:50.1796833Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T06:02:50.1818602Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:50.1818877Z ##[endgroup]
2026-12-23T06:02:50.2229830Z TAP version 13
2026-12-23T06:02:50.7794811Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T06:02:50.7806361Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T06:02:50.7807310Z   ---
2026-12-23T06:02:50.7808014Z   duration_ms: 155.685117
2026-12-23T06:02:50.7808344Z   type: 'test'
2026-12-23T06:02:50.7808571Z   ...
2026-12-23T06:02:50.9072994Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T06:02:50.9074580Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T06:02:50.9075356Z   ---
2026-12-23T06:02:50.9075705Z   duration_ms: 128.282075
2026-12-23T06:02:50.9076078Z   type: 'test'
2026-12-23T06:02:50.9076419Z   ...
2026-12-23T06:02:51.0473756Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T06:02:51.0474995Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T06:02:51.0490309Z   ---
2026-12-23T06:02:51.0490620Z   duration_ms: 139.817166
2026-12-23T06:02:51.0490911Z   type: 'test'
2026-12-23T06:02:51.0491154Z   ...
2026-12-23T06:02:51.1675164Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T06:02:51.1676470Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T06:02:51.1677248Z   ---
2026-12-23T06:02:51.1677697Z   duration_ms: 120.517083
2026-12-23T06:02:51.1678201Z   type: 'test'
2026-12-23T06:02:51.1678641Z   ...
2026-12-23T06:02:51.2879388Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T06:02:51.2880263Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T06:02:51.2880808Z   ---
2026-12-23T06:02:51.2881119Z   duration_ms: 120.488781
2026-12-23T06:02:51.2881381Z   type: 'test'
2026-12-23T06:02:51.2881594Z   ...
2026-12-23T06:02:51.3037519Z 1..5
2026-12-23T06:02:51.3037932Z # tests 5
2026-12-23T06:02:51.3038278Z # suites 0
2026-12-23T06:02:51.3038633Z # pass 5
2026-12-23T06:02:51.3038978Z # fail 0
2026-12-23T06:02:51.3039336Z # cancelled 0
2026-12-23T06:02:51.3053634Z # skipped 0
2026-12-23T06:02:51.3053988Z # todo 0
2026-12-23T06:02:51.3054275Z # duration_ms 1091.413459
2026-12-23T06:02:51.3117016Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T06:02:51.3117899Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T06:02:51.3145559Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:51.3145853Z ##[endgroup]
2026-12-23T06:02:51.3559815Z TAP version 13
2026-12-23T06:02:51.7652143Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T06:02:51.7661418Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T06:02:51.7662136Z   ---
2026-12-23T06:02:51.7683239Z   duration_ms: 1.45133
2026-12-23T06:02:51.7688597Z   type: 'test'
2026-12-23T06:02:51.7688998Z   ...
2026-12-23T06:02:51.7743422Z # Subtest: rejects foreign run and site
2026-12-23T06:02:51.7744318Z ok 2 - rejects foreign run and site
2026-12-23T06:02:51.7773270Z   ---
2026-12-23T06:02:51.7802847Z   duration_ms: 0.311625
2026-12-23T06:02:51.7804343Z   type: 'test'
2026-12-23T06:02:51.7809756Z   ...
2026-12-23T06:02:51.7810685Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T06:02:51.7811799Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T06:02:51.7812536Z   ---
2026-12-23T06:02:51.7812902Z   duration_ms: 0.208569
2026-12-23T06:02:51.7813432Z   type: 'test'
2026-12-23T06:02:51.7813776Z   ...
2026-12-23T06:02:52.0475306Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T06:02:52.0485242Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T06:02:52.0486047Z   ---
2026-12-23T06:02:52.0486628Z   duration_ms: 292.167326
2026-12-23T06:02:52.0490432Z   type: 'test'
2026-12-23T06:02:52.0490864Z   ...
2026-12-23T06:02:52.0634275Z 1..4
2026-12-23T06:02:52.0635118Z # tests 4
2026-12-23T06:02:52.0635457Z # suites 0
2026-12-23T06:02:52.0635804Z # pass 4
2026-12-23T06:02:52.0636121Z # fail 0
2026-12-23T06:02:52.0636497Z # cancelled 0
2026-12-23T06:02:52.0636962Z # skipped 0
2026-12-23T06:02:52.0637319Z # todo 0
2026-12-23T06:02:52.0637811Z # duration_ms 718.141639
2026-12-23T06:02:52.0720056Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T06:02:52.0721042Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T06:02:52.0755646Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:52.0756119Z ##[endgroup]
2026-12-23T06:02:52.1235046Z TAP version 13
2026-12-23T06:02:53.1163864Z # Subtest: Chromium axe and keyboard clean
2026-12-23T06:02:53.1172926Z ok 1 - Chromium axe and keyboard clean
2026-12-23T06:02:53.1173691Z   ---
2026-12-23T06:02:53.1174096Z   duration_ms: 518.338708
2026-12-23T06:02:53.1174509Z   type: 'test'
2026-12-23T06:02:53.1185902Z   ...
2026-12-23T06:02:53.5789801Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T06:02:53.5790618Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T06:02:53.5793919Z   ---
2026-12-23T06:02:53.5794595Z   duration_ms: 463.00072
2026-12-23T06:02:53.5795286Z   type: 'test'
2026-12-23T06:02:53.5796027Z   ...
2026-12-23T06:02:53.5965993Z 1..2
2026-12-23T06:02:53.5966446Z # tests 2
2026-12-23T06:02:53.5966991Z # suites 0
2026-12-23T06:02:53.5967453Z # pass 2
2026-12-23T06:02:53.5967889Z # fail 0
2026-12-23T06:02:53.5968329Z # cancelled 0
2026-12-23T06:02:53.5968736Z # skipped 0
2026-12-23T06:02:53.5969190Z # todo 0
2026-12-23T06:02:53.5969607Z # duration_ms 1483.799084
2026-12-23T06:02:53.6040302Z ##[group]Run node --test scripts/check-competitive-performance.test.mjs
2026-12-23T06:02:53.6040865Z [36;1mnode --test scripts/check-competitive-performance.test.mjs[0m
2026-12-23T06:02:53.6062117Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:53.6062602Z ##[endgroup]
2026-12-23T06:02:53.6490326Z TAP version 13
2026-12-23T06:02:54.0589531Z # Subtest: lab median rejects invalid samples and detects regression
2026-12-23T06:02:54.0590860Z ok 1 - lab median rejects invalid samples and detects regression
2026-12-23T06:02:54.0591627Z   ---
2026-12-23T06:02:54.0592643Z   duration_ms: 1.429032
2026-12-23T06:02:54.0593201Z   type: 'test'
2026-12-23T06:02:54.0593661Z   ...
2026-12-23T06:02:55.1871489Z # Subtest: Chromium controlled latency on loopback fixture
2026-12-23T06:02:55.1873026Z ok 2 - Chromium controlled latency on loopback fixture
2026-12-23T06:02:55.1873879Z   ---
2026-12-23T06:02:55.1874742Z   duration_ms: 1142.747525
2026-12-23T06:02:55.1875217Z   type: 'test'
2026-12-23T06:02:55.1875624Z   ...
2026-12-23T06:02:55.2047814Z 1..2
2026-12-23T06:02:55.2048220Z # tests 2
2026-12-23T06:02:55.2048577Z # suites 0
2026-12-23T06:02:55.2048959Z # pass 2
2026-12-23T06:02:55.2049385Z # fail 0
2026-12-23T06:02:55.2050168Z # cancelled 0
2026-12-23T06:02:55.2050554Z # skipped 0
2026-12-23T06:02:55.2051023Z # todo 0
2026-12-23T06:02:55.2051554Z # duration_ms 1566.180656
2026-12-23T06:02:55.2120393Z ##[group]Run node --test scripts/check-competitive-visual.test.mjs
2026-12-23T06:02:55.2120915Z [36;1mnode --test scripts/check-competitive-visual.test.mjs[0m
2026-12-23T06:02:55.2143495Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:55.2143796Z ##[endgroup]
2026-12-23T06:02:55.2578628Z TAP version 13
2026-12-23T06:02:56.1561614Z # Subtest: guarded visual desktop
2026-12-23T06:02:56.1562749Z ok 1 - guarded visual desktop
2026-12-23T06:02:56.1563302Z   ---
2026-12-23T06:02:56.1563724Z   duration_ms: 495.649677
2026-12-23T06:02:56.1564191Z   type: 'test'
2026-12-23T06:02:56.1564602Z   ...
2026-12-23T06:02:56.5502331Z # Subtest: guarded visual mobile
2026-12-23T06:02:56.5511451Z ok 2 - guarded visual mobile
2026-12-23T06:02:56.5511919Z   ---
2026-12-23T06:02:56.5512277Z   duration_ms: 397.922929
2026-12-23T06:02:56.5512767Z   type: 'test'
2026-12-23T06:02:56.5513002Z   ...
2026-12-23T06:02:56.5660054Z 1..2
2026-12-23T06:02:56.5660623Z # tests 2
2026-12-23T06:02:56.5662176Z # suites 0
2026-12-23T06:02:56.5663479Z # pass 2
2026-12-23T06:02:56.5663816Z # fail 0
2026-12-23T06:02:56.5664224Z # cancelled 0
2026-12-23T06:02:56.5664595Z # skipped 0
2026-12-23T06:02:56.5665119Z # todo 0
2026-12-23T06:02:56.5666192Z # duration_ms 1318.67952
2026-12-23T06:02:56.5790122Z Post job cleanup.
2026-12-23T06:02:56.6971276Z (node:9431) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:02:56.6972708Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:02:56.7108461Z Post job cleanup.
2026-12-23T06:02:56.8005427Z [command]/usr/bin/git version
2026-12-23T06:02:56.8044708Z git version 2.56.1
2026-12-23T06:02:56.8081376Z Temporarily overriding HOME='/home/runner/work/_temp/b6917bf7-bc7a-4f82-9a55-754391bd5080' before making global git config changes
2026-12-23T06:02:56.8085309Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T06:02:56.8088718Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:02:56.8122588Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:02:56.8155482Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:02:56.8386625Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:02:56.8425176Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:02:56.8718556Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:02:56.8794363Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:02:56.9220767Z Cleaning up orphan processes
2026-12-23T06:02:56.9530284Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
