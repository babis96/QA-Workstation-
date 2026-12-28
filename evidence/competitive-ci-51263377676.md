2026-12-23T06:12:03.3134124Z Current runner version: '2.338.2'
2026-12-23T06:12:03.3157923Z ##[group]Runner Image Provisioner
2026-12-23T06:12:03.3158861Z Hosted Compute Agent
2026-12-23T06:12:03.3159555Z Version: 20261207.648
2026-12-23T06:12:03.3160191Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T06:12:03.3160995Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T06:12:03.3162021Z Worker ID: {14823449-1257-481e-8107-9e0e062bc507}
2026-12-23T06:12:03.3162861Z Region: westus2
2026-12-23T06:12:03.3163494Z Cloud: Azure
2026-12-23T06:12:03.3164045Z ##[endgroup]
2026-12-23T06:12:03.3165530Z ##[group]Operating System
2026-12-23T06:12:03.3166313Z Ubuntu
2026-12-23T06:12:03.3166885Z 26.04.1
2026-12-23T06:12:03.3167815Z LTS
2026-12-23T06:12:03.3168348Z ##[endgroup]
2026-12-23T06:12:03.3168889Z ##[group]Runner Image
2026-12-23T06:12:03.3169552Z Image: ubuntu-26.04
2026-12-23T06:12:03.3170160Z Version: 20261214.36.1
2026-12-23T06:12:03.3171435Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T06:12:03.3173276Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T06:12:03.3174329Z ##[endgroup]
2026-12-23T06:12:03.3175477Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T06:12:03.3177654Z Contents: read
2026-12-23T06:12:03.3178283Z Metadata: read
2026-12-23T06:12:03.3178914Z ##[endgroup]
2026-12-23T06:12:03.3181017Z Secret source: Actions
2026-12-23T06:12:03.3182411Z Cache mode: write
2026-12-23T06:12:03.3183152Z Prepare workflow directory
2026-12-23T06:12:03.3576851Z Prepare all required actions
2026-12-23T06:12:03.3645583Z Getting action download info
2026-12-23T06:12:03.8195883Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T06:12:03.9419566Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T06:12:04.0068374Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T06:12:04.1990855Z Complete job name: dashboard
2026-12-23T06:12:04.2931110Z ##[group]Run actions/checkout@v4
2026-12-23T06:12:04.2932245Z with:
2026-12-23T06:12:04.2932713Z   persist-credentials: false
2026-12-23T06:12:04.2933369Z   repository: babis96/QA-Workstation-
2026-12-23T06:12:04.2937316Z   token: ***
2026-12-23T06:12:04.2937773Z   ssh-strict: true
2026-12-23T06:12:04.2938344Z   ssh-user: git
2026-12-23T06:12:04.2938866Z   clean: true
2026-12-23T06:12:04.2939333Z   sparse-checkout-cone-mode: true
2026-12-23T06:12:04.2939867Z   fetch-depth: 1
2026-12-23T06:12:04.2940315Z   fetch-tags: false
2026-12-23T06:12:04.2940777Z   show-progress: true
2026-12-23T06:12:04.2941235Z   lfs: false
2026-12-23T06:12:04.2941812Z   submodules: false
2026-12-23T06:12:04.2942289Z   set-safe-directory: true
2026-12-23T06:12:04.2942814Z   allow-unsafe-pr-checkout: false
2026-12-23T06:12:04.2943639Z ##[endgroup]
2026-12-23T06:12:04.4057980Z Syncing repository: babis96/QA-Workstation-
2026-12-23T06:12:04.4060988Z ##[group]Getting Git version info
2026-12-23T06:12:04.4062539Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T06:12:04.4064375Z [command]/usr/bin/git version
2026-12-23T06:12:04.4121995Z git version 2.56.1
2026-12-23T06:12:04.4164453Z ##[endgroup]
2026-12-23T06:12:04.4175402Z Temporarily overriding HOME='/home/runner/work/_temp/a433c1c4-ae22-4388-a0ed-5087a1a808fc' before making global git config changes
2026-12-23T06:12:04.4177893Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T06:12:04.4183407Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:12:04.4284286Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T06:12:04.4289871Z ##[group]Initializing the repository
2026-12-23T06:12:04.4297525Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:12:04.4476693Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T06:12:04.4479417Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T06:12:04.4480878Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T06:12:04.4482361Z hint: call:
2026-12-23T06:12:04.4482922Z hint:
2026-12-23T06:12:04.4483516Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T06:12:04.4484334Z hint:
2026-12-23T06:12:04.4485045Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T06:12:04.4486049Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T06:12:04.4486877Z hint:
2026-12-23T06:12:04.4487384Z hint: 	git branch -m <name>
2026-12-23T06:12:04.4487980Z hint:
2026-12-23T06:12:04.4489136Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T06:12:04.4492568Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T06:12:04.4506057Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T06:12:04.4573510Z ##[endgroup]
2026-12-23T06:12:04.4574814Z ##[group]Disabling automatic garbage collection
2026-12-23T06:12:04.4585979Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T06:12:04.4618113Z ##[endgroup]
2026-12-23T06:12:04.4619627Z ##[group]Setting up auth
2026-12-23T06:12:04.4626764Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:12:04.4661297Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:12:04.5212090Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:12:04.5246937Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:12:04.5516562Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:12:04.5550372Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:12:04.5816919Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T06:12:04.5857264Z ##[endgroup]
2026-12-23T06:12:04.5858585Z ##[group]Fetching the repository
2026-12-23T06:12:04.5867288Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +e81f73419fbf0688f98b112e7db0dea4ef888efa:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T06:12:05.4373668Z From https://github.com/babis96/QA-Workstation-
2026-12-23T06:12:05.4376307Z  * [new ref]         e81f73419fbf0688f98b112e7db0dea4ef888efa -> origin/design/qa-competitive-advantage
2026-12-23T06:12:05.4393590Z ##[endgroup]
2026-12-23T06:12:05.4413726Z ##[group]Determining the checkout info
2026-12-23T06:12:05.4415873Z ##[endgroup]
2026-12-23T06:12:05.4417383Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T06:12:05.4455399Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T06:12:05.4567127Z ##[group]Checking out the ref
2026-12-23T06:12:05.4574067Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T06:12:05.4927743Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T06:12:05.4954240Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T06:12:05.4962340Z ##[endgroup]
2026-12-23T06:12:05.5012023Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T06:12:05.5036367Z e81f73419fbf0688f98b112e7db0dea4ef888efa
2026-12-23T06:12:05.5047121Z ##[group]Removing auth
2026-12-23T06:12:05.5052007Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:12:05.5083026Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:12:05.5356312Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:12:05.5380978Z http.https://github.com/.extraheader
2026-12-23T06:12:05.5388440Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T06:12:05.5420385Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:12:05.5681309Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:12:05.5710371Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:12:05.5968251Z ##[endgroup]
2026-12-23T06:12:05.6263845Z ##[group]Run actions/setup-node@v4
2026-12-23T06:12:05.6264667Z with:
2026-12-23T06:12:05.6265118Z   node-version: 22
2026-12-23T06:12:05.6265620Z   always-auth: false
2026-12-23T06:12:05.6266126Z   check-latest: false
2026-12-23T06:12:05.6271082Z   token: ***
2026-12-23T06:12:05.6271573Z ##[endgroup]
2026-12-23T06:12:05.7752778Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T06:12:05.7757823Z (node:2908) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:12:05.7759956Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:12:05.7761370Z ##[group]Environment details
2026-12-23T06:12:06.2156586Z node: v22.24.0
2026-12-23T06:12:06.2158024Z npm: 10.9.9
2026-12-23T06:12:06.2159170Z yarn: 1.22.22
2026-12-23T06:12:06.2161412Z ##[endgroup]
2026-12-23T06:12:06.2364714Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T06:12:06.2367187Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T06:12:06.2419432Z shell: /usr/bin/bash -e {0}
2026-12-23T06:12:06.2420713Z ##[endgroup]
2026-12-23T06:12:06.2947809Z TAP version 13
2026-12-23T06:12:06.5395086Z # Subtest: missing approval never reports coverage
2026-12-23T06:12:06.5415148Z ok 1 - missing approval never reports coverage
2026-12-23T06:12:06.5417563Z   ---
2026-12-23T06:12:06.5419261Z   duration_ms: 39.272524
2026-12-23T06:12:06.5421213Z   type: 'test'
2026-12-23T06:12:06.5423144Z   ...
2026-12-23T06:12:06.5425311Z # Subtest: approved scope retains missing requirements
2026-12-23T06:12:06.5428410Z ok 2 - approved scope retains missing requirements
2026-12-23T06:12:06.5430927Z   ---
2026-12-23T06:12:06.5432862Z   duration_ms: 40.471389
2026-12-23T06:12:06.5434800Z   type: 'test'
2026-12-23T06:12:06.5436570Z   ...
2026-12-23T06:12:06.5438611Z # Subtest: wrong run fails closed
2026-12-23T06:12:06.5440867Z ok 3 - wrong run fails closed
2026-12-23T06:12:06.5442949Z   ---
2026-12-23T06:12:06.5444607Z   duration_ms: 36.992338
2026-12-23T06:12:06.5446476Z   type: 'test'
2026-12-23T06:12:06.5448090Z   ...
2026-12-23T06:12:06.5450198Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T06:12:06.5453454Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T06:12:06.5455892Z   ---
2026-12-23T06:12:06.5457547Z   duration_ms: 40.009052
2026-12-23T06:12:06.5459436Z   type: 'test'
2026-12-23T06:12:06.5460944Z   ...
2026-12-23T06:12:06.5462843Z # Subtest: out of scope fails closed
2026-12-23T06:12:06.5465311Z ok 5 - out of scope fails closed
2026-12-23T06:12:06.5467008Z   ---
2026-12-23T06:12:06.5468458Z   duration_ms: 44.679743
2026-12-23T06:12:06.5470092Z   type: 'test'
2026-12-23T06:12:06.5471501Z   ...
2026-12-23T06:12:06.5534150Z 1..5
2026-12-23T06:12:06.5535460Z # tests 5
2026-12-23T06:12:06.5537207Z # suites 0
2026-12-23T06:12:06.5538702Z # pass 5
2026-12-23T06:12:06.5539582Z # fail 0
2026-12-23T06:12:06.5540469Z # cancelled 0
2026-12-23T06:12:06.5542097Z # skipped 0
2026-12-23T06:12:06.5543377Z # todo 0
2026-12-23T06:12:06.5544331Z # duration_ms 272.135101
2026-12-23T06:12:06.5686033Z ##[group]Run npm ci --ignore-scripts
2026-12-23T06:12:06.5687515Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T06:12:06.5728458Z shell: /usr/bin/bash -e {0}
2026-12-23T06:12:06.5729650Z ##[endgroup]
2026-12-23T06:12:08.0314572Z 
2026-12-23T06:12:08.0315505Z added 5 packages, and audited 6 packages in 1s
2026-12-23T06:12:08.0323551Z 
2026-12-23T06:12:08.0324194Z found 0 vulnerabilities
2026-12-23T06:12:08.0765326Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T06:12:08.0765865Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T06:12:08.0804967Z shell: /usr/bin/bash -e {0}
2026-12-23T06:12:08.0805232Z ##[endgroup]
2026-12-23T06:12:08.8324341Z Installing dependencies...
2026-12-23T06:12:08.8419292Z Switching to root user to install dependencies...
2026-12-23T06:12:09.0023219Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:12:09.0356815Z Get:3 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T06:12:09.0560529Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T06:12:09.0562578Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T06:12:09.0622238Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T06:12:09.0624224Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T06:12:09.0707703Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T06:12:09.0940954Z Get:8 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T06:12:09.1043924Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T06:12:09.1137640Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T06:12:09.1191162Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T06:12:09.1274834Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T06:12:09.1303013Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T06:12:09.1329241Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T06:12:09.1412947Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T06:12:09.1417737Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T06:12:09.1433368Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T06:12:09.1494806Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T06:12:09.1901452Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T06:12:09.1936593Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T06:12:09.1963067Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T06:12:09.1977484Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T06:12:09.1992821Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T06:12:12.1097378Z Fetched 6229 kB in 1s (11.1 MB/s)
2026-12-23T06:12:12.8137860Z Reading package lists...
2026-12-23T06:12:12.8403817Z Reading package lists...
2026-12-23T06:12:12.9858676Z Building dependency tree...
2026-12-23T06:12:12.9865263Z Reading state information...
2026-12-23T06:12:13.0168905Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T06:12:13.0169881Z libasound2t64 set to manually installed.
2026-12-23T06:12:13.0170915Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:12:13.0172185Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T06:12:13.0173096Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:12:13.0173780Z libatk1.0-0t64 set to manually installed.
2026-12-23T06:12:13.0174469Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T06:12:13.0175719Z libatspi2.0-0t64 set to manually installed.
2026-12-23T06:12:13.0176440Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T06:12:13.0177066Z libcairo2 set to manually installed.
2026-12-23T06:12:13.0177781Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T06:12:13.0178487Z libcups2t64 set to manually installed.
2026-12-23T06:12:13.0179462Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T06:12:13.0179884Z libdbus-1-3 set to manually installed.
2026-12-23T06:12:13.0180314Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T06:12:13.0180717Z libdrm2 set to manually installed.
2026-12-23T06:12:13.0181128Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T06:12:13.0181530Z libgbm1 set to manually installed.
2026-12-23T06:12:13.0182178Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T06:12:13.0182602Z libglib2.0-0t64 set to manually installed.
2026-12-23T06:12:13.0183044Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T06:12:13.0183442Z libnspr4 set to manually installed.
2026-12-23T06:12:13.0183843Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T06:12:13.0184239Z libnss3 set to manually installed.
2026-12-23T06:12:13.0184644Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T06:12:13.0185032Z libx11-6 set to manually installed.
2026-12-23T06:12:13.0185407Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T06:12:13.0185774Z libxcb1 set to manually installed.
2026-12-23T06:12:13.0186181Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T06:12:13.0186634Z libxcomposite1 set to manually installed.
2026-12-23T06:12:13.0187022Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T06:12:13.0187387Z libxdamage1 set to manually installed.
2026-12-23T06:12:13.0187772Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T06:12:13.0188138Z libxext6 set to manually installed.
2026-12-23T06:12:13.0188520Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T06:12:13.0188901Z libxfixes3 set to manually installed.
2026-12-23T06:12:13.0189272Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T06:12:13.0189646Z libxkbcommon0 set to manually installed.
2026-12-23T06:12:13.0190042Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T06:12:13.0190411Z libxrandr2 set to manually installed.
2026-12-23T06:12:13.0190793Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T06:12:13.0191284Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T06:12:13.0192014Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T06:12:13.0192426Z libfontconfig1 set to manually installed.
2026-12-23T06:12:13.0192865Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T06:12:13.0193293Z libfreetype6 set to manually installed.
2026-12-23T06:12:13.0193726Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T06:12:13.0194150Z fonts-liberation set to manually installed.
2026-12-23T06:12:13.0699030Z Solving dependencies...
2026-12-23T06:12:13.1492825Z The following additional packages will be installed:
2026-12-23T06:12:13.1497587Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T06:12:13.1503483Z Recommended packages:
2026-12-23T06:12:13.1503964Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T06:12:13.1725467Z The following NEW packages will be installed:
2026-12-23T06:12:13.1726325Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T06:12:13.1730864Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T06:12:13.1731494Z   xfonts-utils
2026-12-23T06:12:13.1735234Z The following packages will be upgraded:
2026-12-23T06:12:13.1739099Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T06:12:13.1935831Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T06:12:13.1936297Z Need to get 22.2 MB of archives.
2026-12-23T06:12:13.1936731Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T06:12:13.1937236Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:12:13.2144342Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T06:12:13.3158765Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T06:12:13.4458801Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T06:12:13.4485469Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T06:12:13.5007633Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T06:12:13.6451969Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T06:12:13.6466716Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T06:12:13.6488238Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T06:12:13.6555030Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T06:12:13.6704154Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T06:12:13.6750553Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T06:12:13.6878082Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T06:12:14.0170519Z Fetched 22.2 MB in 1s (43.2 MB/s)
2026-12-23T06:12:14.0420424Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T06:12:14.0754099Z (Reading database ... 
2026-12-23T06:12:14.0754818Z (Reading database ... 5%
2026-12-23T06:12:14.0755374Z (Reading database ... 10%
2026-12-23T06:12:14.0756055Z (Reading database ... 15%
2026-12-23T06:12:14.0756529Z (Reading database ... 20%
2026-12-23T06:12:14.0757152Z (Reading database ... 25%
2026-12-23T06:12:14.0757747Z (Reading database ... 30%
2026-12-23T06:12:14.0758298Z (Reading database ... 35%
2026-12-23T06:12:14.0758734Z (Reading database ... 40%
2026-12-23T06:12:14.0759272Z (Reading database ... 45%
2026-12-23T06:12:14.0759713Z (Reading database ... 50%
2026-12-23T06:12:14.1495236Z (Reading database ... 55%
2026-12-23T06:12:14.2538152Z (Reading database ... 60%
2026-12-23T06:12:14.3004843Z (Reading database ... 65%
2026-12-23T06:12:14.3453165Z (Reading database ... 70%
2026-12-23T06:12:14.3924899Z (Reading database ... 75%
2026-12-23T06:12:14.4968001Z (Reading database ... 80%
2026-12-23T06:12:14.6450041Z (Reading database ... 85%
2026-12-23T06:12:14.8480246Z (Reading database ... 90%
2026-12-23T06:12:15.0200988Z (Reading database ... 95%
2026-12-23T06:12:15.0201981Z (Reading database ... 100%
2026-12-23T06:12:15.0202561Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T06:12:15.0240286Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T06:12:15.0338735Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T06:12:15.1008115Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T06:12:15.1143544Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T06:12:15.1152756Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T06:12:15.1950505Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T06:12:15.2083818Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T06:12:15.2092462Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T06:12:15.2319073Z Selecting previously unselected package fonts-unifont.
2026-12-23T06:12:15.2447742Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T06:12:15.2455874Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T06:12:15.3569251Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T06:12:15.3703877Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T06:12:15.3843325Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T06:12:15.4865712Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:12:15.4906735Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:12:15.5295196Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:12:15.5321207Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:12:15.5699060Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T06:12:15.5724549Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T06:12:15.5976043Z Selecting previously unselected package xfonts-encodings.
2026-12-23T06:12:15.6107821Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T06:12:15.6116802Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T06:12:15.6420130Z Selecting previously unselected package xfonts-utils.
2026-12-23T06:12:15.6553308Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T06:12:15.6561297Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T06:12:15.6953308Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T06:12:15.7084754Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T06:12:15.7094394Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T06:12:15.7441776Z Selecting previously unselected package xfonts-scalable.
2026-12-23T06:12:15.7591779Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T06:12:15.7592849Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T06:12:15.8035101Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:12:15.8063983Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T06:12:15.8214521Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T06:12:15.8235833Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T06:12:15.8256640Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T06:12:15.8277635Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T06:12:15.8342154Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T06:12:15.8359065Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:12:15.8383924Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T06:12:15.8404249Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T06:12:15.8423914Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T06:12:15.8478749Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T06:12:15.8922723Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T06:12:15.9329006Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T06:12:15.9644536Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T06:12:15.9667519Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T06:12:15.9679136Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T06:12:16.7197108Z 
2026-12-23T06:12:16.7197733Z Running kernel seems to be up-to-date.
2026-12-23T06:12:16.7198150Z 
2026-12-23T06:12:16.7198678Z Restarting services...
2026-12-23T06:12:16.7287955Z 
2026-12-23T06:12:16.7288365Z Service restarts being deferred:
2026-12-23T06:12:16.7292906Z  systemctl restart hosted-compute-agent.service
2026-12-23T06:12:16.7293325Z 
2026-12-23T06:12:16.7293902Z No containers need to be restarted.
2026-12-23T06:12:16.7294208Z 
2026-12-23T06:12:16.7294545Z No user sessions are running outdated binaries.
2026-12-23T06:12:16.7294904Z 
2026-12-23T06:12:16.7295397Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T06:12:17.5528131Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T06:12:17.9493622Z |                                                                                |   0% of 207.9 MiB
2026-12-23T06:12:18.1463975Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T06:12:18.2442390Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T06:12:18.3208502Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T06:12:18.3867681Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T06:12:18.4608253Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T06:12:18.5322900Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T06:12:18.6122780Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T06:12:18.6911043Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T06:12:18.7637998Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T06:12:18.8320029Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T06:12:21.4728842Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T06:12:21.4733141Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T06:12:21.8315324Z |                                                                                |   0% of 2.2 MiB
2026-12-23T06:12:21.8454932Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T06:12:21.8502788Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T06:12:21.8520577Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T06:12:21.8539807Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T06:12:21.8563599Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T06:12:21.8582594Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T06:12:21.8604504Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T06:12:21.8624805Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T06:12:21.8648518Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T06:12:21.8674114Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T06:12:21.9533083Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T06:12:21.9537210Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T06:12:22.3583393Z |                                                                                |   0% of 131.6 MiB
2026-12-23T06:12:22.5502844Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T06:12:22.6228033Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T06:12:22.6992140Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T06:12:22.7631442Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T06:12:22.8185068Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T06:12:22.8698472Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T06:12:22.9265279Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T06:12:22.9903127Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T06:12:23.0475413Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T06:12:23.0959325Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T06:12:25.1393904Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T06:12:25.1717006Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T06:12:25.1717667Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T06:12:25.1767015Z shell: /usr/bin/bash -e {0}
2026-12-23T06:12:25.1767419Z ##[endgroup]
2026-12-23T06:12:25.2069651Z Reading package lists...
2026-12-23T06:12:25.3883658Z Building dependency tree...
2026-12-23T06:12:25.3892409Z Reading state information...
2026-12-23T06:12:25.4848984Z Solving dependencies...
2026-12-23T06:12:25.5688822Z The following additional packages will be installed:
2026-12-23T06:12:25.5695167Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T06:12:25.5705604Z Suggested packages:
2026-12-23T06:12:25.5706257Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T06:12:25.5706879Z   fonts-arphic-uming fonts-nanum
2026-12-23T06:12:25.5881155Z The following NEW packages will be installed:
2026-12-23T06:12:25.5887480Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T06:12:25.6102609Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T06:12:25.6103915Z Need to get 3607 kB of archives.
2026-12-23T06:12:25.6105063Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T06:12:25.6106222Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T06:12:25.6348750Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T06:12:25.7134824Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T06:12:25.7212595Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T06:12:25.7666650Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T06:12:26.0273126Z Fetched 3607 kB in 0s (19.9 MB/s)
2026-12-23T06:12:26.0490227Z Selecting previously unselected package poppler-data.
2026-12-23T06:12:26.0545559Z (Reading database ... 
2026-12-23T06:12:26.0547139Z (Reading database ... 5%
2026-12-23T06:12:26.0548063Z (Reading database ... 10%
2026-12-23T06:12:26.0548557Z (Reading database ... 15%
2026-12-23T06:12:26.0549007Z (Reading database ... 20%
2026-12-23T06:12:26.0549440Z (Reading database ... 25%
2026-12-23T06:12:26.0549866Z (Reading database ... 30%
2026-12-23T06:12:26.0550289Z (Reading database ... 35%
2026-12-23T06:12:26.0550705Z (Reading database ... 40%
2026-12-23T06:12:26.0551124Z (Reading database ... 45%
2026-12-23T06:12:26.0551564Z (Reading database ... 50%
2026-12-23T06:12:26.0579368Z (Reading database ... 55%
2026-12-23T06:12:26.0713320Z (Reading database ... 60%
2026-12-23T06:12:26.0736121Z (Reading database ... 65%
2026-12-23T06:12:26.0755795Z (Reading database ... 70%
2026-12-23T06:12:26.0776992Z (Reading database ... 75%
2026-12-23T06:12:26.0833461Z (Reading database ... 80%
2026-12-23T06:12:26.0987913Z (Reading database ... 85%
2026-12-23T06:12:26.1223420Z (Reading database ... 90%
2026-12-23T06:12:26.1316202Z (Reading database ... 95%
2026-12-23T06:12:26.1317661Z (Reading database ... 100%
2026-12-23T06:12:26.1319378Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T06:12:26.1357552Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T06:12:26.1367676Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T06:12:26.2622656Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T06:12:26.2786702Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T06:12:26.2804576Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T06:12:26.3130765Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T06:12:26.3298360Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T06:12:26.3308172Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T06:12:26.3732166Z Selecting previously unselected package poppler-utils.
2026-12-23T06:12:26.3866857Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T06:12:26.3875806Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T06:12:26.4394081Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T06:12:26.4422634Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T06:12:26.4497909Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T06:12:26.4520510Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T06:12:26.4544813Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T06:12:26.4667904Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T06:12:26.4685471Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T06:12:26.4697286Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T06:12:27.0389644Z 
2026-12-23T06:12:27.0390432Z Running kernel seems to be up-to-date.
2026-12-23T06:12:27.0390907Z 
2026-12-23T06:12:27.0400752Z Restarting services...
2026-12-23T06:12:27.0472130Z 
2026-12-23T06:12:27.0472761Z Service restarts being deferred:
2026-12-23T06:12:27.0473353Z  systemctl restart hosted-compute-agent.service
2026-12-23T06:12:27.0473617Z 
2026-12-23T06:12:27.0474607Z No containers need to be restarted.
2026-12-23T06:12:27.0474944Z 
2026-12-23T06:12:27.0475276Z No user sessions are running outdated binaries.
2026-12-23T06:12:27.0475648Z 
2026-12-23T06:12:27.0476139Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T06:12:27.8656417Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T06:12:27.8657029Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T06:12:27.8693023Z shell: /usr/bin/bash -e {0}
2026-12-23T06:12:27.8693273Z env:
2026-12-23T06:12:27.8693544Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T06:12:27.8693884Z ##[endgroup]
2026-12-23T06:12:27.9142716Z TAP version 13
2026-12-23T06:12:28.6968369Z # Subtest: Chromium renders approved coverage
2026-12-23T06:12:28.6975760Z ok 1 - Chromium renders approved coverage
2026-12-23T06:12:28.6976280Z   ---
2026-12-23T06:12:28.6976598Z   duration_ms: 326.754844
2026-12-23T06:12:28.6976850Z   type: 'test'
2026-12-23T06:12:28.6977051Z   ...
2026-12-23T06:12:29.0201509Z # Subtest: Chromium renders unavailable coverage
2026-12-23T06:12:29.0202806Z ok 2 - Chromium renders unavailable coverage
2026-12-23T06:12:29.0203709Z   ---
2026-12-23T06:12:29.0213568Z   duration_ms: 252.702699
2026-12-23T06:12:29.0213984Z   type: 'test'
2026-12-23T06:12:29.0214316Z   ...
2026-12-23T06:12:29.0214674Z # Subtest: financial report rejects foreign site
2026-12-23T06:12:29.0215090Z ok 3 - financial report rejects foreign site
2026-12-23T06:12:29.0215381Z   ---
2026-12-23T06:12:29.0215576Z   duration_ms: 39.68382
2026-12-23T06:12:29.0215799Z   type: 'test'
2026-12-23T06:12:29.0215987Z   ...
2026-12-23T06:12:30.9326812Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T06:12:30.9328156Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T06:12:30.9328915Z   ---
2026-12-23T06:12:30.9329134Z   duration_ms: 903.331008
2026-12-23T06:12:30.9329406Z   type: 'test'
2026-12-23T06:12:30.9329605Z   ...
2026-12-23T06:12:30.9333658Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T06:12:30.9335055Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T06:12:30.9335760Z   ---
2026-12-23T06:12:30.9336174Z   duration_ms: 1042.748916
2026-12-23T06:12:30.9336605Z   type: 'test'
2026-12-23T06:12:30.9336931Z   ...
2026-12-23T06:12:32.1521513Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T06:12:32.1522778Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T06:12:32.1523420Z   ---
2026-12-23T06:12:32.1523762Z   duration_ms: 1178.136722
2026-12-23T06:12:32.1524158Z   type: 'test'
2026-12-23T06:12:32.1524481Z   ...
2026-12-23T06:12:32.1524958Z # Subtest: evidence report rejects foreign scope
2026-12-23T06:12:32.1525613Z ok 7 - evidence report rejects foreign scope
2026-12-23T06:12:32.1526086Z   ---
2026-12-23T06:12:32.1526410Z   duration_ms: 36.922221
2026-12-23T06:12:32.1526789Z   type: 'test'
2026-12-23T06:12:32.1527106Z   ...
2026-12-23T06:12:34.7468326Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T06:12:34.7470076Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T06:12:34.7483737Z   ---
2026-12-23T06:12:34.7484338Z   duration_ms: 868.735771
2026-12-23T06:12:34.7484876Z   type: 'test'
2026-12-23T06:12:34.7485361Z   ...
2026-12-23T06:12:34.7486209Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T06:12:34.7487392Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T06:12:34.7488179Z   ---
2026-12-23T06:12:34.7488642Z   duration_ms: 907.232263
2026-12-23T06:12:34.7489217Z   type: 'test'
2026-12-23T06:12:34.7489563Z   ...
2026-12-23T06:12:34.7490345Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T06:12:34.7491444Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T06:12:34.7492398Z   ---
2026-12-23T06:12:34.7492845Z   duration_ms: 813.742844
2026-12-23T06:12:34.7493349Z   type: 'test'
2026-12-23T06:12:34.7493831Z   ...
2026-12-23T06:12:37.1208554Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T06:12:37.1211439Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T06:12:37.1212413Z   ---
2026-12-23T06:12:37.1212778Z   duration_ms: 2379.277885
2026-12-23T06:12:37.1213180Z   type: 'test'
2026-12-23T06:12:37.1213517Z   ...
2026-12-23T06:12:39.4926780Z # Subtest: live reserved Chromium accessibility runner reaches private PDF
2026-12-23T06:12:39.4927594Z ok 12 - live reserved Chromium accessibility runner reaches private PDF
2026-12-23T06:12:39.4927988Z   ---
2026-12-23T06:12:39.4928196Z   duration_ms: 2372.617011
2026-12-23T06:12:39.4928436Z   type: 'test'
2026-12-23T06:12:39.4928635Z   ...
2026-12-23T06:12:45.2232671Z # (node:3610) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:12:45.2234190Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:12:45.2235229Z # Subtest: live guarded Chromium performance runner to client PDF
2026-12-23T06:12:45.2236208Z ok 13 - live guarded Chromium performance runner to client PDF
2026-12-23T06:12:45.2236920Z   ---
2026-12-23T06:12:45.2237287Z   duration_ms: 5730.96533
2026-12-23T06:12:45.2237735Z   type: 'test'
2026-12-23T06:12:45.2238049Z   ...
2026-12-23T06:12:49.4935239Z # Subtest: live reserved desktop/mobile visual discrepancies to client PDF
2026-12-23T06:12:49.4936855Z ok 14 - live reserved desktop/mobile visual discrepancies to client PDF
2026-12-23T06:12:49.4937537Z   ---
2026-12-23T06:12:49.4937999Z   duration_ms: 4269.796999
2026-12-23T06:12:49.4938460Z   type: 'test'
2026-12-23T06:12:49.4938828Z   ...
2026-12-23T06:12:52.0643240Z # Subtest: live reserved localization runner to client PDF
2026-12-23T06:12:52.0644058Z ok 15 - live reserved localization runner to client PDF
2026-12-23T06:12:52.0644458Z   ---
2026-12-23T06:12:52.0644690Z   duration_ms: 2611.987115
2026-12-23T06:12:52.0644980Z   type: 'test'
2026-12-23T06:12:52.0645285Z   ...
2026-12-23T06:12:52.0808169Z 1..15
2026-12-23T06:12:52.0808794Z # tests 15
2026-12-23T06:12:52.0809302Z # suites 0
2026-12-23T06:12:52.0809945Z # pass 15
2026-12-23T06:12:52.0810598Z # fail 0
2026-12-23T06:12:52.0811201Z # cancelled 0
2026-12-23T06:12:52.0813393Z # skipped 0
2026-12-23T06:12:52.0813598Z # todo 0
2026-12-23T06:12:52.0813821Z # duration_ms 24178.327454
2026-12-23T06:12:52.0925095Z ##[group]Run actions/upload-artifact@v4
2026-12-23T06:12:52.0925398Z with:
2026-12-23T06:12:52.0925624Z   name: synthetic-financial-visual-proof
2026-12-23T06:12:52.0925928Z   path: /tmp/competitive-financial*
2026-12-23T06:12:52.0926200Z   retention-days: 1
2026-12-23T06:12:52.0926412Z   if-no-files-found: error
2026-12-23T06:12:52.0926645Z   compression-level: 6
2026-12-23T06:12:52.0926854Z   overwrite: false
2026-12-23T06:12:52.0927058Z   include-hidden-files: false
2026-12-23T06:12:52.0927307Z ##[endgroup]
2026-12-23T06:12:52.2649325Z (node:5765) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:12:52.2650818Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:12:52.2773060Z With the provided path, there will be 5 files uploaded
2026-12-23T06:12:52.2774077Z Artifact name is valid!
2026-12-23T06:12:52.2774597Z Root directory input is valid!
2026-12-23T06:12:52.6291921Z Beginning upload of artifact content to blob storage
2026-12-23T06:12:52.6688567Z (node:5765) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T06:12:53.2454172Z Uploaded bytes 412996
2026-12-23T06:12:53.3332308Z Finished uploading artifact content to blob storage!
2026-12-23T06:12:53.3333663Z SHA256 digest of uploaded artifact zip is 97fa4cfd78daaa1741456a30e6cfa44565c36a59dd93eb4fe9afd859d7b577ae
2026-12-23T06:12:53.3335307Z Finalizing artifact upload
2026-12-23T06:12:53.7208169Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17633945508
2026-12-23T06:12:53.7210268Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 412996 bytes. Artifact ID is 17633945508
2026-12-23T06:12:53.7215729Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51263377676/artifacts/17633945508
2026-12-23T06:12:53.8025410Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T06:12:53.8026360Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T06:12:53.8073083Z shell: /usr/bin/bash -e {0}
2026-12-23T06:12:53.8073491Z ##[endgroup]
2026-12-23T06:12:53.9113515Z TAP version 13
2026-12-23T06:12:54.3509164Z # (node:5784) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:12:54.3512020Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:12:56.7973211Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T06:12:56.7982885Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T06:12:56.7983653Z   ---
2026-12-23T06:12:56.7984045Z   duration_ms: 2443.666273
2026-12-23T06:12:56.7984469Z   type: 'test'
2026-12-23T06:12:56.7984809Z   ...
2026-12-23T06:12:58.9934886Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T06:12:58.9938793Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T06:12:58.9939467Z   ---
2026-12-23T06:12:58.9939858Z   duration_ms: 2193.982585
2026-12-23T06:12:58.9940281Z   type: 'test'
2026-12-23T06:12:58.9940649Z   ...
2026-12-23T06:12:59.1579554Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T06:12:59.1580776Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T06:12:59.1586038Z   ---
2026-12-23T06:12:59.1586423Z   duration_ms: 171.11585
2026-12-23T06:12:59.1586872Z   type: 'test'
2026-12-23T06:12:59.1587235Z   ...
2026-12-23T06:12:59.2964922Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T06:12:59.2966209Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T06:12:59.2967155Z   ---
2026-12-23T06:12:59.2967957Z   duration_ms: 138.826065
2026-12-23T06:12:59.2968406Z   type: 'test'
2026-12-23T06:12:59.2968769Z   ...
2026-12-23T06:12:59.4350067Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T06:12:59.4350555Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T06:12:59.4351887Z   ---
2026-12-23T06:12:59.4352410Z   duration_ms: 138.574389
2026-12-23T06:12:59.4352845Z   type: 'test'
2026-12-23T06:12:59.4353197Z   ...
2026-12-23T06:12:59.5592564Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T06:12:59.5603028Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T06:12:59.5603575Z   ---
2026-12-23T06:12:59.5603852Z   duration_ms: 123.639921
2026-12-23T06:12:59.5604111Z   type: 'test'
2026-12-23T06:12:59.5604318Z   ...
2026-12-23T06:12:59.6936813Z # Subtest: Chromium adapter generic unknown
2026-12-23T06:12:59.6938686Z ok 7 - Chromium adapter generic unknown
2026-12-23T06:12:59.6939176Z   ---
2026-12-23T06:12:59.6939523Z   duration_ms: 133.237003
2026-12-23T06:12:59.6939907Z   type: 'test'
2026-12-23T06:12:59.6940263Z   ...
2026-12-23T06:12:59.8291345Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T06:12:59.8293457Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T06:12:59.8294261Z   ---
2026-12-23T06:12:59.8294871Z   duration_ms: 136.701843
2026-12-23T06:12:59.8295395Z   type: 'test'
2026-12-23T06:12:59.8295788Z   ...
2026-12-23T06:13:00.0068269Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T06:13:00.0069350Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T06:13:00.0070012Z   ---
2026-12-23T06:13:00.0070399Z   duration_ms: 177.610918
2026-12-23T06:13:00.0070851Z   type: 'test'
2026-12-23T06:13:00.0071091Z   ...
2026-12-23T06:13:00.1726299Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T06:13:00.1727800Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T06:13:00.1728669Z   ---
2026-12-23T06:13:00.1729171Z   duration_ms: 165.913263
2026-12-23T06:13:00.1729620Z   type: 'test'
2026-12-23T06:13:00.1729958Z   ...
2026-12-23T06:13:00.3437223Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T06:13:00.3438635Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T06:13:00.3439397Z   ---
2026-12-23T06:13:00.3439840Z   duration_ms: 170.888738
2026-12-23T06:13:00.3440388Z   type: 'test'
2026-12-23T06:13:00.3440822Z   ...
2026-12-23T06:13:00.5111581Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T06:13:00.5112902Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T06:13:00.5114480Z   ---
2026-12-23T06:13:00.5114903Z   duration_ms: 167.38396
2026-12-23T06:13:00.5115537Z   type: 'test'
2026-12-23T06:13:00.5115868Z   ...
2026-12-23T06:13:00.6807787Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T06:13:00.6809710Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T06:13:00.6810435Z   ---
2026-12-23T06:13:00.6822800Z   duration_ms: 163.38485
2026-12-23T06:13:00.6832393Z   type: 'test'
2026-12-23T06:13:00.6833165Z   ...
2026-12-23T06:13:00.6834297Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T06:13:00.6835771Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T06:13:00.6836677Z   ---
2026-12-23T06:13:00.6837058Z   duration_ms: 0.665712
2026-12-23T06:13:00.6837457Z   type: 'test'
2026-12-23T06:13:00.6837825Z   ...
2026-12-23T06:13:00.6838345Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T06:13:00.6838998Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T06:13:00.6839483Z   ---
2026-12-23T06:13:00.6839837Z   duration_ms: 0.193247
2026-12-23T06:13:00.6840220Z   type: 'test'
2026-12-23T06:13:00.6840569Z   ...
2026-12-23T06:13:00.6841049Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T06:13:00.6841944Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T06:13:00.6843004Z   ---
2026-12-23T06:13:00.6843360Z   duration_ms: 0.185083
2026-12-23T06:13:00.6843739Z   type: 'test'
2026-12-23T06:13:00.6844094Z   ...
2026-12-23T06:13:00.6844560Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T06:13:00.6845170Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T06:13:00.6845559Z   ---
2026-12-23T06:13:00.6845754Z   duration_ms: 0.606884
2026-12-23T06:13:00.6845972Z   type: 'test'
2026-12-23T06:13:00.6846166Z   ...
2026-12-23T06:13:00.6846577Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T06:13:00.6847154Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T06:13:00.6847508Z   ---
2026-12-23T06:13:00.6847698Z   duration_ms: 0.133177
2026-12-23T06:13:00.6847925Z   type: 'test'
2026-12-23T06:13:00.6848116Z   ...
2026-12-23T06:13:00.6848464Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T06:13:00.6848957Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T06:13:00.6849284Z   ---
2026-12-23T06:13:00.6849485Z   duration_ms: 0.162591
2026-12-23T06:13:00.6849712Z   type: 'test'
2026-12-23T06:13:00.6849898Z   ...
2026-12-23T06:13:03.7162307Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T06:13:03.7166951Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T06:13:03.7167686Z   ---
2026-12-23T06:13:03.7168165Z   duration_ms: 3035.717124
2026-12-23T06:13:03.7168661Z   type: 'test'
2026-12-23T06:13:03.7169120Z   ...
2026-12-23T06:13:06.3254549Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T06:13:06.3256163Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T06:13:06.3257209Z   ---
2026-12-23T06:13:06.3257772Z   duration_ms: 2608.805273
2026-12-23T06:13:06.3258489Z   type: 'test'
2026-12-23T06:13:06.3259063Z   ...
2026-12-23T06:13:06.3259941Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T06:13:06.3261389Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T06:13:06.3262149Z   ---
2026-12-23T06:13:06.3262373Z   duration_ms: 0.601214
2026-12-23T06:13:06.3262601Z   type: 'test'
2026-12-23T06:13:06.3262796Z   ...
2026-12-23T06:13:08.9375769Z # Subtest: functional guarded platform fixture generic
2026-12-23T06:13:08.9381302Z ok 23 - functional guarded platform fixture generic
2026-12-23T06:13:08.9382254Z   ---
2026-12-23T06:13:08.9382840Z   duration_ms: 2612.058273
2026-12-23T06:13:08.9383473Z   type: 'test'
2026-12-23T06:13:08.9383718Z   ...
2026-12-23T06:13:11.5626236Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T06:13:11.5632079Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T06:13:11.5632894Z   ---
2026-12-23T06:13:11.5633481Z   duration_ms: 2625.164056
2026-12-23T06:13:11.5634191Z   type: 'test'
2026-12-23T06:13:11.5634587Z   ...
2026-12-23T06:13:14.1714501Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T06:13:14.1715952Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T06:13:14.1716504Z   ---
2026-12-23T06:13:14.1716979Z   duration_ms: 2608.007002
2026-12-23T06:13:14.1717412Z   type: 'test'
2026-12-23T06:13:14.1717745Z   ...
2026-12-23T06:13:16.7934939Z # Subtest: functional guarded platform fixture Magento
2026-12-23T06:13:16.7936191Z ok 26 - functional guarded platform fixture Magento
2026-12-23T06:13:16.7936738Z   ---
2026-12-23T06:13:16.7937530Z   duration_ms: 2621.526606
2026-12-23T06:13:16.7937912Z   type: 'test'
2026-12-23T06:13:16.7938398Z   ...
2026-12-23T06:13:19.4089341Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T06:13:19.4090796Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T06:13:19.4091517Z   ---
2026-12-23T06:13:19.4092290Z   duration_ms: 2611.099209
2026-12-23T06:13:19.4093118Z   type: 'test'
2026-12-23T06:13:19.4093483Z   ...
2026-12-23T06:13:19.4114902Z # Subtest: financial threshold boundaries after discount
2026-12-23T06:13:19.4133496Z ok 28 - financial threshold boundaries after discount
2026-12-23T06:13:19.4134389Z   ---
2026-12-23T06:13:19.4134997Z   duration_ms: 0.620028
2026-12-23T06:13:19.4135629Z   type: 'test'
2026-12-23T06:13:19.4135975Z   ...
2026-12-23T06:13:19.4136646Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T06:13:19.4137605Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T06:13:19.4138207Z   ---
2026-12-23T06:13:19.4138542Z   duration_ms: 0.315905
2026-12-23T06:13:19.4138926Z   type: 'test'
2026-12-23T06:13:19.4139268Z   ...
2026-12-23T06:13:19.4139667Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T06:13:19.4140217Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T06:13:19.4140563Z   ---
2026-12-23T06:13:19.4140780Z   duration_ms: 0.266593
2026-12-23T06:13:19.4141013Z   type: 'test'
2026-12-23T06:13:19.4141205Z   ...
2026-12-23T06:13:19.4141553Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T06:13:19.4142346Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T06:13:19.4142686Z   ---
2026-12-23T06:13:19.4142876Z   duration_ms: 0.175876
2026-12-23T06:13:19.4143101Z   type: 'test'
2026-12-23T06:13:19.4143294Z   ...
2026-12-23T06:13:19.6302865Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T06:13:19.6306313Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T06:13:19.6307033Z   ---
2026-12-23T06:13:19.6307368Z   duration_ms: 224.446047
2026-12-23T06:13:19.6307757Z   type: 'test'
2026-12-23T06:13:19.6308085Z   ...
2026-12-23T06:13:20.9519631Z # Subtest: guarded selector recovery approved
2026-12-23T06:13:20.9524036Z ok 33 - guarded selector recovery approved
2026-12-23T06:13:20.9524596Z   ---
2026-12-23T06:13:20.9524936Z   duration_ms: 1322.10067
2026-12-23T06:13:20.9525328Z   type: 'test'
2026-12-23T06:13:20.9525682Z   ...
2026-12-23T06:13:22.2281885Z # Subtest: guarded selector recovery missing
2026-12-23T06:13:22.2282990Z ok 34 - guarded selector recovery missing
2026-12-23T06:13:22.2283479Z   ---
2026-12-23T06:13:22.2283821Z   duration_ms: 1276.516118
2026-12-23T06:13:22.2284224Z   type: 'test'
2026-12-23T06:13:22.2284461Z   ...
2026-12-23T06:13:23.5073181Z # Subtest: guarded selector recovery wrong-path
2026-12-23T06:13:23.5073957Z ok 35 - guarded selector recovery wrong-path
2026-12-23T06:13:23.5074485Z   ---
2026-12-23T06:13:23.5074856Z   duration_ms: 1278.04677
2026-12-23T06:13:23.5075280Z   type: 'test'
2026-12-23T06:13:23.5075623Z   ...
2026-12-23T06:13:24.8005262Z # Subtest: guarded selector recovery ambiguous
2026-12-23T06:13:24.8006747Z ok 36 - guarded selector recovery ambiguous
2026-12-23T06:13:24.8007317Z   ---
2026-12-23T06:13:24.8007540Z   duration_ms: 1294.0264
2026-12-23T06:13:24.8007812Z   type: 'test'
2026-12-23T06:13:24.8008006Z   ...
2026-12-23T06:13:26.1854297Z # Subtest: guarded selector recovery wrong-target
2026-12-23T06:13:26.1855354Z ok 37 - guarded selector recovery wrong-target
2026-12-23T06:13:26.1856081Z   ---
2026-12-23T06:13:26.1856591Z   duration_ms: 1384.010169
2026-12-23T06:13:26.1857155Z   type: 'test'
2026-12-23T06:13:26.1857638Z   ...
2026-12-23T06:13:27.9114059Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T06:13:27.9115191Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T06:13:27.9116405Z   ---
2026-12-23T06:13:27.9116782Z   duration_ms: 1619.014542
2026-12-23T06:13:27.9117081Z   type: 'test'
2026-12-23T06:13:27.9117306Z   ...
2026-12-23T06:13:28.4147498Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T06:13:28.4148502Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T06:13:28.4149330Z   ---
2026-12-23T06:13:28.4150087Z   duration_ms: 614.371264
2026-12-23T06:13:28.4150606Z   type: 'test'
2026-12-23T06:13:28.4151072Z   ...
2026-12-23T06:13:28.4358326Z 1..39
2026-12-23T06:13:28.4359036Z # tests 39
2026-12-23T06:13:28.4359524Z # suites 0
2026-12-23T06:13:28.4360218Z # pass 39
2026-12-23T06:13:28.4360791Z # fail 0
2026-12-23T06:13:28.4361419Z # cancelled 0
2026-12-23T06:13:28.4362288Z # skipped 0
2026-12-23T06:13:28.4362859Z # todo 0
2026-12-23T06:13:28.4363602Z # duration_ms 34536.255331
2026-12-23T06:13:28.4465989Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T06:13:28.4466765Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T06:13:28.4508871Z shell: /usr/bin/bash -e {0}
2026-12-23T06:13:28.4509136Z ##[endgroup]
2026-12-23T06:13:28.4960985Z TAP version 13
2026-12-23T06:13:28.9532315Z # (node:8460) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:13:28.9535596Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:13:28.9659397Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T06:13:28.9669087Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T06:13:28.9669985Z   ---
2026-12-23T06:13:28.9670533Z   duration_ms: 10.510821
2026-12-23T06:13:28.9671132Z   type: 'test'
2026-12-23T06:13:28.9671809Z   ...
2026-12-23T06:13:28.9672806Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T06:13:28.9676397Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T06:13:28.9677816Z   ---
2026-12-23T06:13:28.9678360Z   duration_ms: 1.243885
2026-12-23T06:13:28.9678929Z   type: 'test'
2026-12-23T06:13:28.9679433Z   ...
2026-12-23T06:13:28.9680381Z # Subtest: timeout before commit permits safe retry
2026-12-23T06:13:28.9683203Z ok 3 - timeout before commit permits safe retry
2026-12-23T06:13:28.9683824Z   ---
2026-12-23T06:13:28.9684207Z   duration_ms: 0.917089
2026-12-23T06:13:28.9684648Z   type: 'test'
2026-12-23T06:13:28.9685015Z   ...
2026-12-23T06:13:28.9686071Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T06:13:28.9687740Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T06:13:28.9688522Z   ---
2026-12-23T06:13:28.9689036Z   duration_ms: 0.165286
2026-12-23T06:13:28.9689602Z   type: 'test'
2026-12-23T06:13:28.9690099Z   ...
2026-12-23T06:13:28.9690869Z # Subtest: decline and cancellation never create orders
2026-12-23T06:13:28.9691937Z ok 5 - decline and cancellation never create orders
2026-12-23T06:13:28.9692620Z   ---
2026-12-23T06:13:28.9693112Z   duration_ms: 0.263528
2026-12-23T06:13:28.9693641Z   type: 'test'
2026-12-23T06:13:28.9694117Z   ...
2026-12-23T06:13:28.9697405Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T06:13:28.9702233Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T06:13:28.9712629Z   ---
2026-12-23T06:13:28.9713205Z   duration_ms: 9.338676
2026-12-23T06:13:28.9714006Z   type: 'test'
2026-12-23T06:13:28.9714549Z   ...
2026-12-23T06:13:29.4883092Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T06:13:29.4884511Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T06:13:29.4885487Z   ---
2026-12-23T06:13:29.4885865Z   duration_ms: 930.571798
2026-12-23T06:13:29.4886309Z   type: 'test'
2026-12-23T06:13:29.4886638Z   ...
2026-12-23T06:13:29.5099782Z 1..7
2026-12-23T06:13:29.5100168Z # tests 7
2026-12-23T06:13:29.5100539Z # suites 0
2026-12-23T06:13:29.5101132Z # pass 7
2026-12-23T06:13:29.5102468Z # fail 0
2026-12-23T06:13:29.5104107Z # cancelled 0
2026-12-23T06:13:29.5104356Z # skipped 0
2026-12-23T06:13:29.5104569Z # todo 0
2026-12-23T06:13:29.5104795Z # duration_ms 1025.690589
2026-12-23T06:13:29.5192263Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T06:13:29.5192659Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T06:13:29.5228650Z shell: /usr/bin/bash -e {0}
2026-12-23T06:13:29.5229090Z ##[endgroup]
2026-12-23T06:13:29.5856647Z (node:8540) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T06:13:29.5857358Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T06:13:30.3972641Z 
2026-12-23T06:13:30.3973487Z Running 16 tests using 2 workers
2026-12-23T06:13:30.3974615Z 
2026-12-23T06:13:30.9364075Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (59ms)
2026-12-23T06:13:30.9476521Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (57ms)
2026-12-23T06:13:30.9779615Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (32ms)
2026-12-23T06:13:30.9823284Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (28ms)
2026-12-23T06:13:31.0093776Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (24ms)
2026-12-23T06:13:31.0162954Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (18ms)
2026-12-23T06:13:31.0341853Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (15ms)
2026-12-23T06:13:31.0373267Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (15ms)
2026-12-23T06:13:31.0682390Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (31ms)
2026-12-23T06:13:31.6312184Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (482ms)
2026-12-23T06:13:31.6357504Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (450ms)
2026-12-23T06:13:32.0290866Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (387ms)
2026-12-23T06:13:32.1566441Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (513ms)
2026-12-23T06:13:32.4952884Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (460ms)
2026-12-23T06:13:32.5764177Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (408ms)
2026-12-23T06:13:32.7803014Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (281ms)
2026-12-23T06:13:32.8365528Z 
2026-12-23T06:13:32.8370306Z   16 passed (2.6s)
2026-12-23T06:13:33.4089855Z 
2026-12-23T06:13:33.4090558Z Running 16 tests using 2 workers
2026-12-23T06:13:33.4092301Z 
2026-12-23T06:13:33.9574501Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (56ms)
2026-12-23T06:13:33.9993450Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (27ms)
2026-12-23T06:13:34.0084505Z   ✘   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (75ms)
2026-12-23T06:13:34.0826338Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (47ms)
2026-12-23T06:13:34.6023528Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (62ms)
2026-12-23T06:13:34.6811249Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (69ms)
2026-12-23T06:13:35.1548644Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (54ms)
2026-12-23T06:13:35.2328733Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (44ms)
2026-12-23T06:13:35.3188965Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (67ms)
2026-12-23T06:13:36.3437986Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (529ms)
2026-12-23T06:13:36.4543119Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (495ms)
2026-12-23T06:13:36.7269264Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (376ms)
2026-12-23T06:13:37.1012303Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (553ms)
2026-12-23T06:13:37.1463951Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (414ms)
2026-12-23T06:13:37.5356420Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (333ms)
2026-12-23T06:13:38.1415255Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (412ms)
2026-12-23T06:13:38.2050949Z 
2026-12-23T06:13:38.2056886Z 
2026-12-23T06:13:38.2065627Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T06:13:38.2066431Z 
2026-12-23T06:13:38.2066667Z     Error: API-TYPE price
2026-12-23T06:13:38.2066962Z 
2026-12-23T06:13:38.2067346Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T06:13:38.2067794Z 
2026-12-23T06:13:38.2067973Z     Expected: "number"
2026-12-23T06:13:38.2068424Z     Received: "string"
2026-12-23T06:13:38.2068714Z 
2026-12-23T06:13:38.2069021Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T06:13:38.2069754Z       38 |             const value=field(body,check.path);
2026-12-23T06:13:38.2071188Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T06:13:38.2073048Z          |                                                                                                                                            ^
2026-12-23T06:13:38.2074413Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T06:13:38.2075370Z       41 |           }
2026-12-23T06:13:38.2075777Z       42 |         }
2026-12-23T06:13:38.2076735Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-M9ptxo/tests/api.spec.ts:39:140
2026-12-23T06:13:38.2077517Z 
2026-12-23T06:13:38.2077724Z     Error: API-VALUE price
2026-12-23T06:13:38.2078041Z 
2026-12-23T06:13:38.2078376Z     expect(received).toEqual(expected) // deep equality
2026-12-23T06:13:38.2078820Z 
2026-12-23T06:13:38.2079006Z     Expected: 1200
2026-12-23T06:13:38.2079418Z     Received: "1200"
2026-12-23T06:13:38.2079691Z 
2026-12-23T06:13:38.2080017Z       38 |             const value=field(body,check.path);
2026-12-23T06:13:38.2080899Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T06:13:38.2082248Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T06:13:38.2082937Z          |                                                                                             ^
2026-12-23T06:13:38.2083291Z       41 |           }
2026-12-23T06:13:38.2083508Z       42 |         }
2026-12-23T06:13:38.2084338Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T06:13:38.2085384Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-M9ptxo/tests/api.spec.ts:40:93
2026-12-23T06:13:38.2085780Z 
2026-12-23T06:13:38.2086624Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T06:13:38.2087076Z 
2026-12-23T06:13:38.2087493Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:13:38.2088173Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T06:13:38.2088571Z     Usage:
2026-12-23T06:13:38.2088685Z 
2026-12-23T06:13:38.2089375Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T06:13:38.2089813Z 
2026-12-23T06:13:38.2090171Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:13:38.2090679Z 
2026-12-23T06:13:38.2091344Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T06:13:38.2091994Z 
2026-12-23T06:13:38.2092117Z     Error: API-CONTENT-TYPE
2026-12-23T06:13:38.2092282Z 
2026-12-23T06:13:38.2092423Z     expect(received).toMatch(expected)
2026-12-23T06:13:38.2092620Z 
2026-12-23T06:13:38.2092905Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T06:13:38.2093648Z     Received string:  "application/json-seq"
2026-12-23T06:13:38.2093982Z 
2026-12-23T06:13:38.2094165Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T06:13:38.2094645Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T06:13:38.2095322Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T06:13:38.2095835Z          |                                                 ^
2026-12-23T06:13:38.2096326Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T06:13:38.2096974Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T06:13:38.2097488Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T06:13:38.2098052Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-M9ptxo/tests/api.spec.ts:34:49
2026-12-23T06:13:38.2099636Z 
2026-12-23T06:13:38.2100848Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T06:13:38.2101853Z 
2026-12-23T06:13:38.2102834Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:13:38.2116027Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:13:38.2116774Z     Usage:
2026-12-23T06:13:38.2116963Z 
2026-12-23T06:13:38.2117790Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:13:38.2118525Z 
2026-12-23T06:13:38.2119150Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:13:38.2119642Z 
2026-12-23T06:13:38.2120373Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T06:13:38.2120940Z 
2026-12-23T06:13:38.2121171Z     Error: API-HEADER X-Stock-Version
2026-12-23T06:13:38.2121485Z 
2026-12-23T06:13:38.2121971Z     expect(received).toContain(expected) // indexOf
2026-12-23T06:13:38.2122372Z 
2026-12-23T06:13:38.2122604Z     Expected substring: "v2"
2026-12-23T06:13:38.2123016Z     Received string:    "v1"
2026-12-23T06:13:38.2123286Z 
2026-12-23T06:13:38.2123753Z       27 |         const headers = r.headers();
2026-12-23T06:13:38.2124464Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T06:13:38.2125546Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T06:13:38.2126396Z          |                                                                    ^
2026-12-23T06:13:38.2126937Z       30 |         }
2026-12-23T06:13:38.2127677Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T06:13:38.2128530Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T06:13:38.2129515Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-M9ptxo/tests/api.spec.ts:29:68
2026-12-23T06:13:38.2130194Z 
2026-12-23T06:13:38.2130923Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T06:13:38.2131902Z 
2026-12-23T06:13:38.2132658Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:13:38.2133847Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T06:13:38.2134531Z     Usage:
2026-12-23T06:13:38.2134715Z 
2026-12-23T06:13:38.2135534Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T06:13:38.2136279Z 
2026-12-23T06:13:38.2136911Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:13:38.2137420Z 
2026-12-23T06:13:38.2138109Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T06:13:38.2138692Z 
2026-12-23T06:13:38.2138848Z     Error: API-STATUS
2026-12-23T06:13:38.2139076Z 
2026-12-23T06:13:38.2139389Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T06:13:38.2139780Z 
2026-12-23T06:13:38.2139930Z     Expected: 204
2026-12-23T06:13:38.2140288Z     Received: 200
2026-12-23T06:13:38.2140486Z 
2026-12-23T06:13:38.2140815Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T06:13:38.2141276Z       24 |         }
2026-12-23T06:13:38.2142184Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T06:13:38.2142837Z          |                                          ^
2026-12-23T06:13:38.2143802Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T06:13:38.2144598Z       27 |         const headers = r.headers();
2026-12-23T06:13:38.2145231Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T06:13:38.2146198Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-M9ptxo/tests/api.spec.ts:25:42
2026-12-23T06:13:38.2146828Z 
2026-12-23T06:13:38.2147496Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T06:13:38.2148121Z 
2026-12-23T06:13:38.2148798Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:13:38.2149854Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T06:13:38.2150680Z     Usage:
2026-12-23T06:13:38.2150851Z 
2026-12-23T06:13:38.2151555Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T06:13:38.2152487Z 
2026-12-23T06:13:38.2153070Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:13:38.2153545Z 
2026-12-23T06:13:38.2154191Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T06:13:38.2154774Z 
2026-12-23T06:13:38.2154930Z     Error: API-JSON-PARSE
2026-12-23T06:13:38.2155173Z 
2026-12-23T06:13:38.2155600Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T06:13:38.2156806Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T06:13:38.2157985Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T06:13:38.2158783Z          |                                                           ^
2026-12-23T06:13:38.2159646Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T06:13:38.2160480Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T06:13:38.2161119Z       38 |             const value=field(body,check.path);
2026-12-23T06:13:38.2162193Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-M9ptxo/tests/api.spec.ts:35:59
2026-12-23T06:13:38.2163375Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-M9ptxo/tests/api.spec.ts:35:24
2026-12-23T06:13:38.2164036Z 
2026-12-23T06:13:38.2164812Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T06:13:38.2165501Z 
2026-12-23T06:13:38.2166177Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:13:38.2167238Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T06:13:38.2167846Z     Usage:
2026-12-23T06:13:38.2168020Z 
2026-12-23T06:13:38.2168732Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T06:13:38.2169385Z 
2026-12-23T06:13:38.2170003Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:13:38.2170507Z 
2026-12-23T06:13:38.2171187Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T06:13:38.2171949Z 
2026-12-23T06:13:38.2172108Z     Error: API-STATUS
2026-12-23T06:13:38.2172340Z 
2026-12-23T06:13:38.2172653Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T06:13:38.2173092Z 
2026-12-23T06:13:38.2173239Z     Expected: 404
2026-12-23T06:13:38.2173593Z     Received: 403
2026-12-23T06:13:38.2173795Z 
2026-12-23T06:13:38.2174115Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T06:13:38.2174580Z       24 |         }
2026-12-23T06:13:38.2175124Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T06:13:38.2175760Z          |                                          ^
2026-12-23T06:13:38.2176732Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T06:13:38.2177579Z       27 |         const headers = r.headers();
2026-12-23T06:13:38.2178252Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T06:13:38.2179292Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-M9ptxo/tests/api.spec.ts:25:42
2026-12-23T06:13:38.2179978Z 
2026-12-23T06:13:38.2180910Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T06:13:38.2181591Z 
2026-12-23T06:13:38.2182475Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:13:38.2183404Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T06:13:38.2183830Z     Usage:
2026-12-23T06:13:38.2183947Z 
2026-12-23T06:13:38.2184409Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T06:13:38.2184848Z 
2026-12-23T06:13:38.2185190Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:13:38.2185478Z 
2026-12-23T06:13:38.2185877Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T06:13:38.2186244Z 
2026-12-23T06:13:38.2186376Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T06:13:38.2186544Z 
2026-12-23T06:13:38.2186705Z     expect(received).toHaveLength(expected)
2026-12-23T06:13:38.2186916Z 
2026-12-23T06:13:38.2187010Z     Expected length: 1
2026-12-23T06:13:38.2187244Z     Received length: 2
2026-12-23T06:13:38.2187672Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T06:13:38.2188023Z 
2026-12-23T06:13:38.2188156Z       40 |         const body=await r.json();
2026-12-23T06:13:38.2188568Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T06:13:38.2189086Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T06:13:38.2189541Z          |                                                   ^
2026-12-23T06:13:38.2190265Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T06:13:38.2190859Z       44 |       });
2026-12-23T06:13:38.2191071Z       45 |     }
2026-12-23T06:13:38.2191582Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-M9ptxo/tests/sandbox.spec.ts:42:51
2026-12-23T06:13:38.2192343Z 
2026-12-23T06:13:38.2192781Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T06:13:38.2193568Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T06:13:38.2194313Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:13:38.2194613Z 
2026-12-23T06:13:38.2194991Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T06:13:38.2195697Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T06:13:38.2196394Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:13:38.2196680Z 
2026-12-23T06:13:38.2197354Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T06:13:38.2197813Z 
2026-12-23T06:13:38.2198221Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:13:38.2199061Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T06:13:38.2199509Z     Usage:
2026-12-23T06:13:38.2199622Z 
2026-12-23T06:13:38.2200118Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T06:13:38.2200585Z 
2026-12-23T06:13:38.2200980Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:13:38.2201271Z 
2026-12-23T06:13:38.2201949Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T06:13:38.2202357Z 
2026-12-23T06:13:38.2202488Z     Error: CRM-RECEIPT-MISSING
2026-12-23T06:13:38.2202668Z 
2026-12-23T06:13:38.2202864Z     expect(received).toEqual(expected) // deep equality
2026-12-23T06:13:38.2203097Z 
2026-12-23T06:13:38.2203197Z     - Expected  - 6
2026-12-23T06:13:38.2203421Z     + Received  + 1
2026-12-23T06:13:38.2203552Z 
2026-12-23T06:13:38.2203656Z     - Array [
2026-12-23T06:13:38.2203855Z     -   Object {
2026-12-23T06:13:38.2204105Z     -     "email": "qa@example.invalid",
2026-12-23T06:13:38.2204452Z     -     "message": "Synthetic QA fixture message",
2026-12-23T06:13:38.2204743Z     -   },
2026-12-23T06:13:38.2204994Z     - ]
2026-12-23T06:13:38.2205191Z     + Array []
2026-12-23T06:13:38.2205306Z 
2026-12-23T06:13:38.2205503Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T06:13:38.2205874Z       72 |       const body=await r.json();
2026-12-23T06:13:38.2206538Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T06:13:38.2207179Z          |                                                   ^
2026-12-23T06:13:38.2207471Z       74 |     });
2026-12-23T06:13:38.2207678Z       75 |   });
2026-12-23T06:13:38.2207875Z       76 | }
2026-12-23T06:13:38.2208360Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-M9ptxo/tests/sandbox.spec.ts:73:51
2026-12-23T06:13:38.2208783Z 
2026-12-23T06:13:38.2209204Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T06:13:38.2209944Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T06:13:38.2210662Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:13:38.2210951Z 
2026-12-23T06:13:38.2211326Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T06:13:38.2212183Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T06:13:38.2212880Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:13:38.2213161Z 
2026-12-23T06:13:38.2213588Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T06:13:38.2214170Z 
2026-12-23T06:13:38.2214559Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:13:38.2215237Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T06:13:38.2215646Z     Usage:
2026-12-23T06:13:38.2215763Z 
2026-12-23T06:13:38.2216226Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T06:13:38.2216655Z 
2026-12-23T06:13:38.2216995Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:13:38.2217280Z 
2026-12-23T06:13:38.2217359Z   8 failed
2026-12-23T06:13:38.2217858Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T06:13:38.2218715Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T06:13:38.2219446Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T06:13:38.2220176Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T06:13:38.2220896Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T06:13:38.2221782Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T06:13:38.2222550Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T06:13:38.2223324Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T06:13:38.2223775Z   8 passed (4.8s)
2026-12-23T06:13:38.7868866Z 
2026-12-23T06:13:38.7869593Z Running 16 tests using 2 workers
2026-12-23T06:13:38.7885768Z 
2026-12-23T06:13:39.3645978Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (68ms)
2026-12-23T06:13:39.3688985Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (63ms)
2026-12-23T06:13:39.4026363Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (27ms)
2026-12-23T06:13:39.4351069Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (23ms)
2026-12-23T06:13:39.4517926Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (10ms)
2026-12-23T06:13:39.4660109Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (57ms)
2026-12-23T06:13:39.4762114Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (19ms)
2026-12-23T06:13:39.5007715Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (16ms)
2026-12-23T06:13:39.9764477Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (383ms)
2026-12-23T06:13:40.2372404Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (61ms)
2026-12-23T06:13:40.3773703Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (391ms)
2026-12-23T06:13:40.7150011Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (393ms)
2026-12-23T06:13:40.8518917Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (468ms)
2026-12-23T06:13:41.1845858Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (460ms)
2026-12-23T06:13:41.2868203Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (427ms)
2026-12-23T06:13:41.4865167Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (295ms)
2026-12-23T06:13:41.5518901Z 
2026-12-23T06:13:41.5523762Z 
2026-12-23T06:13:41.5531512Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T06:13:41.5532398Z 
2026-12-23T06:13:41.5532578Z     Error: API-VALUE items
2026-12-23T06:13:41.5532856Z 
2026-12-23T06:13:41.5533156Z     expect(received).toEqual(expected) // deep equality
2026-12-23T06:13:41.5533513Z 
2026-12-23T06:13:41.5533625Z     - Expected  - 1
2026-12-23T06:13:41.5533856Z     + Received  + 1
2026-12-23T06:13:41.5533989Z 
2026-12-23T06:13:41.5534082Z       Array [
2026-12-23T06:13:41.5534289Z         Object {
2026-12-23T06:13:41.5534506Z           "page": 2,
2026-12-23T06:13:41.5534733Z     -     "sku": "T44",
2026-12-23T06:13:41.5534956Z     +     "sku": "T43",
2026-12-23T06:13:41.5535355Z         },
2026-12-23T06:13:41.5535659Z       ]
2026-12-23T06:13:41.5535811Z 
2026-12-23T06:13:41.5535999Z       38 |             const value=field(body,check.path);
2026-12-23T06:13:41.5536885Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T06:13:41.5537812Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T06:13:41.5538444Z          |                                                                                             ^
2026-12-23T06:13:41.5538786Z       41 |           }
2026-12-23T06:13:41.5539007Z       42 |         }
2026-12-23T06:13:41.5539837Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T06:13:41.5541000Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-M9ptxo/tests/api.spec.ts:40:93
2026-12-23T06:13:41.5542818Z 
2026-12-23T06:13:41.5543645Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T06:13:41.5544169Z 
2026-12-23T06:13:41.5544595Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T06:13:41.5545311Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:13:41.5545734Z     Usage:
2026-12-23T06:13:41.5545853Z 
2026-12-23T06:13:41.5546327Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T06:13:41.5546762Z 
2026-12-23T06:13:41.5547109Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T06:13:41.5547400Z 
2026-12-23T06:13:41.5547502Z   1 failed
2026-12-23T06:13:41.5548001Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T06:13:41.5548443Z   15 passed (2.8s)
2026-12-23T06:13:41.5677496Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T06:13:41.5817973Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T06:13:41.5818493Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T06:13:41.5854502Z shell: /usr/bin/bash -e {0}
2026-12-23T06:13:41.5854757Z ##[endgroup]
2026-12-23T06:13:41.6300038Z TAP version 13
2026-12-23T06:13:41.6713962Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T06:13:41.6718240Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T06:13:41.6719032Z   ---
2026-12-23T06:13:41.6719429Z   duration_ms: 1.114636
2026-12-23T06:13:41.6719878Z   type: 'test'
2026-12-23T06:13:41.6720249Z   ...
2026-12-23T06:13:41.6723982Z # Subtest: API-VALUE price
2026-12-23T06:13:41.6725781Z ok 2 - API-VALUE price
2026-12-23T06:13:41.6726512Z   ---
2026-12-23T06:13:41.6726895Z   duration_ms: 0.376909
2026-12-23T06:13:41.6727341Z   type: 'test'
2026-12-23T06:13:41.6727706Z   ...
2026-12-23T06:13:41.6728113Z # Subtest: ECONNREFUSED
2026-12-23T06:13:41.6730210Z ok 3 - ECONNREFUSED
2026-12-23T06:13:41.6731147Z   ---
2026-12-23T06:13:41.6731534Z   duration_ms: 0.116566
2026-12-23T06:13:41.6732267Z   type: 'test'
2026-12-23T06:13:41.6732639Z   ...
2026-12-23T06:13:41.6733117Z # Subtest: strict mode violation
2026-12-23T06:13:41.6738230Z ok 4 - strict mode violation
2026-12-23T06:13:41.6738915Z   ---
2026-12-23T06:13:41.6739466Z   duration_ms: 0.77172
2026-12-23T06:13:41.6740082Z   type: 'test'
2026-12-23T06:13:41.6740664Z   ...
2026-12-23T06:13:41.6741234Z # Subtest: arbitrary failure
2026-12-23T06:13:41.6742222Z ok 5 - arbitrary failure
2026-12-23T06:13:41.6742914Z   ---
2026-12-23T06:13:41.6743514Z   duration_ms: 0.292632
2026-12-23T06:13:41.6744166Z   type: 'test'
2026-12-23T06:13:41.6744772Z   ...
2026-12-23T06:13:41.6745496Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T06:13:41.6746329Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T06:13:41.6746971Z   ---
2026-12-23T06:13:41.6747454Z   duration_ms: 0.194209
2026-12-23T06:13:41.6747988Z   type: 'test'
2026-12-23T06:13:41.6748475Z   ...
2026-12-23T06:13:41.6749456Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T06:13:41.6750948Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T06:13:41.6752196Z   ---
2026-12-23T06:13:41.6752821Z   duration_ms: 1.021904
2026-12-23T06:13:41.6753474Z   type: 'test'
2026-12-23T06:13:41.6754051Z   ...
2026-12-23T06:13:41.6834311Z 1..7
2026-12-23T06:13:41.6834707Z # tests 7
2026-12-23T06:13:41.6835077Z # suites 0
2026-12-23T06:13:41.6835654Z # pass 7
2026-12-23T06:13:41.6836230Z # fail 0
2026-12-23T06:13:41.6836843Z # cancelled 0
2026-12-23T06:13:41.6837311Z # skipped 0
2026-12-23T06:13:41.6837884Z # todo 0
2026-12-23T06:13:41.6838379Z # duration_ms 65.108946
2026-12-23T06:13:41.6916377Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T06:13:41.6916924Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T06:13:41.6953036Z shell: /usr/bin/bash -e {0}
2026-12-23T06:13:41.6953302Z ##[endgroup]
2026-12-23T06:13:41.7401775Z TAP version 13
2026-12-23T06:13:42.3398241Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T06:13:42.3406665Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T06:13:42.3407754Z   ---
2026-12-23T06:13:42.3408143Z   duration_ms: 187.483496
2026-12-23T06:13:42.3408571Z   type: 'test'
2026-12-23T06:13:42.3408919Z   ...
2026-12-23T06:13:42.4824415Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T06:13:42.4829431Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T06:13:42.4830307Z   ---
2026-12-23T06:13:42.4830776Z   duration_ms: 142.887609
2026-12-23T06:13:42.4831286Z   type: 'test'
2026-12-23T06:13:42.4831940Z   ...
2026-12-23T06:13:42.6456814Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T06:13:42.6463064Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T06:13:42.6466480Z   ---
2026-12-23T06:13:42.6467149Z   duration_ms: 163.141008
2026-12-23T06:13:42.6467794Z   type: 'test'
2026-12-23T06:13:42.6468556Z   ...
2026-12-23T06:13:42.7807834Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T06:13:42.7809946Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T06:13:42.7811077Z   ---
2026-12-23T06:13:42.7811580Z   duration_ms: 135.297128
2026-12-23T06:13:42.7812171Z   type: 'test'
2026-12-23T06:13:42.7812508Z   ...
2026-12-23T06:13:42.9153009Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T06:13:42.9154427Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T06:13:42.9154831Z   ---
2026-12-23T06:13:42.9155288Z   duration_ms: 134.792656
2026-12-23T06:13:42.9155723Z   type: 'test'
2026-12-23T06:13:42.9156101Z   ...
2026-12-23T06:13:42.9375267Z 1..5
2026-12-23T06:13:42.9375664Z # tests 5
2026-12-23T06:13:42.9376034Z # suites 0
2026-12-23T06:13:42.9376578Z # pass 5
2026-12-23T06:13:42.9377138Z # fail 0
2026-12-23T06:13:42.9377691Z # cancelled 0
2026-12-23T06:13:42.9378349Z # skipped 0
2026-12-23T06:13:42.9378765Z # todo 0
2026-12-23T06:13:42.9379285Z # duration_ms 1209.163142
2026-12-23T06:13:42.9470851Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T06:13:42.9472155Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T06:13:42.9523347Z shell: /usr/bin/bash -e {0}
2026-12-23T06:13:42.9523622Z ##[endgroup]
2026-12-23T06:13:42.9990820Z TAP version 13
2026-12-23T06:13:43.4187158Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T06:13:43.4198188Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T06:13:43.4221873Z   ---
2026-12-23T06:13:43.4222257Z   duration_ms: 1.626816
2026-12-23T06:13:43.4222660Z   type: 'test'
2026-12-23T06:13:43.4223007Z   ...
2026-12-23T06:13:43.4223449Z # Subtest: rejects foreign run and site
2026-12-23T06:13:43.4224024Z ok 2 - rejects foreign run and site
2026-12-23T06:13:43.4224468Z   ---
2026-12-23T06:13:43.4224796Z   duration_ms: 0.336133
2026-12-23T06:13:43.4225180Z   type: 'test'
2026-12-23T06:13:43.4225521Z   ...
2026-12-23T06:13:43.4225950Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T06:13:43.4226463Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T06:13:43.4226797Z   ---
2026-12-23T06:13:43.4226997Z   duration_ms: 0.239154
2026-12-23T06:13:43.4227228Z   type: 'test'
2026-12-23T06:13:43.4227421Z   ...
2026-12-23T06:13:43.7236739Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T06:13:43.7237875Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T06:13:43.7238476Z   ---
2026-12-23T06:13:43.7238717Z   duration_ms: 314.259115
2026-12-23T06:13:43.7238970Z   type: 'test'
2026-12-23T06:13:43.7239170Z   ...
2026-12-23T06:13:43.7434255Z 1..4
2026-12-23T06:13:43.7434910Z # tests 4
2026-12-23T06:13:43.7435542Z # suites 0
2026-12-23T06:13:43.7436184Z # pass 4
2026-12-23T06:13:43.7436772Z # fail 0
2026-12-23T06:13:43.7437452Z # cancelled 0
2026-12-23T06:13:43.7437987Z # skipped 0
2026-12-23T06:13:43.7438645Z # todo 0
2026-12-23T06:13:43.7439328Z # duration_ms 756.355357
2026-12-23T06:13:43.7527488Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T06:13:43.7528097Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T06:13:43.7564572Z shell: /usr/bin/bash -e {0}
2026-12-23T06:13:43.7565052Z ##[endgroup]
2026-12-23T06:13:43.8034710Z TAP version 13
2026-12-23T06:13:44.8368134Z # Subtest: Chromium axe and keyboard clean
2026-12-23T06:13:44.8392431Z ok 1 - Chromium axe and keyboard clean
2026-12-23T06:13:44.8392906Z   ---
2026-12-23T06:13:44.8393147Z   duration_ms: 537.649324
2026-12-23T06:13:44.8393415Z   type: 'test'
2026-12-23T06:13:44.8393633Z   ...
2026-12-23T06:13:45.3093082Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T06:13:45.3094568Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T06:13:45.3095369Z   ---
2026-12-23T06:13:45.3095774Z   duration_ms: 472.755482
2026-12-23T06:13:45.3096233Z   type: 'test'
2026-12-23T06:13:45.3096611Z   ...
2026-12-23T06:13:45.3326520Z 1..2
2026-12-23T06:13:45.3327761Z # tests 2
2026-12-23T06:13:45.3328607Z # suites 0
2026-12-23T06:13:45.3329319Z # pass 2
2026-12-23T06:13:45.3329980Z # fail 0
2026-12-23T06:13:45.3331470Z # cancelled 0
2026-12-23T06:13:45.3332206Z # skipped 0
2026-12-23T06:13:45.3332876Z # todo 0
2026-12-23T06:13:45.3333555Z # duration_ms 1540.856053
2026-12-23T06:13:45.3413791Z ##[group]Run node --test scripts/check-competitive-performance.test.mjs
2026-12-23T06:13:45.3414353Z [36;1mnode --test scripts/check-competitive-performance.test.mjs[0m
2026-12-23T06:13:45.3450097Z shell: /usr/bin/bash -e {0}
2026-12-23T06:13:45.3450363Z ##[endgroup]
2026-12-23T06:13:45.3905610Z TAP version 13
2026-12-23T06:13:45.8203114Z # Subtest: lab median rejects invalid samples and detects regression
2026-12-23T06:13:45.8232709Z ok 1 - lab median rejects invalid samples and detects regression
2026-12-23T06:13:45.8261088Z   ---
2026-12-23T06:13:45.8261517Z   duration_ms: 1.644367
2026-12-23T06:13:45.8262177Z   type: 'test'
2026-12-23T06:13:45.8262610Z   ...
2026-12-23T06:13:46.9690507Z # Subtest: Chromium controlled latency on loopback fixture
2026-12-23T06:13:46.9692146Z ok 2 - Chromium controlled latency on loopback fixture
2026-12-23T06:13:46.9693021Z   ---
2026-12-23T06:13:46.9693429Z   duration_ms: 1166.948801
2026-12-23T06:13:46.9693861Z   type: 'test'
2026-12-23T06:13:46.9906655Z   ...
2026-12-23T06:13:46.9906999Z 1..2
2026-12-23T06:13:46.9907791Z # tests 2
2026-12-23T06:13:46.9908631Z # suites 0
2026-12-23T06:13:46.9909374Z # pass 2
2026-12-23T06:13:46.9910012Z # fail 0
2026-12-23T06:13:46.9911344Z # cancelled 0
2026-12-23T06:13:46.9912239Z # skipped 0
2026-12-23T06:13:46.9912989Z # todo 0
2026-12-23T06:13:46.9913584Z # duration_ms 1611.941589
2026-12-23T06:13:47.0011181Z ##[group]Run node --test scripts/check-competitive-visual.test.mjs
2026-12-23T06:13:47.0012252Z [36;1mnode --test scripts/check-competitive-visual.test.mjs[0m
2026-12-23T06:13:47.0050298Z shell: /usr/bin/bash -e {0}
2026-12-23T06:13:47.0050565Z ##[endgroup]
2026-12-23T06:13:47.0502212Z TAP version 13
2026-12-23T06:13:48.0223384Z # Subtest: guarded visual desktop
2026-12-23T06:13:48.0233657Z ok 1 - guarded visual desktop
2026-12-23T06:13:48.0235614Z   ---
2026-12-23T06:13:48.0236099Z   duration_ms: 549.892369
2026-12-23T06:13:48.0236793Z   type: 'test'
2026-12-23T06:13:48.0237100Z   ...
2026-12-23T06:13:48.4258039Z # Subtest: guarded visual mobile
2026-12-23T06:13:48.4259852Z ok 2 - guarded visual mobile
2026-12-23T06:13:48.4260748Z   ---
2026-12-23T06:13:48.4261270Z   duration_ms: 404.951637
2026-12-23T06:13:48.4261950Z   type: 'test'
2026-12-23T06:13:48.4262311Z   ...
2026-12-23T06:13:48.4452009Z 1..2
2026-12-23T06:13:48.4453929Z # tests 2
2026-12-23T06:13:48.4454706Z # suites 0
2026-12-23T06:13:48.4455584Z # pass 2
2026-12-23T06:13:48.4456220Z # fail 0
2026-12-23T06:13:48.4457854Z # cancelled 0
2026-12-23T06:13:48.4458419Z # skipped 0
2026-12-23T06:13:48.4459025Z # todo 0
2026-12-23T06:13:48.4459827Z # duration_ms 1406.745142
2026-12-23T06:13:48.4542862Z ##[group]Run node --test scripts/check-competitive-localization.test.mjs
2026-12-23T06:13:48.4543453Z [36;1mnode --test scripts/check-competitive-localization.test.mjs[0m
2026-12-23T06:13:48.4579878Z shell: /usr/bin/bash -e {0}
2026-12-23T06:13:48.4580139Z ##[endgroup]
2026-12-23T06:13:48.5033512Z TAP version 13
2026-12-23T06:13:49.1153276Z # Subtest: localization el-GR
2026-12-23T06:13:49.1160772Z ok 1 - localization el-GR
2026-12-23T06:13:49.1161555Z   ---
2026-12-23T06:13:49.1162154Z   duration_ms: 204.953523
2026-12-23T06:13:49.1162568Z   type: 'test'
2026-12-23T06:13:49.1162806Z   ...
2026-12-23T06:13:49.2531456Z # Subtest: localization en-US
2026-12-23T06:13:49.2532192Z ok 2 - localization en-US
2026-12-23T06:13:49.2532595Z   ---
2026-12-23T06:13:49.2532862Z   duration_ms: 137.748768
2026-12-23T06:13:49.2533118Z   type: 'test'
2026-12-23T06:13:49.2533319Z   ...
2026-12-23T06:13:49.4137707Z # Subtest: localization it-IT
2026-12-23T06:13:49.4144057Z ok 3 - localization it-IT
2026-12-23T06:13:49.4144997Z   ---
2026-12-23T06:13:49.4145500Z   duration_ms: 161.672968
2026-12-23T06:13:49.4146070Z   type: 'test'
2026-12-23T06:13:49.4146512Z   ...
2026-12-23T06:13:49.5560526Z # Subtest: localization ar-SA
2026-12-23T06:13:49.5561563Z ok 4 - localization ar-SA
2026-12-23T06:13:49.5562593Z   ---
2026-12-23T06:13:49.5562985Z   duration_ms: 141.929091
2026-12-23T06:13:49.5563439Z   type: 'test'
2026-12-23T06:13:49.5563817Z   ...
2026-12-23T06:13:49.5748102Z 1..4
2026-12-23T06:13:49.5749122Z # tests 4
2026-12-23T06:13:49.5749711Z # suites 0
2026-12-23T06:13:49.5750344Z # pass 4
2026-12-23T06:13:49.5750974Z # fail 0
2026-12-23T06:13:49.5751560Z # cancelled 0
2026-12-23T06:13:49.5752417Z # skipped 0
2026-12-23T06:13:49.5753031Z # todo 0
2026-12-23T06:13:49.5753682Z # duration_ms 1083.376557
2026-12-23T06:13:49.5887579Z Post job cleanup.
2026-12-23T06:13:49.7099658Z (node:10763) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T06:13:49.7100488Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T06:13:49.7256125Z Post job cleanup.
2026-12-23T06:13:49.8189592Z [command]/usr/bin/git version
2026-12-23T06:13:49.8239297Z git version 2.56.1
2026-12-23T06:13:49.8286304Z Temporarily overriding HOME='/home/runner/work/_temp/68d01395-2e40-4ba4-9a37-44b4e53a7da7' before making global git config changes
2026-12-23T06:13:49.8290304Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T06:13:49.8294150Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T06:13:49.8336550Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T06:13:49.8376383Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T06:13:49.8686849Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T06:13:49.8725657Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T06:13:49.9121855Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T06:13:49.9174694Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T06:13:49.9707295Z Cleaning up orphan processes
2026-12-23T06:13:50.0100100Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
