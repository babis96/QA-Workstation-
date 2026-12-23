2026-12-23T05:53:40.0536275Z Current runner version: '2.338.2'
2026-12-23T05:53:40.0555567Z ##[group]Runner Image Provisioner
2026-12-23T05:53:40.0556189Z Hosted Compute Agent
2026-12-23T05:53:40.0556646Z Version: 20261207.648
2026-12-23T05:53:40.0557143Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T05:53:40.0557654Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T05:53:40.0558133Z Worker ID: {d0117f63-aa45-433d-a709-8a96f8208129}
2026-12-23T05:53:40.0558628Z Region: us-east-1
2026-12-23T05:53:40.0559055Z Cloud: AWS
2026-12-23T05:53:40.0559435Z ##[endgroup]
2026-12-23T05:53:40.0560350Z ##[group]Operating System
2026-12-23T05:53:40.0560793Z Ubuntu
2026-12-23T05:53:40.0561479Z 26.04.1
2026-12-23T05:53:40.0561920Z LTS
2026-12-23T05:53:40.0562291Z ##[endgroup]
2026-12-23T05:53:40.0562697Z ##[group]Runner Image
2026-12-23T05:53:40.0563340Z Image: ubuntu-26.04
2026-12-23T05:53:40.0563778Z Version: 20261214.36.1
2026-12-23T05:53:40.0564851Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T05:53:40.0565961Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T05:53:40.0566651Z ##[endgroup]
2026-12-23T05:53:40.0567482Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T05:53:40.0569257Z Contents: read
2026-12-23T05:53:40.0569682Z Metadata: read
2026-12-23T05:53:40.0570078Z ##[endgroup]
2026-12-23T05:53:40.0571609Z Secret source: Actions
2026-12-23T05:53:40.0572240Z Cache mode: write
2026-12-23T05:53:40.0572853Z Prepare workflow directory
2026-12-23T05:53:40.0803738Z Prepare all required actions
2026-12-23T05:53:40.0856722Z Getting action download info
2026-12-23T05:53:40.3175268Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T05:53:41.1883616Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T05:53:41.3085394Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T05:53:41.5707537Z Complete job name: dashboard
2026-12-23T05:53:41.6425651Z ##[group]Run actions/checkout@v4
2026-12-23T05:53:41.6426314Z with:
2026-12-23T05:53:41.6426742Z   persist-credentials: false
2026-12-23T05:53:41.6427254Z   repository: babis96/QA-Workstation-
2026-12-23T05:53:41.6430541Z   token: ***
2026-12-23T05:53:41.6430986Z   ssh-strict: true
2026-12-23T05:53:41.6431403Z   ssh-user: git
2026-12-23T05:53:41.6431805Z   clean: true
2026-12-23T05:53:41.6432234Z   sparse-checkout-cone-mode: true
2026-12-23T05:53:41.6432728Z   fetch-depth: 1
2026-12-23T05:53:41.6433386Z   fetch-tags: false
2026-12-23T05:53:41.6433853Z   show-progress: true
2026-12-23T05:53:41.6434269Z   lfs: false
2026-12-23T05:53:41.6434685Z   submodules: false
2026-12-23T05:53:41.6435121Z   set-safe-directory: true
2026-12-23T05:53:41.6435623Z   allow-unsafe-pr-checkout: false
2026-12-23T05:53:41.6436259Z ##[endgroup]
2026-12-23T05:53:41.7274485Z Syncing repository: babis96/QA-Workstation-
2026-12-23T05:53:41.7276862Z ##[group]Getting Git version info
2026-12-23T05:53:41.7278035Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:53:41.7279498Z [command]/usr/bin/git version
2026-12-23T05:53:41.7280133Z git version 2.56.1
2026-12-23T05:53:41.7282457Z ##[endgroup]
2026-12-23T05:53:41.7289027Z Temporarily overriding HOME='/home/runner/work/_temp/595177c4-019b-4a5a-b3bf-a2f66f98aa85' before making global git config changes
2026-12-23T05:53:41.7290770Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:53:41.7292360Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:53:41.7663664Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:53:41.7667029Z ##[group]Initializing the repository
2026-12-23T05:53:41.7671124Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:53:41.8515787Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T05:53:41.8517292Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T05:53:41.8518166Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T05:53:41.8518879Z hint: call:
2026-12-23T05:53:41.8519268Z hint:
2026-12-23T05:53:41.8519824Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T05:53:41.8520382Z hint:
2026-12-23T05:53:41.8520928Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T05:53:41.8521954Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T05:53:41.8522639Z hint:
2026-12-23T05:53:41.8523046Z hint: 	git branch -m <name>
2026-12-23T05:53:41.8523755Z hint:
2026-12-23T05:53:41.8524352Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T05:53:41.8530918Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T05:53:41.8540838Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T05:53:41.8597389Z ##[endgroup]
2026-12-23T05:53:41.8598559Z ##[group]Disabling automatic garbage collection
2026-12-23T05:53:41.8599564Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T05:53:41.8622638Z ##[endgroup]
2026-12-23T05:53:41.8624029Z ##[group]Setting up auth
2026-12-23T05:53:41.8628040Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:53:41.8649650Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:53:42.1883986Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:53:42.1909503Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:53:42.2086906Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:53:42.2111885Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:53:42.2292494Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T05:53:42.2318216Z ##[endgroup]
2026-12-23T05:53:42.2319952Z ##[group]Fetching the repository
2026-12-23T05:53:42.2325473Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +f6c64753d20c234299d7e5c78a89e89d7df6df6b:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:53:42.8183673Z From https://github.com/babis96/QA-Workstation-
2026-12-23T05:53:42.8187827Z  * [new ref]         f6c64753d20c234299d7e5c78a89e89d7df6df6b -> origin/design/qa-competitive-advantage
2026-12-23T05:53:42.8194619Z ##[endgroup]
2026-12-23T05:53:42.8196985Z ##[group]Determining the checkout info
2026-12-23T05:53:42.8199386Z ##[endgroup]
2026-12-23T05:53:42.8200789Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T05:53:42.8246555Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T05:53:42.8267766Z ##[group]Checking out the ref
2026-12-23T05:53:42.8270133Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:53:42.8536004Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T05:53:42.8544113Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T05:53:42.8549997Z ##[endgroup]
2026-12-23T05:53:42.8589852Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T05:53:42.8607410Z f6c64753d20c234299d7e5c78a89e89d7df6df6b
2026-12-23T05:53:42.8613443Z ##[group]Removing auth
2026-12-23T05:53:42.8616102Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:53:42.8637221Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:53:42.8819104Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:53:42.8833996Z http.https://github.com/.extraheader
2026-12-23T05:53:42.8838400Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T05:53:42.8859366Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:53:42.9028258Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:53:42.9047289Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:53:42.9214508Z ##[endgroup]
2026-12-23T05:53:42.9478126Z ##[group]Run actions/setup-node@v4
2026-12-23T05:53:42.9479015Z with:
2026-12-23T05:53:42.9479707Z   node-version: 22
2026-12-23T05:53:42.9480469Z   always-auth: false
2026-12-23T05:53:42.9481276Z   check-latest: false
2026-12-23T05:53:42.9488399Z   token: ***
2026-12-23T05:53:42.9489108Z ##[endgroup]
2026-12-23T05:53:43.2565930Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T05:53:43.2569103Z (node:2401) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:53:43.2572093Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:53:43.2574933Z ##[group]Environment details
2026-12-23T05:53:44.0850805Z node: v22.24.0
2026-12-23T05:53:44.0851276Z npm: 10.9.9
2026-12-23T05:53:44.0851537Z yarn: 1.22.22
2026-12-23T05:53:44.0852213Z ##[endgroup]
2026-12-23T05:53:44.0939214Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T05:53:44.0939713Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T05:53:44.3414258Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:44.3414859Z ##[endgroup]
2026-12-23T05:53:44.3841118Z TAP version 13
2026-12-23T05:53:44.5869467Z # Subtest: missing approval never reports coverage
2026-12-23T05:53:44.5875243Z ok 1 - missing approval never reports coverage
2026-12-23T05:53:44.5894385Z   ---
2026-12-23T05:53:44.5909437Z   duration_ms: 39.018112
2026-12-23T05:53:44.5909971Z   type: 'test'
2026-12-23T05:53:44.5913791Z   ...
2026-12-23T05:53:44.5914518Z # Subtest: approved scope retains missing requirements
2026-12-23T05:53:44.5915328Z ok 2 - approved scope retains missing requirements
2026-12-23T05:53:44.5915797Z   ---
2026-12-23T05:53:44.5916778Z   duration_ms: 31.590742
2026-12-23T05:53:44.5917246Z   type: 'test'
2026-12-23T05:53:44.5917648Z   ...
2026-12-23T05:53:44.5918229Z # Subtest: wrong run fails closed
2026-12-23T05:53:44.5918655Z ok 3 - wrong run fails closed
2026-12-23T05:53:44.5919044Z   ---
2026-12-23T05:53:44.5919342Z   duration_ms: 36.363579
2026-12-23T05:53:44.5919686Z   type: 'test'
2026-12-23T05:53:44.5920023Z   ...
2026-12-23T05:53:44.5920464Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T05:53:44.5921048Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T05:53:44.5921722Z   ---
2026-12-23T05:53:44.5922119Z   duration_ms: 31.898564
2026-12-23T05:53:44.5922502Z   type: 'test'
2026-12-23T05:53:44.5922795Z   ...
2026-12-23T05:53:44.5923453Z # Subtest: out of scope fails closed
2026-12-23T05:53:44.5924643Z ok 5 - out of scope fails closed
2026-12-23T05:53:44.5925050Z   ---
2026-12-23T05:53:44.5925360Z   duration_ms: 27.877949
2026-12-23T05:53:44.5925701Z   type: 'test'
2026-12-23T05:53:44.5926117Z   ...
2026-12-23T05:53:44.5951487Z 1..5
2026-12-23T05:53:44.5952085Z # tests 5
2026-12-23T05:53:44.5952950Z # suites 0
2026-12-23T05:53:44.5953750Z # pass 5
2026-12-23T05:53:44.5954139Z # fail 0
2026-12-23T05:53:44.5954456Z # cancelled 0
2026-12-23T05:53:44.5954802Z # skipped 0
2026-12-23T05:53:44.5955145Z # todo 0
2026-12-23T05:53:44.5955466Z # duration_ms 221.545342
2026-12-23T05:53:44.6021275Z ##[group]Run npm ci --ignore-scripts
2026-12-23T05:53:44.6021603Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T05:53:44.6051561Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:44.6051856Z ##[endgroup]
2026-12-23T05:53:46.1014935Z 
2026-12-23T05:53:46.1015800Z added 5 packages, and audited 6 packages in 1s
2026-12-23T05:53:46.1021114Z 
2026-12-23T05:53:46.1021463Z found 0 vulnerabilities
2026-12-23T05:53:46.1221574Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T05:53:46.1222016Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T05:53:46.1250574Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:46.1250835Z ##[endgroup]
2026-12-23T05:53:46.6387658Z Installing dependencies...
2026-12-23T05:53:46.6461757Z Switching to root user to install dependencies...
2026-12-23T05:53:46.7824686Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [152 B]
2026-12-23T05:53:46.8320559Z Hit:2 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T05:53:46.8324466Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T05:53:46.9085846Z Get:3 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T05:53:46.9421932Z Get:4 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T05:53:47.0100701Z Get:5 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T05:53:47.0227156Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T05:53:47.0248302Z Get:8 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T05:53:47.0428694Z Get:23 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T05:53:47.0431605Z Get:9 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T05:53:47.0476767Z Get:10 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T05:53:47.0574940Z Get:11 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T05:53:47.0609582Z Get:12 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T05:53:47.0681579Z Get:13 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T05:53:47.0724443Z Get:14 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T05:53:47.0747710Z Get:15 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T05:53:47.0773872Z Get:16 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T05:53:47.0874603Z Get:17 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T05:53:47.0932301Z Get:18 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T05:53:47.0987962Z Get:19 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T05:53:47.1027379Z Get:20 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T05:53:47.1061882Z Get:21 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T05:53:47.1084909Z Get:22 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T05:53:59.1609801Z Fetched 6229 kB in 1s (10.2 MB/s)
2026-12-23T05:53:59.8350430Z Reading package lists...
2026-12-23T05:53:59.8562912Z Reading package lists...
2026-12-23T05:54:00.0052364Z Building dependency tree...
2026-12-23T05:54:00.0058627Z Reading state information...
2026-12-23T05:54:00.0384996Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T05:54:00.0385625Z libasound2t64 set to manually installed.
2026-12-23T05:54:00.0386225Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:54:00.0386818Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T05:54:00.0387355Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:54:00.0388439Z libatk1.0-0t64 set to manually installed.
2026-12-23T05:54:00.0388964Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:54:00.0389449Z libatspi2.0-0t64 set to manually installed.
2026-12-23T05:54:00.0389976Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T05:54:00.0390420Z libcairo2 set to manually installed.
2026-12-23T05:54:00.0390899Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T05:54:00.0391449Z libcups2t64 set to manually installed.
2026-12-23T05:54:00.0391891Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T05:54:00.0392345Z libdbus-1-3 set to manually installed.
2026-12-23T05:54:00.0392818Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T05:54:00.0393540Z libdrm2 set to manually installed.
2026-12-23T05:54:00.0394038Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T05:54:00.0394523Z libgbm1 set to manually installed.
2026-12-23T05:54:00.0395051Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T05:54:00.0395566Z libglib2.0-0t64 set to manually installed.
2026-12-23T05:54:00.0396066Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T05:54:00.0396490Z libnspr4 set to manually installed.
2026-12-23T05:54:00.0396894Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T05:54:00.0397352Z libnss3 set to manually installed.
2026-12-23T05:54:00.0397781Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T05:54:00.0398183Z libx11-6 set to manually installed.
2026-12-23T05:54:00.0398622Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T05:54:00.0399046Z libxcb1 set to manually installed.
2026-12-23T05:54:00.0399514Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T05:54:00.0400009Z libxcomposite1 set to manually installed.
2026-12-23T05:54:00.0400497Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T05:54:00.0401113Z libxdamage1 set to manually installed.
2026-12-23T05:54:00.0401738Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T05:54:00.0402254Z libxext6 set to manually installed.
2026-12-23T05:54:00.0402714Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T05:54:00.0403461Z libxfixes3 set to manually installed.
2026-12-23T05:54:00.0403957Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T05:54:00.0404442Z libxkbcommon0 set to manually installed.
2026-12-23T05:54:00.0404949Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T05:54:00.0405439Z libxrandr2 set to manually installed.
2026-12-23T05:54:00.0405950Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T05:54:00.0406535Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T05:54:00.0407161Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T05:54:00.0407669Z libfontconfig1 set to manually installed.
2026-12-23T05:54:00.0408207Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T05:54:00.0408697Z libfreetype6 set to manually installed.
2026-12-23T05:54:00.0409261Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T05:54:00.0409780Z fonts-liberation set to manually installed.
2026-12-23T05:54:00.0868351Z Solving dependencies...
2026-12-23T05:54:00.1725219Z The following additional packages will be installed:
2026-12-23T05:54:00.1731848Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T05:54:00.1739344Z Recommended packages:
2026-12-23T05:54:00.1739940Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T05:54:00.2819279Z The following NEW packages will be installed:
2026-12-23T05:54:00.2820836Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T05:54:00.2831454Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T05:54:00.2832033Z   xfonts-utils
2026-12-23T05:54:00.2837072Z The following packages will be upgraded:
2026-12-23T05:54:00.2840839Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T05:54:00.3014396Z 3 upgraded, 9 newly installed, 0 to remove and 86 not upgraded.
2026-12-23T05:54:00.3015010Z Need to get 22.2 MB of archives.
2026-12-23T05:54:00.3015640Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T05:54:00.3016313Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [152 B]
2026-12-23T05:54:00.3159338Z Get:2 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T05:54:00.3593084Z Get:3 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T05:54:00.3938720Z Get:4 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T05:54:00.3972143Z Get:5 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T05:54:00.4192479Z Get:6 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T05:54:00.4690906Z Get:7 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T05:54:00.4722300Z Get:8 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T05:54:00.4755386Z Get:9 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T05:54:00.4842063Z Get:10 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T05:54:00.4896484Z Get:11 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T05:54:00.4950241Z Get:12 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T05:54:00.5011187Z Get:13 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T05:54:01.6024542Z Fetched 22.2 MB in 0s (105 MB/s)
2026-12-23T05:54:01.6874802Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T05:54:01.8396947Z (Reading database ... 
2026-12-23T05:54:01.8397739Z (Reading database ... 5%
2026-12-23T05:54:01.8398010Z (Reading database ... 10%
2026-12-23T05:54:01.8398251Z (Reading database ... 15%
2026-12-23T05:54:01.8398521Z (Reading database ... 20%
2026-12-23T05:54:01.8398815Z (Reading database ... 25%
2026-12-23T05:54:01.8399060Z (Reading database ... 30%
2026-12-23T05:54:01.8399366Z (Reading database ... 35%
2026-12-23T05:54:01.8399601Z (Reading database ... 40%
2026-12-23T05:54:01.8399878Z (Reading database ... 45%
2026-12-23T05:54:01.8400161Z (Reading database ... 50%
2026-12-23T05:54:02.6065740Z (Reading database ... 55%
2026-12-23T05:54:02.6757703Z (Reading database ... 60%
2026-12-23T05:54:02.7679568Z (Reading database ... 65%
2026-12-23T05:54:02.9405022Z (Reading database ... 70%
2026-12-23T05:54:03.0875962Z (Reading database ... 75%
2026-12-23T05:54:04.2035859Z (Reading database ... 80%
2026-12-23T05:54:05.2426125Z (Reading database ... 85%
2026-12-23T05:54:06.1418538Z (Reading database ... 90%
2026-12-23T05:54:07.1658249Z (Reading database ... 95%
2026-12-23T05:54:07.1658671Z (Reading database ... 100%
2026-12-23T05:54:07.1659252Z (Reading database ... 214573 files and directories currently installed.)
2026-12-23T05:54:07.1703678Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T05:54:07.1779575Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:54:07.3398239Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T05:54:07.3499850Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T05:54:07.3503980Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:54:07.4195782Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T05:54:07.4298072Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T05:54:07.4302831Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:54:07.4448173Z Selecting previously unselected package fonts-unifont.
2026-12-23T05:54:07.4549353Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T05:54:07.4553951Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:54:07.5509167Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T05:54:07.5611982Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T05:54:07.5718316Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:54:07.6579199Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:54:07.6982490Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:54:07.7261191Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:54:07.7276031Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:54:07.7539507Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:54:07.7554191Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:54:07.7716565Z Selecting previously unselected package xfonts-encodings.
2026-12-23T05:54:07.7818942Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T05:54:07.7823389Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:54:07.8004205Z Selecting previously unselected package xfonts-utils.
2026-12-23T05:54:07.8105230Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T05:54:07.8109367Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:54:07.9831197Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T05:54:07.9932346Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T05:54:07.9936263Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:54:08.0132510Z Selecting previously unselected package xfonts-scalable.
2026-12-23T05:54:08.0234752Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T05:54:08.0238996Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:54:08.0516880Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:54:08.0528738Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:54:08.0631004Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:54:08.0640410Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:54:08.0652656Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:54:08.0662257Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:54:08.0704344Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T05:54:08.0712384Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:54:08.0722020Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:54:08.0732619Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:54:08.0741759Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:54:08.0779543Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:54:08.2096673Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:54:08.2376781Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:54:13.7067343Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:54:13.7467453Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:54:13.7478691Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:54:14.8324267Z 
2026-12-23T05:54:14.8325416Z Running kernel seems to be up-to-date.
2026-12-23T05:54:14.8325791Z 
2026-12-23T05:54:14.8325940Z Restarting services...
2026-12-23T05:54:14.8391470Z 
2026-12-23T05:54:14.8391908Z Service restarts being deferred:
2026-12-23T05:54:14.8395420Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:54:14.8395695Z 
2026-12-23T05:54:14.8396266Z No containers need to be restarted.
2026-12-23T05:54:14.8396532Z 
2026-12-23T05:54:14.8396727Z No user sessions are running outdated binaries.
2026-12-23T05:54:14.8396985Z 
2026-12-23T05:54:14.8397966Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:54:15.6472754Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T05:54:15.9332151Z |                                                                                |   0% of 207.9 MiB
2026-12-23T05:54:16.0832087Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T05:54:16.1649406Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T05:54:16.2227756Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T05:54:16.2809707Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T05:54:16.3421565Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T05:54:16.4071140Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T05:54:16.4714433Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T05:54:16.5365918Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T05:54:16.6044098Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T05:54:16.6743757Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T05:54:18.8916843Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T05:54:18.8918602Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T05:54:19.1415526Z |                                                                                |   0% of 2.2 MiB
2026-12-23T05:54:19.1464945Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T05:54:19.1476784Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T05:54:19.1494000Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T05:54:19.1503808Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T05:54:19.1544306Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T05:54:19.1550685Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T05:54:19.1555437Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T05:54:19.1561330Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T05:54:19.1565735Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T05:54:19.1571599Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T05:54:19.2012403Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T05:54:19.2018113Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T05:54:19.4772593Z |                                                                                |   0% of 131.6 MiB
2026-12-23T05:54:19.5743756Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T05:54:19.6211004Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T05:54:19.6614509Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T05:54:19.6963530Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T05:54:19.7314183Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T05:54:19.7700489Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T05:54:19.8059166Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T05:54:19.8418736Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T05:54:19.8791593Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T05:54:19.9138198Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T05:54:21.4422323Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T05:54:21.4610396Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T05:54:21.4610895Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T05:54:21.4646700Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:21.4647132Z ##[endgroup]
2026-12-23T05:54:21.4843269Z Reading package lists...
2026-12-23T05:54:21.6455134Z Building dependency tree...
2026-12-23T05:54:21.6461715Z Reading state information...
2026-12-23T05:54:21.7288626Z Solving dependencies...
2026-12-23T05:54:21.8146619Z The following additional packages will be installed:
2026-12-23T05:54:21.8154827Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T05:54:21.8161673Z Suggested packages:
2026-12-23T05:54:21.8162316Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T05:54:21.8163000Z   fonts-arphic-uming fonts-nanum
2026-12-23T05:54:21.8293757Z The following NEW packages will be installed:
2026-12-23T05:54:21.8298237Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T05:54:21.8464221Z 0 upgraded, 4 newly installed, 0 to remove and 86 not upgraded.
2026-12-23T05:54:21.8464910Z Need to get 3607 kB of archives.
2026-12-23T05:54:21.8465595Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T05:54:21.8466442Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [152 B]
2026-12-23T05:54:21.8602142Z Get:2 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T05:54:21.8832774Z Get:3 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T05:54:21.8863508Z Get:4 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T05:54:21.8954119Z Get:5 http://us-east-1.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T05:54:22.1073715Z Fetched 3607 kB in 0s (59.8 MB/s)
2026-12-23T05:54:22.1218011Z Selecting previously unselected package poppler-data.
2026-12-23T05:54:22.1245070Z (Reading database ... 
2026-12-23T05:54:22.1245564Z (Reading database ... 5%
2026-12-23T05:54:22.1246010Z (Reading database ... 10%
2026-12-23T05:54:22.1246300Z (Reading database ... 15%
2026-12-23T05:54:22.1246560Z (Reading database ... 20%
2026-12-23T05:54:22.1246828Z (Reading database ... 25%
2026-12-23T05:54:22.1247159Z (Reading database ... 30%
2026-12-23T05:54:22.1247491Z (Reading database ... 35%
2026-12-23T05:54:22.1247838Z (Reading database ... 40%
2026-12-23T05:54:22.1248145Z (Reading database ... 45%
2026-12-23T05:54:22.1248414Z (Reading database ... 50%
2026-12-23T05:54:22.1271604Z (Reading database ... 55%
2026-12-23T05:54:22.1289876Z (Reading database ... 60%
2026-12-23T05:54:22.1309115Z (Reading database ... 65%
2026-12-23T05:54:22.1332479Z (Reading database ... 70%
2026-12-23T05:54:22.1354406Z (Reading database ... 75%
2026-12-23T05:54:22.1485431Z (Reading database ... 80%
2026-12-23T05:54:22.1631806Z (Reading database ... 85%
2026-12-23T05:54:22.1654887Z (Reading database ... 90%
2026-12-23T05:54:22.1915284Z (Reading database ... 95%
2026-12-23T05:54:22.1915758Z (Reading database ... 100%
2026-12-23T05:54:22.1916677Z (Reading database ... 214840 files and directories currently installed.)
2026-12-23T05:54:22.1957294Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T05:54:22.1964347Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T05:54:22.2692945Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T05:54:22.2795794Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T05:54:22.2802891Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:54:22.2956634Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T05:54:22.3057155Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:54:22.3061732Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:54:22.3334168Z Selecting previously unselected package poppler-utils.
2026-12-23T05:54:22.3435618Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:54:22.3439154Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:54:22.4392987Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:54:22.4404782Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T05:54:22.4441955Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:54:22.4451243Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:54:22.4463384Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:54:22.4542774Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:54:22.4551633Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:54:22.4560658Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:54:22.7829067Z 
2026-12-23T05:54:22.7830031Z Running kernel seems to be up-to-date.
2026-12-23T05:54:22.7830322Z 
2026-12-23T05:54:22.7830542Z Restarting services...
2026-12-23T05:54:22.7894571Z 
2026-12-23T05:54:22.7904315Z Service restarts being deferred:
2026-12-23T05:54:22.7904986Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:54:22.7905305Z 
2026-12-23T05:54:22.7905517Z No containers need to be restarted.
2026-12-23T05:54:22.7905721Z 
2026-12-23T05:54:22.7905993Z No user sessions are running outdated binaries.
2026-12-23T05:54:22.7906304Z 
2026-12-23T05:54:22.7906632Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:54:23.5761788Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T05:54:23.5762584Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T05:54:23.5799232Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:23.5799615Z env:
2026-12-23T05:54:23.5799987Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T05:54:23.5800479Z ##[endgroup]
2026-12-23T05:54:23.6164056Z TAP version 13
2026-12-23T05:54:24.4088563Z # Subtest: Chromium renders approved coverage
2026-12-23T05:54:24.4091744Z ok 1 - Chromium renders approved coverage
2026-12-23T05:54:24.4092110Z   ---
2026-12-23T05:54:24.4092416Z   duration_ms: 456.485629
2026-12-23T05:54:24.4092789Z   type: 'test'
2026-12-23T05:54:24.4093027Z   ...
2026-12-23T05:54:24.6528676Z # Subtest: Chromium renders unavailable coverage
2026-12-23T05:54:24.6529355Z ok 2 - Chromium renders unavailable coverage
2026-12-23T05:54:24.6530460Z   ---
2026-12-23T05:54:24.6530973Z   duration_ms: 183.352332
2026-12-23T05:54:24.6531380Z   type: 'test'
2026-12-23T05:54:24.6531695Z   ...
2026-12-23T05:54:24.6532083Z # Subtest: financial report rejects foreign site
2026-12-23T05:54:24.6532567Z ok 3 - financial report rejects foreign site
2026-12-23T05:54:24.6532952Z   ---
2026-12-23T05:54:24.6533562Z   duration_ms: 31.663348
2026-12-23T05:54:24.6533901Z   type: 'test'
2026-12-23T05:54:24.6534167Z   ...
2026-12-23T05:54:26.1075279Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T05:54:26.1086788Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T05:54:26.1087338Z   ---
2026-12-23T05:54:26.1087680Z   duration_ms: 681.239641
2026-12-23T05:54:26.1088096Z   type: 'test'
2026-12-23T05:54:26.1088407Z   ...
2026-12-23T05:54:26.1088908Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:54:26.1089808Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:54:26.1090225Z   ---
2026-12-23T05:54:26.1090455Z   duration_ms: 800.884399
2026-12-23T05:54:26.1090714Z   type: 'test'
2026-12-23T05:54:26.1090954Z   ...
2026-12-23T05:54:26.9807911Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:54:26.9808640Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:54:26.9809067Z   ---
2026-12-23T05:54:26.9809411Z   duration_ms: 847.722525
2026-12-23T05:54:26.9809712Z   type: 'test'
2026-12-23T05:54:26.9809975Z   ...
2026-12-23T05:54:26.9810335Z # Subtest: evidence report rejects foreign scope
2026-12-23T05:54:26.9810771Z ok 7 - evidence report rejects foreign scope
2026-12-23T05:54:26.9811167Z   ---
2026-12-23T05:54:26.9811422Z   duration_ms: 28.045531
2026-12-23T05:54:26.9811713Z   type: 'test'
2026-12-23T05:54:26.9811977Z   ...
2026-12-23T05:54:28.9118626Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T05:54:28.9119806Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T05:54:28.9120527Z   ---
2026-12-23T05:54:28.9121026Z   duration_ms: 626.398761
2026-12-23T05:54:28.9121446Z   type: 'test'
2026-12-23T05:54:28.9122056Z   ...
2026-12-23T05:54:28.9122747Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T05:54:28.9123865Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T05:54:28.9124561Z   ---
2026-12-23T05:54:28.9124946Z   duration_ms: 686.021506
2026-12-23T05:54:28.9125357Z   type: 'test'
2026-12-23T05:54:28.9125755Z   ...
2026-12-23T05:54:28.9126361Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T05:54:28.9127249Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T05:54:28.9127805Z   ---
2026-12-23T05:54:28.9128216Z   duration_ms: 609.311732
2026-12-23T05:54:28.9128686Z   type: 'test'
2026-12-23T05:54:28.9129067Z   ...
2026-12-23T05:54:30.8045645Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T05:54:30.8046585Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T05:54:30.8047030Z   ---
2026-12-23T05:54:30.8047324Z   duration_ms: 1894.404853
2026-12-23T05:54:30.8047641Z   type: 'test'
2026-12-23T05:54:30.8047941Z   ...
2026-12-23T05:54:32.6477685Z # Subtest: live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:54:32.6479693Z ok 12 - live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:54:32.6480386Z   ---
2026-12-23T05:54:32.6480735Z   duration_ms: 1880.024039
2026-12-23T05:54:32.6481074Z   type: 'test'
2026-12-23T05:54:32.6481353Z   ...
2026-12-23T05:54:32.6602930Z 1..12
2026-12-23T05:54:32.6603856Z # tests 12
2026-12-23T05:54:32.6604186Z # suites 0
2026-12-23T05:54:32.6604477Z # pass 12
2026-12-23T05:54:32.6604745Z # fail 0
2026-12-23T05:54:32.6605010Z # cancelled 0
2026-12-23T05:54:32.6605372Z # skipped 0
2026-12-23T05:54:32.6605642Z # todo 0
2026-12-23T05:54:32.6606014Z # duration_ms 9052.959977
2026-12-23T05:54:32.6711390Z ##[group]Run actions/upload-artifact@v4
2026-12-23T05:54:32.6711823Z with:
2026-12-23T05:54:32.6712180Z   name: synthetic-financial-visual-proof
2026-12-23T05:54:32.6712611Z   path: /tmp/competitive-financial*
2026-12-23T05:54:32.6712990Z   retention-days: 1
2026-12-23T05:54:32.6713609Z   if-no-files-found: error
2026-12-23T05:54:32.6713963Z   compression-level: 6
2026-12-23T05:54:32.6714265Z   overwrite: false
2026-12-23T05:54:32.6714631Z   include-hidden-files: false
2026-12-23T05:54:32.6714957Z ##[endgroup]
2026-12-23T05:54:32.8021076Z (node:4504) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:54:32.8021712Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:54:32.8086507Z With the provided path, there will be 5 files uploaded
2026-12-23T05:54:32.8087974Z Artifact name is valid!
2026-12-23T05:54:32.8088353Z Root directory input is valid!
2026-12-23T05:54:33.0104005Z Beginning upload of artifact content to blob storage
2026-12-23T05:54:33.0395728Z (node:4504) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T05:54:33.1827219Z Uploaded bytes 413001
2026-12-23T05:54:33.2089692Z Finished uploading artifact content to blob storage!
2026-12-23T05:54:33.2090549Z SHA256 digest of uploaded artifact zip is 3b5b0bf123f907b156bdaecf3c0de0b04ed3a32701b90b0d32effc16982ffea8
2026-12-23T05:54:33.2091159Z Finalizing artifact upload
2026-12-23T05:54:33.5246316Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17631358437
2026-12-23T05:54:33.5247385Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 413001 bytes. Artifact ID is 17631358437
2026-12-23T05:54:33.5252163Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51260404403/artifacts/17631358437
2026-12-23T05:54:33.5345966Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T05:54:33.5346507Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T05:54:33.5375946Z shell: /usr/bin/bash -e {0}
2026-12-23T05:54:33.5376314Z ##[endgroup]
2026-12-23T05:54:33.5754683Z TAP version 13
2026-12-23T05:54:33.8780043Z # (node:4523) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:54:33.8780720Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:54:35.5909412Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:54:35.5914008Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:54:35.5914529Z   ---
2026-12-23T05:54:35.5915924Z   duration_ms: 1710.909817
2026-12-23T05:54:35.5916393Z   type: 'test'
2026-12-23T05:54:35.5916842Z   ...
2026-12-23T05:54:37.3453333Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T05:54:37.3454114Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T05:54:37.3454468Z   ---
2026-12-23T05:54:37.3454764Z   duration_ms: 1751.267466
2026-12-23T05:54:37.3455013Z   type: 'test'
2026-12-23T05:54:37.3455262Z   ...
2026-12-23T05:54:37.4595843Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T05:54:37.4599121Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T05:54:37.4599493Z   ---
2026-12-23T05:54:37.4599858Z   duration_ms: 120.957906
2026-12-23T05:54:37.4600116Z   type: 'test'
2026-12-23T05:54:37.4600326Z   ...
2026-12-23T05:54:37.5685333Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T05:54:37.5691246Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T05:54:37.5691987Z   ---
2026-12-23T05:54:37.5692820Z   duration_ms: 106.47396
2026-12-23T05:54:37.5693826Z   type: 'test'
2026-12-23T05:54:37.5694089Z   ...
2026-12-23T05:54:37.6692244Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T05:54:37.6696331Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T05:54:37.6697034Z   ---
2026-12-23T05:54:37.6697975Z   duration_ms: 102.505912
2026-12-23T05:54:37.6698449Z   type: 'test'
2026-12-23T05:54:37.6698934Z   ...
2026-12-23T05:54:37.7741299Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T05:54:37.7742125Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T05:54:37.7742561Z   ---
2026-12-23T05:54:37.7742824Z   duration_ms: 105.422166
2026-12-23T05:54:37.7743108Z   type: 'test'
2026-12-23T05:54:37.7743629Z   ...
2026-12-23T05:54:37.8754079Z # Subtest: Chromium adapter generic unknown
2026-12-23T05:54:37.8755100Z ok 7 - Chromium adapter generic unknown
2026-12-23T05:54:37.8755589Z   ---
2026-12-23T05:54:37.8756137Z   duration_ms: 100.5874
2026-12-23T05:54:37.8756538Z   type: 'test'
2026-12-23T05:54:37.8757287Z   ...
2026-12-23T05:54:37.9791796Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T05:54:37.9792436Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T05:54:37.9792794Z   ---
2026-12-23T05:54:37.9793888Z   duration_ms: 103.946302
2026-12-23T05:54:37.9794304Z   type: 'test'
2026-12-23T05:54:37.9794629Z   ...
2026-12-23T05:54:38.1125819Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T05:54:38.1126575Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T05:54:38.1126976Z   ---
2026-12-23T05:54:38.1127232Z   duration_ms: 133.440503
2026-12-23T05:54:38.1127512Z   type: 'test'
2026-12-23T05:54:38.1127762Z   ...
2026-12-23T05:54:38.2342697Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T05:54:38.2343498Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T05:54:38.2344134Z   ---
2026-12-23T05:54:38.2344391Z   duration_ms: 121.714647
2026-12-23T05:54:38.2344772Z   type: 'test'
2026-12-23T05:54:38.2345015Z   ...
2026-12-23T05:54:38.3620147Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T05:54:38.3621104Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T05:54:38.3621546Z   ---
2026-12-23T05:54:38.3621933Z   duration_ms: 127.63198
2026-12-23T05:54:38.3622272Z   type: 'test'
2026-12-23T05:54:38.3622553Z   ...
2026-12-23T05:54:38.4953403Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T05:54:38.4954153Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T05:54:38.4954515Z   ---
2026-12-23T05:54:38.4954764Z   duration_ms: 133.358908
2026-12-23T05:54:38.4955071Z   type: 'test'
2026-12-23T05:54:38.4955373Z   ...
2026-12-23T05:54:38.6425052Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T05:54:38.6426089Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T05:54:38.6426719Z   ---
2026-12-23T05:54:38.6427196Z   duration_ms: 141.888736
2026-12-23T05:54:38.6427649Z   type: 'test'
2026-12-23T05:54:38.6428008Z   ...
2026-12-23T05:54:38.6428615Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T05:54:38.6429418Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T05:54:38.6429923Z   ---
2026-12-23T05:54:38.6430300Z   duration_ms: 0.77763
2026-12-23T05:54:38.6430702Z   type: 'test'
2026-12-23T05:54:38.6431065Z   ...
2026-12-23T05:54:38.6431587Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T05:54:38.6432230Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T05:54:38.6432689Z   ---
2026-12-23T05:54:38.6433039Z   duration_ms: 0.423813
2026-12-23T05:54:38.6433693Z   type: 'test'
2026-12-23T05:54:38.6434021Z   ...
2026-12-23T05:54:38.6434550Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T05:54:38.6435116Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T05:54:38.6435582Z   ---
2026-12-23T05:54:38.6435972Z   duration_ms: 0.216186
2026-12-23T05:54:38.6436299Z   type: 'test'
2026-12-23T05:54:38.6436680Z   ...
2026-12-23T05:54:38.6437198Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T05:54:38.6437893Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T05:54:38.6438387Z   ---
2026-12-23T05:54:38.6438775Z   duration_ms: 0.551606
2026-12-23T05:54:38.6439156Z   type: 'test'
2026-12-23T05:54:38.6439495Z   ...
2026-12-23T05:54:38.6440084Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T05:54:38.6440784Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T05:54:38.6441357Z   ---
2026-12-23T05:54:38.6441864Z   duration_ms: 0.121347
2026-12-23T05:54:38.6442285Z   type: 'test'
2026-12-23T05:54:38.6442748Z   ...
2026-12-23T05:54:38.6443489Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T05:54:38.6444570Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T05:54:38.6445097Z   ---
2026-12-23T05:54:38.6445497Z   duration_ms: 0.130988
2026-12-23T05:54:38.6445914Z   type: 'test'
2026-12-23T05:54:38.6446279Z   ...
2026-12-23T05:54:41.0056187Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:54:41.0057097Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:54:41.0057606Z   ---
2026-12-23T05:54:41.0057900Z   duration_ms: 2362.807217
2026-12-23T05:54:41.0058220Z   type: 'test'
2026-12-23T05:54:41.0058523Z   ...
2026-12-23T05:54:43.2530484Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:54:43.2531312Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:54:43.2531779Z   ---
2026-12-23T05:54:43.2532502Z   duration_ms: 2247.205374
2026-12-23T05:54:43.2532968Z   type: 'test'
2026-12-23T05:54:43.2533606Z   ...
2026-12-23T05:54:43.2534231Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T05:54:43.2535013Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T05:54:43.2535434Z   ---
2026-12-23T05:54:43.2535682Z   duration_ms: 0.513202
2026-12-23T05:54:43.2535939Z   type: 'test'
2026-12-23T05:54:43.2536162Z   ...
2026-12-23T05:54:45.4538107Z # Subtest: functional guarded platform fixture generic
2026-12-23T05:54:45.4538996Z ok 23 - functional guarded platform fixture generic
2026-12-23T05:54:45.4539834Z   ---
2026-12-23T05:54:45.4540762Z   duration_ms: 2200.725688
2026-12-23T05:54:45.4541207Z   type: 'test'
2026-12-23T05:54:45.4541600Z   ...
2026-12-23T05:54:47.6753714Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T05:54:47.6754508Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T05:54:47.6754859Z   ---
2026-12-23T05:54:47.6755203Z   duration_ms: 2221.302562
2026-12-23T05:54:47.6755593Z   type: 'test'
2026-12-23T05:54:47.6755903Z   ...
2026-12-23T05:54:49.8974813Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T05:54:49.8976821Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T05:54:49.8977326Z   ---
2026-12-23T05:54:49.8978171Z   duration_ms: 2222.100148
2026-12-23T05:54:49.8978566Z   type: 'test'
2026-12-23T05:54:49.8978850Z   ...
2026-12-23T05:54:52.1706162Z # Subtest: functional guarded platform fixture Magento
2026-12-23T05:54:52.1706834Z ok 26 - functional guarded platform fixture Magento
2026-12-23T05:54:52.1707238Z   ---
2026-12-23T05:54:52.1707521Z   duration_ms: 2273.040973
2026-12-23T05:54:52.1707920Z   type: 'test'
2026-12-23T05:54:52.1708239Z   ...
2026-12-23T05:54:54.5072708Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T05:54:54.5073648Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T05:54:54.5074588Z   ---
2026-12-23T05:54:54.5074926Z   duration_ms: 2332.852054
2026-12-23T05:54:54.5075411Z   type: 'test'
2026-12-23T05:54:54.5075661Z   ...
2026-12-23T05:54:54.5078724Z # Subtest: financial threshold boundaries after discount
2026-12-23T05:54:54.5087490Z ok 28 - financial threshold boundaries after discount
2026-12-23T05:54:54.5088071Z   ---
2026-12-23T05:54:54.5088558Z   duration_ms: 0.497804
2026-12-23T05:54:54.5088938Z   type: 'test'
2026-12-23T05:54:54.5089353Z   ...
2026-12-23T05:54:54.5089949Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:54:54.5090743Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:54:54.5091274Z   ---
2026-12-23T05:54:54.5091633Z   duration_ms: 0.239652
2026-12-23T05:54:54.5092085Z   type: 'test'
2026-12-23T05:54:54.5092450Z   ...
2026-12-23T05:54:54.5092994Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T05:54:54.5094045Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T05:54:54.5094538Z   ---
2026-12-23T05:54:54.5095248Z   duration_ms: 0.15806
2026-12-23T05:54:54.5095672Z   type: 'test'
2026-12-23T05:54:54.5096042Z   ...
2026-12-23T05:54:54.5096556Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T05:54:54.5097428Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T05:54:54.5097792Z   ---
2026-12-23T05:54:54.5098011Z   duration_ms: 0.092896
2026-12-23T05:54:54.5098283Z   type: 'test'
2026-12-23T05:54:54.5098537Z   ...
2026-12-23T05:54:54.6862946Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:54:54.6864511Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:54:54.6865226Z   ---
2026-12-23T05:54:54.6865741Z   duration_ms: 180.510069
2026-12-23T05:54:54.6866277Z   type: 'test'
2026-12-23T05:54:54.6866687Z   ...
2026-12-23T05:54:55.7988768Z # Subtest: guarded selector recovery approved
2026-12-23T05:54:55.7990115Z ok 33 - guarded selector recovery approved
2026-12-23T05:54:55.7990604Z   ---
2026-12-23T05:54:55.7990911Z   duration_ms: 1113.806716
2026-12-23T05:54:55.7991252Z   type: 'test'
2026-12-23T05:54:55.7991546Z   ...
2026-12-23T05:54:56.8907293Z # Subtest: guarded selector recovery missing
2026-12-23T05:54:56.8907833Z ok 34 - guarded selector recovery missing
2026-12-23T05:54:56.8908330Z   ---
2026-12-23T05:54:56.8908566Z   duration_ms: 1091.769926
2026-12-23T05:54:56.8908827Z   type: 'test'
2026-12-23T05:54:56.8909086Z   ...
2026-12-23T05:54:57.9826077Z # Subtest: guarded selector recovery wrong-path
2026-12-23T05:54:57.9826656Z ok 35 - guarded selector recovery wrong-path
2026-12-23T05:54:57.9827169Z   ---
2026-12-23T05:54:57.9827459Z   duration_ms: 1091.844123
2026-12-23T05:54:57.9827759Z   type: 'test'
2026-12-23T05:54:57.9828029Z   ...
2026-12-23T05:54:59.0776170Z # Subtest: guarded selector recovery ambiguous
2026-12-23T05:54:59.0776810Z ok 36 - guarded selector recovery ambiguous
2026-12-23T05:54:59.0777168Z   ---
2026-12-23T05:54:59.0779897Z   duration_ms: 1094.752737
2026-12-23T05:54:59.0780372Z   type: 'test'
2026-12-23T05:54:59.0780751Z   ...
2026-12-23T05:55:00.1739973Z # Subtest: guarded selector recovery wrong-target
2026-12-23T05:55:00.1740815Z ok 37 - guarded selector recovery wrong-target
2026-12-23T05:55:00.1741268Z   ---
2026-12-23T05:55:00.1741608Z   duration_ms: 1096.065169
2026-12-23T05:55:00.1741943Z   type: 'test'
2026-12-23T05:55:00.1742259Z   ...
2026-12-23T05:55:01.5930512Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T05:55:01.5931711Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T05:55:01.5932277Z   ---
2026-12-23T05:55:01.5933918Z   duration_ms: 1335.75106
2026-12-23T05:55:01.5934392Z   type: 'test'
2026-12-23T05:55:01.5934672Z   ...
2026-12-23T05:55:01.9962005Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:55:01.9963750Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:55:01.9964640Z   ---
2026-12-23T05:55:01.9965157Z   duration_ms: 489.582501
2026-12-23T05:55:01.9966092Z   type: 'test'
2026-12-23T05:55:01.9966369Z   ...
2026-12-23T05:55:02.0087020Z 1..39
2026-12-23T05:55:02.0088841Z # tests 39
2026-12-23T05:55:02.0089101Z # suites 0
2026-12-23T05:55:02.0089368Z # pass 39
2026-12-23T05:55:02.0089575Z # fail 0
2026-12-23T05:55:02.0089788Z # cancelled 0
2026-12-23T05:55:02.0090027Z # skipped 0
2026-12-23T05:55:02.0090267Z # todo 0
2026-12-23T05:55:02.0090533Z # duration_ms 28441.952422
2026-12-23T05:55:02.0153429Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T05:55:02.0153869Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T05:55:02.0181855Z shell: /usr/bin/bash -e {0}
2026-12-23T05:55:02.0182159Z ##[endgroup]
2026-12-23T05:55:02.0544518Z TAP version 13
2026-12-23T05:55:02.3965889Z # (node:7197) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:55:02.3966930Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:55:02.4079126Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T05:55:02.4082062Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T05:55:02.4082850Z   ---
2026-12-23T05:55:02.4083421Z   duration_ms: 7.419047
2026-12-23T05:55:02.4083867Z   type: 'test'
2026-12-23T05:55:02.4084225Z   ...
2026-12-23T05:55:02.4084881Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:55:02.4086077Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:55:02.4086907Z   ---
2026-12-23T05:55:02.4087190Z   duration_ms: 0.900229
2026-12-23T05:55:02.4087567Z   type: 'test'
2026-12-23T05:55:02.4087987Z   ...
2026-12-23T05:55:02.4088389Z # Subtest: timeout before commit permits safe retry
2026-12-23T05:55:02.4089023Z ok 3 - timeout before commit permits safe retry
2026-12-23T05:55:02.4089478Z   ---
2026-12-23T05:55:02.4089820Z   duration_ms: 0.159764
2026-12-23T05:55:02.4090257Z   type: 'test'
2026-12-23T05:55:02.4090570Z   ...
2026-12-23T05:55:02.4091140Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T05:55:02.4091825Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T05:55:02.4092329Z   ---
2026-12-23T05:55:02.4093467Z   duration_ms: 0.168694
2026-12-23T05:55:02.4094244Z   type: 'test'
2026-12-23T05:55:02.4094829Z   ...
2026-12-23T05:55:02.4095656Z # Subtest: decline and cancellation never create orders
2026-12-23T05:55:02.4096285Z ok 5 - decline and cancellation never create orders
2026-12-23T05:55:02.4096717Z   ---
2026-12-23T05:55:02.4097079Z   duration_ms: 0.182195
2026-12-23T05:55:02.4097415Z   type: 'test'
2026-12-23T05:55:02.4097765Z   ...
2026-12-23T05:55:02.4098344Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:55:02.4099051Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:55:02.4099615Z   ---
2026-12-23T05:55:02.4099913Z   duration_ms: 4.852471
2026-12-23T05:55:02.4100312Z   type: 'test'
2026-12-23T05:55:02.4100675Z   ...
2026-12-23T05:55:02.8768914Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:55:02.8769610Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:55:02.8770031Z   ---
2026-12-23T05:55:02.8770273Z   duration_ms: 776.935508
2026-12-23T05:55:02.8770546Z   type: 'test'
2026-12-23T05:55:02.8770860Z   ...
2026-12-23T05:55:02.8896403Z 1..7
2026-12-23T05:55:02.8896959Z # tests 7
2026-12-23T05:55:02.8897273Z # suites 0
2026-12-23T05:55:02.8897586Z # pass 7
2026-12-23T05:55:02.8897951Z # fail 0
2026-12-23T05:55:02.8898234Z # cancelled 0
2026-12-23T05:55:02.8898580Z # skipped 0
2026-12-23T05:55:02.8898869Z # todo 0
2026-12-23T05:55:02.8899274Z # duration_ms 843.795856
2026-12-23T05:55:02.8966854Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T05:55:02.8967330Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T05:55:02.9010084Z shell: /usr/bin/bash -e {0}
2026-12-23T05:55:02.9010603Z ##[endgroup]
2026-12-23T05:55:02.9522924Z (node:7278) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:55:02.9523733Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:55:03.5364454Z 
2026-12-23T05:55:03.5365307Z Running 16 tests using 2 workers
2026-12-23T05:55:03.5366016Z 
2026-12-23T05:55:03.9389902Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (43ms)
2026-12-23T05:55:03.9502959Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (46ms)
2026-12-23T05:55:03.9655445Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (19ms)
2026-12-23T05:55:03.9769020Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (21ms)
2026-12-23T05:55:03.9860106Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (15ms)
2026-12-23T05:55:03.9959338Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (12ms)
2026-12-23T05:55:04.0031229Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (13ms)
2026-12-23T05:55:04.0143039Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (10ms)
2026-12-23T05:55:04.0247573Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (11ms)
2026-12-23T05:55:04.4192309Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (335ms)
2026-12-23T05:55:04.4342625Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (317ms)
2026-12-23T05:55:04.7180211Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (293ms)
2026-12-23T05:55:04.8536330Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (411ms)
2026-12-23T05:55:05.0742544Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (353ms)
2026-12-23T05:55:05.1825953Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (323ms)
2026-12-23T05:55:05.3334418Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (255ms)
2026-12-23T05:55:05.3727940Z 
2026-12-23T05:55:05.3731227Z   16 passed (2.0s)
2026-12-23T05:55:05.7887885Z 
2026-12-23T05:55:05.7892084Z Running 16 tests using 2 workers
2026-12-23T05:55:05.7893883Z 
2026-12-23T05:55:06.1921041Z   ✘   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (46ms)
2026-12-23T05:55:06.1979833Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (42ms)
2026-12-23T05:55:06.2434020Z   ✘   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (25ms)
2026-12-23T05:55:06.6146882Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (47ms)
2026-12-23T05:55:06.6719140Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (30ms)
2026-12-23T05:55:06.6975821Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (47ms)
2026-12-23T05:55:07.0454667Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (29ms)
2026-12-23T05:55:07.0995983Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (32ms)
2026-12-23T05:55:07.1298387Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (39ms)
2026-12-23T05:55:07.8961576Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (397ms)
2026-12-23T05:55:07.9146206Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (371ms)
2026-12-23T05:55:08.1499450Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (250ms)
2026-12-23T05:55:08.3893599Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (427ms)
2026-12-23T05:55:08.4892827Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (333ms)
2026-12-23T05:55:08.8425883Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (277ms)
2026-12-23T05:55:09.1685957Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (336ms)
2026-12-23T05:55:09.2131703Z 
2026-12-23T05:55:09.2135676Z 
2026-12-23T05:55:09.2142161Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T05:55:09.2142714Z 
2026-12-23T05:55:09.2142963Z     Error: API-TYPE price
2026-12-23T05:55:09.2143403Z 
2026-12-23T05:55:09.2143748Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:55:09.2144054Z 
2026-12-23T05:55:09.2144295Z     Expected: "number"
2026-12-23T05:55:09.2144727Z     Received: "string"
2026-12-23T05:55:09.2144900Z 
2026-12-23T05:55:09.2145464Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:55:09.2145952Z       38 |             const value=field(body,check.path);
2026-12-23T05:55:09.2146932Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:55:09.2147803Z          |                                                                                                                                            ^
2026-12-23T05:55:09.2148690Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:55:09.2149274Z       41 |           }
2026-12-23T05:55:09.2149558Z       42 |         }
2026-12-23T05:55:09.2150177Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-O7vdgl/tests/api.spec.ts:39:140
2026-12-23T05:55:09.2150531Z 
2026-12-23T05:55:09.2150722Z     Error: API-VALUE price
2026-12-23T05:55:09.2150946Z 
2026-12-23T05:55:09.2151167Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:55:09.2151403Z 
2026-12-23T05:55:09.2151554Z     Expected: 1200
2026-12-23T05:55:09.2151871Z     Received: "1200"
2026-12-23T05:55:09.2152078Z 
2026-12-23T05:55:09.2152294Z       38 |             const value=field(body,check.path);
2026-12-23T05:55:09.2153111Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:55:09.2154432Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:55:09.2155191Z          |                                                                                             ^
2026-12-23T05:55:09.2155655Z       41 |           }
2026-12-23T05:55:09.2156006Z       42 |         }
2026-12-23T05:55:09.2156843Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:55:09.2157936Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-O7vdgl/tests/api.spec.ts:40:93
2026-12-23T05:55:09.2158344Z 
2026-12-23T05:55:09.2159236Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T05:55:09.2159689Z 
2026-12-23T05:55:09.2160109Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:55:09.2160890Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:55:09.2161368Z     Usage:
2026-12-23T05:55:09.2161540Z 
2026-12-23T05:55:09.2162416Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:55:09.2162902Z 
2026-12-23T05:55:09.2163536Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:55:09.2164042Z 
2026-12-23T05:55:09.2164489Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:55:09.2164891Z 
2026-12-23T05:55:09.2165037Z     Error: API-CONTENT-TYPE
2026-12-23T05:55:09.2165247Z 
2026-12-23T05:55:09.2165446Z     expect(received).toMatch(expected)
2026-12-23T05:55:09.2165692Z 
2026-12-23T05:55:09.2165904Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T05:55:09.2166424Z     Received string:  "application/json-seq"
2026-12-23T05:55:09.2166644Z 
2026-12-23T05:55:09.2166868Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:55:09.2167411Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:55:09.2168113Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:55:09.2168696Z          |                                                 ^
2026-12-23T05:55:09.2169335Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:55:09.2170066Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:55:09.2170662Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:55:09.2171366Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-O7vdgl/tests/api.spec.ts:34:49
2026-12-23T05:55:09.2171765Z 
2026-12-23T05:55:09.2172266Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:55:09.2172746Z 
2026-12-23T05:55:09.2173373Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:55:09.2174114Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:55:09.2174584Z     Usage:
2026-12-23T05:55:09.2174758Z 
2026-12-23T05:55:09.2175248Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:55:09.2175646Z 
2026-12-23T05:55:09.2176003Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:55:09.2176260Z 
2026-12-23T05:55:09.2176594Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T05:55:09.2176861Z 
2026-12-23T05:55:09.2177005Z     Error: API-HEADER X-Stock-Version
2026-12-23T05:55:09.2177216Z 
2026-12-23T05:55:09.2177360Z     expect(received).toContain(expected) // indexOf
2026-12-23T05:55:09.2177576Z 
2026-12-23T05:55:09.2177715Z     Expected substring: "v2"
2026-12-23T05:55:09.2178016Z     Received string:    "v1"
2026-12-23T05:55:09.2178181Z 
2026-12-23T05:55:09.2178467Z       27 |         const headers = r.headers();
2026-12-23T05:55:09.2178843Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:55:09.2179305Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T05:55:09.2179826Z          |                                                                    ^
2026-12-23T05:55:09.2180179Z       30 |         }
2026-12-23T05:55:09.2180566Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T05:55:09.2180995Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:55:09.2181518Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-O7vdgl/tests/api.spec.ts:29:68
2026-12-23T05:55:09.2181813Z 
2026-12-23T05:55:09.2182150Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T05:55:09.2182490Z 
2026-12-23T05:55:09.2182833Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:55:09.2183576Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:55:09.2184072Z     Usage:
2026-12-23T05:55:09.2184199Z 
2026-12-23T05:55:09.2184543Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:55:09.2184864Z 
2026-12-23T05:55:09.2185130Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:55:09.2185378Z 
2026-12-23T05:55:09.2185690Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T05:55:09.2185972Z 
2026-12-23T05:55:09.2186083Z     Error: API-STATUS
2026-12-23T05:55:09.2186246Z 
2026-12-23T05:55:09.2186447Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:55:09.2186643Z 
2026-12-23T05:55:09.2186750Z     Expected: 204
2026-12-23T05:55:09.2187007Z     Received: 200
2026-12-23T05:55:09.2187147Z 
2026-12-23T05:55:09.2187344Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:55:09.2187628Z       24 |         }
2026-12-23T05:55:09.2187970Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:55:09.2188396Z          |                                          ^
2026-12-23T05:55:09.2188886Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:55:09.2189303Z       27 |         const headers = r.headers();
2026-12-23T05:55:09.2189708Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:55:09.2190192Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-O7vdgl/tests/api.spec.ts:25:42
2026-12-23T05:55:09.2190483Z 
2026-12-23T05:55:09.2190832Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T05:55:09.2191111Z 
2026-12-23T05:55:09.2191431Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:55:09.2191925Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:55:09.2192363Z     Usage:
2026-12-23T05:55:09.2192471Z 
2026-12-23T05:55:09.2192805Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:55:09.2311182Z 
2026-12-23T05:55:09.2311975Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:55:09.2312298Z 
2026-12-23T05:55:09.2312676Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T05:55:09.2312994Z 
2026-12-23T05:55:09.2313096Z     Error: API-JSON-PARSE
2026-12-23T05:55:09.2313409Z 
2026-12-23T05:55:09.2313655Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:55:09.2314487Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:55:09.2315045Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:55:09.2315537Z          |                                                           ^
2026-12-23T05:55:09.2316007Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:55:09.2316459Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:55:09.2316805Z       38 |             const value=field(body,check.path);
2026-12-23T05:55:09.2317337Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-O7vdgl/tests/api.spec.ts:35:59
2026-12-23T05:55:09.2318089Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-O7vdgl/tests/api.spec.ts:35:24
2026-12-23T05:55:09.2318442Z 
2026-12-23T05:55:09.2318932Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T05:55:09.2319272Z 
2026-12-23T05:55:09.2319595Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:55:09.2320188Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:55:09.2320516Z     Usage:
2026-12-23T05:55:09.2320618Z 
2026-12-23T05:55:09.2320989Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:55:09.2321308Z 
2026-12-23T05:55:09.2321578Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:55:09.2321991Z 
2026-12-23T05:55:09.2322388Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T05:55:09.2322691Z 
2026-12-23T05:55:09.2322783Z     Error: API-STATUS
2026-12-23T05:55:09.2322918Z 
2026-12-23T05:55:09.2323092Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:55:09.2323540Z 
2026-12-23T05:55:09.2323649Z     Expected: 404
2026-12-23T05:55:09.2323861Z     Received: 403
2026-12-23T05:55:09.2323983Z 
2026-12-23T05:55:09.2324203Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:55:09.2324535Z       24 |         }
2026-12-23T05:55:09.2324880Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:55:09.2325285Z          |                                          ^
2026-12-23T05:55:09.2325899Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:55:09.2326421Z       27 |         const headers = r.headers();
2026-12-23T05:55:09.2326838Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:55:09.2327484Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-O7vdgl/tests/api.spec.ts:25:42
2026-12-23T05:55:09.2327875Z 
2026-12-23T05:55:09.2328541Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T05:55:09.2328985Z 
2026-12-23T05:55:09.2329431Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:55:09.2330143Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:55:09.2330595Z     Usage:
2026-12-23T05:55:09.2330722Z 
2026-12-23T05:55:09.2331193Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:55:09.2331640Z 
2026-12-23T05:55:09.2332009Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:55:09.2332272Z 
2026-12-23T05:55:09.2332654Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T05:55:09.2332994Z 
2026-12-23T05:55:09.2333447Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T05:55:09.2333659Z 
2026-12-23T05:55:09.2333833Z     expect(received).toHaveLength(expected)
2026-12-23T05:55:09.2334047Z 
2026-12-23T05:55:09.2334148Z     Expected length: 1
2026-12-23T05:55:09.2334387Z     Received length: 2
2026-12-23T05:55:09.2334837Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T05:55:09.2335407Z 
2026-12-23T05:55:09.2335568Z       40 |         const body=await r.json();
2026-12-23T05:55:09.2336007Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T05:55:09.2336565Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T05:55:09.2336999Z          |                                                   ^
2026-12-23T05:55:09.2337665Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T05:55:09.2338231Z       44 |       });
2026-12-23T05:55:09.2338455Z       45 |     }
2026-12-23T05:55:09.2338952Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-O7vdgl/tests/sandbox.spec.ts:42:51
2026-12-23T05:55:09.2339325Z 
2026-12-23T05:55:09.2339726Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:55:09.2340302Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T05:55:09.2340800Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:55:09.2340994Z 
2026-12-23T05:55:09.2341257Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:55:09.2341732Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T05:55:09.2342214Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:55:09.2342411Z 
2026-12-23T05:55:09.2342854Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T05:55:09.2343381Z 
2026-12-23T05:55:09.2343667Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:55:09.2344158Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:55:09.2344457Z     Usage:
2026-12-23T05:55:09.2344548Z 
2026-12-23T05:55:09.2344929Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:55:09.2345237Z 
2026-12-23T05:55:09.2345471Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:55:09.2345661Z 
2026-12-23T05:55:09.2345927Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T05:55:09.2346174Z 
2026-12-23T05:55:09.2346280Z     Error: CRM-RECEIPT-MISSING
2026-12-23T05:55:09.2346402Z 
2026-12-23T05:55:09.2346547Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:55:09.2346717Z 
2026-12-23T05:55:09.2346791Z     - Expected  - 6
2026-12-23T05:55:09.2346958Z     + Received  + 1
2026-12-23T05:55:09.2347050Z 
2026-12-23T05:55:09.2347204Z     - Array [
2026-12-23T05:55:09.2347349Z     -   Object {
2026-12-23T05:55:09.2347541Z     -     "email": "qa@example.invalid",
2026-12-23T05:55:09.2347781Z     -     "message": "Synthetic QA fixture message",
2026-12-23T05:55:09.2347988Z     -   },
2026-12-23T05:55:09.2348130Z     - ]
2026-12-23T05:55:09.2348270Z     + Array []
2026-12-23T05:55:09.2348364Z 
2026-12-23T05:55:09.2348501Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T05:55:09.2348768Z       72 |       const body=await r.json();
2026-12-23T05:55:09.2349207Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T05:55:09.2349643Z          |                                                   ^
2026-12-23T05:55:09.2349856Z       74 |     });
2026-12-23T05:55:09.2350003Z       75 |   });
2026-12-23T05:55:09.2350145Z       76 | }
2026-12-23T05:55:09.2350481Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-O7vdgl/tests/sandbox.spec.ts:73:51
2026-12-23T05:55:09.2350751Z 
2026-12-23T05:55:09.2351013Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:55:09.2351486Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T05:55:09.2351954Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:55:09.2352137Z 
2026-12-23T05:55:09.2352384Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:55:09.2352828Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T05:55:09.2353445Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:55:09.2353639Z 
2026-12-23T05:55:09.2353938Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T05:55:09.2354216Z 
2026-12-23T05:55:09.2354470Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:55:09.2354912Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:55:09.2355186Z     Usage:
2026-12-23T05:55:09.2355272Z 
2026-12-23T05:55:09.2355619Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:55:09.2355925Z 
2026-12-23T05:55:09.2356151Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:55:09.2356355Z 
2026-12-23T05:55:09.2356428Z   8 failed
2026-12-23T05:55:09.2356777Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T05:55:09.2357386Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:55:09.2357890Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T05:55:09.2358447Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T05:55:09.2358931Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T05:55:09.2359427Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T05:55:09.2359933Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T05:55:09.2360454Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T05:55:09.2360786Z   8 passed (3.5s)
2026-12-23T05:55:09.6296351Z 
2026-12-23T05:55:09.6297527Z Running 16 tests using 2 workers
2026-12-23T05:55:09.6298077Z 
2026-12-23T05:55:10.0250839Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (31ms)
2026-12-23T05:55:10.0465316Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (16ms)
2026-12-23T05:55:10.0466486Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (53ms)
2026-12-23T05:55:10.0653556Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (14ms)
2026-12-23T05:55:10.0818264Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (12ms)
2026-12-23T05:55:10.0991796Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (13ms)
2026-12-23T05:55:10.1014341Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (34ms)
2026-12-23T05:55:10.1208550Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (17ms)
2026-12-23T05:55:10.4898087Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (300ms)
2026-12-23T05:55:10.6039642Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (47ms)
2026-12-23T05:55:10.7778044Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (281ms)
2026-12-23T05:55:11.0224923Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (345ms)
2026-12-23T05:55:11.1602131Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (376ms)
2026-12-23T05:55:11.3648294Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (336ms)
2026-12-23T05:55:11.5021588Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (337ms)
2026-12-23T05:55:11.6354343Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (265ms)
2026-12-23T05:55:11.6829074Z 
2026-12-23T05:55:11.6832422Z 
2026-12-23T05:55:11.6838106Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:55:11.6838518Z 
2026-12-23T05:55:11.6838608Z     Error: API-VALUE items
2026-12-23T05:55:11.6838731Z 
2026-12-23T05:55:11.6838944Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:55:11.6839121Z 
2026-12-23T05:55:11.6839205Z     - Expected  - 1
2026-12-23T05:55:11.6839388Z     + Received  + 1
2026-12-23T05:55:11.6839493Z 
2026-12-23T05:55:11.6839565Z       Array [
2026-12-23T05:55:11.6839734Z         Object {
2026-12-23T05:55:11.6839902Z           "page": 2,
2026-12-23T05:55:11.6840098Z     -     "sku": "T44",
2026-12-23T05:55:11.6840298Z     +     "sku": "T43",
2026-12-23T05:55:11.6840458Z         },
2026-12-23T05:55:11.6840603Z       ]
2026-12-23T05:55:11.6840686Z 
2026-12-23T05:55:11.6840811Z       38 |             const value=field(body,check.path);
2026-12-23T05:55:11.6841339Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:55:11.6842082Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:55:11.6842545Z          |                                                                                             ^
2026-12-23T05:55:11.6842793Z       41 |           }
2026-12-23T05:55:11.6842960Z       42 |         }
2026-12-23T05:55:11.6843747Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:55:11.6844498Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-O7vdgl/tests/api.spec.ts:40:93
2026-12-23T05:55:11.6844888Z 
2026-12-23T05:55:11.6845396Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:55:11.6845913Z 
2026-12-23T05:55:11.6846290Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:55:11.6846880Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:55:11.6847171Z     Usage:
2026-12-23T05:55:11.6847277Z 
2026-12-23T05:55:11.6847612Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:55:11.6847909Z 
2026-12-23T05:55:11.6848151Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:55:11.6848350Z 
2026-12-23T05:55:11.6848412Z   1 failed
2026-12-23T05:55:11.6848769Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:55:11.6849079Z   15 passed (2.1s)
2026-12-23T05:55:11.6933728Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T05:55:11.7020696Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T05:55:11.7021091Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T05:55:11.7050457Z shell: /usr/bin/bash -e {0}
2026-12-23T05:55:11.7050668Z ##[endgroup]
2026-12-23T05:55:11.7420423Z TAP version 13
2026-12-23T05:55:11.7731452Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T05:55:11.7733676Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T05:55:11.7734177Z   ---
2026-12-23T05:55:11.7734396Z   duration_ms: 0.721394
2026-12-23T05:55:11.7734637Z   type: 'test'
2026-12-23T05:55:11.7734832Z   ...
2026-12-23T05:55:11.7740671Z # Subtest: API-VALUE price
2026-12-23T05:55:11.7741039Z ok 2 - API-VALUE price
2026-12-23T05:55:11.7741274Z   ---
2026-12-23T05:55:11.7741467Z   duration_ms: 0.271078
2026-12-23T05:55:11.7741685Z   type: 'test'
2026-12-23T05:55:11.7741886Z   ...
2026-12-23T05:55:11.7742275Z # Subtest: ECONNREFUSED
2026-12-23T05:55:11.7744687Z ok 3 - ECONNREFUSED
2026-12-23T05:55:11.7745251Z   ---
2026-12-23T05:55:11.7745442Z   duration_ms: 0.074306
2026-12-23T05:55:11.7745653Z   type: 'test'
2026-12-23T05:55:11.7760884Z   ...
2026-12-23T05:55:11.7767678Z # Subtest: strict mode violation
2026-12-23T05:55:11.7768008Z ok 4 - strict mode violation
2026-12-23T05:55:11.7768236Z   ---
2026-12-23T05:55:11.7768420Z   duration_ms: 0.732812
2026-12-23T05:55:11.7768648Z   type: 'test'
2026-12-23T05:55:11.7768834Z   ...
2026-12-23T05:55:11.7769031Z # Subtest: arbitrary failure
2026-12-23T05:55:11.7769281Z ok 5 - arbitrary failure
2026-12-23T05:55:11.7769472Z   ---
2026-12-23T05:55:11.7769616Z   duration_ms: 0.230026
2026-12-23T05:55:11.7769781Z   type: 'test'
2026-12-23T05:55:11.7769935Z   ...
2026-12-23T05:55:11.7770140Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T05:55:11.7770442Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T05:55:11.7770663Z   ---
2026-12-23T05:55:11.7770806Z   duration_ms: 0.103751
2026-12-23T05:55:11.7770972Z   type: 'test'
2026-12-23T05:55:11.7771121Z   ...
2026-12-23T05:55:11.7771434Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:55:11.7771867Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:55:11.7772142Z   ---
2026-12-23T05:55:11.7772296Z   duration_ms: 0.751737
2026-12-23T05:55:11.7772464Z   type: 'test'
2026-12-23T05:55:11.7772609Z   ...
2026-12-23T05:55:11.7808700Z 1..7
2026-12-23T05:55:11.7808911Z # tests 7
2026-12-23T05:55:11.7809089Z # suites 0
2026-12-23T05:55:11.7809260Z # pass 7
2026-12-23T05:55:11.7809435Z # fail 0
2026-12-23T05:55:11.7809614Z # cancelled 0
2026-12-23T05:55:11.7809798Z # skipped 0
2026-12-23T05:55:11.7809987Z # todo 0
2026-12-23T05:55:11.7810182Z # duration_ms 47.617441
2026-12-23T05:55:11.7862625Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T05:55:11.7863030Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T05:55:11.7891933Z shell: /usr/bin/bash -e {0}
2026-12-23T05:55:11.7892151Z ##[endgroup]
2026-12-23T05:55:11.8248360Z TAP version 13
2026-12-23T05:55:12.2586178Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T05:55:12.2594864Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T05:55:12.2595289Z   ---
2026-12-23T05:55:12.2595544Z   duration_ms: 131.286731
2026-12-23T05:55:12.2595815Z   type: 'test'
2026-12-23T05:55:12.2596013Z   ...
2026-12-23T05:55:12.3802591Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T05:55:12.3819775Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T05:55:12.3820092Z   ---
2026-12-23T05:55:12.3820263Z   duration_ms: 122.975378
2026-12-23T05:55:12.3820448Z   type: 'test'
2026-12-23T05:55:12.3820613Z   ...
2026-12-23T05:55:12.5018256Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:55:12.5022682Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:55:12.5023448Z   ---
2026-12-23T05:55:12.5023847Z   duration_ms: 121.771025
2026-12-23T05:55:12.5024516Z   type: 'test'
2026-12-23T05:55:12.5024759Z   ...
2026-12-23T05:55:12.5963971Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:55:12.5964571Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:55:12.5964847Z   ---
2026-12-23T05:55:12.5965023Z   duration_ms: 93.901345
2026-12-23T05:55:12.5965206Z   type: 'test'
2026-12-23T05:55:12.5965363Z   ...
2026-12-23T05:55:12.6901431Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T05:55:12.6901923Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T05:55:12.6902210Z   ---
2026-12-23T05:55:12.6902441Z   duration_ms: 94.402167
2026-12-23T05:55:12.6902648Z   type: 'test'
2026-12-23T05:55:12.6902805Z   ...
2026-12-23T05:55:12.7032961Z 1..5
2026-12-23T05:55:12.7033343Z # tests 5
2026-12-23T05:55:12.7033534Z # suites 0
2026-12-23T05:55:12.7033722Z # pass 5
2026-12-23T05:55:12.7033899Z # fail 0
2026-12-23T05:55:12.7034074Z # cancelled 0
2026-12-23T05:55:12.7034274Z # skipped 0
2026-12-23T05:55:12.7034446Z # todo 0
2026-12-23T05:55:12.7034986Z # duration_ms 887.059254
2026-12-23T05:55:12.7089659Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T05:55:12.7090080Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T05:55:12.7119493Z shell: /usr/bin/bash -e {0}
2026-12-23T05:55:12.7119716Z ##[endgroup]
2026-12-23T05:55:12.7487991Z TAP version 13
2026-12-23T05:55:13.0507903Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T05:55:13.0514166Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T05:55:13.0528954Z   ---
2026-12-23T05:55:13.0529419Z   duration_ms: 1.200947
2026-12-23T05:55:13.0529818Z   type: 'test'
2026-12-23T05:55:13.0530106Z   ...
2026-12-23T05:55:13.0532215Z # Subtest: rejects foreign run and site
2026-12-23T05:55:13.0533622Z ok 2 - rejects foreign run and site
2026-12-23T05:55:13.0534098Z   ---
2026-12-23T05:55:13.0534425Z   duration_ms: 0.233225
2026-12-23T05:55:13.0534752Z   type: 'test'
2026-12-23T05:55:13.0535029Z   ...
2026-12-23T05:55:13.0535591Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T05:55:13.0537405Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T05:55:13.0537869Z   ---
2026-12-23T05:55:13.0538176Z   duration_ms: 0.142762
2026-12-23T05:55:13.0538527Z   type: 'test'
2026-12-23T05:55:13.0538733Z   ...
2026-12-23T05:55:13.2608407Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T05:55:13.2609030Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T05:55:13.2609325Z   ---
2026-12-23T05:55:13.2609566Z   duration_ms: 217.947785
2026-12-23T05:55:13.2609807Z   type: 'test'
2026-12-23T05:55:13.2610015Z   ...
2026-12-23T05:55:13.2730713Z 1..4
2026-12-23T05:55:13.2731005Z # tests 4
2026-12-23T05:55:13.2731239Z # suites 0
2026-12-23T05:55:13.2731456Z # pass 4
2026-12-23T05:55:13.2731654Z # fail 0
2026-12-23T05:55:13.2731864Z # cancelled 0
2026-12-23T05:55:13.2732095Z # skipped 0
2026-12-23T05:55:13.2732298Z # todo 0
2026-12-23T05:55:13.2732611Z # duration_ms 532.843093
2026-12-23T05:55:13.2798643Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T05:55:13.2799219Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T05:55:13.2840597Z shell: /usr/bin/bash -e {0}
2026-12-23T05:55:13.2840920Z ##[endgroup]
2026-12-23T05:55:13.3202082Z TAP version 13
2026-12-23T05:55:14.0781911Z # Subtest: Chromium axe and keyboard clean
2026-12-23T05:55:14.0786598Z ok 1 - Chromium axe and keyboard clean
2026-12-23T05:55:14.0787283Z   ---
2026-12-23T05:55:14.0787526Z   duration_ms: 399.6557
2026-12-23T05:55:14.0787794Z   type: 'test'
2026-12-23T05:55:14.0788006Z   ...
2026-12-23T05:55:14.4454307Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T05:55:14.4455243Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T05:55:14.4455745Z   ---
2026-12-23T05:55:14.4455914Z   duration_ms: 367.296569
2026-12-23T05:55:14.4456096Z   type: 'test'
2026-12-23T05:55:14.4456260Z   ...
2026-12-23T05:55:14.4606757Z 1..2
2026-12-23T05:55:14.4607160Z # tests 2
2026-12-23T05:55:14.4607393Z # suites 0
2026-12-23T05:55:14.4607619Z # pass 2
2026-12-23T05:55:14.4607845Z # fail 0
2026-12-23T05:55:14.4608071Z # cancelled 0
2026-12-23T05:55:14.4608315Z # skipped 0
2026-12-23T05:55:14.4608597Z # todo 0
2026-12-23T05:55:14.4609140Z # duration_ms 1148.594755
2026-12-23T05:55:14.4668815Z ##[group]Run node --test scripts/check-competitive-performance.test.mjs
2026-12-23T05:55:14.4669396Z [36;1mnode --test scripts/check-competitive-performance.test.mjs[0m
2026-12-23T05:55:14.4698840Z shell: /usr/bin/bash -e {0}
2026-12-23T05:55:14.4699066Z ##[endgroup]
2026-12-23T05:55:14.5053818Z TAP version 13
2026-12-23T05:55:14.8284982Z # Subtest: lab median rejects invalid samples and detects regression
2026-12-23T05:55:14.8285995Z ok 1 - lab median rejects invalid samples and detects regression
2026-12-23T05:55:14.8314430Z   ---
2026-12-23T05:55:14.8319343Z   duration_ms: 1.093444
2026-12-23T05:55:14.8319777Z   type: 'test'
2026-12-23T05:55:14.8320487Z   ...
2026-12-23T05:55:15.8389743Z # Subtest: Chromium controlled latency on loopback fixture
2026-12-23T05:55:15.8390715Z ok 2 - Chromium controlled latency on loopback fixture
2026-12-23T05:55:15.8391282Z   ---
2026-12-23T05:55:15.8391666Z   duration_ms: 1027.675904
2026-12-23T05:55:15.8392062Z   type: 'test'
2026-12-23T05:55:15.8392703Z   ...
2026-12-23T05:55:15.8536667Z 1..2
2026-12-23T05:55:15.8536867Z # tests 2
2026-12-23T05:55:15.8537064Z # suites 0
2026-12-23T05:55:15.8537233Z # pass 2
2026-12-23T05:55:15.8537388Z # fail 0
2026-12-23T05:55:15.8537886Z # cancelled 0
2026-12-23T05:55:15.8538162Z # skipped 0
2026-12-23T05:55:15.8538426Z # todo 0
2026-12-23T05:55:15.8538710Z # duration_ms 1356.942976
2026-12-23T05:55:15.8635438Z Post job cleanup.
2026-12-23T05:55:15.9610165Z (node:9049) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:55:15.9610791Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:55:15.9756791Z Post job cleanup.
2026-12-23T05:55:16.0479478Z [command]/usr/bin/git version
2026-12-23T05:55:16.0518876Z git version 2.56.1
2026-12-23T05:55:16.0549413Z Temporarily overriding HOME='/home/runner/work/_temp/b0f65ebe-a3a1-49f3-90a7-a939b5f88a70' before making global git config changes
2026-12-23T05:55:16.0550029Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:55:16.0555628Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:55:16.0589016Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:55:16.0615509Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:55:16.0819415Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:55:16.0835521Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:55:16.1033597Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:55:16.1055975Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:55:16.1361172Z Cleaning up orphan processes
2026-12-23T05:55:16.1616474Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
