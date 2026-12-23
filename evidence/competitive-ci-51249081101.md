2026-12-23T04:40:42.5429010Z Current runner version: '2.338.2'
2026-12-23T04:40:42.5453812Z ##[group]Runner Image Provisioner
2026-12-23T04:40:42.5454711Z Hosted Compute Agent
2026-12-23T04:40:42.5455376Z Version: 20261207.648
2026-12-23T04:40:42.5456007Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T04:40:42.5456718Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T04:40:42.5457475Z Worker ID: {436af7ae-ed70-454b-8dea-17f98fab7858}
2026-12-23T04:40:42.5458237Z Region: westcentralus
2026-12-23T04:40:42.5458840Z Cloud: Azure
2026-12-23T04:40:42.5459431Z ##[endgroup]
2026-12-23T04:40:42.5461055Z ##[group]Operating System
2026-12-23T04:40:42.5461801Z Ubuntu
2026-12-23T04:40:42.5462354Z 26.04.1
2026-12-23T04:40:42.5462897Z LTS
2026-12-23T04:40:42.5463423Z ##[endgroup]
2026-12-23T04:40:42.5463971Z ##[group]Runner Image
2026-12-23T04:40:42.5464612Z Image: ubuntu-26.04
2026-12-23T04:40:42.5465202Z Version: 20261214.36.1
2026-12-23T04:40:42.5466852Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T04:40:42.5468394Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T04:40:42.5469406Z ##[endgroup]
2026-12-23T04:40:42.5470714Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T04:40:42.5472841Z Contents: read
2026-12-23T04:40:42.5473478Z Metadata: read
2026-12-23T04:40:42.5474091Z ##[endgroup]
2026-12-23T04:40:42.5476168Z Secret source: Actions
2026-12-23T04:40:42.5477056Z Cache mode: write
2026-12-23T04:40:42.5477842Z Prepare workflow directory
2026-12-23T04:40:42.5866822Z Prepare all required actions
2026-12-23T04:40:42.5933901Z Getting action download info
2026-12-23T04:40:42.9608685Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T04:40:43.0670610Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T04:40:43.1336918Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T04:40:43.3284977Z Complete job name: dashboard
2026-12-23T04:40:43.4312979Z ##[group]Run actions/checkout@v4
2026-12-23T04:40:43.4313959Z with:
2026-12-23T04:40:43.4314456Z   persist-credentials: false
2026-12-23T04:40:43.4315065Z   repository: babis96/QA-Workstation-
2026-12-23T04:40:43.4319172Z   token: ***
2026-12-23T04:40:43.4319652Z   ssh-strict: true
2026-12-23T04:40:43.4320325Z   ssh-user: git
2026-12-23T04:40:43.4320790Z   clean: true
2026-12-23T04:40:43.4321287Z   sparse-checkout-cone-mode: true
2026-12-23T04:40:43.4321871Z   fetch-depth: 1
2026-12-23T04:40:43.4322358Z   fetch-tags: false
2026-12-23T04:40:43.4322861Z   show-progress: true
2026-12-23T04:40:43.4323355Z   lfs: false
2026-12-23T04:40:43.4323806Z   submodules: false
2026-12-23T04:40:43.4324298Z   set-safe-directory: true
2026-12-23T04:40:43.4324858Z   allow-unsafe-pr-checkout: false
2026-12-23T04:40:43.4325706Z ##[endgroup]
2026-12-23T04:40:43.5425246Z Syncing repository: babis96/QA-Workstation-
2026-12-23T04:40:43.5427990Z ##[group]Getting Git version info
2026-12-23T04:40:43.5429467Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:40:43.5431671Z [command]/usr/bin/git version
2026-12-23T04:40:43.5432630Z git version 2.56.1
2026-12-23T04:40:43.5450854Z ##[endgroup]
2026-12-23T04:40:43.5465312Z Temporarily overriding HOME='/home/runner/work/_temp/adeae6d1-d322-49fa-8410-7ba87f39b089' before making global git config changes
2026-12-23T04:40:43.5468048Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:40:43.5470862Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:40:43.5539227Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:40:43.5543151Z ##[group]Initializing the repository
2026-12-23T04:40:43.5548172Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:40:43.5675386Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T04:40:43.5678194Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T04:40:43.5680381Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T04:40:43.5682152Z hint: call:
2026-12-23T04:40:43.5683130Z hint:
2026-12-23T04:40:43.5684300Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T04:40:43.5685711Z hint:
2026-12-23T04:40:43.5687401Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T04:40:43.5689960Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T04:40:43.5693743Z hint:
2026-12-23T04:40:43.5694835Z hint: 	git branch -m <name>
2026-12-23T04:40:43.5695977Z hint:
2026-12-23T04:40:43.5698058Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T04:40:43.5711816Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T04:40:43.5724320Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T04:40:43.5804962Z ##[endgroup]
2026-12-23T04:40:43.5807060Z ##[group]Disabling automatic garbage collection
2026-12-23T04:40:43.5815138Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T04:40:43.5882315Z ##[endgroup]
2026-12-23T04:40:43.5883737Z ##[group]Setting up auth
2026-12-23T04:40:43.5884922Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:40:43.5972641Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:40:43.6509394Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:40:43.6549219Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:40:43.6816854Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:40:43.6851435Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:40:43.7120867Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T04:40:43.7161088Z ##[endgroup]
2026-12-23T04:40:43.7162852Z ##[group]Fetching the repository
2026-12-23T04:40:43.7173058Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +51215a852e4b3e678b92bcc9373e8b06d227b842:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:40:44.1553726Z From https://github.com/babis96/QA-Workstation-
2026-12-23T04:40:44.1555639Z  * [new ref]         51215a852e4b3e678b92bcc9373e8b06d227b842 -> origin/design/qa-competitive-advantage
2026-12-23T04:40:44.1560733Z ##[endgroup]
2026-12-23T04:40:44.1561795Z ##[group]Determining the checkout info
2026-12-23T04:40:44.1564725Z ##[endgroup]
2026-12-23T04:40:44.1572753Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T04:40:44.1637949Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T04:40:44.1671707Z ##[group]Checking out the ref
2026-12-23T04:40:44.1676807Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:40:44.1969324Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T04:40:44.1976943Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T04:40:44.1983899Z ##[endgroup]
2026-12-23T04:40:44.2031739Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T04:40:44.2056791Z 51215a852e4b3e678b92bcc9373e8b06d227b842
2026-12-23T04:40:44.2066555Z ##[group]Removing auth
2026-12-23T04:40:44.2070419Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:40:44.2101230Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:40:44.2372896Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:40:44.2394770Z http.https://github.com/.extraheader
2026-12-23T04:40:44.2434345Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T04:40:44.2466682Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:40:44.2733341Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:40:44.2764359Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:40:44.3024107Z ##[endgroup]
2026-12-23T04:40:44.3393645Z ##[group]Run actions/setup-node@v4
2026-12-23T04:40:44.3394352Z with:
2026-12-23T04:40:44.3394815Z   node-version: 22
2026-12-23T04:40:44.3395331Z   always-auth: false
2026-12-23T04:40:44.3395865Z   check-latest: false
2026-12-23T04:40:44.3400945Z   token: ***
2026-12-23T04:40:44.3401436Z ##[endgroup]
2026-12-23T04:40:44.4856107Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T04:40:44.4861710Z (node:2478) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:40:44.4865370Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:40:44.4868680Z ##[group]Environment details
2026-12-23T04:40:44.9134818Z node: v22.24.0
2026-12-23T04:40:44.9136185Z npm: 10.9.9
2026-12-23T04:40:44.9137351Z yarn: 1.22.22
2026-12-23T04:40:44.9140260Z ##[endgroup]
2026-12-23T04:40:44.9341391Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T04:40:44.9343739Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T04:40:44.9392940Z shell: /usr/bin/bash -e {0}
2026-12-23T04:40:44.9394156Z ##[endgroup]
2026-12-23T04:40:44.9944514Z TAP version 13
2026-12-23T04:40:45.2267050Z # Subtest: missing approval never reports coverage
2026-12-23T04:40:45.2271117Z ok 1 - missing approval never reports coverage
2026-12-23T04:40:45.2273632Z   ---
2026-12-23T04:40:45.2275395Z   duration_ms: 42.746405
2026-12-23T04:40:45.2277420Z   type: 'test'
2026-12-23T04:40:45.2279104Z   ...
2026-12-23T04:40:45.2281524Z # Subtest: approved scope retains missing requirements
2026-12-23T04:40:45.2284675Z ok 2 - approved scope retains missing requirements
2026-12-23T04:40:45.2291374Z   ---
2026-12-23T04:40:45.2293388Z   duration_ms: 39.587192
2026-12-23T04:40:45.2295740Z   type: 'test'
2026-12-23T04:40:45.2297651Z   ...
2026-12-23T04:40:45.2299202Z # Subtest: wrong run fails closed
2026-12-23T04:40:45.2301767Z ok 3 - wrong run fails closed
2026-12-23T04:40:45.2303828Z   ---
2026-12-23T04:40:45.2305133Z   duration_ms: 36.811709
2026-12-23T04:40:45.2306582Z   type: 'test'
2026-12-23T04:40:45.2307845Z   ...
2026-12-23T04:40:45.2309599Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:40:45.2313215Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:40:45.2315502Z   ---
2026-12-23T04:40:45.2317461Z   duration_ms: 38.813346
2026-12-23T04:40:45.2319469Z   type: 'test'
2026-12-23T04:40:45.2321303Z   ...
2026-12-23T04:40:45.2324000Z # Subtest: out of scope fails closed
2026-12-23T04:40:45.2326585Z ok 5 - out of scope fails closed
2026-12-23T04:40:45.2328685Z   ---
2026-12-23T04:40:45.2330543Z   duration_ms: 34.91354
2026-12-23T04:40:45.2332449Z   type: 'test'
2026-12-23T04:40:45.2334275Z   ...
2026-12-23T04:40:45.2376380Z 1..5
2026-12-23T04:40:45.2377999Z # tests 5
2026-12-23T04:40:45.2380306Z # suites 0
2026-12-23T04:40:45.2382002Z # pass 5
2026-12-23T04:40:45.2383655Z # fail 0
2026-12-23T04:40:45.2385290Z # cancelled 0
2026-12-23T04:40:45.2386999Z # skipped 0
2026-12-23T04:40:45.2388638Z # todo 0
2026-12-23T04:40:45.2390608Z # duration_ms 256.48086
2026-12-23T04:40:45.2525818Z ##[group]Run npm ci --ignore-scripts
2026-12-23T04:40:45.2527128Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T04:40:45.2565149Z shell: /usr/bin/bash -e {0}
2026-12-23T04:40:45.2566232Z ##[endgroup]
2026-12-23T04:40:46.2485249Z 
2026-12-23T04:40:46.2487043Z added 5 packages, and audited 6 packages in 934ms
2026-12-23T04:40:46.2494682Z 
2026-12-23T04:40:46.2495602Z found 0 vulnerabilities
2026-12-23T04:40:46.2975383Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T04:40:46.2977361Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T04:40:46.3019057Z shell: /usr/bin/bash -e {0}
2026-12-23T04:40:46.3020341Z ##[endgroup]
2026-12-23T04:40:47.0521472Z Installing dependencies...
2026-12-23T04:40:47.0613787Z Switching to root user to install dependencies...
2026-12-23T04:40:47.1912735Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:40:47.2217830Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T04:40:47.2581102Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T04:40:47.2759190Z Get:8 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T04:40:47.2888189Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T04:40:47.3009457Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T04:40:47.7004744Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T04:40:48.0783292Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T04:40:48.4881530Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T04:40:50.1084368Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T04:40:50.7785577Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T04:40:53.0089532Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T04:40:53.3189973Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T04:40:54.8693207Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T04:40:55.5995069Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T04:40:55.9994903Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T04:40:56.0298746Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T04:40:57.9004120Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T04:40:58.7702431Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T04:41:00.2703885Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T04:41:00.8403783Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T04:41:01.2304658Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T04:41:01.4004784Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T04:41:04.0611477Z Fetched 6229 kB in 14s (436 kB/s)
2026-12-23T04:41:04.7739610Z Reading package lists...
2026-12-23T04:41:04.8012847Z Reading package lists...
2026-12-23T04:41:04.9594114Z Building dependency tree...
2026-12-23T04:41:04.9601470Z Reading state information...
2026-12-23T04:41:04.9939383Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T04:41:04.9940905Z libasound2t64 set to manually installed.
2026-12-23T04:41:04.9941889Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:41:04.9942642Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T04:41:04.9943399Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:41:04.9944085Z libatk1.0-0t64 set to manually installed.
2026-12-23T04:41:04.9944820Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:41:04.9946085Z libatspi2.0-0t64 set to manually installed.
2026-12-23T04:41:04.9946739Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T04:41:04.9947333Z libcairo2 set to manually installed.
2026-12-23T04:41:04.9948001Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T04:41:04.9948685Z libcups2t64 set to manually installed.
2026-12-23T04:41:04.9949357Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T04:41:04.9950152Z libdbus-1-3 set to manually installed.
2026-12-23T04:41:04.9950828Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T04:41:04.9951475Z libdrm2 set to manually installed.
2026-12-23T04:41:04.9952116Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T04:41:04.9952742Z libgbm1 set to manually installed.
2026-12-23T04:41:04.9953404Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T04:41:04.9954061Z libglib2.0-0t64 set to manually installed.
2026-12-23T04:41:04.9954699Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T04:41:04.9955395Z libnspr4 set to manually installed.
2026-12-23T04:41:04.9956047Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T04:41:04.9956669Z libnss3 set to manually installed.
2026-12-23T04:41:04.9957314Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T04:41:04.9957915Z libx11-6 set to manually installed.
2026-12-23T04:41:04.9958504Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T04:41:04.9959147Z libxcb1 set to manually installed.
2026-12-23T04:41:04.9959975Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T04:41:04.9960656Z libxcomposite1 set to manually installed.
2026-12-23T04:41:04.9961291Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T04:41:04.9961883Z libxdamage1 set to manually installed.
2026-12-23T04:41:04.9962505Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T04:41:04.9963105Z libxext6 set to manually installed.
2026-12-23T04:41:04.9963732Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T04:41:04.9964354Z libxfixes3 set to manually installed.
2026-12-23T04:41:04.9964970Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T04:41:04.9965605Z libxkbcommon0 set to manually installed.
2026-12-23T04:41:04.9966254Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T04:41:04.9966869Z libxrandr2 set to manually installed.
2026-12-23T04:41:04.9967494Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T04:41:04.9968287Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T04:41:04.9969120Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T04:41:04.9969929Z libfontconfig1 set to manually installed.
2026-12-23T04:41:04.9970654Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T04:41:04.9971350Z libfreetype6 set to manually installed.
2026-12-23T04:41:04.9972044Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T04:41:04.9972734Z fonts-liberation set to manually installed.
2026-12-23T04:41:05.0485766Z Solving dependencies...
2026-12-23T04:41:05.1309099Z The following additional packages will be installed:
2026-12-23T04:41:05.1314274Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T04:41:05.1320659Z Recommended packages:
2026-12-23T04:41:05.1321348Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T04:41:05.1536243Z The following NEW packages will be installed:
2026-12-23T04:41:05.1536855Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T04:41:05.1542145Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T04:41:05.1542593Z   xfonts-utils
2026-12-23T04:41:05.1546533Z The following packages will be upgraded:
2026-12-23T04:41:05.1550827Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T04:41:05.1752671Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:41:05.1753238Z Need to get 22.2 MB of archives.
2026-12-23T04:41:05.1753691Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T04:41:05.1754225Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:41:05.2014052Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T04:41:05.3826761Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T04:41:28.8761741Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T04:41:29.3979488Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T04:41:42.1065256Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T04:42:14.9384049Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T04:42:15.1262204Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T04:42:15.4201689Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T04:42:16.4740516Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T04:42:18.7390469Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T04:42:19.1672263Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T04:42:21.1153961Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T04:42:22.6382241Z Fetched 22.2 MB in 1min 17s (287 kB/s)
2026-12-23T04:42:22.6655766Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T04:42:22.6981875Z (Reading database ... 
2026-12-23T04:42:22.6982417Z (Reading database ... 5%
2026-12-23T04:42:22.6982933Z (Reading database ... 10%
2026-12-23T04:42:22.6983315Z (Reading database ... 15%
2026-12-23T04:42:22.6983723Z (Reading database ... 20%
2026-12-23T04:42:22.6984086Z (Reading database ... 25%
2026-12-23T04:42:22.6984627Z (Reading database ... 30%
2026-12-23T04:42:22.6985545Z (Reading database ... 35%
2026-12-23T04:42:22.6986155Z (Reading database ... 40%
2026-12-23T04:42:22.6986529Z (Reading database ... 45%
2026-12-23T04:42:22.6986909Z (Reading database ... 50%
2026-12-23T04:42:22.7263092Z (Reading database ... 55%
2026-12-23T04:42:22.7834928Z (Reading database ... 60%
2026-12-23T04:42:22.8231743Z (Reading database ... 65%
2026-12-23T04:42:22.8719184Z (Reading database ... 70%
2026-12-23T04:42:22.9123035Z (Reading database ... 75%
2026-12-23T04:42:22.9643414Z (Reading database ... 80%
2026-12-23T04:42:23.0232949Z (Reading database ... 85%
2026-12-23T04:42:23.0677712Z (Reading database ... 90%
2026-12-23T04:42:23.1356840Z (Reading database ... 95%
2026-12-23T04:42:23.1357491Z (Reading database ... 100%
2026-12-23T04:42:23.1358003Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T04:42:23.1397374Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T04:42:23.1500052Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:42:23.2184688Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T04:42:23.2319660Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T04:42:23.2328974Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:42:23.3140594Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T04:42:23.3276539Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T04:42:23.3291458Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:42:23.3517821Z Selecting previously unselected package fonts-unifont.
2026-12-23T04:42:23.3651358Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T04:42:23.3659253Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:42:23.4734253Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T04:42:23.4869303Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T04:42:23.5010571Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:42:23.6055292Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:42:23.6095876Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:42:23.6483208Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:42:23.6511638Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:42:23.6908891Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:42:23.6934010Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:42:23.7186849Z Selecting previously unselected package xfonts-encodings.
2026-12-23T04:42:23.7319338Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T04:42:23.7327848Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:42:23.7618397Z Selecting previously unselected package xfonts-utils.
2026-12-23T04:42:23.7751569Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T04:42:23.7760476Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:42:23.8153709Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T04:42:23.8284522Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T04:42:23.8293550Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:42:23.8626757Z Selecting previously unselected package xfonts-scalable.
2026-12-23T04:42:23.8758552Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T04:42:23.8767478Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:42:23.9216532Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:42:23.9238960Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:42:23.9385698Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:42:23.9407093Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:42:23.9428894Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:42:23.9473404Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:42:23.9514577Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T04:42:23.9532416Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:42:23.9553733Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:42:23.9574792Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:42:23.9597018Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:42:23.9653052Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:42:24.0095645Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:42:24.0498689Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:42:24.0839562Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:42:24.0867373Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:42:24.0883970Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:42:24.8239971Z 
2026-12-23T04:42:24.8240647Z Running kernel seems to be up-to-date.
2026-12-23T04:42:24.8241124Z 
2026-12-23T04:42:24.8241735Z Restarting services...
2026-12-23T04:42:24.8329894Z 
2026-12-23T04:42:24.8330387Z Service restarts being deferred:
2026-12-23T04:42:24.8334499Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:42:24.8334941Z 
2026-12-23T04:42:24.8335313Z No containers need to be restarted.
2026-12-23T04:42:24.8335656Z 
2026-12-23T04:42:24.8335988Z No user sessions are running outdated binaries.
2026-12-23T04:42:24.8336374Z 
2026-12-23T04:42:24.8336871Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:42:25.6685995Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T04:42:26.0900033Z |                                                                                |   0% of 207.9 MiB
2026-12-23T04:42:26.2932691Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T04:42:26.3918544Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T04:42:26.4749156Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T04:42:26.5552539Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T04:42:26.6305058Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T04:42:26.7004565Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T04:42:26.7711490Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T04:42:26.8440871Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T04:42:26.9193366Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T04:42:26.9934440Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T04:42:29.8968085Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T04:42:29.8987785Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T04:42:30.3408826Z |                                                                                |   0% of 2.2 MiB
2026-12-23T04:42:30.3801648Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T04:42:30.3963350Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T04:42:30.4075815Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T04:42:30.4145800Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T04:42:30.4206636Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T04:42:30.4253997Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T04:42:30.4297651Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T04:42:30.4331870Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T04:42:30.4366508Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T04:42:30.4393027Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T04:42:30.5005190Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T04:42:30.5008691Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T04:42:30.9381325Z |                                                                                |   0% of 131.6 MiB
2026-12-23T04:42:31.1166658Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T04:42:31.1793367Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T04:42:31.2460557Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T04:42:31.2958456Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T04:42:31.3491597Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T04:42:31.3923447Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T04:42:31.4373707Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T04:42:31.4901476Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T04:42:31.5496660Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T04:42:31.6015381Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T04:42:34.0306426Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T04:42:34.0549670Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T04:42:34.0550438Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T04:42:34.0587720Z shell: /usr/bin/bash -e {0}
2026-12-23T04:42:34.0587993Z ##[endgroup]
2026-12-23T04:42:34.0835112Z Reading package lists...
2026-12-23T04:42:34.2530026Z Building dependency tree...
2026-12-23T04:42:34.2537341Z Reading state information...
2026-12-23T04:42:34.3478406Z Solving dependencies...
2026-12-23T04:42:34.4413290Z The following additional packages will be installed:
2026-12-23T04:42:34.4419996Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T04:42:34.4428751Z Suggested packages:
2026-12-23T04:42:34.4429582Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T04:42:34.4430658Z   fonts-arphic-uming fonts-nanum
2026-12-23T04:42:34.4618846Z The following NEW packages will be installed:
2026-12-23T04:42:34.4625163Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T04:42:34.4857656Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:42:34.4858282Z Need to get 3607 kB of archives.
2026-12-23T04:42:34.4858746Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T04:42:34.4859269Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:42:34.5981972Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T04:43:06.2085265Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T04:43:08.0370122Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T04:43:25.6067586Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T04:43:28.8572430Z Fetched 3607 kB in 54s (66.6 kB/s)
2026-12-23T04:43:28.8782260Z Selecting previously unselected package poppler-data.
2026-12-23T04:43:28.8836842Z (Reading database ... 
2026-12-23T04:43:28.8837511Z (Reading database ... 5%
2026-12-23T04:43:28.8837997Z (Reading database ... 10%
2026-12-23T04:43:28.8838485Z (Reading database ... 15%
2026-12-23T04:43:28.8838884Z (Reading database ... 20%
2026-12-23T04:43:28.8839346Z (Reading database ... 25%
2026-12-23T04:43:28.8839959Z (Reading database ... 30%
2026-12-23T04:43:28.8840403Z (Reading database ... 35%
2026-12-23T04:43:28.8840838Z (Reading database ... 40%
2026-12-23T04:43:28.8841268Z (Reading database ... 45%
2026-12-23T04:43:28.8841692Z (Reading database ... 50%
2026-12-23T04:43:28.8863312Z (Reading database ... 55%
2026-12-23T04:43:28.9012271Z (Reading database ... 60%
2026-12-23T04:43:28.9042030Z (Reading database ... 65%
2026-12-23T04:43:28.9068044Z (Reading database ... 70%
2026-12-23T04:43:28.9095496Z (Reading database ... 75%
2026-12-23T04:43:28.9160935Z (Reading database ... 80%
2026-12-23T04:43:28.9317349Z (Reading database ... 85%
2026-12-23T04:43:28.9524568Z (Reading database ... 90%
2026-12-23T04:43:28.9614724Z (Reading database ... 95%
2026-12-23T04:43:28.9615324Z (Reading database ... 100%
2026-12-23T04:43:28.9616135Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T04:43:28.9656540Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T04:43:28.9666529Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T04:43:29.0914350Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T04:43:29.1057305Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T04:43:29.1073277Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:43:29.1396582Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T04:43:29.1534665Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:43:29.1544034Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:43:29.1990809Z Selecting previously unselected package poppler-utils.
2026-12-23T04:43:29.2164987Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:43:29.2172593Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:43:29.2819639Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:43:29.2861921Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T04:43:29.2940063Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:43:29.2964005Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:43:29.2994336Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:43:29.3123299Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:43:29.3145564Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:43:29.3165074Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:43:29.9143759Z 
2026-12-23T04:43:29.9144485Z Running kernel seems to be up-to-date.
2026-12-23T04:43:29.9144992Z 
2026-12-23T04:43:29.9145435Z Restarting services...
2026-12-23T04:43:29.9231692Z 
2026-12-23T04:43:29.9232309Z Service restarts being deferred:
2026-12-23T04:43:29.9232991Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:43:29.9233403Z 
2026-12-23T04:43:29.9233661Z No containers need to be restarted.
2026-12-23T04:43:29.9233991Z 
2026-12-23T04:43:29.9234310Z No user sessions are running outdated binaries.
2026-12-23T04:43:29.9234690Z 
2026-12-23T04:43:29.9235197Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:43:30.9717717Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T04:43:30.9718377Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T04:43:30.9754891Z shell: /usr/bin/bash -e {0}
2026-12-23T04:43:30.9755156Z env:
2026-12-23T04:43:30.9755443Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T04:43:30.9755801Z ##[endgroup]
2026-12-23T04:43:31.0229170Z TAP version 13
2026-12-23T04:43:31.8123372Z # Subtest: Chromium renders approved coverage
2026-12-23T04:43:31.8137818Z ok 1 - Chromium renders approved coverage
2026-12-23T04:43:31.8138338Z   ---
2026-12-23T04:43:31.8138683Z   duration_ms: 325.815936
2026-12-23T04:43:31.8139079Z   type: 'test'
2026-12-23T04:43:31.8139398Z   ...
2026-12-23T04:43:32.1318692Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:43:32.1320969Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:43:32.1322224Z   ---
2026-12-23T04:43:32.1322697Z   duration_ms: 243.836551
2026-12-23T04:43:32.1323164Z   type: 'test'
2026-12-23T04:43:32.1323551Z   ...
2026-12-23T04:43:32.1326149Z # Subtest: financial report rejects foreign site
2026-12-23T04:43:32.1328781Z ok 3 - financial report rejects foreign site
2026-12-23T04:43:32.1331497Z   ---
2026-12-23T04:43:32.1331743Z   duration_ms: 40.961095
2026-12-23T04:43:32.1332011Z   type: 'test'
2026-12-23T04:43:32.1332223Z   ...
2026-12-23T04:43:34.0324880Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T04:43:34.0325995Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T04:43:34.0326654Z   ---
2026-12-23T04:43:34.0327047Z   duration_ms: 901.533932
2026-12-23T04:43:34.0327490Z   type: 'test'
2026-12-23T04:43:34.0327863Z   ...
2026-12-23T04:43:34.0334550Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:43:34.0337498Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:43:34.0338063Z   ---
2026-12-23T04:43:34.0338289Z   duration_ms: 1073.158787
2026-12-23T04:43:34.0338549Z   type: 'test'
2026-12-23T04:43:34.0339065Z   ...
2026-12-23T04:43:34.0539004Z 1..5
2026-12-23T04:43:34.0539425Z # tests 5
2026-12-23T04:43:34.0540028Z # suites 0
2026-12-23T04:43:34.0540427Z # pass 5
2026-12-23T04:43:34.0540786Z # fail 0
2026-12-23T04:43:34.0541368Z # cancelled 0
2026-12-23T04:43:34.0541987Z # skipped 0
2026-12-23T04:43:34.0542426Z # todo 0
2026-12-23T04:43:34.0542992Z # duration_ms 3043.086873
2026-12-23T04:43:34.0666549Z ##[group]Run actions/upload-artifact@v4
2026-12-23T04:43:34.0666870Z with:
2026-12-23T04:43:34.0667110Z   name: synthetic-financial-visual-proof
2026-12-23T04:43:34.0667429Z   path: /tmp/competitive-financial*
2026-12-23T04:43:34.0667704Z   retention-days: 1
2026-12-23T04:43:34.0667935Z   if-no-files-found: error
2026-12-23T04:43:34.0668180Z   compression-level: 6
2026-12-23T04:43:34.0668410Z   overwrite: false
2026-12-23T04:43:34.0668637Z   include-hidden-files: false
2026-12-23T04:43:34.0668894Z ##[endgroup]
2026-12-23T04:43:34.2460255Z (node:3671) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:43:34.2462012Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:43:34.2552117Z With the provided path, there will be 2 files uploaded
2026-12-23T04:43:34.2580814Z Artifact name is valid!
2026-12-23T04:43:34.2610593Z Root directory input is valid!
2026-12-23T04:43:34.5835055Z Beginning upload of artifact content to blob storage
2026-12-23T04:43:34.6092687Z (node:3671) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T04:43:34.9470669Z Uploaded bytes 144881
2026-12-23T04:43:35.0072983Z Finished uploading artifact content to blob storage!
2026-12-23T04:43:35.0074638Z SHA256 digest of uploaded artifact zip is d3a4a0812a1a5067222440c7c83dcb1a780fc3c6ab4dbbabaaff0492e60bd97a
2026-12-23T04:43:35.0076280Z Finalizing artifact upload
2026-12-23T04:43:35.3611959Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17627882965
2026-12-23T04:43:35.3613375Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 144881 bytes. Artifact ID is 17627882965
2026-12-23T04:43:35.3615575Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51249081101/artifacts/17627882965
2026-12-23T04:43:35.3778036Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T04:43:35.3778652Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T04:43:35.3814260Z shell: /usr/bin/bash -e {0}
2026-12-23T04:43:35.3814540Z ##[endgroup]
2026-12-23T04:43:35.4299569Z TAP version 13
2026-12-23T04:43:35.8391751Z # (node:3690) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:43:35.8393570Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:43:37.7592039Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:43:37.7608488Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:43:37.7609256Z   ---
2026-12-23T04:43:37.7609619Z   duration_ms: 1917.809511
2026-12-23T04:43:37.7610245Z   type: 'test'
2026-12-23T04:43:37.7610602Z   ...
2026-12-23T04:43:39.7078581Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:43:39.7080082Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T04:43:39.7080863Z   ---
2026-12-23T04:43:39.7081287Z   duration_ms: 1945.95721
2026-12-23T04:43:39.7081760Z   type: 'test'
2026-12-23T04:43:39.7082159Z   ...
2026-12-23T04:43:39.8631131Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T04:43:39.8634161Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T04:43:39.8634557Z   ---
2026-12-23T04:43:39.8634794Z   duration_ms: 162.155871
2026-12-23T04:43:39.8635072Z   type: 'test'
2026-12-23T04:43:39.8635949Z   ...
2026-12-23T04:43:40.0094524Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T04:43:40.0095493Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T04:43:40.0096021Z   ---
2026-12-23T04:43:40.0111901Z   duration_ms: 146.056439
2026-12-23T04:43:40.0112323Z   type: 'test'
2026-12-23T04:43:40.0112668Z   ...
2026-12-23T04:43:40.1459490Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T04:43:40.1460690Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T04:43:40.1461423Z   ---
2026-12-23T04:43:40.1461932Z   duration_ms: 136.616202
2026-12-23T04:43:40.1462743Z   type: 'test'
2026-12-23T04:43:40.1463243Z   ...
2026-12-23T04:43:40.2740995Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T04:43:40.2742848Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T04:43:40.2743949Z   ---
2026-12-23T04:43:40.2744778Z   duration_ms: 127.908864
2026-12-23T04:43:40.2759503Z   type: 'test'
2026-12-23T04:43:40.2760241Z   ...
2026-12-23T04:43:40.4127765Z # Subtest: Chromium adapter generic unknown
2026-12-23T04:43:40.4132351Z ok 7 - Chromium adapter generic unknown
2026-12-23T04:43:40.4133111Z   ---
2026-12-23T04:43:40.4133644Z   duration_ms: 137.801739
2026-12-23T04:43:40.4134217Z   type: 'test'
2026-12-23T04:43:40.4134704Z   ...
2026-12-23T04:43:40.5516749Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T04:43:40.5517685Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T04:43:40.5518294Z   ---
2026-12-23T04:43:40.5518599Z   duration_ms: 139.336853
2026-12-23T04:43:40.5519050Z   type: 'test'
2026-12-23T04:43:40.5519364Z   ...
2026-12-23T04:43:40.7320726Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T04:43:40.7322935Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T04:43:40.7323607Z   ---
2026-12-23T04:43:40.7323990Z   duration_ms: 180.562433
2026-12-23T04:43:40.7324444Z   type: 'test'
2026-12-23T04:43:40.7324817Z   ...
2026-12-23T04:43:40.9024694Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T04:43:40.9026132Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T04:43:40.9026979Z   ---
2026-12-23T04:43:40.9027465Z   duration_ms: 170.123614
2026-12-23T04:43:40.9028052Z   type: 'test'
2026-12-23T04:43:40.9028538Z   ...
2026-12-23T04:43:41.0745100Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T04:43:41.0746483Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T04:43:41.0747294Z   ---
2026-12-23T04:43:41.0747630Z   duration_ms: 172.219483
2026-12-23T04:43:41.0747910Z   type: 'test'
2026-12-23T04:43:41.0748135Z   ...
2026-12-23T04:43:41.2494944Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T04:43:41.2496015Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T04:43:41.2497000Z   ---
2026-12-23T04:43:41.2497270Z   duration_ms: 175.003555
2026-12-23T04:43:41.2497550Z   type: 'test'
2026-12-23T04:43:41.2497795Z   ...
2026-12-23T04:43:41.4260574Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T04:43:41.4261827Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T04:43:41.4262683Z   ---
2026-12-23T04:43:41.4263236Z   duration_ms: 169.104425
2026-12-23T04:43:41.4263669Z   type: 'test'
2026-12-23T04:43:41.4264020Z   ...
2026-12-23T04:43:41.4264819Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T04:43:41.4265924Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T04:43:41.4266599Z   ---
2026-12-23T04:43:41.4266950Z   duration_ms: 0.704753
2026-12-23T04:43:41.4267349Z   type: 'test'
2026-12-23T04:43:41.4267691Z   ...
2026-12-23T04:43:41.4268321Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T04:43:41.4269203Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T04:43:41.4269959Z   ---
2026-12-23T04:43:41.4270314Z   duration_ms: 0.181358
2026-12-23T04:43:41.4271064Z   type: 'test'
2026-12-23T04:43:41.4271407Z   ...
2026-12-23T04:43:41.4272009Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T04:43:41.4272873Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T04:43:41.4273472Z   ---
2026-12-23T04:43:41.4273816Z   duration_ms: 0.181518
2026-12-23T04:43:41.4274216Z   type: 'test'
2026-12-23T04:43:41.4274570Z   ...
2026-12-23T04:43:41.4275325Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T04:43:41.4276437Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T04:43:41.4277120Z   ---
2026-12-23T04:43:41.4277457Z   duration_ms: 0.940583
2026-12-23T04:43:41.4277852Z   type: 'test'
2026-12-23T04:43:41.4278201Z   ...
2026-12-23T04:43:41.4278886Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T04:43:41.4279652Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T04:43:41.4280509Z   ---
2026-12-23T04:43:41.4280760Z   duration_ms: 0.16121
2026-12-23T04:43:41.4280997Z   type: 'test'
2026-12-23T04:43:41.4281209Z   ...
2026-12-23T04:43:41.4281565Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T04:43:41.4282060Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T04:43:41.4282403Z   ---
2026-12-23T04:43:41.4282624Z   duration_ms: 0.205362
2026-12-23T04:43:41.4282859Z   type: 'test'
2026-12-23T04:43:41.4283063Z   ...
2026-12-23T04:43:43.9898692Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:43:43.9900698Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:43:43.9901449Z   ---
2026-12-23T04:43:43.9901697Z   duration_ms: 2564.883339
2026-12-23T04:43:43.9901965Z   type: 'test'
2026-12-23T04:43:43.9902182Z   ...
2026-12-23T04:43:46.4501506Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:43:46.4503395Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:43:46.4504204Z   ---
2026-12-23T04:43:46.4504572Z   duration_ms: 2459.902288
2026-12-23T04:43:46.4504989Z   type: 'test'
2026-12-23T04:43:46.4505337Z   ...
2026-12-23T04:43:46.4505976Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T04:43:46.4507907Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T04:43:46.4508542Z   ---
2026-12-23T04:43:46.4508894Z   duration_ms: 0.578628
2026-12-23T04:43:46.4509301Z   type: 'test'
2026-12-23T04:43:46.4509659Z   ...
2026-12-23T04:43:48.9276226Z # Subtest: functional guarded platform fixture generic
2026-12-23T04:43:48.9277697Z ok 23 - functional guarded platform fixture generic
2026-12-23T04:43:48.9278464Z   ---
2026-12-23T04:43:48.9279120Z   duration_ms: 2477.440714
2026-12-23T04:43:48.9279411Z   type: 'test'
2026-12-23T04:43:48.9279629Z   ...
2026-12-23T04:43:51.4036129Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T04:43:51.4037955Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T04:43:51.4038549Z   ---
2026-12-23T04:43:51.4038790Z   duration_ms: 2475.996506
2026-12-23T04:43:51.4039045Z   type: 'test'
2026-12-23T04:43:51.4039259Z   ...
2026-12-23T04:43:53.8628935Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T04:43:53.8630108Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T04:43:53.8630491Z   ---
2026-12-23T04:43:53.8630727Z   duration_ms: 2458.722331
2026-12-23T04:43:53.8630985Z   type: 'test'
2026-12-23T04:43:53.8631201Z   ...
2026-12-23T04:43:56.3285653Z # Subtest: functional guarded platform fixture Magento
2026-12-23T04:43:56.3287041Z ok 26 - functional guarded platform fixture Magento
2026-12-23T04:43:56.3287814Z   ---
2026-12-23T04:43:56.3288435Z   duration_ms: 2465.939203
2026-12-23T04:43:56.3288743Z   type: 'test'
2026-12-23T04:43:56.3288969Z   ...
2026-12-23T04:43:58.8129352Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T04:43:58.8130970Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T04:43:58.8131930Z   ---
2026-12-23T04:43:58.8132589Z   duration_ms: 2477.451985
2026-12-23T04:43:58.8133235Z   type: 'test'
2026-12-23T04:43:58.8133789Z   ...
2026-12-23T04:43:58.8134606Z # Subtest: financial threshold boundaries after discount
2026-12-23T04:43:58.8136956Z ok 28 - financial threshold boundaries after discount
2026-12-23T04:43:58.8137806Z   ---
2026-12-23T04:43:58.8138376Z   duration_ms: 0.670589
2026-12-23T04:43:58.8138997Z   type: 'test'
2026-12-23T04:43:58.8139554Z   ...
2026-12-23T04:43:58.8140680Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:43:58.8141863Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:43:58.8142574Z   ---
2026-12-23T04:43:58.8142960Z   duration_ms: 0.306371
2026-12-23T04:43:58.8143393Z   type: 'test'
2026-12-23T04:43:58.8143778Z   ...
2026-12-23T04:43:58.8150272Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T04:43:58.8150871Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T04:43:58.8151244Z   ---
2026-12-23T04:43:58.8151472Z   duration_ms: 0.313123
2026-12-23T04:43:58.8151732Z   type: 'test'
2026-12-23T04:43:58.8151948Z   ...
2026-12-23T04:43:58.8152339Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T04:43:58.8152845Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T04:43:58.8153183Z   ---
2026-12-23T04:43:58.8153399Z   duration_ms: 0.168885
2026-12-23T04:43:58.8153634Z   type: 'test'
2026-12-23T04:43:58.8153834Z   ...
2026-12-23T04:43:59.0375968Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:43:59.0377437Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:43:59.0378455Z   ---
2026-12-23T04:43:59.0379047Z   duration_ms: 231.924598
2026-12-23T04:43:59.0379687Z   type: 'test'
2026-12-23T04:43:59.0380496Z   ...
2026-12-23T04:43:59.0593743Z 1..32
2026-12-23T04:43:59.0594221Z # tests 32
2026-12-23T04:43:59.0594609Z # suites 0
2026-12-23T04:43:59.0594989Z # pass 32
2026-12-23T04:43:59.0597365Z # fail 0
2026-12-23T04:43:59.0597768Z # cancelled 0
2026-12-23T04:43:59.0598158Z # skipped 0
2026-12-23T04:43:59.0598530Z # todo 0
2026-12-23T04:43:59.0599211Z # duration_ms 23642.243608
2026-12-23T04:43:59.0686492Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T04:43:59.0687009Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T04:43:59.0723709Z shell: /usr/bin/bash -e {0}
2026-12-23T04:43:59.0723992Z ##[endgroup]
2026-12-23T04:43:59.1174760Z TAP version 13
2026-12-23T04:43:59.5856389Z # (node:5789) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:43:59.5859420Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:43:59.6017721Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T04:43:59.6030917Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T04:43:59.6031670Z   ---
2026-12-23T04:43:59.6032066Z   duration_ms: 11.809561
2026-12-23T04:43:59.6032481Z   type: 'test'
2026-12-23T04:43:59.6032826Z   ...
2026-12-23T04:43:59.6033645Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:43:59.6034790Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:43:59.6035434Z   ---
2026-12-23T04:43:59.6035801Z   duration_ms: 1.240941
2026-12-23T04:43:59.6036232Z   type: 'test'
2026-12-23T04:43:59.6036602Z   ...
2026-12-23T04:43:59.6037147Z # Subtest: timeout before commit permits safe retry
2026-12-23T04:43:59.6037878Z ok 3 - timeout before commit permits safe retry
2026-12-23T04:43:59.6060466Z   ---
2026-12-23T04:43:59.6061588Z   duration_ms: 0.254053
2026-12-23T04:43:59.6071137Z   type: 'test'
2026-12-23T04:43:59.6080622Z   ...
2026-12-23T04:43:59.6094236Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T04:43:59.6095433Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T04:43:59.6096286Z   ---
2026-12-23T04:43:59.6096909Z   duration_ms: 0.20933
2026-12-23T04:43:59.6097589Z   type: 'test'
2026-12-23T04:43:59.6098254Z   ...
2026-12-23T04:43:59.6099113Z # Subtest: decline and cancellation never create orders
2026-12-23T04:43:59.6100542Z ok 5 - decline and cancellation never create orders
2026-12-23T04:43:59.6101393Z   ---
2026-12-23T04:43:59.6101989Z   duration_ms: 0.282726
2026-12-23T04:43:59.6102677Z   type: 'test'
2026-12-23T04:43:59.6103339Z   ...
2026-12-23T04:43:59.6104328Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:43:59.6105740Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:43:59.6106639Z   ---
2026-12-23T04:43:59.6107206Z   duration_ms: 8.751879
2026-12-23T04:43:59.6107806Z   type: 'test'
2026-12-23T04:43:59.6108359Z   ...
2026-12-23T04:44:00.1879409Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:44:00.1881080Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:44:00.1881921Z   ---
2026-12-23T04:44:00.1882413Z   duration_ms: 1007.288895
2026-12-23T04:44:00.1882895Z   type: 'test'
2026-12-23T04:44:00.1883325Z   ...
2026-12-23T04:44:00.2113407Z 1..7
2026-12-23T04:44:00.2113829Z # tests 7
2026-12-23T04:44:00.2114167Z # suites 0
2026-12-23T04:44:00.2114514Z # pass 7
2026-12-23T04:44:00.2114840Z # fail 0
2026-12-23T04:44:00.2115347Z # cancelled 0
2026-12-23T04:44:00.2115817Z # skipped 0
2026-12-23T04:44:00.2116314Z # todo 0
2026-12-23T04:44:00.2116890Z # duration_ms 1105.55641
2026-12-23T04:44:00.2203292Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T04:44:00.2203726Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T04:44:00.2242065Z shell: /usr/bin/bash -e {0}
2026-12-23T04:44:00.2242351Z ##[endgroup]
2026-12-23T04:44:00.2891127Z (node:5874) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:44:00.2892273Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:44:01.1012969Z 
2026-12-23T04:44:01.1013651Z Running 16 tests using 2 workers
2026-12-23T04:44:01.1014662Z 
2026-12-23T04:44:01.6422587Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (61ms)
2026-12-23T04:44:01.6627241Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (63ms)
2026-12-23T04:44:01.6770267Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (26ms)
2026-12-23T04:44:01.7131885Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (34ms)
2026-12-23T04:44:01.7192438Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (28ms)
2026-12-23T04:44:01.7442377Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (22ms)
2026-12-23T04:44:01.7443805Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (18ms)
2026-12-23T04:44:01.7749555Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (25ms)
2026-12-23T04:44:01.7820143Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (26ms)
2026-12-23T04:44:02.3161681Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (429ms)
2026-12-23T04:44:02.3884161Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (500ms)
2026-12-23T04:44:02.6704532Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (352ms)
2026-12-23T04:44:02.8651972Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (466ms)
2026-12-23T04:44:03.1248670Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (445ms)
2026-12-23T04:44:03.2750638Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (402ms)
2026-12-23T04:44:03.4369203Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (308ms)
2026-12-23T04:44:03.4942828Z 
2026-12-23T04:44:03.4947122Z   16 passed (2.6s)
2026-12-23T04:44:04.0890520Z 
2026-12-23T04:44:04.0917207Z Running 16 tests using 2 workers
2026-12-23T04:44:04.0917840Z 
2026-12-23T04:44:04.6270069Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (47ms)
2026-12-23T04:44:04.6622299Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (25ms)
2026-12-23T04:44:04.7282140Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (36ms)
2026-12-23T04:44:04.7318617Z   ✘   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (87ms)
2026-12-23T04:44:05.3359968Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (79ms)
2026-12-23T04:44:05.3371281Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (77ms)
2026-12-23T04:44:05.8962492Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (56ms)
2026-12-23T04:44:05.9472426Z   ✘   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (85ms)
2026-12-23T04:44:05.9723358Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (47ms)
2026-12-23T04:44:07.0452773Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (539ms)
2026-12-23T04:44:07.0813764Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (508ms)
2026-12-23T04:44:07.4502382Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (397ms)
2026-12-23T04:44:07.7395714Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (556ms)
2026-12-23T04:44:07.8521983Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (396ms)
2026-12-23T04:44:08.2620813Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (343ms)
2026-12-23T04:44:08.8312168Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (440ms)
2026-12-23T04:44:08.9009482Z 
2026-12-23T04:44:08.9015169Z 
2026-12-23T04:44:08.9023850Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T04:44:08.9024538Z 
2026-12-23T04:44:08.9024767Z     Error: API-TYPE price
2026-12-23T04:44:08.9025051Z 
2026-12-23T04:44:08.9025431Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:44:08.9025727Z 
2026-12-23T04:44:08.9025846Z     Expected: "number"
2026-12-23T04:44:08.9026122Z     Received: "string"
2026-12-23T04:44:08.9026288Z 
2026-12-23T04:44:08.9026591Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:44:08.9027317Z       38 |             const value=field(body,check.path);
2026-12-23T04:44:08.9028671Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:44:08.9030364Z          |                                                                                                                                            ^
2026-12-23T04:44:08.9031528Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:44:08.9032533Z       41 |           }
2026-12-23T04:44:08.9032834Z       42 |         }
2026-12-23T04:44:08.9033582Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-qu4V9A/tests/api.spec.ts:39:140
2026-12-23T04:44:08.9034309Z 
2026-12-23T04:44:08.9034452Z     Error: API-VALUE price
2026-12-23T04:44:08.9034633Z 
2026-12-23T04:44:08.9035285Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:44:08.9035700Z 
2026-12-23T04:44:08.9035866Z     Expected: 1200
2026-12-23T04:44:08.9036163Z     Received: "1200"
2026-12-23T04:44:08.9036324Z 
2026-12-23T04:44:08.9036651Z       38 |             const value=field(body,check.path);
2026-12-23T04:44:08.9037529Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:44:08.9038616Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:44:08.9039485Z          |                                                                                             ^
2026-12-23T04:44:08.9040117Z       41 |           }
2026-12-23T04:44:08.9040374Z       42 |         }
2026-12-23T04:44:08.9041220Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:44:08.9042280Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-qu4V9A/tests/api.spec.ts:40:93
2026-12-23T04:44:08.9042679Z 
2026-12-23T04:44:08.9045253Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T04:44:08.9046000Z 
2026-12-23T04:44:08.9046889Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:44:08.9048305Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:44:08.9048899Z     Usage:
2026-12-23T04:44:08.9049040Z 
2026-12-23T04:44:08.9050041Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:44:08.9050538Z 
2026-12-23T04:44:08.9050928Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:08.9051250Z 
2026-12-23T04:44:08.9051676Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:44:08.9052057Z 
2026-12-23T04:44:08.9052175Z     Error: API-CONTENT-TYPE
2026-12-23T04:44:08.9052337Z 
2026-12-23T04:44:08.9052482Z     expect(received).toMatch(expected)
2026-12-23T04:44:08.9052680Z 
2026-12-23T04:44:08.9052872Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T04:44:08.9053277Z     Received string:  "application/json-seq"
2026-12-23T04:44:08.9053483Z 
2026-12-23T04:44:08.9053662Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:44:08.9054150Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:44:08.9054815Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:44:08.9055331Z          |                                                 ^
2026-12-23T04:44:08.9055970Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:44:08.9056650Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:44:08.9057169Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:44:08.9057767Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-qu4V9A/tests/api.spec.ts:34:49
2026-12-23T04:44:08.9058170Z 
2026-12-23T04:44:08.9058623Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:44:08.9059041Z 
2026-12-23T04:44:08.9059443Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:44:08.9060456Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:44:08.9060888Z     Usage:
2026-12-23T04:44:08.9061007Z 
2026-12-23T04:44:08.9061474Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:44:08.9061916Z 
2026-12-23T04:44:08.9062263Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:08.9062557Z 
2026-12-23T04:44:08.9062999Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T04:44:08.9063355Z 
2026-12-23T04:44:08.9063493Z     Error: API-HEADER X-Stock-Version
2026-12-23T04:44:08.9063694Z 
2026-12-23T04:44:08.9063861Z     expect(received).toContain(expected) // indexOf
2026-12-23T04:44:08.9064137Z 
2026-12-23T04:44:08.9064309Z     Expected substring: "v2"
2026-12-23T04:44:08.9064683Z     Received string:    "v1"
2026-12-23T04:44:08.9064939Z 
2026-12-23T04:44:08.9065377Z       27 |         const headers = r.headers();
2026-12-23T04:44:08.9066065Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:44:08.9066976Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T04:44:08.9067822Z          |                                                                    ^
2026-12-23T04:44:08.9068348Z       30 |         }
2026-12-23T04:44:08.9069088Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T04:44:08.9070125Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:44:08.9071100Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-qu4V9A/tests/api.spec.ts:29:68
2026-12-23T04:44:08.9071781Z 
2026-12-23T04:44:08.9072508Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T04:44:08.9073329Z 
2026-12-23T04:44:08.9074040Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:44:08.9075225Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:44:08.9075900Z     Usage:
2026-12-23T04:44:08.9076095Z 
2026-12-23T04:44:08.9076850Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:44:08.9077594Z 
2026-12-23T04:44:08.9078213Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:08.9078715Z 
2026-12-23T04:44:08.9079422Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T04:44:08.9080253Z 
2026-12-23T04:44:08.9080428Z     Error: API-STATUS
2026-12-23T04:44:08.9080669Z 
2026-12-23T04:44:08.9080991Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:44:08.9081422Z 
2026-12-23T04:44:08.9081574Z     Expected: 204
2026-12-23T04:44:08.9081970Z     Received: 200
2026-12-23T04:44:08.9082178Z 
2026-12-23T04:44:08.9082517Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:44:08.9082989Z       24 |         }
2026-12-23T04:44:08.9083530Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:44:08.9084384Z          |                                          ^
2026-12-23T04:44:08.9085370Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:44:08.9086218Z       27 |         const headers = r.headers();
2026-12-23T04:44:08.9086887Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:44:08.9087914Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-qu4V9A/tests/api.spec.ts:25:42
2026-12-23T04:44:08.9088585Z 
2026-12-23T04:44:08.9089276Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T04:44:08.9090085Z 
2026-12-23T04:44:08.9090784Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:44:08.9091884Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:44:08.9092540Z     Usage:
2026-12-23T04:44:08.9092722Z 
2026-12-23T04:44:08.9093454Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:44:08.9094157Z 
2026-12-23T04:44:08.9094761Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:08.9095243Z 
2026-12-23T04:44:08.9095896Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T04:44:08.9096480Z 
2026-12-23T04:44:08.9096642Z     Error: API-JSON-PARSE
2026-12-23T04:44:08.9096884Z 
2026-12-23T04:44:08.9097321Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:44:08.9098563Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:44:08.9099915Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:44:08.9100794Z          |                                                           ^
2026-12-23T04:44:08.9101816Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:44:08.9102715Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:44:08.9103365Z       38 |             const value=field(body,check.path);
2026-12-23T04:44:08.9104372Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-qu4V9A/tests/api.spec.ts:35:59
2026-12-23T04:44:08.9105694Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-qu4V9A/tests/api.spec.ts:35:24
2026-12-23T04:44:08.9106392Z 
2026-12-23T04:44:08.9107159Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T04:44:08.9107869Z 
2026-12-23T04:44:08.9108574Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:44:08.9109873Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:44:08.9110831Z     Usage:
2026-12-23T04:44:08.9111026Z 
2026-12-23T04:44:08.9111852Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:44:08.9112609Z 
2026-12-23T04:44:08.9113230Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:08.9113747Z 
2026-12-23T04:44:08.9114453Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T04:44:08.9115096Z 
2026-12-23T04:44:08.9115259Z     Error: API-STATUS
2026-12-23T04:44:08.9115504Z 
2026-12-23T04:44:08.9115819Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:44:08.9116265Z 
2026-12-23T04:44:08.9116421Z     Expected: 404
2026-12-23T04:44:08.9116770Z     Received: 403
2026-12-23T04:44:08.9116984Z 
2026-12-23T04:44:08.9117316Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:44:08.9117822Z       24 |         }
2026-12-23T04:44:08.9118386Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:44:08.9119049Z          |                                          ^
2026-12-23T04:44:08.9120210Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:44:08.9121031Z       27 |         const headers = r.headers();
2026-12-23T04:44:08.9121695Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:44:08.9122711Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-qu4V9A/tests/api.spec.ts:25:42
2026-12-23T04:44:08.9123379Z 
2026-12-23T04:44:08.9124295Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T04:44:08.9125018Z 
2026-12-23T04:44:08.9125703Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:44:08.9126893Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:44:08.9127592Z     Usage:
2026-12-23T04:44:08.9127776Z 
2026-12-23T04:44:08.9128573Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:44:08.9129296Z 
2026-12-23T04:44:08.9130044Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:08.9130543Z 
2026-12-23T04:44:08.9131223Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T04:44:08.9131843Z 
2026-12-23T04:44:08.9132059Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T04:44:08.9132401Z 
2026-12-23T04:44:08.9132650Z     expect(received).toHaveLength(expected)
2026-12-23T04:44:08.9132989Z 
2026-12-23T04:44:08.9133151Z     Expected length: 1
2026-12-23T04:44:08.9133539Z     Received length: 2
2026-12-23T04:44:08.9134253Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T04:44:08.9134847Z 
2026-12-23T04:44:08.9135080Z       40 |         const body=await r.json();
2026-12-23T04:44:08.9135749Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T04:44:08.9136589Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T04:44:08.9137380Z          |                                                   ^
2026-12-23T04:44:08.9138640Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T04:44:08.9139869Z       44 |       });
2026-12-23T04:44:08.9140241Z       45 |     }
2026-12-23T04:44:08.9141113Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-qu4V9A/tests/sandbox.spec.ts:42:51
2026-12-23T04:44:08.9141858Z 
2026-12-23T04:44:08.9142590Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:44:08.9144159Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T04:44:08.9145465Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:08.9145974Z 
2026-12-23T04:44:08.9146657Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:44:08.9147898Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T04:44:08.9149166Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:08.9149673Z 
2026-12-23T04:44:08.9150841Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T04:44:08.9151646Z 
2026-12-23T04:44:08.9152358Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:44:08.9153638Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:44:08.9154431Z     Usage:
2026-12-23T04:44:08.9154611Z 
2026-12-23T04:44:08.9155450Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:44:08.9156197Z 
2026-12-23T04:44:08.9156774Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:08.9157269Z 
2026-12-23T04:44:08.9157950Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T04:44:08.9158606Z 
2026-12-23T04:44:08.9158824Z     Error: CRM-RECEIPT-MISSING
2026-12-23T04:44:08.9159113Z 
2026-12-23T04:44:08.9159452Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:44:08.9160026Z 
2026-12-23T04:44:08.9160199Z     - Expected  - 6
2026-12-23T04:44:08.9160581Z     + Received  + 1
2026-12-23T04:44:08.9160797Z 
2026-12-23T04:44:08.9160943Z     - Array [
2026-12-23T04:44:08.9161386Z     -   Object {
2026-12-23T04:44:08.9162073Z     -     "email": "qa@example.invalid",
2026-12-23T04:44:08.9162895Z     -     "message": "Synthetic QA fixture message",
2026-12-23T04:44:08.9163492Z     -   },
2026-12-23T04:44:08.9177389Z     - ]
2026-12-23T04:44:08.9177735Z     + Array []
2026-12-23T04:44:08.9177950Z 
2026-12-23T04:44:08.9178293Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T04:44:08.9178961Z       72 |       const body=await r.json();
2026-12-23T04:44:08.9180343Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T04:44:08.9181482Z          |                                                   ^
2026-12-23T04:44:08.9182004Z       74 |     });
2026-12-23T04:44:08.9182351Z       75 |   });
2026-12-23T04:44:08.9182687Z       76 | }
2026-12-23T04:44:08.9183547Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-qu4V9A/tests/sandbox.spec.ts:73:51
2026-12-23T04:44:08.9184426Z 
2026-12-23T04:44:08.9185136Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:44:08.9186340Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T04:44:08.9187553Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:08.9188057Z 
2026-12-23T04:44:08.9188741Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:44:08.9190101Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T04:44:08.9191354Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:08.9191851Z 
2026-12-23T04:44:08.9192547Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T04:44:08.9193206Z 
2026-12-23T04:44:08.9193873Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:44:08.9194964Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:44:08.9195666Z     Usage:
2026-12-23T04:44:08.9195856Z 
2026-12-23T04:44:08.9196678Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:44:08.9197446Z 
2026-12-23T04:44:08.9198066Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:08.9198583Z 
2026-12-23T04:44:08.9198725Z   8 failed
2026-12-23T04:44:08.9199590Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T04:44:08.9201232Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:44:08.9202452Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T04:44:08.9203709Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T04:44:08.9205052Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T04:44:08.9206259Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T04:44:08.9207531Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T04:44:08.9208810Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T04:44:08.9209606Z   8 passed (4.9s)
2026-12-23T04:44:09.4980395Z 
2026-12-23T04:44:09.4981511Z Running 16 tests using 2 workers
2026-12-23T04:44:09.4982181Z 
2026-12-23T04:44:10.0362010Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (51ms)
2026-12-23T04:44:10.0581744Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (56ms)
2026-12-23T04:44:10.0738522Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (26ms)
2026-12-23T04:44:10.1144473Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (31ms)
2026-12-23T04:44:10.1321827Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (11ms)
2026-12-23T04:44:10.1453079Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (56ms)
2026-12-23T04:44:10.1480694Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (13ms)
2026-12-23T04:44:10.1760145Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (22ms)
2026-12-23T04:44:10.6516668Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (368ms)
2026-12-23T04:44:10.9020179Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (60ms)
2026-12-23T04:44:10.9929627Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (333ms)
2026-12-23T04:44:11.4739300Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (466ms)
2026-12-23T04:44:11.4770277Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (470ms)
2026-12-23T04:44:11.8989030Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (417ms)
2026-12-23T04:44:11.9318236Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (442ms)
2026-12-23T04:44:12.1789059Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (275ms)
2026-12-23T04:44:12.2533066Z 
2026-12-23T04:44:12.2537776Z 
2026-12-23T04:44:12.2546055Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:44:12.2546796Z 
2026-12-23T04:44:12.2547064Z     Error: API-VALUE items
2026-12-23T04:44:12.2547362Z 
2026-12-23T04:44:12.2547682Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:44:12.2548109Z 
2026-12-23T04:44:12.2548287Z     - Expected  - 1
2026-12-23T04:44:12.2548680Z     + Received  + 1
2026-12-23T04:44:12.2548908Z 
2026-12-23T04:44:12.2549060Z       Array [
2026-12-23T04:44:12.2549431Z         Object {
2026-12-23T04:44:12.2549986Z           "page": 2,
2026-12-23T04:44:12.2550296Z     -     "sku": "T44",
2026-12-23T04:44:12.2550576Z     +     "sku": "T43",
2026-12-23T04:44:12.2550828Z         },
2026-12-23T04:44:12.2551050Z       ]
2026-12-23T04:44:12.2551173Z 
2026-12-23T04:44:12.2551375Z       38 |             const value=field(body,check.path);
2026-12-23T04:44:12.2552306Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:44:12.2553395Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:44:12.2554372Z          |                                                                                             ^
2026-12-23T04:44:12.2554794Z       41 |           }
2026-12-23T04:44:12.2555046Z       42 |         }
2026-12-23T04:44:12.2556033Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:44:12.2558103Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-qu4V9A/tests/api.spec.ts:40:93
2026-12-23T04:44:12.2558952Z 
2026-12-23T04:44:12.2559951Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:44:12.2560750Z 
2026-12-23T04:44:12.2561268Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:44:12.2562084Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:44:12.2562599Z     Usage:
2026-12-23T04:44:12.2562734Z 
2026-12-23T04:44:12.2563218Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:44:12.2563664Z 
2026-12-23T04:44:12.2564029Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:44:12.2564335Z 
2026-12-23T04:44:12.2564430Z   1 failed
2026-12-23T04:44:12.2564956Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:44:12.2565422Z   15 passed (2.8s)
2026-12-23T04:44:12.2700405Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T04:44:12.2864936Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T04:44:12.2865888Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T04:44:12.2902868Z shell: /usr/bin/bash -e {0}
2026-12-23T04:44:12.2903150Z ##[endgroup]
2026-12-23T04:44:12.3391246Z TAP version 13
2026-12-23T04:44:12.3814561Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T04:44:12.3821510Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T04:44:12.3822365Z   ---
2026-12-23T04:44:12.3824307Z   duration_ms: 1.109707
2026-12-23T04:44:12.3824790Z   type: 'test'
2026-12-23T04:44:12.3825357Z   ...
2026-12-23T04:44:12.3825803Z # Subtest: API-VALUE price
2026-12-23T04:44:12.3827873Z ok 2 - API-VALUE price
2026-12-23T04:44:12.3828530Z   ---
2026-12-23T04:44:12.3828896Z   duration_ms: 0.387582
2026-12-23T04:44:12.3829324Z   type: 'test'
2026-12-23T04:44:12.3829676Z   ...
2026-12-23T04:44:12.3833547Z # Subtest: ECONNREFUSED
2026-12-23T04:44:12.3836291Z ok 3 - ECONNREFUSED
2026-12-23T04:44:12.3837791Z   ---
2026-12-23T04:44:12.3838378Z   duration_ms: 0.133959
2026-12-23T04:44:12.3838976Z   type: 'test'
2026-12-23T04:44:12.3839407Z   ...
2026-12-23T04:44:12.3843616Z # Subtest: strict mode violation
2026-12-23T04:44:12.3844330Z ok 4 - strict mode violation
2026-12-23T04:44:12.3844845Z   ---
2026-12-23T04:44:12.3845207Z   duration_ms: 0.88554
2026-12-23T04:44:12.3845670Z   type: 'test'
2026-12-23T04:44:12.3846096Z   ...
2026-12-23T04:44:12.3846496Z # Subtest: arbitrary failure
2026-12-23T04:44:12.3847074Z ok 5 - arbitrary failure
2026-12-23T04:44:12.3847626Z   ---
2026-12-23T04:44:12.3848113Z   duration_ms: 0.320287
2026-12-23T04:44:12.3848705Z   type: 'test'
2026-12-23T04:44:12.3849214Z   ...
2026-12-23T04:44:12.3850122Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T04:44:12.3860765Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T04:44:12.3862418Z   ---
2026-12-23T04:44:12.3862673Z   duration_ms: 0.154958
2026-12-23T04:44:12.3863134Z   type: 'test'
2026-12-23T04:44:12.3863504Z   ...
2026-12-23T04:44:12.3864328Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:44:12.3865509Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:44:12.3866734Z   ---
2026-12-23T04:44:12.3867145Z   duration_ms: 1.032263
2026-12-23T04:44:12.3867625Z   type: 'test'
2026-12-23T04:44:12.3868015Z   ...
2026-12-23T04:44:12.3937394Z 1..7
2026-12-23T04:44:12.3938161Z # tests 7
2026-12-23T04:44:12.3938522Z # suites 0
2026-12-23T04:44:12.3939044Z # pass 7
2026-12-23T04:44:12.3939545Z # fail 0
2026-12-23T04:44:12.3941117Z # cancelled 0
2026-12-23T04:44:12.3941496Z # skipped 0
2026-12-23T04:44:12.3941840Z # todo 0
2026-12-23T04:44:12.3942288Z # duration_ms 66.632342
2026-12-23T04:44:12.4077512Z Post job cleanup.
2026-12-23T04:44:12.5395444Z (node:6867) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:44:12.5396489Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:44:12.5557220Z Post job cleanup.
2026-12-23T04:44:12.6535557Z [command]/usr/bin/git version
2026-12-23T04:44:12.6583416Z git version 2.56.1
2026-12-23T04:44:12.6626278Z Temporarily overriding HOME='/home/runner/work/_temp/865c4059-56a6-4f8b-a652-bf357088c62f' before making global git config changes
2026-12-23T04:44:12.6627870Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:44:12.6632929Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:44:12.6680757Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:44:12.6723378Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:44:12.7075957Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:44:12.7117604Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:44:12.7475482Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:44:12.7526428Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:44:12.7968408Z Cleaning up orphan processes
2026-12-23T04:44:12.8405348Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
