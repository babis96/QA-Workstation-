2026-12-23T04:37:46.9454902Z Current runner version: '2.338.2'
2026-12-23T04:37:46.9480694Z ##[group]Runner Image Provisioner
2026-12-23T04:37:46.9481540Z Hosted Compute Agent
2026-12-23T04:37:46.9482110Z Version: 20261207.648
2026-12-23T04:37:46.9483113Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T04:37:46.9483886Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T04:37:46.9484543Z Worker ID: {2eb69093-b098-4089-9b24-3a639ffdf8fa}
2026-12-23T04:37:46.9485231Z Region: eastus2
2026-12-23T04:37:46.9485776Z Cloud: Azure
2026-12-23T04:37:46.9486331Z ##[endgroup]
2026-12-23T04:37:46.9487721Z ##[group]Operating System
2026-12-23T04:37:46.9488335Z Ubuntu
2026-12-23T04:37:46.9488852Z 26.04.1
2026-12-23T04:37:46.9489344Z LTS
2026-12-23T04:37:46.9489849Z ##[endgroup]
2026-12-23T04:37:46.9490372Z ##[group]Runner Image
2026-12-23T04:37:46.9491012Z Image: ubuntu-26.04
2026-12-23T04:37:46.9491628Z Version: 20261214.36.1
2026-12-23T04:37:46.9493351Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T04:37:46.9494859Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T04:37:46.9495780Z ##[endgroup]
2026-12-23T04:37:46.9496859Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T04:37:46.9499165Z Contents: read
2026-12-23T04:37:46.9499777Z Metadata: read
2026-12-23T04:37:46.9500304Z ##[endgroup]
2026-12-23T04:37:46.9502918Z Secret source: Actions
2026-12-23T04:37:46.9503831Z Cache mode: write
2026-12-23T04:37:46.9504784Z Prepare workflow directory
2026-12-23T04:37:46.9816027Z Prepare all required actions
2026-12-23T04:37:46.9884331Z Getting action download info
2026-12-23T04:37:47.2781534Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T04:37:47.4055959Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T04:37:47.5217988Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T04:37:47.7495008Z Complete job name: dashboard
2026-12-23T04:37:47.8328915Z ##[group]Run actions/checkout@v4
2026-12-23T04:37:47.8329923Z with:
2026-12-23T04:37:47.8330473Z   persist-credentials: false
2026-12-23T04:37:47.8331142Z   repository: babis96/QA-Workstation-
2026-12-23T04:37:47.8336116Z   token: ***
2026-12-23T04:37:47.8336691Z   ssh-strict: true
2026-12-23T04:37:47.8337214Z   ssh-user: git
2026-12-23T04:37:47.8337710Z   clean: true
2026-12-23T04:37:47.8338283Z   sparse-checkout-cone-mode: true
2026-12-23T04:37:47.8338896Z   fetch-depth: 1
2026-12-23T04:37:47.8339389Z   fetch-tags: false
2026-12-23T04:37:47.8339906Z   show-progress: true
2026-12-23T04:37:47.8340422Z   lfs: false
2026-12-23T04:37:47.8340936Z   submodules: false
2026-12-23T04:37:47.8341491Z   set-safe-directory: true
2026-12-23T04:37:47.8342041Z   allow-unsafe-pr-checkout: false
2026-12-23T04:37:47.8343275Z ##[endgroup]
2026-12-23T04:37:47.9392945Z Syncing repository: babis96/QA-Workstation-
2026-12-23T04:37:47.9396190Z ##[group]Getting Git version info
2026-12-23T04:37:47.9397685Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:37:47.9399624Z [command]/usr/bin/git version
2026-12-23T04:37:47.9400562Z git version 2.56.1
2026-12-23T04:37:47.9404023Z ##[endgroup]
2026-12-23T04:37:47.9411160Z Temporarily overriding HOME='/home/runner/work/_temp/3a783e25-c909-43a8-87f8-5403326e43d5' before making global git config changes
2026-12-23T04:37:47.9413471Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:37:47.9436896Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:37:47.9506424Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:37:47.9514180Z ##[group]Initializing the repository
2026-12-23T04:37:47.9520295Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:37:47.9630145Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T04:37:47.9632750Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T04:37:47.9634578Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T04:37:47.9636502Z hint: call:
2026-12-23T04:37:47.9637030Z hint:
2026-12-23T04:37:47.9637692Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T04:37:47.9638363Z hint:
2026-12-23T04:37:47.9639252Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T04:37:47.9640506Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T04:37:47.9641313Z hint:
2026-12-23T04:37:47.9641807Z hint: 	git branch -m <name>
2026-12-23T04:37:47.9642662Z hint:
2026-12-23T04:37:47.9643660Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T04:37:47.9645294Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T04:37:47.9688077Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T04:37:47.9725333Z ##[endgroup]
2026-12-23T04:37:47.9727350Z ##[group]Disabling automatic garbage collection
2026-12-23T04:37:47.9728639Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T04:37:47.9760293Z ##[endgroup]
2026-12-23T04:37:47.9761912Z ##[group]Setting up auth
2026-12-23T04:37:47.9766880Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:37:47.9814433Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:37:48.0291241Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:37:48.0327156Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:37:48.0592627Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:37:48.0621986Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:37:48.0848661Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T04:37:48.0885674Z ##[endgroup]
2026-12-23T04:37:48.0886846Z ##[group]Fetching the repository
2026-12-23T04:37:48.0895623Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +255c96e90bd428262706c1fc43bfd1a42615a5da:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:37:48.3977505Z From https://github.com/babis96/QA-Workstation-
2026-12-23T04:37:48.3980829Z  * [new ref]         255c96e90bd428262706c1fc43bfd1a42615a5da -> origin/design/qa-competitive-advantage
2026-12-23T04:37:48.3986066Z ##[endgroup]
2026-12-23T04:37:48.3987779Z ##[group]Determining the checkout info
2026-12-23T04:37:48.3990135Z ##[endgroup]
2026-12-23T04:37:48.3991341Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T04:37:48.4039970Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T04:37:48.4069131Z ##[group]Checking out the ref
2026-12-23T04:37:48.4073825Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:37:48.4325493Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T04:37:48.4328902Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T04:37:48.4334903Z ##[endgroup]
2026-12-23T04:37:48.4375857Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T04:37:48.4396918Z 255c96e90bd428262706c1fc43bfd1a42615a5da
2026-12-23T04:37:48.4406987Z ##[group]Removing auth
2026-12-23T04:37:48.4409039Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:37:48.4436784Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:37:48.4659583Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:37:48.4678856Z http.https://github.com/.extraheader
2026-12-23T04:37:48.4685567Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T04:37:48.4713843Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:37:48.4925889Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:37:48.4951200Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:37:48.5167295Z ##[endgroup]
2026-12-23T04:37:48.5512304Z ##[group]Run actions/setup-node@v4
2026-12-23T04:37:48.5513506Z with:
2026-12-23T04:37:48.5514391Z   node-version: 22
2026-12-23T04:37:48.5515351Z   always-auth: false
2026-12-23T04:37:48.5516370Z   check-latest: false
2026-12-23T04:37:48.5526616Z   token: ***
2026-12-23T04:37:48.5527541Z ##[endgroup]
2026-12-23T04:37:48.7539497Z (node:2194) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:37:48.7543889Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:37:48.7554587Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T04:37:48.7557632Z ##[group]Environment details
2026-12-23T04:37:49.1376720Z node: v22.24.0
2026-12-23T04:37:49.1377802Z npm: 10.9.9
2026-12-23T04:37:49.1378881Z yarn: 1.22.22
2026-12-23T04:37:49.1381003Z ##[endgroup]
2026-12-23T04:37:49.1546738Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T04:37:49.1548996Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T04:37:49.1590846Z shell: /usr/bin/bash -e {0}
2026-12-23T04:37:49.1592060Z ##[endgroup]
2026-12-23T04:37:49.2227118Z TAP version 13
2026-12-23T04:37:49.4517428Z # Subtest: missing approval never reports coverage
2026-12-23T04:37:49.4522438Z ok 1 - missing approval never reports coverage
2026-12-23T04:37:49.4525156Z   ---
2026-12-23T04:37:49.4526965Z   duration_ms: 38.778115
2026-12-23T04:37:49.4529253Z   type: 'test'
2026-12-23T04:37:49.4531078Z   ...
2026-12-23T04:37:49.4533722Z # Subtest: approved scope retains missing requirements
2026-12-23T04:37:49.4536628Z ok 2 - approved scope retains missing requirements
2026-12-23T04:37:49.4538975Z   ---
2026-12-23T04:37:49.4540877Z   duration_ms: 38.237315
2026-12-23T04:37:49.4542983Z   type: 'test'
2026-12-23T04:37:49.4544940Z   ...
2026-12-23T04:37:49.4547008Z # Subtest: wrong run fails closed
2026-12-23T04:37:49.4549380Z ok 3 - wrong run fails closed
2026-12-23T04:37:49.4551235Z   ---
2026-12-23T04:37:49.4552975Z   duration_ms: 38.557649
2026-12-23T04:37:49.4555118Z   type: 'test'
2026-12-23T04:37:49.4556974Z   ...
2026-12-23T04:37:49.4559627Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:37:49.4562950Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:37:49.4565107Z   ---
2026-12-23T04:37:49.4567840Z   duration_ms: 40.567288
2026-12-23T04:37:49.4569120Z   type: 'test'
2026-12-23T04:37:49.4570107Z   ...
2026-12-23T04:37:49.4571165Z # Subtest: out of scope fails closed
2026-12-23T04:37:49.4572753Z ok 5 - out of scope fails closed
2026-12-23T04:37:49.4573978Z   ---
2026-12-23T04:37:49.4574992Z   duration_ms: 32.764644
2026-12-23T04:37:49.4576093Z   type: 'test'
2026-12-23T04:37:49.4577117Z   ...
2026-12-23T04:37:49.4610084Z 1..5
2026-12-23T04:37:49.4611366Z # tests 5
2026-12-23T04:37:49.4613236Z # suites 0
2026-12-23T04:37:49.4614261Z # pass 5
2026-12-23T04:37:49.4615157Z # fail 0
2026-12-23T04:37:49.4616085Z # cancelled 0
2026-12-23T04:37:49.4617104Z # skipped 0
2026-12-23T04:37:49.4618077Z # todo 0
2026-12-23T04:37:49.4619046Z # duration_ms 256.976241
2026-12-23T04:37:49.4736401Z ##[group]Run npm ci --ignore-scripts
2026-12-23T04:37:49.4737731Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T04:37:49.4767777Z shell: /usr/bin/bash -e {0}
2026-12-23T04:37:49.4768905Z ##[endgroup]
2026-12-23T04:37:50.3300088Z 
2026-12-23T04:37:50.3301888Z added 5 packages, and audited 6 packages in 801ms
2026-12-23T04:37:50.3307054Z 
2026-12-23T04:37:50.3307799Z found 0 vulnerabilities
2026-12-23T04:37:50.3603124Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T04:37:50.3605080Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T04:37:50.3636190Z shell: /usr/bin/bash -e {0}
2026-12-23T04:37:50.3637283Z ##[endgroup]
2026-12-23T04:37:51.0888152Z Installing dependencies...
2026-12-23T04:37:51.1049338Z Switching to root user to install dependencies...
2026-12-23T04:37:51.2001882Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:37:51.2537284Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T04:37:51.2924169Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T04:37:51.3035713Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T04:37:51.3611249Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T04:37:51.3664670Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T04:37:51.4371842Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T04:37:51.4526136Z Get:16 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T04:37:51.4794461Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T04:37:51.5161725Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T04:37:51.5237312Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T04:37:51.5360063Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T04:37:51.5443242Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T04:37:51.5480968Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T04:37:51.5548979Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T04:37:51.5656502Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T04:37:51.5685274Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T04:37:51.5727364Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T04:37:51.6240757Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T04:37:51.6276493Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T04:37:51.6310738Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T04:37:51.6345535Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T04:37:51.6366594Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T04:37:55.2432597Z Fetched 6229 kB in 1s (8077 kB/s)
2026-12-23T04:37:56.0338768Z Reading package lists...
2026-12-23T04:37:56.0606459Z Reading package lists...
2026-12-23T04:37:56.2184426Z Building dependency tree...
2026-12-23T04:37:56.2189875Z Reading state information...
2026-12-23T04:37:56.2562550Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T04:37:56.2563560Z libasound2t64 set to manually installed.
2026-12-23T04:37:56.2564221Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:37:56.2565035Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T04:37:56.2565704Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:37:56.2566349Z libatk1.0-0t64 set to manually installed.
2026-12-23T04:37:56.2566869Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:37:56.2567864Z libatspi2.0-0t64 set to manually installed.
2026-12-23T04:37:56.2568389Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T04:37:56.2568829Z libcairo2 set to manually installed.
2026-12-23T04:37:56.2569313Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T04:37:56.2569817Z libcups2t64 set to manually installed.
2026-12-23T04:37:56.2570326Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T04:37:56.2570802Z libdbus-1-3 set to manually installed.
2026-12-23T04:37:56.2571322Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T04:37:56.2571787Z libdrm2 set to manually installed.
2026-12-23T04:37:56.2572549Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T04:37:56.2573045Z libgbm1 set to manually installed.
2026-12-23T04:37:56.2573530Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T04:37:56.2574048Z libglib2.0-0t64 set to manually installed.
2026-12-23T04:37:56.2574539Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T04:37:56.2574995Z libnspr4 set to manually installed.
2026-12-23T04:37:56.2575481Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T04:37:56.2575936Z libnss3 set to manually installed.
2026-12-23T04:37:56.2576397Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T04:37:56.2576883Z libx11-6 set to manually installed.
2026-12-23T04:37:56.2577337Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T04:37:56.2577795Z libxcb1 set to manually installed.
2026-12-23T04:37:56.2578275Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T04:37:56.2578751Z libxcomposite1 set to manually installed.
2026-12-23T04:37:56.2579243Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T04:37:56.2579716Z libxdamage1 set to manually installed.
2026-12-23T04:37:56.2580174Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T04:37:56.2580628Z libxext6 set to manually installed.
2026-12-23T04:37:56.2581073Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T04:37:56.2581561Z libxfixes3 set to manually installed.
2026-12-23T04:37:56.2582047Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T04:37:56.2582642Z libxkbcommon0 set to manually installed.
2026-12-23T04:37:56.2583125Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T04:37:56.2583572Z libxrandr2 set to manually installed.
2026-12-23T04:37:56.2584015Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T04:37:56.2584651Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T04:37:56.2585216Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T04:37:56.2585700Z libfontconfig1 set to manually installed.
2026-12-23T04:37:56.2586194Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T04:37:56.2586671Z libfreetype6 set to manually installed.
2026-12-23T04:37:56.2587251Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T04:37:56.2587739Z fonts-liberation set to manually installed.
2026-12-23T04:37:56.3080257Z Solving dependencies...
2026-12-23T04:37:56.4062529Z The following additional packages will be installed:
2026-12-23T04:37:56.4069544Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T04:37:56.4076379Z Recommended packages:
2026-12-23T04:37:56.4077043Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T04:37:56.4266852Z The following NEW packages will be installed:
2026-12-23T04:37:56.4267481Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T04:37:56.4273111Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T04:37:56.4273593Z   xfonts-utils
2026-12-23T04:37:56.4278031Z The following packages will be upgraded:
2026-12-23T04:37:56.4282515Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T04:37:56.4483638Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:37:56.4484897Z Need to get 22.2 MB of archives.
2026-12-23T04:37:56.4485630Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T04:37:56.4486295Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:37:56.4835191Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T04:37:56.7139206Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T04:37:57.0039378Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T04:37:57.0099854Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T04:37:57.1912963Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T04:37:57.5537711Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T04:37:57.5555107Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T04:37:57.5589308Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T04:37:57.5686197Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T04:37:57.5896162Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T04:37:57.5936398Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T04:37:57.6083093Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T04:37:57.9595684Z Fetched 22.2 MB in 1s (18.7 MB/s)
2026-12-23T04:37:57.9858527Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T04:37:58.0098874Z (Reading database ... 
2026-12-23T04:37:58.0099501Z (Reading database ... 5%
2026-12-23T04:37:58.0099897Z (Reading database ... 10%
2026-12-23T04:37:58.0100254Z (Reading database ... 15%
2026-12-23T04:37:58.0100641Z (Reading database ... 20%
2026-12-23T04:37:58.0100976Z (Reading database ... 25%
2026-12-23T04:37:58.0101344Z (Reading database ... 30%
2026-12-23T04:37:58.0101666Z (Reading database ... 35%
2026-12-23T04:37:58.0101992Z (Reading database ... 40%
2026-12-23T04:37:58.0102698Z (Reading database ... 45%
2026-12-23T04:37:58.0103032Z (Reading database ... 50%
2026-12-23T04:37:58.0705589Z (Reading database ... 55%
2026-12-23T04:37:58.1278243Z (Reading database ... 60%
2026-12-23T04:37:58.1527266Z (Reading database ... 65%
2026-12-23T04:37:58.1816137Z (Reading database ... 70%
2026-12-23T04:37:58.2152581Z (Reading database ... 75%
2026-12-23T04:37:58.2860829Z (Reading database ... 80%
2026-12-23T04:37:58.3786749Z (Reading database ... 85%
2026-12-23T04:37:58.5314753Z (Reading database ... 90%
2026-12-23T04:37:58.6804894Z (Reading database ... 95%
2026-12-23T04:37:58.6805905Z (Reading database ... 100%
2026-12-23T04:37:58.6806407Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T04:37:58.6889222Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T04:37:58.7061580Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:37:58.8266258Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T04:37:58.8396120Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T04:37:58.8406697Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:37:58.9447310Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T04:37:58.9582050Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T04:37:58.9593140Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:37:58.9773886Z Selecting previously unselected package fonts-unifont.
2026-12-23T04:37:58.9903041Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T04:37:58.9914608Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:37:59.2102676Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T04:37:59.2234210Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T04:37:59.2354478Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:37:59.4297465Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:37:59.4341925Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:37:59.4814448Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:37:59.4842638Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:37:59.5191629Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:37:59.5224105Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:37:59.5527628Z Selecting previously unselected package xfonts-encodings.
2026-12-23T04:37:59.5659233Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T04:37:59.5670826Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:37:59.6097207Z Selecting previously unselected package xfonts-utils.
2026-12-23T04:37:59.6228282Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T04:37:59.6240069Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:37:59.6660505Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T04:37:59.6791614Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T04:37:59.6800084Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:37:59.7067780Z Selecting previously unselected package xfonts-scalable.
2026-12-23T04:37:59.7198089Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T04:37:59.7207573Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:37:59.7740967Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:37:59.7776496Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:37:59.7913866Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:37:59.7951727Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:37:59.7979314Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:37:59.8000053Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:37:59.8057694Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T04:37:59.8075104Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:37:59.8096180Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:37:59.8115911Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:37:59.8136998Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:37:59.8189443Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:37:59.8757488Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:37:59.9096706Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:38:00.1082339Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:38:00.1105500Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:38:00.1121066Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:38:00.7459485Z 
2026-12-23T04:38:00.7460984Z Running kernel seems to be up-to-date.
2026-12-23T04:38:00.7461444Z 
2026-12-23T04:38:00.7462502Z Restarting services...
2026-12-23T04:38:00.7536833Z 
2026-12-23T04:38:00.7537480Z Service restarts being deferred:
2026-12-23T04:38:00.7539342Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:38:00.7540114Z 
2026-12-23T04:38:00.7540522Z No containers need to be restarted.
2026-12-23T04:38:00.7540823Z 
2026-12-23T04:38:00.7541287Z No user sessions are running outdated binaries.
2026-12-23T04:38:00.7541794Z 
2026-12-23T04:38:00.7542519Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:38:01.6879012Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T04:38:02.0676818Z |                                                                                |   0% of 207.9 MiB
2026-12-23T04:38:02.2177720Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T04:38:02.2906110Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T04:38:02.3397018Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T04:38:02.3906791Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T04:38:02.4529230Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T04:38:02.5008659Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T04:38:02.5521672Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T04:38:02.6016671Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T04:38:02.6500738Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T04:38:02.7052026Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T04:38:05.7106803Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T04:38:05.7109633Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T04:38:06.0913813Z |                                                                                |   0% of 2.2 MiB
2026-12-23T04:38:06.1198805Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T04:38:06.1329217Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T04:38:06.1396291Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T04:38:06.1443909Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T04:38:06.1479146Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T04:38:06.1516025Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T04:38:06.1544973Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T04:38:06.1569835Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T04:38:06.1590472Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T04:38:06.1659091Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T04:38:06.2204620Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T04:38:06.2207466Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T04:38:06.5808647Z |                                                                                |   0% of 131.6 MiB
2026-12-23T04:38:06.7085691Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T04:38:06.7554658Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T04:38:06.8058580Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T04:38:06.8479016Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T04:38:06.8853376Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T04:38:06.9166853Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T04:38:06.9446276Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T04:38:06.9828994Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T04:38:07.0129069Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T04:38:07.0394864Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T04:38:09.2210246Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T04:38:09.2609165Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T04:38:09.2609942Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T04:38:09.2635037Z shell: /usr/bin/bash -e {0}
2026-12-23T04:38:09.2635480Z ##[endgroup]
2026-12-23T04:38:09.2876014Z Reading package lists...
2026-12-23T04:38:09.4631468Z Building dependency tree...
2026-12-23T04:38:09.4639389Z Reading state information...
2026-12-23T04:38:09.5610448Z Solving dependencies...
2026-12-23T04:38:09.6623337Z The following additional packages will be installed:
2026-12-23T04:38:09.6632335Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T04:38:09.6640007Z Suggested packages:
2026-12-23T04:38:09.6640800Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T04:38:09.6641713Z   fonts-arphic-uming fonts-nanum
2026-12-23T04:38:09.7127383Z The following NEW packages will be installed:
2026-12-23T04:38:09.7136046Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T04:38:09.7338011Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:38:09.7338942Z Need to get 3607 kB of archives.
2026-12-23T04:38:09.7339671Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T04:38:09.7340473Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:38:09.7602691Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T04:38:09.7918734Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T04:38:09.8333838Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T04:38:09.8426647Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T04:38:10.1478773Z Fetched 3607 kB in 0s (21.5 MB/s)
2026-12-23T04:38:10.1705473Z Selecting previously unselected package poppler-data.
2026-12-23T04:38:10.1736661Z (Reading database ... 
2026-12-23T04:38:10.1737210Z (Reading database ... 5%
2026-12-23T04:38:10.1737804Z (Reading database ... 10%
2026-12-23T04:38:10.1738291Z (Reading database ... 15%
2026-12-23T04:38:10.1738751Z (Reading database ... 20%
2026-12-23T04:38:10.1739317Z (Reading database ... 25%
2026-12-23T04:38:10.1740173Z (Reading database ... 30%
2026-12-23T04:38:10.1740645Z (Reading database ... 35%
2026-12-23T04:38:10.1741099Z (Reading database ... 40%
2026-12-23T04:38:10.1741585Z (Reading database ... 45%
2026-12-23T04:38:10.1742112Z (Reading database ... 50%
2026-12-23T04:38:10.1766293Z (Reading database ... 55%
2026-12-23T04:38:10.1889366Z (Reading database ... 60%
2026-12-23T04:38:10.1910076Z (Reading database ... 65%
2026-12-23T04:38:10.1928071Z (Reading database ... 70%
2026-12-23T04:38:10.1947604Z (Reading database ... 75%
2026-12-23T04:38:10.2009341Z (Reading database ... 80%
2026-12-23T04:38:10.2169950Z (Reading database ... 85%
2026-12-23T04:38:10.2387530Z (Reading database ... 90%
2026-12-23T04:38:10.2495594Z (Reading database ... 95%
2026-12-23T04:38:10.2496016Z (Reading database ... 100%
2026-12-23T04:38:10.2496674Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T04:38:10.2538982Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T04:38:10.2551406Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T04:38:10.3832887Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T04:38:10.3966834Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T04:38:10.3988047Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:38:10.4224321Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T04:38:10.4356853Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:38:10.4368640Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:38:10.5140459Z Selecting previously unselected package poppler-utils.
2026-12-23T04:38:10.5272067Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:38:10.5283640Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:38:10.5800720Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:38:10.5830453Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T04:38:10.5934448Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:38:10.5955891Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:38:10.5982474Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:38:10.6099671Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:38:10.6116807Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:38:10.6131486Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:38:11.1161058Z 
2026-12-23T04:38:11.1161914Z Running kernel seems to be up-to-date.
2026-12-23T04:38:11.1162511Z 
2026-12-23T04:38:11.1162762Z Restarting services...
2026-12-23T04:38:11.1235188Z 
2026-12-23T04:38:11.1235811Z Service restarts being deferred:
2026-12-23T04:38:11.1236608Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:38:11.1237100Z 
2026-12-23T04:38:11.1237800Z No containers need to be restarted.
2026-12-23T04:38:11.1238698Z 
2026-12-23T04:38:11.1239066Z No user sessions are running outdated binaries.
2026-12-23T04:38:11.1239424Z 
2026-12-23T04:38:11.1239843Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:38:12.0697058Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T04:38:12.0697737Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T04:38:12.0721446Z shell: /usr/bin/bash -e {0}
2026-12-23T04:38:12.0721799Z env:
2026-12-23T04:38:12.0722480Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T04:38:12.0722929Z ##[endgroup]
2026-12-23T04:38:12.1158056Z TAP version 13
2026-12-23T04:38:12.8649686Z # Subtest: Chromium renders approved coverage
2026-12-23T04:38:12.8663751Z ok 1 - Chromium renders approved coverage
2026-12-23T04:38:12.8664326Z   ---
2026-12-23T04:38:12.8665053Z   duration_ms: 311.129331
2026-12-23T04:38:12.8665682Z   type: 'test'
2026-12-23T04:38:12.8666044Z   ...
2026-12-23T04:38:13.1683056Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:38:13.1684292Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:38:13.1685632Z   ---
2026-12-23T04:38:13.1686815Z   duration_ms: 231.047223
2026-12-23T04:38:13.1687510Z   type: 'test'
2026-12-23T04:38:13.1688236Z   ...
2026-12-23T04:38:13.1689020Z # Subtest: financial report rejects foreign site
2026-12-23T04:38:13.1692017Z ok 3 - financial report rejects foreign site
2026-12-23T04:38:13.1693313Z   ---
2026-12-23T04:38:13.1693718Z   duration_ms: 36.543503
2026-12-23T04:38:13.1694250Z   type: 'test'
2026-12-23T04:38:13.1694628Z   ...
2026-12-23T04:38:15.7104204Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T04:38:15.7105317Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T04:38:15.7112982Z   ---
2026-12-23T04:38:15.7113478Z   duration_ms: 903.850733
2026-12-23T04:38:15.7113872Z   type: 'test'
2026-12-23T04:38:15.7114168Z   ...
2026-12-23T04:38:15.7114731Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:38:15.7115541Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:38:15.7116100Z   ---
2026-12-23T04:38:15.7116390Z   duration_ms: 1713.632957
2026-12-23T04:38:15.7116724Z   type: 'test'
2026-12-23T04:38:15.7117288Z   ...
2026-12-23T04:38:15.7270230Z 1..5
2026-12-23T04:38:15.7271245Z # tests 5
2026-12-23T04:38:15.7272502Z # suites 0
2026-12-23T04:38:15.7272913Z # pass 5
2026-12-23T04:38:15.7273204Z # fail 0
2026-12-23T04:38:15.7273517Z # cancelled 0
2026-12-23T04:38:15.7273827Z # skipped 0
2026-12-23T04:38:15.7274089Z # todo 0
2026-12-23T04:38:15.7274506Z # duration_ms 3622.076718
2026-12-23T04:38:15.7386227Z ##[group]Run actions/upload-artifact@v4
2026-12-23T04:38:15.7386656Z with:
2026-12-23T04:38:15.7386978Z   name: synthetic-financial-visual-proof
2026-12-23T04:38:15.7387363Z   path: /tmp/competitive-financial*
2026-12-23T04:38:15.7387755Z   retention-days: 1
2026-12-23T04:38:15.7388074Z   if-no-files-found: error
2026-12-23T04:38:15.7388486Z   compression-level: 6
2026-12-23T04:38:15.7388797Z   overwrite: false
2026-12-23T04:38:15.7389092Z   include-hidden-files: false
2026-12-23T04:38:15.7389452Z ##[endgroup]
2026-12-23T04:38:15.9046350Z (node:3370) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:38:15.9047751Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:38:15.9133675Z With the provided path, there will be 2 files uploaded
2026-12-23T04:38:15.9134540Z Artifact name is valid!
2026-12-23T04:38:15.9135102Z Root directory input is valid!
2026-12-23T04:38:16.1134872Z Beginning upload of artifact content to blob storage
2026-12-23T04:38:16.1388651Z (node:3370) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T04:38:16.2076424Z Uploaded bytes 144881
2026-12-23T04:38:16.2287501Z Finished uploading artifact content to blob storage!
2026-12-23T04:38:16.2288781Z SHA256 digest of uploaded artifact zip is 5081459596a66a8593e2bc4fc0bc40aaed710a51b88437f71514775bdfd312aa
2026-12-23T04:38:16.2289731Z Finalizing artifact upload
2026-12-23T04:38:16.5528335Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17626994283
2026-12-23T04:38:16.5529769Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 144881 bytes. Artifact ID is 17626994283
2026-12-23T04:38:16.5535412Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51248646705/artifacts/17626994283
2026-12-23T04:38:16.5658736Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T04:38:16.5659444Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T04:38:16.5683568Z shell: /usr/bin/bash -e {0}
2026-12-23T04:38:16.5683955Z ##[endgroup]
2026-12-23T04:38:16.6128425Z TAP version 13
2026-12-23T04:38:17.0308486Z # (node:3389) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:38:17.0310176Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:38:18.9544141Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:38:18.9549712Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:38:18.9550708Z   ---
2026-12-23T04:38:18.9551317Z   duration_ms: 1921.804591
2026-12-23T04:38:18.9551913Z   type: 'test'
2026-12-23T04:38:18.9552611Z   ...
2026-12-23T04:38:20.7992061Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:38:20.7993402Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T04:38:20.7994085Z   ---
2026-12-23T04:38:20.7994525Z   duration_ms: 1840.393414
2026-12-23T04:38:20.7995052Z   type: 'test'
2026-12-23T04:38:20.7995513Z   ...
2026-12-23T04:38:20.9368458Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T04:38:20.9369473Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T04:38:20.9370084Z   ---
2026-12-23T04:38:20.9370612Z   duration_ms: 146.387839
2026-12-23T04:38:20.9371071Z   type: 'test'
2026-12-23T04:38:20.9371992Z   ...
2026-12-23T04:38:21.0666993Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T04:38:21.0668136Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T04:38:21.0668639Z   ---
2026-12-23T04:38:21.0669025Z   duration_ms: 129.716999
2026-12-23T04:38:21.0669644Z   type: 'test'
2026-12-23T04:38:21.0670012Z   ...
2026-12-23T04:38:21.1874833Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T04:38:21.1875919Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T04:38:21.1876778Z   ---
2026-12-23T04:38:21.1877114Z   duration_ms: 120.648272
2026-12-23T04:38:21.1877505Z   type: 'test'
2026-12-23T04:38:21.1877819Z   ...
2026-12-23T04:38:21.3037268Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T04:38:21.3038108Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T04:38:21.3038560Z   ---
2026-12-23T04:38:21.3038977Z   duration_ms: 116.073971
2026-12-23T04:38:21.3039350Z   type: 'test'
2026-12-23T04:38:21.3039678Z   ...
2026-12-23T04:38:21.4258855Z # Subtest: Chromium adapter generic unknown
2026-12-23T04:38:21.4259937Z ok 7 - Chromium adapter generic unknown
2026-12-23T04:38:21.4260596Z   ---
2026-12-23T04:38:21.4261182Z   duration_ms: 121.92027
2026-12-23T04:38:21.4261821Z   type: 'test'
2026-12-23T04:38:21.4262445Z   ...
2026-12-23T04:38:21.5487487Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T04:38:21.5488779Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T04:38:21.5489814Z   ---
2026-12-23T04:38:21.5490438Z   duration_ms: 122.331768
2026-12-23T04:38:21.5490992Z   type: 'test'
2026-12-23T04:38:21.5491415Z   ...
2026-12-23T04:38:21.7190707Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T04:38:21.7191906Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T04:38:21.7203292Z   ---
2026-12-23T04:38:21.7203784Z   duration_ms: 170.705004
2026-12-23T04:38:21.7204251Z   type: 'test'
2026-12-23T04:38:21.7204594Z   ...
2026-12-23T04:38:21.8805217Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T04:38:21.8806667Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T04:38:21.8807508Z   ---
2026-12-23T04:38:21.8808617Z   duration_ms: 161.380434
2026-12-23T04:38:21.8809063Z   type: 'test'
2026-12-23T04:38:21.8809382Z   ...
2026-12-23T04:38:22.0415038Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T04:38:22.0416854Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T04:38:22.0417824Z   ---
2026-12-23T04:38:22.0418337Z   duration_ms: 160.91131
2026-12-23T04:38:22.0419267Z   type: 'test'
2026-12-23T04:38:22.0419979Z   ...
2026-12-23T04:38:22.2289603Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T04:38:22.2290955Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T04:38:22.2291958Z   ---
2026-12-23T04:38:22.2292929Z   duration_ms: 187.480776
2026-12-23T04:38:22.2293748Z   type: 'test'
2026-12-23T04:38:22.2294429Z   ...
2026-12-23T04:38:22.4133379Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T04:38:22.4134775Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T04:38:22.4135756Z   ---
2026-12-23T04:38:22.4136408Z   duration_ms: 179.522229
2026-12-23T04:38:22.4137002Z   type: 'test'
2026-12-23T04:38:22.4137563Z   ...
2026-12-23T04:38:22.4138539Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T04:38:22.4145319Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T04:38:22.4146317Z   ---
2026-12-23T04:38:22.4146878Z   duration_ms: 0.814071
2026-12-23T04:38:22.4147503Z   type: 'test'
2026-12-23T04:38:22.4148021Z   ...
2026-12-23T04:38:22.4148880Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T04:38:22.4149823Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T04:38:22.4150530Z   ---
2026-12-23T04:38:22.4151094Z   duration_ms: 0.170437
2026-12-23T04:38:22.4151959Z   type: 'test'
2026-12-23T04:38:22.4152805Z   ...
2026-12-23T04:38:22.4153582Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T04:38:22.4154563Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T04:38:22.4155304Z   ---
2026-12-23T04:38:22.4155809Z   duration_ms: 0.138832
2026-12-23T04:38:22.4156373Z   type: 'test'
2026-12-23T04:38:22.4156942Z   ...
2026-12-23T04:38:22.4157830Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T04:38:22.4158985Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T04:38:22.4159804Z   ---
2026-12-23T04:38:22.4160351Z   duration_ms: 0.465842
2026-12-23T04:38:22.4160948Z   type: 'test'
2026-12-23T04:38:22.4161544Z   ...
2026-12-23T04:38:22.4162497Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T04:38:22.4163578Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T04:38:22.4164536Z   ---
2026-12-23T04:38:22.4165123Z   duration_ms: 0.145467
2026-12-23T04:38:22.4165795Z   type: 'test'
2026-12-23T04:38:22.4166330Z   ...
2026-12-23T04:38:22.4167644Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T04:38:22.4168739Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T04:38:22.4169382Z   ---
2026-12-23T04:38:22.4169992Z   duration_ms: 0.121579
2026-12-23T04:38:22.4170630Z   type: 'test'
2026-12-23T04:38:22.4171281Z   ...
2026-12-23T04:38:24.8514654Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:38:24.8516393Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:38:24.8517072Z   ---
2026-12-23T04:38:24.8524416Z   duration_ms: 2437.829511
2026-12-23T04:38:24.8524834Z   type: 'test'
2026-12-23T04:38:24.8525228Z   ...
2026-12-23T04:38:27.2269119Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:38:27.2270349Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:38:27.2271017Z   ---
2026-12-23T04:38:27.2271580Z   duration_ms: 2375.062058
2026-12-23T04:38:27.2272064Z   type: 'test'
2026-12-23T04:38:27.2272673Z   ...
2026-12-23T04:38:27.2273328Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T04:38:27.2274622Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T04:38:27.2275297Z   ---
2026-12-23T04:38:27.2275687Z   duration_ms: 0.584068
2026-12-23T04:38:27.2276191Z   type: 'test'
2026-12-23T04:38:27.2276533Z   ...
2026-12-23T04:38:29.6090603Z # Subtest: functional guarded platform fixture generic
2026-12-23T04:38:29.6091658Z ok 23 - functional guarded platform fixture generic
2026-12-23T04:38:29.6092749Z   ---
2026-12-23T04:38:29.6093160Z   duration_ms: 2382.193777
2026-12-23T04:38:29.6093523Z   type: 'test'
2026-12-23T04:38:29.6093832Z   ...
2026-12-23T04:38:31.9725118Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T04:38:31.9726076Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T04:38:31.9726832Z   ---
2026-12-23T04:38:31.9727308Z   duration_ms: 2363.438537
2026-12-23T04:38:31.9727803Z   type: 'test'
2026-12-23T04:38:31.9728287Z   ...
2026-12-23T04:38:34.3786774Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T04:38:34.3788116Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T04:38:34.3788822Z   ---
2026-12-23T04:38:34.3789465Z   duration_ms: 2405.616433
2026-12-23T04:38:34.3789959Z   type: 'test'
2026-12-23T04:38:34.3790359Z   ...
2026-12-23T04:38:36.7615771Z # Subtest: functional guarded platform fixture Magento
2026-12-23T04:38:36.7616777Z ok 26 - functional guarded platform fixture Magento
2026-12-23T04:38:36.7617440Z   ---
2026-12-23T04:38:36.7617901Z   duration_ms: 2383.007335
2026-12-23T04:38:36.7618401Z   type: 'test'
2026-12-23T04:38:36.7618858Z   ...
2026-12-23T04:38:39.1810735Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T04:38:39.1820467Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T04:38:39.1821456Z   ---
2026-12-23T04:38:39.1822101Z   duration_ms: 2408.463972
2026-12-23T04:38:39.1823015Z   type: 'test'
2026-12-23T04:38:39.1823604Z   ...
2026-12-23T04:38:39.1824341Z # Subtest: financial threshold boundaries after discount
2026-12-23T04:38:39.1825354Z ok 28 - financial threshold boundaries after discount
2026-12-23T04:38:39.1826052Z   ---
2026-12-23T04:38:39.1826593Z   duration_ms: 0.593898
2026-12-23T04:38:39.1827179Z   type: 'test'
2026-12-23T04:38:39.1827752Z   ...
2026-12-23T04:38:39.1828454Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:38:39.1829403Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:38:39.1830015Z   ---
2026-12-23T04:38:39.1830510Z   duration_ms: 0.264609
2026-12-23T04:38:39.1831027Z   type: 'test'
2026-12-23T04:38:39.1831530Z   ...
2026-12-23T04:38:39.1832564Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T04:38:39.1834073Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T04:38:39.1834826Z   ---
2026-12-23T04:38:39.1835311Z   duration_ms: 0.277608
2026-12-23T04:38:39.1835753Z   type: 'test'
2026-12-23T04:38:39.1836219Z   ...
2026-12-23T04:38:39.1836881Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T04:38:39.1837727Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T04:38:39.1838417Z   ---
2026-12-23T04:38:39.1839365Z   duration_ms: 0.143039
2026-12-23T04:38:39.1839905Z   type: 'test'
2026-12-23T04:38:39.1840339Z   ...
2026-12-23T04:38:39.3921167Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:38:39.3922561Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:38:39.3923315Z   ---
2026-12-23T04:38:39.3923712Z   duration_ms: 222.153423
2026-12-23T04:38:39.3924282Z   type: 'test'
2026-12-23T04:38:39.3924666Z   ...
2026-12-23T04:38:39.4041937Z 1..32
2026-12-23T04:38:39.4043403Z # tests 32
2026-12-23T04:38:39.4043935Z # suites 0
2026-12-23T04:38:39.4044432Z # pass 32
2026-12-23T04:38:39.4044782Z # fail 0
2026-12-23T04:38:39.4045214Z # cancelled 0
2026-12-23T04:38:39.4045525Z # skipped 0
2026-12-23T04:38:39.4045823Z # todo 0
2026-12-23T04:38:39.4046427Z # duration_ms 22801.967424
2026-12-23T04:38:39.4119064Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T04:38:39.4119629Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T04:38:39.4144425Z shell: /usr/bin/bash -e {0}
2026-12-23T04:38:39.4144799Z ##[endgroup]
2026-12-23T04:38:39.4569481Z TAP version 13
2026-12-23T04:38:39.8967454Z # (node:5480) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:38:39.8969022Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:38:39.9105675Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T04:38:39.9110163Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T04:38:39.9111054Z   ---
2026-12-23T04:38:39.9132100Z   duration_ms: 12.469305
2026-12-23T04:38:39.9133068Z   type: 'test'
2026-12-23T04:38:39.9133540Z   ...
2026-12-23T04:38:39.9134642Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:38:39.9135815Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:38:39.9136612Z   ---
2026-12-23T04:38:39.9137158Z   duration_ms: 1.177846
2026-12-23T04:38:39.9137698Z   type: 'test'
2026-12-23T04:38:39.9138279Z   ...
2026-12-23T04:38:39.9139003Z # Subtest: timeout before commit permits safe retry
2026-12-23T04:38:39.9139868Z ok 3 - timeout before commit permits safe retry
2026-12-23T04:38:39.9140587Z   ---
2026-12-23T04:38:39.9141147Z   duration_ms: 0.208252
2026-12-23T04:38:39.9141723Z   type: 'test'
2026-12-23T04:38:39.9142881Z   ...
2026-12-23T04:38:39.9154046Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T04:38:39.9159495Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T04:38:39.9160564Z   ---
2026-12-23T04:38:39.9161361Z   duration_ms: 0.194826
2026-12-23T04:38:39.9162030Z   type: 'test'
2026-12-23T04:38:39.9162865Z   ...
2026-12-23T04:38:39.9163737Z # Subtest: decline and cancellation never create orders
2026-12-23T04:38:39.9164763Z ok 5 - decline and cancellation never create orders
2026-12-23T04:38:39.9165590Z   ---
2026-12-23T04:38:39.9166234Z   duration_ms: 0.226842
2026-12-23T04:38:39.9166840Z   type: 'test'
2026-12-23T04:38:39.9167376Z   ...
2026-12-23T04:38:39.9168290Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:38:39.9169457Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:38:39.9170397Z   ---
2026-12-23T04:38:39.9170917Z   duration_ms: 11.472589
2026-12-23T04:38:39.9171435Z   type: 'test'
2026-12-23T04:38:39.9172051Z   ...
2026-12-23T04:38:40.4284250Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:38:40.4285599Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:38:40.4286560Z   ---
2026-12-23T04:38:40.4287152Z   duration_ms: 906.904364
2026-12-23T04:38:40.4288606Z   type: 'test'
2026-12-23T04:38:40.4289341Z   ...
2026-12-23T04:38:40.4455318Z 1..7
2026-12-23T04:38:40.4456108Z # tests 7
2026-12-23T04:38:40.4456406Z # suites 0
2026-12-23T04:38:40.4456791Z # pass 7
2026-12-23T04:38:40.4457210Z # fail 0
2026-12-23T04:38:40.4457590Z # cancelled 0
2026-12-23T04:38:40.4458033Z # skipped 0
2026-12-23T04:38:40.4458442Z # todo 0
2026-12-23T04:38:40.4458867Z # duration_ms 999.072393
2026-12-23T04:38:40.4529431Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T04:38:40.4529920Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T04:38:40.4554570Z shell: /usr/bin/bash -e {0}
2026-12-23T04:38:40.4554954Z ##[endgroup]
2026-12-23T04:38:40.5139845Z (node:5561) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:38:40.5140831Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:38:41.2704073Z 
2026-12-23T04:38:41.2705073Z Running 16 tests using 2 workers
2026-12-23T04:38:41.2706387Z 
2026-12-23T04:38:41.7622935Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (56ms)
2026-12-23T04:38:41.7721040Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (50ms)
2026-12-23T04:38:41.8033701Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (21ms)
2026-12-23T04:38:41.8054719Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (34ms)
2026-12-23T04:38:41.8271352Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (15ms)
2026-12-23T04:38:41.8436367Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (29ms)
2026-12-23T04:38:41.8473799Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (17ms)
2026-12-23T04:38:41.8664497Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (13ms)
2026-12-23T04:38:41.8774079Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (16ms)
2026-12-23T04:38:42.4214106Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (466ms)
2026-12-23T04:38:42.4307255Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (470ms)
2026-12-23T04:38:42.7833620Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (343ms)
2026-12-23T04:38:42.8971018Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (460ms)
2026-12-23T04:38:43.1727365Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (384ms)
2026-12-23T04:38:43.3031682Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (401ms)
2026-12-23T04:38:43.4597414Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (281ms)
2026-12-23T04:38:43.5064633Z 
2026-12-23T04:38:43.5069411Z   16 passed (2.4s)
2026-12-23T04:38:44.0374565Z 
2026-12-23T04:38:44.0375702Z Running 16 tests using 2 workers
2026-12-23T04:38:44.0376748Z 
2026-12-23T04:38:44.5597598Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (52ms)
2026-12-23T04:38:44.5895015Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (23ms)
2026-12-23T04:38:44.6135037Z   ✘   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (82ms)
2026-12-23T04:38:44.6549523Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (35ms)
2026-12-23T04:38:45.1540254Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (66ms)
2026-12-23T04:38:45.2228181Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (67ms)
2026-12-23T04:38:45.6796581Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (57ms)
2026-12-23T04:38:45.7552802Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (44ms)
2026-12-23T04:38:45.7761031Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (57ms)
2026-12-23T04:38:46.7729152Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (463ms)
2026-12-23T04:38:46.7804514Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (448ms)
2026-12-23T04:38:47.1488041Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (367ms)
2026-12-23T04:38:47.4370153Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (580ms)
2026-12-23T04:38:49.3035930Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (2.1s)
2026-12-23T04:38:49.6821699Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (1.7s)
2026-12-23T04:38:49.8899469Z   ✘  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (543ms)
2026-12-23T04:38:50.4874117Z 
2026-12-23T04:38:50.4881646Z 
2026-12-23T04:38:50.4893836Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T04:38:50.4894559Z 
2026-12-23T04:38:50.4894810Z     Error: API-TYPE price
2026-12-23T04:38:50.4895215Z 
2026-12-23T04:38:50.4895687Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:38:50.4896138Z 
2026-12-23T04:38:50.4896312Z     Expected: "number"
2026-12-23T04:38:50.4897118Z     Received: "string"
2026-12-23T04:38:50.4897367Z 
2026-12-23T04:38:50.4897708Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:38:50.4898517Z       38 |             const value=field(body,check.path);
2026-12-23T04:38:50.4899808Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:38:50.4901203Z          |                                                                                                                                            ^
2026-12-23T04:38:50.4902569Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:38:50.4903466Z       41 |           }
2026-12-23T04:38:50.4903920Z       42 |         }
2026-12-23T04:38:50.4905008Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-gXm8jk/tests/api.spec.ts:39:140
2026-12-23T04:38:50.4905595Z 
2026-12-23T04:38:50.4905843Z     Error: API-VALUE price
2026-12-23T04:38:50.4906098Z 
2026-12-23T04:38:50.4906902Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:38:50.4907303Z 
2026-12-23T04:38:50.4907545Z     Expected: 1200
2026-12-23T04:38:50.4907897Z     Received: "1200"
2026-12-23T04:38:50.4908234Z 
2026-12-23T04:38:50.4908668Z       38 |             const value=field(body,check.path);
2026-12-23T04:38:50.4909860Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:38:50.4911357Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:38:50.4912566Z          |                                                                                             ^
2026-12-23T04:38:50.4913242Z       41 |           }
2026-12-23T04:38:50.4913757Z       42 |         }
2026-12-23T04:38:50.4915085Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:38:50.4916856Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-gXm8jk/tests/api.spec.ts:40:93
2026-12-23T04:38:50.4917804Z 
2026-12-23T04:38:50.4919286Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T04:38:50.4919830Z 
2026-12-23T04:38:50.4920411Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:38:50.4921182Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:38:50.4921701Z     Usage:
2026-12-23T04:38:50.4921912Z 
2026-12-23T04:38:50.4922906Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:38:50.4923497Z 
2026-12-23T04:38:50.4924011Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:38:50.4924460Z 
2026-12-23T04:38:50.4924961Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:38:50.4925348Z 
2026-12-23T04:38:50.4925531Z     Error: API-CONTENT-TYPE
2026-12-23T04:38:50.4925702Z 
2026-12-23T04:38:50.4925942Z     expect(received).toMatch(expected)
2026-12-23T04:38:50.4926188Z 
2026-12-23T04:38:50.4926410Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T04:38:50.4926921Z     Received string:  "application/json-seq"
2026-12-23T04:38:50.4927182Z 
2026-12-23T04:38:50.4927414Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:38:50.4927962Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:38:50.4928703Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:38:50.4929252Z          |                                                 ^
2026-12-23T04:38:50.4929989Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:38:50.4930676Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:38:50.4931230Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:38:50.4931901Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-gXm8jk/tests/api.spec.ts:34:49
2026-12-23T04:38:50.4932430Z 
2026-12-23T04:38:50.4933054Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:38:50.4933511Z 
2026-12-23T04:38:50.4933966Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:38:50.4934654Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:38:50.4935113Z     Usage:
2026-12-23T04:38:50.4935301Z 
2026-12-23T04:38:50.4935767Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:38:50.4936181Z 
2026-12-23T04:38:50.4936578Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:38:50.4936927Z 
2026-12-23T04:38:50.4937420Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T04:38:50.4937796Z 
2026-12-23T04:38:50.4937983Z     Error: API-HEADER X-Stock-Version
2026-12-23T04:38:50.4938210Z 
2026-12-23T04:38:50.4938448Z     expect(received).toContain(expected) // indexOf
2026-12-23T04:38:50.4938726Z 
2026-12-23T04:38:50.4938862Z     Expected substring: "v2"
2026-12-23T04:38:50.4939298Z     Received string:    "v1"
2026-12-23T04:38:50.4939484Z 
2026-12-23T04:38:50.4939779Z       27 |         const headers = r.headers();
2026-12-23T04:38:50.4940251Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:38:50.4940903Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T04:38:50.4941489Z          |                                                                    ^
2026-12-23T04:38:50.4941893Z       30 |         }
2026-12-23T04:38:50.4942624Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T04:38:50.4943317Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:38:50.4944030Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-gXm8jk/tests/api.spec.ts:29:68
2026-12-23T04:38:50.4944436Z 
2026-12-23T04:38:50.4944891Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T04:38:50.4945335Z 
2026-12-23T04:38:50.4945738Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:38:50.4946618Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:38:50.4947116Z     Usage:
2026-12-23T04:38:50.4947332Z 
2026-12-23T04:38:50.4947792Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:38:50.4948194Z 
2026-12-23T04:38:50.4948570Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:38:50.4948920Z 
2026-12-23T04:38:50.4949341Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T04:38:50.4949682Z 
2026-12-23T04:38:50.4949833Z     Error: API-STATUS
2026-12-23T04:38:50.4950076Z 
2026-12-23T04:38:50.4950281Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:38:50.4950593Z 
2026-12-23T04:38:50.4950752Z     Expected: 204
2026-12-23T04:38:50.4951088Z     Received: 200
2026-12-23T04:38:50.4951274Z 
2026-12-23T04:38:50.4951534Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:38:50.4951909Z       24 |         }
2026-12-23T04:38:50.4952576Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:38:50.4953198Z          |                                          ^
2026-12-23T04:38:50.4953888Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:38:50.4954439Z       27 |         const headers = r.headers();
2026-12-23T04:38:50.4955010Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:38:50.4955643Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-gXm8jk/tests/api.spec.ts:25:42
2026-12-23T04:38:50.4956114Z 
2026-12-23T04:38:50.4956524Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T04:38:50.4956967Z 
2026-12-23T04:38:50.4957408Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:38:50.4958104Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:38:50.4958644Z     Usage:
2026-12-23T04:38:50.4958787Z 
2026-12-23T04:38:50.4959248Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:38:50.4959636Z 
2026-12-23T04:38:50.4960503Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:38:50.4960861Z 
2026-12-23T04:38:50.4961303Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T04:38:50.4961682Z 
2026-12-23T04:38:50.4961804Z     Error: API-JSON-PARSE
2026-12-23T04:38:50.4962087Z 
2026-12-23T04:38:50.4962560Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:38:50.4963366Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:38:50.4964109Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:38:50.4964675Z          |                                                           ^
2026-12-23T04:38:50.4965298Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:38:50.4965955Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:38:50.4966527Z       38 |             const value=field(body,check.path);
2026-12-23T04:38:50.4967272Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-gXm8jk/tests/api.spec.ts:35:59
2026-12-23T04:38:50.4968183Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-gXm8jk/tests/api.spec.ts:35:24
2026-12-23T04:38:50.4968544Z 
2026-12-23T04:38:50.4969253Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T04:38:50.4969844Z 
2026-12-23T04:38:50.4970338Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:38:50.4971204Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:38:50.4971981Z     Usage:
2026-12-23T04:38:50.4972349Z 
2026-12-23T04:38:50.4972841Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:38:50.4973403Z 
2026-12-23T04:38:50.4974035Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:38:50.4974450Z 
2026-12-23T04:38:50.4974981Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T04:38:50.4975472Z 
2026-12-23T04:38:50.4975842Z     Error: API-STATUS
2026-12-23T04:38:50.4976213Z 
2026-12-23T04:38:50.4976693Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:38:50.4977068Z 
2026-12-23T04:38:50.4977237Z     Expected: 404
2026-12-23T04:38:50.4977615Z     Received: 403
2026-12-23T04:38:50.4977830Z 
2026-12-23T04:38:50.4978067Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:38:50.4978725Z       24 |         }
2026-12-23T04:38:50.4979219Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:38:50.4979790Z          |                                          ^
2026-12-23T04:38:50.4980613Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:38:50.4981255Z       27 |         const headers = r.headers();
2026-12-23T04:38:50.4981935Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:38:50.4982753Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-gXm8jk/tests/api.spec.ts:25:42
2026-12-23T04:38:50.4983311Z 
2026-12-23T04:38:50.4983909Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T04:38:50.4984379Z 
2026-12-23T04:38:50.4985035Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:38:50.4985929Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:38:50.4986566Z     Usage:
2026-12-23T04:38:50.4986771Z 
2026-12-23T04:38:50.4987387Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:38:50.4987887Z 
2026-12-23T04:38:50.4988444Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:38:50.4988818Z 
2026-12-23T04:38:50.4989383Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T04:38:50.4989943Z 
2026-12-23T04:38:50.4990147Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T04:38:50.4990386Z 
2026-12-23T04:38:50.4990812Z     expect(received).toHaveLength(expected)
2026-12-23T04:38:50.4991045Z 
2026-12-23T04:38:50.4991231Z     Expected length: 1
2026-12-23T04:38:50.4991573Z     Received length: 2
2026-12-23T04:38:50.4992098Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T04:38:50.4992601Z 
2026-12-23T04:38:50.4992854Z       40 |         const body=await r.json();
2026-12-23T04:38:50.4993339Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T04:38:50.4993955Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T04:38:50.4994473Z          |                                                   ^
2026-12-23T04:38:50.4995263Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T04:38:50.4995908Z       44 |       });
2026-12-23T04:38:50.4996219Z       45 |     }
2026-12-23T04:38:50.4996830Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-gXm8jk/tests/sandbox.spec.ts:42:51
2026-12-23T04:38:50.4997213Z 
2026-12-23T04:38:50.4997657Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:38:50.4998549Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T04:38:50.4999357Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:38:50.4999683Z 
2026-12-23T04:38:50.5000051Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:38:50.5000841Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T04:38:50.5001602Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:38:50.5001919Z 
2026-12-23T04:38:50.5002595Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T04:38:50.5003055Z 
2026-12-23T04:38:50.5003487Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:38:50.5004218Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:38:50.5004798Z     Usage:
2026-12-23T04:38:50.5004944Z 
2026-12-23T04:38:50.5005438Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:38:50.5005931Z 
2026-12-23T04:38:50.5006319Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:38:50.5006605Z 
2026-12-23T04:38:50.5007025Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T04:38:50.5007414Z 
2026-12-23T04:38:50.5007582Z     Error: CRM-RECEIPT-MISSING
2026-12-23T04:38:50.5007811Z 
2026-12-23T04:38:50.5008087Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:38:50.5008332Z 
2026-12-23T04:38:50.5008506Z     - Expected  - 6
2026-12-23T04:38:50.5008844Z     + Received  + 1
2026-12-23T04:38:50.5009043Z 
2026-12-23T04:38:50.5009182Z     - Array [
2026-12-23T04:38:50.5009527Z     -   Object {
2026-12-23T04:38:50.5009899Z     -     "email": "qa@example.invalid",
2026-12-23T04:38:50.5010382Z     -     "message": "Synthetic QA fixture message",
2026-12-23T04:38:50.5010748Z     -   },
2026-12-23T04:38:50.5011015Z     - ]
2026-12-23T04:38:50.5011401Z     + Array []
2026-12-23T04:38:50.5011547Z 
2026-12-23T04:38:50.5011799Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T04:38:50.5012603Z       72 |       const body=await r.json();
2026-12-23T04:38:50.5013348Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T04:38:50.5014024Z          |                                                   ^
2026-12-23T04:38:50.5014488Z       74 |     });
2026-12-23T04:38:50.5014768Z       75 |   });
2026-12-23T04:38:50.5015099Z       76 | }
2026-12-23T04:38:50.5015634Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-gXm8jk/tests/sandbox.spec.ts:73:51
2026-12-23T04:38:50.5016121Z 
2026-12-23T04:38:50.5016633Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:38:50.5017393Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T04:38:50.5018179Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:38:50.5018484Z 
2026-12-23T04:38:50.5018899Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:38:50.5019598Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T04:38:50.5020394Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:38:50.5020713Z 
2026-12-23T04:38:50.5021124Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T04:38:50.5021574Z 
2026-12-23T04:38:50.5022043Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:38:50.5023266Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:38:50.5023765Z     Usage:
2026-12-23T04:38:50.5024007Z 
2026-12-23T04:38:50.5024562Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:38:50.5025001Z 
2026-12-23T04:38:50.5025368Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:38:50.5025794Z 
2026-12-23T04:38:50.5025993Z   8 failed
2026-12-23T04:38:50.5026699Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T04:38:50.5027904Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:38:50.5029200Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T04:38:50.5030411Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T04:38:50.5031760Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T04:38:50.5033284Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T04:38:50.5034517Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T04:38:50.5035802Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T04:38:50.5036575Z   8 passed (5.9s)
2026-12-23T04:38:51.0221028Z 
2026-12-23T04:38:51.0222117Z Running 16 tests using 2 workers
2026-12-23T04:38:51.0223055Z 
2026-12-23T04:38:51.5237174Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (57ms)
2026-12-23T04:38:51.5560063Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (22ms)
2026-12-23T04:38:51.5611341Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (49ms)
2026-12-23T04:38:51.5923401Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (22ms)
2026-12-23T04:38:51.6110514Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (11ms)
2026-12-23T04:38:51.6254106Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (11ms)
2026-12-23T04:38:51.6443758Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (15ms)
2026-12-23T04:38:51.6587230Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (10ms)
2026-12-23T04:38:51.7808976Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (191ms)
2026-12-23T04:38:52.0823708Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (358ms)
2026-12-23T04:38:52.4242666Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (331ms)
2026-12-23T04:38:52.8599896Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (435ms)
2026-12-23T04:38:52.9095611Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (473ms)
2026-12-23T04:38:53.2678613Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (401ms)
2026-12-23T04:38:53.3715004Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (450ms)
2026-12-23T04:38:53.5624309Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (290ms)
2026-12-23T04:38:53.6157711Z 
2026-12-23T04:38:53.6162139Z 
2026-12-23T04:38:53.6170367Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:38:53.6171050Z 
2026-12-23T04:38:53.6171246Z     Error: API-VALUE items
2026-12-23T04:38:53.6171616Z 
2026-12-23T04:38:53.6171950Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:38:53.6172490Z 
2026-12-23T04:38:53.6172740Z     - Expected  - 1
2026-12-23T04:38:53.6173167Z     + Received  + 1
2026-12-23T04:38:53.6173345Z 
2026-12-23T04:38:53.6173543Z       Array [
2026-12-23T04:38:53.6173851Z         Object {
2026-12-23T04:38:53.6174148Z           "page": 2,
2026-12-23T04:38:53.6174540Z     -     "sku": "T44",
2026-12-23T04:38:53.6174887Z     +     "sku": "T43",
2026-12-23T04:38:53.6175208Z         },
2026-12-23T04:38:53.6175561Z       ]
2026-12-23T04:38:53.6175699Z 
2026-12-23T04:38:53.6175942Z       38 |             const value=field(body,check.path);
2026-12-23T04:38:53.6176822Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:38:53.6177720Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:38:53.6178559Z          |                                                                                             ^
2026-12-23T04:38:53.6179185Z       41 |           }
2026-12-23T04:38:53.6180569Z       42 |         }
2026-12-23T04:38:53.6181899Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:38:53.6183627Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-gXm8jk/tests/api.spec.ts:40:93
2026-12-23T04:38:53.6318666Z 
2026-12-23T04:38:53.6319755Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:38:53.6320432Z 
2026-12-23T04:38:53.6321010Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:38:53.6321671Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:38:53.6322079Z     Usage:
2026-12-23T04:38:53.6322384Z 
2026-12-23T04:38:53.6322833Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:38:53.6323256Z 
2026-12-23T04:38:53.6323729Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:38:53.6324000Z 
2026-12-23T04:38:53.6324102Z   1 failed
2026-12-23T04:38:53.6324599Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:38:53.6325031Z   15 passed (2.6s)
2026-12-23T04:38:53.6325988Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T04:38:53.6530821Z Post job cleanup.
2026-12-23T04:38:53.7760030Z (node:6560) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:38:53.7760853Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:38:53.8001571Z Post job cleanup.
2026-12-23T04:38:53.8887226Z [command]/usr/bin/git version
2026-12-23T04:38:53.8927448Z git version 2.56.1
2026-12-23T04:38:53.8962152Z Temporarily overriding HOME='/home/runner/work/_temp/ec7c646e-90bd-45ae-a3c8-9b50bf1261eb' before making global git config changes
2026-12-23T04:38:53.8963920Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:38:53.8966660Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:38:53.9004828Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:38:53.9039634Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:38:53.9300085Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:38:53.9346545Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:38:53.9687317Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:38:53.9723253Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:38:54.0134006Z Cleaning up orphan processes
2026-12-23T04:38:54.0439384Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
