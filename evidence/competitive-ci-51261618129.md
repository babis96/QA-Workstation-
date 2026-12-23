2026-12-23T06:01:35.5689900Z Current runner version: '2.338.2'
2026-12-23T06:01:35.5713259Z ##[group]Runner Image Provisioner
2026-12-23T06:01:35.5714113Z Hosted Compute Agent
2026-12-23T06:01:35.5714808Z Version: 20261207.648
2026-12-23T06:01:35.5715451Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T06:01:35.5716212Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T06:01:35.5717007Z Worker ID: {c3a2a5a8-addf-450b-9dbd-a05eecd534ba}
2026-12-23T06:01:35.5717736Z Region: us-west-2
2026-12-23T06:01:35.5718509Z Cloud: AWS
2026-12-23T06:01:35.5719086Z ##[endgroup]
2026-12-23T06:01:35.5720701Z ##[group]Operating System
2026-12-23T06:01:35.5721281Z Ubuntu
2026-12-23T06:01:35.5721780Z 26.04.1
2026-12-23T06:01:35.5722347Z LTS
2026-12-23T06:01:35.5722882Z ##[endgroup]
2026-12-23T06:01:35.5723717Z ##[group]Runner Image
2026-12-23T06:01:35.5724311Z Image: ubuntu-26.04
2026-12-23T06:01:35.5724850Z Version: 20261214.36.1
2026-12-23T06:01:35.5726143Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T06:01:35.5727583Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T06:01:35.5728762Z ##[endgroup]
2026-12-23T06:01:35.5729905Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T06:01:35.5732079Z Contents: read
2026-12-23T06:01:35.5732647Z Metadata: read
2026-12-23T06:01:35.5733233Z ##[endgroup]
2026-12-23T06:01:35.5735239Z Secret source: Actions
2026-12-23T06:01:35.5736212Z Cache mode: write
2026-12-23T06:01:35.5736891Z Prepare workflow directory
2026-12-23T06:01:35.6000352Z Prepare all required actions
2026-12-23T06:01:35.6054101Z Getting action download info
2026-12-23T06:01:36.0579038Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T06:01:37.1233404Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T06:01:37.2054509Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T06:01:37.4029228Z Complete job name: dashboard
2026-12-23T06:01:37.4854858Z ##[group]Run actions/checkout@v4
2026-12-23T06:01:37.4855995Z with:
2026-12-23T06:01:37.4856746Z   persist-credentials: false
2026-12-23T06:01:37.4857617Z   repository: babis96/QA-Workstation-
2026-12-23T06:01:37.4864834Z   token: ***
2026-12-23T06:01:37.4865580Z   ssh-strict: true
2026-12-23T06:01:37.4866325Z   ssh-user: git
2026-12-23T06:01:37.4867026Z   clean: true
2026-12-23T06:01:37.4867808Z   sparse-checkout-cone-mode: true
2026-12-23T06:01:37.4868855Z   fetch-depth: 1
2026-12-23T06:01:37.4869590Z   fetch-tags: false
2026-12-23T06:01:37.4870354Z   show-progress: true
2026-12-23T06:01:37.4871090Z   lfs: false
2026-12-23T06:01:37.4871765Z   submodules: false
2026-12-23T06:01:37.4872550Z   set-safe-directory: true
2026-12-23T06:01:37.4873394Z   allow-unsafe-pr-checkout: false
2026-12-23T06:01:37.4874499Z ##[endgroup]
2026-12-23T06:01:37.5721582Z Syncing repository: babis96/QA-Workstation-
2026-12-23T06:01:37.5725357Z ##[group]Getting Git version info
2026-12-23T06:01:37.5727268Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T06:01:37.5730181Z [command]/usr/bin/git version
2026-12-23T06:01:37.5731444Z git version 2.56.1
2026-12-23T06:01:37.5735354Z ##[endgroup]
2026-12-23T06:01:37.5742665Z Temporarily overriding HOME='/home/runner/work/_temp/5de57b88-1677-43fb-9136-5aaf8a0bdd5b' before making global git config changes
2026-12-23T06:01:37.5745730Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T06:01:37.5749022Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:01:37.5812921Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T06:01:37.5815534Z ##[group]Initializing the repository
2026-12-23T06:01:37.5818784Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:01:37.6247955Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T06:01:37.6251248Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T06:01:37.6253278Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T06:01:37.6255027Z hint: call:
2026-12-23T06:01:37.6255965Z hint:
2026-12-23T06:01:37.6257210Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T06:01:37.6258915Z hint:
2026-12-23T06:01:37.6260337Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T06:01:37.6262527Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T06:01:37.6264122Z hint:
2026-12-23T06:01:37.6265078Z hint: 	git branch -m <name>
2026-12-23T06:01:37.6266075Z hint:
2026-12-23T06:01:37.6267310Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T06:01:37.6281660Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T06:01:37.6320395Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T06:01:37.6403272Z ##[endgroup]
2026-12-23T06:01:37.6405370Z ##[group]Disabling automatic garbage collection
2026-12-23T06:01:37.6410862Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T06:01:37.6426021Z ##[endgroup]
2026-12-23T06:01:37.6427408Z ##[group]Setting up auth
2026-12-23T06:01:37.6433024Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:01:37.6459765Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:01:37.9361226Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:01:37.9385751Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:01:37.9561721Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:01:37.9583905Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:01:37.9755093Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T06:01:37.9778679Z ##[endgroup]
2026-12-23T06:01:37.9779492Z ##[group]Fetching the repository
2026-12-23T06:01:37.9784389Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +90ec8a7d9ce518427067c50aa5313d85145cca00:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T06:01:38.8913248Z From https://github.com/babis96/QA-Workstation-
2026-12-23T06:01:38.8913977Z  * [new ref]         90ec8a7d9ce518427067c50aa5313d85145cca00 -> origin/design/qa-competitive-advantage
2026-12-23T06:01:38.8916278Z ##[endgroup]
2026-12-23T06:01:38.8916900Z ##[group]Determining the checkout info
2026-12-23T06:01:38.8918696Z ##[endgroup]
2026-12-23T06:01:38.8923029Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T06:01:38.8999621Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T06:01:38.9008405Z ##[group]Checking out the ref
2026-12-23T06:01:38.9009291Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T06:01:38.9328972Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T06:01:38.9339917Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T06:01:38.9344202Z ##[endgroup]
2026-12-23T06:01:38.9390187Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T06:01:38.9404970Z 90ec8a7d9ce518427067c50aa5313d85145cca00
2026-12-23T06:01:38.9411809Z ##[group]Removing auth
2026-12-23T06:01:38.9415295Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:01:38.9434942Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:01:38.9618582Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:01:38.9633870Z http.https://github.com/.extraheader
2026-12-23T06:01:38.9637632Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T06:01:38.9656431Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:01:38.9822986Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:01:38.9843550Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:01:39.0006384Z ##[endgroup]
2026-12-23T06:01:39.0188822Z ##[group]Run actions/setup-node@v4
2026-12-23T06:01:39.0189120Z with:
2026-12-23T06:01:39.0189354Z   node-version: 22
2026-12-23T06:01:39.0189580Z   always-auth: false
2026-12-23T06:01:39.0189838Z   check-latest: false
2026-12-23T06:01:39.0191831Z   token: ***
2026-12-23T06:01:39.0192080Z ##[endgroup]
2026-12-23T06:01:39.1938834Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T06:01:39.1942532Z (node:2378) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:01:39.1943183Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:01:39.1944219Z ##[group]Environment details
2026-12-23T06:01:43.2382230Z node: v22.24.0
2026-12-23T06:01:43.2382703Z npm: 10.9.9
2026-12-23T06:01:43.2383103Z yarn: 1.22.22
2026-12-23T06:01:43.2384125Z ##[endgroup]
2026-12-23T06:01:43.2476537Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T06:01:43.2477030Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T06:01:43.8168950Z shell: /usr/bin/bash -e {0}
2026-12-23T06:01:43.8169275Z ##[endgroup]
2026-12-23T06:01:43.8919950Z TAP version 13
2026-12-23T06:01:44.0687826Z # Subtest: missing approval never reports coverage
2026-12-23T06:01:44.0692568Z ok 1 - missing approval never reports coverage
2026-12-23T06:01:44.0693735Z   ---
2026-12-23T06:01:44.0694173Z   duration_ms: 30.739842
2026-12-23T06:01:44.0709530Z   type: 'test'
2026-12-23T06:01:44.0712769Z   ...
2026-12-23T06:01:44.0713402Z # Subtest: approved scope retains missing requirements
2026-12-23T06:01:44.0713945Z ok 2 - approved scope retains missing requirements
2026-12-23T06:01:44.0714350Z   ---
2026-12-23T06:01:44.0714698Z   duration_ms: 31.151583
2026-12-23T06:01:44.0715016Z   type: 'test'
2026-12-23T06:01:44.0715385Z   ...
2026-12-23T06:01:44.0715954Z # Subtest: wrong run fails closed
2026-12-23T06:01:44.0716382Z ok 3 - wrong run fails closed
2026-12-23T06:01:44.0716761Z   ---
2026-12-23T06:01:44.0738950Z   duration_ms: 28.605443
2026-12-23T06:01:44.0761908Z   type: 'test'
2026-12-23T06:01:44.0762184Z   ...
2026-12-23T06:01:44.0762628Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T06:01:44.0763085Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T06:01:44.0763442Z   ---
2026-12-23T06:01:44.0763645Z   duration_ms: 29.190081
2026-12-23T06:01:44.0763861Z   type: 'test'
2026-12-23T06:01:44.0764091Z   ...
2026-12-23T06:01:44.0764320Z # Subtest: out of scope fails closed
2026-12-23T06:01:44.0764667Z ok 5 - out of scope fails closed
2026-12-23T06:01:44.0764922Z   ---
2026-12-23T06:01:44.0765115Z   duration_ms: 25.554364
2026-12-23T06:01:44.0765371Z   type: 'test'
2026-12-23T06:01:44.0765610Z   ...
2026-12-23T06:01:44.0765796Z 1..5
2026-12-23T06:01:44.0765984Z # tests 5
2026-12-23T06:01:44.0766576Z # suites 0
2026-12-23T06:01:44.0766836Z # pass 5
2026-12-23T06:01:44.0767026Z # fail 0
2026-12-23T06:01:44.0767216Z # cancelled 0
2026-12-23T06:01:44.0767421Z # skipped 0
2026-12-23T06:01:44.0767611Z # todo 0
2026-12-23T06:01:44.0767858Z # duration_ms 223.624313
2026-12-23T06:01:44.0818985Z ##[group]Run npm ci --ignore-scripts
2026-12-23T06:01:44.0819311Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T06:01:44.0845318Z shell: /usr/bin/bash -e {0}
2026-12-23T06:01:44.0845595Z ##[endgroup]
2026-12-23T06:01:46.0226032Z 
2026-12-23T06:01:46.0226985Z added 5 packages, and audited 6 packages in 2s
2026-12-23T06:01:46.0232071Z 
2026-12-23T06:01:46.0232269Z found 0 vulnerabilities
2026-12-23T06:01:46.0431912Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T06:01:46.0432381Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T06:01:46.0461453Z shell: /usr/bin/bash -e {0}
2026-12-23T06:01:46.0461801Z ##[endgroup]
2026-12-23T06:01:46.5690610Z Installing dependencies...
2026-12-23T06:01:46.5775984Z Switching to root user to install dependencies...
2026-12-23T06:01:46.6665707Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [152 B]
2026-12-23T06:01:46.7038940Z Hit:2 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T06:01:46.7066930Z Get:3 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T06:01:46.7149656Z Get:4 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T06:01:46.7206957Z Get:5 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T06:01:46.7417642Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T06:01:46.8190526Z Get:7 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T06:01:46.8445700Z Get:8 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T06:01:46.8504999Z Get:9 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T06:01:46.8536837Z Get:22 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T06:01:46.8607577Z Get:10 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T06:01:46.8655390Z Get:11 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T06:01:46.8791782Z Get:12 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T06:01:46.8839538Z Get:13 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T06:01:46.8869255Z Get:14 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T06:01:46.8888396Z Get:15 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T06:01:46.8989986Z Get:16 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T06:01:46.9048575Z Get:17 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T06:01:46.9136017Z Get:18 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T06:01:46.9165881Z Get:23 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T06:01:46.9177568Z Get:19 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T06:01:46.9213384Z Get:20 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T06:01:46.9243274Z Get:21 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T06:01:51.7815045Z Fetched 6229 kB in 1s (11.8 MB/s)
2026-12-23T06:01:52.3643447Z Reading package lists...
2026-12-23T06:01:52.3847104Z Reading package lists...
2026-12-23T06:01:52.4964097Z Building dependency tree...
2026-12-23T06:01:52.4971342Z Reading state information...
2026-12-23T06:01:52.5253908Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T06:01:52.5254430Z libasound2t64 set to manually installed.
2026-12-23T06:01:52.5254901Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:01:52.5255301Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T06:01:52.5255714Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:01:52.5256505Z libatk1.0-0t64 set to manually installed.
2026-12-23T06:01:52.5256889Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:01:52.5257293Z libatspi2.0-0t64 set to manually installed.
2026-12-23T06:01:52.5257630Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T06:01:52.5257957Z libcairo2 set to manually installed.
2026-12-23T06:01:52.5258613Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T06:01:52.5258990Z libcups2t64 set to manually installed.
2026-12-23T06:01:52.5259362Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T06:01:52.5259700Z libdbus-1-3 set to manually installed.
2026-12-23T06:01:52.5260046Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T06:01:52.5260442Z libdrm2 set to manually installed.
2026-12-23T06:01:52.5260800Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T06:01:52.5261148Z libgbm1 set to manually installed.
2026-12-23T06:01:52.5261498Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T06:01:52.5261843Z libglib2.0-0t64 set to manually installed.
2026-12-23T06:01:52.5262253Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T06:01:52.5262610Z libnspr4 set to manually installed.
2026-12-23T06:01:52.5262970Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T06:01:52.5263295Z libnss3 set to manually installed.
2026-12-23T06:01:52.5263621Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T06:01:52.5263971Z libx11-6 set to manually installed.
2026-12-23T06:01:52.5264336Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T06:01:52.5264654Z libxcb1 set to manually installed.
2026-12-23T06:01:52.5264996Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T06:01:52.5265332Z libxcomposite1 set to manually installed.
2026-12-23T06:01:52.5265691Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T06:01:52.5266056Z libxdamage1 set to manually installed.
2026-12-23T06:01:52.5266395Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T06:01:52.5266762Z libxext6 set to manually installed.
2026-12-23T06:01:52.5267088Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T06:01:52.5267454Z libxfixes3 set to manually installed.
2026-12-23T06:01:52.5267800Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T06:01:52.5268169Z libxkbcommon0 set to manually installed.
2026-12-23T06:01:52.5268709Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T06:01:52.5269028Z libxrandr2 set to manually installed.
2026-12-23T06:01:52.5269395Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T06:01:52.5269817Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T06:01:52.5270275Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T06:01:52.5270625Z libfontconfig1 set to manually installed.
2026-12-23T06:01:52.5270988Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T06:01:52.5271368Z libfreetype6 set to manually installed.
2026-12-23T06:01:52.5271745Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T06:01:52.5272137Z fonts-liberation set to manually installed.
2026-12-23T06:01:52.5659559Z Solving dependencies...
2026-12-23T06:01:52.6563863Z The following additional packages will be installed:
2026-12-23T06:01:52.6570440Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T06:01:52.6578002Z Recommended packages:
2026-12-23T06:01:52.6578531Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T06:01:52.7551832Z The following NEW packages will be installed:
2026-12-23T06:01:52.7552578Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T06:01:52.7560249Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T06:01:52.7560929Z   xfonts-utils
2026-12-23T06:01:52.7565921Z The following packages will be upgraded:
2026-12-23T06:01:52.7570530Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T06:01:52.7739020Z 3 upgraded, 9 newly installed, 0 to remove and 86 not upgraded.
2026-12-23T06:01:52.7739453Z Need to get 22.2 MB of archives.
2026-12-23T06:01:52.7739932Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T06:01:52.7740433Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [152 B]
2026-12-23T06:01:52.7888396Z Get:2 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T06:01:52.8874501Z Get:3 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T06:01:52.9758701Z Get:4 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T06:01:52.9811361Z Get:5 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T06:01:53.0488756Z Get:6 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T06:01:53.1397067Z Get:7 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T06:01:53.1426216Z Get:8 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T06:01:53.1457038Z Get:9 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T06:01:53.1516786Z Get:10 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T06:01:53.1616409Z Get:11 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T06:01:53.1670892Z Get:12 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T06:01:53.1738325Z Get:13 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T06:01:53.8625750Z Fetched 22.2 MB in 0s (50.8 MB/s)
2026-12-23T06:01:53.9191903Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T06:01:54.3970234Z (Reading database ... 
2026-12-23T06:01:54.3970839Z (Reading database ... 5%
2026-12-23T06:01:54.3971111Z (Reading database ... 10%
2026-12-23T06:01:54.3971385Z (Reading database ... 15%
2026-12-23T06:01:54.3971665Z (Reading database ... 20%
2026-12-23T06:01:54.3971907Z (Reading database ... 25%
2026-12-23T06:01:54.3972147Z (Reading database ... 30%
2026-12-23T06:01:54.3972432Z (Reading database ... 35%
2026-12-23T06:01:54.3972678Z (Reading database ... 40%
2026-12-23T06:01:54.3972937Z (Reading database ... 45%
2026-12-23T06:01:54.3973223Z (Reading database ... 50%
2026-12-23T06:01:54.6087552Z (Reading database ... 55%
2026-12-23T06:01:54.7095086Z (Reading database ... 60%
2026-12-23T06:01:54.8425433Z (Reading database ... 65%
2026-12-23T06:01:54.9665850Z (Reading database ... 70%
2026-12-23T06:01:55.0862820Z (Reading database ... 75%
2026-12-23T06:01:55.5925820Z (Reading database ... 80%
2026-12-23T06:01:56.2106839Z (Reading database ... 85%
2026-12-23T06:01:56.8457569Z (Reading database ... 90%
2026-12-23T06:01:57.7996847Z (Reading database ... 95%
2026-12-23T06:01:57.7997518Z (Reading database ... 100%
2026-12-23T06:01:57.7997913Z (Reading database ... 214573 files and directories currently installed.)
2026-12-23T06:01:57.8042295Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T06:01:57.8111774Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T06:01:57.8963181Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T06:01:57.9060047Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T06:01:57.9063586Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T06:01:57.9734150Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T06:01:57.9830553Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T06:01:57.9834556Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T06:01:57.9965814Z Selecting previously unselected package fonts-unifont.
2026-12-23T06:01:58.0061420Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T06:01:58.0065686Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T06:01:58.1005581Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T06:01:58.1103700Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T06:01:58.1206899Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T06:01:58.2033071Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:01:58.2420958Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:01:58.2979742Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:01:58.2999139Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:01:58.3241647Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:01:58.3260902Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:01:58.3406054Z Selecting previously unselected package xfonts-encodings.
2026-12-23T06:01:58.3495645Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T06:01:58.3499876Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T06:01:58.3657747Z Selecting previously unselected package xfonts-utils.
2026-12-23T06:01:58.3746841Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T06:01:58.3750095Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T06:01:58.5124167Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T06:01:58.5216144Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T06:01:58.5220824Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T06:01:58.5398455Z Selecting previously unselected package xfonts-scalable.
2026-12-23T06:01:58.5489943Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T06:01:58.5494462Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T06:01:58.5739075Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:01:58.5749313Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T06:01:58.5841505Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T06:01:58.5852276Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T06:01:58.5862632Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T06:01:58.5873665Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T06:01:58.5913458Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T06:01:58.5922758Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:01:58.5933464Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:01:58.5943791Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T06:01:58.5953563Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T06:01:58.5987693Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T06:01:58.7704308Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T06:01:58.7983973Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T06:02:02.7028107Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T06:02:02.7056142Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T06:02:02.7066174Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T06:02:03.4271627Z 
2026-12-23T06:02:03.4272258Z Running kernel seems to be up-to-date.
2026-12-23T06:02:03.4272553Z 
2026-12-23T06:02:03.4272695Z Restarting services...
2026-12-23T06:02:03.4334388Z 
2026-12-23T06:02:03.4334957Z Service restarts being deferred:
2026-12-23T06:02:03.4341530Z  systemctl restart hosted-compute-agent.service
2026-12-23T06:02:03.4341801Z 
2026-12-23T06:02:03.4342072Z No containers need to be restarted.
2026-12-23T06:02:03.4358945Z 
2026-12-23T06:02:03.4359700Z No user sessions are running outdated binaries.
2026-12-23T06:02:03.4360022Z 
2026-12-23T06:02:03.4360316Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T06:02:04.1022084Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T06:02:04.4397801Z |                                                                                |   0% of 207.9 MiB
2026-12-23T06:02:04.6335300Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T06:02:04.6866936Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T06:02:04.7268708Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T06:02:04.7645490Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T06:02:04.8118986Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T06:02:04.8613897Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T06:02:04.9105408Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T06:02:04.9592372Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T06:02:05.0050084Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T06:02:05.0517987Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T06:02:07.2585258Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T06:02:07.2586584Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T06:02:07.5542320Z |                                                                                |   0% of 2.2 MiB
2026-12-23T06:02:07.5760472Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T06:02:07.5815326Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T06:02:07.5850183Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T06:02:07.5890228Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T06:02:07.5907759Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T06:02:07.5919661Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T06:02:07.5930418Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T06:02:07.5962492Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T06:02:07.5973283Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T06:02:07.5979520Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T06:02:07.6382676Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T06:02:07.6385468Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T06:02:07.9725616Z |                                                                                |   0% of 131.6 MiB
2026-12-23T06:02:08.1198712Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T06:02:08.1474081Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T06:02:08.1799126Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T06:02:08.2175964Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T06:02:08.2554625Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T06:02:08.2930838Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T06:02:08.3291862Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T06:02:08.3647237Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T06:02:08.4018373Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T06:02:08.4373940Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T06:02:10.0532682Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T06:02:10.0687604Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T06:02:10.0687990Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T06:02:10.0714887Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:10.0715193Z ##[endgroup]
2026-12-23T06:02:10.0897261Z Reading package lists...
2026-12-23T06:02:10.2014581Z Building dependency tree...
2026-12-23T06:02:10.2019423Z Reading state information...
2026-12-23T06:02:10.2716397Z Solving dependencies...
2026-12-23T06:02:10.3524475Z The following additional packages will be installed:
2026-12-23T06:02:10.3530201Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T06:02:10.3536904Z Suggested packages:
2026-12-23T06:02:10.3537496Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T06:02:10.3538164Z   fonts-arphic-uming fonts-nanum
2026-12-23T06:02:10.3663147Z The following NEW packages will be installed:
2026-12-23T06:02:10.3667840Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T06:02:10.3821716Z 0 upgraded, 4 newly installed, 0 to remove and 86 not upgraded.
2026-12-23T06:02:10.3822186Z Need to get 3607 kB of archives.
2026-12-23T06:02:10.3822570Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T06:02:10.3823021Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [152 B]
2026-12-23T06:02:10.3985933Z Get:2 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T06:02:10.4637969Z Get:3 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T06:02:10.4729960Z Get:4 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T06:02:10.5063410Z Get:5 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T06:02:10.6957480Z Fetched 3607 kB in 0s (26.1 MB/s)
2026-12-23T06:02:10.7097810Z Selecting previously unselected package poppler-data.
2026-12-23T06:02:10.7123085Z (Reading database ... 
2026-12-23T06:02:10.7123562Z (Reading database ... 5%
2026-12-23T06:02:10.7123914Z (Reading database ... 10%
2026-12-23T06:02:10.7124278Z (Reading database ... 15%
2026-12-23T06:02:10.7124610Z (Reading database ... 20%
2026-12-23T06:02:10.7124967Z (Reading database ... 25%
2026-12-23T06:02:10.7125344Z (Reading database ... 30%
2026-12-23T06:02:10.7125662Z (Reading database ... 35%
2026-12-23T06:02:10.7126009Z (Reading database ... 40%
2026-12-23T06:02:10.7126334Z (Reading database ... 45%
2026-12-23T06:02:10.7126651Z (Reading database ... 50%
2026-12-23T06:02:10.7144979Z (Reading database ... 55%
2026-12-23T06:02:10.7159652Z (Reading database ... 60%
2026-12-23T06:02:10.7174209Z (Reading database ... 65%
2026-12-23T06:02:10.7197085Z (Reading database ... 70%
2026-12-23T06:02:10.7216871Z (Reading database ... 75%
2026-12-23T06:02:10.7334732Z (Reading database ... 80%
2026-12-23T06:02:10.7454239Z (Reading database ... 85%
2026-12-23T06:02:10.7475452Z (Reading database ... 90%
2026-12-23T06:02:10.7685028Z (Reading database ... 95%
2026-12-23T06:02:10.7685509Z (Reading database ... 100%
2026-12-23T06:02:10.7686208Z (Reading database ... 214840 files and directories currently installed.)
2026-12-23T06:02:10.7717774Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T06:02:10.7722671Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T06:02:10.8360032Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T06:02:10.8455155Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T06:02:10.8463378Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T06:02:10.8636023Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T06:02:10.8727173Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T06:02:10.8731440Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T06:02:10.8980152Z Selecting previously unselected package poppler-utils.
2026-12-23T06:02:10.9072642Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T06:02:10.9076834Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T06:02:10.9994705Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T06:02:11.0005258Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T06:02:11.0044375Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T06:02:11.0054271Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T06:02:11.0068590Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T06:02:11.0144566Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T06:02:11.0155343Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T06:02:11.0162505Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T06:02:11.3267819Z 
2026-12-23T06:02:11.3269228Z Running kernel seems to be up-to-date.
2026-12-23T06:02:11.3269740Z 
2026-12-23T06:02:11.3270030Z Restarting services...
2026-12-23T06:02:11.3320224Z 
2026-12-23T06:02:11.3320964Z Service restarts being deferred:
2026-12-23T06:02:11.3321502Z  systemctl restart hosted-compute-agent.service
2026-12-23T06:02:11.3321796Z 
2026-12-23T06:02:11.3321917Z No containers need to be restarted.
2026-12-23T06:02:11.3322137Z 
2026-12-23T06:02:11.3322313Z No user sessions are running outdated binaries.
2026-12-23T06:02:11.3322516Z 
2026-12-23T06:02:11.3322779Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T06:02:11.9927101Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T06:02:11.9927623Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T06:02:11.9956063Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:11.9956389Z env:
2026-12-23T06:02:11.9956681Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T06:02:11.9956993Z ##[endgroup]
2026-12-23T06:02:12.0328513Z TAP version 13
2026-12-23T06:02:12.7226493Z # Subtest: Chromium renders approved coverage
2026-12-23T06:02:12.7230855Z ok 1 - Chromium renders approved coverage
2026-12-23T06:02:12.7231421Z   ---
2026-12-23T06:02:12.7231768Z   duration_ms: 362.142965
2026-12-23T06:02:12.7232111Z   type: 'test'
2026-12-23T06:02:12.7232350Z   ...
2026-12-23T06:02:12.9408059Z # Subtest: Chromium renders unavailable coverage
2026-12-23T06:02:12.9408886Z ok 2 - Chromium renders unavailable coverage
2026-12-23T06:02:12.9409281Z   ---
2026-12-23T06:02:12.9409828Z   duration_ms: 164.628846
2026-12-23T06:02:12.9410199Z   type: 'test'
2026-12-23T06:02:12.9410553Z   ...
2026-12-23T06:02:12.9410947Z # Subtest: financial report rejects foreign site
2026-12-23T06:02:12.9413915Z ok 3 - financial report rejects foreign site
2026-12-23T06:02:12.9414224Z   ---
2026-12-23T06:02:12.9414416Z   duration_ms: 27.56621
2026-12-23T06:02:12.9414675Z   type: 'test'
2026-12-23T06:02:12.9414868Z   ...
2026-12-23T06:02:14.2751031Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T06:02:14.2752077Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T06:02:14.2752791Z   ---
2026-12-23T06:02:14.2753576Z   duration_ms: 635.133534
2026-12-23T06:02:14.2754084Z   type: 'test'
2026-12-23T06:02:14.2754357Z   ...
2026-12-23T06:02:14.2754923Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T06:02:14.2756345Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T06:02:14.2756896Z   ---
2026-12-23T06:02:14.2757174Z   duration_ms: 727.596419
2026-12-23T06:02:14.2757461Z   type: 'test'
2026-12-23T06:02:14.2757820Z   ...
2026-12-23T06:02:15.1409844Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T06:02:15.1410551Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T06:02:15.1410943Z   ---
2026-12-23T06:02:15.1411232Z   duration_ms: 836.805726
2026-12-23T06:02:15.1411701Z   type: 'test'
2026-12-23T06:02:15.1412082Z   ...
2026-12-23T06:02:15.1412479Z # Subtest: evidence report rejects foreign scope
2026-12-23T06:02:15.1413144Z ok 7 - evidence report rejects foreign scope
2026-12-23T06:02:15.1413452Z   ---
2026-12-23T06:02:15.1413685Z   duration_ms: 27.102174
2026-12-23T06:02:15.1413949Z   type: 'test'
2026-12-23T06:02:15.1414228Z   ...
2026-12-23T06:02:16.9261106Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T06:02:16.9262338Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T06:02:16.9262951Z   ---
2026-12-23T06:02:16.9263420Z   duration_ms: 582.277834
2026-12-23T06:02:16.9263852Z   type: 'test'
2026-12-23T06:02:16.9273923Z   ...
2026-12-23T06:02:16.9274931Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T06:02:16.9275829Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T06:02:16.9276525Z   ---
2026-12-23T06:02:16.9276947Z   duration_ms: 642.248581
2026-12-23T06:02:16.9277358Z   type: 'test'
2026-12-23T06:02:16.9277901Z   ...
2026-12-23T06:02:16.9278685Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T06:02:16.9279563Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T06:02:16.9280145Z   ---
2026-12-23T06:02:16.9280545Z   duration_ms: 555.825358
2026-12-23T06:02:16.9281051Z   type: 'test'
2026-12-23T06:02:16.9281495Z   ...
2026-12-23T06:02:18.7676070Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T06:02:18.7676617Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T06:02:18.7680237Z   ---
2026-12-23T06:02:18.7680894Z   duration_ms: 1843.326999
2026-12-23T06:02:18.7681429Z   type: 'test'
2026-12-23T06:02:18.7681869Z   ...
2026-12-23T06:02:20.5556313Z # Subtest: live reserved Chromium accessibility runner reaches private PDF
2026-12-23T06:02:20.5556977Z ok 12 - live reserved Chromium accessibility runner reaches private PDF
2026-12-23T06:02:20.5557398Z   ---
2026-12-23T06:02:20.5557780Z   duration_ms: 1789.862068
2026-12-23T06:02:20.5558041Z   type: 'test'
2026-12-23T06:02:20.5558457Z   ...
2026-12-23T06:02:25.7536575Z # Subtest: live guarded Chromium performance runner to client PDF
2026-12-23T06:02:25.7537285Z ok 13 - live guarded Chromium performance runner to client PDF
2026-12-23T06:02:25.7537761Z   ---
2026-12-23T06:02:25.7538450Z   duration_ms: 5227.86792
2026-12-23T06:02:25.7538785Z   type: 'test'
2026-12-23T06:02:25.7539116Z   ...
2026-12-23T06:02:25.7652025Z 1..13
2026-12-23T06:02:25.7652322Z # tests 13
2026-12-23T06:02:25.7652648Z # suites 0
2026-12-23T06:02:25.7652910Z # pass 13
2026-12-23T06:02:25.7653142Z # fail 0
2026-12-23T06:02:25.7653351Z # cancelled 0
2026-12-23T06:02:25.7653562Z # skipped 0
2026-12-23T06:02:25.7653791Z # todo 0
2026-12-23T06:02:25.7654021Z # duration_ms 13741.583721
2026-12-23T06:02:25.7735269Z ##[group]Run actions/upload-artifact@v4
2026-12-23T06:02:25.7735564Z with:
2026-12-23T06:02:25.7735810Z   name: synthetic-financial-visual-proof
2026-12-23T06:02:25.7736119Z   path: /tmp/competitive-financial*
2026-12-23T06:02:25.7736372Z   retention-days: 1
2026-12-23T06:02:25.7736600Z   if-no-files-found: error
2026-12-23T06:02:25.7736865Z   compression-level: 6
2026-12-23T06:02:25.7737088Z   overwrite: false
2026-12-23T06:02:25.7737533Z   include-hidden-files: false
2026-12-23T06:02:25.7737900Z ##[endgroup]
2026-12-23T06:02:25.8876680Z (node:4655) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:02:25.8877765Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:02:25.8941709Z With the provided path, there will be 5 files uploaded
2026-12-23T06:02:25.8943437Z Artifact name is valid!
2026-12-23T06:02:25.8943912Z Root directory input is valid!
2026-12-23T06:02:26.2797376Z Beginning upload of artifact content to blob storage
2026-12-23T06:02:26.3079238Z (node:4655) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T06:02:26.9381844Z Uploaded bytes 413351
2026-12-23T06:02:27.0267729Z Finished uploading artifact content to blob storage!
2026-12-23T06:02:27.0268492Z SHA256 digest of uploaded artifact zip is 6a4db90fb5f11d046bf21e9f9fdb65cf83a0d8cbdfd25fd3fdb6129d51a83ca1
2026-12-23T06:02:27.0269225Z Finalizing artifact upload
2026-12-23T06:02:27.4005121Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17633295433
2026-12-23T06:02:27.4006229Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 413351 bytes. Artifact ID is 17633295433
2026-12-23T06:02:27.4010653Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51261618129/artifacts/17633295433
2026-12-23T06:02:27.4114474Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T06:02:27.4114956Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T06:02:27.4143747Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:27.4144055Z ##[endgroup]
2026-12-23T06:02:27.4489047Z TAP version 13
2026-12-23T06:02:27.7476823Z # (node:4674) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:02:27.7477846Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:02:29.3819688Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T06:02:29.3827179Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T06:02:29.3827748Z   ---
2026-12-23T06:02:29.3828023Z   duration_ms: 1632.428073
2026-12-23T06:02:29.3828614Z   type: 'test'
2026-12-23T06:02:29.3828894Z   ...
2026-12-23T06:02:31.0588609Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T06:02:31.0589425Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T06:02:31.0589737Z   ---
2026-12-23T06:02:31.0590008Z   duration_ms: 1673.623395
2026-12-23T06:02:31.0590267Z   type: 'test'
2026-12-23T06:02:31.0590481Z   ...
2026-12-23T06:02:31.1627543Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T06:02:31.1627999Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T06:02:31.1628923Z   ---
2026-12-23T06:02:31.1629231Z   duration_ms: 110.288724
2026-12-23T06:02:31.1629539Z   type: 'test'
2026-12-23T06:02:31.1629778Z   ...
2026-12-23T06:02:31.2491254Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T06:02:31.2501534Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T06:02:31.2502437Z   ---
2026-12-23T06:02:31.2502790Z   duration_ms: 85.999606
2026-12-23T06:02:31.2503152Z   type: 'test'
2026-12-23T06:02:31.2503601Z   ...
2026-12-23T06:02:31.3336904Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T06:02:31.3337832Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T06:02:31.3339222Z   ---
2026-12-23T06:02:31.3340384Z   duration_ms: 84.839933
2026-12-23T06:02:31.3340846Z   type: 'test'
2026-12-23T06:02:31.3341117Z   ...
2026-12-23T06:02:31.4201847Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T06:02:31.4202403Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T06:02:31.4202845Z   ---
2026-12-23T06:02:31.4203355Z   duration_ms: 86.528087
2026-12-23T06:02:31.4204049Z   type: 'test'
2026-12-23T06:02:31.4204374Z   ...
2026-12-23T06:02:31.5040090Z # Subtest: Chromium adapter generic unknown
2026-12-23T06:02:31.5040948Z ok 7 - Chromium adapter generic unknown
2026-12-23T06:02:31.5041632Z   ---
2026-12-23T06:02:31.5042033Z   duration_ms: 83.112675
2026-12-23T06:02:31.5042481Z   type: 'test'
2026-12-23T06:02:31.5043318Z   ...
2026-12-23T06:02:31.5876414Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T06:02:31.5877232Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T06:02:31.5877722Z   ---
2026-12-23T06:02:31.5878077Z   duration_ms: 83.935278
2026-12-23T06:02:31.5878566Z   type: 'test'
2026-12-23T06:02:31.5878866Z   ...
2026-12-23T06:02:31.7032659Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T06:02:31.7033289Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T06:02:31.7033738Z   ---
2026-12-23T06:02:31.7034038Z   duration_ms: 115.57151
2026-12-23T06:02:31.7034389Z   type: 'test'
2026-12-23T06:02:31.7034662Z   ...
2026-12-23T06:02:31.8106096Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T06:02:31.8106863Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T06:02:31.8107308Z   ---
2026-12-23T06:02:31.8107672Z   duration_ms: 107.313847
2026-12-23T06:02:31.8108014Z   type: 'test'
2026-12-23T06:02:31.8108592Z   ...
2026-12-23T06:02:31.9200122Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T06:02:31.9201459Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T06:02:31.9202049Z   ---
2026-12-23T06:02:31.9202998Z   duration_ms: 109.479207
2026-12-23T06:02:31.9203548Z   type: 'test'
2026-12-23T06:02:31.9203852Z   ...
2026-12-23T06:02:32.0280597Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T06:02:32.0281300Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T06:02:32.0281862Z   ---
2026-12-23T06:02:32.0282178Z   duration_ms: 107.998963
2026-12-23T06:02:32.0282536Z   type: 'test'
2026-12-23T06:02:32.0282825Z   ...
2026-12-23T06:02:32.1440194Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T06:02:32.1440760Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T06:02:32.1441111Z   ---
2026-12-23T06:02:32.1441339Z   duration_ms: 110.361586
2026-12-23T06:02:32.1441604Z   type: 'test'
2026-12-23T06:02:32.1441832Z   ...
2026-12-23T06:02:32.1442270Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T06:02:32.1442765Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T06:02:32.1443117Z   ---
2026-12-23T06:02:32.1443362Z   duration_ms: 0.689428
2026-12-23T06:02:32.1443605Z   type: 'test'
2026-12-23T06:02:32.1443814Z   ...
2026-12-23T06:02:32.1444165Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T06:02:32.1444576Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T06:02:32.1444872Z   ---
2026-12-23T06:02:32.1445132Z   duration_ms: 0.139898
2026-12-23T06:02:32.1445366Z   type: 'test'
2026-12-23T06:02:32.1445580Z   ...
2026-12-23T06:02:32.1445915Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T06:02:32.1446299Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T06:02:32.1446601Z   ---
2026-12-23T06:02:32.1446821Z   duration_ms: 0.139309
2026-12-23T06:02:32.1447072Z   type: 'test'
2026-12-23T06:02:32.1447304Z   ...
2026-12-23T06:02:32.1447652Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T06:02:32.1448344Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T06:02:32.1448694Z   ---
2026-12-23T06:02:32.1448934Z   duration_ms: 0.453519
2026-12-23T06:02:32.1449182Z   type: 'test'
2026-12-23T06:02:32.1449400Z   ...
2026-12-23T06:02:32.1449727Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T06:02:32.1450417Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T06:02:32.1450757Z   ---
2026-12-23T06:02:32.1450958Z   duration_ms: 0.078252
2026-12-23T06:02:32.1451216Z   type: 'test'
2026-12-23T06:02:32.1451424Z   ...
2026-12-23T06:02:32.1451727Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T06:02:32.1452178Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T06:02:32.1454639Z   ---
2026-12-23T06:02:32.1455002Z   duration_ms: 0.108964
2026-12-23T06:02:32.1456145Z   type: 'test'
2026-12-23T06:02:32.1457637Z   ...
2026-12-23T06:02:34.3658378Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T06:02:34.3659181Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T06:02:34.3659655Z   ---
2026-12-23T06:02:34.3659895Z   duration_ms: 2222.846286
2026-12-23T06:02:34.3660146Z   type: 'test'
2026-12-23T06:02:34.3660436Z   ...
2026-12-23T06:02:36.5178025Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T06:02:36.5178960Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T06:02:36.5179532Z   ---
2026-12-23T06:02:36.5179860Z   duration_ms: 2151.647885
2026-12-23T06:02:36.5180180Z   type: 'test'
2026-12-23T06:02:36.5180476Z   ...
2026-12-23T06:02:36.5180914Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T06:02:36.5181717Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T06:02:36.5182107Z   ---
2026-12-23T06:02:36.5182433Z   duration_ms: 0.394391
2026-12-23T06:02:36.5182683Z   type: 'test'
2026-12-23T06:02:36.5182898Z   ...
2026-12-23T06:02:38.6424667Z # Subtest: functional guarded platform fixture generic
2026-12-23T06:02:38.6425459Z ok 23 - functional guarded platform fixture generic
2026-12-23T06:02:38.6425997Z   ---
2026-12-23T06:02:38.6426361Z   duration_ms: 2124.624637
2026-12-23T06:02:38.6426705Z   type: 'test'
2026-12-23T06:02:38.6426983Z   ...
2026-12-23T06:02:41.2317186Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T06:02:41.2317936Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T06:02:41.2318579Z   ---
2026-12-23T06:02:41.2318820Z   duration_ms: 2589.207197
2026-12-23T06:02:41.2319087Z   type: 'test'
2026-12-23T06:02:41.2319312Z   ...
2026-12-23T06:02:43.4878351Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T06:02:43.4883546Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T06:02:43.4884146Z   ---
2026-12-23T06:02:43.4884436Z   duration_ms: 2256.036881
2026-12-23T06:02:43.4884731Z   type: 'test'
2026-12-23T06:02:43.4885174Z   ...
2026-12-23T06:02:45.6071547Z # Subtest: functional guarded platform fixture Magento
2026-12-23T06:02:45.6072180Z ok 26 - functional guarded platform fixture Magento
2026-12-23T06:02:45.6072554Z   ---
2026-12-23T06:02:45.6072876Z   duration_ms: 2119.276961
2026-12-23T06:02:45.6073262Z   type: 'test'
2026-12-23T06:02:45.6073592Z   ...
2026-12-23T06:02:47.7258116Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T06:02:47.7259071Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T06:02:47.7259513Z   ---
2026-12-23T06:02:47.7259845Z   duration_ms: 2114.270114
2026-12-23T06:02:47.7260270Z   type: 'test'
2026-12-23T06:02:47.7260652Z   ...
2026-12-23T06:02:47.7262394Z # Subtest: financial threshold boundaries after discount
2026-12-23T06:02:47.7263015Z ok 28 - financial threshold boundaries after discount
2026-12-23T06:02:47.7263588Z   ---
2026-12-23T06:02:47.7280404Z   duration_ms: 0.444682
2026-12-23T06:02:47.7281011Z   type: 'test'
2026-12-23T06:02:47.7281552Z   ...
2026-12-23T06:02:47.7282191Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T06:02:47.7283032Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T06:02:47.7283532Z   ---
2026-12-23T06:02:47.7284198Z   duration_ms: 0.197155
2026-12-23T06:02:47.7284644Z   type: 'test'
2026-12-23T06:02:47.7285021Z   ...
2026-12-23T06:02:47.7285573Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T06:02:47.7286343Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T06:02:47.7286866Z   ---
2026-12-23T06:02:47.7287287Z   duration_ms: 0.228032
2026-12-23T06:02:47.7287652Z   type: 'test'
2026-12-23T06:02:47.7288058Z   ...
2026-12-23T06:02:47.7288815Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T06:02:47.7299068Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T06:02:47.7299570Z   ---
2026-12-23T06:02:47.7299906Z   duration_ms: 0.097367
2026-12-23T06:02:47.7300155Z   type: 'test'
2026-12-23T06:02:47.7300368Z   ...
2026-12-23T06:02:47.8752776Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T06:02:47.8753608Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T06:02:47.8754258Z   ---
2026-12-23T06:02:47.8754538Z   duration_ms: 152.543514
2026-12-23T06:02:47.8754859Z   type: 'test'
2026-12-23T06:02:47.8755142Z   ...
2026-12-23T06:02:48.9337342Z # Subtest: guarded selector recovery approved
2026-12-23T06:02:48.9338780Z ok 33 - guarded selector recovery approved
2026-12-23T06:02:48.9339302Z   ---
2026-12-23T06:02:48.9339578Z   duration_ms: 1058.462236
2026-12-23T06:02:48.9339885Z   type: 'test'
2026-12-23T06:02:48.9340134Z   ...
2026-12-23T06:02:49.9815060Z # Subtest: guarded selector recovery missing
2026-12-23T06:02:49.9815648Z ok 34 - guarded selector recovery missing
2026-12-23T06:02:49.9816026Z   ---
2026-12-23T06:02:49.9816319Z   duration_ms: 1047.150273
2026-12-23T06:02:49.9816632Z   type: 'test'
2026-12-23T06:02:49.9816948Z   ...
2026-12-23T06:02:51.0344449Z # Subtest: guarded selector recovery wrong-path
2026-12-23T06:02:51.0344976Z ok 35 - guarded selector recovery wrong-path
2026-12-23T06:02:51.0345391Z   ---
2026-12-23T06:02:51.0345748Z   duration_ms: 1053.709148
2026-12-23T06:02:51.0346071Z   type: 'test'
2026-12-23T06:02:51.0346355Z   ...
2026-12-23T06:02:52.0769658Z # Subtest: guarded selector recovery ambiguous
2026-12-23T06:02:52.0770768Z ok 36 - guarded selector recovery ambiguous
2026-12-23T06:02:52.0771360Z   ---
2026-12-23T06:02:52.0772408Z   duration_ms: 1042.476139
2026-12-23T06:02:52.0772829Z   type: 'test'
2026-12-23T06:02:52.0773197Z   ...
2026-12-23T06:02:53.1201981Z # Subtest: guarded selector recovery wrong-target
2026-12-23T06:02:53.1202781Z ok 37 - guarded selector recovery wrong-target
2026-12-23T06:02:53.1203255Z   ---
2026-12-23T06:02:53.1203616Z   duration_ms: 1042.974427
2026-12-23T06:02:53.1203973Z   type: 'test'
2026-12-23T06:02:53.1204227Z   ...
2026-12-23T06:02:54.4659855Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T06:02:54.4661404Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T06:02:54.4661787Z   ---
2026-12-23T06:02:54.4662085Z   duration_ms: 1267.434306
2026-12-23T06:02:54.4662458Z   type: 'test'
2026-12-23T06:02:54.4662729Z   ...
2026-12-23T06:02:54.8450201Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T06:02:54.8451145Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T06:02:54.8451690Z   ---
2026-12-23T06:02:54.8451955Z   duration_ms: 459.951447
2026-12-23T06:02:54.8452278Z   type: 'test'
2026-12-23T06:02:54.8452546Z   ...
2026-12-23T06:02:54.8561215Z 1..39
2026-12-23T06:02:54.8561664Z # tests 39
2026-12-23T06:02:54.8561980Z # suites 0
2026-12-23T06:02:54.8562335Z # pass 39
2026-12-23T06:02:54.8562671Z # fail 0
2026-12-23T06:02:54.8563010Z # cancelled 0
2026-12-23T06:02:54.8563290Z # skipped 0
2026-12-23T06:02:54.8563566Z # todo 0
2026-12-23T06:02:54.8563938Z # duration_ms 27415.412834
2026-12-23T06:02:54.8622465Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T06:02:54.8622864Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T06:02:54.8650336Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:54.8650644Z ##[endgroup]
2026-12-23T06:02:54.8985753Z TAP version 13
2026-12-23T06:02:55.2124561Z # (node:7348) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:02:55.2125687Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:02:55.2224178Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T06:02:55.2229798Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T06:02:55.2238920Z   ---
2026-12-23T06:02:55.2240029Z   duration_ms: 6.768454
2026-12-23T06:02:55.2240599Z   type: 'test'
2026-12-23T06:02:55.2241344Z   ...
2026-12-23T06:02:55.2242170Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T06:02:55.2242836Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T06:02:55.2243358Z   ---
2026-12-23T06:02:55.2243681Z   duration_ms: 0.851975
2026-12-23T06:02:55.2243953Z   type: 'test'
2026-12-23T06:02:55.2244175Z   ...
2026-12-23T06:02:55.2244486Z # Subtest: timeout before commit permits safe retry
2026-12-23T06:02:55.2244847Z ok 3 - timeout before commit permits safe retry
2026-12-23T06:02:55.2245139Z   ---
2026-12-23T06:02:55.2245384Z   duration_ms: 0.768597
2026-12-23T06:02:55.2245614Z   type: 'test'
2026-12-23T06:02:55.2245823Z   ...
2026-12-23T06:02:55.2246177Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T06:02:55.2246569Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T06:02:55.2246884Z   ---
2026-12-23T06:02:55.2247090Z   duration_ms: 0.1332
2026-12-23T06:02:55.2247357Z   type: 'test'
2026-12-23T06:02:55.2247588Z   ...
2026-12-23T06:02:55.2247858Z # Subtest: decline and cancellation never create orders
2026-12-23T06:02:55.2248473Z ok 5 - decline and cancellation never create orders
2026-12-23T06:02:55.2248833Z   ---
2026-12-23T06:02:55.2249064Z   duration_ms: 0.173348
2026-12-23T06:02:55.2249350Z   type: 'test'
2026-12-23T06:02:55.2249560Z   ...
2026-12-23T06:02:55.2249904Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T06:02:55.2250367Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T06:02:55.2250714Z   ---
2026-12-23T06:02:55.2250918Z   duration_ms: 4.758698
2026-12-23T06:02:55.2251185Z   type: 'test'
2026-12-23T06:02:55.2251392Z   ...
2026-12-23T06:02:55.7056734Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T06:02:55.7057424Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T06:02:55.7057973Z   ---
2026-12-23T06:02:55.7058487Z   duration_ms: 764.56839
2026-12-23T06:02:55.7058868Z   type: 'test'
2026-12-23T06:02:55.7059168Z   ...
2026-12-23T06:02:55.7197919Z 1..7
2026-12-23T06:02:55.7199272Z # tests 7
2026-12-23T06:02:55.7199591Z # suites 0
2026-12-23T06:02:55.7199909Z # pass 7
2026-12-23T06:02:55.7200258Z # fail 0
2026-12-23T06:02:55.7200595Z # cancelled 0
2026-12-23T06:02:55.7210536Z # skipped 0
2026-12-23T06:02:55.7210913Z # todo 0
2026-12-23T06:02:55.7211319Z # duration_ms 829.076398
2026-12-23T06:02:55.7266445Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T06:02:55.7266942Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T06:02:55.7307669Z shell: /usr/bin/bash -e {0}
2026-12-23T06:02:55.7308538Z ##[endgroup]
2026-12-23T06:02:55.7766824Z (node:7426) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:02:55.7767770Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:02:56.3176899Z 
2026-12-23T06:02:56.3177642Z Running 16 tests using 2 workers
2026-12-23T06:02:56.3177970Z 
2026-12-23T06:02:56.6804919Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (36ms)
2026-12-23T06:02:56.6900217Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (48ms)
2026-12-23T06:02:56.7056265Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (18ms)
2026-12-23T06:02:56.7090485Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (17ms)
2026-12-23T06:02:56.7297243Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (9ms)
2026-12-23T06:02:56.7308086Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (18ms)
2026-12-23T06:02:56.7386433Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (7ms)
2026-12-23T06:02:56.7449585Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (13ms)
2026-12-23T06:02:56.7566684Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (14ms)
2026-12-23T06:02:57.1192535Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (292ms)
2026-12-23T06:02:57.1411139Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (338ms)
2026-12-23T06:02:57.3998965Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (274ms)
2026-12-23T06:02:57.4719662Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (323ms)
2026-12-23T06:02:57.7222540Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (317ms)
2026-12-23T06:02:57.8005636Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (318ms)
2026-12-23T06:02:57.9523915Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (226ms)
2026-12-23T06:02:58.0229240Z 
2026-12-23T06:02:58.0232339Z   16 passed (1.8s)
2026-12-23T06:02:58.4149115Z 
2026-12-23T06:02:58.4157353Z Running 16 tests using 2 workers
2026-12-23T06:02:58.4158650Z 
2026-12-23T06:02:58.7875120Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (35ms)
2026-12-23T06:02:58.8064798Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (16ms)
2026-12-23T06:02:58.8197137Z   ✘   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (48ms)
2026-12-23T06:02:58.8530001Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (25ms)
2026-12-23T06:02:59.2295077Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (40ms)
2026-12-23T06:02:59.2757068Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (47ms)
2026-12-23T06:02:59.6069779Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (39ms)
2026-12-23T06:02:59.6478721Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (24ms)
2026-12-23T06:02:59.6667390Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (53ms)
2026-12-23T06:03:00.3730136Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (342ms)
2026-12-23T06:03:00.4429398Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (387ms)
2026-12-23T06:03:00.6319043Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (246ms)
2026-12-23T06:03:00.8623641Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (367ms)
2026-12-23T06:03:00.9377533Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (301ms)
2026-12-23T06:03:01.2994916Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (287ms)
2026-12-23T06:03:01.6039189Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (334ms)
2026-12-23T06:03:01.6494672Z 
2026-12-23T06:03:01.6498440Z 
2026-12-23T06:03:01.6504208Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T06:03:01.6504809Z 
2026-12-23T06:03:01.6505077Z     Error: API-TYPE price
2026-12-23T06:03:01.6505282Z 
2026-12-23T06:03:01.6505524Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T06:03:01.6505758Z 
2026-12-23T06:03:01.6505917Z     Expected: "number"
2026-12-23T06:03:01.6506261Z     Received: "string"
2026-12-23T06:03:01.6506425Z 
2026-12-23T06:03:01.6506660Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T06:03:01.6507067Z       38 |             const value=field(body,check.path);
2026-12-23T06:03:01.6507715Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T06:03:01.6508527Z          |                                                                                                                                            ^
2026-12-23T06:03:01.6509151Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T06:03:01.6509611Z       41 |           }
2026-12-23T06:03:01.6509847Z       42 |         }
2026-12-23T06:03:01.6510341Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-f9HnTh/tests/api.spec.ts:39:140
2026-12-23T06:03:01.6510658Z 
2026-12-23T06:03:01.6510802Z     Error: API-VALUE price
2026-12-23T06:03:01.6510950Z 
2026-12-23T06:03:01.6511129Z     expect(received).toEqual(expected) // deep equality
2026-12-23T06:03:01.6511390Z 
2026-12-23T06:03:01.6511478Z     Expected: 1200
2026-12-23T06:03:01.6511745Z     Received: "1200"
2026-12-23T06:03:01.6511862Z 
2026-12-23T06:03:01.6512027Z       38 |             const value=field(body,check.path);
2026-12-23T06:03:01.6512631Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T06:03:01.6513343Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T06:03:01.6513829Z          |                                                                                             ^
2026-12-23T06:03:01.6514183Z       41 |           }
2026-12-23T06:03:01.6514423Z       42 |         }
2026-12-23T06:03:01.6515045Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T06:03:01.6515881Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-f9HnTh/tests/api.spec.ts:40:93
2026-12-23T06:03:01.6517032Z 
2026-12-23T06:03:01.6519260Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T06:03:01.6519626Z 
2026-12-23T06:03:01.6519998Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:03:01.6520561Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T06:03:01.6521127Z     Usage:
2026-12-23T06:03:01.6521261Z 
2026-12-23T06:03:01.6521705Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T06:03:01.6522086Z 
2026-12-23T06:03:01.6522372Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:03:01.6522695Z 
2026-12-23T06:03:01.6523025Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T06:03:01.6523289Z 
2026-12-23T06:03:01.6523426Z     Error: API-CONTENT-TYPE
2026-12-23T06:03:01.6523606Z 
2026-12-23T06:03:01.6523727Z     expect(received).toMatch(expected)
2026-12-23T06:03:01.6523916Z 
2026-12-23T06:03:01.6524103Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T06:03:01.6524484Z     Received string:  "application/json-seq"
2026-12-23T06:03:01.6524672Z 
2026-12-23T06:03:01.6524845Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T06:03:01.6525274Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T06:03:01.6525783Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T06:03:01.6526229Z          |                                                 ^
2026-12-23T06:03:01.6526658Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T06:03:01.6527158Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T06:03:01.6527606Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T06:03:01.6528067Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-f9HnTh/tests/api.spec.ts:34:49
2026-12-23T06:03:01.6528544Z 
2026-12-23T06:03:01.6528959Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T06:03:01.6529268Z 
2026-12-23T06:03:01.6529588Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:03:01.6530140Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:03:01.6530498Z     Usage:
2026-12-23T06:03:01.6530629Z 
2026-12-23T06:03:01.6531019Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:03:01.6531352Z 
2026-12-23T06:03:01.6531668Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:03:01.6531887Z 
2026-12-23T06:03:01.6532279Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T06:03:01.6532521Z 
2026-12-23T06:03:01.6532695Z     Error: API-HEADER X-Stock-Version
2026-12-23T06:03:01.6532873Z 
2026-12-23T06:03:01.6533013Z     expect(received).toContain(expected) // indexOf
2026-12-23T06:03:01.6533226Z 
2026-12-23T06:03:01.6533362Z     Expected substring: "v2"
2026-12-23T06:03:01.6533630Z     Received string:    "v1"
2026-12-23T06:03:01.6533789Z 
2026-12-23T06:03:01.6534026Z       27 |         const headers = r.headers();
2026-12-23T06:03:01.6534406Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T06:03:01.6534831Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T06:03:01.6535291Z          |                                                                    ^
2026-12-23T06:03:01.6535580Z       30 |         }
2026-12-23T06:03:01.6535939Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T06:03:01.6536399Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T06:03:01.6536876Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-f9HnTh/tests/api.spec.ts:29:68
2026-12-23T06:03:01.6537204Z 
2026-12-23T06:03:01.6537589Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T06:03:01.6537912Z 
2026-12-23T06:03:01.6538339Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:03:01.6538921Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T06:03:01.6539276Z     Usage:
2026-12-23T06:03:01.6539421Z 
2026-12-23T06:03:01.6539719Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T06:03:01.6540057Z 
2026-12-23T06:03:01.6540340Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:03:01.6540592Z 
2026-12-23T06:03:01.6540874Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T06:03:01.6541160Z 
2026-12-23T06:03:01.6541286Z     Error: API-STATUS
2026-12-23T06:03:01.6541408Z 
2026-12-23T06:03:01.6541611Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T06:03:01.6541816Z 
2026-12-23T06:03:01.6541916Z     Expected: 204
2026-12-23T06:03:01.6542185Z     Received: 200
2026-12-23T06:03:01.6542295Z 
2026-12-23T06:03:01.6542483Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T06:03:01.6542779Z       24 |         }
2026-12-23T06:03:01.6543127Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T06:03:01.6543495Z          |                                          ^
2026-12-23T06:03:01.6544001Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T06:03:01.6544407Z       27 |         const headers = r.headers();
2026-12-23T06:03:01.6544778Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T06:03:01.6545261Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-f9HnTh/tests/api.spec.ts:25:42
2026-12-23T06:03:01.6646808Z 
2026-12-23T06:03:01.6647576Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T06:03:01.6647920Z 
2026-12-23T06:03:01.6648510Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:03:01.6649153Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T06:03:01.6649499Z     Usage:
2026-12-23T06:03:01.6649602Z 
2026-12-23T06:03:01.6649954Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T06:03:01.6650237Z 
2026-12-23T06:03:01.6650487Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:03:01.6650722Z 
2026-12-23T06:03:01.6651001Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T06:03:01.6651247Z 
2026-12-23T06:03:01.6651357Z     Error: API-JSON-PARSE
2026-12-23T06:03:01.6651479Z 
2026-12-23T06:03:01.6651880Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T06:03:01.6652534Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T06:03:01.6653024Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T06:03:01.6653364Z          |                                                           ^
2026-12-23T06:03:01.6653801Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T06:03:01.6654165Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T06:03:01.6654460Z       38 |             const value=field(body,check.path);
2026-12-23T06:03:01.6654869Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-f9HnTh/tests/api.spec.ts:35:59
2026-12-23T06:03:01.6655421Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-f9HnTh/tests/api.spec.ts:35:24
2026-12-23T06:03:01.6655692Z 
2026-12-23T06:03:01.6656020Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T06:03:01.6656291Z 
2026-12-23T06:03:01.6656564Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:03:01.6657053Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T06:03:01.6657329Z     Usage:
2026-12-23T06:03:01.6657440Z 
2026-12-23T06:03:01.6657762Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T06:03:01.6658032Z 
2026-12-23T06:03:01.6658438Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:03:01.6658663Z 
2026-12-23T06:03:01.6658991Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T06:03:01.6659268Z 
2026-12-23T06:03:01.6659364Z     Error: API-STATUS
2026-12-23T06:03:01.6659470Z 
2026-12-23T06:03:01.6659600Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T06:03:01.6659781Z 
2026-12-23T06:03:01.6659849Z     Expected: 404
2026-12-23T06:03:01.6660042Z     Received: 403
2026-12-23T06:03:01.6660138Z 
2026-12-23T06:03:01.6660291Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T06:03:01.6660511Z       24 |         }
2026-12-23T06:03:01.6660790Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T06:03:01.6661073Z          |                                          ^
2026-12-23T06:03:01.6661525Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T06:03:01.6661869Z       27 |         const headers = r.headers();
2026-12-23T06:03:01.6662164Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T06:03:01.6662611Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-f9HnTh/tests/api.spec.ts:25:42
2026-12-23T06:03:01.6662882Z 
2026-12-23T06:03:01.6663274Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T06:03:01.6663553Z 
2026-12-23T06:03:01.6663868Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:03:01.6664344Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T06:03:01.6664672Z     Usage:
2026-12-23T06:03:01.6664764Z 
2026-12-23T06:03:01.6665081Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T06:03:01.6665412Z 
2026-12-23T06:03:01.6665665Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:03:01.6665873Z 
2026-12-23T06:03:01.6666186Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T06:03:01.6666494Z 
2026-12-23T06:03:01.6666591Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T06:03:01.6666749Z 
2026-12-23T06:03:01.6666863Z     expect(received).toHaveLength(expected)
2026-12-23T06:03:01.6667009Z 
2026-12-23T06:03:01.6667083Z     Expected length: 1
2026-12-23T06:03:01.6667252Z     Received length: 2
2026-12-23T06:03:01.6667590Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T06:03:01.6667825Z 
2026-12-23T06:03:01.6667930Z       40 |         const body=await r.json();
2026-12-23T06:03:01.6668354Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T06:03:01.6668737Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T06:03:01.6669083Z          |                                                   ^
2026-12-23T06:03:01.6669581Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T06:03:01.6670037Z       44 |       });
2026-12-23T06:03:01.6670191Z       45 |     }
2026-12-23T06:03:01.6670585Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-f9HnTh/tests/sandbox.spec.ts:42:51
2026-12-23T06:03:01.6670884Z 
2026-12-23T06:03:01.6671162Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T06:03:01.6671726Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T06:03:01.6672265Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:03:01.6672464Z 
2026-12-23T06:03:01.6672722Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T06:03:01.6673229Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T06:03:01.6673748Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:03:01.6673954Z 
2026-12-23T06:03:01.6674352Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T06:03:01.6674651Z 
2026-12-23T06:03:01.6674913Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:03:01.6675447Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T06:03:01.6675754Z     Usage:
2026-12-23T06:03:01.6675869Z 
2026-12-23T06:03:01.6676203Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T06:03:01.6676516Z 
2026-12-23T06:03:01.6676785Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:03:01.6676981Z 
2026-12-23T06:03:01.6677240Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T06:03:01.6677716Z 
2026-12-23T06:03:01.6677817Z     Error: CRM-RECEIPT-MISSING
2026-12-23T06:03:01.6677943Z 
2026-12-23T06:03:01.6678091Z     expect(received).toEqual(expected) // deep equality
2026-12-23T06:03:01.6678415Z 
2026-12-23T06:03:01.6678505Z     - Expected  - 6
2026-12-23T06:03:01.6678680Z     + Received  + 1
2026-12-23T06:03:01.6678773Z 
2026-12-23T06:03:01.6678842Z     - Array [
2026-12-23T06:03:01.6679027Z     -   Object {
2026-12-23T06:03:01.6679224Z     -     "email": "qa@example.invalid",
2026-12-23T06:03:01.6679480Z     -     "message": "Synthetic QA fixture message",
2026-12-23T06:03:01.6679693Z     -   },
2026-12-23T06:03:01.6679844Z     - ]
2026-12-23T06:03:01.6679983Z     + Array []
2026-12-23T06:03:01.6680076Z 
2026-12-23T06:03:01.6680215Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T06:03:01.6680491Z       72 |       const body=await r.json();
2026-12-23T06:03:01.6680950Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T06:03:01.6681441Z          |                                                   ^
2026-12-23T06:03:01.6681672Z       74 |     });
2026-12-23T06:03:01.6681820Z       75 |   });
2026-12-23T06:03:01.6681965Z       76 | }
2026-12-23T06:03:01.6682310Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-f9HnTh/tests/sandbox.spec.ts:73:51
2026-12-23T06:03:01.6682588Z 
2026-12-23T06:03:01.6682869Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T06:03:01.6683352Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T06:03:01.6683829Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:03:01.6684031Z 
2026-12-23T06:03:01.6684282Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T06:03:01.6684732Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T06:03:01.6685248Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:03:01.6685450Z 
2026-12-23T06:03:01.6685730Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T06:03:01.6686007Z 
2026-12-23T06:03:01.6686274Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:03:01.6686737Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T06:03:01.6687028Z     Usage:
2026-12-23T06:03:01.6687110Z 
2026-12-23T06:03:01.6687417Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T06:03:01.6687710Z 
2026-12-23T06:03:01.6687940Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:03:01.6688139Z 
2026-12-23T06:03:01.6688494Z   8 failed
2026-12-23T06:03:01.6688854Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T06:03:01.6689396Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T06:03:01.6689888Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T06:03:01.6690372Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T06:03:01.6690849Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T06:03:01.6691326Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T06:03:01.6691847Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T06:03:01.6692348Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T06:03:01.6692689Z   8 passed (3.3s)
2026-12-23T06:03:02.0368903Z 
2026-12-23T06:03:02.0371888Z Running 16 tests using 2 workers
2026-12-23T06:03:02.0372434Z 
2026-12-23T06:03:02.4080344Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (29ms)
2026-12-23T06:03:02.4085824Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (50ms)
2026-12-23T06:03:02.4307501Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (18ms)
2026-12-23T06:03:02.4519749Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (15ms)
2026-12-23T06:03:02.4635405Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (36ms)
2026-12-23T06:03:02.4672948Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (12ms)
2026-12-23T06:03:02.4810838Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (10ms)
2026-12-23T06:03:02.4925808Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (9ms)
2026-12-23T06:03:02.8335766Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (283ms)
2026-12-23T06:03:02.9362261Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (42ms)
2026-12-23T06:03:03.1052377Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (266ms)
2026-12-23T06:03:03.3118773Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (315ms)
2026-12-23T06:03:03.4650841Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (349ms)
2026-12-23T06:03:03.6564338Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (341ms)
2026-12-23T06:03:03.7780188Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (308ms)
2026-12-23T06:03:03.8909389Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (229ms)
2026-12-23T06:03:03.9340525Z 
2026-12-23T06:03:03.9343563Z 
2026-12-23T06:03:03.9349027Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T06:03:03.9349435Z 
2026-12-23T06:03:03.9349558Z     Error: API-VALUE items
2026-12-23T06:03:03.9349728Z 
2026-12-23T06:03:03.9349915Z     expect(received).toEqual(expected) // deep equality
2026-12-23T06:03:03.9350117Z 
2026-12-23T06:03:03.9350219Z     - Expected  - 1
2026-12-23T06:03:03.9350419Z     + Received  + 1
2026-12-23T06:03:03.9350537Z 
2026-12-23T06:03:03.9350631Z       Array [
2026-12-23T06:03:03.9350836Z         Object {
2026-12-23T06:03:03.9351011Z           "page": 2,
2026-12-23T06:03:03.9351245Z     -     "sku": "T44",
2026-12-23T06:03:03.9351474Z     +     "sku": "T43",
2026-12-23T06:03:03.9351674Z         },
2026-12-23T06:03:03.9351851Z       ]
2026-12-23T06:03:03.9352003Z 
2026-12-23T06:03:03.9352179Z       38 |             const value=field(body,check.path);
2026-12-23T06:03:03.9352960Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T06:03:03.9353866Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T06:03:03.9354548Z          |                                                                                             ^
2026-12-23T06:03:03.9354896Z       41 |           }
2026-12-23T06:03:03.9355141Z       42 |         }
2026-12-23T06:03:03.9355981Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T06:03:03.9356925Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-f9HnTh/tests/api.spec.ts:40:93
2026-12-23T06:03:03.9357278Z 
2026-12-23T06:03:03.9357952Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T06:03:03.9358605Z 
2026-12-23T06:03:03.9359011Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:03:03.9359660Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:03:03.9360072Z     Usage:
2026-12-23T06:03:03.9360193Z 
2026-12-23T06:03:03.9360664Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:03:03.9361092Z 
2026-12-23T06:03:03.9361450Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:03:03.9361736Z 
2026-12-23T06:03:03.9361820Z   1 failed
2026-12-23T06:03:03.9362314Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T06:03:03.9362771Z   15 passed (1.9s)
2026-12-23T06:03:03.9443114Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T06:03:03.9521517Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T06:03:03.9522018Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T06:03:03.9554999Z shell: /usr/bin/bash -e {0}
2026-12-23T06:03:03.9555220Z ##[endgroup]
2026-12-23T06:03:03.9884028Z TAP version 13
2026-12-23T06:03:04.0181077Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T06:03:04.0188097Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T06:03:04.0188886Z   ---
2026-12-23T06:03:04.0189248Z   duration_ms: 0.744344
2026-12-23T06:03:04.0189671Z   type: 'test'
2026-12-23T06:03:04.0190114Z   ...
2026-12-23T06:03:04.0190409Z # Subtest: API-VALUE price
2026-12-23T06:03:04.0190713Z ok 2 - API-VALUE price
2026-12-23T06:03:04.0190965Z   ---
2026-12-23T06:03:04.0191177Z   duration_ms: 0.264337
2026-12-23T06:03:04.0191678Z   type: 'test'
2026-12-23T06:03:04.0191911Z   ...
2026-12-23T06:03:04.0192149Z # Subtest: ECONNREFUSED
2026-12-23T06:03:04.0209603Z ok 3 - ECONNREFUSED
2026-12-23T06:03:04.0209945Z   ---
2026-12-23T06:03:04.0210173Z   duration_ms: 0.067263
2026-12-23T06:03:04.0210425Z   type: 'test'
2026-12-23T06:03:04.0210648Z   ...
2026-12-23T06:03:04.0210917Z # Subtest: strict mode violation
2026-12-23T06:03:04.0211250Z ok 4 - strict mode violation
2026-12-23T06:03:04.0211506Z   ---
2026-12-23T06:03:04.0211711Z   duration_ms: 0.688528
2026-12-23T06:03:04.0211947Z   type: 'test'
2026-12-23T06:03:04.0212162Z   ...
2026-12-23T06:03:04.0212391Z # Subtest: arbitrary failure
2026-12-23T06:03:04.0212669Z ok 5 - arbitrary failure
2026-12-23T06:03:04.0212919Z   ---
2026-12-23T06:03:04.0213136Z   duration_ms: 0.225802
2026-12-23T06:03:04.0213368Z   type: 'test'
2026-12-23T06:03:04.0213569Z   ...
2026-12-23T06:03:04.0213875Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T06:03:04.0214255Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T06:03:04.0214550Z   ---
2026-12-23T06:03:04.0214734Z   duration_ms: 0.121269
2026-12-23T06:03:04.0214959Z   type: 'test'
2026-12-23T06:03:04.0215166Z   ...
2026-12-23T06:03:04.0215571Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T06:03:04.0216136Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T06:03:04.0216494Z   ---
2026-12-23T06:03:04.0216685Z   duration_ms: 0.700427
2026-12-23T06:03:04.0216895Z   type: 'test'
2026-12-23T06:03:04.0217089Z   ...
2026-12-23T06:03:04.0245172Z 1..7
2026-12-23T06:03:04.0245373Z # tests 7
2026-12-23T06:03:04.0245555Z # suites 0
2026-12-23T06:03:04.0245733Z # pass 7
2026-12-23T06:03:04.0245904Z # fail 0
2026-12-23T06:03:04.0246088Z # cancelled 0
2026-12-23T06:03:04.0246283Z # skipped 0
2026-12-23T06:03:04.0246454Z # todo 0
2026-12-23T06:03:04.0246659Z # duration_ms 44.195492
2026-12-23T06:03:04.0291093Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T06:03:04.0291475Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T06:03:04.0314275Z shell: /usr/bin/bash -e {0}
2026-12-23T06:03:04.0314479Z ##[endgroup]
2026-12-23T06:03:04.0685707Z TAP version 13
2026-12-23T06:03:04.4697826Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T06:03:04.4698472Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T06:03:04.4698734Z   ---
2026-12-23T06:03:04.4698919Z   duration_ms: 115.494416
2026-12-23T06:03:04.4699117Z   type: 'test'
2026-12-23T06:03:04.4699282Z   ...
2026-12-23T06:03:04.5611764Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T06:03:04.5612582Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T06:03:04.5613036Z   ---
2026-12-23T06:03:04.5613677Z   duration_ms: 92.088649
2026-12-23T06:03:04.5613953Z   type: 'test'
2026-12-23T06:03:04.5614142Z   ...
2026-12-23T06:03:04.6711779Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T06:03:04.6712947Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T06:03:04.6713615Z   ---
2026-12-23T06:03:04.6713875Z   duration_ms: 110.411623
2026-12-23T06:03:04.6714147Z   type: 'test'
2026-12-23T06:03:04.6714368Z   ...
2026-12-23T06:03:04.7563780Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T06:03:04.7564407Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T06:03:04.7564770Z   ---
2026-12-23T06:03:04.7565033Z   duration_ms: 84.734538
2026-12-23T06:03:04.7565281Z   type: 'test'
2026-12-23T06:03:04.7565486Z   ...
2026-12-23T06:03:04.8426327Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T06:03:04.8427002Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T06:03:04.8427398Z   ---
2026-12-23T06:03:04.8427704Z   duration_ms: 86.865148
2026-12-23T06:03:04.8428019Z   type: 'test'
2026-12-23T06:03:04.8428991Z   ...
2026-12-23T06:03:04.8557878Z 1..5
2026-12-23T06:03:04.8558634Z # tests 5
2026-12-23T06:03:04.8558886Z # suites 0
2026-12-23T06:03:04.8559109Z # pass 5
2026-12-23T06:03:04.8559321Z # fail 0
2026-12-23T06:03:04.8559515Z # cancelled 0
2026-12-23T06:03:04.8559737Z # skipped 0
2026-12-23T06:03:04.8559941Z # todo 0
2026-12-23T06:03:04.8560197Z # duration_ms 797.261032
2026-12-23T06:03:04.8612351Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T06:03:04.8612790Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T06:03:04.8639885Z shell: /usr/bin/bash -e {0}
2026-12-23T06:03:04.8640104Z ##[endgroup]
2026-12-23T06:03:04.8976225Z TAP version 13
2026-12-23T06:03:05.1979230Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T06:03:05.2001096Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T06:03:05.2048857Z   ---
2026-12-23T06:03:05.2078763Z   duration_ms: 1.097822
2026-12-23T06:03:05.2098351Z   type: 'test'
2026-12-23T06:03:05.2101451Z   ...
2026-12-23T06:03:05.2101914Z # Subtest: rejects foreign run and site
2026-12-23T06:03:05.2102414Z ok 2 - rejects foreign run and site
2026-12-23T06:03:05.2102832Z   ---
2026-12-23T06:03:05.2103157Z   duration_ms: 0.225745
2026-12-23T06:03:05.2103511Z   type: 'test'
2026-12-23T06:03:05.2103840Z   ...
2026-12-23T06:03:05.2104356Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T06:03:05.2104942Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T06:03:05.2105393Z   ---
2026-12-23T06:03:05.2105723Z   duration_ms: 0.147494
2026-12-23T06:03:05.2106070Z   type: 'test'
2026-12-23T06:03:05.2106382Z   ...
2026-12-23T06:03:05.4022631Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T06:03:05.4023894Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T06:03:05.4024387Z   ---
2026-12-23T06:03:05.4024639Z   duration_ms: 211.764826
2026-12-23T06:03:05.4024871Z   type: 'test'
2026-12-23T06:03:05.4025088Z   ...
2026-12-23T06:03:05.4134499Z 1..4
2026-12-23T06:03:05.4134796Z # tests 4
2026-12-23T06:03:05.4135375Z # suites 0
2026-12-23T06:03:05.4135640Z # pass 4
2026-12-23T06:03:05.4135856Z # fail 0
2026-12-23T06:03:05.4136075Z # cancelled 0
2026-12-23T06:03:05.4136321Z # skipped 0
2026-12-23T06:03:05.4136538Z # todo 0
2026-12-23T06:03:05.4136806Z # duration_ms 523.923915
2026-12-23T06:03:05.4196995Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T06:03:05.4197407Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T06:03:05.4223312Z shell: /usr/bin/bash -e {0}
2026-12-23T06:03:05.4223513Z ##[endgroup]
2026-12-23T06:03:05.4555941Z TAP version 13
2026-12-23T06:03:06.1891013Z # Subtest: Chromium axe and keyboard clean
2026-12-23T06:03:06.1896181Z ok 1 - Chromium axe and keyboard clean
2026-12-23T06:03:06.1897179Z   ---
2026-12-23T06:03:06.1897349Z   duration_ms: 382.055389
2026-12-23T06:03:06.1897533Z   type: 'test'
2026-12-23T06:03:06.1897728Z   ...
2026-12-23T06:03:06.5390299Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T06:03:06.5391544Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T06:03:06.5392044Z   ---
2026-12-23T06:03:06.5392259Z   duration_ms: 350.391775
2026-12-23T06:03:06.5392490Z   type: 'test'
2026-12-23T06:03:06.5392692Z   ...
2026-12-23T06:03:06.5527778Z 1..2
2026-12-23T06:03:06.5528093Z # tests 2
2026-12-23T06:03:06.5528510Z # suites 0
2026-12-23T06:03:06.5529021Z # pass 2
2026-12-23T06:03:06.5530445Z # fail 0
2026-12-23T06:03:06.5530679Z # cancelled 0
2026-12-23T06:03:06.5530852Z # skipped 0
2026-12-23T06:03:06.5531002Z # todo 0
2026-12-23T06:03:06.5531190Z # duration_ms 1105.098544
2026-12-23T06:03:06.5582063Z ##[group]Run node --test scripts/check-competitive-performance.test.mjs
2026-12-23T06:03:06.5582458Z [36;1mnode --test scripts/check-competitive-performance.test.mjs[0m
2026-12-23T06:03:06.5610219Z shell: /usr/bin/bash -e {0}
2026-12-23T06:03:06.5610428Z ##[endgroup]
2026-12-23T06:03:06.5937875Z TAP version 13
2026-12-23T06:03:06.8967500Z # Subtest: lab median rejects invalid samples and detects regression
2026-12-23T06:03:06.8968536Z ok 1 - lab median rejects invalid samples and detects regression
2026-12-23T06:03:06.8969038Z   ---
2026-12-23T06:03:06.8969338Z   duration_ms: 1.082248
2026-12-23T06:03:06.8969666Z   type: 'test'
2026-12-23T06:03:06.8969960Z   ...
2026-12-23T06:03:07.8858084Z # Subtest: Chromium controlled latency on loopback fixture
2026-12-23T06:03:07.8866480Z ok 2 - Chromium controlled latency on loopback fixture
2026-12-23T06:03:07.8867122Z   ---
2026-12-23T06:03:07.8867513Z   duration_ms: 1000.291692
2026-12-23T06:03:07.8867966Z   type: 'test'
2026-12-23T06:03:07.8868594Z   ...
2026-12-23T06:03:07.9010877Z 1..2
2026-12-23T06:03:07.9011540Z # tests 2
2026-12-23T06:03:07.9028628Z # suites 0
2026-12-23T06:03:07.9028830Z # pass 2
2026-12-23T06:03:07.9029018Z # fail 0
2026-12-23T06:03:07.9029208Z # cancelled 0
2026-12-23T06:03:07.9029410Z # skipped 0
2026-12-23T06:03:07.9029624Z # todo 0
2026-12-23T06:03:07.9029840Z # duration_ms 1315.047565
2026-12-23T06:03:07.9079017Z ##[group]Run node --test scripts/check-competitive-visual.test.mjs
2026-12-23T06:03:07.9079406Z [36;1mnode --test scripts/check-competitive-visual.test.mjs[0m
2026-12-23T06:03:07.9108112Z shell: /usr/bin/bash -e {0}
2026-12-23T06:03:07.9108478Z ##[endgroup]
2026-12-23T06:03:07.9472055Z TAP version 13
2026-12-23T06:03:08.6386269Z # Subtest: guarded visual desktop
2026-12-23T06:03:08.6390551Z ok 1 - guarded visual desktop
2026-12-23T06:03:08.6391148Z   ---
2026-12-23T06:03:08.6391397Z   duration_ms: 393.447361
2026-12-23T06:03:08.6391669Z   type: 'test'
2026-12-23T06:03:08.6391879Z   ...
2026-12-23T06:03:08.9043804Z # Subtest: guarded visual mobile
2026-12-23T06:03:08.9044355Z ok 2 - guarded visual mobile
2026-12-23T06:03:08.9045176Z   ---
2026-12-23T06:03:08.9045595Z   duration_ms: 266.868155
2026-12-23T06:03:08.9046055Z   type: 'test'
2026-12-23T06:03:08.9046289Z   ...
2026-12-23T06:03:08.9155441Z 1..2
2026-12-23T06:03:08.9155728Z # tests 2
2026-12-23T06:03:08.9155978Z # suites 0
2026-12-23T06:03:08.9156165Z # pass 2
2026-12-23T06:03:08.9156339Z # fail 0
2026-12-23T06:03:08.9156526Z # cancelled 0
2026-12-23T06:03:08.9156725Z # skipped 0
2026-12-23T06:03:08.9156904Z # todo 0
2026-12-23T06:03:08.9157109Z # duration_ms 976.58916
2026-12-23T06:03:08.9251202Z Post job cleanup.
2026-12-23T06:03:09.0111596Z (node:9368) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:03:09.0112173Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:03:09.0239675Z Post job cleanup.
2026-12-23T06:03:09.0907011Z [command]/usr/bin/git version
2026-12-23T06:03:09.0939243Z git version 2.56.1
2026-12-23T06:03:09.0968758Z Temporarily overriding HOME='/home/runner/work/_temp/febd1cca-d734-4f75-b911-0a1a55468a69' before making global git config changes
2026-12-23T06:03:09.0969536Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T06:03:09.0973226Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:03:09.1004955Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:03:09.1028750Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:03:09.1211811Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:03:09.1261669Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:03:09.1542786Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:03:09.1575708Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:03:09.1886984Z Cleaning up orphan processes
2026-12-23T06:03:09.2144176Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
