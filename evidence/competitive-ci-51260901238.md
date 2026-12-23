2026-12-23T05:56:53.6234485Z Current runner version: '2.338.2'
2026-12-23T05:56:53.6261979Z ##[group]Runner Image Provisioner
2026-12-23T05:56:53.6262865Z Hosted Compute Agent
2026-12-23T05:56:53.6263685Z Version: 20261207.648
2026-12-23T05:56:53.6264411Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T05:56:53.6265133Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T05:56:53.6265800Z Worker ID: {867926b0-df6c-44a2-98ab-ad5385635570}
2026-12-23T05:56:53.6266509Z Region: westus2
2026-12-23T05:56:53.6267093Z Cloud: Azure
2026-12-23T05:56:53.6267596Z ##[endgroup]
2026-12-23T05:56:53.6268939Z ##[group]Operating System
2026-12-23T05:56:53.6269542Z Ubuntu
2026-12-23T05:56:53.6270070Z 26.04.1
2026-12-23T05:56:53.6270576Z LTS
2026-12-23T05:56:53.6271063Z ##[endgroup]
2026-12-23T05:56:53.6271896Z ##[group]Runner Image
2026-12-23T05:56:53.6272554Z Image: ubuntu-26.04
2026-12-23T05:56:53.6273115Z Version: 20261214.36.1
2026-12-23T05:56:53.6274549Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T05:56:53.6276000Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T05:56:53.6276947Z ##[endgroup]
2026-12-23T05:56:53.6278027Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T05:56:53.6280282Z Contents: read
2026-12-23T05:56:53.6280892Z Metadata: read
2026-12-23T05:56:53.6281452Z ##[endgroup]
2026-12-23T05:56:53.6283663Z Secret source: Actions
2026-12-23T05:56:53.6284572Z Cache mode: write
2026-12-23T05:56:53.6285256Z Prepare workflow directory
2026-12-23T05:56:53.6609030Z Prepare all required actions
2026-12-23T05:56:53.6681731Z Getting action download info
2026-12-23T05:56:54.1459133Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T05:56:54.2557052Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T05:56:54.3519759Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T05:56:54.5586665Z Complete job name: dashboard
2026-12-23T05:56:54.6453975Z ##[group]Run actions/checkout@v4
2026-12-23T05:56:54.6454892Z with:
2026-12-23T05:56:54.6455447Z   persist-credentials: false
2026-12-23T05:56:54.6456065Z   repository: babis96/QA-Workstation-
2026-12-23T05:56:54.6460073Z   token: ***
2026-12-23T05:56:54.6460644Z   ssh-strict: true
2026-12-23T05:56:54.6461142Z   ssh-user: git
2026-12-23T05:56:54.6461629Z   clean: true
2026-12-23T05:56:54.6462145Z   sparse-checkout-cone-mode: true
2026-12-23T05:56:54.6462744Z   fetch-depth: 1
2026-12-23T05:56:54.6463245Z   fetch-tags: false
2026-12-23T05:56:54.6464065Z   show-progress: true
2026-12-23T05:56:54.6464572Z   lfs: false
2026-12-23T05:56:54.6465093Z   submodules: false
2026-12-23T05:56:54.6465667Z   set-safe-directory: true
2026-12-23T05:56:54.6466249Z   allow-unsafe-pr-checkout: false
2026-12-23T05:56:54.6467082Z ##[endgroup]
2026-12-23T05:56:54.7564968Z Syncing repository: babis96/QA-Workstation-
2026-12-23T05:56:54.7568219Z ##[group]Getting Git version info
2026-12-23T05:56:54.7569576Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:56:54.7571448Z [command]/usr/bin/git version
2026-12-23T05:56:54.7572289Z git version 2.56.1
2026-12-23T05:56:54.7578463Z ##[endgroup]
2026-12-23T05:56:54.7594034Z Temporarily overriding HOME='/home/runner/work/_temp/fdba2642-e497-4a82-af71-5ea322f8eca9' before making global git config changes
2026-12-23T05:56:54.7596552Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:56:54.7598990Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:56:54.7661815Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:56:54.7665416Z ##[group]Initializing the repository
2026-12-23T05:56:54.7670761Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:56:54.7776926Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T05:56:54.7779544Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T05:56:54.7780544Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T05:56:54.7781356Z hint: call:
2026-12-23T05:56:54.7782192Z hint:
2026-12-23T05:56:54.7782793Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T05:56:54.7783705Z hint:
2026-12-23T05:56:54.7784393Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T05:56:54.7785429Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T05:56:54.7786252Z hint:
2026-12-23T05:56:54.7786740Z hint: 	git branch -m <name>
2026-12-23T05:56:54.7787293Z hint:
2026-12-23T05:56:54.7788061Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T05:56:54.7790373Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T05:56:54.7809124Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T05:56:54.7868235Z ##[endgroup]
2026-12-23T05:56:54.7869191Z ##[group]Disabling automatic garbage collection
2026-12-23T05:56:54.7869919Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T05:56:54.7921787Z ##[endgroup]
2026-12-23T05:56:54.7922727Z ##[group]Setting up auth
2026-12-23T05:56:54.7935977Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:56:54.7972992Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:56:54.8464756Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:56:54.8508102Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:56:54.8741543Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:56:54.8773726Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:56:54.9007925Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T05:56:54.9059816Z ##[endgroup]
2026-12-23T05:56:54.9060795Z ##[group]Fetching the repository
2026-12-23T05:56:54.9069944Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +e1cabe91b152fecb3c31c28786a44892aba8736b:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:56:55.5701300Z From https://github.com/babis96/QA-Workstation-
2026-12-23T05:56:55.5704323Z  * [new ref]         e1cabe91b152fecb3c31c28786a44892aba8736b -> origin/design/qa-competitive-advantage
2026-12-23T05:56:55.5709223Z ##[endgroup]
2026-12-23T05:56:55.5711204Z ##[group]Determining the checkout info
2026-12-23T05:56:55.5713821Z ##[endgroup]
2026-12-23T05:56:55.5715039Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T05:56:55.5768483Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T05:56:55.5805625Z ##[group]Checking out the ref
2026-12-23T05:56:55.5808692Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:56:55.6198230Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T05:56:55.6209392Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T05:56:55.6215979Z ##[endgroup]
2026-12-23T05:56:55.6262181Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T05:56:55.6285130Z e1cabe91b152fecb3c31c28786a44892aba8736b
2026-12-23T05:56:55.6295757Z ##[group]Removing auth
2026-12-23T05:56:55.6300356Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:56:55.6329759Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:56:55.6572361Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:56:55.6603057Z http.https://github.com/.extraheader
2026-12-23T05:56:55.6609622Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T05:56:55.6650426Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:56:55.6910688Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:56:55.6944302Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:56:55.7181740Z ##[endgroup]
2026-12-23T05:56:55.7573873Z ##[group]Run actions/setup-node@v4
2026-12-23T05:56:55.7575178Z with:
2026-12-23T05:56:55.7576081Z   node-version: 22
2026-12-23T05:56:55.7577026Z   always-auth: false
2026-12-23T05:56:55.7578123Z   check-latest: false
2026-12-23T05:56:55.7587725Z   token: ***
2026-12-23T05:56:55.7588665Z ##[endgroup]
2026-12-23T05:56:55.9066742Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T05:56:55.9068713Z (node:2948) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:56:55.9070579Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:56:55.9072642Z ##[group]Environment details
2026-12-23T05:56:56.2979150Z node: v22.24.0
2026-12-23T05:56:56.2980110Z npm: 10.9.9
2026-12-23T05:56:56.2980923Z yarn: 1.22.22
2026-12-23T05:56:56.2982076Z ##[endgroup]
2026-12-23T05:56:56.3118384Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T05:56:56.3119586Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T05:56:56.3156794Z shell: /usr/bin/bash -e {0}
2026-12-23T05:56:56.3157464Z ##[endgroup]
2026-12-23T05:56:56.3690712Z TAP version 13
2026-12-23T05:56:56.6095335Z # Subtest: missing approval never reports coverage
2026-12-23T05:56:56.6099314Z ok 1 - missing approval never reports coverage
2026-12-23T05:56:56.6105274Z   ---
2026-12-23T05:56:56.6106513Z   duration_ms: 44.21836
2026-12-23T05:56:56.6107662Z   type: 'test'
2026-12-23T05:56:56.6108686Z   ...
2026-12-23T05:56:56.6110808Z # Subtest: approved scope retains missing requirements
2026-12-23T05:56:56.6112308Z ok 2 - approved scope retains missing requirements
2026-12-23T05:56:56.6113316Z   ---
2026-12-23T05:56:56.6114438Z   duration_ms: 39.176313
2026-12-23T05:56:56.6115273Z   type: 'test'
2026-12-23T05:56:56.6116098Z   ...
2026-12-23T05:56:56.6117233Z # Subtest: wrong run fails closed
2026-12-23T05:56:56.6118173Z ok 3 - wrong run fails closed
2026-12-23T05:56:56.6119036Z   ---
2026-12-23T05:56:56.6119883Z   duration_ms: 38.625104
2026-12-23T05:56:56.6120688Z   type: 'test'
2026-12-23T05:56:56.6121410Z   ...
2026-12-23T05:56:56.6122359Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T05:56:56.6123755Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T05:56:56.6124863Z   ---
2026-12-23T05:56:56.6125630Z   duration_ms: 42.645834
2026-12-23T05:56:56.6126396Z   type: 'test'
2026-12-23T05:56:56.6127102Z   ...
2026-12-23T05:56:56.6128004Z # Subtest: out of scope fails closed
2026-12-23T05:56:56.6129017Z ok 5 - out of scope fails closed
2026-12-23T05:56:56.6129908Z   ---
2026-12-23T05:56:56.6130638Z   duration_ms: 37.473742
2026-12-23T05:56:56.6131464Z   type: 'test'
2026-12-23T05:56:56.6132277Z   ...
2026-12-23T05:56:56.6192350Z 1..5
2026-12-23T05:56:56.6193120Z # tests 5
2026-12-23T05:56:56.6194528Z # suites 0
2026-12-23T05:56:56.6195232Z # pass 5
2026-12-23T05:56:56.6195762Z # fail 0
2026-12-23T05:56:56.6196284Z # cancelled 0
2026-12-23T05:56:56.6196821Z # skipped 0
2026-12-23T05:56:56.6197357Z # todo 0
2026-12-23T05:56:56.6197980Z # duration_ms 263.085494
2026-12-23T05:56:56.6303269Z ##[group]Run npm ci --ignore-scripts
2026-12-23T05:56:56.6304196Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T05:56:56.6329603Z shell: /usr/bin/bash -e {0}
2026-12-23T05:56:56.6330234Z ##[endgroup]
2026-12-23T05:56:57.7041523Z 
2026-12-23T05:56:57.7042521Z added 5 packages, and audited 6 packages in 1s
2026-12-23T05:56:57.7048191Z 
2026-12-23T05:56:57.7048470Z found 0 vulnerabilities
2026-12-23T05:56:57.7395393Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T05:56:57.7396420Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T05:56:57.7424280Z shell: /usr/bin/bash -e {0}
2026-12-23T05:56:57.7424682Z ##[endgroup]
2026-12-23T05:56:58.4945664Z Installing dependencies...
2026-12-23T05:56:58.5028646Z Switching to root user to install dependencies...
2026-12-23T05:56:58.7666601Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:56:58.7967536Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T05:56:58.8075909Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T05:56:58.8153286Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T05:56:58.8212145Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T05:56:58.8239323Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T05:56:58.8255082Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T05:56:58.8503260Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T05:56:58.8537155Z Get:16 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T05:56:58.8646419Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T05:56:58.8648673Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T05:56:58.8688492Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T05:56:58.8769444Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T05:56:58.8770965Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T05:56:58.8795578Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T05:56:58.8812923Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T05:56:58.8984839Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T05:56:58.9027798Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T05:56:58.9479352Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T05:56:58.9514076Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T05:56:58.9535919Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T05:56:58.9560292Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T05:56:58.9585257Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T05:57:01.9941458Z Fetched 6229 kB in 1s (10.2 MB/s)
2026-12-23T05:57:02.8097962Z Reading package lists...
2026-12-23T05:57:02.8370892Z Reading package lists...
2026-12-23T05:57:03.0159347Z Building dependency tree...
2026-12-23T05:57:03.0165839Z Reading state information...
2026-12-23T05:57:03.0554232Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T05:57:03.0555725Z libasound2t64 set to manually installed.
2026-12-23T05:57:03.0556503Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:57:03.0557405Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T05:57:03.0558228Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:57:03.0558968Z libatk1.0-0t64 set to manually installed.
2026-12-23T05:57:03.0559846Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:57:03.0561208Z libatspi2.0-0t64 set to manually installed.
2026-12-23T05:57:03.0561931Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T05:57:03.0562669Z libcairo2 set to manually installed.
2026-12-23T05:57:03.0563415Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T05:57:03.0565028Z libcups2t64 set to manually installed.
2026-12-23T05:57:03.0565728Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T05:57:03.0566462Z libdbus-1-3 set to manually installed.
2026-12-23T05:57:03.0567294Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T05:57:03.0568042Z libdrm2 set to manually installed.
2026-12-23T05:57:03.0568799Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T05:57:03.0569534Z libgbm1 set to manually installed.
2026-12-23T05:57:03.0570231Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T05:57:03.0570936Z libglib2.0-0t64 set to manually installed.
2026-12-23T05:57:03.0571645Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T05:57:03.0572351Z libnspr4 set to manually installed.
2026-12-23T05:57:03.0573155Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T05:57:03.0574062Z libnss3 set to manually installed.
2026-12-23T05:57:03.0574805Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T05:57:03.0575547Z libx11-6 set to manually installed.
2026-12-23T05:57:03.0576288Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T05:57:03.0576964Z libxcb1 set to manually installed.
2026-12-23T05:57:03.0577727Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T05:57:03.0578500Z libxcomposite1 set to manually installed.
2026-12-23T05:57:03.0579297Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T05:57:03.0580012Z libxdamage1 set to manually installed.
2026-12-23T05:57:03.0580723Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T05:57:03.0581441Z libxext6 set to manually installed.
2026-12-23T05:57:03.0582203Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T05:57:03.0582910Z libxfixes3 set to manually installed.
2026-12-23T05:57:03.0583828Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T05:57:03.0584558Z libxkbcommon0 set to manually installed.
2026-12-23T05:57:03.0586052Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T05:57:03.0586866Z libxrandr2 set to manually installed.
2026-12-23T05:57:03.0587613Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T05:57:03.0588564Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T05:57:03.0589492Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T05:57:03.0590246Z libfontconfig1 set to manually installed.
2026-12-23T05:57:03.0591086Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T05:57:03.0591880Z libfreetype6 set to manually installed.
2026-12-23T05:57:03.0592714Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T05:57:03.0593611Z fonts-liberation set to manually installed.
2026-12-23T05:57:03.1162046Z Solving dependencies...
2026-12-23T05:57:03.2203660Z The following additional packages will be installed:
2026-12-23T05:57:03.2211894Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T05:57:03.2221144Z Recommended packages:
2026-12-23T05:57:03.2221939Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T05:57:03.2438333Z The following NEW packages will be installed:
2026-12-23T05:57:03.2439604Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T05:57:03.2450718Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T05:57:03.2451455Z   xfonts-utils
2026-12-23T05:57:03.2458452Z The following packages will be upgraded:
2026-12-23T05:57:03.2464427Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T05:57:03.2662105Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T05:57:03.2662689Z Need to get 22.2 MB of archives.
2026-12-23T05:57:03.2663349Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T05:57:03.2664083Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:57:03.3670510Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T05:57:03.3902361Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T05:57:03.4229062Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T05:57:03.4248436Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T05:57:03.4427022Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T05:57:03.5668283Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T05:57:03.5684730Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T05:57:03.5703945Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T05:57:03.5733080Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T05:57:03.5776663Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T05:57:03.5794197Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T05:57:03.5833068Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T05:57:03.9836927Z Fetched 22.2 MB in 0s (67.2 MB/s)
2026-12-23T05:57:04.0109112Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T05:57:04.0321503Z (Reading database ... 
2026-12-23T05:57:04.0322166Z (Reading database ... 5%
2026-12-23T05:57:04.0322828Z (Reading database ... 10%
2026-12-23T05:57:04.0323859Z (Reading database ... 15%
2026-12-23T05:57:04.0324501Z (Reading database ... 20%
2026-12-23T05:57:04.0324896Z (Reading database ... 25%
2026-12-23T05:57:04.0325421Z (Reading database ... 30%
2026-12-23T05:57:04.0325799Z (Reading database ... 35%
2026-12-23T05:57:04.0326325Z (Reading database ... 40%
2026-12-23T05:57:04.0326707Z (Reading database ... 45%
2026-12-23T05:57:04.0327595Z (Reading database ... 50%
2026-12-23T05:57:04.0966780Z (Reading database ... 55%
2026-12-23T05:57:04.1976824Z (Reading database ... 60%
2026-12-23T05:57:04.2287026Z (Reading database ... 65%
2026-12-23T05:57:04.2565964Z (Reading database ... 70%
2026-12-23T05:57:04.2827553Z (Reading database ... 75%
2026-12-23T05:57:04.3583663Z (Reading database ... 80%
2026-12-23T05:57:04.5582201Z (Reading database ... 85%
2026-12-23T05:57:04.7467951Z (Reading database ... 90%
2026-12-23T05:57:04.9613287Z (Reading database ... 95%
2026-12-23T05:57:04.9614242Z (Reading database ... 100%
2026-12-23T05:57:04.9615109Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T05:57:04.9661733Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T05:57:04.9757601Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:57:05.0841619Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T05:57:05.0972502Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T05:57:05.0986012Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:57:05.2029129Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T05:57:05.2158956Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T05:57:05.2170663Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:57:05.2365548Z Selecting previously unselected package fonts-unifont.
2026-12-23T05:57:05.2494511Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T05:57:05.2507448Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:57:05.4559390Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T05:57:05.4690490Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T05:57:05.4812216Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:57:05.6588999Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:57:05.6635869Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:57:05.7021373Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:57:05.7054617Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:57:05.7471948Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:57:05.7504777Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:57:05.7740932Z Selecting previously unselected package xfonts-encodings.
2026-12-23T05:57:05.7871628Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T05:57:05.7882236Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:57:05.8108825Z Selecting previously unselected package xfonts-utils.
2026-12-23T05:57:05.8238630Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T05:57:05.8248947Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:57:05.8602110Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T05:57:05.8732740Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T05:57:05.8742339Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:57:05.8999768Z Selecting previously unselected package xfonts-scalable.
2026-12-23T05:57:05.9130801Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T05:57:05.9141574Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:57:05.9646809Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:57:05.9680923Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:57:05.9831148Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:57:05.9855307Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:57:05.9882626Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:57:05.9908720Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:57:05.9969020Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T05:57:05.9989082Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:57:06.0012466Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:57:06.0038426Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:57:06.0062723Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:57:06.0120481Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:57:06.0529938Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:57:06.0878465Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:57:06.1129476Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:57:06.1201922Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:57:06.1225086Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:57:06.7616535Z 
2026-12-23T05:57:06.7617350Z Running kernel seems to be up-to-date.
2026-12-23T05:57:06.7617981Z 
2026-12-23T05:57:06.7618754Z Restarting services...
2026-12-23T05:57:06.7697869Z 
2026-12-23T05:57:06.7698770Z Service restarts being deferred:
2026-12-23T05:57:06.7701939Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:57:06.7702391Z 
2026-12-23T05:57:06.7702803Z No containers need to be restarted.
2026-12-23T05:57:06.7703098Z 
2026-12-23T05:57:06.7703761Z No user sessions are running outdated binaries.
2026-12-23T05:57:06.7704177Z 
2026-12-23T05:57:06.7704626Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:57:07.7286550Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T05:57:08.1427138Z |                                                                                |   0% of 207.9 MiB
2026-12-23T05:57:08.3576415Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T05:57:08.4458126Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T05:57:08.5155013Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T05:57:08.6196864Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T05:57:08.6857484Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T05:57:08.7478901Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T05:57:08.8063989Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T05:57:08.9252491Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T05:57:08.9917571Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T05:57:09.0887296Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T05:57:12.0561085Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T05:57:12.0563896Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T05:57:12.4091899Z |                                                                                |   0% of 2.2 MiB
2026-12-23T05:57:12.4249714Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T05:57:12.4299962Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T05:57:12.4318644Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T05:57:12.4347719Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T05:57:12.4361313Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T05:57:12.4405117Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T05:57:12.4407616Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T05:57:12.4409642Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T05:57:12.4421472Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T05:57:12.4433754Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T05:57:12.5019879Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T05:57:12.5022653Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T05:57:12.8983166Z |                                                                                |   0% of 131.6 MiB
2026-12-23T05:57:13.1201703Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T05:57:13.1669911Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T05:57:13.2131380Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T05:57:13.2479903Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T05:57:13.2825070Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T05:57:13.3176876Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T05:57:13.3530160Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T05:57:13.3858140Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T05:57:13.4179679Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T05:57:13.4507167Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T05:57:15.5940533Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T05:57:15.6163987Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T05:57:15.6164568Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T05:57:15.6191076Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:15.6191562Z ##[endgroup]
2026-12-23T05:57:15.6428632Z Reading package lists...
2026-12-23T05:57:15.8170636Z Building dependency tree...
2026-12-23T05:57:15.8177273Z Reading state information...
2026-12-23T05:57:15.9129748Z Solving dependencies...
2026-12-23T05:57:16.0140514Z The following additional packages will be installed:
2026-12-23T05:57:16.0147956Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T05:57:16.0156232Z Suggested packages:
2026-12-23T05:57:16.0157039Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T05:57:16.0158009Z   fonts-arphic-uming fonts-nanum
2026-12-23T05:57:16.0324180Z The following NEW packages will be installed:
2026-12-23T05:57:16.0330818Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T05:57:16.0545364Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T05:57:16.0546097Z Need to get 3607 kB of archives.
2026-12-23T05:57:16.0546958Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T05:57:16.0547825Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:57:16.1157749Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T05:57:16.1374862Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T05:57:16.1394917Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T05:57:16.1482701Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T05:57:16.4126168Z Fetched 3607 kB in 0s (33.4 MB/s)
2026-12-23T05:57:16.4334813Z Selecting previously unselected package poppler-data.
2026-12-23T05:57:16.4366542Z (Reading database ... 
2026-12-23T05:57:16.4367614Z (Reading database ... 5%
2026-12-23T05:57:16.4368221Z (Reading database ... 10%
2026-12-23T05:57:16.4368800Z (Reading database ... 15%
2026-12-23T05:57:16.4369761Z (Reading database ... 20%
2026-12-23T05:57:16.4370403Z (Reading database ... 25%
2026-12-23T05:57:16.4371059Z (Reading database ... 30%
2026-12-23T05:57:16.4371636Z (Reading database ... 35%
2026-12-23T05:57:16.4372217Z (Reading database ... 40%
2026-12-23T05:57:16.4372826Z (Reading database ... 45%
2026-12-23T05:57:16.4373368Z (Reading database ... 50%
2026-12-23T05:57:16.4396543Z (Reading database ... 55%
2026-12-23T05:57:16.4524693Z (Reading database ... 60%
2026-12-23T05:57:16.4545084Z (Reading database ... 65%
2026-12-23T05:57:16.4562507Z (Reading database ... 70%
2026-12-23T05:57:16.4582322Z (Reading database ... 75%
2026-12-23T05:57:16.4644882Z (Reading database ... 80%
2026-12-23T05:57:16.4806610Z (Reading database ... 85%
2026-12-23T05:57:16.5027440Z (Reading database ... 90%
2026-12-23T05:57:16.5131397Z (Reading database ... 95%
2026-12-23T05:57:16.5132029Z (Reading database ... 100%
2026-12-23T05:57:16.5132565Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T05:57:16.5178601Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T05:57:16.5191598Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T05:57:16.6349189Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T05:57:16.6485005Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T05:57:16.6514193Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:57:16.6754856Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T05:57:16.6887998Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:57:16.6899541Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:57:16.7433336Z Selecting previously unselected package poppler-utils.
2026-12-23T05:57:16.7565846Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:57:16.7576397Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:57:16.8076321Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:57:16.8109352Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T05:57:16.8186792Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:57:16.8211394Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:57:16.8238877Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:57:16.8354891Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:57:16.8374839Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:57:16.8391478Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:57:17.3434549Z 
2026-12-23T05:57:17.3435474Z Running kernel seems to be up-to-date.
2026-12-23T05:57:17.3435814Z 
2026-12-23T05:57:17.3435951Z Restarting services...
2026-12-23T05:57:17.3505724Z 
2026-12-23T05:57:17.3506637Z Service restarts being deferred:
2026-12-23T05:57:17.3507408Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:57:17.3507918Z 
2026-12-23T05:57:17.3508413Z No containers need to be restarted.
2026-12-23T05:57:17.3508747Z 
2026-12-23T05:57:17.3509028Z No user sessions are running outdated binaries.
2026-12-23T05:57:17.3509330Z 
2026-12-23T05:57:17.3509654Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:57:18.2997336Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T05:57:18.2998030Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T05:57:18.3022064Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:18.3022416Z env:
2026-12-23T05:57:18.3022877Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T05:57:18.3023315Z ##[endgroup]
2026-12-23T05:57:18.3476658Z TAP version 13
2026-12-23T05:57:19.1185254Z # Subtest: Chromium renders approved coverage
2026-12-23T05:57:19.1189603Z ok 1 - Chromium renders approved coverage
2026-12-23T05:57:19.1190401Z   ---
2026-12-23T05:57:19.1191046Z   duration_ms: 323.526629
2026-12-23T05:57:19.1191795Z   type: 'test'
2026-12-23T05:57:19.1192299Z   ...
2026-12-23T05:57:19.4144612Z # Subtest: Chromium renders unavailable coverage
2026-12-23T05:57:19.4145581Z ok 2 - Chromium renders unavailable coverage
2026-12-23T05:57:19.4146116Z   ---
2026-12-23T05:57:19.4146854Z   duration_ms: 226.998574
2026-12-23T05:57:19.4147404Z   type: 'test'
2026-12-23T05:57:19.4147777Z   ...
2026-12-23T05:57:19.4148346Z # Subtest: financial report rejects foreign site
2026-12-23T05:57:19.4150734Z ok 3 - financial report rejects foreign site
2026-12-23T05:57:19.4151517Z   ---
2026-12-23T05:57:19.4152147Z   duration_ms: 36.485371
2026-12-23T05:57:19.4152820Z   type: 'test'
2026-12-23T05:57:19.4153407Z   ...
2026-12-23T05:57:21.2532094Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T05:57:21.2532769Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T05:57:21.2535728Z   ---
2026-12-23T05:57:21.2536208Z   duration_ms: 867.928438
2026-12-23T05:57:21.2536690Z   type: 'test'
2026-12-23T05:57:21.2537122Z   ...
2026-12-23T05:57:21.2538029Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:57:21.2539269Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:57:21.2540251Z   ---
2026-12-23T05:57:21.2540697Z   duration_ms: 1001.761108
2026-12-23T05:57:21.2541182Z   type: 'test'
2026-12-23T05:57:21.2541637Z   ...
2026-12-23T05:57:22.4358966Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:57:22.4366145Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:57:22.4367185Z   ---
2026-12-23T05:57:22.4367832Z   duration_ms: 1147.102831
2026-12-23T05:57:22.4368433Z   type: 'test'
2026-12-23T05:57:22.4369011Z   ...
2026-12-23T05:57:22.4369669Z # Subtest: evidence report rejects foreign scope
2026-12-23T05:57:22.4370558Z ok 7 - evidence report rejects foreign scope
2026-12-23T05:57:22.4371190Z   ---
2026-12-23T05:57:22.4371720Z   duration_ms: 38.202363
2026-12-23T05:57:22.4372238Z   type: 'test'
2026-12-23T05:57:22.4372643Z   ...
2026-12-23T05:57:24.9517329Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T05:57:24.9518789Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T05:57:24.9519746Z   ---
2026-12-23T05:57:24.9520361Z   duration_ms: 806.910574
2026-12-23T05:57:24.9520976Z   type: 'test'
2026-12-23T05:57:24.9521575Z   ...
2026-12-23T05:57:24.9522488Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T05:57:24.9523813Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T05:57:24.9524576Z   ---
2026-12-23T05:57:24.9525074Z   duration_ms: 887.915065
2026-12-23T05:57:24.9525772Z   type: 'test'
2026-12-23T05:57:24.9526315Z   ...
2026-12-23T05:57:24.9527210Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T05:57:24.9528195Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T05:57:24.9529156Z   ---
2026-12-23T05:57:24.9529983Z   duration_ms: 811.146089
2026-12-23T05:57:24.9530708Z   type: 'test'
2026-12-23T05:57:24.9531426Z   ...
2026-12-23T05:57:27.3086781Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T05:57:27.3088060Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T05:57:27.3089221Z   ---
2026-12-23T05:57:27.3089917Z   duration_ms: 2362.915975
2026-12-23T05:57:27.3090536Z   type: 'test'
2026-12-23T05:57:27.3091059Z   ...
2026-12-23T05:57:29.8361743Z # Subtest: live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:57:29.8363132Z ok 12 - live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:57:29.8363938Z   ---
2026-12-23T05:57:29.8364369Z   duration_ms: 2526.512393
2026-12-23T05:57:29.8364749Z   type: 'test'
2026-12-23T05:57:29.8365063Z   ...
2026-12-23T05:57:36.3579297Z # Subtest: live guarded Chromium performance runner to client PDF
2026-12-23T05:57:36.3580122Z ok 13 - live guarded Chromium performance runner to client PDF
2026-12-23T05:57:36.3605083Z   ---
2026-12-23T05:57:36.3605978Z   duration_ms: 6564.570797
2026-12-23T05:57:36.3606557Z   type: 'test'
2026-12-23T05:57:36.3606899Z   ...
2026-12-23T05:57:36.3726405Z 1..13
2026-12-23T05:57:36.3727140Z # tests 13
2026-12-23T05:57:36.3727763Z # suites 0
2026-12-23T05:57:36.3728336Z # pass 13
2026-12-23T05:57:36.3728810Z # fail 0
2026-12-23T05:57:36.3729300Z # cancelled 0
2026-12-23T05:57:36.3729808Z # skipped 0
2026-12-23T05:57:36.3730194Z # todo 0
2026-12-23T05:57:36.3730660Z # duration_ms 18035.583013
2026-12-23T05:57:36.3874029Z ##[group]Run actions/upload-artifact@v4
2026-12-23T05:57:36.3874684Z with:
2026-12-23T05:57:36.3875159Z   name: synthetic-financial-visual-proof
2026-12-23T05:57:36.3875763Z   path: /tmp/competitive-financial*
2026-12-23T05:57:36.3876331Z   retention-days: 1
2026-12-23T05:57:36.3876754Z   if-no-files-found: error
2026-12-23T05:57:36.3877274Z   compression-level: 6
2026-12-23T05:57:36.3877736Z   overwrite: false
2026-12-23T05:57:36.3878178Z   include-hidden-files: false
2026-12-23T05:57:36.3878689Z ##[endgroup]
2026-12-23T05:57:36.5575225Z (node:5237) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:57:36.5576076Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:57:36.5657868Z With the provided path, there will be 5 files uploaded
2026-12-23T05:57:36.5664292Z Artifact name is valid!
2026-12-23T05:57:36.5665133Z Root directory input is valid!
2026-12-23T05:57:36.9579722Z Beginning upload of artifact content to blob storage
2026-12-23T05:57:36.9964015Z (node:5237) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T05:57:37.6374179Z Uploaded bytes 413010
2026-12-23T05:57:37.7191033Z Finished uploading artifact content to blob storage!
2026-12-23T05:57:37.7192269Z SHA256 digest of uploaded artifact zip is 408cc94388d89707b0d2f138bda87690846bc4d396870b7c30a26254e4a572e5
2026-12-23T05:57:37.7193232Z Finalizing artifact upload
2026-12-23T05:57:38.0751586Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17631954429
2026-12-23T05:57:38.0752737Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 413010 bytes. Artifact ID is 17631954429
2026-12-23T05:57:38.0759165Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51260901238/artifacts/17631954429
2026-12-23T05:57:38.0878817Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T05:57:38.0879543Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T05:57:38.0903346Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:38.0903944Z ##[endgroup]
2026-12-23T05:57:38.1359588Z TAP version 13
2026-12-23T05:57:38.5539392Z # (node:5257) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:57:38.5540815Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:57:40.6828948Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:57:40.6837828Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:57:40.6845260Z   ---
2026-12-23T05:57:40.6845852Z   duration_ms: 2126.870332
2026-12-23T05:57:40.6846379Z   type: 'test'
2026-12-23T05:57:40.6846733Z   ...
2026-12-23T05:57:42.8331993Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T05:57:42.8333044Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T05:57:42.8333734Z   ---
2026-12-23T05:57:42.8334285Z   duration_ms: 2145.55321
2026-12-23T05:57:42.8334800Z   type: 'test'
2026-12-23T05:57:42.8335253Z   ...
2026-12-23T05:57:44.4817689Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T05:57:44.4819968Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T05:57:44.4821258Z   ---
2026-12-23T05:57:44.4822414Z   duration_ms: 1657.319311
2026-12-23T05:57:44.4822857Z   type: 'test'
2026-12-23T05:57:44.4823166Z   ...
2026-12-23T05:57:45.8995264Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T05:57:45.8996449Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T05:57:45.8997226Z   ---
2026-12-23T05:57:45.8997785Z   duration_ms: 1417.285077
2026-12-23T05:57:45.8998432Z   type: 'test'
2026-12-23T05:57:45.8999002Z   ...
2026-12-23T05:57:46.3428392Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T05:57:46.3429204Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T05:57:46.3429970Z   ---
2026-12-23T05:57:46.3430418Z   duration_ms: 443.31686
2026-12-23T05:57:46.3431022Z   type: 'test'
2026-12-23T05:57:46.3431500Z   ...
2026-12-23T05:57:46.4613351Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T05:57:46.4614366Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T05:57:46.4614811Z   ---
2026-12-23T05:57:46.4615153Z   duration_ms: 118.115042
2026-12-23T05:57:46.4615523Z   type: 'test'
2026-12-23T05:57:46.4615864Z   ...
2026-12-23T05:57:46.5920543Z # Subtest: Chromium adapter generic unknown
2026-12-23T05:57:46.5921558Z ok 7 - Chromium adapter generic unknown
2026-12-23T05:57:46.5922146Z   ---
2026-12-23T05:57:46.5925195Z   duration_ms: 129.158466
2026-12-23T05:57:46.5925808Z   type: 'test'
2026-12-23T05:57:46.5926123Z   ...
2026-12-23T05:57:46.7164391Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T05:57:46.7165157Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T05:57:46.7165743Z   ---
2026-12-23T05:57:46.7166061Z   duration_ms: 125.956914
2026-12-23T05:57:46.7166479Z   type: 'test'
2026-12-23T05:57:46.7167382Z   ...
2026-12-23T05:57:46.8936614Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T05:57:46.8937634Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T05:57:46.8938320Z   ---
2026-12-23T05:57:46.8938721Z   duration_ms: 176.9718
2026-12-23T05:57:46.8939131Z   type: 'test'
2026-12-23T05:57:46.8939676Z   ...
2026-12-23T05:57:47.0616693Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T05:57:47.0617859Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T05:57:47.0618789Z   ---
2026-12-23T05:57:47.0619423Z   duration_ms: 168.254023
2026-12-23T05:57:47.0619993Z   type: 'test'
2026-12-23T05:57:47.0620634Z   ...
2026-12-23T05:57:47.2275972Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T05:57:47.2294116Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T05:57:47.2294863Z   ---
2026-12-23T05:57:47.2295296Z   duration_ms: 165.761407
2026-12-23T05:57:47.2295653Z   type: 'test'
2026-12-23T05:57:47.2295980Z   ...
2026-12-23T05:57:47.3957879Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T05:57:47.3959215Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T05:57:47.3959953Z   ---
2026-12-23T05:57:47.3960557Z   duration_ms: 168.151761
2026-12-23T05:57:47.3961139Z   type: 'test'
2026-12-23T05:57:47.3961539Z   ...
2026-12-23T05:57:47.5728383Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T05:57:47.5729696Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T05:57:47.5730691Z   ---
2026-12-23T05:57:47.5731249Z   duration_ms: 171.337237
2026-12-23T05:57:47.5731832Z   type: 'test'
2026-12-23T05:57:47.5732456Z   ...
2026-12-23T05:57:47.5733321Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T05:57:47.5734688Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T05:57:47.5739107Z   ---
2026-12-23T05:57:47.5739748Z   duration_ms: 0.773953
2026-12-23T05:57:47.5740344Z   type: 'test'
2026-12-23T05:57:47.5740991Z   ...
2026-12-23T05:57:47.5742464Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T05:57:47.5743682Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T05:57:47.5744516Z   ---
2026-12-23T05:57:47.5745037Z   duration_ms: 0.16555
2026-12-23T05:57:47.5745573Z   type: 'test'
2026-12-23T05:57:47.5746094Z   ...
2026-12-23T05:57:47.5746765Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T05:57:47.5747792Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T05:57:47.5748490Z   ---
2026-12-23T05:57:47.5748942Z   duration_ms: 0.139549
2026-12-23T05:57:47.5749478Z   type: 'test'
2026-12-23T05:57:47.5749935Z   ...
2026-12-23T05:57:47.5750602Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T05:57:47.5751559Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T05:57:47.5752249Z   ---
2026-12-23T05:57:47.5752681Z   duration_ms: 0.605271
2026-12-23T05:57:47.5753188Z   type: 'test'
2026-12-23T05:57:47.5753758Z   ...
2026-12-23T05:57:47.5754467Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T05:57:47.5755396Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T05:57:47.5756097Z   ---
2026-12-23T05:57:47.5756551Z   duration_ms: 0.11266
2026-12-23T05:57:47.5756998Z   type: 'test'
2026-12-23T05:57:47.5757805Z   ...
2026-12-23T05:57:47.5758423Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T05:57:47.5759189Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T05:57:47.5759864Z   ---
2026-12-23T05:57:47.5760283Z   duration_ms: 0.122299
2026-12-23T05:57:47.5760761Z   type: 'test'
2026-12-23T05:57:47.5761244Z   ...
2026-12-23T05:57:50.4565955Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:57:50.4567847Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:57:50.4568861Z   ---
2026-12-23T05:57:50.4569296Z   duration_ms: 2884.083224
2026-12-23T05:57:50.4569801Z   type: 'test'
2026-12-23T05:57:50.4570263Z   ...
2026-12-23T05:57:53.0654568Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:57:53.0655777Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:57:53.0656735Z   ---
2026-12-23T05:57:53.0657142Z   duration_ms: 2607.597592
2026-12-23T05:57:53.0657590Z   type: 'test'
2026-12-23T05:57:53.0658031Z   ...
2026-12-23T05:57:53.0658647Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T05:57:53.0659830Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T05:57:53.0660425Z   ---
2026-12-23T05:57:53.0660953Z   duration_ms: 0.620327
2026-12-23T05:57:53.0661401Z   type: 'test'
2026-12-23T05:57:53.0661785Z   ...
2026-12-23T05:57:55.7182824Z # Subtest: functional guarded platform fixture generic
2026-12-23T05:57:55.7184207Z ok 23 - functional guarded platform fixture generic
2026-12-23T05:57:55.7184804Z   ---
2026-12-23T05:57:55.7185231Z   duration_ms: 2653.732656
2026-12-23T05:57:55.7185755Z   type: 'test'
2026-12-23T05:57:55.7186171Z   ...
2026-12-23T05:57:58.3141297Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T05:57:58.3142702Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T05:57:58.3143712Z   ---
2026-12-23T05:57:58.3144300Z   duration_ms: 2595.680529
2026-12-23T05:57:58.3144996Z   type: 'test'
2026-12-23T05:57:58.3145698Z   ...
2026-12-23T05:58:00.9086180Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T05:58:00.9088560Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T05:58:00.9088975Z   ---
2026-12-23T05:58:00.9089315Z   duration_ms: 2594.42646
2026-12-23T05:58:00.9089728Z   type: 'test'
2026-12-23T05:58:00.9090024Z   ...
2026-12-23T05:58:03.5101730Z # Subtest: functional guarded platform fixture Magento
2026-12-23T05:58:03.5103633Z ok 26 - functional guarded platform fixture Magento
2026-12-23T05:58:03.5112042Z   ---
2026-12-23T05:58:03.5112794Z   duration_ms: 2601.068843
2026-12-23T05:58:03.5113734Z   type: 'test'
2026-12-23T05:58:03.5114295Z   ...
2026-12-23T05:58:06.1249816Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T05:58:06.1251183Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T05:58:06.1252060Z   ---
2026-12-23T05:58:06.1252598Z   duration_ms: 2607.462357
2026-12-23T05:58:06.1253185Z   type: 'test'
2026-12-23T05:58:06.1254100Z   ...
2026-12-23T05:58:06.1254869Z # Subtest: financial threshold boundaries after discount
2026-12-23T05:58:06.1255667Z ok 28 - financial threshold boundaries after discount
2026-12-23T05:58:06.1256255Z   ---
2026-12-23T05:58:06.1256813Z   duration_ms: 0.610742
2026-12-23T05:58:06.1257360Z   type: 'test'
2026-12-23T05:58:06.1257813Z   ...
2026-12-23T05:58:06.1258529Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:58:06.1259433Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:58:06.1260150Z   ---
2026-12-23T05:58:06.1260558Z   duration_ms: 0.303075
2026-12-23T05:58:06.1260990Z   type: 'test'
2026-12-23T05:58:06.1261463Z   ...
2026-12-23T05:58:06.1262090Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T05:58:06.1262991Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T05:58:06.1264085Z   ---
2026-12-23T05:58:06.1264465Z   duration_ms: 0.239205
2026-12-23T05:58:06.1264942Z   type: 'test'
2026-12-23T05:58:06.1265611Z   ...
2026-12-23T05:58:06.1266200Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T05:58:06.1272647Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T05:58:06.1274249Z   ---
2026-12-23T05:58:06.1274727Z   duration_ms: 0.136554
2026-12-23T05:58:06.1275168Z   type: 'test'
2026-12-23T05:58:06.1275687Z   ...
2026-12-23T05:58:06.3551987Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:58:06.3553038Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:58:06.3553740Z   ---
2026-12-23T05:58:06.3554202Z   duration_ms: 236.145891
2026-12-23T05:58:06.3554580Z   type: 'test'
2026-12-23T05:58:06.3554914Z   ...
2026-12-23T05:58:07.6408802Z # Subtest: guarded selector recovery approved
2026-12-23T05:58:07.6412818Z ok 33 - guarded selector recovery approved
2026-12-23T05:58:07.6413841Z   ---
2026-12-23T05:58:07.6414526Z   duration_ms: 1285.925881
2026-12-23T05:58:07.6415320Z   type: 'test'
2026-12-23T05:58:07.6415848Z   ...
2026-12-23T05:58:09.0749115Z # Subtest: guarded selector recovery missing
2026-12-23T05:58:09.0749799Z ok 34 - guarded selector recovery missing
2026-12-23T05:58:09.0750200Z   ---
2026-12-23T05:58:09.0750600Z   duration_ms: 1433.768884
2026-12-23T05:58:09.0750936Z   type: 'test'
2026-12-23T05:58:09.0751249Z   ...
2026-12-23T05:58:10.3442441Z # Subtest: guarded selector recovery wrong-path
2026-12-23T05:58:10.3443974Z ok 35 - guarded selector recovery wrong-path
2026-12-23T05:58:10.3444797Z   ---
2026-12-23T05:58:10.3445390Z   duration_ms: 1269.187007
2026-12-23T05:58:10.3445997Z   type: 'test'
2026-12-23T05:58:10.3446515Z   ...
2026-12-23T05:58:11.6031622Z # Subtest: guarded selector recovery ambiguous
2026-12-23T05:58:11.6032914Z ok 36 - guarded selector recovery ambiguous
2026-12-23T05:58:11.6033407Z   ---
2026-12-23T05:58:11.6033978Z   duration_ms: 1258.960738
2026-12-23T05:58:11.6034343Z   type: 'test'
2026-12-23T05:58:11.6034769Z   ...
2026-12-23T05:58:12.8768547Z # Subtest: guarded selector recovery wrong-target
2026-12-23T05:58:12.8769611Z ok 37 - guarded selector recovery wrong-target
2026-12-23T05:58:12.8770728Z   ---
2026-12-23T05:58:12.8771861Z   duration_ms: 1273.734025
2026-12-23T05:58:12.8772567Z   type: 'test'
2026-12-23T05:58:12.8772961Z   ...
2026-12-23T05:58:14.5753000Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T05:58:14.5754159Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T05:58:14.5754833Z   ---
2026-12-23T05:58:14.5755315Z   duration_ms: 1595.861746
2026-12-23T05:58:14.5755760Z   type: 'test'
2026-12-23T05:58:14.5756201Z   ...
2026-12-23T05:58:15.1005393Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:58:15.1006635Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:58:15.1007307Z   ---
2026-12-23T05:58:15.1007705Z   duration_ms: 630.663529
2026-12-23T05:58:15.1008107Z   type: 'test'
2026-12-23T05:58:15.1008424Z   ...
2026-12-23T05:58:15.1172357Z 1..39
2026-12-23T05:58:15.1173020Z # tests 39
2026-12-23T05:58:15.1173422Z # suites 0
2026-12-23T05:58:15.1174420Z # pass 39
2026-12-23T05:58:15.1174776Z # fail 0
2026-12-23T05:58:15.1175108Z # cancelled 0
2026-12-23T05:58:15.1175423Z # skipped 0
2026-12-23T05:58:15.1175725Z # todo 0
2026-12-23T05:58:15.1184929Z # duration_ms 36992.219534
2026-12-23T05:58:15.1264484Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T05:58:15.1265038Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T05:58:15.1289052Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:15.1289505Z ##[endgroup]
2026-12-23T05:58:15.1736883Z TAP version 13
2026-12-23T05:58:15.6393283Z # (node:7950) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:58:15.6395025Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:58:15.6535943Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T05:58:15.6540545Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T05:58:15.6541420Z   ---
2026-12-23T05:58:15.6542053Z   duration_ms: 18.709495
2026-12-23T05:58:15.6542541Z   type: 'test'
2026-12-23T05:58:15.6542965Z   ...
2026-12-23T05:58:15.6544085Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:58:15.6548130Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:58:15.6548847Z   ---
2026-12-23T05:58:15.6549298Z   duration_ms: 1.204479
2026-12-23T05:58:15.6549938Z   type: 'test'
2026-12-23T05:58:15.6550400Z   ...
2026-12-23T05:58:15.6551014Z # Subtest: timeout before commit permits safe retry
2026-12-23T05:58:15.6552422Z ok 3 - timeout before commit permits safe retry
2026-12-23T05:58:15.6553032Z   ---
2026-12-23T05:58:15.6553647Z   duration_ms: 0.216698
2026-12-23T05:58:15.6554186Z   type: 'test'
2026-12-23T05:58:15.6554677Z   ...
2026-12-23T05:58:15.6555393Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T05:58:15.6558736Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T05:58:15.6559449Z   ---
2026-12-23T05:58:15.6559878Z   duration_ms: 0.204794
2026-12-23T05:58:15.6560478Z   type: 'test'
2026-12-23T05:58:15.6560899Z   ...
2026-12-23T05:58:15.6561483Z # Subtest: decline and cancellation never create orders
2026-12-23T05:58:15.6562193Z ok 5 - decline and cancellation never create orders
2026-12-23T05:58:15.6562772Z   ---
2026-12-23T05:58:15.6563217Z   duration_ms: 0.238106
2026-12-23T05:58:15.6563846Z   type: 'test'
2026-12-23T05:58:15.6564307Z   ...
2026-12-23T05:58:15.6565010Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:58:15.6566008Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:58:15.6566712Z   ---
2026-12-23T05:58:15.6567120Z   duration_ms: 11.025211
2026-12-23T05:58:15.6567680Z   type: 'test'
2026-12-23T05:58:15.6568084Z   ...
2026-12-23T05:58:16.1698454Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:58:16.1699477Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:58:16.1700220Z   ---
2026-12-23T05:58:16.1700693Z   duration_ms: 921.176797
2026-12-23T05:58:16.1701187Z   type: 'test'
2026-12-23T05:58:16.1701736Z   ...
2026-12-23T05:58:16.1873965Z 1..7
2026-12-23T05:58:16.1874497Z # tests 7
2026-12-23T05:58:16.1874894Z # suites 0
2026-12-23T05:58:16.1875360Z # pass 7
2026-12-23T05:58:16.1875827Z # fail 0
2026-12-23T05:58:16.1876453Z # cancelled 0
2026-12-23T05:58:16.1876862Z # skipped 0
2026-12-23T05:58:16.1877158Z # todo 0
2026-12-23T05:58:16.1877553Z # duration_ms 1024.591259
2026-12-23T05:58:16.1957773Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T05:58:16.1958218Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T05:58:16.1985430Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:16.1985952Z ##[endgroup]
2026-12-23T05:58:16.2721361Z (node:8032) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:58:16.2722783Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:58:17.0465163Z 
2026-12-23T05:58:17.0486010Z Running 16 tests using 2 workers
2026-12-23T05:58:17.0487002Z 
2026-12-23T05:58:17.5459474Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (52ms)
2026-12-23T05:58:17.5559810Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (63ms)
2026-12-23T05:58:17.5797757Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (23ms)
2026-12-23T05:58:17.5882901Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (24ms)
2026-12-23T05:58:17.6122418Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (21ms)
2026-12-23T05:58:17.6282686Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (29ms)
2026-12-23T05:58:17.6371584Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (19ms)
2026-12-23T05:58:17.6475730Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (13ms)
2026-12-23T05:58:17.6565767Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (16ms)
2026-12-23T05:58:18.1879659Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (438ms)
2026-12-23T05:58:18.2091956Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (463ms)
2026-12-23T05:58:18.5566351Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (358ms)
2026-12-23T05:58:18.7631539Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (546ms)
2026-12-23T05:58:19.3103996Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (540ms)
2026-12-23T05:58:19.5671001Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (251ms)
2026-12-23T05:58:19.6778328Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (1.1s)
2026-12-23T05:58:19.7236064Z 
2026-12-23T05:58:19.7240670Z   16 passed (2.8s)
2026-12-23T05:58:20.2641271Z 
2026-12-23T05:58:20.2642204Z Running 16 tests using 2 workers
2026-12-23T05:58:20.2642626Z 
2026-12-23T05:58:20.7834342Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (44ms)
2026-12-23T05:58:20.8115687Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (20ms)
2026-12-23T05:58:20.8327949Z   ✘   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (76ms)
2026-12-23T05:58:20.8787399Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (35ms)
2026-12-23T05:58:21.4135332Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (75ms)
2026-12-23T05:58:21.4146009Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (51ms)
2026-12-23T05:58:21.9460920Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (48ms)
2026-12-23T05:58:21.9936214Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (69ms)
2026-12-23T05:58:22.0066455Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (35ms)
2026-12-23T05:58:23.0955948Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (525ms)
2026-12-23T05:58:23.1225637Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (545ms)
2026-12-23T05:58:23.4912789Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (389ms)
2026-12-23T05:58:24.1077157Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (548ms)
2026-12-23T05:58:24.7266761Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (1.2s)
2026-12-23T05:58:25.2050736Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (609ms)
2026-12-23T05:58:25.2450767Z   ✘  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (462ms)
2026-12-23T05:58:25.2864661Z 
2026-12-23T05:58:25.2869467Z 
2026-12-23T05:58:25.2877920Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T05:58:25.2878596Z 
2026-12-23T05:58:25.2879050Z     Error: API-TYPE price
2026-12-23T05:58:25.2879343Z 
2026-12-23T05:58:25.2879757Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:58:25.2880199Z 
2026-12-23T05:58:25.2880397Z     Expected: "number"
2026-12-23T05:58:25.2881199Z     Received: "string"
2026-12-23T05:58:25.2881504Z 
2026-12-23T05:58:25.2881744Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:58:25.2882516Z       38 |             const value=field(body,check.path);
2026-12-23T05:58:25.2883816Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:58:25.2885137Z          |                                                                                                                                            ^
2026-12-23T05:58:25.2886366Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:58:25.2887208Z       41 |           }
2026-12-23T05:58:25.2887654Z       42 |         }
2026-12-23T05:58:25.2888543Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-yHWzwy/tests/api.spec.ts:39:140
2026-12-23T05:58:25.2889200Z 
2026-12-23T05:58:25.2889419Z     Error: API-VALUE price
2026-12-23T05:58:25.2889723Z 
2026-12-23T05:58:25.2890008Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:58:25.2890260Z 
2026-12-23T05:58:25.2890419Z     Expected: 1200
2026-12-23T05:58:25.2890720Z     Received: "1200"
2026-12-23T05:58:25.2890954Z 
2026-12-23T05:58:25.2891179Z       38 |             const value=field(body,check.path);
2026-12-23T05:58:25.2891993Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:58:25.2892982Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:58:25.2893840Z          |                                                                                             ^
2026-12-23T05:58:25.2894282Z       41 |           }
2026-12-23T05:58:25.2894667Z       42 |         }
2026-12-23T05:58:25.2895623Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:58:25.2897355Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-yHWzwy/tests/api.spec.ts:40:93
2026-12-23T05:58:25.2898099Z 
2026-12-23T05:58:25.2900620Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T05:58:25.2901146Z 
2026-12-23T05:58:25.2901612Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:25.2902417Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:58:25.2902905Z     Usage:
2026-12-23T05:58:25.2903101Z 
2026-12-23T05:58:25.2904030Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:58:25.2904565Z 
2026-12-23T05:58:25.2904961Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:25.2905370Z 
2026-12-23T05:58:25.2905776Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:58:25.2906223Z 
2026-12-23T05:58:25.2906407Z     Error: API-CONTENT-TYPE
2026-12-23T05:58:25.2906643Z 
2026-12-23T05:58:25.2906827Z     expect(received).toMatch(expected)
2026-12-23T05:58:25.2907074Z 
2026-12-23T05:58:25.2907344Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T05:58:25.2907817Z     Received string:  "application/json-seq"
2026-12-23T05:58:25.2908120Z 
2026-12-23T05:58:25.2908355Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:58:25.2908935Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:58:25.2909683Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:58:25.2910261Z          |                                                 ^
2026-12-23T05:58:25.2910893Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:58:25.2911584Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:58:25.2912200Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:58:25.2912833Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-yHWzwy/tests/api.spec.ts:34:49
2026-12-23T05:58:25.2913257Z 
2026-12-23T05:58:25.2913909Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:58:25.2914396Z 
2026-12-23T05:58:25.2914883Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:25.2915622Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:58:25.2916180Z     Usage:
2026-12-23T05:58:25.2916327Z 
2026-12-23T05:58:25.2916830Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:58:25.2917289Z 
2026-12-23T05:58:25.2917630Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:25.2918018Z 
2026-12-23T05:58:25.2918526Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T05:58:25.2918918Z 
2026-12-23T05:58:25.2919100Z     Error: API-HEADER X-Stock-Version
2026-12-23T05:58:25.2919444Z 
2026-12-23T05:58:25.2919646Z     expect(received).toContain(expected) // indexOf
2026-12-23T05:58:25.2919930Z 
2026-12-23T05:58:25.2920107Z     Expected substring: "v2"
2026-12-23T05:58:25.2920508Z     Received string:    "v1"
2026-12-23T05:58:25.2920724Z 
2026-12-23T05:58:25.2921009Z       27 |         const headers = r.headers();
2026-12-23T05:58:25.2921535Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:58:25.2922154Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T05:58:25.2922743Z          |                                                                    ^
2026-12-23T05:58:25.2923187Z       30 |         }
2026-12-23T05:58:25.2923837Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T05:58:25.2924428Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:58:25.2925110Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-yHWzwy/tests/api.spec.ts:29:68
2026-12-23T05:58:25.2925721Z 
2026-12-23T05:58:25.2926198Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T05:58:25.2926643Z 
2026-12-23T05:58:25.2927093Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:25.2927900Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:58:25.2928424Z     Usage:
2026-12-23T05:58:25.2928597Z 
2026-12-23T05:58:25.2929071Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:58:25.2929497Z 
2026-12-23T05:58:25.2929943Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:25.2930240Z 
2026-12-23T05:58:25.2930664Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T05:58:25.2931125Z 
2026-12-23T05:58:25.2931249Z     Error: API-STATUS
2026-12-23T05:58:25.2931504Z 
2026-12-23T05:58:25.2931775Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:58:25.2932074Z 
2026-12-23T05:58:25.2932202Z     Expected: 204
2026-12-23T05:58:25.2932553Z     Received: 200
2026-12-23T05:58:25.2932744Z 
2026-12-23T05:58:25.2933027Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:58:25.2933426Z       24 |         }
2026-12-23T05:58:25.2934201Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:58:25.2934683Z          |                                          ^
2026-12-23T05:58:25.2935405Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:58:25.2936006Z       27 |         const headers = r.headers();
2026-12-23T05:58:25.2936500Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:58:25.2937202Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-yHWzwy/tests/api.spec.ts:25:42
2026-12-23T05:58:25.2937630Z 
2026-12-23T05:58:25.2938087Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T05:58:25.2938527Z 
2026-12-23T05:58:25.2938948Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:25.2939674Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:58:25.2940202Z     Usage:
2026-12-23T05:58:25.2940385Z 
2026-12-23T05:58:25.2940807Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:58:25.2941223Z 
2026-12-23T05:58:25.2941656Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:25.2941986Z 
2026-12-23T05:58:25.2942388Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T05:58:25.2942771Z 
2026-12-23T05:58:25.2943713Z     Error: API-JSON-PARSE
2026-12-23T05:58:25.3097775Z 
2026-12-23T05:58:25.3098407Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:58:25.3099633Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:58:25.3100505Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:58:25.3101073Z          |                                                           ^
2026-12-23T05:58:25.3101776Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:58:25.3102407Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:58:25.3102788Z       38 |             const value=field(body,check.path);
2026-12-23T05:58:25.3103605Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-yHWzwy/tests/api.spec.ts:35:59
2026-12-23T05:58:25.3104438Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-yHWzwy/tests/api.spec.ts:35:24
2026-12-23T05:58:25.3104910Z 
2026-12-23T05:58:25.3105697Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T05:58:25.3106184Z 
2026-12-23T05:58:25.3106596Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:25.3107426Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:58:25.3107919Z     Usage:
2026-12-23T05:58:25.3108050Z 
2026-12-23T05:58:25.3108535Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:58:25.3108980Z 
2026-12-23T05:58:25.3109396Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:25.3109727Z 
2026-12-23T05:58:25.3110207Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T05:58:25.3110567Z 
2026-12-23T05:58:25.3110683Z     Error: API-STATUS
2026-12-23T05:58:25.3110829Z 
2026-12-23T05:58:25.3111102Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:58:25.3111363Z 
2026-12-23T05:58:25.3111461Z     Expected: 404
2026-12-23T05:58:25.3111740Z     Received: 403
2026-12-23T05:58:25.3111924Z 
2026-12-23T05:58:25.3112150Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:58:25.3112446Z       24 |         }
2026-12-23T05:58:25.3112880Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:58:25.3113272Z          |                                          ^
2026-12-23T05:58:25.3114160Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:58:25.3114740Z       27 |         const headers = r.headers();
2026-12-23T05:58:25.3115221Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:58:25.3115846Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-yHWzwy/tests/api.spec.ts:25:42
2026-12-23T05:58:25.3116255Z 
2026-12-23T05:58:25.3116881Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T05:58:25.3117274Z 
2026-12-23T05:58:25.3117775Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:25.3118544Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:58:25.3118951Z     Usage:
2026-12-23T05:58:25.3119138Z 
2026-12-23T05:58:25.3119729Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:58:25.3120222Z 
2026-12-23T05:58:25.3120576Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:25.3120939Z 
2026-12-23T05:58:25.3121338Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T05:58:25.3121782Z 
2026-12-23T05:58:25.3121929Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T05:58:25.3122100Z 
2026-12-23T05:58:25.3122321Z     expect(received).toHaveLength(expected)
2026-12-23T05:58:25.3122575Z 
2026-12-23T05:58:25.3122678Z     Expected length: 1
2026-12-23T05:58:25.3123031Z     Received length: 2
2026-12-23T05:58:25.3123701Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T05:58:25.3124037Z 
2026-12-23T05:58:25.3124181Z       40 |         const body=await r.json();
2026-12-23T05:58:25.3124674Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T05:58:25.3125203Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T05:58:25.3125705Z          |                                                   ^
2026-12-23T05:58:25.3126459Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T05:58:25.3127208Z       44 |       });
2026-12-23T05:58:25.3127433Z       45 |     }
2026-12-23T05:58:25.3128108Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-yHWzwy/tests/sandbox.spec.ts:42:51
2026-12-23T05:58:25.3128489Z 
2026-12-23T05:58:25.3129013Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:58:25.3129757Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T05:58:25.3130625Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:25.3130902Z 
2026-12-23T05:58:25.3131265Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:58:25.3131932Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T05:58:25.3132672Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:25.3132946Z 
2026-12-23T05:58:25.3133623Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T05:58:25.3134058Z 
2026-12-23T05:58:25.3134442Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:25.3135401Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:58:25.3135950Z     Usage:
2026-12-23T05:58:25.3136105Z 
2026-12-23T05:58:25.3136647Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:58:25.3137078Z 
2026-12-23T05:58:25.3137410Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:25.3137677Z 
2026-12-23T05:58:25.3138057Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T05:58:25.3138391Z 
2026-12-23T05:58:25.3138519Z     Error: CRM-RECEIPT-MISSING
2026-12-23T05:58:25.3138696Z 
2026-12-23T05:58:25.3138893Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:58:25.3139115Z 
2026-12-23T05:58:25.3139227Z     - Expected  - 6
2026-12-23T05:58:25.3139545Z     + Received  + 1
2026-12-23T05:58:25.3139679Z 
2026-12-23T05:58:25.3139776Z     - Array [
2026-12-23T05:58:25.3139988Z     -   Object {
2026-12-23T05:58:25.3140256Z     -     "email": "qa@example.invalid",
2026-12-23T05:58:25.3140611Z     -     "message": "Synthetic QA fixture message",
2026-12-23T05:58:25.3140900Z     -   },
2026-12-23T05:58:25.3141103Z     - ]
2026-12-23T05:58:25.3141301Z     + Array []
2026-12-23T05:58:25.3141429Z 
2026-12-23T05:58:25.3141627Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T05:58:25.3141992Z       72 |       const body=await r.json();
2026-12-23T05:58:25.3142616Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T05:58:25.3143285Z          |                                                   ^
2026-12-23T05:58:25.3143860Z       74 |     });
2026-12-23T05:58:25.3144129Z       75 |   });
2026-12-23T05:58:25.3144339Z       76 | }
2026-12-23T05:58:25.3144806Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-yHWzwy/tests/sandbox.spec.ts:73:51
2026-12-23T05:58:25.3145186Z 
2026-12-23T05:58:25.3145575Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:58:25.3146254Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T05:58:25.3146925Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:25.3147198Z 
2026-12-23T05:58:25.3147563Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:58:25.3148180Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T05:58:25.3148830Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:25.3149097Z 
2026-12-23T05:58:25.3149498Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T05:58:25.3149883Z 
2026-12-23T05:58:25.3150250Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:25.3150887Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:58:25.3151274Z     Usage:
2026-12-23T05:58:25.3151395Z 
2026-12-23T05:58:25.3151814Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:58:25.3152208Z 
2026-12-23T05:58:25.3152549Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:25.3152813Z 
2026-12-23T05:58:25.3152899Z   8 failed
2026-12-23T05:58:25.3153388Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T05:58:25.3154437Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:58:25.3155252Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T05:58:25.3155941Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T05:58:25.3156683Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T05:58:25.3157406Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T05:58:25.3158109Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T05:58:25.3158811Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T05:58:25.3159311Z   8 passed (5.1s)
2026-12-23T05:58:25.8326397Z 
2026-12-23T05:58:25.8327173Z Running 16 tests using 2 workers
2026-12-23T05:58:25.8327573Z 
2026-12-23T05:58:26.3501649Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (55ms)
2026-12-23T05:58:26.3615753Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (48ms)
2026-12-23T05:58:26.3836781Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (24ms)
2026-12-23T05:58:26.4198751Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (27ms)
2026-12-23T05:58:26.4323131Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (9ms)
2026-12-23T05:58:26.4410221Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (51ms)
2026-12-23T05:58:26.4543219Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (17ms)
2026-12-23T05:58:26.4799835Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (18ms)
2026-12-23T05:58:26.9446152Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (375ms)
2026-12-23T05:58:27.1330911Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (61ms)
2026-12-23T05:58:27.3178701Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (361ms)
2026-12-23T05:58:27.7080644Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (489ms)
2026-12-23T05:58:27.7567434Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (431ms)
2026-12-23T05:58:28.1470320Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (430ms)
2026-12-23T05:58:28.2264988Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (462ms)
2026-12-23T05:58:28.4289473Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (276ms)
2026-12-23T05:58:28.4908218Z 
2026-12-23T05:58:28.4913135Z 
2026-12-23T05:58:28.4920870Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:58:28.4921908Z 
2026-12-23T05:58:28.4922085Z     Error: API-VALUE items
2026-12-23T05:58:28.4922335Z 
2026-12-23T05:58:28.4922597Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:58:28.4922851Z 
2026-12-23T05:58:28.4922972Z     - Expected  - 1
2026-12-23T05:58:28.4923212Z     + Received  + 1
2026-12-23T05:58:28.4923351Z 
2026-12-23T05:58:28.4923445Z       Array [
2026-12-23T05:58:28.4923939Z         Object {
2026-12-23T05:58:28.4924173Z           "page": 2,
2026-12-23T05:58:28.4924409Z     -     "sku": "T44",
2026-12-23T05:58:28.4924655Z     +     "sku": "T43",
2026-12-23T05:58:28.4924877Z         },
2026-12-23T05:58:28.4925080Z       ]
2026-12-23T05:58:28.4925199Z 
2026-12-23T05:58:28.4925457Z       38 |             const value=field(body,check.path);
2026-12-23T05:58:28.4926350Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:58:28.4927217Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:58:28.4927825Z          |                                                                                             ^
2026-12-23T05:58:28.4928157Z       41 |           }
2026-12-23T05:58:28.4928400Z       42 |         }
2026-12-23T05:58:28.4929186Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:58:28.4930160Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-yHWzwy/tests/api.spec.ts:40:93
2026-12-23T05:58:28.4930529Z 
2026-12-23T05:58:28.4931080Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:58:28.4931754Z 
2026-12-23T05:58:28.4932262Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:58:28.4933215Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:58:28.4933974Z     Usage:
2026-12-23T05:58:28.4934207Z 
2026-12-23T05:58:28.4934952Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:58:28.4935638Z 
2026-12-23T05:58:28.4936177Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:58:28.4936609Z 
2026-12-23T05:58:28.4936744Z   1 failed
2026-12-23T05:58:28.4937523Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:58:28.4938218Z   15 passed (2.7s)
2026-12-23T05:58:28.5033000Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T05:58:28.5191220Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T05:58:28.5191753Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T05:58:28.5216333Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:28.5216617Z ##[endgroup]
2026-12-23T05:58:28.5645667Z TAP version 13
2026-12-23T05:58:28.6086364Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T05:58:28.6096520Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T05:58:28.6097292Z   ---
2026-12-23T05:58:28.6097783Z   duration_ms: 0.980282
2026-12-23T05:58:28.6098489Z   type: 'test'
2026-12-23T05:58:28.6098950Z   ...
2026-12-23T05:58:28.6099458Z # Subtest: API-VALUE price
2026-12-23T05:58:28.6100066Z ok 2 - API-VALUE price
2026-12-23T05:58:28.6100573Z   ---
2026-12-23T05:58:28.6101043Z   duration_ms: 0.387599
2026-12-23T05:58:28.6101523Z   type: 'test'
2026-12-23T05:58:28.6101947Z   ...
2026-12-23T05:58:28.6102411Z # Subtest: ECONNREFUSED
2026-12-23T05:58:28.6103465Z ok 3 - ECONNREFUSED
2026-12-23T05:58:28.6104363Z   ---
2026-12-23T05:58:28.6104702Z   duration_ms: 0.093546
2026-12-23T05:58:28.6105489Z   type: 'test'
2026-12-23T05:58:28.6105989Z   ...
2026-12-23T05:58:28.6106582Z # Subtest: strict mode violation
2026-12-23T05:58:28.6107178Z ok 4 - strict mode violation
2026-12-23T05:58:28.6107674Z   ---
2026-12-23T05:58:28.6108100Z   duration_ms: 0.887271
2026-12-23T05:58:28.6108594Z   type: 'test'
2026-12-23T05:58:28.6109033Z   ...
2026-12-23T05:58:28.6109515Z # Subtest: arbitrary failure
2026-12-23T05:58:28.6112258Z ok 5 - arbitrary failure
2026-12-23T05:58:28.6113228Z   ---
2026-12-23T05:58:28.6113805Z   duration_ms: 0.295435
2026-12-23T05:58:28.6114192Z   type: 'test'
2026-12-23T05:58:28.6114512Z   ...
2026-12-23T05:58:28.6114986Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T05:58:28.6115585Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T05:58:28.6116024Z   ---
2026-12-23T05:58:28.6116337Z   duration_ms: 0.134642
2026-12-23T05:58:28.6116711Z   type: 'test'
2026-12-23T05:58:28.6117016Z   ...
2026-12-23T05:58:28.6118022Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:58:28.6119225Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:58:28.6119930Z   ---
2026-12-23T05:58:28.6126607Z   duration_ms: 0.986164
2026-12-23T05:58:28.6127159Z   type: 'test'
2026-12-23T05:58:28.6127595Z   ...
2026-12-23T05:58:28.6187337Z 1..7
2026-12-23T05:58:28.6187976Z # tests 7
2026-12-23T05:58:28.6188718Z # suites 0
2026-12-23T05:58:28.6189087Z # pass 7
2026-12-23T05:58:28.6189391Z # fail 0
2026-12-23T05:58:28.6189683Z # cancelled 0
2026-12-23T05:58:28.6190015Z # skipped 0
2026-12-23T05:58:28.6190311Z # todo 0
2026-12-23T05:58:28.6190658Z # duration_ms 65.090487
2026-12-23T05:58:28.6262314Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T05:58:28.6263248Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T05:58:28.6287208Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:28.6287490Z ##[endgroup]
2026-12-23T05:58:28.6760828Z TAP version 13
2026-12-23T05:58:29.2422580Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T05:58:29.2432612Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T05:58:29.2433758Z   ---
2026-12-23T05:58:29.2434368Z   duration_ms: 161.878345
2026-12-23T05:58:29.2434907Z   type: 'test'
2026-12-23T05:58:29.2435383Z   ...
2026-12-23T05:58:29.3770960Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T05:58:29.3774521Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T05:58:29.3775179Z   ---
2026-12-23T05:58:29.3775632Z   duration_ms: 134.790449
2026-12-23T05:58:29.3775988Z   type: 'test'
2026-12-23T05:58:29.3776272Z   ...
2026-12-23T05:58:29.5296678Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:58:29.5297721Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:58:29.5298346Z   ---
2026-12-23T05:58:29.5298681Z   duration_ms: 152.798896
2026-12-23T05:58:29.5299070Z   type: 'test'
2026-12-23T05:58:29.5299413Z   ...
2026-12-23T05:58:29.6557898Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:58:29.6559186Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:58:29.6559828Z   ---
2026-12-23T05:58:29.6560711Z   duration_ms: 126.628766
2026-12-23T05:58:29.6561141Z   type: 'test'
2026-12-23T05:58:29.6561419Z   ...
2026-12-23T05:58:29.7773116Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T05:58:29.7774400Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T05:58:29.7774812Z   ---
2026-12-23T05:58:29.7775147Z   duration_ms: 121.361035
2026-12-23T05:58:29.7775475Z   type: 'test'
2026-12-23T05:58:29.7775740Z   ...
2026-12-23T05:58:29.7952852Z 1..5
2026-12-23T05:58:29.7953245Z # tests 5
2026-12-23T05:58:29.7954008Z # suites 0
2026-12-23T05:58:29.7954336Z # pass 5
2026-12-23T05:58:29.7954613Z # fail 0
2026-12-23T05:58:29.7954889Z # cancelled 0
2026-12-23T05:58:29.7955671Z # skipped 0
2026-12-23T05:58:29.7964773Z # todo 0
2026-12-23T05:58:29.7975324Z # duration_ms 1129.705611
2026-12-23T05:58:29.8043899Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T05:58:29.8044456Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T05:58:29.8068144Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:29.8068431Z ##[endgroup]
2026-12-23T05:58:29.8507552Z TAP version 13
2026-12-23T05:58:30.2682460Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T05:58:30.2702579Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T05:58:30.2703723Z   ---
2026-12-23T05:58:30.2704313Z   duration_ms: 1.491198
2026-12-23T05:58:30.2704809Z   type: 'test'
2026-12-23T05:58:30.2705251Z   ...
2026-12-23T05:58:30.2705779Z # Subtest: rejects foreign run and site
2026-12-23T05:58:30.2706428Z ok 2 - rejects foreign run and site
2026-12-23T05:58:30.2706943Z   ---
2026-12-23T05:58:30.2707383Z   duration_ms: 0.304722
2026-12-23T05:58:30.2707920Z   type: 'test'
2026-12-23T05:58:30.2708344Z   ...
2026-12-23T05:58:30.2709077Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T05:58:30.2709934Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T05:58:30.2710544Z   ---
2026-12-23T05:58:30.2710962Z   duration_ms: 0.188601
2026-12-23T05:58:30.2711425Z   type: 'test'
2026-12-23T05:58:30.2711830Z   ...
2026-12-23T05:58:30.5507968Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T05:58:30.5508841Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T05:58:30.5509382Z   ---
2026-12-23T05:58:30.5509770Z   duration_ms: 293.228724
2026-12-23T05:58:30.5510031Z   type: 'test'
2026-12-23T05:58:30.5510246Z   ...
2026-12-23T05:58:30.5688499Z 1..4
2026-12-23T05:58:30.5688868Z # tests 4
2026-12-23T05:58:30.5689188Z # suites 0
2026-12-23T05:58:30.5689508Z # pass 4
2026-12-23T05:58:30.5689811Z # fail 0
2026-12-23T05:58:30.5690182Z # cancelled 0
2026-12-23T05:58:30.5690584Z # skipped 0
2026-12-23T05:58:30.5691339Z # todo 0
2026-12-23T05:58:30.5691766Z # duration_ms 729.316868
2026-12-23T05:58:30.5779924Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T05:58:30.5781453Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T05:58:30.5815304Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:30.5815720Z ##[endgroup]
2026-12-23T05:58:30.6279410Z TAP version 13
2026-12-23T05:58:31.6446838Z # Subtest: Chromium axe and keyboard clean
2026-12-23T05:58:31.6454424Z ok 1 - Chromium axe and keyboard clean
2026-12-23T05:58:31.6455711Z   ---
2026-12-23T05:58:31.6455986Z   duration_ms: 529.01292
2026-12-23T05:58:31.6456241Z   type: 'test'
2026-12-23T05:58:31.6456594Z   ...
2026-12-23T05:58:32.1202282Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T05:58:32.1204350Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T05:58:32.1205122Z   ---
2026-12-23T05:58:32.1205476Z   duration_ms: 476.011094
2026-12-23T05:58:32.1205881Z   type: 'test'
2026-12-23T05:58:32.1206180Z   ...
2026-12-23T05:58:32.1384765Z 1..2
2026-12-23T05:58:32.1385433Z # tests 2
2026-12-23T05:58:32.1387471Z # suites 0
2026-12-23T05:58:32.1388020Z # pass 2
2026-12-23T05:58:32.1388467Z # fail 0
2026-12-23T05:58:32.1388914Z # cancelled 0
2026-12-23T05:58:32.1389337Z # skipped 0
2026-12-23T05:58:32.1389729Z # todo 0
2026-12-23T05:58:32.1390195Z # duration_ms 1521.349649
2026-12-23T05:58:32.1475347Z ##[group]Run node --test scripts/check-competitive-performance.test.mjs
2026-12-23T05:58:32.1476183Z [36;1mnode --test scripts/check-competitive-performance.test.mjs[0m
2026-12-23T05:58:32.1509492Z shell: /usr/bin/bash -e {0}
2026-12-23T05:58:32.1510053Z ##[endgroup]
2026-12-23T05:58:32.1972304Z TAP version 13
2026-12-23T05:58:32.6232788Z # Subtest: lab median rejects invalid samples and detects regression
2026-12-23T05:58:32.6265675Z ok 1 - lab median rejects invalid samples and detects regression
2026-12-23T05:58:32.6284299Z   ---
2026-12-23T05:58:32.6285064Z   duration_ms: 1.449026
2026-12-23T05:58:32.6285430Z   type: 'test'
2026-12-23T05:58:32.6285716Z   ...
2026-12-23T05:58:33.7745478Z # Subtest: Chromium controlled latency on loopback fixture
2026-12-23T05:58:33.7746406Z ok 2 - Chromium controlled latency on loopback fixture
2026-12-23T05:58:33.7746842Z   ---
2026-12-23T05:58:33.7751392Z   duration_ms: 1168.941671
2026-12-23T05:58:33.7751870Z   type: 'test'
2026-12-23T05:58:33.7752265Z   ...
2026-12-23T05:58:33.7925093Z 1..2
2026-12-23T05:58:33.7925441Z # tests 2
2026-12-23T05:58:33.7926063Z # suites 0
2026-12-23T05:58:33.7926869Z # pass 2
2026-12-23T05:58:33.7927225Z # fail 0
2026-12-23T05:58:33.7927549Z # cancelled 0
2026-12-23T05:58:33.7929062Z # skipped 0
2026-12-23T05:58:33.7929357Z # todo 0
2026-12-23T05:58:33.7929683Z # duration_ms 1605.793847
2026-12-23T05:58:33.8056193Z Post job cleanup.
2026-12-23T05:58:33.9281880Z (node:9827) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:58:33.9283134Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:58:33.9458089Z Post job cleanup.
2026-12-23T05:58:34.0364392Z [command]/usr/bin/git version
2026-12-23T05:58:34.0407236Z git version 2.56.1
2026-12-23T05:58:34.0445092Z Temporarily overriding HOME='/home/runner/work/_temp/3fc22792-20ec-4e06-b2b6-258f92d1c669' before making global git config changes
2026-12-23T05:58:34.0447066Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:58:34.0448504Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:58:34.0490153Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:58:34.0525663Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:58:34.0797634Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:58:34.0839331Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:58:34.1132617Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:58:34.1179937Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:58:34.1702575Z Cleaning up orphan processes
2026-12-23T05:58:34.2024603Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
