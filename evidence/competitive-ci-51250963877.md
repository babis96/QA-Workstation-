2026-12-23T04:53:18.0617032Z Current runner version: '2.338.2'
2026-12-23T04:53:18.0636226Z ##[group]Runner Image Provisioner
2026-12-23T04:53:18.0636966Z Hosted Compute Agent
2026-12-23T04:53:18.0637382Z Version: 20261207.648
2026-12-23T04:53:18.0637871Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T04:53:18.0638386Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T04:53:18.0638933Z Worker ID: {c33929b8-68fa-438d-bfed-a93ac90ff5b8}
2026-12-23T04:53:18.0639464Z Region: us-west-2
2026-12-23T04:53:18.0639860Z Cloud: AWS
2026-12-23T04:53:18.0640233Z ##[endgroup]
2026-12-23T04:53:18.0641232Z ##[group]Operating System
2026-12-23T04:53:18.0641678Z Ubuntu
2026-12-23T04:53:18.0642063Z 26.04.1
2026-12-23T04:53:18.0642427Z LTS
2026-12-23T04:53:18.0642820Z ##[endgroup]
2026-12-23T04:53:18.0643211Z ##[group]Runner Image
2026-12-23T04:53:18.0643648Z Image: ubuntu-26.04
2026-12-23T04:53:18.0644268Z Version: 20261214.36.1
2026-12-23T04:53:18.0645239Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T04:53:18.0646542Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T04:53:18.0647242Z ##[endgroup]
2026-12-23T04:53:18.0648127Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T04:53:18.0650008Z Contents: read
2026-12-23T04:53:18.0650443Z Metadata: read
2026-12-23T04:53:18.0650861Z ##[endgroup]
2026-12-23T04:53:18.0652438Z Secret source: Actions
2026-12-23T04:53:18.0653140Z Cache mode: write
2026-12-23T04:53:18.0653621Z Prepare workflow directory
2026-12-23T04:53:18.0889196Z Prepare all required actions
2026-12-23T04:53:18.0942821Z Getting action download info
2026-12-23T04:53:18.5608601Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T04:53:19.3453301Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T04:53:19.4748022Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T04:53:19.7233101Z Complete job name: dashboard
2026-12-23T04:53:19.8050624Z ##[group]Run actions/checkout@v4
2026-12-23T04:53:19.8051811Z with:
2026-12-23T04:53:19.8052540Z   persist-credentials: false
2026-12-23T04:53:19.8053403Z   repository: babis96/QA-Workstation-
2026-12-23T04:53:19.8060387Z   token: ***
2026-12-23T04:53:19.8061141Z   ssh-strict: true
2026-12-23T04:53:19.8061902Z   ssh-user: git
2026-12-23T04:53:19.8062691Z   clean: true
2026-12-23T04:53:19.8063448Z   sparse-checkout-cone-mode: true
2026-12-23T04:53:19.8064359Z   fetch-depth: 1
2026-12-23T04:53:19.8065085Z   fetch-tags: false
2026-12-23T04:53:19.8066029Z   show-progress: true
2026-12-23T04:53:19.8066833Z   lfs: false
2026-12-23T04:53:19.8067561Z   submodules: false
2026-12-23T04:53:19.8068369Z   set-safe-directory: true
2026-12-23T04:53:19.8069244Z   allow-unsafe-pr-checkout: false
2026-12-23T04:53:19.8070362Z ##[endgroup]
2026-12-23T04:53:19.8906275Z Syncing repository: babis96/QA-Workstation-
2026-12-23T04:53:19.8909742Z ##[group]Getting Git version info
2026-12-23T04:53:19.8911608Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:53:19.8914042Z [command]/usr/bin/git version
2026-12-23T04:53:19.8918785Z git version 2.56.1
2026-12-23T04:53:19.8934293Z ##[endgroup]
2026-12-23T04:53:19.8945367Z Temporarily overriding HOME='/home/runner/work/_temp/b1159824-a54f-4151-9637-cb576a2e0f2e' before making global git config changes
2026-12-23T04:53:19.8957763Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:53:19.8960045Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:53:19.9033041Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:53:19.9038536Z ##[group]Initializing the repository
2026-12-23T04:53:19.9042304Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:53:19.9588637Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T04:53:19.9590829Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T04:53:19.9592306Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T04:53:19.9593502Z hint: call:
2026-12-23T04:53:19.9594182Z hint:
2026-12-23T04:53:19.9595036Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T04:53:19.9596190Z hint:
2026-12-23T04:53:19.9597105Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T04:53:19.9598539Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T04:53:19.9599686Z hint:
2026-12-23T04:53:19.9600367Z hint: 	git branch -m <name>
2026-12-23T04:53:19.9601156Z hint:
2026-12-23T04:53:19.9602126Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T04:53:19.9612643Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T04:53:19.9622670Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T04:53:19.9690729Z ##[endgroup]
2026-12-23T04:53:19.9692581Z ##[group]Disabling automatic garbage collection
2026-12-23T04:53:19.9693723Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T04:53:19.9719607Z ##[endgroup]
2026-12-23T04:53:19.9721289Z ##[group]Setting up auth
2026-12-23T04:53:19.9724816Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:53:19.9748491Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:53:20.1142063Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:53:20.1167800Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:53:20.1378676Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:53:20.1395905Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:53:20.1564753Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T04:53:20.1592692Z ##[endgroup]
2026-12-23T04:53:20.1593951Z ##[group]Fetching the repository
2026-12-23T04:53:20.1602270Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +30c02303371f5ed0f5d03ecba2b7fca1567fa3ad:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:53:20.8181198Z From https://github.com/babis96/QA-Workstation-
2026-12-23T04:53:20.8182094Z  * [new ref]         30c02303371f5ed0f5d03ecba2b7fca1567fa3ad -> origin/design/qa-competitive-advantage
2026-12-23T04:53:20.8184512Z ##[endgroup]
2026-12-23T04:53:20.8185300Z ##[group]Determining the checkout info
2026-12-23T04:53:20.8191763Z ##[endgroup]
2026-12-23T04:53:20.8198500Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T04:53:20.8245810Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T04:53:20.8267925Z ##[group]Checking out the ref
2026-12-23T04:53:20.8272073Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:53:20.8507739Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T04:53:20.8512711Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T04:53:20.8517668Z ##[endgroup]
2026-12-23T04:53:20.8560027Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T04:53:20.8578813Z 30c02303371f5ed0f5d03ecba2b7fca1567fa3ad
2026-12-23T04:53:20.8584275Z ##[group]Removing auth
2026-12-23T04:53:20.8587226Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:53:20.8607086Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:53:20.8794793Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:53:20.8811024Z http.https://github.com/.extraheader
2026-12-23T04:53:20.8815462Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T04:53:20.8836680Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:53:20.9012635Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:53:20.9033153Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:53:20.9203231Z ##[endgroup]
2026-12-23T04:53:20.9394876Z ##[group]Run actions/setup-node@v4
2026-12-23T04:53:20.9395188Z with:
2026-12-23T04:53:20.9395425Z   node-version: 22
2026-12-23T04:53:20.9395896Z   always-auth: false
2026-12-23T04:53:20.9396189Z   check-latest: false
2026-12-23T04:53:20.9398130Z   token: ***
2026-12-23T04:53:20.9398418Z ##[endgroup]
2026-12-23T04:53:21.1421639Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T04:53:21.1426135Z (node:2385) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:53:21.1427214Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:53:21.1428334Z ##[group]Environment details
2026-12-23T04:53:23.7477531Z node: v22.24.0
2026-12-23T04:53:23.7478273Z npm: 10.9.9
2026-12-23T04:53:23.7478653Z yarn: 1.22.22
2026-12-23T04:53:23.7479824Z ##[endgroup]
2026-12-23T04:53:23.7582506Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T04:53:23.7583025Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T04:53:24.0891009Z shell: /usr/bin/bash -e {0}
2026-12-23T04:53:24.0891563Z ##[endgroup]
2026-12-23T04:53:24.1709641Z TAP version 13
2026-12-23T04:53:24.3593897Z # Subtest: missing approval never reports coverage
2026-12-23T04:53:24.3600201Z ok 1 - missing approval never reports coverage
2026-12-23T04:53:24.3601264Z   ---
2026-12-23T04:53:24.3601734Z   duration_ms: 31.728709
2026-12-23T04:53:24.3602150Z   type: 'test'
2026-12-23T04:53:24.3616246Z   ...
2026-12-23T04:53:24.3616804Z # Subtest: approved scope retains missing requirements
2026-12-23T04:53:24.3617320Z ok 2 - approved scope retains missing requirements
2026-12-23T04:53:24.3617763Z   ---
2026-12-23T04:53:24.3618089Z   duration_ms: 32.257757
2026-12-23T04:53:24.3618402Z   type: 'test'
2026-12-23T04:53:24.3618750Z   ...
2026-12-23T04:53:24.3619204Z # Subtest: wrong run fails closed
2026-12-23T04:53:24.3619550Z ok 3 - wrong run fails closed
2026-12-23T04:53:24.3619857Z   ---
2026-12-23T04:53:24.3620114Z   duration_ms: 33.269252
2026-12-23T04:53:24.3620456Z   type: 'test'
2026-12-23T04:53:24.3620734Z   ...
2026-12-23T04:53:24.3621099Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:53:24.3621557Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:53:24.3621932Z   ---
2026-12-23T04:53:24.3622289Z   duration_ms: 30.272069
2026-12-23T04:53:24.3622618Z   type: 'test'
2026-12-23T04:53:24.3622825Z   ...
2026-12-23T04:53:24.3623077Z # Subtest: out of scope fails closed
2026-12-23T04:53:24.3623399Z ok 5 - out of scope fails closed
2026-12-23T04:53:24.3623644Z   ---
2026-12-23T04:53:24.3623872Z   duration_ms: 30.091077
2026-12-23T04:53:24.3624152Z   type: 'test'
2026-12-23T04:53:24.3624417Z   ...
2026-12-23T04:53:24.3691549Z 1..5
2026-12-23T04:53:24.3691892Z # tests 5
2026-12-23T04:53:24.3692602Z # suites 0
2026-12-23T04:53:24.3692907Z # pass 5
2026-12-23T04:53:24.3693262Z # fail 0
2026-12-23T04:53:24.3693553Z # cancelled 0
2026-12-23T04:53:24.3693837Z # skipped 0
2026-12-23T04:53:24.3694177Z # todo 0
2026-12-23T04:53:24.3694529Z # duration_ms 248.825539
2026-12-23T04:53:24.3755100Z ##[group]Run npm ci --ignore-scripts
2026-12-23T04:53:24.3755419Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T04:53:24.3785115Z shell: /usr/bin/bash -e {0}
2026-12-23T04:53:24.3785446Z ##[endgroup]
2026-12-23T04:53:25.9293976Z 
2026-12-23T04:53:25.9294929Z added 5 packages, and audited 6 packages in 2s
2026-12-23T04:53:25.9299285Z 
2026-12-23T04:53:25.9299481Z found 0 vulnerabilities
2026-12-23T04:53:25.9493569Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T04:53:25.9493970Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T04:53:25.9524760Z shell: /usr/bin/bash -e {0}
2026-12-23T04:53:25.9525121Z ##[endgroup]
2026-12-23T04:53:26.4695254Z Installing dependencies...
2026-12-23T04:53:26.4771403Z Switching to root user to install dependencies...
2026-12-23T04:53:26.5548784Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [152 B]
2026-12-23T04:53:26.5868284Z Hit:2 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T04:53:26.5925872Z Get:3 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T04:53:26.5999329Z Get:4 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T04:53:26.6089459Z Get:5 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T04:53:26.6242145Z Get:6 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T04:53:26.6497487Z Get:21 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T04:53:26.6733445Z Get:7 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T04:53:26.6808076Z Get:22 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T04:53:26.6840041Z Get:8 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T04:53:26.7192075Z Get:9 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T04:53:26.7292285Z Get:10 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T04:53:26.7425371Z Get:23 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T04:53:26.7605890Z Get:11 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T04:53:26.7716348Z Get:12 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T04:53:26.7759229Z Get:13 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T04:53:26.7785630Z Get:14 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T04:53:26.8105349Z Get:15 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T04:53:26.8213638Z Get:16 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T04:53:26.8477142Z Get:17 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T04:53:26.8536430Z Get:18 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T04:53:26.8619554Z Get:19 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T04:53:26.8649533Z Get:20 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T04:53:32.1203029Z Fetched 6229 kB in 0s (12.7 MB/s)
2026-12-23T04:53:32.7640909Z Reading package lists...
2026-12-23T04:53:32.7848271Z Reading package lists...
2026-12-23T04:53:32.9145553Z Building dependency tree...
2026-12-23T04:53:32.9151964Z Reading state information...
2026-12-23T04:53:32.9444013Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T04:53:32.9444730Z libasound2t64 set to manually installed.
2026-12-23T04:53:32.9445119Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:53:32.9445556Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T04:53:32.9446160Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:53:32.9446897Z libatk1.0-0t64 set to manually installed.
2026-12-23T04:53:32.9447325Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:53:32.9447682Z libatspi2.0-0t64 set to manually installed.
2026-12-23T04:53:32.9448145Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T04:53:32.9448486Z libcairo2 set to manually installed.
2026-12-23T04:53:32.9448830Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T04:53:32.9449194Z libcups2t64 set to manually installed.
2026-12-23T04:53:32.9449564Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T04:53:32.9449930Z libdbus-1-3 set to manually installed.
2026-12-23T04:53:32.9450282Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T04:53:32.9450973Z libdrm2 set to manually installed.
2026-12-23T04:53:32.9451337Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T04:53:32.9451709Z libgbm1 set to manually installed.
2026-12-23T04:53:32.9452125Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T04:53:32.9452468Z libglib2.0-0t64 set to manually installed.
2026-12-23T04:53:32.9452809Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T04:53:32.9453155Z libnspr4 set to manually installed.
2026-12-23T04:53:32.9453528Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T04:53:32.9453855Z libnss3 set to manually installed.
2026-12-23T04:53:32.9454183Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T04:53:32.9454493Z libx11-6 set to manually installed.
2026-12-23T04:53:32.9454834Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T04:53:32.9455138Z libxcb1 set to manually installed.
2026-12-23T04:53:32.9455526Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T04:53:32.9456014Z libxcomposite1 set to manually installed.
2026-12-23T04:53:32.9456330Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T04:53:32.9456675Z libxdamage1 set to manually installed.
2026-12-23T04:53:32.9457023Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T04:53:32.9457372Z libxext6 set to manually installed.
2026-12-23T04:53:32.9457690Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T04:53:32.9458005Z libxfixes3 set to manually installed.
2026-12-23T04:53:32.9458355Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T04:53:32.9458687Z libxkbcommon0 set to manually installed.
2026-12-23T04:53:32.9459017Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T04:53:32.9459365Z libxrandr2 set to manually installed.
2026-12-23T04:53:32.9459679Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T04:53:32.9460095Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T04:53:32.9460514Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T04:53:32.9460849Z libfontconfig1 set to manually installed.
2026-12-23T04:53:32.9461247Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T04:53:32.9461580Z libfreetype6 set to manually installed.
2026-12-23T04:53:32.9461948Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T04:53:32.9462358Z fonts-liberation set to manually installed.
2026-12-23T04:53:32.9874313Z Solving dependencies...
2026-12-23T04:53:33.0696641Z The following additional packages will be installed:
2026-12-23T04:53:33.0702635Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T04:53:33.0709719Z Recommended packages:
2026-12-23T04:53:33.0710027Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T04:53:33.2214308Z The following NEW packages will be installed:
2026-12-23T04:53:33.2215015Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T04:53:33.2222340Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T04:53:33.2222693Z   xfonts-utils
2026-12-23T04:53:33.2227912Z The following packages will be upgraded:
2026-12-23T04:53:33.2231906Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T04:53:33.2400691Z 3 upgraded, 9 newly installed, 0 to remove and 86 not upgraded.
2026-12-23T04:53:33.2401153Z Need to get 22.2 MB of archives.
2026-12-23T04:53:33.2401561Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T04:53:33.2402029Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [152 B]
2026-12-23T04:53:33.2553227Z Get:2 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T04:53:33.3045110Z Get:3 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T04:53:33.3566015Z Get:4 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T04:53:33.3603289Z Get:5 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T04:53:33.3900147Z Get:6 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T04:53:33.4578733Z Get:7 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T04:53:33.4615283Z Get:8 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T04:53:33.4637083Z Get:9 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T04:53:33.4698886Z Get:10 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T04:53:33.4766046Z Get:11 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T04:53:33.4807317Z Get:12 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T04:53:33.4855226Z Get:13 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T04:53:34.2100268Z Fetched 22.2 MB in 0s (86.2 MB/s)
2026-12-23T04:53:34.2694411Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T04:53:34.4256620Z (Reading database ... 
2026-12-23T04:53:34.4257204Z (Reading database ... 5%
2026-12-23T04:53:34.4257557Z (Reading database ... 10%
2026-12-23T04:53:34.4257818Z (Reading database ... 15%
2026-12-23T04:53:34.4258075Z (Reading database ... 20%
2026-12-23T04:53:34.4258319Z (Reading database ... 25%
2026-12-23T04:53:34.4258572Z (Reading database ... 30%
2026-12-23T04:53:34.4258837Z (Reading database ... 35%
2026-12-23T04:53:34.4259102Z (Reading database ... 40%
2026-12-23T04:53:34.4259351Z (Reading database ... 45%
2026-12-23T04:53:34.4259620Z (Reading database ... 50%
2026-12-23T04:53:34.7077439Z (Reading database ... 55%
2026-12-23T04:53:34.7656594Z (Reading database ... 60%
2026-12-23T04:53:34.8536005Z (Reading database ... 65%
2026-12-23T04:53:34.9195508Z (Reading database ... 70%
2026-12-23T04:53:35.0145109Z (Reading database ... 75%
2026-12-23T04:53:35.6120724Z (Reading database ... 80%
2026-12-23T04:53:36.5314527Z (Reading database ... 85%
2026-12-23T04:53:37.1172908Z (Reading database ... 90%
2026-12-23T04:53:38.1738458Z (Reading database ... 95%
2026-12-23T04:53:38.1739092Z (Reading database ... 100%
2026-12-23T04:53:38.1739785Z (Reading database ... 214573 files and directories currently installed.)
2026-12-23T04:53:38.1780962Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T04:53:38.1861167Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:53:38.2439747Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T04:53:38.2540921Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T04:53:38.2546176Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:53:38.3265526Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T04:53:38.3368263Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T04:53:38.3373659Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:53:38.3521585Z Selecting previously unselected package fonts-unifont.
2026-12-23T04:53:38.3624367Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T04:53:38.3628506Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:53:38.4603544Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T04:53:38.4706793Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T04:53:38.4812196Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:53:38.5659278Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:53:38.5685152Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:53:38.5946974Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:53:38.5961537Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:53:38.6214146Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:53:38.6228823Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:53:38.6383797Z Selecting previously unselected package xfonts-encodings.
2026-12-23T04:53:38.6483211Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T04:53:38.6486920Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:53:38.6655134Z Selecting previously unselected package xfonts-utils.
2026-12-23T04:53:38.6754240Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T04:53:38.6757452Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:53:38.7041704Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T04:53:38.7140722Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T04:53:38.7146011Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:53:38.7333205Z Selecting previously unselected package xfonts-scalable.
2026-12-23T04:53:38.7430962Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T04:53:38.7435266Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:53:38.7699462Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:53:38.7710733Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:53:38.7810361Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:53:38.7820483Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:53:38.7831325Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:53:38.7842161Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:53:38.7882932Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T04:53:38.7892836Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:53:38.7904788Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:53:38.7914247Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:53:38.7924677Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:53:38.7962495Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:53:38.8772646Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:53:38.9056265Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:53:42.0799638Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:53:42.0824402Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:53:42.0834720Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:53:42.8699212Z 
2026-12-23T04:53:42.8699936Z Running kernel seems to be up-to-date.
2026-12-23T04:53:42.8700436Z 
2026-12-23T04:53:42.8700578Z Restarting services...
2026-12-23T04:53:42.8761602Z 
2026-12-23T04:53:42.8762058Z Service restarts being deferred:
2026-12-23T04:53:42.8766692Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:53:42.8767011Z 
2026-12-23T04:53:42.8767226Z No containers need to be restarted.
2026-12-23T04:53:42.8767431Z 
2026-12-23T04:53:42.8767637Z No user sessions are running outdated binaries.
2026-12-23T04:53:42.8767946Z 
2026-12-23T04:53:42.8794545Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:53:43.6206905Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T04:53:43.9594329Z |                                                                                |   0% of 207.9 MiB
2026-12-23T04:53:44.0981417Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T04:53:44.2033564Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T04:53:44.3299814Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T04:53:44.4389338Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T04:53:44.5565223Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T04:53:44.6683038Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T04:53:44.7782079Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T04:53:44.9261880Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T04:53:45.0575583Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T04:53:45.1803745Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T04:53:47.4299375Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T04:53:47.4300993Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T04:53:47.7329533Z |                                                                                |   0% of 2.2 MiB
2026-12-23T04:53:47.7469019Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T04:53:47.7527545Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T04:53:47.7578715Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T04:53:47.7587925Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T04:53:47.7601020Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T04:53:47.7634494Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T04:53:47.7642234Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T04:53:47.7649255Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T04:53:47.7660203Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T04:53:47.7692107Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T04:53:47.8100270Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T04:53:47.8102012Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T04:53:48.1426296Z |                                                                                |   0% of 131.6 MiB
2026-12-23T04:53:48.2491810Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T04:53:48.3173801Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T04:53:48.3848088Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T04:53:48.4513961Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T04:53:48.5186489Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T04:53:48.6009655Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T04:53:48.6872764Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T04:53:48.7616611Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T04:53:48.8305156Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T04:53:48.9064383Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T04:53:50.5473129Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T04:53:50.5633464Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T04:53:50.5633956Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T04:53:50.5674914Z shell: /usr/bin/bash -e {0}
2026-12-23T04:53:50.5675435Z ##[endgroup]
2026-12-23T04:53:50.5877016Z Reading package lists...
2026-12-23T04:53:50.7235461Z Building dependency tree...
2026-12-23T04:53:50.7241885Z Reading state information...
2026-12-23T04:53:50.8017082Z Solving dependencies...
2026-12-23T04:53:50.8883703Z The following additional packages will be installed:
2026-12-23T04:53:50.8892602Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T04:53:50.8897748Z Suggested packages:
2026-12-23T04:53:50.8898161Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T04:53:50.8898638Z   fonts-arphic-uming fonts-nanum
2026-12-23T04:53:50.9027636Z The following NEW packages will be installed:
2026-12-23T04:53:50.9032217Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T04:53:50.9199164Z 0 upgraded, 4 newly installed, 0 to remove and 86 not upgraded.
2026-12-23T04:53:50.9199693Z Need to get 3607 kB of archives.
2026-12-23T04:53:50.9200067Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T04:53:50.9200536Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [152 B]
2026-12-23T04:53:50.9318589Z Get:2 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T04:53:50.9506782Z Get:3 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T04:53:50.9541276Z Get:4 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T04:53:50.9641840Z Get:5 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T04:53:51.1755468Z Fetched 3607 kB in 0s (58.7 MB/s)
2026-12-23T04:53:51.1897066Z Selecting previously unselected package poppler-data.
2026-12-23T04:53:51.1925058Z (Reading database ... 
2026-12-23T04:53:51.1925623Z (Reading database ... 5%
2026-12-23T04:53:51.1926221Z (Reading database ... 10%
2026-12-23T04:53:51.1926577Z (Reading database ... 15%
2026-12-23T04:53:51.1926997Z (Reading database ... 20%
2026-12-23T04:53:51.1927327Z (Reading database ... 25%
2026-12-23T04:53:51.1927753Z (Reading database ... 30%
2026-12-23T04:53:51.1928178Z (Reading database ... 35%
2026-12-23T04:53:51.1928464Z (Reading database ... 40%
2026-12-23T04:53:51.1928718Z (Reading database ... 45%
2026-12-23T04:53:51.1928966Z (Reading database ... 50%
2026-12-23T04:53:51.1946303Z (Reading database ... 55%
2026-12-23T04:53:51.1960390Z (Reading database ... 60%
2026-12-23T04:53:51.1975862Z (Reading database ... 65%
2026-12-23T04:53:51.1999048Z (Reading database ... 70%
2026-12-23T04:53:51.2019999Z (Reading database ... 75%
2026-12-23T04:53:51.2150970Z (Reading database ... 80%
2026-12-23T04:53:51.2299351Z (Reading database ... 85%
2026-12-23T04:53:51.2322436Z (Reading database ... 90%
2026-12-23T04:53:51.2587511Z (Reading database ... 95%
2026-12-23T04:53:51.2587863Z (Reading database ... 100%
2026-12-23T04:53:51.2588369Z (Reading database ... 214840 files and directories currently installed.)
2026-12-23T04:53:51.2628753Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T04:53:51.2634511Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T04:53:51.3347626Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T04:53:51.3451296Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T04:53:51.3459314Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:53:51.3642544Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T04:53:51.3743031Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:53:51.3748462Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:53:51.4027044Z Selecting previously unselected package poppler-utils.
2026-12-23T04:53:51.4128615Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:53:51.4132159Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:53:51.4464017Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:53:51.4476126Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T04:53:51.4516231Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:53:51.4526555Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:53:51.4540178Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:53:51.4620336Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:53:51.4632037Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:53:51.4639773Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:53:51.7912561Z 
2026-12-23T04:53:51.7913447Z Running kernel seems to be up-to-date.
2026-12-23T04:53:51.7913931Z 
2026-12-23T04:53:51.7914109Z Restarting services...
2026-12-23T04:53:51.7973521Z 
2026-12-23T04:53:51.7974004Z Service restarts being deferred:
2026-12-23T04:53:51.7974583Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:53:51.7974837Z 
2026-12-23T04:53:51.7975027Z No containers need to be restarted.
2026-12-23T04:53:51.7975263Z 
2026-12-23T04:53:51.7975493Z No user sessions are running outdated binaries.
2026-12-23T04:53:51.7975945Z 
2026-12-23T04:53:51.7976251Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:53:52.5203410Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T04:53:52.5203916Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T04:53:52.5232707Z shell: /usr/bin/bash -e {0}
2026-12-23T04:53:52.5232977Z env:
2026-12-23T04:53:52.5233241Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T04:53:52.5233598Z ##[endgroup]
2026-12-23T04:53:52.5575176Z TAP version 13
2026-12-23T04:53:53.2283015Z # Subtest: Chromium renders approved coverage
2026-12-23T04:53:53.2286242Z ok 1 - Chromium renders approved coverage
2026-12-23T04:53:53.2286884Z   ---
2026-12-23T04:53:53.2287138Z   duration_ms: 325.349433
2026-12-23T04:53:53.2287400Z   type: 'test'
2026-12-23T04:53:53.4600220Z   ...
2026-12-23T04:53:53.4600699Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:53:53.4601470Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:53:53.4601956Z   ---
2026-12-23T04:53:53.4602412Z   duration_ms: 173.039507
2026-12-23T04:53:53.4602794Z   type: 'test'
2026-12-23T04:53:53.4603309Z   ...
2026-12-23T04:53:53.4603736Z # Subtest: financial report rejects foreign site
2026-12-23T04:53:53.4607181Z ok 3 - financial report rejects foreign site
2026-12-23T04:53:53.4607559Z   ---
2026-12-23T04:53:53.4607892Z   duration_ms: 30.572759
2026-12-23T04:53:53.4608194Z   type: 'test'
2026-12-23T04:53:53.4608559Z   ...
2026-12-23T04:53:54.8636769Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T04:53:54.8637832Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T04:53:54.8638359Z   ---
2026-12-23T04:53:54.8639275Z   duration_ms: 655.483656
2026-12-23T04:53:54.8639605Z   type: 'test'
2026-12-23T04:53:54.8639967Z   ...
2026-12-23T04:53:54.8640466Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:53:54.8641274Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:53:54.8641699Z   ---
2026-12-23T04:53:54.8641924Z   duration_ms: 777.060814
2026-12-23T04:53:54.8642233Z   type: 'test'
2026-12-23T04:53:54.8642459Z   ...
2026-12-23T04:53:55.7710757Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:53:55.7711848Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:53:55.7713006Z   ---
2026-12-23T04:53:55.7713336Z   duration_ms: 876.096223
2026-12-23T04:53:55.7713778Z   type: 'test'
2026-12-23T04:53:55.7714117Z   ...
2026-12-23T04:53:55.7714470Z # Subtest: evidence report rejects foreign scope
2026-12-23T04:53:55.7714904Z ok 7 - evidence report rejects foreign scope
2026-12-23T04:53:55.7715322Z   ---
2026-12-23T04:53:55.7715585Z   duration_ms: 31.535513
2026-12-23T04:53:55.7716150Z   type: 'test'
2026-12-23T04:53:55.7716416Z   ...
2026-12-23T04:53:56.3863262Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T04:53:56.3864103Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T04:53:56.3864747Z   ---
2026-12-23T04:53:56.3865060Z   duration_ms: 644.502935
2026-12-23T04:53:56.3865389Z   type: 'test'
2026-12-23T04:53:56.3865904Z   ...
2026-12-23T04:53:56.3987576Z 1..8
2026-12-23T04:53:56.3988049Z # tests 8
2026-12-23T04:53:56.3988334Z # suites 0
2026-12-23T04:53:56.3988595Z # pass 8
2026-12-23T04:53:56.3988852Z # fail 0
2026-12-23T04:53:56.3989067Z # cancelled 0
2026-12-23T04:53:56.3989344Z # skipped 0
2026-12-23T04:53:56.3989545Z # todo 0
2026-12-23T04:53:56.3989775Z # duration_ms 3849.197215
2026-12-23T04:53:56.4075215Z ##[group]Run actions/upload-artifact@v4
2026-12-23T04:53:56.4075543Z with:
2026-12-23T04:53:56.4076099Z   name: synthetic-financial-visual-proof
2026-12-23T04:53:56.4076383Z   path: /tmp/competitive-financial*
2026-12-23T04:53:56.4076623Z   retention-days: 1
2026-12-23T04:53:56.4076860Z   if-no-files-found: error
2026-12-23T04:53:56.4077124Z   compression-level: 6
2026-12-23T04:53:56.4077337Z   overwrite: false
2026-12-23T04:53:56.4077564Z   include-hidden-files: false
2026-12-23T04:53:56.4077798Z ##[endgroup]
2026-12-23T04:53:56.5304217Z (node:3869) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:53:56.5304862Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:53:56.5369694Z With the provided path, there will be 5 files uploaded
2026-12-23T04:53:56.5370420Z Artifact name is valid!
2026-12-23T04:53:56.5370866Z Root directory input is valid!
2026-12-23T04:53:56.8868498Z Beginning upload of artifact content to blob storage
2026-12-23T04:53:56.9156057Z (node:3869) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T04:53:57.5814808Z Uploaded bytes 413093
2026-12-23T04:53:57.6747968Z Finished uploading artifact content to blob storage!
2026-12-23T04:53:57.6749168Z SHA256 digest of uploaded artifact zip is 954c8bd2a6359e01c535e4bd14b0fa7689070130a7f9c9d1f6015e81c3870cf5
2026-12-23T04:53:57.6749722Z Finalizing artifact upload
2026-12-23T04:53:58.1987849Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17627414328
2026-12-23T04:53:58.1988595Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 413093 bytes. Artifact ID is 17627414328
2026-12-23T04:53:58.1993195Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51250963877/artifacts/17627414328
2026-12-23T04:53:58.2102245Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T04:53:58.2102701Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T04:53:58.2132004Z shell: /usr/bin/bash -e {0}
2026-12-23T04:53:58.2132291Z ##[endgroup]
2026-12-23T04:53:58.2509279Z TAP version 13
2026-12-23T04:53:58.5553111Z # (node:3888) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:53:58.5554050Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:54:00.0815503Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:54:00.0821181Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:54:00.0821625Z   ---
2026-12-23T04:54:00.0821937Z   duration_ms: 1524.585595
2026-12-23T04:54:00.0822290Z   type: 'test'
2026-12-23T04:54:00.0822609Z   ...
2026-12-23T04:54:01.5958777Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:54:01.5959411Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T04:54:01.5959925Z   ---
2026-12-23T04:54:01.5960318Z   duration_ms: 1511.017342
2026-12-23T04:54:01.5960633Z   type: 'test'
2026-12-23T04:54:01.5960893Z   ...
2026-12-23T04:54:01.7032609Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T04:54:01.7033412Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T04:54:01.7034021Z   ---
2026-12-23T04:54:01.7034310Z   duration_ms: 114.178186
2026-12-23T04:54:01.7034649Z   type: 'test'
2026-12-23T04:54:01.7034926Z   ...
2026-12-23T04:54:01.8005486Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T04:54:01.8006794Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T04:54:01.8007210Z   ---
2026-12-23T04:54:01.8007672Z   duration_ms: 97.147445
2026-12-23T04:54:01.8008070Z   type: 'test'
2026-12-23T04:54:01.8008364Z   ...
2026-12-23T04:54:01.8958002Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T04:54:01.8958641Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T04:54:01.8959215Z   ---
2026-12-23T04:54:01.8959552Z   duration_ms: 95.266139
2026-12-23T04:54:01.8960049Z   type: 'test'
2026-12-23T04:54:01.8960355Z   ...
2026-12-23T04:54:01.9892708Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T04:54:01.9893381Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T04:54:01.9893875Z   ---
2026-12-23T04:54:01.9894178Z   duration_ms: 93.279933
2026-12-23T04:54:01.9894493Z   type: 'test'
2026-12-23T04:54:01.9894874Z   ...
2026-12-23T04:54:02.0834015Z # Subtest: Chromium adapter generic unknown
2026-12-23T04:54:02.0834665Z ok 7 - Chromium adapter generic unknown
2026-12-23T04:54:02.0834982Z   ---
2026-12-23T04:54:02.0835366Z   duration_ms: 93.255656
2026-12-23T04:54:02.0836210Z   type: 'test'
2026-12-23T04:54:02.0836466Z   ...
2026-12-23T04:54:02.1691395Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T04:54:02.1692205Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T04:54:02.1692676Z   ---
2026-12-23T04:54:02.1692909Z   duration_ms: 86.14018
2026-12-23T04:54:02.1693173Z   type: 'test'
2026-12-23T04:54:02.1693427Z   ...
2026-12-23T04:54:02.2983679Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T04:54:02.2984224Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T04:54:02.2984586Z   ---
2026-12-23T04:54:02.2984828Z   duration_ms: 129.273365
2026-12-23T04:54:02.2985089Z   type: 'test'
2026-12-23T04:54:02.2985835Z   ...
2026-12-23T04:54:02.4134492Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T04:54:02.4135354Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T04:54:02.4135944Z   ---
2026-12-23T04:54:02.4136211Z   duration_ms: 115.098626
2026-12-23T04:54:02.4136551Z   type: 'test'
2026-12-23T04:54:02.4136856Z   ...
2026-12-23T04:54:02.5355939Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T04:54:02.5356874Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T04:54:02.5357409Z   ---
2026-12-23T04:54:02.5357671Z   duration_ms: 122.082252
2026-12-23T04:54:02.5357943Z   type: 'test'
2026-12-23T04:54:02.5358153Z   ...
2026-12-23T04:54:02.6557267Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T04:54:02.6558147Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T04:54:02.6558452Z   ---
2026-12-23T04:54:02.6558744Z   duration_ms: 120.040659
2026-12-23T04:54:02.6559007Z   type: 'test'
2026-12-23T04:54:02.6559228Z   ...
2026-12-23T04:54:02.7915521Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T04:54:02.7916797Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T04:54:02.7917451Z   ---
2026-12-23T04:54:02.7917961Z   duration_ms: 131.511104
2026-12-23T04:54:02.7918356Z   type: 'test'
2026-12-23T04:54:02.7918805Z   ...
2026-12-23T04:54:02.7919552Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T04:54:02.7920348Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T04:54:02.7921001Z   ---
2026-12-23T04:54:02.7921398Z   duration_ms: 0.593442
2026-12-23T04:54:02.7922586Z   type: 'test'
2026-12-23T04:54:02.7922985Z   ...
2026-12-23T04:54:02.7923510Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T04:54:02.7924059Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T04:54:02.7924464Z   ---
2026-12-23T04:54:02.7924811Z   duration_ms: 0.124652
2026-12-23T04:54:02.7925115Z   type: 'test'
2026-12-23T04:54:02.7925435Z   ...
2026-12-23T04:54:02.7926051Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T04:54:02.7926606Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T04:54:02.7927079Z   ---
2026-12-23T04:54:02.7927344Z   duration_ms: 0.111939
2026-12-23T04:54:02.7927649Z   type: 'test'
2026-12-23T04:54:02.7928023Z   ...
2026-12-23T04:54:02.7928611Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T04:54:02.7929284Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T04:54:02.7929748Z   ---
2026-12-23T04:54:02.7930058Z   duration_ms: 0.348529
2026-12-23T04:54:02.7930343Z   type: 'test'
2026-12-23T04:54:02.7930634Z   ...
2026-12-23T04:54:02.7931091Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T04:54:02.7931700Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T04:54:02.7932188Z   ---
2026-12-23T04:54:02.7932530Z   duration_ms: 0.097408
2026-12-23T04:54:02.7932868Z   type: 'test'
2026-12-23T04:54:02.7933141Z   ...
2026-12-23T04:54:02.7933550Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T04:54:02.7934071Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T04:54:02.7934453Z   ---
2026-12-23T04:54:02.7934771Z   duration_ms: 0.101576
2026-12-23T04:54:02.7935054Z   type: 'test'
2026-12-23T04:54:02.7935329Z   ...
2026-12-23T04:54:04.7438669Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:54:04.7439598Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:54:04.7440238Z   ---
2026-12-23T04:54:04.7440546Z   duration_ms: 1952.06668
2026-12-23T04:54:04.7440852Z   type: 'test'
2026-12-23T04:54:04.7441175Z   ...
2026-12-23T04:54:06.7891169Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:54:06.7893290Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:54:06.7893880Z   ---
2026-12-23T04:54:06.7894240Z   duration_ms: 2045.129017
2026-12-23T04:54:06.7894604Z   type: 'test'
2026-12-23T04:54:06.7894946Z   ...
2026-12-23T04:54:06.7895385Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T04:54:06.7896438Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T04:54:06.7896929Z   ---
2026-12-23T04:54:06.7897242Z   duration_ms: 0.469913
2026-12-23T04:54:06.7897568Z   type: 'test'
2026-12-23T04:54:06.7897855Z   ...
2026-12-23T04:54:08.8480710Z # Subtest: functional guarded platform fixture generic
2026-12-23T04:54:08.8482134Z ok 23 - functional guarded platform fixture generic
2026-12-23T04:54:08.8482776Z   ---
2026-12-23T04:54:08.8483625Z   duration_ms: 2058.947228
2026-12-23T04:54:08.8484032Z   type: 'test'
2026-12-23T04:54:08.8484329Z   ...
2026-12-23T04:54:10.9239052Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T04:54:10.9239637Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T04:54:10.9240022Z   ---
2026-12-23T04:54:10.9240374Z   duration_ms: 2075.443527
2026-12-23T04:54:10.9240628Z   type: 'test'
2026-12-23T04:54:10.9240863Z   ...
2026-12-23T04:54:12.9878100Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T04:54:12.9879276Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T04:54:12.9879803Z   ---
2026-12-23T04:54:12.9880798Z   duration_ms: 2064.03558
2026-12-23T04:54:12.9881105Z   type: 'test'
2026-12-23T04:54:12.9881383Z   ...
2026-12-23T04:54:15.0366317Z # Subtest: functional guarded platform fixture Magento
2026-12-23T04:54:15.0367183Z ok 26 - functional guarded platform fixture Magento
2026-12-23T04:54:15.0367503Z   ---
2026-12-23T04:54:15.0367743Z   duration_ms: 2048.56961
2026-12-23T04:54:15.0368109Z   type: 'test'
2026-12-23T04:54:15.0368331Z   ...
2026-12-23T04:54:17.0887750Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T04:54:17.0888837Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T04:54:17.0889480Z   ---
2026-12-23T04:54:17.0889863Z   duration_ms: 2048.643662
2026-12-23T04:54:17.0890301Z   type: 'test'
2026-12-23T04:54:17.0890699Z   ...
2026-12-23T04:54:17.0891240Z # Subtest: financial threshold boundaries after discount
2026-12-23T04:54:17.0891861Z ok 28 - financial threshold boundaries after discount
2026-12-23T04:54:17.0892359Z   ---
2026-12-23T04:54:17.0892727Z   duration_ms: 0.501535
2026-12-23T04:54:17.0893055Z   type: 'test'
2026-12-23T04:54:17.0893382Z   ...
2026-12-23T04:54:17.0893801Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:54:17.0894377Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:54:17.0894740Z   ---
2026-12-23T04:54:17.0895012Z   duration_ms: 0.202062
2026-12-23T04:54:17.0895337Z   type: 'test'
2026-12-23T04:54:17.0895594Z   ...
2026-12-23T04:54:17.0896476Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T04:54:17.0897012Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T04:54:17.0897416Z   ---
2026-12-23T04:54:17.0897664Z   duration_ms: 0.167021
2026-12-23T04:54:17.0897897Z   type: 'test'
2026-12-23T04:54:17.0898139Z   ...
2026-12-23T04:54:17.0898499Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T04:54:17.0898935Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T04:54:17.0899212Z   ---
2026-12-23T04:54:17.0899467Z   duration_ms: 0.285927
2026-12-23T04:54:17.0899690Z   type: 'test'
2026-12-23T04:54:17.0899880Z   ...
2026-12-23T04:54:17.2464966Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:54:17.2466331Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:54:17.2466809Z   ---
2026-12-23T04:54:17.2467112Z   duration_ms: 160.093334
2026-12-23T04:54:17.2467416Z   type: 'test'
2026-12-23T04:54:17.2467712Z   ...
2026-12-23T04:54:18.2752523Z # Subtest: guarded selector recovery approved
2026-12-23T04:54:18.2753729Z ok 33 - guarded selector recovery approved
2026-12-23T04:54:18.2754063Z   ---
2026-12-23T04:54:18.2754362Z   duration_ms: 1028.663865
2026-12-23T04:54:18.2754641Z   type: 'test'
2026-12-23T04:54:18.2754859Z   ...
2026-12-23T04:54:19.2851424Z # Subtest: guarded selector recovery missing
2026-12-23T04:54:19.2852093Z ok 34 - guarded selector recovery missing
2026-12-23T04:54:19.2852487Z   ---
2026-12-23T04:54:19.2852758Z   duration_ms: 1009.8968
2026-12-23T04:54:19.2853063Z   type: 'test'
2026-12-23T04:54:19.2853316Z   ...
2026-12-23T04:54:20.2889883Z # Subtest: guarded selector recovery wrong-path
2026-12-23T04:54:20.2891214Z ok 35 - guarded selector recovery wrong-path
2026-12-23T04:54:20.2891706Z   ---
2026-12-23T04:54:20.2892043Z   duration_ms: 1002.329847
2026-12-23T04:54:20.2892352Z   type: 'test'
2026-12-23T04:54:20.2892654Z   ...
2026-12-23T04:54:21.4827987Z # Subtest: guarded selector recovery ambiguous
2026-12-23T04:54:21.4828497Z ok 36 - guarded selector recovery ambiguous
2026-12-23T04:54:21.4828863Z   ---
2026-12-23T04:54:21.4829109Z   duration_ms: 1194.721894
2026-12-23T04:54:21.4829364Z   type: 'test'
2026-12-23T04:54:21.4829633Z   ...
2026-12-23T04:54:22.5764264Z # Subtest: guarded selector recovery wrong-target
2026-12-23T04:54:22.5764939Z ok 37 - guarded selector recovery wrong-target
2026-12-23T04:54:22.5765292Z   ---
2026-12-23T04:54:22.5765552Z   duration_ms: 1096.782809
2026-12-23T04:54:22.5766060Z   type: 'test'
2026-12-23T04:54:22.5766350Z   ...
2026-12-23T04:54:22.5905063Z 1..37
2026-12-23T04:54:22.5905520Z # tests 37
2026-12-23T04:54:22.5906313Z # suites 0
2026-12-23T04:54:22.5906698Z # pass 37
2026-12-23T04:54:22.5907085Z # fail 0
2026-12-23T04:54:22.5907397Z # cancelled 0
2026-12-23T04:54:22.5907715Z # skipped 0
2026-12-23T04:54:22.5908098Z # todo 0
2026-12-23T04:54:22.5908473Z # duration_ms 24348.025309
2026-12-23T04:54:22.5969415Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T04:54:22.5969821Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T04:54:22.5998257Z shell: /usr/bin/bash -e {0}
2026-12-23T04:54:22.5998615Z ##[endgroup]
2026-12-23T04:54:22.6343442Z TAP version 13
2026-12-23T04:54:22.9662510Z # (node:6409) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:54:22.9663414Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:54:22.9768975Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T04:54:22.9770945Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T04:54:22.9771588Z   ---
2026-12-23T04:54:22.9771952Z   duration_ms: 6.676087
2026-12-23T04:54:22.9772228Z   type: 'test'
2026-12-23T04:54:22.9772536Z   ...
2026-12-23T04:54:22.9775350Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:54:22.9776358Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:54:22.9776844Z   ---
2026-12-23T04:54:22.9777161Z   duration_ms: 0.837861
2026-12-23T04:54:22.9777539Z   type: 'test'
2026-12-23T04:54:22.9777820Z   ...
2026-12-23T04:54:22.9778247Z # Subtest: timeout before commit permits safe retry
2026-12-23T04:54:22.9778840Z ok 3 - timeout before commit permits safe retry
2026-12-23T04:54:22.9779273Z   ---
2026-12-23T04:54:22.9779568Z   duration_ms: 0.902466
2026-12-23T04:54:22.9779970Z   type: 'test'
2026-12-23T04:54:22.9780266Z   ...
2026-12-23T04:54:22.9780697Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T04:54:22.9781337Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T04:54:22.9781758Z   ---
2026-12-23T04:54:22.9782088Z   duration_ms: 0.158633
2026-12-23T04:54:22.9782451Z   type: 'test'
2026-12-23T04:54:22.9782751Z   ...
2026-12-23T04:54:22.9783179Z # Subtest: decline and cancellation never create orders
2026-12-23T04:54:22.9783748Z ok 5 - decline and cancellation never create orders
2026-12-23T04:54:22.9784177Z   ---
2026-12-23T04:54:22.9784479Z   duration_ms: 0.187562
2026-12-23T04:54:22.9784862Z   type: 'test'
2026-12-23T04:54:22.9785146Z   ...
2026-12-23T04:54:22.9786325Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:54:22.9787151Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:54:22.9787591Z   ---
2026-12-23T04:54:22.9787927Z   duration_ms: 4.963407
2026-12-23T04:54:22.9788315Z   type: 'test'
2026-12-23T04:54:22.9788619Z   ...
2026-12-23T04:54:23.4603609Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:54:23.4605089Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:54:23.4605598Z   ---
2026-12-23T04:54:23.4606221Z   duration_ms: 782.577552
2026-12-23T04:54:23.4606737Z   type: 'test'
2026-12-23T04:54:23.4607080Z   ...
2026-12-23T04:54:23.4734582Z 1..7
2026-12-23T04:54:23.4734935Z # tests 7
2026-12-23T04:54:23.4735163Z # suites 0
2026-12-23T04:54:23.4735421Z # pass 7
2026-12-23T04:54:23.4735871Z # fail 0
2026-12-23T04:54:23.4736106Z # cancelled 0
2026-12-23T04:54:23.4736339Z # skipped 0
2026-12-23T04:54:23.4736571Z # todo 0
2026-12-23T04:54:23.4736825Z # duration_ms 847.233398
2026-12-23T04:54:23.4792011Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T04:54:23.4792364Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T04:54:23.4821144Z shell: /usr/bin/bash -e {0}
2026-12-23T04:54:23.4821439Z ##[endgroup]
2026-12-23T04:54:23.5295102Z (node:6488) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:54:23.5296290Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:54:24.0947338Z 
2026-12-23T04:54:24.0967697Z Running 16 tests using 2 workers
2026-12-23T04:54:24.0968193Z 
2026-12-23T04:54:24.4668008Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (42ms)
2026-12-23T04:54:24.4863251Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (43ms)
2026-12-23T04:54:24.4934144Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (18ms)
2026-12-23T04:54:24.5092953Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (11ms)
2026-12-23T04:54:24.5155932Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (24ms)
2026-12-23T04:54:24.5221874Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (10ms)
2026-12-23T04:54:24.5391319Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (14ms)
2026-12-23T04:54:24.5433205Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (21ms)
2026-12-23T04:54:24.5526224Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (10ms)
2026-12-23T04:54:24.9564955Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (344ms)
2026-12-23T04:54:24.9711292Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (325ms)
2026-12-23T04:54:25.2218233Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (259ms)
2026-12-23T04:54:25.3787044Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (403ms)
2026-12-23T04:54:25.5445361Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (314ms)
2026-12-23T04:54:25.7254363Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (339ms)
2026-12-23T04:54:25.7800561Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (230ms)
2026-12-23T04:54:25.8218237Z 
2026-12-23T04:54:25.8221394Z   16 passed (1.8s)
2026-12-23T04:54:26.2296591Z 
2026-12-23T04:54:26.2302811Z Running 16 tests using 2 workers
2026-12-23T04:54:26.2303294Z 
2026-12-23T04:54:26.6350834Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (40ms)
2026-12-23T04:54:26.6351703Z   ✘   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (52ms)
2026-12-23T04:54:26.6551958Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (16ms)
2026-12-23T04:54:26.7069080Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (29ms)
2026-12-23T04:54:27.0746359Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (49ms)
2026-12-23T04:54:27.1223446Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (42ms)
2026-12-23T04:54:27.4695365Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (32ms)
2026-12-23T04:54:27.5261055Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (37ms)
2026-12-23T04:54:27.5383356Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (48ms)
2026-12-23T04:54:28.2730765Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (347ms)
2026-12-23T04:54:28.3378399Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (377ms)
2026-12-23T04:54:28.5602510Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (281ms)
2026-12-23T04:54:28.8328307Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (431ms)
2026-12-23T04:54:28.8711505Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (304ms)
2026-12-23T04:54:29.2383253Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (304ms)
2026-12-23T04:54:29.6134895Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (345ms)
2026-12-23T04:54:29.6595015Z 
2026-12-23T04:54:29.6598804Z 
2026-12-23T04:54:29.6605268Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T04:54:29.6606002Z 
2026-12-23T04:54:29.6606213Z     Error: API-TYPE price
2026-12-23T04:54:29.6606393Z 
2026-12-23T04:54:29.6607121Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:54:29.6607463Z 
2026-12-23T04:54:29.6607645Z     Expected: "number"
2026-12-23T04:54:29.6608126Z     Received: "string"
2026-12-23T04:54:29.6608328Z 
2026-12-23T04:54:29.6608549Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:54:29.6609004Z       38 |             const value=field(body,check.path);
2026-12-23T04:54:29.6609765Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:54:29.6610668Z          |                                                                                                                                            ^
2026-12-23T04:54:29.6611370Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:54:29.6611893Z       41 |           }
2026-12-23T04:54:29.6612145Z       42 |         }
2026-12-23T04:54:29.6612583Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-uJX6iK/tests/api.spec.ts:39:140
2026-12-23T04:54:29.6612909Z 
2026-12-23T04:54:29.6613055Z     Error: API-VALUE price
2026-12-23T04:54:29.6613191Z 
2026-12-23T04:54:29.6613357Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:54:29.6613596Z 
2026-12-23T04:54:29.6613687Z     Expected: 1200
2026-12-23T04:54:29.6613945Z     Received: "1200"
2026-12-23T04:54:29.6614050Z 
2026-12-23T04:54:29.6614243Z       38 |             const value=field(body,check.path);
2026-12-23T04:54:29.6614823Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:54:29.6615526Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:54:29.6616206Z          |                                                                                             ^
2026-12-23T04:54:29.6616530Z       41 |           }
2026-12-23T04:54:29.6616804Z       42 |         }
2026-12-23T04:54:29.6617443Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:54:29.6618442Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-uJX6iK/tests/api.spec.ts:40:93
2026-12-23T04:54:29.6619077Z 
2026-12-23T04:54:29.6620733Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T04:54:29.6621068Z 
2026-12-23T04:54:29.6621447Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:54:29.6621987Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:54:29.6622329Z     Usage:
2026-12-23T04:54:29.6622466Z 
2026-12-23T04:54:29.6622922Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:54:29.6623239Z 
2026-12-23T04:54:29.6623495Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:29.6623743Z 
2026-12-23T04:54:29.6624085Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:54:29.6624349Z 
2026-12-23T04:54:29.6624480Z     Error: API-CONTENT-TYPE
2026-12-23T04:54:29.6624645Z 
2026-12-23T04:54:29.6624751Z     expect(received).toMatch(expected)
2026-12-23T04:54:29.6624956Z 
2026-12-23T04:54:29.6625139Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T04:54:29.6625498Z     Received string:  "application/json-seq"
2026-12-23T04:54:29.6625876Z 
2026-12-23T04:54:29.6626065Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:54:29.6626473Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:54:29.6626989Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:54:29.6627448Z          |                                                 ^
2026-12-23T04:54:29.6627854Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:54:29.6628391Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:54:29.6628804Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:54:29.6629259Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-uJX6iK/tests/api.spec.ts:34:49
2026-12-23T04:54:29.6629561Z 
2026-12-23T04:54:29.6629934Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:54:29.6630226Z 
2026-12-23T04:54:29.6630550Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:54:29.6631117Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:54:29.6631462Z     Usage:
2026-12-23T04:54:29.6631620Z 
2026-12-23T04:54:29.6631948Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:54:29.6632298Z 
2026-12-23T04:54:29.6632577Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:29.6632873Z 
2026-12-23T04:54:29.6633213Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T04:54:29.6633497Z 
2026-12-23T04:54:29.6633642Z     Error: API-HEADER X-Stock-Version
2026-12-23T04:54:29.6633794Z 
2026-12-23T04:54:29.6633965Z     expect(received).toContain(expected) // indexOf
2026-12-23T04:54:29.6634193Z 
2026-12-23T04:54:29.6634311Z     Expected substring: "v2"
2026-12-23T04:54:29.6634580Z     Received string:    "v1"
2026-12-23T04:54:29.6634724Z 
2026-12-23T04:54:29.6634946Z       27 |         const headers = r.headers();
2026-12-23T04:54:29.6635289Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:54:29.6635902Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T04:54:29.6636347Z          |                                                                    ^
2026-12-23T04:54:29.6636623Z       30 |         }
2026-12-23T04:54:29.6637027Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T04:54:29.6637418Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:54:29.6637909Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-uJX6iK/tests/api.spec.ts:29:68
2026-12-23T04:54:29.6638300Z 
2026-12-23T04:54:29.6638598Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T04:54:29.6638909Z 
2026-12-23T04:54:29.6639238Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:54:29.6639732Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:54:29.6640044Z     Usage:
2026-12-23T04:54:29.6640217Z 
2026-12-23T04:54:29.6640540Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:54:29.6640853Z 
2026-12-23T04:54:29.6641102Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:29.6641335Z 
2026-12-23T04:54:29.6641689Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T04:54:29.6641959Z 
2026-12-23T04:54:29.6642075Z     Error: API-STATUS
2026-12-23T04:54:29.6642184Z 
2026-12-23T04:54:29.6642398Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:54:29.6642604Z 
2026-12-23T04:54:29.6642691Z     Expected: 204
2026-12-23T04:54:29.6642955Z     Received: 200
2026-12-23T04:54:29.6643075Z 
2026-12-23T04:54:29.6643267Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:54:29.6643533Z       24 |         }
2026-12-23T04:54:29.6643898Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:54:29.6644231Z          |                                          ^
2026-12-23T04:54:29.6644753Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:54:29.6645146Z       27 |         const headers = r.headers();
2026-12-23T04:54:29.6645482Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:54:29.6646138Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-uJX6iK/tests/api.spec.ts:25:42
2026-12-23T04:54:29.6646409Z 
2026-12-23T04:54:29.6646735Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T04:54:29.6647033Z 
2026-12-23T04:54:29.6647331Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:54:29.6647908Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:54:29.6648284Z     Usage:
2026-12-23T04:54:29.6648431Z 
2026-12-23T04:54:29.6648772Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:54:29.6649195Z 
2026-12-23T04:54:29.6649463Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:29.6649727Z 
2026-12-23T04:54:29.6650007Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T04:54:29.6650288Z 
2026-12-23T04:54:29.6650446Z     Error: API-JSON-PARSE
2026-12-23T04:54:29.6650611Z 
2026-12-23T04:54:29.6650818Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:54:29.6651392Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:54:29.6651893Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:54:29.6652323Z          |                                                           ^
2026-12-23T04:54:29.6652765Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:54:29.6653202Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:54:29.6653562Z       38 |             const value=field(body,check.path);
2026-12-23T04:54:29.6654024Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-uJX6iK/tests/api.spec.ts:35:59
2026-12-23T04:54:29.6654582Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-uJX6iK/tests/api.spec.ts:35:24
2026-12-23T04:54:29.6654885Z 
2026-12-23T04:54:29.6655219Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T04:54:29.6655506Z 
2026-12-23T04:54:29.6655951Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:54:29.6656491Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:54:29.6656872Z     Usage:
2026-12-23T04:54:29.6657003Z 
2026-12-23T04:54:29.6657321Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:54:29.6657619Z 
2026-12-23T04:54:29.6657915Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:29.6658127Z 
2026-12-23T04:54:29.6658433Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T04:54:29.6658721Z 
2026-12-23T04:54:29.6658840Z     Error: API-STATUS
2026-12-23T04:54:29.6658975Z 
2026-12-23T04:54:29.6659166Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:54:29.6659389Z 
2026-12-23T04:54:29.6659477Z     Expected: 404
2026-12-23T04:54:29.6659741Z     Received: 403
2026-12-23T04:54:29.6659851Z 
2026-12-23T04:54:29.6660040Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:54:29.6660318Z       24 |         }
2026-12-23T04:54:29.6660680Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:54:29.6661068Z          |                                          ^
2026-12-23T04:54:29.6661555Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:54:29.6661985Z       27 |         const headers = r.headers();
2026-12-23T04:54:29.6662367Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:54:29.6662859Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-uJX6iK/tests/api.spec.ts:25:42
2026-12-23T04:54:29.6663141Z 
2026-12-23T04:54:29.6663523Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T04:54:29.6663837Z 
2026-12-23T04:54:29.6664122Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:54:29.6664677Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:54:29.6665052Z     Usage:
2026-12-23T04:54:29.6665184Z 
2026-12-23T04:54:29.6665547Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:54:29.6665986Z 
2026-12-23T04:54:29.6666306Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:29.6666546Z 
2026-12-23T04:54:29.6666834Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T04:54:29.6667150Z 
2026-12-23T04:54:29.6667296Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T04:54:29.6667480Z 
2026-12-23T04:54:29.6667613Z     expect(received).toHaveLength(expected)
2026-12-23T04:54:29.6667802Z 
2026-12-23T04:54:29.6667912Z     Expected length: 1
2026-12-23T04:54:29.6668169Z     Received length: 2
2026-12-23T04:54:29.6668553Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T04:54:29.6668816Z 
2026-12-23T04:54:29.6668988Z       40 |         const body=await r.json();
2026-12-23T04:54:29.6669354Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T04:54:29.6669748Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T04:54:29.6670156Z          |                                                   ^
2026-12-23T04:54:29.6670701Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T04:54:29.6671199Z       44 |       });
2026-12-23T04:54:29.6671424Z       45 |     }
2026-12-23T04:54:29.6671817Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-uJX6iK/tests/sandbox.spec.ts:42:51
2026-12-23T04:54:29.6672135Z 
2026-12-23T04:54:29.6672458Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:54:29.6673005Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T04:54:29.6673570Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:29.6673858Z 
2026-12-23T04:54:29.6674147Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:54:29.6674681Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T04:54:29.6675245Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:29.6675450Z 
2026-12-23T04:54:29.6675997Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T04:54:29.6676329Z 
2026-12-23T04:54:29.6676610Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:54:29.6677144Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:54:29.6677554Z     Usage:
2026-12-23T04:54:29.6677680Z 
2026-12-23T04:54:29.6678061Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:54:29.6678359Z 
2026-12-23T04:54:29.6678652Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:29.6678879Z 
2026-12-23T04:54:29.6679159Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T04:54:29.6679434Z 
2026-12-23T04:54:29.6796692Z     Error: CRM-RECEIPT-MISSING
2026-12-23T04:54:29.6797162Z 
2026-12-23T04:54:29.6797399Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:54:29.6797584Z 
2026-12-23T04:54:29.6797679Z     - Expected  - 6
2026-12-23T04:54:29.6797860Z     + Received  + 1
2026-12-23T04:54:29.6797993Z 
2026-12-23T04:54:29.6798060Z     - Array [
2026-12-23T04:54:29.6798225Z     -   Object {
2026-12-23T04:54:29.6798422Z     -     "email": "qa@example.invalid",
2026-12-23T04:54:29.6798717Z     -     "message": "Synthetic QA fixture message",
2026-12-23T04:54:29.6798950Z     -   },
2026-12-23T04:54:29.6799104Z     - ]
2026-12-23T04:54:29.6799245Z     + Array []
2026-12-23T04:54:29.6799338Z 
2026-12-23T04:54:29.6799517Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T04:54:29.6799801Z       72 |       const body=await r.json();
2026-12-23T04:54:29.6800290Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T04:54:29.6800718Z          |                                                   ^
2026-12-23T04:54:29.6800958Z       74 |     });
2026-12-23T04:54:29.6801132Z       75 |   });
2026-12-23T04:54:29.6801285Z       76 | }
2026-12-23T04:54:29.6801625Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-uJX6iK/tests/sandbox.spec.ts:73:51
2026-12-23T04:54:29.6801917Z 
2026-12-23T04:54:29.6802326Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:54:29.6802863Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T04:54:29.6803384Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:29.6803585Z 
2026-12-23T04:54:29.6803832Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:54:29.6804278Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T04:54:29.6804735Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:29.6804926Z 
2026-12-23T04:54:29.6805200Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T04:54:29.6805501Z 
2026-12-23T04:54:29.6805986Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:54:29.6806457Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:54:29.6806988Z     Usage:
2026-12-23T04:54:29.6807070Z 
2026-12-23T04:54:29.6807377Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:54:29.6807659Z 
2026-12-23T04:54:29.6807981Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:29.6808183Z 
2026-12-23T04:54:29.6808257Z   8 failed
2026-12-23T04:54:29.6808607Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T04:54:29.6809170Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:54:29.6809661Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T04:54:29.6810125Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T04:54:29.6810612Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T04:54:29.6811074Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T04:54:29.6811544Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T04:54:29.6812025Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T04:54:29.6812349Z   8 passed (3.5s)
2026-12-23T04:54:30.0773546Z 
2026-12-23T04:54:30.0774252Z Running 16 tests using 2 workers
2026-12-23T04:54:30.0774507Z 
2026-12-23T04:54:30.4689287Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (39ms)
2026-12-23T04:54:30.4717775Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (37ms)
2026-12-23T04:54:30.4977247Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (23ms)
2026-12-23T04:54:30.5222363Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (15ms)
2026-12-23T04:54:30.5283294Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (32ms)
2026-12-23T04:54:30.5381918Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (12ms)
2026-12-23T04:54:30.5537601Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (11ms)
2026-12-23T04:54:30.5663130Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (9ms)
2026-12-23T04:54:30.9360783Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (312ms)
2026-12-23T04:54:31.0172276Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (38ms)
2026-12-23T04:54:31.2272236Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (283ms)
2026-12-23T04:54:31.4308381Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (342ms)
2026-12-23T04:54:31.6217943Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (387ms)
2026-12-23T04:54:31.7682133Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (336ms)
2026-12-23T04:54:31.9577283Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (333ms)
2026-12-23T04:54:32.0157905Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (242ms)
2026-12-23T04:54:32.0626068Z 
2026-12-23T04:54:32.0629583Z 
2026-12-23T04:54:32.0635201Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:54:32.0635556Z 
2026-12-23T04:54:32.0635779Z     Error: API-VALUE items
2026-12-23T04:54:32.0635935Z 
2026-12-23T04:54:32.0636088Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:54:32.0636296Z 
2026-12-23T04:54:32.0636397Z     - Expected  - 1
2026-12-23T04:54:32.0636632Z     + Received  + 1
2026-12-23T04:54:32.0636725Z 
2026-12-23T04:54:32.0636805Z       Array [
2026-12-23T04:54:32.0636968Z         Object {
2026-12-23T04:54:32.0637137Z           "page": 2,
2026-12-23T04:54:32.0637307Z     -     "sku": "T44",
2026-12-23T04:54:32.0637470Z     +     "sku": "T43",
2026-12-23T04:54:32.0637627Z         },
2026-12-23T04:54:32.0637808Z       ]
2026-12-23T04:54:32.0637886Z 
2026-12-23T04:54:32.0638019Z       38 |             const value=field(body,check.path);
2026-12-23T04:54:32.0638537Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:54:32.0639159Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:54:32.0639584Z          |                                                                                             ^
2026-12-23T04:54:32.0639852Z       41 |           }
2026-12-23T04:54:32.0640015Z       42 |         }
2026-12-23T04:54:32.0640571Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:54:32.0641270Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-uJX6iK/tests/api.spec.ts:40:93
2026-12-23T04:54:32.0641540Z 
2026-12-23T04:54:32.0642062Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:54:32.0642652Z 
2026-12-23T04:54:32.0643037Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:54:32.0643682Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:54:32.0644065Z     Usage:
2026-12-23T04:54:32.0644166Z 
2026-12-23T04:54:32.0644746Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:54:32.0645085Z 
2026-12-23T04:54:32.0645375Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:54:32.0645630Z 
2026-12-23T04:54:32.0645875Z   1 failed
2026-12-23T04:54:32.0646363Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:54:32.0646763Z   15 passed (2.0s)
2026-12-23T04:54:32.0726018Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T04:54:32.0809597Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T04:54:32.0809971Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T04:54:32.0841072Z shell: /usr/bin/bash -e {0}
2026-12-23T04:54:32.0841330Z ##[endgroup]
2026-12-23T04:54:32.1193719Z TAP version 13
2026-12-23T04:54:32.1497484Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T04:54:32.1500169Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T04:54:32.1500627Z   ---
2026-12-23T04:54:32.1501114Z   duration_ms: 0.720925
2026-12-23T04:54:32.1501498Z   type: 'test'
2026-12-23T04:54:32.1501823Z   ...
2026-12-23T04:54:32.1504140Z # Subtest: API-VALUE price
2026-12-23T04:54:32.1507842Z ok 2 - API-VALUE price
2026-12-23T04:54:32.1508183Z   ---
2026-12-23T04:54:32.1508442Z   duration_ms: 0.302269
2026-12-23T04:54:32.1508699Z   type: 'test'
2026-12-23T04:54:32.1508935Z   ...
2026-12-23T04:54:32.1509181Z # Subtest: ECONNREFUSED
2026-12-23T04:54:32.1509478Z ok 3 - ECONNREFUSED
2026-12-23T04:54:32.1509810Z   ---
2026-12-23T04:54:32.1510035Z   duration_ms: 0.070517
2026-12-23T04:54:32.1510339Z   type: 'test'
2026-12-23T04:54:32.1510604Z   ...
2026-12-23T04:54:32.1510917Z # Subtest: strict mode violation
2026-12-23T04:54:32.1516736Z ok 4 - strict mode violation
2026-12-23T04:54:32.1517069Z   ---
2026-12-23T04:54:32.1517306Z   duration_ms: 0.775524
2026-12-23T04:54:32.1517615Z   type: 'test'
2026-12-23T04:54:32.1517835Z   ...
2026-12-23T04:54:32.1518076Z # Subtest: arbitrary failure
2026-12-23T04:54:32.1518359Z ok 5 - arbitrary failure
2026-12-23T04:54:32.1518591Z   ---
2026-12-23T04:54:32.1518791Z   duration_ms: 0.231925
2026-12-23T04:54:32.1519025Z   type: 'test'
2026-12-23T04:54:32.1519241Z   ...
2026-12-23T04:54:32.1519545Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T04:54:32.1519935Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T04:54:32.1520227Z   ---
2026-12-23T04:54:32.1520443Z   duration_ms: 0.105018
2026-12-23T04:54:32.1520677Z   type: 'test'
2026-12-23T04:54:32.1520887Z   ...
2026-12-23T04:54:32.1521364Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:54:32.1522004Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:54:32.1522403Z   ---
2026-12-23T04:54:32.1522625Z   duration_ms: 0.766935
2026-12-23T04:54:32.1522866Z   type: 'test'
2026-12-23T04:54:32.1523084Z   ...
2026-12-23T04:54:32.1572978Z 1..7
2026-12-23T04:54:32.1573261Z # tests 7
2026-12-23T04:54:32.1573483Z # suites 0
2026-12-23T04:54:32.1573700Z # pass 7
2026-12-23T04:54:32.1573915Z # fail 0
2026-12-23T04:54:32.1574127Z # cancelled 0
2026-12-23T04:54:32.1574348Z # skipped 0
2026-12-23T04:54:32.1574551Z # todo 0
2026-12-23T04:54:32.1574780Z # duration_ms 46.13125
2026-12-23T04:54:32.1629177Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T04:54:32.1629551Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T04:54:32.1658019Z shell: /usr/bin/bash -e {0}
2026-12-23T04:54:32.1658228Z ##[endgroup]
2026-12-23T04:54:32.2052625Z TAP version 13
2026-12-23T04:54:32.6483387Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T04:54:32.6483770Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T04:54:32.6483998Z   ---
2026-12-23T04:54:32.6484169Z   duration_ms: 138.594618
2026-12-23T04:54:32.6484595Z   type: 'test'
2026-12-23T04:54:32.6484747Z   ...
2026-12-23T04:54:32.7433747Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T04:54:32.7434110Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T04:54:32.7434352Z   ---
2026-12-23T04:54:32.7434513Z   duration_ms: 95.51531
2026-12-23T04:54:32.7434696Z   type: 'test'
2026-12-23T04:54:32.7434849Z   ...
2026-12-23T04:54:32.8706134Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T04:54:32.8707277Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T04:54:32.8707785Z   ---
2026-12-23T04:54:32.8708050Z   duration_ms: 127.33441
2026-12-23T04:54:32.8708341Z   type: 'test'
2026-12-23T04:54:32.8708657Z   ...
2026-12-23T04:54:32.9712914Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T04:54:32.9713487Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T04:54:32.9713810Z   ---
2026-12-23T04:54:32.9714031Z   duration_ms: 100.817339
2026-12-23T04:54:32.9714268Z   type: 'test'
2026-12-23T04:54:32.9714549Z   ...
2026-12-23T04:54:33.0697626Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T04:54:33.0698536Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T04:54:33.0699074Z   ---
2026-12-23T04:54:33.0699804Z   duration_ms: 98.756609
2026-12-23T04:54:33.0707660Z   type: 'test'
2026-12-23T04:54:33.0708138Z   ...
2026-12-23T04:54:33.0847940Z 1..5
2026-12-23T04:54:33.0848184Z # tests 5
2026-12-23T04:54:33.0848408Z # suites 0
2026-12-23T04:54:33.0848634Z # pass 5
2026-12-23T04:54:33.0848844Z # fail 0
2026-12-23T04:54:33.0849060Z # cancelled 0
2026-12-23T04:54:33.0849305Z # skipped 0
2026-12-23T04:54:33.0849517Z # todo 0
2026-12-23T04:54:33.0849748Z # duration_ms 888.062053
2026-12-23T04:54:33.0908490Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T04:54:33.0909079Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T04:54:33.0949517Z shell: /usr/bin/bash -e {0}
2026-12-23T04:54:33.0949812Z ##[endgroup]
2026-12-23T04:54:33.1308517Z TAP version 13
2026-12-23T04:54:33.4431960Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T04:54:33.4447691Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T04:54:33.4448622Z   ---
2026-12-23T04:54:33.4448995Z   duration_ms: 1.219237
2026-12-23T04:54:33.4449385Z   type: 'test'
2026-12-23T04:54:33.4449721Z   ...
2026-12-23T04:54:33.4450134Z # Subtest: rejects foreign run and site
2026-12-23T04:54:33.4450604Z ok 2 - rejects foreign run and site
2026-12-23T04:54:33.4451006Z   ---
2026-12-23T04:54:33.4451313Z   duration_ms: 0.245025
2026-12-23T04:54:33.4451687Z   type: 'test'
2026-12-23T04:54:33.4452032Z   ...
2026-12-23T04:54:33.4452590Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T04:54:33.4453216Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T04:54:33.4453681Z   ---
2026-12-23T04:54:33.4454011Z   duration_ms: 0.148351
2026-12-23T04:54:33.4454376Z   type: 'test'
2026-12-23T04:54:33.4454673Z   ...
2026-12-23T04:54:33.6666700Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T04:54:33.6667515Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T04:54:33.6667960Z   ---
2026-12-23T04:54:33.6668224Z   duration_ms: 231.366118
2026-12-23T04:54:33.6668491Z   type: 'test'
2026-12-23T04:54:33.6668690Z   ...
2026-12-23T04:54:33.6799414Z 1..4
2026-12-23T04:54:33.6800254Z # tests 4
2026-12-23T04:54:33.6800891Z # suites 0
2026-12-23T04:54:33.6801095Z # pass 4
2026-12-23T04:54:33.6801240Z # fail 0
2026-12-23T04:54:33.6801389Z # cancelled 0
2026-12-23T04:54:33.6801561Z # skipped 0
2026-12-23T04:54:33.6801702Z # todo 0
2026-12-23T04:54:33.6801894Z # duration_ms 557.473654
2026-12-23T04:54:33.6900149Z Post job cleanup.
2026-12-23T04:54:33.7834561Z (node:7928) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:54:33.7835518Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:54:33.7997986Z Post job cleanup.
2026-12-23T04:54:33.8680863Z [command]/usr/bin/git version
2026-12-23T04:54:33.8714676Z git version 2.56.1
2026-12-23T04:54:33.8739388Z Temporarily overriding HOME='/home/runner/work/_temp/364cd5b6-f8cd-4426-aa97-ad664bf45e43' before making global git config changes
2026-12-23T04:54:33.8740426Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:54:33.8742421Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:54:33.8772517Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:54:33.8798725Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:54:33.8993592Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:54:33.9031239Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:54:33.9241582Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:54:33.9264193Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:54:33.9599120Z Cleaning up orphan processes
2026-12-23T04:54:33.9852678Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
