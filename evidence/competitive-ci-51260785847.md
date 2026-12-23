2026-12-23T05:56:19.9335922Z Current runner version: '2.338.2'
2026-12-23T05:56:19.9352675Z ##[group]Runner Image Provisioner
2026-12-23T05:56:19.9353375Z Hosted Compute Agent
2026-12-23T05:56:19.9353793Z Version: 20261207.648
2026-12-23T05:56:19.9354234Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T05:56:19.9354842Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T05:56:19.9355384Z Worker ID: {8e60eb85-eb6f-45e5-a327-c2a8fa919077}
2026-12-23T05:56:19.9355897Z Region: us-west-2
2026-12-23T05:56:19.9356653Z Cloud: AWS
2026-12-23T05:56:19.9357036Z ##[endgroup]
2026-12-23T05:56:19.9358077Z ##[group]Operating System
2026-12-23T05:56:19.9358538Z Ubuntu
2026-12-23T05:56:19.9358909Z 26.04.1
2026-12-23T05:56:19.9359282Z LTS
2026-12-23T05:56:19.9359642Z ##[endgroup]
2026-12-23T05:56:19.9360219Z ##[group]Runner Image
2026-12-23T05:56:19.9360642Z Image: ubuntu-26.04
2026-12-23T05:56:19.9361026Z Version: 20261214.36.1
2026-12-23T05:56:19.9361934Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T05:56:19.9363031Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T05:56:19.9363705Z ##[endgroup]
2026-12-23T05:56:19.9364502Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T05:56:19.9366388Z Contents: read
2026-12-23T05:56:19.9366813Z Metadata: read
2026-12-23T05:56:19.9367234Z ##[endgroup]
2026-12-23T05:56:19.9368718Z Secret source: Actions
2026-12-23T05:56:19.9369395Z Cache mode: write
2026-12-23T05:56:19.9369869Z Prepare workflow directory
2026-12-23T05:56:19.9596273Z Prepare all required actions
2026-12-23T05:56:19.9646409Z Getting action download info
2026-12-23T05:56:20.4314777Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T05:56:21.3658648Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T05:56:21.4450813Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T05:56:21.6490210Z Complete job name: dashboard
2026-12-23T05:56:21.7141008Z ##[group]Run actions/checkout@v4
2026-12-23T05:56:21.7141736Z with:
2026-12-23T05:56:21.7142157Z   persist-credentials: false
2026-12-23T05:56:21.7142653Z   repository: babis96/QA-Workstation-
2026-12-23T05:56:21.7146319Z   token: ***
2026-12-23T05:56:21.7146790Z   ssh-strict: true
2026-12-23T05:56:21.7147232Z   ssh-user: git
2026-12-23T05:56:21.7147635Z   clean: true
2026-12-23T05:56:21.7148049Z   sparse-checkout-cone-mode: true
2026-12-23T05:56:21.7148572Z   fetch-depth: 1
2026-12-23T05:56:21.7148987Z   fetch-tags: false
2026-12-23T05:56:21.7149414Z   show-progress: true
2026-12-23T05:56:21.7149855Z   lfs: false
2026-12-23T05:56:21.7150251Z   submodules: false
2026-12-23T05:56:21.7150703Z   set-safe-directory: true
2026-12-23T05:56:21.7151204Z   allow-unsafe-pr-checkout: false
2026-12-23T05:56:21.7151828Z ##[endgroup]
2026-12-23T05:56:21.7924881Z Syncing repository: babis96/QA-Workstation-
2026-12-23T05:56:21.7927820Z ##[group]Getting Git version info
2026-12-23T05:56:21.7929111Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:56:21.7930585Z [command]/usr/bin/git version
2026-12-23T05:56:21.7931314Z git version 2.56.1
2026-12-23T05:56:21.7934497Z ##[endgroup]
2026-12-23T05:56:21.7940348Z Temporarily overriding HOME='/home/runner/work/_temp/308b6dee-56c9-4359-b618-9cf163d98a25' before making global git config changes
2026-12-23T05:56:21.7942144Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:56:21.7943676Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:56:21.7986853Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:56:21.7988849Z ##[group]Initializing the repository
2026-12-23T05:56:21.7992025Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:56:21.8480716Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T05:56:21.8482098Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T05:56:21.8483163Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T05:56:21.8483906Z hint: call:
2026-12-23T05:56:21.8484371Z hint:
2026-12-23T05:56:21.8484964Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T05:56:21.8485652Z hint:
2026-12-23T05:56:21.8486553Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T05:56:21.8487530Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T05:56:21.8488274Z hint:
2026-12-23T05:56:21.8488767Z hint: 	git branch -m <name>
2026-12-23T05:56:21.8489309Z hint:
2026-12-23T05:56:21.8490027Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T05:56:21.8520806Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T05:56:21.8528824Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T05:56:21.8588044Z ##[endgroup]
2026-12-23T05:56:21.8589132Z ##[group]Disabling automatic garbage collection
2026-12-23T05:56:21.8590003Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T05:56:21.8611602Z ##[endgroup]
2026-12-23T05:56:21.8612653Z ##[group]Setting up auth
2026-12-23T05:56:21.8615109Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:56:21.8636206Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:56:22.0600450Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:56:22.0623533Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:56:22.0804736Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:56:22.0827663Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:56:22.1002434Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T05:56:22.1027841Z ##[endgroup]
2026-12-23T05:56:22.1028671Z ##[group]Fetching the repository
2026-12-23T05:56:22.1034930Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +586beef3c9862b23da56addb2bea7c6b5e5ee208:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:56:22.8650129Z From https://github.com/babis96/QA-Workstation-
2026-12-23T05:56:22.8659037Z  * [new ref]         586beef3c9862b23da56addb2bea7c6b5e5ee208 -> origin/design/qa-competitive-advantage
2026-12-23T05:56:22.8663496Z ##[endgroup]
2026-12-23T05:56:22.8665108Z ##[group]Determining the checkout info
2026-12-23T05:56:22.8667166Z ##[endgroup]
2026-12-23T05:56:22.8668226Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T05:56:22.8724123Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T05:56:22.8749242Z ##[group]Checking out the ref
2026-12-23T05:56:22.8752217Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:56:22.9525187Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T05:56:22.9534488Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T05:56:22.9539907Z ##[endgroup]
2026-12-23T05:56:22.9579342Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T05:56:22.9595797Z 586beef3c9862b23da56addb2bea7c6b5e5ee208
2026-12-23T05:56:22.9603084Z ##[group]Removing auth
2026-12-23T05:56:22.9606162Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:56:22.9629292Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:56:22.9818646Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:56:22.9833274Z http.https://github.com/.extraheader
2026-12-23T05:56:22.9837984Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T05:56:22.9872284Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:56:23.0043760Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:56:23.0063480Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:56:23.0232540Z ##[endgroup]
2026-12-23T05:56:23.0515621Z ##[group]Run actions/setup-node@v4
2026-12-23T05:56:23.0516773Z with:
2026-12-23T05:56:23.0517505Z   node-version: 22
2026-12-23T05:56:23.0518271Z   always-auth: false
2026-12-23T05:56:23.0519063Z   check-latest: false
2026-12-23T05:56:23.0526157Z   token: ***
2026-12-23T05:56:23.0526882Z ##[endgroup]
2026-12-23T05:56:23.2443446Z (node:2420) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:56:23.2445779Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:56:23.2453189Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T05:56:23.2455413Z ##[group]Environment details
2026-12-23T05:56:27.0043745Z node: v22.24.0
2026-12-23T05:56:27.0044210Z npm: 10.9.9
2026-12-23T05:56:27.0044575Z yarn: 1.22.22
2026-12-23T05:56:27.0045407Z ##[endgroup]
2026-12-23T05:56:27.0146920Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T05:56:27.0147477Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T05:56:27.3182749Z shell: /usr/bin/bash -e {0}
2026-12-23T05:56:27.3183170Z ##[endgroup]
2026-12-23T05:56:27.3930570Z TAP version 13
2026-12-23T05:56:27.5658119Z # Subtest: missing approval never reports coverage
2026-12-23T05:56:27.5663819Z ok 1 - missing approval never reports coverage
2026-12-23T05:56:27.5664830Z   ---
2026-12-23T05:56:27.5665361Z   duration_ms: 31.937223
2026-12-23T05:56:27.5666507Z   type: 'test'
2026-12-23T05:56:27.5667009Z   ...
2026-12-23T05:56:27.5667692Z # Subtest: approved scope retains missing requirements
2026-12-23T05:56:27.5668373Z ok 2 - approved scope retains missing requirements
2026-12-23T05:56:27.5668921Z   ---
2026-12-23T05:56:27.5669353Z   duration_ms: 28.995514
2026-12-23T05:56:27.5669788Z   type: 'test'
2026-12-23T05:56:27.5670372Z   ...
2026-12-23T05:56:27.5672872Z # Subtest: wrong run fails closed
2026-12-23T05:56:27.5674349Z ok 3 - wrong run fails closed
2026-12-23T05:56:27.5674891Z   ---
2026-12-23T05:56:27.5675437Z   duration_ms: 27.031149
2026-12-23T05:56:27.5676264Z   type: 'test'
2026-12-23T05:56:27.5676839Z   ...
2026-12-23T05:56:27.5677462Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T05:56:27.5678158Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T05:56:27.5678793Z   ---
2026-12-23T05:56:27.5679367Z   duration_ms: 28.959918
2026-12-23T05:56:27.5679838Z   type: 'test'
2026-12-23T05:56:27.5680267Z   ...
2026-12-23T05:56:27.5680765Z # Subtest: out of scope fails closed
2026-12-23T05:56:27.5681412Z ok 5 - out of scope fails closed
2026-12-23T05:56:27.5681946Z   ---
2026-12-23T05:56:27.5682342Z   duration_ms: 26.583346
2026-12-23T05:56:27.5682694Z   type: 'test'
2026-12-23T05:56:27.5683035Z   ...
2026-12-23T05:56:27.5740369Z 1..5
2026-12-23T05:56:27.5740788Z # tests 5
2026-12-23T05:56:27.5741294Z # suites 0
2026-12-23T05:56:27.5741588Z # pass 5
2026-12-23T05:56:27.5741835Z # fail 0
2026-12-23T05:56:27.5742077Z # cancelled 0
2026-12-23T05:56:27.5742401Z # skipped 0
2026-12-23T05:56:27.5742673Z # todo 0
2026-12-23T05:56:27.5743006Z # duration_ms 224.744064
2026-12-23T05:56:27.5820459Z ##[group]Run npm ci --ignore-scripts
2026-12-23T05:56:27.5820852Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T05:56:27.5850618Z shell: /usr/bin/bash -e {0}
2026-12-23T05:56:27.5850900Z ##[endgroup]
2026-12-23T05:56:29.5933169Z 
2026-12-23T05:56:29.5934302Z added 5 packages, and audited 6 packages in 2s
2026-12-23T05:56:29.5938814Z 
2026-12-23T05:56:29.5939705Z found 0 vulnerabilities
2026-12-23T05:56:29.6124667Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T05:56:29.6125113Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T05:56:29.6153947Z shell: /usr/bin/bash -e {0}
2026-12-23T05:56:29.6154285Z ##[endgroup]
2026-12-23T05:56:30.1134015Z Installing dependencies...
2026-12-23T05:56:30.1207787Z Switching to root user to install dependencies...
2026-12-23T05:56:30.2527926Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [152 B]
2026-12-23T05:56:30.3100226Z Hit:2 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T05:56:30.3130406Z Get:3 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T05:56:30.3496080Z Get:4 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T05:56:30.3854377Z Get:5 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T05:56:30.3870186Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T05:56:30.3977521Z Get:7 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T05:56:30.4201690Z Get:8 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T05:56:30.4301188Z Get:9 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T05:56:30.4368270Z Get:22 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T05:56:30.4450981Z Get:10 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T05:56:30.4497155Z Get:11 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T05:56:30.4586907Z Get:12 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T05:56:30.4641557Z Get:13 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T05:56:30.4664569Z Get:14 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T05:56:30.4692840Z Get:15 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T05:56:30.4878107Z Get:16 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T05:56:30.4948834Z Get:17 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T05:56:30.4998026Z Get:23 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T05:56:30.5113168Z Get:18 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T05:56:30.5158865Z Get:19 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T05:56:30.5219785Z Get:20 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T05:56:30.5256283Z Get:21 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T05:56:37.8207822Z Fetched 6229 kB in 1s (11.9 MB/s)
2026-12-23T05:56:38.4104023Z Reading package lists...
2026-12-23T05:56:38.4307807Z Reading package lists...
2026-12-23T05:56:38.5477931Z Building dependency tree...
2026-12-23T05:56:38.5481172Z Reading state information...
2026-12-23T05:56:38.5763428Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T05:56:38.5763995Z libasound2t64 set to manually installed.
2026-12-23T05:56:38.5764518Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:56:38.5765100Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T05:56:38.5765578Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:56:38.5766812Z libatk1.0-0t64 set to manually installed.
2026-12-23T05:56:38.5767316Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:56:38.5767806Z libatspi2.0-0t64 set to manually installed.
2026-12-23T05:56:38.5768262Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T05:56:38.5768710Z libcairo2 set to manually installed.
2026-12-23T05:56:38.5769179Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T05:56:38.5769608Z libcups2t64 set to manually installed.
2026-12-23T05:56:38.5769970Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T05:56:38.5770322Z libdbus-1-3 set to manually installed.
2026-12-23T05:56:38.5770712Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T05:56:38.5771068Z libdrm2 set to manually installed.
2026-12-23T05:56:38.5771447Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T05:56:38.5771791Z libgbm1 set to manually installed.
2026-12-23T05:56:38.5772307Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T05:56:38.5772715Z libglib2.0-0t64 set to manually installed.
2026-12-23T05:56:38.5773102Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T05:56:38.5773482Z libnspr4 set to manually installed.
2026-12-23T05:56:38.5773853Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T05:56:38.5774207Z libnss3 set to manually installed.
2026-12-23T05:56:38.5774556Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T05:56:38.5774934Z libx11-6 set to manually installed.
2026-12-23T05:56:38.5775301Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T05:56:38.5775648Z libxcb1 set to manually installed.
2026-12-23T05:56:38.5776205Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T05:56:38.5776591Z libxcomposite1 set to manually installed.
2026-12-23T05:56:38.5776980Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T05:56:38.5777352Z libxdamage1 set to manually installed.
2026-12-23T05:56:38.5777701Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T05:56:38.5778044Z libxext6 set to manually installed.
2026-12-23T05:56:38.5778384Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T05:56:38.5778761Z libxfixes3 set to manually installed.
2026-12-23T05:56:38.5779133Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T05:56:38.5779469Z libxkbcommon0 set to manually installed.
2026-12-23T05:56:38.5779825Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T05:56:38.5780166Z libxrandr2 set to manually installed.
2026-12-23T05:56:38.5780497Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T05:56:38.5780982Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T05:56:38.5781418Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T05:56:38.5781789Z libfontconfig1 set to manually installed.
2026-12-23T05:56:38.5782171Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T05:56:38.5782530Z libfreetype6 set to manually installed.
2026-12-23T05:56:38.5782971Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T05:56:38.5783347Z fonts-liberation set to manually installed.
2026-12-23T05:56:38.6178885Z Solving dependencies...
2026-12-23T05:56:38.7000689Z The following additional packages will be installed:
2026-12-23T05:56:38.7005400Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T05:56:38.7012200Z Recommended packages:
2026-12-23T05:56:38.7012697Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T05:56:38.7857104Z The following NEW packages will be installed:
2026-12-23T05:56:38.7857906Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T05:56:38.7864252Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T05:56:38.7864885Z   xfonts-utils
2026-12-23T05:56:38.7870112Z The following packages will be upgraded:
2026-12-23T05:56:38.7874097Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T05:56:38.8036762Z 3 upgraded, 9 newly installed, 0 to remove and 86 not upgraded.
2026-12-23T05:56:38.8037251Z Need to get 22.2 MB of archives.
2026-12-23T05:56:38.8037704Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T05:56:38.8038251Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [152 B]
2026-12-23T05:56:38.8187503Z Get:2 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T05:56:38.8674168Z Get:3 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T05:56:38.9169730Z Get:4 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T05:56:38.9210167Z Get:5 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T05:56:38.9513745Z Get:6 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T05:56:39.0179752Z Get:7 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T05:56:39.0203161Z Get:8 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T05:56:39.0230456Z Get:9 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T05:56:39.0279741Z Get:10 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T05:56:39.0336626Z Get:11 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T05:56:39.0360301Z Get:12 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T05:56:39.0427975Z Get:13 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T05:56:39.8339675Z Fetched 22.2 MB in 0s (88.4 MB/s)
2026-12-23T05:56:39.9615240Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T05:56:40.1649829Z (Reading database ... 
2026-12-23T05:56:40.1650425Z (Reading database ... 5%
2026-12-23T05:56:40.1650713Z (Reading database ... 10%
2026-12-23T05:56:40.1650973Z (Reading database ... 15%
2026-12-23T05:56:40.1651233Z (Reading database ... 20%
2026-12-23T05:56:40.1651493Z (Reading database ... 25%
2026-12-23T05:56:40.1651775Z (Reading database ... 30%
2026-12-23T05:56:40.1652131Z (Reading database ... 35%
2026-12-23T05:56:40.1652397Z (Reading database ... 40%
2026-12-23T05:56:40.1652669Z (Reading database ... 45%
2026-12-23T05:56:40.1652989Z (Reading database ... 50%
2026-12-23T05:56:40.6369569Z (Reading database ... 55%
2026-12-23T05:56:40.7151694Z (Reading database ... 60%
2026-12-23T05:56:40.7628111Z (Reading database ... 65%
2026-12-23T05:56:40.9163426Z (Reading database ... 70%
2026-12-23T05:56:41.0032437Z (Reading database ... 75%
2026-12-23T05:56:41.7213181Z (Reading database ... 80%
2026-12-23T05:56:43.1421977Z (Reading database ... 85%
2026-12-23T05:56:43.7813693Z (Reading database ... 90%
2026-12-23T05:56:44.7778612Z (Reading database ... 95%
2026-12-23T05:56:44.7779162Z (Reading database ... 100%
2026-12-23T05:56:44.7779581Z (Reading database ... 214573 files and directories currently installed.)
2026-12-23T05:56:44.7821467Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T05:56:44.7887514Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:56:44.8835035Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T05:56:44.8933815Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T05:56:44.8937740Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:56:44.9619424Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T05:56:44.9718037Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T05:56:44.9721656Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:56:44.9852118Z Selecting previously unselected package fonts-unifont.
2026-12-23T05:56:44.9948019Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T05:56:44.9951949Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:56:45.0886706Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T05:56:45.0984772Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T05:56:45.1086539Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:56:45.1863524Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:56:45.1889536Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:56:45.2150773Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:56:45.2164687Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:56:45.2390365Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:56:45.2403941Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:56:45.2543495Z Selecting previously unselected package xfonts-encodings.
2026-12-23T05:56:45.2629528Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T05:56:45.2633798Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:56:45.2784684Z Selecting previously unselected package xfonts-utils.
2026-12-23T05:56:45.2871531Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T05:56:45.2875176Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:56:45.4618645Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T05:56:45.4717117Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T05:56:45.4721084Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:56:45.4896223Z Selecting previously unselected package xfonts-scalable.
2026-12-23T05:56:45.4992987Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T05:56:45.4997214Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:56:45.5256091Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:56:45.5268124Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:56:45.5366919Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:56:45.5376991Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:56:45.5386276Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:56:45.5395404Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:56:45.5434030Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T05:56:45.5444903Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:56:45.5455693Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:56:45.5466728Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:56:45.5476991Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:56:45.5511914Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:56:45.7164051Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:56:45.7474028Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:56:50.7432296Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:56:50.7773314Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:56:50.7783054Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:56:51.6567463Z 
2026-12-23T05:56:51.6568312Z Running kernel seems to be up-to-date.
2026-12-23T05:56:51.6568639Z 
2026-12-23T05:56:51.6568767Z Restarting services...
2026-12-23T05:56:51.6629993Z 
2026-12-23T05:56:51.6630476Z Service restarts being deferred:
2026-12-23T05:56:51.6634830Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:56:51.6635075Z 
2026-12-23T05:56:51.6635361Z No containers need to be restarted.
2026-12-23T05:56:51.6635704Z 
2026-12-23T05:56:51.6635883Z No user sessions are running outdated binaries.
2026-12-23T05:56:51.6636232Z 
2026-12-23T05:56:51.6636529Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:56:52.3347779Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T05:56:52.6767319Z |                                                                                |   0% of 207.9 MiB
2026-12-23T05:56:52.8596897Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T05:56:52.9742119Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T05:56:53.1020453Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T05:56:53.2260470Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T05:56:53.3382840Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T05:56:53.4995630Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T05:56:53.6166517Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T05:56:53.7383906Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T05:56:53.8479795Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T05:56:53.9693304Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T05:56:56.1820517Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T05:56:56.1822102Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T05:56:56.5686371Z |                                                                                |   0% of 2.2 MiB
2026-12-23T05:56:56.6244376Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T05:56:56.6525587Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T05:56:56.6656614Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T05:56:56.6762798Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T05:56:56.6847625Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T05:56:56.6923935Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T05:56:56.6981997Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T05:56:56.7030700Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T05:56:56.7078674Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T05:56:56.7139026Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T05:56:56.7533179Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T05:56:56.7535436Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T05:56:57.0884846Z |                                                                                |   0% of 131.6 MiB
2026-12-23T05:56:57.2093862Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T05:56:57.2888589Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T05:56:57.3676797Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T05:56:57.4400034Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T05:56:57.5152203Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T05:56:57.5913095Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T05:56:57.6795373Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T05:56:57.7552309Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T05:56:57.8418880Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T05:56:57.9129303Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T05:56:59.5403808Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T05:56:59.5565376Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T05:56:59.5565907Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T05:56:59.5608121Z shell: /usr/bin/bash -e {0}
2026-12-23T05:56:59.5608504Z ##[endgroup]
2026-12-23T05:56:59.5798911Z Reading package lists...
2026-12-23T05:56:59.6991312Z Building dependency tree...
2026-12-23T05:56:59.6997145Z Reading state information...
2026-12-23T05:56:59.7735009Z Solving dependencies...
2026-12-23T05:56:59.8579757Z The following additional packages will be installed:
2026-12-23T05:56:59.8584967Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T05:56:59.8592503Z Suggested packages:
2026-12-23T05:56:59.8593209Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T05:56:59.8593813Z   fonts-arphic-uming fonts-nanum
2026-12-23T05:56:59.8720155Z The following NEW packages will be installed:
2026-12-23T05:56:59.8724745Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T05:56:59.8880646Z 0 upgraded, 4 newly installed, 0 to remove and 86 not upgraded.
2026-12-23T05:56:59.8881417Z Need to get 3607 kB of archives.
2026-12-23T05:56:59.8881846Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T05:56:59.8882292Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [152 B]
2026-12-23T05:56:59.9030904Z Get:2 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T05:56:59.9414294Z Get:3 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T05:56:59.9461025Z Get:4 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T05:56:59.9601269Z Get:5 http://us-west-2.ec2.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T05:57:00.1513705Z Fetched 3607 kB in 0s (43.5 MB/s)
2026-12-23T05:57:00.1648269Z Selecting previously unselected package poppler-data.
2026-12-23T05:57:00.1673036Z (Reading database ... 
2026-12-23T05:57:00.1673488Z (Reading database ... 5%
2026-12-23T05:57:00.1673764Z (Reading database ... 10%
2026-12-23T05:57:00.1674063Z (Reading database ... 15%
2026-12-23T05:57:00.1674308Z (Reading database ... 20%
2026-12-23T05:57:00.1674550Z (Reading database ... 25%
2026-12-23T05:57:00.1674840Z (Reading database ... 30%
2026-12-23T05:57:00.1675114Z (Reading database ... 35%
2026-12-23T05:57:00.1675391Z (Reading database ... 40%
2026-12-23T05:57:00.1675634Z (Reading database ... 45%
2026-12-23T05:57:00.1675877Z (Reading database ... 50%
2026-12-23T05:57:00.1692111Z (Reading database ... 55%
2026-12-23T05:57:00.1704825Z (Reading database ... 60%
2026-12-23T05:57:00.1718637Z (Reading database ... 65%
2026-12-23T05:57:00.1739546Z (Reading database ... 70%
2026-12-23T05:57:00.1757768Z (Reading database ... 75%
2026-12-23T05:57:00.1873049Z (Reading database ... 80%
2026-12-23T05:57:00.1997924Z (Reading database ... 85%
2026-12-23T05:57:00.2017956Z (Reading database ... 90%
2026-12-23T05:57:00.2220798Z (Reading database ... 95%
2026-12-23T05:57:00.2221212Z (Reading database ... 100%
2026-12-23T05:57:00.2221613Z (Reading database ... 214840 files and directories currently installed.)
2026-12-23T05:57:00.2252523Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T05:57:00.2258662Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T05:57:00.2917644Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T05:57:00.3012119Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T05:57:00.3019269Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:57:00.3181998Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T05:57:00.3273649Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:57:00.3277538Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:57:00.3534304Z Selecting previously unselected package poppler-utils.
2026-12-23T05:57:00.3626676Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:57:00.3631423Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:57:00.4634534Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:57:00.4646423Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T05:57:00.4687404Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:57:00.4697406Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:57:00.4710398Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:57:00.4786056Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:57:00.4796919Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:57:00.4804944Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:57:00.7938605Z 
2026-12-23T05:57:00.7939313Z Running kernel seems to be up-to-date.
2026-12-23T05:57:00.7939635Z 
2026-12-23T05:57:00.7939829Z Restarting services...
2026-12-23T05:57:00.7990224Z 
2026-12-23T05:57:00.7990722Z Service restarts being deferred:
2026-12-23T05:57:00.7991197Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:57:00.7991410Z 
2026-12-23T05:57:00.7991696Z No containers need to be restarted.
2026-12-23T05:57:00.7991912Z 
2026-12-23T05:57:00.7992204Z No user sessions are running outdated binaries.
2026-12-23T05:57:00.7992475Z 
2026-12-23T05:57:00.7992756Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:57:01.4920208Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T05:57:01.4920744Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T05:57:01.4948747Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:01.4949022Z env:
2026-12-23T05:57:01.4949372Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T05:57:01.4949719Z ##[endgroup]
2026-12-23T05:57:01.5285176Z TAP version 13
2026-12-23T05:57:02.2269775Z # Subtest: Chromium renders approved coverage
2026-12-23T05:57:02.2272359Z ok 1 - Chromium renders approved coverage
2026-12-23T05:57:02.2273033Z   ---
2026-12-23T05:57:02.2273378Z   duration_ms: 368.232123
2026-12-23T05:57:02.2273729Z   type: 'test'
2026-12-23T05:57:02.2274023Z   ...
2026-12-23T05:57:02.4471735Z # Subtest: Chromium renders unavailable coverage
2026-12-23T05:57:02.4472353Z ok 2 - Chromium renders unavailable coverage
2026-12-23T05:57:02.4472861Z   ---
2026-12-23T05:57:02.4473250Z   duration_ms: 167.520698
2026-12-23T05:57:02.4473656Z   type: 'test'
2026-12-23T05:57:02.4473933Z   ...
2026-12-23T05:57:02.4474328Z # Subtest: financial report rejects foreign site
2026-12-23T05:57:02.4475293Z ok 3 - financial report rejects foreign site
2026-12-23T05:57:02.4475650Z   ---
2026-12-23T05:57:02.4475908Z   duration_ms: 29.476996
2026-12-23T05:57:02.4476531Z   type: 'test'
2026-12-23T05:57:02.4476747Z   ...
2026-12-23T05:57:03.8124069Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T05:57:03.8124685Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T05:57:03.8125233Z   ---
2026-12-23T05:57:03.8125664Z   duration_ms: 645.520817
2026-12-23T05:57:03.8126373Z   type: 'test'
2026-12-23T05:57:03.8126779Z   ...
2026-12-23T05:57:03.8127344Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:57:03.8128801Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:57:03.8129296Z   ---
2026-12-23T05:57:03.8129568Z   duration_ms: 748.123528
2026-12-23T05:57:03.8129842Z   type: 'test'
2026-12-23T05:57:03.8130095Z   ...
2026-12-23T05:57:04.7099488Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:57:04.7100287Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:57:04.7100775Z   ---
2026-12-23T05:57:04.7101063Z   duration_ms: 867.786447
2026-12-23T05:57:04.7101372Z   type: 'test'
2026-12-23T05:57:04.7101593Z   ...
2026-12-23T05:57:04.7101883Z # Subtest: evidence report rejects foreign scope
2026-12-23T05:57:04.7102245Z ok 7 - evidence report rejects foreign scope
2026-12-23T05:57:04.7102546Z   ---
2026-12-23T05:57:04.7102780Z   duration_ms: 28.499252
2026-12-23T05:57:04.7103023Z   type: 'test'
2026-12-23T05:57:04.7103246Z   ...
2026-12-23T05:57:06.5377389Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T05:57:06.5378473Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T05:57:06.5379188Z   ---
2026-12-23T05:57:06.5379704Z   duration_ms: 600.751079
2026-12-23T05:57:06.5380113Z   type: 'test'
2026-12-23T05:57:06.5380483Z   ...
2026-12-23T05:57:06.5381103Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T05:57:06.5381921Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T05:57:06.5393677Z   ---
2026-12-23T05:57:06.5394155Z   duration_ms: 642.296468
2026-12-23T05:57:06.5394656Z   type: 'test'
2026-12-23T05:57:06.5395028Z   ...
2026-12-23T05:57:06.5395712Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T05:57:06.5396873Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T05:57:06.5397428Z   ---
2026-12-23T05:57:06.5397801Z   duration_ms: 580.110823
2026-12-23T05:57:06.5398244Z   type: 'test'
2026-12-23T05:57:06.5398632Z   ...
2026-12-23T05:57:08.5127127Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T05:57:08.5130529Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T05:57:08.5131259Z   ---
2026-12-23T05:57:08.5131900Z   duration_ms: 1976.939324
2026-12-23T05:57:08.5132440Z   type: 'test'
2026-12-23T05:57:08.5132757Z   ...
2026-12-23T05:57:10.3403518Z # Subtest: live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:57:10.3404208Z ok 12 - live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:57:10.3404702Z   ---
2026-12-23T05:57:10.3404915Z   duration_ms: 1828.622611
2026-12-23T05:57:10.3405158Z   type: 'test'
2026-12-23T05:57:10.3405431Z   ...
2026-12-23T05:57:15.9989099Z # Subtest: live guarded Chromium performance runner to client PDF
2026-12-23T05:57:15.9989828Z ok 13 - live guarded Chromium performance runner to client PDF
2026-12-23T05:57:15.9990143Z   ---
2026-12-23T05:57:15.9990454Z   duration_ms: 5689.589178
2026-12-23T05:57:15.9990711Z   type: 'test'
2026-12-23T05:57:15.9990925Z   ...
2026-12-23T05:57:16.0115043Z 1..13
2026-12-23T05:57:16.0115407Z # tests 13
2026-12-23T05:57:16.0115802Z # suites 0
2026-12-23T05:57:16.0116383Z # pass 13
2026-12-23T05:57:16.0116747Z # fail 0
2026-12-23T05:57:16.0117037Z # cancelled 0
2026-12-23T05:57:16.0117310Z # skipped 0
2026-12-23T05:57:16.0117620Z # todo 0
2026-12-23T05:57:16.0117950Z # duration_ms 14491.207446
2026-12-23T05:57:16.0209919Z ##[group]Run actions/upload-artifact@v4
2026-12-23T05:57:16.0210214Z with:
2026-12-23T05:57:16.0210476Z   name: synthetic-financial-visual-proof
2026-12-23T05:57:16.0210784Z   path: /tmp/competitive-financial*
2026-12-23T05:57:16.0211045Z   retention-days: 1
2026-12-23T05:57:16.0211311Z   if-no-files-found: error
2026-12-23T05:57:16.0211584Z   compression-level: 6
2026-12-23T05:57:16.0211855Z   overwrite: false
2026-12-23T05:57:16.0212181Z   include-hidden-files: false
2026-12-23T05:57:16.0212563Z ##[endgroup]
2026-12-23T05:57:16.1432270Z (node:4697) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:57:16.1435389Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:57:16.1490227Z With the provided path, there will be 5 files uploaded
2026-12-23T05:57:16.1494539Z Artifact name is valid!
2026-12-23T05:57:16.1495169Z Root directory input is valid!
2026-12-23T05:57:16.5611397Z Beginning upload of artifact content to blob storage
2026-12-23T05:57:16.5897977Z (node:4697) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T05:57:17.2620673Z Uploaded bytes 413108
2026-12-23T05:57:17.3498364Z Finished uploading artifact content to blob storage!
2026-12-23T05:57:17.3499206Z SHA256 digest of uploaded artifact zip is b997a4eb19744942c566778dbdda65b76f8d9152bfb7cfe99391c1b9f05fa5c8
2026-12-23T05:57:17.3499788Z Finalizing artifact upload
2026-12-23T05:57:17.7444377Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17631353421
2026-12-23T05:57:17.7445378Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 413108 bytes. Artifact ID is 17631353421
2026-12-23T05:57:17.7449723Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51260785847/artifacts/17631353421
2026-12-23T05:57:17.7558059Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T05:57:17.7558554Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T05:57:17.7585771Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:17.7586456Z ##[endgroup]
2026-12-23T05:57:17.7948325Z TAP version 13
2026-12-23T05:57:18.0990541Z # (node:4719) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:57:18.0991621Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:57:19.7541332Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:57:19.7548131Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:57:19.7549088Z   ---
2026-12-23T05:57:19.7549458Z   duration_ms: 1652.985504
2026-12-23T05:57:19.7549787Z   type: 'test'
2026-12-23T05:57:19.7550062Z   ...
2026-12-23T05:57:21.4511592Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T05:57:21.4512570Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T05:57:21.4512946Z   ---
2026-12-23T05:57:21.4513210Z   duration_ms: 1694.0386
2026-12-23T05:57:21.4513546Z   type: 'test'
2026-12-23T05:57:21.4513814Z   ...
2026-12-23T05:57:21.5598102Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T05:57:21.5607192Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T05:57:21.5607771Z   ---
2026-12-23T05:57:21.5608016Z   duration_ms: 115.062901
2026-12-23T05:57:21.5608261Z   type: 'test'
2026-12-23T05:57:21.5608548Z   ...
2026-12-23T05:57:21.6569638Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T05:57:21.6570282Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T05:57:21.6570674Z   ---
2026-12-23T05:57:21.6571027Z   duration_ms: 96.866045
2026-12-23T05:57:21.6571355Z   type: 'test'
2026-12-23T05:57:21.6571671Z   ...
2026-12-23T05:57:21.7459452Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T05:57:21.7459980Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T05:57:21.7460428Z   ---
2026-12-23T05:57:21.7460659Z   duration_ms: 89.319444
2026-12-23T05:57:21.7460911Z   type: 'test'
2026-12-23T05:57:21.7461180Z   ...
2026-12-23T05:57:21.8327240Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T05:57:21.8328003Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T05:57:21.8328420Z   ---
2026-12-23T05:57:21.8328773Z   duration_ms: 86.747432
2026-12-23T05:57:21.8329358Z   type: 'test'
2026-12-23T05:57:21.8329657Z   ...
2026-12-23T05:57:21.9267545Z # Subtest: Chromium adapter generic unknown
2026-12-23T05:57:21.9268203Z ok 7 - Chromium adapter generic unknown
2026-12-23T05:57:21.9268738Z   ---
2026-12-23T05:57:21.9269128Z   duration_ms: 93.700868
2026-12-23T05:57:21.9269468Z   type: 'test'
2026-12-23T05:57:21.9269692Z   ...
2026-12-23T05:57:22.0068245Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T05:57:22.0069042Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T05:57:22.0069398Z   ---
2026-12-23T05:57:22.0069675Z   duration_ms: 79.892631
2026-12-23T05:57:22.0069921Z   type: 'test'
2026-12-23T05:57:22.0070128Z   ...
2026-12-23T05:57:22.1359339Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T05:57:22.1360505Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T05:57:22.1360850Z   ---
2026-12-23T05:57:22.1361135Z   duration_ms: 129.132885
2026-12-23T05:57:22.1361454Z   type: 'test'
2026-12-23T05:57:22.1361687Z   ...
2026-12-23T05:57:22.2534183Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T05:57:22.2534913Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T05:57:22.2542229Z   ---
2026-12-23T05:57:22.2542586Z   duration_ms: 116.787713
2026-12-23T05:57:22.2542962Z   type: 'test'
2026-12-23T05:57:22.2543231Z   ...
2026-12-23T05:57:22.3698322Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T05:57:22.3699568Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T05:57:22.3700351Z   ---
2026-12-23T05:57:22.3701078Z   duration_ms: 116.838932
2026-12-23T05:57:22.3702344Z   type: 'test'
2026-12-23T05:57:22.3702689Z   ...
2026-12-23T05:57:22.4894485Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T05:57:22.4895196Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T05:57:22.4895642Z   ---
2026-12-23T05:57:22.4895933Z   duration_ms: 119.854682
2026-12-23T05:57:22.4896502Z   type: 'test'
2026-12-23T05:57:22.4896751Z   ...
2026-12-23T05:57:22.6129534Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T05:57:22.6130475Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T05:57:22.6131223Z   ---
2026-12-23T05:57:22.6131663Z   duration_ms: 119.409552
2026-12-23T05:57:22.6132301Z   type: 'test'
2026-12-23T05:57:22.6132690Z   ...
2026-12-23T05:57:22.6133350Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T05:57:22.6134258Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T05:57:22.6134834Z   ---
2026-12-23T05:57:22.6135224Z   duration_ms: 0.594321
2026-12-23T05:57:22.6135635Z   type: 'test'
2026-12-23T05:57:22.6136186Z   ...
2026-12-23T05:57:22.6136757Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T05:57:22.6137411Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T05:57:22.6137936Z   ---
2026-12-23T05:57:22.6138276Z   duration_ms: 0.133594
2026-12-23T05:57:22.6138693Z   type: 'test'
2026-12-23T05:57:22.6139040Z   ...
2026-12-23T05:57:22.6139575Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T05:57:22.6140210Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T05:57:22.6140704Z   ---
2026-12-23T05:57:22.6141132Z   duration_ms: 0.111946
2026-12-23T05:57:22.6141524Z   type: 'test'
2026-12-23T05:57:22.6141939Z   ...
2026-12-23T05:57:22.6142573Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T05:57:22.6143323Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T05:57:22.6143905Z   ---
2026-12-23T05:57:22.6144336Z   duration_ms: 0.376946
2026-12-23T05:57:22.6144753Z   type: 'test'
2026-12-23T05:57:22.6145110Z   ...
2026-12-23T05:57:22.6145663Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T05:57:22.6146912Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T05:57:22.6148059Z   ---
2026-12-23T05:57:22.6148470Z   duration_ms: 0.072098
2026-12-23T05:57:22.6148774Z   type: 'test'
2026-12-23T05:57:22.6149011Z   ...
2026-12-23T05:57:22.6149396Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T05:57:22.6149830Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T05:57:22.6150158Z   ---
2026-12-23T05:57:22.6150469Z   duration_ms: 0.085853
2026-12-23T05:57:22.6150718Z   type: 'test'
2026-12-23T05:57:22.6150933Z   ...
2026-12-23T05:57:24.8393824Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:57:24.8394841Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:57:24.8395579Z   ---
2026-12-23T05:57:24.8396291Z   duration_ms: 2225.927938
2026-12-23T05:57:24.8396658Z   type: 'test'
2026-12-23T05:57:24.8396915Z   ...
2026-12-23T05:57:26.9978873Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:57:26.9979587Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:57:26.9980242Z   ---
2026-12-23T05:57:26.9982219Z   duration_ms: 2158.382015
2026-12-23T05:57:26.9982571Z   type: 'test'
2026-12-23T05:57:26.9982871Z   ...
2026-12-23T05:57:26.9983307Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T05:57:26.9984037Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T05:57:26.9984357Z   ---
2026-12-23T05:57:26.9984594Z   duration_ms: 0.425777
2026-12-23T05:57:26.9984851Z   type: 'test'
2026-12-23T05:57:26.9985095Z   ...
2026-12-23T05:57:29.1343635Z # Subtest: functional guarded platform fixture generic
2026-12-23T05:57:29.1344385Z ok 23 - functional guarded platform fixture generic
2026-12-23T05:57:29.1345531Z   ---
2026-12-23T05:57:29.1346366Z   duration_ms: 2136.538682
2026-12-23T05:57:29.1346829Z   type: 'test'
2026-12-23T05:57:29.1347169Z   ...
2026-12-23T05:57:31.2765668Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T05:57:31.2766722Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T05:57:31.2767204Z   ---
2026-12-23T05:57:31.2767591Z   duration_ms: 2141.930988
2026-12-23T05:57:31.2767993Z   type: 'test'
2026-12-23T05:57:31.2768373Z   ...
2026-12-23T05:57:33.4231390Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T05:57:33.4236473Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T05:57:33.4237044Z   ---
2026-12-23T05:57:33.4237319Z   duration_ms: 2146.260374
2026-12-23T05:57:33.4237688Z   type: 'test'
2026-12-23T05:57:33.4237937Z   ...
2026-12-23T05:57:35.5620657Z # Subtest: functional guarded platform fixture Magento
2026-12-23T05:57:35.5621255Z ok 26 - functional guarded platform fixture Magento
2026-12-23T05:57:35.5621832Z   ---
2026-12-23T05:57:35.5622176Z   duration_ms: 2139.098444
2026-12-23T05:57:35.5622586Z   type: 'test'
2026-12-23T05:57:35.5623046Z   ...
2026-12-23T05:57:37.7059194Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T05:57:37.7059892Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T05:57:37.7060422Z   ---
2026-12-23T05:57:37.7060784Z   duration_ms: 2140.536232
2026-12-23T05:57:37.7061136Z   type: 'test'
2026-12-23T05:57:37.7061498Z   ...
2026-12-23T05:57:37.7061968Z # Subtest: financial threshold boundaries after discount
2026-12-23T05:57:37.7067236Z ok 28 - financial threshold boundaries after discount
2026-12-23T05:57:37.7067561Z   ---
2026-12-23T05:57:37.7067880Z   duration_ms: 0.444679
2026-12-23T05:57:37.7068123Z   type: 'test'
2026-12-23T05:57:37.7068327Z   ...
2026-12-23T05:57:37.7068729Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:57:37.7069190Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:57:37.7069528Z   ---
2026-12-23T05:57:37.7069957Z   duration_ms: 0.245169
2026-12-23T05:57:37.7070202Z   type: 'test'
2026-12-23T05:57:37.7070422Z   ...
2026-12-23T05:57:37.7070784Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T05:57:37.7071232Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T05:57:37.7071541Z   ---
2026-12-23T05:57:37.7071820Z   duration_ms: 0.170681
2026-12-23T05:57:37.7072037Z   type: 'test'
2026-12-23T05:57:37.7072248Z   ...
2026-12-23T05:57:37.7072598Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T05:57:37.7073006Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T05:57:37.7073295Z   ---
2026-12-23T05:57:37.7073492Z   duration_ms: 0.094584
2026-12-23T05:57:37.7073755Z   type: 'test'
2026-12-23T05:57:37.7073960Z   ...
2026-12-23T05:57:37.8550424Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:57:37.8551311Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:57:37.8551739Z   ---
2026-12-23T05:57:37.8551977Z   duration_ms: 151.403117
2026-12-23T05:57:37.8552263Z   type: 'test'
2026-12-23T05:57:37.8552467Z   ...
2026-12-23T05:57:38.9268248Z # Subtest: guarded selector recovery approved
2026-12-23T05:57:38.9269639Z ok 33 - guarded selector recovery approved
2026-12-23T05:57:38.9269989Z   ---
2026-12-23T05:57:38.9270357Z   duration_ms: 1071.770059
2026-12-23T05:57:38.9270640Z   type: 'test'
2026-12-23T05:57:38.9270877Z   ...
2026-12-23T05:57:39.9789675Z # Subtest: guarded selector recovery missing
2026-12-23T05:57:39.9790339Z ok 34 - guarded selector recovery missing
2026-12-23T05:57:39.9790658Z   ---
2026-12-23T05:57:39.9790962Z   duration_ms: 1052.028366
2026-12-23T05:57:39.9791238Z   type: 'test'
2026-12-23T05:57:39.9791455Z   ...
2026-12-23T05:57:41.0271298Z # Subtest: guarded selector recovery wrong-path
2026-12-23T05:57:41.0272120Z ok 35 - guarded selector recovery wrong-path
2026-12-23T05:57:41.0272631Z   ---
2026-12-23T05:57:41.0272936Z   duration_ms: 1048.283962
2026-12-23T05:57:41.0273205Z   type: 'test'
2026-12-23T05:57:41.0273442Z   ...
2026-12-23T05:57:42.0757320Z # Subtest: guarded selector recovery ambiguous
2026-12-23T05:57:42.0757882Z ok 36 - guarded selector recovery ambiguous
2026-12-23T05:57:42.0758231Z   ---
2026-12-23T05:57:42.0758598Z   duration_ms: 1048.422115
2026-12-23T05:57:42.0758924Z   type: 'test'
2026-12-23T05:57:42.0759217Z   ...
2026-12-23T05:57:43.1279416Z # Subtest: guarded selector recovery wrong-target
2026-12-23T05:57:43.1280157Z ok 37 - guarded selector recovery wrong-target
2026-12-23T05:57:43.1280691Z   ---
2026-12-23T05:57:43.1281093Z   duration_ms: 1051.90154
2026-12-23T05:57:43.1281496Z   type: 'test'
2026-12-23T05:57:43.1281875Z   ...
2026-12-23T05:57:44.4870648Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T05:57:44.4871507Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T05:57:44.4871868Z   ---
2026-12-23T05:57:44.4872121Z   duration_ms: 1283.505203
2026-12-23T05:57:44.4872455Z   type: 'test'
2026-12-23T05:57:44.4872679Z   ...
2026-12-23T05:57:44.8227072Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:57:44.8228133Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:57:44.8228630Z   ---
2026-12-23T05:57:44.8228989Z   duration_ms: 414.166148
2026-12-23T05:57:44.8229327Z   type: 'test'
2026-12-23T05:57:44.8229644Z   ...
2026-12-23T05:57:44.8352682Z 1..39
2026-12-23T05:57:44.8353095Z # tests 39
2026-12-23T05:57:44.8353503Z # suites 0
2026-12-23T05:57:44.8353857Z # pass 39
2026-12-23T05:57:44.8354111Z # fail 0
2026-12-23T05:57:44.8354436Z # cancelled 0
2026-12-23T05:57:44.8354754Z # skipped 0
2026-12-23T05:57:44.8355091Z # todo 0
2026-12-23T05:57:44.8355461Z # duration_ms 27048.493885
2026-12-23T05:57:44.8413657Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T05:57:44.8414122Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T05:57:44.8442641Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:44.8442945Z ##[endgroup]
2026-12-23T05:57:44.8792590Z TAP version 13
2026-12-23T05:57:45.2001685Z # (node:7403) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:57:45.2003025Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:57:45.2104303Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T05:57:45.2108458Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T05:57:45.2116700Z   ---
2026-12-23T05:57:45.2126834Z   duration_ms: 6.873657
2026-12-23T05:57:45.2127243Z   type: 'test'
2026-12-23T05:57:45.2127529Z   ...
2026-12-23T05:57:45.2128058Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:57:45.2128643Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:57:45.2128967Z   ---
2026-12-23T05:57:45.2129189Z   duration_ms: 0.828774
2026-12-23T05:57:45.2129711Z   type: 'test'
2026-12-23T05:57:45.2129950Z   ...
2026-12-23T05:57:45.2130287Z # Subtest: timeout before commit permits safe retry
2026-12-23T05:57:45.2130763Z ok 3 - timeout before commit permits safe retry
2026-12-23T05:57:45.2131090Z   ---
2026-12-23T05:57:45.2131327Z   duration_ms: 0.163261
2026-12-23T05:57:45.2131581Z   type: 'test'
2026-12-23T05:57:45.2131811Z   ...
2026-12-23T05:57:45.2132260Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T05:57:45.2132735Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T05:57:45.2133079Z   ---
2026-12-23T05:57:45.2133293Z   duration_ms: 0.834905
2026-12-23T05:57:45.2133617Z   type: 'test'
2026-12-23T05:57:45.2133875Z   ...
2026-12-23T05:57:45.2134336Z # Subtest: decline and cancellation never create orders
2026-12-23T05:57:45.2134927Z ok 5 - decline and cancellation never create orders
2026-12-23T05:57:45.2135361Z   ---
2026-12-23T05:57:45.2135644Z   duration_ms: 0.19419
2026-12-23T05:57:45.2136102Z   type: 'test'
2026-12-23T05:57:45.2136463Z   ...
2026-12-23T05:57:45.2136952Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:57:45.2137669Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:57:45.2138152Z   ---
2026-12-23T05:57:45.2138424Z   duration_ms: 4.69538
2026-12-23T05:57:45.2138732Z   type: 'test'
2026-12-23T05:57:45.2139026Z   ...
2026-12-23T05:57:45.6843873Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:57:45.6844834Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:57:45.6845366Z   ---
2026-12-23T05:57:45.6845702Z   duration_ms: 761.867335
2026-12-23T05:57:45.6846703Z   type: 'test'
2026-12-23T05:57:45.6847723Z   ...
2026-12-23T05:57:45.6963812Z 1..7
2026-12-23T05:57:45.6964051Z # tests 7
2026-12-23T05:57:45.6964320Z # suites 0
2026-12-23T05:57:45.6964569Z # pass 7
2026-12-23T05:57:45.6964817Z # fail 0
2026-12-23T05:57:45.6965088Z # cancelled 0
2026-12-23T05:57:45.6965313Z # skipped 0
2026-12-23T05:57:45.6965522Z # todo 0
2026-12-23T05:57:45.6965805Z # duration_ms 825.082963
2026-12-23T05:57:45.7030970Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T05:57:45.7031431Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T05:57:45.7073289Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:45.7073670Z ##[endgroup]
2026-12-23T05:57:45.7538182Z (node:7486) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:57:45.7539034Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:57:46.2923067Z 
2026-12-23T05:57:46.2923867Z Running 16 tests using 2 workers
2026-12-23T05:57:46.2924212Z 
2026-12-23T05:57:46.6464980Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (42ms)
2026-12-23T05:57:46.6706936Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (18ms)
2026-12-23T05:57:46.6732311Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (41ms)
2026-12-23T05:57:46.6887687Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (13ms)
2026-12-23T05:57:46.6982409Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (21ms)
2026-12-23T05:57:46.7114610Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (17ms)
2026-12-23T05:57:46.7132928Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (12ms)
2026-12-23T05:57:46.7319770Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (18ms)
2026-12-23T05:57:46.7367676Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (18ms)
2026-12-23T05:57:47.1036129Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (316ms)
2026-12-23T05:57:47.1236547Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (310ms)
2026-12-23T05:57:47.3808400Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (273ms)
2026-12-23T05:57:47.4934678Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (364ms)
2026-12-23T05:57:47.6957945Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (310ms)
2026-12-23T05:57:47.8208781Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (319ms)
2026-12-23T05:57:47.9174372Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (219ms)
2026-12-23T05:57:47.9550008Z 
2026-12-23T05:57:47.9553224Z   16 passed (1.8s)
2026-12-23T05:57:48.3475329Z 
2026-12-23T05:57:48.3476286Z Running 16 tests using 2 workers
2026-12-23T05:57:48.3476830Z 
2026-12-23T05:57:48.7219705Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (45ms)
2026-12-23T05:57:48.7456562Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (17ms)
2026-12-23T05:57:48.7457683Z   ✘   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (50ms)
2026-12-23T05:57:48.7860294Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (28ms)
2026-12-23T05:57:49.1672823Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (52ms)
2026-12-23T05:57:49.1712129Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (41ms)
2026-12-23T05:57:49.5487769Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (31ms)
2026-12-23T05:57:49.5662061Z   ✘   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (54ms)
2026-12-23T05:57:49.5956195Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (26ms)
2026-12-23T05:57:50.3141536Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (344ms)
2026-12-23T05:57:50.3649055Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (347ms)
2026-12-23T05:57:50.5823244Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (263ms)
2026-12-23T05:57:50.8143355Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (413ms)
2026-12-23T05:57:50.8885473Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (302ms)
2026-12-23T05:57:51.2308068Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (267ms)
2026-12-23T05:57:51.5686681Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (336ms)
2026-12-23T05:57:51.6108414Z 
2026-12-23T05:57:51.6112111Z 
2026-12-23T05:57:51.6118542Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T05:57:51.6119423Z 
2026-12-23T05:57:51.6119635Z     Error: API-TYPE price
2026-12-23T05:57:51.6119851Z 
2026-12-23T05:57:51.6120114Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:57:51.6120411Z 
2026-12-23T05:57:51.6120549Z     Expected: "number"
2026-12-23T05:57:51.6120802Z     Received: "string"
2026-12-23T05:57:51.6120945Z 
2026-12-23T05:57:51.6121146Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:57:51.6121592Z       38 |             const value=field(body,check.path);
2026-12-23T05:57:51.6122411Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:57:51.6123220Z          |                                                                                                                                            ^
2026-12-23T05:57:51.6123874Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:57:51.6124315Z       41 |           }
2026-12-23T05:57:51.6124661Z       42 |         }
2026-12-23T05:57:51.6125156Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-bmbn2K/tests/api.spec.ts:39:140
2026-12-23T05:57:51.6125500Z 
2026-12-23T05:57:51.6125673Z     Error: API-VALUE price
2026-12-23T05:57:51.6125813Z 
2026-12-23T05:57:51.6126160Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:57:51.6126387Z 
2026-12-23T05:57:51.6126470Z     Expected: 1200
2026-12-23T05:57:51.6126776Z     Received: "1200"
2026-12-23T05:57:51.6126897Z 
2026-12-23T05:57:51.6127070Z       38 |             const value=field(body,check.path);
2026-12-23T05:57:51.6127689Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:57:51.6128421Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:57:51.6128937Z          |                                                                                             ^
2026-12-23T05:57:51.6129302Z       41 |           }
2026-12-23T05:57:51.6129521Z       42 |         }
2026-12-23T05:57:51.6130180Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:57:51.6131064Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-bmbn2K/tests/api.spec.ts:40:93
2026-12-23T05:57:51.6132598Z 
2026-12-23T05:57:51.6133613Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T05:57:51.6133989Z 
2026-12-23T05:57:51.6134339Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:57:51.6134913Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:57:51.6135449Z     Usage:
2026-12-23T05:57:51.6135605Z 
2026-12-23T05:57:51.6136250Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:57:51.6136619Z 
2026-12-23T05:57:51.6136892Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:51.6137132Z 
2026-12-23T05:57:51.6137453Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:57:51.6137700Z 
2026-12-23T05:57:51.6137849Z     Error: API-CONTENT-TYPE
2026-12-23T05:57:51.6138029Z 
2026-12-23T05:57:51.6138152Z     expect(received).toMatch(expected)
2026-12-23T05:57:51.6138339Z 
2026-12-23T05:57:51.6138525Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T05:57:51.6138877Z     Received string:  "application/json-seq"
2026-12-23T05:57:51.6139071Z 
2026-12-23T05:57:51.6139233Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:57:51.6139696Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:57:51.6140218Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:57:51.6140682Z          |                                                 ^
2026-12-23T05:57:51.6141136Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:57:51.6141641Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:57:51.6142137Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:57:51.6142603Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-bmbn2K/tests/api.spec.ts:34:49
2026-12-23T05:57:51.6142923Z 
2026-12-23T05:57:51.6143283Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:57:51.6143588Z 
2026-12-23T05:57:51.6143912Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:57:51.6144498Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:57:51.6144916Z     Usage:
2026-12-23T05:57:51.6145023Z 
2026-12-23T05:57:51.6145385Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:57:51.6145746Z 
2026-12-23T05:57:51.6146189Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:51.6146415Z 
2026-12-23T05:57:51.6146824Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T05:57:51.6147106Z 
2026-12-23T05:57:51.6147284Z     Error: API-HEADER X-Stock-Version
2026-12-23T05:57:51.6147467Z 
2026-12-23T05:57:51.6147610Z     expect(received).toContain(expected) // indexOf
2026-12-23T05:57:51.6147815Z 
2026-12-23T05:57:51.6147968Z     Expected substring: "v2"
2026-12-23T05:57:51.6148232Z     Received string:    "v1"
2026-12-23T05:57:51.6148395Z 
2026-12-23T05:57:51.6148652Z       27 |         const headers = r.headers();
2026-12-23T05:57:51.6149028Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:57:51.6149470Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T05:57:51.6149920Z          |                                                                    ^
2026-12-23T05:57:51.6150210Z       30 |         }
2026-12-23T05:57:51.6150603Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T05:57:51.6151064Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:57:51.6151559Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-bmbn2K/tests/api.spec.ts:29:68
2026-12-23T05:57:51.6151979Z 
2026-12-23T05:57:51.6152369Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T05:57:51.6152724Z 
2026-12-23T05:57:51.6153025Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:57:51.6153575Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:57:51.6153913Z     Usage:
2026-12-23T05:57:51.6154033Z 
2026-12-23T05:57:51.6154358Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:57:51.6154689Z 
2026-12-23T05:57:51.6154972Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:51.6155205Z 
2026-12-23T05:57:51.6155509Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T05:57:51.6155812Z 
2026-12-23T05:57:51.6156073Z     Error: API-STATUS
2026-12-23T05:57:51.6156227Z 
2026-12-23T05:57:51.6156426Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:57:51.6156647Z 
2026-12-23T05:57:51.6156747Z     Expected: 204
2026-12-23T05:57:51.6157022Z     Received: 200
2026-12-23T05:57:51.6157136Z 
2026-12-23T05:57:51.6157345Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:57:51.6157633Z       24 |         }
2026-12-23T05:57:51.6157957Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:57:51.6158330Z          |                                          ^
2026-12-23T05:57:51.6158831Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:57:51.6159290Z       27 |         const headers = r.headers();
2026-12-23T05:57:51.6159647Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:57:51.6160167Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-bmbn2K/tests/api.spec.ts:25:42
2026-12-23T05:57:51.6160474Z 
2026-12-23T05:57:51.6160846Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T05:57:51.6161160Z 
2026-12-23T05:57:51.6161454Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:57:51.6162009Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:57:51.6162346Z     Usage:
2026-12-23T05:57:51.6162454Z 
2026-12-23T05:57:51.6268248Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:57:51.6268983Z 
2026-12-23T05:57:51.6269435Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:51.6269703Z 
2026-12-23T05:57:51.6270121Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T05:57:51.6270429Z 
2026-12-23T05:57:51.6270537Z     Error: API-JSON-PARSE
2026-12-23T05:57:51.6270690Z 
2026-12-23T05:57:51.6271242Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:57:51.6271949Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:57:51.6272537Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:57:51.6273014Z          |                                                           ^
2026-12-23T05:57:51.6273671Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:57:51.6274250Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:57:51.6274686Z       38 |             const value=field(body,check.path);
2026-12-23T05:57:51.6275710Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-bmbn2K/tests/api.spec.ts:35:59
2026-12-23T05:57:51.6276611Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-bmbn2K/tests/api.spec.ts:35:24
2026-12-23T05:57:51.6277025Z 
2026-12-23T05:57:51.6277493Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T05:57:51.6277814Z 
2026-12-23T05:57:51.6278225Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:57:51.6278776Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:57:51.6279113Z     Usage:
2026-12-23T05:57:51.6279214Z 
2026-12-23T05:57:51.6279575Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:57:51.6279934Z 
2026-12-23T05:57:51.6280261Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:51.6280526Z 
2026-12-23T05:57:51.6280872Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T05:57:51.6281204Z 
2026-12-23T05:57:51.6281320Z     Error: API-STATUS
2026-12-23T05:57:51.6281465Z 
2026-12-23T05:57:51.6281652Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:57:51.6281902Z 
2026-12-23T05:57:51.6282010Z     Expected: 404
2026-12-23T05:57:51.6282238Z     Received: 403
2026-12-23T05:57:51.6282365Z 
2026-12-23T05:57:51.6282578Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:57:51.6282888Z       24 |         }
2026-12-23T05:57:51.6283234Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:57:51.6283656Z          |                                          ^
2026-12-23T05:57:51.6284270Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:57:51.6284772Z       27 |         const headers = r.headers();
2026-12-23T05:57:51.6285193Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:57:51.6285838Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-bmbn2K/tests/api.spec.ts:25:42
2026-12-23T05:57:51.6286526Z 
2026-12-23T05:57:51.6287254Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T05:57:51.6287692Z 
2026-12-23T05:57:51.6288115Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:57:51.6288810Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:57:51.6289250Z     Usage:
2026-12-23T05:57:51.6289368Z 
2026-12-23T05:57:51.6289818Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:57:51.6290224Z 
2026-12-23T05:57:51.6290560Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:51.6290856Z 
2026-12-23T05:57:51.6291293Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T05:57:51.6291787Z 
2026-12-23T05:57:51.6292063Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T05:57:51.6292277Z 
2026-12-23T05:57:51.6292460Z     expect(received).toHaveLength(expected)
2026-12-23T05:57:51.6292690Z 
2026-12-23T05:57:51.6292801Z     Expected length: 1
2026-12-23T05:57:51.6293062Z     Received length: 2
2026-12-23T05:57:51.6293542Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T05:57:51.6293908Z 
2026-12-23T05:57:51.6294062Z       40 |         const body=await r.json();
2026-12-23T05:57:51.6294455Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T05:57:51.6294995Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T05:57:51.6295430Z          |                                                   ^
2026-12-23T05:57:51.6296409Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T05:57:51.6296937Z       44 |       });
2026-12-23T05:57:51.6297146Z       45 |     }
2026-12-23T05:57:51.6297630Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-bmbn2K/tests/sandbox.spec.ts:42:51
2026-12-23T05:57:51.6298061Z 
2026-12-23T05:57:51.6298449Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:57:51.6299002Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T05:57:51.6299522Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:51.6299718Z 
2026-12-23T05:57:51.6299980Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:57:51.6300458Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T05:57:51.6300934Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:51.6301139Z 
2026-12-23T05:57:51.6301615Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T05:57:51.6301909Z 
2026-12-23T05:57:51.6302176Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:57:51.6302674Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:57:51.6302976Z     Usage:
2026-12-23T05:57:51.6303068Z 
2026-12-23T05:57:51.6303409Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:57:51.6303723Z 
2026-12-23T05:57:51.6303952Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:51.6304141Z 
2026-12-23T05:57:51.6304404Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T05:57:51.6304703Z 
2026-12-23T05:57:51.6304803Z     Error: CRM-RECEIPT-MISSING
2026-12-23T05:57:51.6304925Z 
2026-12-23T05:57:51.6305070Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:57:51.6305238Z 
2026-12-23T05:57:51.6305309Z     - Expected  - 6
2026-12-23T05:57:51.6305483Z     + Received  + 1
2026-12-23T05:57:51.6305572Z 
2026-12-23T05:57:51.6305638Z     - Array [
2026-12-23T05:57:51.6305791Z     -   Object {
2026-12-23T05:57:51.6306195Z     -     "email": "qa@example.invalid",
2026-12-23T05:57:51.6306466Z     -     "message": "Synthetic QA fixture message",
2026-12-23T05:57:51.6306677Z     -   },
2026-12-23T05:57:51.6306832Z     - ]
2026-12-23T05:57:51.6306975Z     + Array []
2026-12-23T05:57:51.6307066Z 
2026-12-23T05:57:51.6307205Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T05:57:51.6307478Z       72 |       const body=await r.json();
2026-12-23T05:57:51.6307939Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T05:57:51.6308392Z          |                                                   ^
2026-12-23T05:57:51.6308611Z       74 |     });
2026-12-23T05:57:51.6308763Z       75 |   });
2026-12-23T05:57:51.6308910Z       76 | }
2026-12-23T05:57:51.6309252Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-bmbn2K/tests/sandbox.spec.ts:73:51
2026-12-23T05:57:51.6309525Z 
2026-12-23T05:57:51.6309809Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:57:51.6310302Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T05:57:51.6310791Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:51.6310978Z 
2026-12-23T05:57:51.6311237Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:57:51.6311693Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T05:57:51.6312180Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:51.6312371Z 
2026-12-23T05:57:51.6312664Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T05:57:51.6312949Z 
2026-12-23T05:57:51.6313214Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:57:51.6313681Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:57:51.6313973Z     Usage:
2026-12-23T05:57:51.6314063Z 
2026-12-23T05:57:51.6314379Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:57:51.6314672Z 
2026-12-23T05:57:51.6314900Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:51.6315095Z 
2026-12-23T05:57:51.6315228Z   8 failed
2026-12-23T05:57:51.6315581Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T05:57:51.6316329Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:57:51.6316853Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T05:57:51.6317341Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T05:57:51.6317825Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T05:57:51.6318316Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T05:57:51.6318866Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T05:57:51.6319377Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T05:57:51.6319705Z   8 passed (3.3s)
2026-12-23T05:57:52.0057822Z 
2026-12-23T05:57:52.0058504Z Running 16 tests using 2 workers
2026-12-23T05:57:52.0059306Z 
2026-12-23T05:57:52.3718144Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (34ms)
2026-12-23T05:57:52.3947879Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (36ms)
2026-12-23T05:57:52.3960095Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (19ms)
2026-12-23T05:57:52.4151672Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (14ms)
2026-12-23T05:57:52.4338878Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (9ms)
2026-12-23T05:57:52.4503881Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (13ms)
2026-12-23T05:57:52.4551773Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (35ms)
2026-12-23T05:57:52.4705156Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (15ms)
2026-12-23T05:57:52.8288313Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (295ms)
2026-12-23T05:57:52.9137981Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (35ms)
2026-12-23T05:57:53.1166597Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (279ms)
2026-12-23T05:57:53.2880734Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (300ms)
2026-12-23T05:57:53.4794907Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (355ms)
2026-12-23T05:57:53.6088028Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (317ms)
2026-12-23T05:57:53.7952855Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (311ms)
2026-12-23T05:57:53.8434963Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (232ms)
2026-12-23T05:57:53.8872794Z 
2026-12-23T05:57:53.8876226Z 
2026-12-23T05:57:53.8881453Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:57:53.8881823Z 
2026-12-23T05:57:53.8881929Z     Error: API-VALUE items
2026-12-23T05:57:53.8882110Z 
2026-12-23T05:57:53.8882292Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:57:53.8882511Z 
2026-12-23T05:57:53.8882608Z     - Expected  - 1
2026-12-23T05:57:53.8882813Z     + Received  + 1
2026-12-23T05:57:53.8882906Z 
2026-12-23T05:57:53.8882979Z       Array [
2026-12-23T05:57:53.8883143Z         Object {
2026-12-23T05:57:53.8883307Z           "page": 2,
2026-12-23T05:57:53.8883486Z     -     "sku": "T44",
2026-12-23T05:57:53.8883658Z     +     "sku": "T43",
2026-12-23T05:57:53.8883819Z         },
2026-12-23T05:57:53.8883976Z       ]
2026-12-23T05:57:53.8884072Z 
2026-12-23T05:57:53.8884211Z       38 |             const value=field(body,check.path);
2026-12-23T05:57:53.8884751Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:57:53.8885390Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:57:53.8885829Z          |                                                                                             ^
2026-12-23T05:57:53.8886286Z       41 |           }
2026-12-23T05:57:53.8886460Z       42 |         }
2026-12-23T05:57:53.8887044Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:57:53.8887757Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-bmbn2K/tests/api.spec.ts:40:93
2026-12-23T05:57:53.8888042Z 
2026-12-23T05:57:53.8888419Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:57:53.8888776Z 
2026-12-23T05:57:53.8889061Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:57:53.8889551Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:57:53.8889864Z     Usage:
2026-12-23T05:57:53.8889948Z 
2026-12-23T05:57:53.8890275Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:57:53.8890579Z 
2026-12-23T05:57:53.8890829Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:57:53.8891023Z 
2026-12-23T05:57:53.8891095Z   1 failed
2026-12-23T05:57:53.8891457Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:57:53.8891796Z   15 passed (1.9s)
2026-12-23T05:57:53.8970055Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T05:57:53.9049461Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T05:57:53.9050004Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T05:57:53.9081991Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:53.9082221Z ##[endgroup]
2026-12-23T05:57:53.9444485Z TAP version 13
2026-12-23T05:57:53.9743223Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T05:57:53.9746911Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T05:57:53.9747354Z   ---
2026-12-23T05:57:53.9747728Z   duration_ms: 0.739521
2026-12-23T05:57:53.9748076Z   type: 'test'
2026-12-23T05:57:53.9748401Z   ...
2026-12-23T05:57:53.9748742Z # Subtest: API-VALUE price
2026-12-23T05:57:53.9753125Z ok 2 - API-VALUE price
2026-12-23T05:57:53.9753786Z   ---
2026-12-23T05:57:53.9754286Z   duration_ms: 0.302821
2026-12-23T05:57:53.9754710Z   type: 'test'
2026-12-23T05:57:53.9754911Z   ...
2026-12-23T05:57:53.9755134Z # Subtest: ECONNREFUSED
2026-12-23T05:57:53.9755427Z ok 3 - ECONNREFUSED
2026-12-23T05:57:53.9756225Z   ---
2026-12-23T05:57:53.9756535Z   duration_ms: 0.068532
2026-12-23T05:57:53.9757029Z   type: 'test'
2026-12-23T05:57:53.9757474Z   ...
2026-12-23T05:57:53.9757969Z # Subtest: strict mode violation
2026-12-23T05:57:53.9758278Z ok 4 - strict mode violation
2026-12-23T05:57:53.9758519Z   ---
2026-12-23T05:57:53.9758734Z   duration_ms: 0.6326
2026-12-23T05:57:53.9758974Z   type: 'test'
2026-12-23T05:57:53.9759179Z   ...
2026-12-23T05:57:53.9759425Z # Subtest: arbitrary failure
2026-12-23T05:57:53.9759946Z ok 5 - arbitrary failure
2026-12-23T05:57:53.9760239Z   ---
2026-12-23T05:57:53.9760485Z   duration_ms: 0.222104
2026-12-23T05:57:53.9760749Z   type: 'test'
2026-12-23T05:57:53.9760978Z   ...
2026-12-23T05:57:53.9761337Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T05:57:53.9767000Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T05:57:53.9767485Z   ---
2026-12-23T05:57:53.9767846Z   duration_ms: 0.106818
2026-12-23T05:57:53.9768199Z   type: 'test'
2026-12-23T05:57:53.9768467Z   ...
2026-12-23T05:57:53.9769050Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:57:53.9769834Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:57:53.9770591Z   ---
2026-12-23T05:57:53.9770854Z   duration_ms: 0.71919
2026-12-23T05:57:53.9771128Z   type: 'test'
2026-12-23T05:57:53.9771342Z   ...
2026-12-23T05:57:53.9809625Z 1..7
2026-12-23T05:57:53.9809857Z # tests 7
2026-12-23T05:57:53.9810043Z # suites 0
2026-12-23T05:57:53.9810225Z # pass 7
2026-12-23T05:57:53.9810406Z # fail 0
2026-12-23T05:57:53.9810589Z # cancelled 0
2026-12-23T05:57:53.9810791Z # skipped 0
2026-12-23T05:57:53.9810971Z # todo 0
2026-12-23T05:57:53.9811187Z # duration_ms 44.492808
2026-12-23T05:57:53.9860874Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T05:57:53.9861378Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T05:57:53.9884830Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:53.9885051Z ##[endgroup]
2026-12-23T05:57:54.0212963Z TAP version 13
2026-12-23T05:57:54.4373998Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T05:57:54.4378221Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T05:57:54.4378962Z   ---
2026-12-23T05:57:54.4379191Z   duration_ms: 127.024694
2026-12-23T05:57:54.4379434Z   type: 'test'
2026-12-23T05:57:54.4379652Z   ...
2026-12-23T05:57:54.5280758Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T05:57:54.5281905Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T05:57:54.5282376Z   ---
2026-12-23T05:57:54.5282616Z   duration_ms: 91.031818
2026-12-23T05:57:54.5282862Z   type: 'test'
2026-12-23T05:57:54.5283048Z   ...
2026-12-23T05:57:54.6311687Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:57:54.6312601Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:57:54.6312971Z   ---
2026-12-23T05:57:54.6313205Z   duration_ms: 102.986014
2026-12-23T05:57:54.6313454Z   type: 'test'
2026-12-23T05:57:54.6313646Z   ...
2026-12-23T05:57:54.7270093Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:57:54.7270703Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:57:54.7270989Z   ---
2026-12-23T05:57:54.7271157Z   duration_ms: 95.198608
2026-12-23T05:57:54.7271343Z   type: 'test'
2026-12-23T05:57:54.7271504Z   ...
2026-12-23T05:57:54.8089458Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T05:57:54.8093547Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T05:57:54.8093978Z   ---
2026-12-23T05:57:54.8094256Z   duration_ms: 82.512337
2026-12-23T05:57:54.8094515Z   type: 'test'
2026-12-23T05:57:54.8095017Z   ...
2026-12-23T05:57:54.8225724Z 1..5
2026-12-23T05:57:54.8226070Z # tests 5
2026-12-23T05:57:54.8226289Z # suites 0
2026-12-23T05:57:54.8226476Z # pass 5
2026-12-23T05:57:54.8226652Z # fail 0
2026-12-23T05:57:54.8226831Z # cancelled 0
2026-12-23T05:57:54.8227040Z # skipped 0
2026-12-23T05:57:54.8227201Z # todo 0
2026-12-23T05:57:54.8227376Z # duration_ms 809.038336
2026-12-23T05:57:54.8277444Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T05:57:54.8277819Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T05:57:54.8306534Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:54.8306755Z ##[endgroup]
2026-12-23T05:57:54.8631757Z TAP version 13
2026-12-23T05:57:55.1582307Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T05:57:55.1590126Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T05:57:55.1607706Z   ---
2026-12-23T05:57:55.1607954Z   duration_ms: 1.067559
2026-12-23T05:57:55.1608172Z   type: 'test'
2026-12-23T05:57:55.1608356Z   ...
2026-12-23T05:57:55.1608589Z # Subtest: rejects foreign run and site
2026-12-23T05:57:55.1608929Z ok 2 - rejects foreign run and site
2026-12-23T05:57:55.1609186Z   ---
2026-12-23T05:57:55.1609390Z   duration_ms: 0.229566
2026-12-23T05:57:55.1609629Z   type: 'test'
2026-12-23T05:57:55.1609826Z   ...
2026-12-23T05:57:55.1610223Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T05:57:55.1610716Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T05:57:55.1611036Z   ---
2026-12-23T05:57:55.1611255Z   duration_ms: 0.154285
2026-12-23T05:57:55.1611489Z   type: 'test'
2026-12-23T05:57:55.1611671Z   ...
2026-12-23T05:57:55.3641209Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T05:57:55.3641849Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T05:57:55.3642218Z   ---
2026-12-23T05:57:55.3642454Z   duration_ms: 213.954734
2026-12-23T05:57:55.3642710Z   type: 'test'
2026-12-23T05:57:55.3642979Z   ...
2026-12-23T05:57:55.3762632Z 1..4
2026-12-23T05:57:55.3762922Z # tests 4
2026-12-23T05:57:55.3763108Z # suites 0
2026-12-23T05:57:55.3763323Z # pass 4
2026-12-23T05:57:55.3763948Z # fail 0
2026-12-23T05:57:55.3764203Z # cancelled 0
2026-12-23T05:57:55.3764408Z # skipped 0
2026-12-23T05:57:55.3764590Z # todo 0
2026-12-23T05:57:55.3764825Z # duration_ms 520.929138
2026-12-23T05:57:55.3829869Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T05:57:55.3830336Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T05:57:55.3858891Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:55.3859103Z ##[endgroup]
2026-12-23T05:57:55.4187280Z TAP version 13
2026-12-23T05:57:56.1417133Z # Subtest: Chromium axe and keyboard clean
2026-12-23T05:57:56.1421223Z ok 1 - Chromium axe and keyboard clean
2026-12-23T05:57:56.1421902Z   ---
2026-12-23T05:57:56.1422189Z   duration_ms: 368.130987
2026-12-23T05:57:56.1422460Z   type: 'test'
2026-12-23T05:57:56.1422712Z   ...
2026-12-23T05:57:56.4729164Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T05:57:56.4730438Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T05:57:56.4730962Z   ---
2026-12-23T05:57:56.4731228Z   duration_ms: 331.387789
2026-12-23T05:57:56.4731439Z   type: 'test'
2026-12-23T05:57:56.4731640Z   ...
2026-12-23T05:57:56.4871523Z 1..2
2026-12-23T05:57:56.4871788Z # tests 2
2026-12-23T05:57:56.4872131Z # suites 0
2026-12-23T05:57:56.4872771Z # pass 2
2026-12-23T05:57:56.4873031Z # fail 0
2026-12-23T05:57:56.4873260Z # cancelled 0
2026-12-23T05:57:56.4873504Z # skipped 0
2026-12-23T05:57:56.4873715Z # todo 0
2026-12-23T05:57:56.4873972Z # duration_ms 1076.548038
2026-12-23T05:57:56.4937045Z ##[group]Run node --test scripts/check-competitive-performance.test.mjs
2026-12-23T05:57:56.4937443Z [36;1mnode --test scripts/check-competitive-performance.test.mjs[0m
2026-12-23T05:57:56.4965163Z shell: /usr/bin/bash -e {0}
2026-12-23T05:57:56.4965374Z ##[endgroup]
2026-12-23T05:57:56.5311080Z TAP version 13
2026-12-23T05:57:56.8391464Z # Subtest: lab median rejects invalid samples and detects regression
2026-12-23T05:57:56.8392249Z ok 1 - lab median rejects invalid samples and detects regression
2026-12-23T05:57:56.8392759Z   ---
2026-12-23T05:57:56.8393089Z   duration_ms: 1.097711
2026-12-23T05:57:56.8393432Z   type: 'test'
2026-12-23T05:57:56.8393728Z   ...
2026-12-23T05:57:57.8015842Z # Subtest: Chromium controlled latency on loopback fixture
2026-12-23T05:57:57.8018086Z ok 2 - Chromium controlled latency on loopback fixture
2026-12-23T05:57:57.8018454Z   ---
2026-12-23T05:57:57.8018658Z   duration_ms: 973.994114
2026-12-23T05:57:57.8018924Z   type: 'test'
2026-12-23T05:57:57.8019262Z   ...
2026-12-23T05:57:57.8145917Z 1..2
2026-12-23T05:57:57.8146298Z # tests 2
2026-12-23T05:57:57.8146721Z # suites 0
2026-12-23T05:57:57.8147359Z # pass 2
2026-12-23T05:57:57.8147621Z # fail 0
2026-12-23T05:57:57.8147856Z # cancelled 0
2026-12-23T05:57:57.8148099Z # skipped 0
2026-12-23T05:57:57.8148340Z # todo 0
2026-12-23T05:57:57.8148583Z # duration_ms 1291.401991
2026-12-23T05:57:57.8240886Z Post job cleanup.
2026-12-23T05:57:57.9162463Z (node:9261) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:57:57.9163037Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:57:57.9289674Z Post job cleanup.
2026-12-23T05:57:57.9922020Z [command]/usr/bin/git version
2026-12-23T05:57:57.9949126Z git version 2.56.1
2026-12-23T05:57:57.9971366Z Temporarily overriding HOME='/home/runner/work/_temp/e76947c5-5b4a-4fa2-8663-66f4e5673eb9' before making global git config changes
2026-12-23T05:57:57.9972547Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:57:57.9974637Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:57:58.0000157Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:57:58.0023596Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:57:58.0219692Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:57:58.0246616Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:57:58.0448134Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:57:58.0470295Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:57:58.0749343Z Cleaning up orphan processes
2026-12-23T05:57:58.1000167Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
