2026-12-23T04:57:50.7244051Z Current runner version: '2.338.2'
2026-12-23T04:57:50.7265127Z ##[group]Runner Image Provisioner
2026-12-23T04:57:50.7265714Z Hosted Compute Agent
2026-12-23T04:57:50.7266247Z Version: 20261207.648
2026-12-23T04:57:50.7266705Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T04:57:50.7267202Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T04:57:50.7267636Z Worker ID: {fb199bb5-8b91-4539-aebf-ffb2f6045830}
2026-12-23T04:57:50.7268080Z Region: northcentralus
2026-12-23T04:57:50.7268528Z Cloud: Azure
2026-12-23T04:57:50.7268876Z ##[endgroup]
2026-12-23T04:57:50.7269735Z ##[group]Operating System
2026-12-23T04:57:50.7270291Z Ubuntu
2026-12-23T04:57:50.7270628Z 26.04.1
2026-12-23T04:57:50.7271053Z LTS
2026-12-23T04:57:50.7271383Z ##[endgroup]
2026-12-23T04:57:50.7272056Z ##[group]Runner Image
2026-12-23T04:57:50.7272459Z Image: ubuntu-26.04
2026-12-23T04:57:50.7272820Z Version: 20261214.36.1
2026-12-23T04:57:50.7273696Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T04:57:50.7274620Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T04:57:50.7275223Z ##[endgroup]
2026-12-23T04:57:50.7275997Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T04:57:50.7277457Z Contents: read
2026-12-23T04:57:50.7277834Z Metadata: read
2026-12-23T04:57:50.7278243Z ##[endgroup]
2026-12-23T04:57:50.7279776Z Secret source: Actions
2026-12-23T04:57:50.7280676Z Cache mode: write
2026-12-23T04:57:50.7281140Z Prepare workflow directory
2026-12-23T04:57:50.7525531Z Prepare all required actions
2026-12-23T04:57:50.7575865Z Getting action download info
2026-12-23T04:57:51.0745067Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T04:57:51.1559908Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T04:57:51.2438456Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T04:57:51.4771851Z Complete job name: dashboard
2026-12-23T04:57:51.5412330Z ##[group]Run actions/checkout@v4
2026-12-23T04:57:51.5412794Z with:
2026-12-23T04:57:51.5413067Z   persist-credentials: false
2026-12-23T04:57:51.5413397Z   repository: babis96/QA-Workstation-
2026-12-23T04:57:51.5415766Z   token: ***
2026-12-23T04:57:51.5416029Z   ssh-strict: true
2026-12-23T04:57:51.5416301Z   ssh-user: git
2026-12-23T04:57:51.5416562Z   clean: true
2026-12-23T04:57:51.5416834Z   sparse-checkout-cone-mode: true
2026-12-23T04:57:51.5417151Z   fetch-depth: 1
2026-12-23T04:57:51.5417417Z   fetch-tags: false
2026-12-23T04:57:51.5417688Z   show-progress: true
2026-12-23T04:57:51.5417963Z   lfs: false
2026-12-23T04:57:51.5418217Z   submodules: false
2026-12-23T04:57:51.5418495Z   set-safe-directory: true
2026-12-23T04:57:51.5418806Z   allow-unsafe-pr-checkout: false
2026-12-23T04:57:51.5419189Z ##[endgroup]
2026-12-23T04:57:51.6238356Z Syncing repository: babis96/QA-Workstation-
2026-12-23T04:57:51.6240409Z ##[group]Getting Git version info
2026-12-23T04:57:51.6241243Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:57:51.6242379Z [command]/usr/bin/git version
2026-12-23T04:57:51.6242873Z git version 2.56.1
2026-12-23T04:57:51.6255888Z ##[endgroup]
2026-12-23T04:57:51.6268827Z Temporarily overriding HOME='/home/runner/work/_temp/af69bc60-a9c5-4c64-82c4-ee54cb75c1e4' before making global git config changes
2026-12-23T04:57:51.6270673Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:57:51.6273930Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:57:51.6336757Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:57:51.6340473Z ##[group]Initializing the repository
2026-12-23T04:57:51.6345138Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:57:51.6469248Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T04:57:51.6470967Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T04:57:51.6471899Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T04:57:51.6473082Z hint: call:
2026-12-23T04:57:51.6473477Z hint:
2026-12-23T04:57:51.6473992Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T04:57:51.6474607Z hint:
2026-12-23T04:57:51.6475164Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T04:57:51.6476057Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T04:57:51.6476793Z hint:
2026-12-23T04:57:51.6477196Z hint: 	git branch -m <name>
2026-12-23T04:57:51.6477668Z hint:
2026-12-23T04:57:51.6478249Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T04:57:51.6479343Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T04:57:51.6489121Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T04:57:51.6559089Z ##[endgroup]
2026-12-23T04:57:51.6559956Z ##[group]Disabling automatic garbage collection
2026-12-23T04:57:51.6562111Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T04:57:51.6600569Z ##[endgroup]
2026-12-23T04:57:51.6601296Z ##[group]Setting up auth
2026-12-23T04:57:51.6609339Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:57:51.6661806Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:57:51.7043605Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:57:51.7087420Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:57:51.7352239Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:57:51.7388834Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:57:51.7819397Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T04:57:51.7920058Z ##[endgroup]
2026-12-23T04:57:51.7920762Z ##[group]Fetching the repository
2026-12-23T04:57:51.7928321Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +ee105cdcb5c358e780e33e1861043eabf212fc2c:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:57:52.2219976Z From https://github.com/babis96/QA-Workstation-
2026-12-23T04:57:52.2222491Z  * [new ref]         ee105cdcb5c358e780e33e1861043eabf212fc2c -> origin/design/qa-competitive-advantage
2026-12-23T04:57:52.2224759Z ##[endgroup]
2026-12-23T04:57:52.2225577Z ##[group]Determining the checkout info
2026-12-23T04:57:52.2226449Z ##[endgroup]
2026-12-23T04:57:52.2227046Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T04:57:52.2299446Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T04:57:52.2338353Z ##[group]Checking out the ref
2026-12-23T04:57:52.2343953Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:57:52.2620736Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T04:57:52.2623331Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T04:57:52.2632306Z ##[endgroup]
2026-12-23T04:57:52.2680541Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T04:57:52.2707764Z ee105cdcb5c358e780e33e1861043eabf212fc2c
2026-12-23T04:57:52.2717878Z ##[group]Removing auth
2026-12-23T04:57:52.2721450Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:57:52.2753033Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:57:52.3005643Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:57:52.3029427Z http.https://github.com/.extraheader
2026-12-23T04:57:52.3037381Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T04:57:52.3069202Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:57:52.3314633Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:57:52.3345438Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:57:52.3583545Z ##[endgroup]
2026-12-23T04:57:52.3923329Z ##[group]Run actions/setup-node@v4
2026-12-23T04:57:52.3924052Z with:
2026-12-23T04:57:52.3924601Z   node-version: 22
2026-12-23T04:57:52.3925191Z   always-auth: false
2026-12-23T04:57:52.3925815Z   check-latest: false
2026-12-23T04:57:52.3931244Z   token: ***
2026-12-23T04:57:52.3931839Z ##[endgroup]
2026-12-23T04:57:52.5019343Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T04:57:52.5022562Z (node:2208) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:57:52.5025054Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:57:52.5027277Z ##[group]Environment details
2026-12-23T04:57:52.8184188Z node: v22.24.0
2026-12-23T04:57:52.8184623Z npm: 10.9.9
2026-12-23T04:57:52.8184899Z yarn: 1.22.22
2026-12-23T04:57:52.8185896Z ##[endgroup]
2026-12-23T04:57:52.8316211Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T04:57:52.8316660Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T04:57:52.8359368Z shell: /usr/bin/bash -e {0}
2026-12-23T04:57:52.8359599Z ##[endgroup]
2026-12-23T04:57:52.8775224Z TAP version 13
2026-12-23T04:57:53.0703580Z # Subtest: missing approval never reports coverage
2026-12-23T04:57:53.0705941Z ok 1 - missing approval never reports coverage
2026-12-23T04:57:53.0706948Z   ---
2026-12-23T04:57:53.0707307Z   duration_ms: 33.049282
2026-12-23T04:57:53.0707604Z   type: 'test'
2026-12-23T04:57:53.0707846Z   ...
2026-12-23T04:57:53.0709735Z # Subtest: approved scope retains missing requirements
2026-12-23T04:57:53.0711763Z ok 2 - approved scope retains missing requirements
2026-12-23T04:57:53.0712282Z   ---
2026-12-23T04:57:53.0712540Z   duration_ms: 33.290082
2026-12-23T04:57:53.0712948Z   type: 'test'
2026-12-23T04:57:53.0713296Z   ...
2026-12-23T04:57:53.0713695Z # Subtest: wrong run fails closed
2026-12-23T04:57:53.0715080Z ok 3 - wrong run fails closed
2026-12-23T04:57:53.0715796Z   ---
2026-12-23T04:57:53.0716045Z   duration_ms: 32.363737
2026-12-23T04:57:53.0716428Z   type: 'test'
2026-12-23T04:57:53.0716671Z   ...
2026-12-23T04:57:53.0717047Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:57:53.0717549Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:57:53.0722883Z   ---
2026-12-23T04:57:53.0723200Z   duration_ms: 31.916889
2026-12-23T04:57:53.0723520Z   type: 'test'
2026-12-23T04:57:53.0723766Z   ...
2026-12-23T04:57:53.0724050Z # Subtest: out of scope fails closed
2026-12-23T04:57:53.0724439Z ok 5 - out of scope fails closed
2026-12-23T04:57:53.0724714Z   ---
2026-12-23T04:57:53.0724944Z   duration_ms: 30.035719
2026-12-23T04:57:53.0725197Z   type: 'test'
2026-12-23T04:57:53.0725426Z   ...
2026-12-23T04:57:53.0782335Z 1..5
2026-12-23T04:57:53.0782699Z # tests 5
2026-12-23T04:57:53.0784275Z # suites 0
2026-12-23T04:57:53.0784481Z # pass 5
2026-12-23T04:57:53.0784633Z # fail 0
2026-12-23T04:57:53.0784788Z # cancelled 0
2026-12-23T04:57:53.0784962Z # skipped 0
2026-12-23T04:57:53.0785112Z # todo 0
2026-12-23T04:57:53.0785762Z # duration_ms 210.89278
2026-12-23T04:57:53.0922626Z ##[group]Run npm ci --ignore-scripts
2026-12-23T04:57:53.0922913Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T04:57:53.0965849Z shell: /usr/bin/bash -e {0}
2026-12-23T04:57:53.0966625Z ##[endgroup]
2026-12-23T04:57:53.8161471Z 
2026-12-23T04:57:53.8162354Z added 5 packages, and audited 6 packages in 665ms
2026-12-23T04:57:53.8166354Z 
2026-12-23T04:57:53.8517537Z found 0 vulnerabilities
2026-12-23T04:57:53.8547254Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T04:57:53.8547576Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T04:57:53.8582377Z shell: /usr/bin/bash -e {0}
2026-12-23T04:57:53.8582539Z ##[endgroup]
2026-12-23T04:57:54.3645572Z Installing dependencies...
2026-12-23T04:57:54.3715259Z Switching to root user to install dependencies...
2026-12-23T04:57:54.4723556Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:57:54.5038473Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T04:57:54.5255989Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T04:57:54.5363414Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T04:57:54.5389529Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T04:57:54.5407792Z Get:8 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T04:57:54.5432355Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T04:57:54.5452796Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T04:57:54.5683899Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T04:57:54.5770459Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T04:57:54.5773369Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T04:57:54.5833121Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T04:57:54.5876353Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T04:57:54.5930556Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T04:57:54.5944952Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T04:57:54.5952475Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T04:57:54.5963830Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T04:57:54.6000929Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T04:57:54.6449207Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T04:57:54.6482443Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T04:57:54.6494762Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T04:57:54.6511961Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T04:57:54.6544198Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T04:57:57.1694625Z Fetched 6229 kB in 0s (13.8 MB/s)
2026-12-23T04:57:57.7584115Z Reading package lists...
2026-12-23T04:57:57.7862362Z Reading package lists...
2026-12-23T04:57:58.0079473Z Building dependency tree...
2026-12-23T04:57:58.0085947Z Reading state information...
2026-12-23T04:57:58.0460359Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T04:57:58.0460853Z libasound2t64 set to manually installed.
2026-12-23T04:57:58.0461211Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:57:58.0461503Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T04:57:58.0461770Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:57:58.0462024Z libatk1.0-0t64 set to manually installed.
2026-12-23T04:57:58.0462287Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:57:58.0463179Z libatspi2.0-0t64 set to manually installed.
2026-12-23T04:57:58.0463417Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T04:57:58.0463645Z libcairo2 set to manually installed.
2026-12-23T04:57:58.0463912Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T04:57:58.0464167Z libcups2t64 set to manually installed.
2026-12-23T04:57:58.0464435Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T04:57:58.0464667Z libdbus-1-3 set to manually installed.
2026-12-23T04:57:58.0464937Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T04:57:58.0465174Z libdrm2 set to manually installed.
2026-12-23T04:57:58.0465423Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T04:57:58.0465666Z libgbm1 set to manually installed.
2026-12-23T04:57:58.0465911Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T04:57:58.0466190Z libglib2.0-0t64 set to manually installed.
2026-12-23T04:57:58.0466455Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T04:57:58.0466731Z libnspr4 set to manually installed.
2026-12-23T04:57:58.0466964Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T04:57:58.0467205Z libnss3 set to manually installed.
2026-12-23T04:57:58.0467457Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T04:57:58.0467678Z libx11-6 set to manually installed.
2026-12-23T04:57:58.0467901Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T04:57:58.0468260Z libxcb1 set to manually installed.
2026-12-23T04:57:58.0468502Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T04:57:58.0468755Z libxcomposite1 set to manually installed.
2026-12-23T04:57:58.0468987Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T04:57:58.0469213Z libxdamage1 set to manually installed.
2026-12-23T04:57:58.0469459Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T04:57:58.0469720Z libxext6 set to manually installed.
2026-12-23T04:57:58.0469954Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T04:57:58.0470397Z libxfixes3 set to manually installed.
2026-12-23T04:57:58.0470628Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T04:57:58.0470857Z libxkbcommon0 set to manually installed.
2026-12-23T04:57:58.0471091Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T04:57:58.0471313Z libxrandr2 set to manually installed.
2026-12-23T04:57:58.0471551Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T04:57:58.0471843Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T04:57:58.0472147Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T04:57:58.0472408Z libfontconfig1 set to manually installed.
2026-12-23T04:57:58.0472673Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T04:57:58.0472945Z libfreetype6 set to manually installed.
2026-12-23T04:57:58.0473210Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T04:57:58.0473465Z fonts-liberation set to manually installed.
2026-12-23T04:57:58.1043906Z Solving dependencies...
2026-12-23T04:57:58.2116167Z The following additional packages will be installed:
2026-12-23T04:57:58.2122489Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T04:57:58.2132627Z Recommended packages:
2026-12-23T04:57:58.2132867Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T04:57:58.2369429Z The following NEW packages will be installed:
2026-12-23T04:57:58.2369783Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T04:57:58.2381540Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T04:57:58.2381902Z   xfonts-utils
2026-12-23T04:57:58.2391855Z The following packages will be upgraded:
2026-12-23T04:57:58.2398631Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T04:57:58.2630820Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:57:58.2631156Z Need to get 22.2 MB of archives.
2026-12-23T04:57:58.2631415Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T04:57:58.2631727Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:57:58.2973056Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T04:57:58.3157638Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T04:57:58.3471381Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T04:57:58.3486635Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T04:57:58.3648015Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T04:57:58.4876064Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T04:57:58.4888077Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T04:57:58.4901557Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T04:57:58.4923032Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T04:57:58.4972489Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T04:57:58.4986779Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T04:57:58.5020666Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T04:57:58.7698912Z Fetched 22.2 MB in 0s (87.3 MB/s)
2026-12-23T04:57:58.7893534Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T04:57:58.8101665Z (Reading database ... 
2026-12-23T04:57:58.8101950Z (Reading database ... 5%
2026-12-23T04:57:58.8102174Z (Reading database ... 10%
2026-12-23T04:57:58.8102329Z (Reading database ... 15%
2026-12-23T04:57:58.8102489Z (Reading database ... 20%
2026-12-23T04:57:58.8102633Z (Reading database ... 25%
2026-12-23T04:57:58.8102777Z (Reading database ... 30%
2026-12-23T04:57:58.8102923Z (Reading database ... 35%
2026-12-23T04:57:58.8103067Z (Reading database ... 40%
2026-12-23T04:57:58.8103211Z (Reading database ... 45%
2026-12-23T04:57:58.8103445Z (Reading database ... 50%
2026-12-23T04:57:58.8931390Z (Reading database ... 55%
2026-12-23T04:57:58.9509722Z (Reading database ... 60%
2026-12-23T04:57:59.0016225Z (Reading database ... 65%
2026-12-23T04:57:59.0242341Z (Reading database ... 70%
2026-12-23T04:57:59.0469411Z (Reading database ... 75%
2026-12-23T04:57:59.1538865Z (Reading database ... 80%
2026-12-23T04:57:59.3345454Z (Reading database ... 85%
2026-12-23T04:57:59.4967650Z (Reading database ... 90%
2026-12-23T04:57:59.6915499Z (Reading database ... 95%
2026-12-23T04:57:59.6916171Z (Reading database ... 100%
2026-12-23T04:57:59.6916442Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T04:57:59.6955750Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T04:57:59.7055133Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:57:59.8098393Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T04:57:59.8214226Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T04:57:59.8222349Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:57:59.9084778Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T04:57:59.9199161Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T04:57:59.9206545Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:57:59.9424960Z Selecting previously unselected package fonts-unifont.
2026-12-23T04:57:59.9540457Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T04:57:59.9546996Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:58:00.1488548Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T04:58:00.1604318Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T04:58:00.1734332Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:58:00.3376100Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:58:00.3408479Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:58:00.3944471Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:58:00.3966056Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:58:00.4405098Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:58:00.4428051Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:58:00.4746726Z Selecting previously unselected package xfonts-encodings.
2026-12-23T04:58:00.4864350Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T04:58:00.4872293Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:58:00.5152127Z Selecting previously unselected package xfonts-utils.
2026-12-23T04:58:00.5269409Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T04:58:00.5277724Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:58:00.5615443Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T04:58:00.5733780Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T04:58:00.5742597Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:58:00.6097182Z Selecting previously unselected package xfonts-scalable.
2026-12-23T04:58:00.6239802Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T04:58:00.6257542Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:58:00.6900562Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:58:00.6926015Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:58:00.7074000Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:58:00.7093235Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:58:00.7112077Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:58:00.7129808Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:58:00.7321551Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T04:58:00.7336635Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:58:00.7354707Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:58:00.7373847Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:58:00.7391651Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:58:00.7445839Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:58:00.7847869Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:58:00.8214692Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:58:00.9938503Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:58:00.9960598Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:58:00.9973828Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:58:01.5469899Z 
2026-12-23T04:58:01.5470741Z Running kernel seems to be up-to-date.
2026-12-23T04:58:01.5471018Z 
2026-12-23T04:58:01.5471508Z Restarting services...
2026-12-23T04:58:01.5551445Z 
2026-12-23T04:58:01.5551894Z Service restarts being deferred:
2026-12-23T04:58:01.5553981Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:58:01.5554290Z 
2026-12-23T04:58:01.5554933Z No containers need to be restarted.
2026-12-23T04:58:01.5555180Z 
2026-12-23T04:58:01.5555549Z No user sessions are running outdated binaries.
2026-12-23T04:58:01.5555678Z 
2026-12-23T04:58:02.4018179Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:58:02.4038734Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T04:58:02.7403332Z |                                                                                |   0% of 207.9 MiB
2026-12-23T04:58:02.8769376Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T04:58:02.9983613Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T04:58:03.1149614Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T04:58:03.2055730Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T04:58:03.2981923Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T04:58:03.4024830Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T04:58:03.5035848Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T04:58:03.7043113Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T04:58:03.8182092Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T04:58:03.9232154Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T04:58:05.7723637Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T04:58:05.7726474Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T04:58:06.0285873Z |                                                                                |   0% of 2.2 MiB
2026-12-23T04:58:06.0335275Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T04:58:06.0346815Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T04:58:06.0359286Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T04:58:06.0370732Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T04:58:06.0378008Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T04:58:06.0386402Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T04:58:06.0391074Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T04:58:06.0398014Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T04:58:06.0403346Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T04:58:06.0409531Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T04:58:06.0857968Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T04:58:06.0859323Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T04:58:06.3964937Z |                                                                                |   0% of 131.6 MiB
2026-12-23T04:58:06.5297513Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T04:58:06.6166883Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T04:58:06.6934720Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T04:58:06.7771082Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T04:58:06.8851867Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T04:58:06.9900920Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T04:58:07.0851912Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T04:58:07.2677679Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T04:58:07.3626198Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T04:58:07.4689387Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T04:58:08.8563899Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T04:58:08.9360928Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T04:58:08.9361247Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T04:58:08.9394497Z shell: /usr/bin/bash -e {0}
2026-12-23T04:58:08.9394669Z ##[endgroup]
2026-12-23T04:58:09.0532526Z Reading package lists...
2026-12-23T04:58:09.2156165Z Building dependency tree...
2026-12-23T04:58:09.2162653Z Reading state information...
2026-12-23T04:58:09.3144045Z Solving dependencies...
2026-12-23T04:58:09.3931641Z The following additional packages will be installed:
2026-12-23T04:58:09.3937904Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T04:58:09.3945240Z Suggested packages:
2026-12-23T04:58:09.3945636Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T04:58:09.3946061Z   fonts-arphic-uming fonts-nanum
2026-12-23T04:58:09.4118192Z The following NEW packages will be installed:
2026-12-23T04:58:09.4124214Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T04:58:09.4316287Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:58:09.4316601Z Need to get 3607 kB of archives.
2026-12-23T04:58:09.4316866Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T04:58:09.4317170Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:58:09.4710370Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T04:58:09.5175273Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T04:58:09.5372794Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T04:58:09.5571996Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T04:58:09.8270720Z Fetched 3607 kB in 0s (23.1 MB/s)
2026-12-23T04:58:10.1774846Z Selecting previously unselected package poppler-data.
2026-12-23T04:58:10.1824697Z (Reading database ... 
2026-12-23T04:58:10.1825322Z (Reading database ... 5%
2026-12-23T04:58:10.1825832Z (Reading database ... 10%
2026-12-23T04:58:10.1826165Z (Reading database ... 15%
2026-12-23T04:58:10.1826488Z (Reading database ... 20%
2026-12-23T04:58:10.1826821Z (Reading database ... 25%
2026-12-23T04:58:10.1827140Z (Reading database ... 30%
2026-12-23T04:58:10.1827455Z (Reading database ... 35%
2026-12-23T04:58:10.1827802Z (Reading database ... 40%
2026-12-23T04:58:10.1828146Z (Reading database ... 45%
2026-12-23T04:58:10.1828487Z (Reading database ... 50%
2026-12-23T04:58:10.1851739Z (Reading database ... 55%
2026-12-23T04:58:10.1943402Z (Reading database ... 60%
2026-12-23T04:58:10.1961980Z (Reading database ... 65%
2026-12-23T04:58:10.1978049Z (Reading database ... 70%
2026-12-23T04:58:10.1995515Z (Reading database ... 75%
2026-12-23T04:58:10.2042758Z (Reading database ... 80%
2026-12-23T04:58:10.2172432Z (Reading database ... 85%
2026-12-23T04:58:10.2364442Z (Reading database ... 90%
2026-12-23T04:58:10.2465408Z (Reading database ... 95%
2026-12-23T04:58:10.2465710Z (Reading database ... 100%
2026-12-23T04:58:10.2466115Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T04:58:10.2507948Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T04:58:10.2518468Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T04:58:10.3899823Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T04:58:10.4019442Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T04:58:10.4033696Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:58:10.4289125Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T04:58:10.4405364Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:58:10.4412595Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:58:10.4934208Z Selecting previously unselected package poppler-utils.
2026-12-23T04:58:10.5055972Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:58:10.5064853Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:58:10.5535973Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:58:10.5556933Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T04:58:10.5616895Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:58:10.5634044Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:58:10.5653650Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:58:10.5763249Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:58:10.5778423Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:58:10.5790694Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:58:11.0387658Z 
2026-12-23T04:58:11.0388403Z Running kernel seems to be up-to-date.
2026-12-23T04:58:11.0388699Z 
2026-12-23T04:58:11.0388814Z Restarting services...
2026-12-23T04:58:11.0463517Z 
2026-12-23T04:58:11.0464318Z Service restarts being deferred:
2026-12-23T04:58:11.0464612Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:58:11.0464889Z 
2026-12-23T04:58:11.0465051Z No containers need to be restarted.
2026-12-23T04:58:11.0465180Z 
2026-12-23T04:58:11.0465294Z No user sessions are running outdated binaries.
2026-12-23T04:58:11.0465425Z 
2026-12-23T04:58:11.0465596Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:58:11.8811997Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T04:58:11.8812365Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T04:58:11.8844869Z shell: /usr/bin/bash -e {0}
2026-12-23T04:58:11.8845020Z env:
2026-12-23T04:58:11.8845183Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T04:58:11.8845387Z ##[endgroup]
2026-12-23T04:58:11.9199381Z TAP version 13
2026-12-23T04:58:12.5091821Z # Subtest: Chromium renders approved coverage
2026-12-23T04:58:12.5095701Z ok 1 - Chromium renders approved coverage
2026-12-23T04:58:12.5096131Z   ---
2026-12-23T04:58:12.5096360Z   duration_ms: 278.974252
2026-12-23T04:58:12.5096663Z   type: 'test'
2026-12-23T04:58:12.5096881Z   ...
2026-12-23T04:58:12.7723246Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:58:12.7724832Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:58:12.7730003Z   ---
2026-12-23T04:58:12.7731226Z   duration_ms: 200.74337
2026-12-23T04:58:12.7731460Z   type: 'test'
2026-12-23T04:58:12.7731674Z   ...
2026-12-23T04:58:12.7731957Z # Subtest: financial report rejects foreign site
2026-12-23T04:58:12.7732372Z ok 3 - financial report rejects foreign site
2026-12-23T04:58:12.7732659Z   ---
2026-12-23T04:58:12.7732840Z   duration_ms: 31.017413
2026-12-23T04:58:12.7733046Z   type: 'test'
2026-12-23T04:58:12.7733224Z   ...
2026-12-23T04:58:14.2795513Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T04:58:14.2796160Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T04:58:14.2798320Z   ---
2026-12-23T04:58:14.2798483Z   duration_ms: 719.517019
2026-12-23T04:58:14.2798640Z   type: 'test'
2026-12-23T04:58:14.2799620Z   ...
2026-12-23T04:58:14.2799998Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:58:14.2800841Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:58:14.2801266Z   ---
2026-12-23T04:58:14.2801466Z   duration_ms: 818.736195
2026-12-23T04:58:14.2801767Z   type: 'test'
2026-12-23T04:58:14.2803002Z   ...
2026-12-23T04:58:15.1854355Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:58:15.1855120Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:58:15.1855489Z   ---
2026-12-23T04:58:15.1856157Z   duration_ms: 876.227671
2026-12-23T04:58:15.1856378Z   type: 'test'
2026-12-23T04:58:15.1856569Z   ...
2026-12-23T04:58:15.1856916Z # Subtest: evidence report rejects foreign scope
2026-12-23T04:58:15.1857311Z ok 7 - evidence report rejects foreign scope
2026-12-23T04:58:15.1857604Z   ---
2026-12-23T04:58:15.1857801Z   duration_ms: 30.532111
2026-12-23T04:58:15.1858020Z   type: 'test'
2026-12-23T04:58:15.1858198Z   ...
2026-12-23T04:58:16.4923500Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T04:58:16.4924206Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T04:58:16.4924725Z   ---
2026-12-23T04:58:16.4924975Z   duration_ms: 640.498899
2026-12-23T04:58:16.4925208Z   type: 'test'
2026-12-23T04:58:16.4925504Z   ...
2026-12-23T04:58:16.4925927Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T04:58:16.4926647Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T04:58:16.4927378Z   ---
2026-12-23T04:58:16.4927810Z   duration_ms: 697.74518
2026-12-23T04:58:16.4928368Z   type: 'test'
2026-12-23T04:58:16.4928813Z   ...
2026-12-23T04:58:16.5102129Z 1..9
2026-12-23T04:58:16.5102334Z # tests 9
2026-12-23T04:58:16.5102927Z # suites 0
2026-12-23T04:58:16.5103166Z # pass 9
2026-12-23T04:58:16.5103358Z # fail 0
2026-12-23T04:58:16.5103557Z # cancelled 0
2026-12-23T04:58:16.5103770Z # skipped 0
2026-12-23T04:58:16.5103950Z # todo 0
2026-12-23T04:58:16.5104159Z # duration_ms 4598.437566
2026-12-23T04:58:16.5208287Z ##[group]Run actions/upload-artifact@v4
2026-12-23T04:58:16.5208458Z with:
2026-12-23T04:58:16.5208599Z   name: synthetic-financial-visual-proof
2026-12-23T04:58:16.5208780Z   path: /tmp/competitive-financial*
2026-12-23T04:58:16.5208954Z   retention-days: 1
2026-12-23T04:58:16.5209087Z   if-no-files-found: error
2026-12-23T04:58:16.5209232Z   compression-level: 6
2026-12-23T04:58:16.5209362Z   overwrite: false
2026-12-23T04:58:16.5209491Z   include-hidden-files: false
2026-12-23T04:58:16.5209644Z ##[endgroup]
2026-12-23T04:58:16.6409059Z (node:3804) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:58:16.6410059Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:58:16.6552464Z With the provided path, there will be 5 files uploaded
2026-12-23T04:58:16.6553152Z Artifact name is valid!
2026-12-23T04:58:16.6553432Z Root directory input is valid!
2026-12-23T04:58:16.9079586Z Beginning upload of artifact content to blob storage
2026-12-23T04:58:16.9338039Z (node:3804) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T04:58:17.1778532Z Uploaded bytes 413085
2026-12-23T04:58:17.2179930Z Finished uploading artifact content to blob storage!
2026-12-23T04:58:17.2180901Z SHA256 digest of uploaded artifact zip is 97de10449f8c49d7125d01d98d965dffc7d68897429bd536888263dd5c9a903d
2026-12-23T04:58:17.2182017Z Finalizing artifact upload
2026-12-23T04:58:17.5521677Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17627399582
2026-12-23T04:58:17.5522571Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 413085 bytes. Artifact ID is 17627399582
2026-12-23T04:58:17.5527346Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51251660326/artifacts/17627399582
2026-12-23T04:58:17.5650751Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T04:58:17.5651094Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T04:58:17.5682765Z shell: /usr/bin/bash -e {0}
2026-12-23T04:58:17.5682920Z ##[endgroup]
2026-12-23T04:58:17.6026948Z TAP version 13
2026-12-23T04:58:17.8864077Z # (node:3823) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:58:17.8864836Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:58:19.5407120Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:58:19.5411716Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:58:19.5412123Z   ---
2026-12-23T04:58:19.5412547Z   duration_ms: 1651.438578
2026-12-23T04:58:19.5412772Z   type: 'test'
2026-12-23T04:58:19.5412964Z   ...
2026-12-23T04:58:21.2195524Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:58:21.2196278Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T04:58:21.2197521Z   ---
2026-12-23T04:58:21.2197788Z   duration_ms: 1677.737457
2026-12-23T04:58:21.2198089Z   type: 'test'
2026-12-23T04:58:21.2198293Z   ...
2026-12-23T04:58:21.3906933Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T04:58:21.3907525Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T04:58:21.3907734Z   ---
2026-12-23T04:58:21.3907878Z   duration_ms: 176.507028
2026-12-23T04:58:21.3908029Z   type: 'test'
2026-12-23T04:58:21.3908159Z   ...
2026-12-23T04:58:21.5122028Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T04:58:21.5122526Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T04:58:21.5122871Z   ---
2026-12-23T04:58:21.5126555Z   duration_ms: 119.900298
2026-12-23T04:58:21.5126952Z   type: 'test'
2026-12-23T04:58:21.5127325Z   ...
2026-12-23T04:58:21.6279369Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T04:58:21.6281144Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T04:58:21.6281788Z   ---
2026-12-23T04:58:21.6282240Z   duration_ms: 117.23541
2026-12-23T04:58:21.6282454Z   type: 'test'
2026-12-23T04:58:21.6282933Z   ...
2026-12-23T04:58:21.7415196Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T04:58:21.7416469Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T04:58:21.7417089Z   ---
2026-12-23T04:58:21.7417533Z   duration_ms: 112.374136
2026-12-23T04:58:21.7418123Z   type: 'test'
2026-12-23T04:58:21.7418542Z   ...
2026-12-23T04:58:21.8562059Z # Subtest: Chromium adapter generic unknown
2026-12-23T04:58:21.8575143Z ok 7 - Chromium adapter generic unknown
2026-12-23T04:58:21.8575656Z   ---
2026-12-23T04:58:21.8575888Z   duration_ms: 114.967442
2026-12-23T04:58:21.8576136Z   type: 'test'
2026-12-23T04:58:21.8576322Z   ...
2026-12-23T04:58:21.9603138Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T04:58:21.9603829Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T04:58:21.9604328Z   ---
2026-12-23T04:58:21.9604605Z   duration_ms: 104.249141
2026-12-23T04:58:21.9604897Z   type: 'test'
2026-12-23T04:58:21.9605124Z   ...
2026-12-23T04:58:22.1054097Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T04:58:22.1054806Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T04:58:22.1055213Z   ---
2026-12-23T04:58:22.1055480Z   duration_ms: 145.22921
2026-12-23T04:58:22.1055763Z   type: 'test'
2026-12-23T04:58:22.1056009Z   ...
2026-12-23T04:58:22.2394580Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T04:58:22.2395388Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T04:58:22.2395785Z   ---
2026-12-23T04:58:22.2396016Z   duration_ms: 133.869832
2026-12-23T04:58:22.2396306Z   type: 'test'
2026-12-23T04:58:22.2396587Z   ...
2026-12-23T04:58:22.3762880Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T04:58:22.3763516Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T04:58:22.3763848Z   ---
2026-12-23T04:58:22.3764069Z   duration_ms: 136.811112
2026-12-23T04:58:22.3764459Z   type: 'test'
2026-12-23T04:58:22.3764680Z   ...
2026-12-23T04:58:22.5110051Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T04:58:22.5110801Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T04:58:22.5111147Z   ---
2026-12-23T04:58:22.5111375Z   duration_ms: 134.764458
2026-12-23T04:58:22.5111608Z   type: 'test'
2026-12-23T04:58:22.5111819Z   ...
2026-12-23T04:58:22.6530580Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T04:58:22.6531658Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T04:58:22.6532165Z   ---
2026-12-23T04:58:22.6532566Z   duration_ms: 137.173304
2026-12-23T04:58:22.6532987Z   type: 'test'
2026-12-23T04:58:22.6533352Z   ...
2026-12-23T04:58:22.6533991Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T04:58:22.6534779Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T04:58:22.6535324Z   ---
2026-12-23T04:58:22.6535703Z   duration_ms: 0.619338
2026-12-23T04:58:22.6536092Z   type: 'test'
2026-12-23T04:58:22.6536453Z   ...
2026-12-23T04:58:22.6536986Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T04:58:22.6537632Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T04:58:22.6538125Z   ---
2026-12-23T04:58:22.6538489Z   duration_ms: 0.11909
2026-12-23T04:58:22.6538875Z   type: 'test'
2026-12-23T04:58:22.6539228Z   ...
2026-12-23T04:58:22.6539801Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T04:58:22.6540686Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T04:58:22.6541187Z   ---
2026-12-23T04:58:22.6541610Z   duration_ms: 0.140003
2026-12-23T04:58:22.6541999Z   type: 'test'
2026-12-23T04:58:22.6542360Z   ...
2026-12-23T04:58:22.6542934Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T04:58:22.6543643Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T04:58:22.6544180Z   ---
2026-12-23T04:58:22.6544622Z   duration_ms: 0.34959
2026-12-23T04:58:22.6545005Z   type: 'test'
2026-12-23T04:58:22.6545367Z   ...
2026-12-23T04:58:22.6545982Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T04:58:22.6546680Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T04:58:22.6547210Z   ---
2026-12-23T04:58:22.6547652Z   duration_ms: 0.066931
2026-12-23T04:58:22.6548048Z   type: 'test'
2026-12-23T04:58:22.6548428Z   ...
2026-12-23T04:58:22.6549778Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T04:58:22.6550595Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T04:58:22.6550984Z   ---
2026-12-23T04:58:22.6551125Z   duration_ms: 0.077668
2026-12-23T04:58:22.6551270Z   type: 'test'
2026-12-23T04:58:22.6551398Z   ...
2026-12-23T04:58:24.8944005Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:58:24.8944776Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:58:24.8945130Z   ---
2026-12-23T04:58:24.8945341Z   duration_ms: 2240.867533
2026-12-23T04:58:24.8945636Z   type: 'test'
2026-12-23T04:58:24.8945828Z   ...
2026-12-23T04:58:27.1262078Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:58:27.1263172Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:58:27.1263866Z   ---
2026-12-23T04:58:27.1264368Z   duration_ms: 2231.747065
2026-12-23T04:58:27.1264660Z   type: 'test'
2026-12-23T04:58:27.1264877Z   ...
2026-12-23T04:58:27.1265143Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T04:58:27.1265722Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T04:58:27.1265937Z   ---
2026-12-23T04:58:27.1266067Z   duration_ms: 0.499767
2026-12-23T04:58:27.1266351Z   type: 'test'
2026-12-23T04:58:27.1266475Z   ...
2026-12-23T04:58:29.3226862Z # Subtest: functional guarded platform fixture generic
2026-12-23T04:58:29.3227515Z ok 23 - functional guarded platform fixture generic
2026-12-23T04:58:29.3227896Z   ---
2026-12-23T04:58:29.3228164Z   duration_ms: 2196.418998
2026-12-23T04:58:29.3228489Z   type: 'test'
2026-12-23T04:58:29.3228733Z   ...
2026-12-23T04:58:31.5092705Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T04:58:31.5093985Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T04:58:31.5094679Z   ---
2026-12-23T04:58:31.5094890Z   duration_ms: 2186.461707
2026-12-23T04:58:31.5095115Z   type: 'test'
2026-12-23T04:58:31.5095301Z   ...
2026-12-23T04:58:33.7546671Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T04:58:33.7547426Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T04:58:33.7547808Z   ---
2026-12-23T04:58:33.7548032Z   duration_ms: 2245.479225
2026-12-23T04:58:33.7548275Z   type: 'test'
2026-12-23T04:58:35.9487827Z   ...
2026-12-23T04:58:35.9488313Z # Subtest: functional guarded platform fixture Magento
2026-12-23T04:58:35.9489116Z ok 26 - functional guarded platform fixture Magento
2026-12-23T04:58:35.9489306Z   ---
2026-12-23T04:58:35.9489441Z   duration_ms: 2193.947706
2026-12-23T04:58:35.9489589Z   type: 'test'
2026-12-23T04:58:35.9489715Z   ...
2026-12-23T04:58:38.4006454Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T04:58:38.4006995Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T04:58:38.4007303Z   ---
2026-12-23T04:58:38.4007514Z   duration_ms: 2448.751307
2026-12-23T04:58:38.4007749Z   type: 'test'
2026-12-23T04:58:38.4007939Z   ...
2026-12-23T04:58:38.4008246Z # Subtest: financial threshold boundaries after discount
2026-12-23T04:58:38.4008680Z ok 28 - financial threshold boundaries after discount
2026-12-23T04:58:38.4008957Z   ---
2026-12-23T04:58:38.4009153Z   duration_ms: 0.452396
2026-12-23T04:58:38.4009371Z   type: 'test'
2026-12-23T04:58:38.4009570Z   ...
2026-12-23T04:58:38.4010949Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:58:38.4013521Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:58:38.4013874Z   ---
2026-12-23T04:58:38.4014074Z   duration_ms: 0.17816
2026-12-23T04:58:38.4014289Z   type: 'test'
2026-12-23T04:58:38.4014483Z   ...
2026-12-23T04:58:38.4014830Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T04:58:38.4015311Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T04:58:38.4015625Z   ---
2026-12-23T04:58:38.4015821Z   duration_ms: 0.19783
2026-12-23T04:58:38.4016046Z   type: 'test'
2026-12-23T04:58:38.4016234Z   ...
2026-12-23T04:58:38.4016555Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T04:58:38.4017007Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T04:58:38.4017300Z   ---
2026-12-23T04:58:38.4017477Z   duration_ms: 0.080482
2026-12-23T04:58:38.4017689Z   type: 'test'
2026-12-23T04:58:38.4017875Z   ...
2026-12-23T04:58:38.5967255Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:58:38.5967894Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:58:38.5968214Z   ---
2026-12-23T04:58:38.5968443Z   duration_ms: 197.878619
2026-12-23T04:58:38.5968732Z   type: 'test'
2026-12-23T04:58:38.5968933Z   ...
2026-12-23T04:58:39.6817602Z # Subtest: guarded selector recovery approved
2026-12-23T04:58:39.6818763Z ok 33 - guarded selector recovery approved
2026-12-23T04:58:39.6819062Z   ---
2026-12-23T04:58:39.6819403Z   duration_ms: 1085.175755
2026-12-23T04:58:39.6819644Z   type: 'test'
2026-12-23T04:58:39.6819825Z   ...
2026-12-23T04:58:40.7575440Z # Subtest: guarded selector recovery missing
2026-12-23T04:58:40.7576001Z ok 34 - guarded selector recovery missing
2026-12-23T04:58:40.7576181Z   ---
2026-12-23T04:58:40.7576316Z   duration_ms: 1075.917925
2026-12-23T04:58:40.7576620Z   type: 'test'
2026-12-23T04:58:40.7576747Z   ...
2026-12-23T04:58:41.8430340Z # Subtest: guarded selector recovery wrong-path
2026-12-23T04:58:41.8431234Z ok 35 - guarded selector recovery wrong-path
2026-12-23T04:58:41.8431538Z   ---
2026-12-23T04:58:41.8431745Z   duration_ms: 1083.954254
2026-12-23T04:58:41.8431970Z   type: 'test'
2026-12-23T04:58:41.8432167Z   ...
2026-12-23T04:58:42.9397025Z # Subtest: guarded selector recovery ambiguous
2026-12-23T04:58:42.9397486Z ok 36 - guarded selector recovery ambiguous
2026-12-23T04:58:42.9397754Z   ---
2026-12-23T04:58:42.9397952Z   duration_ms: 1097.840359
2026-12-23T04:58:42.9398178Z   type: 'test'
2026-12-23T04:58:42.9398372Z   ...
2026-12-23T04:58:44.0230087Z # Subtest: guarded selector recovery wrong-target
2026-12-23T04:58:44.0231025Z ok 37 - guarded selector recovery wrong-target
2026-12-23T04:58:44.0231668Z   ---
2026-12-23T04:58:44.0232114Z   duration_ms: 1083.246068
2026-12-23T04:58:44.0232399Z   type: 'test'
2026-12-23T04:58:44.0232633Z   ...
2026-12-23T04:58:45.4052110Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T04:58:45.4052922Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T04:58:45.4053606Z   ---
2026-12-23T04:58:45.4053817Z   duration_ms: 1301.880751
2026-12-23T04:58:45.4054571Z   type: 'test'
2026-12-23T04:58:45.4054753Z   ...
2026-12-23T04:58:45.8043669Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T04:58:45.8045857Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T04:58:45.8046286Z   ---
2026-12-23T04:58:45.8046491Z   duration_ms: 482.814205
2026-12-23T04:58:45.8046716Z   type: 'test'
2026-12-23T04:58:45.8046902Z   ...
2026-12-23T04:58:45.8246343Z 1..39
2026-12-23T04:58:45.8246667Z # tests 39
2026-12-23T04:58:45.8246855Z # suites 0
2026-12-23T04:58:45.8247056Z # pass 39
2026-12-23T04:58:45.8247235Z # fail 0
2026-12-23T04:58:45.8247416Z # cancelled 0
2026-12-23T04:58:45.8247638Z # skipped 0
2026-12-23T04:58:45.8247821Z # todo 0
2026-12-23T04:58:45.8248045Z # duration_ms 28229.508703
2026-12-23T04:58:45.8325815Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T04:58:45.8326098Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T04:58:45.8357871Z shell: /usr/bin/bash -e {0}
2026-12-23T04:58:45.8358030Z ##[endgroup]
2026-12-23T04:58:45.8696791Z TAP version 13
2026-12-23T04:58:46.1720279Z # (node:6497) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:58:46.1720869Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:58:46.1807034Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T04:58:46.1811063Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T04:58:46.1811447Z   ---
2026-12-23T04:58:46.1812777Z   duration_ms: 10.139658
2026-12-23T04:58:46.1813059Z   type: 'test'
2026-12-23T04:58:46.1813297Z   ...
2026-12-23T04:58:46.1813780Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:58:46.1814947Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:58:46.1815562Z   ---
2026-12-23T04:58:46.1815755Z   duration_ms: 0.829206
2026-12-23T04:58:46.1816092Z   type: 'test'
2026-12-23T04:58:46.1816297Z   ...
2026-12-23T04:58:46.1816765Z # Subtest: timeout before commit permits safe retry
2026-12-23T04:58:46.1817760Z ok 3 - timeout before commit permits safe retry
2026-12-23T04:58:46.1818069Z   ---
2026-12-23T04:58:46.1818264Z   duration_ms: 0.830148
2026-12-23T04:58:46.1818484Z   type: 'test'
2026-12-23T04:58:46.1818683Z   ...
2026-12-23T04:58:46.1819003Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T04:58:46.1819470Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T04:58:46.1819856Z   ---
2026-12-23T04:58:46.1820056Z   duration_ms: 0.099831
2026-12-23T04:58:46.1820497Z   type: 'test'
2026-12-23T04:58:46.1821291Z   ...
2026-12-23T04:58:46.1821606Z # Subtest: decline and cancellation never create orders
2026-12-23T04:58:46.1822068Z ok 5 - decline and cancellation never create orders
2026-12-23T04:58:46.1822397Z   ---
2026-12-23T04:58:46.1822599Z   duration_ms: 0.149817
2026-12-23T04:58:46.1822855Z   type: 'test'
2026-12-23T04:58:46.1823050Z   ...
2026-12-23T04:58:46.1823430Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:58:46.1824016Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:58:46.1824405Z   ---
2026-12-23T04:58:46.1824610Z   duration_ms: 7.011126
2026-12-23T04:58:46.1824864Z   type: 'test'
2026-12-23T04:58:46.1825057Z   ...
2026-12-23T04:58:46.6704254Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:58:46.6705006Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:58:46.6705605Z   ---
2026-12-23T04:58:46.6705872Z   duration_ms: 751.954003
2026-12-23T04:58:46.6706191Z   type: 'test'
2026-12-23T04:58:46.6706489Z   ...
2026-12-23T04:58:46.6885406Z 1..7
2026-12-23T04:58:46.6885702Z # tests 7
2026-12-23T04:58:46.6885871Z # suites 0
2026-12-23T04:58:46.6886004Z # pass 7
2026-12-23T04:58:46.6886138Z # fail 0
2026-12-23T04:58:46.6890624Z # cancelled 0
2026-12-23T04:58:46.6890768Z # skipped 0
2026-12-23T04:58:46.6890892Z # todo 0
2026-12-23T04:58:46.6891046Z # duration_ms 826.354411
2026-12-23T04:58:46.6961648Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T04:58:46.6961881Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T04:58:46.6993629Z shell: /usr/bin/bash -e {0}
2026-12-23T04:58:46.6993789Z ##[endgroup]
2026-12-23T04:58:46.7489370Z (node:6579) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:58:46.7490297Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:58:47.2960684Z 
2026-12-23T04:58:47.2961478Z Running 16 tests using 2 workers
2026-12-23T04:58:47.2961807Z 
2026-12-23T04:58:47.6525249Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (38ms)
2026-12-23T04:58:47.6683572Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (44ms)
2026-12-23T04:58:47.6832253Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (21ms)
2026-12-23T04:58:47.6953812Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (20ms)
2026-12-23T04:58:47.7047839Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (16ms)
2026-12-23T04:58:47.7212742Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (16ms)
2026-12-23T04:58:47.7214219Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (12ms)
2026-12-23T04:58:47.7422044Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (13ms)
2026-12-23T04:58:47.7431591Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (14ms)
2026-12-23T04:58:48.2188248Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (392ms)
2026-12-23T04:58:48.2777469Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (447ms)
2026-12-23T04:58:48.5416971Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (319ms)
2026-12-23T04:58:48.6909499Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (408ms)
2026-12-23T04:58:48.8927529Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (346ms)
2026-12-23T04:58:49.0172612Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (317ms)
2026-12-23T04:58:49.1643333Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (267ms)
2026-12-23T04:58:49.2119601Z 
2026-12-23T04:58:49.2123222Z   16 passed (2.0s)
2026-12-23T04:58:49.6121469Z 
2026-12-23T04:58:49.6125937Z Running 16 tests using 2 workers
2026-12-23T04:58:49.6151782Z 
2026-12-23T04:58:49.9905138Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (49ms)
2026-12-23T04:58:50.0140786Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (17ms)
2026-12-23T04:58:50.0412156Z   ✘   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (83ms)
2026-12-23T04:58:50.0555462Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (21ms)
2026-12-23T04:58:50.4670637Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (39ms)
2026-12-23T04:58:50.4830740Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (52ms)
2026-12-23T04:58:50.8405425Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (36ms)
2026-12-23T04:58:50.8970340Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (33ms)
2026-12-23T04:58:50.9188952Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (53ms)
2026-12-23T04:58:51.7254836Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (424ms)
2026-12-23T04:58:51.7783828Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (416ms)
2026-12-23T04:58:52.0627853Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (328ms)
2026-12-23T04:58:52.3021612Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (470ms)
2026-12-23T04:58:52.4224789Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (355ms)
2026-12-23T04:58:52.8206342Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (307ms)
2026-12-23T04:58:53.1330833Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (365ms)
2026-12-23T04:58:53.1850904Z 
2026-12-23T04:58:53.1854153Z 
2026-12-23T04:58:53.1860945Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T04:58:53.1861399Z 
2026-12-23T04:58:53.1861564Z     Error: API-TYPE price
2026-12-23T04:58:53.1861727Z 
2026-12-23T04:58:53.1861987Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:58:53.1862222Z 
2026-12-23T04:58:53.1862325Z     Expected: "number"
2026-12-23T04:58:53.1862563Z     Received: "string"
2026-12-23T04:58:53.1862709Z 
2026-12-23T04:58:53.1862871Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:58:53.1863241Z       38 |             const value=field(body,check.path);
2026-12-23T04:58:53.1863994Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:58:53.1864827Z          |                                                                                                                                            ^
2026-12-23T04:58:53.1865493Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:58:53.1865968Z       41 |           }
2026-12-23T04:58:53.1866173Z       42 |         }
2026-12-23T04:58:53.1866643Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-zWhYd9/tests/api.spec.ts:39:140
2026-12-23T04:58:53.1867017Z 
2026-12-23T04:58:53.1867123Z     Error: API-VALUE price
2026-12-23T04:58:53.1867265Z 
2026-12-23T04:58:53.1867431Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:58:53.1867652Z 
2026-12-23T04:58:53.1867737Z     Expected: 1200
2026-12-23T04:58:53.1867950Z     Received: "1200"
2026-12-23T04:58:53.1868074Z 
2026-12-23T04:58:53.1868239Z       38 |             const value=field(body,check.path);
2026-12-23T04:58:53.1869202Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:58:53.1870046Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:58:53.1870796Z          |                                                                                             ^
2026-12-23T04:58:53.1871124Z       41 |           }
2026-12-23T04:58:53.1871337Z       42 |         }
2026-12-23T04:58:53.1872087Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:58:53.1873100Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-zWhYd9/tests/api.spec.ts:40:93
2026-12-23T04:58:53.1873445Z 
2026-12-23T04:58:53.1874249Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T04:58:53.1874659Z 
2026-12-23T04:58:53.1875104Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:58:53.1875711Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:58:53.1875976Z     Usage:
2026-12-23T04:58:53.1876086Z 
2026-12-23T04:58:53.1876764Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:58:53.1877178Z 
2026-12-23T04:58:53.1877410Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:53.1877607Z 
2026-12-23T04:58:53.1877845Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:58:53.1878075Z 
2026-12-23T04:58:53.1878148Z     Error: API-CONTENT-TYPE
2026-12-23T04:58:53.1878248Z 
2026-12-23T04:58:53.1878335Z     expect(received).toMatch(expected)
2026-12-23T04:58:53.1878462Z 
2026-12-23T04:58:53.1878587Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T04:58:53.1878820Z     Received string:  "application/json-seq"
2026-12-23T04:58:53.1878938Z 
2026-12-23T04:58:53.1879038Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:58:53.1879325Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:58:53.1879699Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:58:53.1879994Z          |                                                 ^
2026-12-23T04:58:53.1880489Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:58:53.1880847Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:58:53.1881133Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:58:53.1881582Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-zWhYd9/tests/api.spec.ts:34:49
2026-12-23T04:58:53.1881801Z 
2026-12-23T04:58:53.1882055Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:58:53.1882281Z 
2026-12-23T04:58:53.1882519Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:58:53.1882898Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:58:53.1883135Z     Usage:
2026-12-23T04:58:53.1883206Z 
2026-12-23T04:58:53.1883460Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:58:53.1883690Z 
2026-12-23T04:58:53.1883890Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:53.1884053Z 
2026-12-23T04:58:53.1884321Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T04:58:53.1884529Z 
2026-12-23T04:58:53.1884611Z     Error: API-HEADER X-Stock-Version
2026-12-23T04:58:53.1884721Z 
2026-12-23T04:58:53.1884819Z     expect(received).toContain(expected) // indexOf
2026-12-23T04:58:53.1884953Z 
2026-12-23T04:58:53.1885015Z     Expected substring: "v2"
2026-12-23T04:58:53.1885170Z     Received string:    "v1"
2026-12-23T04:58:53.1885282Z 
2026-12-23T04:58:53.1885566Z       27 |         const headers = r.headers();
2026-12-23T04:58:53.1885801Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:58:53.1886105Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T04:58:53.1886380Z          |                                                                    ^
2026-12-23T04:58:53.1886566Z       30 |         }
2026-12-23T04:58:53.1886824Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T04:58:53.1887113Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:58:53.1887431Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-zWhYd9/tests/api.spec.ts:29:68
2026-12-23T04:58:53.1887650Z 
2026-12-23T04:58:53.1887885Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T04:58:53.1888245Z 
2026-12-23T04:58:53.1888475Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:58:53.1888872Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:58:53.1889089Z     Usage:
2026-12-23T04:58:53.1889164Z 
2026-12-23T04:58:53.1889403Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:58:53.1889619Z 
2026-12-23T04:58:53.1889818Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:53.1889986Z 
2026-12-23T04:58:53.1890347Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T04:58:53.1890544Z 
2026-12-23T04:58:53.1890607Z     Error: API-STATUS
2026-12-23T04:58:53.1890698Z 
2026-12-23T04:58:53.1890803Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:58:53.1890943Z 
2026-12-23T04:58:53.1891001Z     Expected: 204
2026-12-23T04:58:53.1891145Z     Received: 200
2026-12-23T04:58:53.1891223Z 
2026-12-23T04:58:53.1891349Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:58:53.1891529Z       24 |         }
2026-12-23T04:58:53.1891729Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:58:53.1891959Z          |                                          ^
2026-12-23T04:58:53.1892303Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:58:53.1892599Z       27 |         const headers = r.headers();
2026-12-23T04:58:53.1892957Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:58:53.1893302Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-zWhYd9/tests/api.spec.ts:25:42
2026-12-23T04:58:53.1893518Z 
2026-12-23T04:58:53.1893754Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T04:58:53.1893967Z 
2026-12-23T04:58:53.1894197Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:58:53.1894556Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:58:53.1894772Z     Usage:
2026-12-23T04:58:53.1894845Z 
2026-12-23T04:58:53.1895082Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:58:53.1895296Z 
2026-12-23T04:58:53.1895494Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:53.1895658Z 
2026-12-23T04:58:53.1895875Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T04:58:53.1896070Z 
2026-12-23T04:58:53.1896138Z     Error: API-JSON-PARSE
2026-12-23T04:58:53.1896236Z 
2026-12-23T04:58:53.1896382Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:58:53.1896839Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:58:53.1897199Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:58:53.1897472Z          |                                                           ^
2026-12-23T04:58:53.1897774Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:58:53.1898057Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:58:53.1898281Z       38 |             const value=field(body,check.path);
2026-12-23T04:58:53.1898601Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-zWhYd9/tests/api.spec.ts:35:59
2026-12-23T04:58:53.1899000Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-zWhYd9/tests/api.spec.ts:35:24
2026-12-23T04:58:53.1899212Z 
2026-12-23T04:58:53.1899453Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T04:58:53.1899669Z 
2026-12-23T04:58:53.1899891Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:58:53.1900406Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:58:53.1900636Z     Usage:
2026-12-23T04:58:53.1900701Z 
2026-12-23T04:58:53.1900979Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:58:53.1901205Z 
2026-12-23T04:58:53.1901500Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:53.1901659Z 
2026-12-23T04:58:53.1901881Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T04:58:53.1902080Z 
2026-12-23T04:58:53.1902136Z     Error: API-STATUS
2026-12-23T04:58:53.1902223Z 
2026-12-23T04:58:53.1902331Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:58:53.1902494Z 
2026-12-23T04:58:53.1902557Z     Expected: 404
2026-12-23T04:58:53.1902686Z     Received: 403
2026-12-23T04:58:53.1902763Z 
2026-12-23T04:58:53.1902886Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:58:53.1903056Z       24 |         }
2026-12-23T04:58:53.1903350Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:58:53.1903795Z          |                                          ^
2026-12-23T04:58:53.1904278Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:58:53.1904659Z       27 |         const headers = r.headers();
2026-12-23T04:58:53.1904971Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:58:53.1915972Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-zWhYd9/tests/api.spec.ts:25:42
2026-12-23T04:58:53.1916330Z 
2026-12-23T04:58:53.1916935Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T04:58:53.1917194Z 
2026-12-23T04:58:53.1917424Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:58:53.1917825Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:58:53.1918069Z     Usage:
2026-12-23T04:58:53.1918141Z 
2026-12-23T04:58:53.1918405Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:58:53.1918647Z 
2026-12-23T04:58:53.1918847Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:53.1919009Z 
2026-12-23T04:58:53.1919234Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T04:58:53.1919439Z 
2026-12-23T04:58:53.1919519Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T04:58:53.1919627Z 
2026-12-23T04:58:53.1919726Z     expect(received).toHaveLength(expected)
2026-12-23T04:58:53.1919848Z 
2026-12-23T04:58:53.1919911Z     Expected length: 1
2026-12-23T04:58:53.1920052Z     Received length: 2
2026-12-23T04:58:53.1920485Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T04:58:53.1920683Z 
2026-12-23T04:58:53.1920770Z       40 |         const body=await r.json();
2026-12-23T04:58:53.1921009Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T04:58:53.1921307Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T04:58:53.1921583Z          |                                                   ^
2026-12-23T04:58:53.1921982Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T04:58:53.1922315Z       44 |       });
2026-12-23T04:58:53.1922452Z       45 |     }
2026-12-23T04:58:53.1922737Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-zWhYd9/tests/sandbox.spec.ts:42:51
2026-12-23T04:58:53.1922961Z 
2026-12-23T04:58:53.1923191Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:58:53.1923620Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T04:58:53.1924033Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:53.1924193Z 
2026-12-23T04:58:53.1924415Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:58:53.1924910Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T04:58:53.1925300Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:53.1925458Z 
2026-12-23T04:58:53.1925805Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T04:58:53.1926040Z 
2026-12-23T04:58:53.1926265Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:58:53.1926660Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:58:53.1926906Z     Usage:
2026-12-23T04:58:53.1926977Z 
2026-12-23T04:58:53.1927245Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:58:53.1927496Z 
2026-12-23T04:58:53.1927709Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:53.1927863Z 
2026-12-23T04:58:53.1928090Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T04:58:53.1928288Z 
2026-12-23T04:58:53.1928365Z     Error: CRM-RECEIPT-MISSING
2026-12-23T04:58:53.1928463Z 
2026-12-23T04:58:53.1928578Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:58:53.1928714Z 
2026-12-23T04:58:53.1928776Z     - Expected  - 6
2026-12-23T04:58:53.1928914Z     + Received  + 1
2026-12-23T04:58:53.1928991Z 
2026-12-23T04:58:53.1929047Z     - Array [
2026-12-23T04:58:53.1929169Z     -   Object {
2026-12-23T04:58:53.1929327Z     -     "email": "qa@example.invalid",
2026-12-23T04:58:53.1929529Z     -     "message": "Synthetic QA fixture message",
2026-12-23T04:58:53.1929704Z     -   },
2026-12-23T04:58:53.1929824Z     - ]
2026-12-23T04:58:53.1929949Z     + Array []
2026-12-23T04:58:53.1930026Z 
2026-12-23T04:58:53.1930276Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T04:58:53.1930499Z       72 |       const body=await r.json();
2026-12-23T04:58:53.1930886Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T04:58:53.1931250Z          |                                                   ^
2026-12-23T04:58:53.1931437Z       74 |     });
2026-12-23T04:58:53.1931566Z       75 |   });
2026-12-23T04:58:53.1931689Z       76 | }
2026-12-23T04:58:53.1931963Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-zWhYd9/tests/sandbox.spec.ts:73:51
2026-12-23T04:58:53.1932192Z 
2026-12-23T04:58:53.1932420Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:58:53.1932820Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T04:58:53.1933228Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:53.1933485Z 
2026-12-23T04:58:53.1933705Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:58:53.1934078Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T04:58:53.1934474Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:53.1934634Z 
2026-12-23T04:58:53.1934871Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T04:58:53.1935096Z 
2026-12-23T04:58:53.1935322Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:58:53.1935697Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:58:53.1935930Z     Usage:
2026-12-23T04:58:53.1936001Z 
2026-12-23T04:58:53.1936258Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:58:53.1936498Z 
2026-12-23T04:58:53.1936698Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:53.1936858Z 
2026-12-23T04:58:53.1936912Z   8 failed
2026-12-23T04:58:53.1937205Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T04:58:53.1937770Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:58:53.1938179Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T04:58:53.1938579Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T04:58:53.1938977Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T04:58:53.1939378Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T04:58:53.1939859Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T04:58:53.1940421Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T04:58:53.1940674Z   8 passed (3.6s)
2026-12-23T04:58:53.5840893Z 
2026-12-23T04:58:53.5848206Z Running 16 tests using 2 workers
2026-12-23T04:58:53.5848675Z 
2026-12-23T04:58:53.9511987Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (39ms)
2026-12-23T04:58:53.9751761Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (17ms)
2026-12-23T04:58:53.9943247Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (45ms)
2026-12-23T04:58:54.0230358Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (20ms)
2026-12-23T04:58:54.0424054Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (14ms)
2026-12-23T04:58:54.0525974Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (38ms)
2026-12-23T04:58:54.0598428Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (10ms)
2026-12-23T04:58:54.0753242Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (11ms)
2026-12-23T04:58:54.4709775Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (327ms)
2026-12-23T04:58:54.5212273Z   ✓  10 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (41ms)
2026-12-23T04:58:54.8902859Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (412ms)
2026-12-23T04:58:54.9765320Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (383ms)
2026-12-23T04:58:55.2609900Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (365ms)
2026-12-23T04:58:55.3531098Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (368ms)
2026-12-23T04:58:55.6392934Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (372ms)
2026-12-23T04:58:55.6453023Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (282ms)
2026-12-23T04:58:55.7098031Z 
2026-12-23T04:58:55.7101493Z 
2026-12-23T04:58:55.7107845Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:58:55.7108305Z 
2026-12-23T04:58:55.7108438Z     Error: API-VALUE items
2026-12-23T04:58:55.7108591Z 
2026-12-23T04:58:55.7108800Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:58:55.7109026Z 
2026-12-23T04:58:55.7109136Z     - Expected  - 1
2026-12-23T04:58:55.7109336Z     + Received  + 1
2026-12-23T04:58:55.7109418Z 
2026-12-23T04:58:55.7109561Z       Array [
2026-12-23T04:58:55.7109766Z         Object {
2026-12-23T04:58:55.7109964Z           "page": 2,
2026-12-23T04:58:55.7110389Z     -     "sku": "T44",
2026-12-23T04:58:55.7110607Z     +     "sku": "T43",
2026-12-23T04:58:55.7110821Z         },
2026-12-23T04:58:55.7111014Z       ]
2026-12-23T04:58:55.7111118Z 
2026-12-23T04:58:55.7111296Z       38 |             const value=field(body,check.path);
2026-12-23T04:58:55.7112031Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:58:55.7112868Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:58:55.7113455Z          |                                                                                             ^
2026-12-23T04:58:55.7113923Z       41 |           }
2026-12-23T04:58:55.7114135Z       42 |         }
2026-12-23T04:58:55.7115176Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:58:55.7116144Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-zWhYd9/tests/api.spec.ts:40:93
2026-12-23T04:58:55.7116376Z 
2026-12-23T04:58:55.7116797Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:58:55.7117326Z 
2026-12-23T04:58:55.7117731Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:58:55.7118438Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:58:55.7118685Z     Usage:
2026-12-23T04:58:55.7118773Z 
2026-12-23T04:58:55.7119154Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:58:55.7119393Z 
2026-12-23T04:58:55.7119615Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:58:55.7119791Z 
2026-12-23T04:58:55.7119848Z   1 failed
2026-12-23T04:58:55.7120309Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:58:55.7120688Z   15 passed (2.2s)
2026-12-23T04:58:55.7270888Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T04:58:55.7417729Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T04:58:55.7418049Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T04:58:55.7449838Z shell: /usr/bin/bash -e {0}
2026-12-23T04:58:55.7449997Z ##[endgroup]
2026-12-23T04:58:55.7806398Z TAP version 13
2026-12-23T04:58:55.8128494Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T04:58:55.8135672Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T04:58:55.8136097Z   ---
2026-12-23T04:58:55.8136455Z   duration_ms: 0.763026
2026-12-23T04:58:55.8136749Z   type: 'test'
2026-12-23T04:58:55.8136951Z   ...
2026-12-23T04:58:55.8137169Z # Subtest: API-VALUE price
2026-12-23T04:58:55.8137427Z ok 2 - API-VALUE price
2026-12-23T04:58:55.8137709Z   ---
2026-12-23T04:58:55.8137925Z   duration_ms: 0.287145
2026-12-23T04:58:55.8138156Z   type: 'test'
2026-12-23T04:58:55.8138352Z   ...
2026-12-23T04:58:55.8138554Z # Subtest: ECONNREFUSED
2026-12-23T04:58:55.8138834Z ok 3 - ECONNREFUSED
2026-12-23T04:58:55.8139103Z   ---
2026-12-23T04:58:55.8139336Z   duration_ms: 0.066
2026-12-23T04:58:55.8139559Z   type: 'test'
2026-12-23T04:58:55.8139778Z   ...
2026-12-23T04:58:55.8140024Z # Subtest: strict mode violation
2026-12-23T04:58:55.8140531Z ok 4 - strict mode violation
2026-12-23T04:58:55.8140801Z   ---
2026-12-23T04:58:55.8140999Z   duration_ms: 0.724077
2026-12-23T04:58:55.8141261Z   type: 'test'
2026-12-23T04:58:55.8141472Z   ...
2026-12-23T04:58:55.8141686Z # Subtest: arbitrary failure
2026-12-23T04:58:55.8150899Z ok 5 - arbitrary failure
2026-12-23T04:58:55.8151397Z   ---
2026-12-23T04:58:55.8151628Z   duration_ms: 0.228276
2026-12-23T04:58:55.8151864Z   type: 'test'
2026-12-23T04:58:55.8152058Z   ...
2026-12-23T04:58:55.8152362Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T04:58:55.8152735Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T04:58:55.8153006Z   ---
2026-12-23T04:58:55.8153213Z   duration_ms: 0.093212
2026-12-23T04:58:55.8153436Z   type: 'test'
2026-12-23T04:58:55.8153628Z   ...
2026-12-23T04:58:55.8154078Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:58:55.8154662Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:58:55.8155037Z   ---
2026-12-23T04:58:55.8155230Z   duration_ms: 0.729616
2026-12-23T04:58:55.8155461Z   type: 'test'
2026-12-23T04:58:55.8155654Z   ...
2026-12-23T04:58:55.8211943Z 1..7
2026-12-23T04:58:55.8212170Z # tests 7
2026-12-23T04:58:55.8212354Z # suites 0
2026-12-23T04:58:55.8220807Z # pass 7
2026-12-23T04:58:55.8230778Z # fail 0
2026-12-23T04:58:55.8230959Z # cancelled 0
2026-12-23T04:58:55.8231158Z # skipped 0
2026-12-23T04:58:55.8231332Z # todo 0
2026-12-23T04:58:55.8231543Z # duration_ms 48.715765
2026-12-23T04:58:55.8284169Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T04:58:55.8284496Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T04:58:55.8316962Z shell: /usr/bin/bash -e {0}
2026-12-23T04:58:55.8317118Z ##[endgroup]
2026-12-23T04:58:55.8675771Z TAP version 13
2026-12-23T04:58:56.2894427Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T04:58:56.2897864Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T04:58:56.2899068Z   ---
2026-12-23T04:58:56.2899299Z   duration_ms: 151.441387
2026-12-23T04:58:56.2899527Z   type: 'test'
2026-12-23T04:58:56.2899719Z   ...
2026-12-23T04:58:56.4119206Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T04:58:56.4120994Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T04:58:56.4121262Z   ---
2026-12-23T04:58:56.4121442Z   duration_ms: 122.07458
2026-12-23T04:58:56.4121590Z   type: 'test'
2026-12-23T04:58:56.4121715Z   ...
2026-12-23T04:58:56.5629236Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T04:58:56.5630096Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T04:58:56.5631152Z   ---
2026-12-23T04:58:56.5631467Z   duration_ms: 151.777227
2026-12-23T04:58:56.5631746Z   type: 'test'
2026-12-23T04:58:56.5631941Z   ...
2026-12-23T04:58:56.6835305Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T04:58:56.6835947Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T04:58:56.6836177Z   ---
2026-12-23T04:58:56.6836324Z   duration_ms: 120.5698
2026-12-23T04:58:56.6836467Z   type: 'test'
2026-12-23T04:58:56.6836591Z   ...
2026-12-23T04:58:56.8006571Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T04:58:56.8007159Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T04:58:56.8007497Z   ---
2026-12-23T04:58:56.8007756Z   duration_ms: 117.374037
2026-12-23T04:58:56.8007990Z   type: 'test'
2026-12-23T04:58:56.8008185Z   ...
2026-12-23T04:58:56.8218107Z 1..5
2026-12-23T04:58:56.8218393Z # tests 5
2026-12-23T04:58:56.8218587Z # suites 0
2026-12-23T04:58:56.8218775Z # pass 5
2026-12-23T04:58:56.8218985Z # fail 0
2026-12-23T04:58:56.8219170Z # cancelled 0
2026-12-23T04:58:56.8219375Z # skipped 0
2026-12-23T04:58:56.8219569Z # todo 0
2026-12-23T04:58:56.8219790Z # duration_ms 962.420858
2026-12-23T04:58:56.8299464Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T04:58:56.8300017Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T04:58:56.8341305Z shell: /usr/bin/bash -e {0}
2026-12-23T04:58:56.8341500Z ##[endgroup]
2026-12-23T04:58:56.8721603Z TAP version 13
2026-12-23T04:58:57.1531411Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T04:58:57.1534915Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T04:58:57.1535245Z   ---
2026-12-23T04:58:57.1554377Z   duration_ms: 1.166257
2026-12-23T04:58:57.1554644Z   type: 'test'
2026-12-23T04:58:57.1554838Z   ...
2026-12-23T04:58:57.1555089Z # Subtest: rejects foreign run and site
2026-12-23T04:58:57.1555422Z ok 2 - rejects foreign run and site
2026-12-23T04:58:57.1555660Z   ---
2026-12-23T04:58:57.1555852Z   duration_ms: 0.23089
2026-12-23T04:58:57.1556073Z   type: 'test'
2026-12-23T04:58:57.1556271Z   ...
2026-12-23T04:58:57.1556684Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T04:58:57.1557139Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T04:58:57.1557439Z   ---
2026-12-23T04:58:57.1557626Z   duration_ms: 0.138941
2026-12-23T04:58:57.1557834Z   type: 'test'
2026-12-23T04:58:57.1558019Z   ...
2026-12-23T04:58:57.3819551Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T04:58:57.3822236Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T04:58:57.3822611Z   ---
2026-12-23T04:58:57.3822848Z   duration_ms: 235.171416
2026-12-23T04:58:57.3823075Z   type: 'test'
2026-12-23T04:58:57.3823266Z   ...
2026-12-23T04:58:57.3993143Z 1..4
2026-12-23T04:58:57.3993411Z # tests 4
2026-12-23T04:58:57.3993606Z # suites 0
2026-12-23T04:58:57.3993796Z # pass 4
2026-12-23T04:58:57.3993969Z # fail 0
2026-12-23T04:58:57.3994160Z # cancelled 0
2026-12-23T04:58:57.3994365Z # skipped 0
2026-12-23T04:58:57.3994547Z # todo 0
2026-12-23T04:58:57.3994804Z # duration_ms 535.098655
2026-12-23T04:58:57.4080308Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T04:58:57.4080847Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T04:58:57.4124650Z shell: /usr/bin/bash -e {0}
2026-12-23T04:58:57.4124832Z ##[endgroup]
2026-12-23T04:58:57.4482488Z TAP version 13
2026-12-23T04:58:58.2166298Z # Subtest: Chromium axe and keyboard clean
2026-12-23T04:58:58.2173128Z ok 1 - Chromium axe and keyboard clean
2026-12-23T04:58:58.2173433Z   ---
2026-12-23T04:58:58.2173654Z   duration_ms: 417.897255
2026-12-23T04:58:58.2173838Z   type: 'test'
2026-12-23T04:58:58.2173966Z   ...
2026-12-23T04:58:58.5762584Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T04:58:58.5763337Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T04:58:58.5763708Z   ---
2026-12-23T04:58:58.5763956Z   duration_ms: 359.850522
2026-12-23T04:58:58.5764217Z   type: 'test'
2026-12-23T04:58:58.5764479Z   ...
2026-12-23T04:58:58.5986726Z 1..2
2026-12-23T04:58:58.5987254Z # tests 2
2026-12-23T04:58:58.5987483Z # suites 0
2026-12-23T04:58:58.5987691Z # pass 2
2026-12-23T04:58:58.5987915Z # fail 0
2026-12-23T04:58:58.5988134Z # cancelled 0
2026-12-23T04:58:58.5988379Z # skipped 0
2026-12-23T04:58:58.5988594Z # todo 0
2026-12-23T04:58:58.5988848Z # duration_ms 1158.443135
2026-12-23T04:58:58.6121352Z Post job cleanup.
2026-12-23T04:58:58.7060729Z (node:8218) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:58:58.7061471Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:58:58.7192291Z Post job cleanup.
2026-12-23T04:58:58.7862222Z [command]/usr/bin/git version
2026-12-23T04:58:58.7901393Z git version 2.56.1
2026-12-23T04:58:58.7929199Z Temporarily overriding HOME='/home/runner/work/_temp/57652c6a-3d6a-4d4b-bc44-bf69080972f5' before making global git config changes
2026-12-23T04:58:58.7930060Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:58:58.7933443Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:58:58.7976588Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:58:58.8015723Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:58:58.8314726Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:58:58.8352671Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:58:58.8660710Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:58:58.8694118Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:58:58.9074224Z Cleaning up orphan processes
2026-12-23T04:58:58.9356573Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
