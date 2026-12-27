2026-12-23T05:51:03.2698575Z Current runner version: '2.338.2'
2026-12-23T05:51:03.2718589Z ##[group]Runner Image Provisioner
2026-12-23T05:51:03.2719228Z Hosted Compute Agent
2026-12-23T05:51:03.2719592Z Version: 20261207.648
2026-12-23T05:51:03.2720015Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T05:51:03.2720481Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T05:51:03.2720890Z Worker ID: {d544195a-22f2-4fd6-81b6-0d3e52eb52aa}
2026-12-23T05:51:03.2721293Z Region: westus
2026-12-23T05:51:03.2721664Z Cloud: Azure
2026-12-23T05:51:03.2722018Z ##[endgroup]
2026-12-23T05:51:03.2722846Z ##[group]Operating System
2026-12-23T05:51:03.2723221Z Ubuntu
2026-12-23T05:51:03.2723552Z 26.04.1
2026-12-23T05:51:03.2723903Z LTS
2026-12-23T05:51:03.2724237Z ##[endgroup]
2026-12-23T05:51:03.2725112Z ##[group]Runner Image
2026-12-23T05:51:03.2725494Z Image: ubuntu-26.04
2026-12-23T05:51:03.2725833Z Version: 20261214.36.1
2026-12-23T05:51:03.2726681Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T05:51:03.2727564Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T05:51:03.2728135Z ##[endgroup]
2026-12-23T05:51:03.2728843Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T05:51:03.2730273Z Contents: read
2026-12-23T05:51:03.2730627Z Metadata: read
2026-12-23T05:51:03.2731017Z ##[endgroup]
2026-12-23T05:51:03.2732493Z Secret source: Actions
2026-12-23T05:51:03.2733137Z Cache mode: write
2026-12-23T05:51:03.2733570Z Prepare workflow directory
2026-12-23T05:51:03.2953405Z Prepare all required actions
2026-12-23T05:51:03.3000014Z Getting action download info
2026-12-23T05:51:03.7639722Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T05:51:03.8754334Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T05:51:03.9821611Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T05:51:04.1569008Z Complete job name: dashboard
2026-12-23T05:51:04.2167881Z ##[group]Run actions/checkout@v4
2026-12-23T05:51:04.2168334Z with:
2026-12-23T05:51:04.2168607Z   persist-credentials: false
2026-12-23T05:51:04.2168934Z   repository: babis96/QA-Workstation-
2026-12-23T05:51:04.2171252Z   token: ***
2026-12-23T05:51:04.2171512Z   ssh-strict: true
2026-12-23T05:51:04.2171771Z   ssh-user: git
2026-12-23T05:51:04.2172025Z   clean: true
2026-12-23T05:51:04.2172295Z   sparse-checkout-cone-mode: true
2026-12-23T05:51:04.2172602Z   fetch-depth: 1
2026-12-23T05:51:04.2172867Z   fetch-tags: false
2026-12-23T05:51:04.2173149Z   show-progress: true
2026-12-23T05:51:04.2173414Z   lfs: false
2026-12-23T05:51:04.2173658Z   submodules: false
2026-12-23T05:51:04.2173926Z   set-safe-directory: true
2026-12-23T05:51:04.2174224Z   allow-unsafe-pr-checkout: false
2026-12-23T05:51:04.2174602Z ##[endgroup]
2026-12-23T05:51:04.2855074Z Syncing repository: babis96/QA-Workstation-
2026-12-23T05:51:04.2857095Z ##[group]Getting Git version info
2026-12-23T05:51:04.2858010Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:51:04.2859265Z [command]/usr/bin/git version
2026-12-23T05:51:04.2895838Z git version 2.56.1
2026-12-23T05:51:04.2910029Z ##[endgroup]
2026-12-23T05:51:04.2920403Z Temporarily overriding HOME='/home/runner/work/_temp/2e2d65a1-22fa-4507-b8aa-3aa09eba8abc' before making global git config changes
2026-12-23T05:51:04.2921845Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:51:04.2923694Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:51:04.2981739Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:51:04.2984389Z ##[group]Initializing the repository
2026-12-23T05:51:04.2989156Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:51:04.3082565Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T05:51:04.3084481Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T05:51:04.3085668Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T05:51:04.3086905Z hint: call:
2026-12-23T05:51:04.3087380Z hint:
2026-12-23T05:51:04.3088140Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T05:51:04.3102643Z hint:
2026-12-23T05:51:04.3106293Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T05:51:04.3114490Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T05:51:04.3115374Z hint:
2026-12-23T05:51:04.3115951Z hint: 	git branch -m <name>
2026-12-23T05:51:04.3116418Z hint:
2026-12-23T05:51:04.3116832Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T05:51:04.3117471Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T05:51:04.3119007Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T05:51:04.3196083Z ##[endgroup]
2026-12-23T05:51:04.3199139Z ##[group]Disabling automatic garbage collection
2026-12-23T05:51:04.3203146Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T05:51:04.3257982Z ##[endgroup]
2026-12-23T05:51:04.3258774Z ##[group]Setting up auth
2026-12-23T05:51:04.3259555Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:51:04.3296638Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:51:04.3844529Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:51:04.3873317Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:51:04.4122914Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:51:04.4152096Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:51:04.4377386Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T05:51:04.4413014Z ##[endgroup]
2026-12-23T05:51:04.4413708Z ##[group]Fetching the repository
2026-12-23T05:51:04.4420573Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +30686fd33eda4cdb1fbf451ddc479ac250072f2e:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:51:05.0510999Z From https://github.com/babis96/QA-Workstation-
2026-12-23T05:51:05.0512549Z  * [new ref]         30686fd33eda4cdb1fbf451ddc479ac250072f2e -> origin/design/qa-competitive-advantage
2026-12-23T05:51:05.0515878Z ##[endgroup]
2026-12-23T05:51:05.0517305Z ##[group]Determining the checkout info
2026-12-23T05:51:05.0518715Z ##[endgroup]
2026-12-23T05:51:05.0519533Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T05:51:05.0719870Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T05:51:05.0749664Z ##[group]Checking out the ref
2026-12-23T05:51:05.0753814Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:51:05.1013072Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T05:51:05.1015593Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T05:51:05.1023536Z ##[endgroup]
2026-12-23T05:51:05.1063956Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T05:51:05.1086043Z 30686fd33eda4cdb1fbf451ddc479ac250072f2e
2026-12-23T05:51:05.1094333Z ##[group]Removing auth
2026-12-23T05:51:05.1097246Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:51:05.1123489Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:51:05.1343914Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:51:05.1364010Z http.https://github.com/.extraheader
2026-12-23T05:51:05.1439045Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T05:51:05.1444639Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:51:05.1609667Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:51:05.1638039Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:51:05.1853960Z ##[endgroup]
2026-12-23T05:51:05.2105205Z ##[group]Run actions/setup-node@v4
2026-12-23T05:51:05.2105884Z with:
2026-12-23T05:51:05.2106372Z   node-version: 22
2026-12-23T05:51:05.2106900Z   always-auth: false
2026-12-23T05:51:05.2107453Z   check-latest: false
2026-12-23T05:51:05.2113133Z   token: ***
2026-12-23T05:51:05.2113644Z ##[endgroup]
2026-12-23T05:51:05.3115961Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T05:51:05.3120644Z (node:2186) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:51:05.3123291Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:51:05.3125621Z ##[group]Environment details
2026-12-23T05:51:05.6072846Z node: v22.24.0
2026-12-23T05:51:05.6073521Z npm: 10.9.9
2026-12-23T05:51:05.6074143Z yarn: 1.22.22
2026-12-23T05:51:05.6075764Z ##[endgroup]
2026-12-23T05:51:05.6218129Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T05:51:05.6219366Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T05:51:05.6262077Z shell: /usr/bin/bash -e {0}
2026-12-23T05:51:05.6262735Z ##[endgroup]
2026-12-23T05:51:05.6673203Z TAP version 13
2026-12-23T05:51:05.8431235Z # Subtest: missing approval never reports coverage
2026-12-23T05:51:05.8433612Z ok 1 - missing approval never reports coverage
2026-12-23T05:51:05.8435820Z   ---
2026-12-23T05:51:05.8436916Z   duration_ms: 30.910523
2026-12-23T05:51:05.8437970Z   type: 'test'
2026-12-23T05:51:05.8438889Z   ...
2026-12-23T05:51:05.8440079Z # Subtest: approved scope retains missing requirements
2026-12-23T05:51:05.8441726Z ok 2 - approved scope retains missing requirements
2026-12-23T05:51:05.8443086Z   ---
2026-12-23T05:51:05.8443934Z   duration_ms: 30.242533
2026-12-23T05:51:05.8445091Z   type: 'test'
2026-12-23T05:51:05.8445979Z   ...
2026-12-23T05:51:05.8446946Z # Subtest: wrong run fails closed
2026-12-23T05:51:05.8447993Z ok 3 - wrong run fails closed
2026-12-23T05:51:05.8448921Z   ---
2026-12-23T05:51:05.8449653Z   duration_ms: 29.612918
2026-12-23T05:51:05.8450518Z   type: 'test'
2026-12-23T05:51:05.8451271Z   ...
2026-12-23T05:51:05.8452289Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T05:51:05.8453647Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T05:51:05.8454944Z   ---
2026-12-23T05:51:05.8455645Z   duration_ms: 30.129811
2026-12-23T05:51:05.8456553Z   type: 'test'
2026-12-23T05:51:05.8457359Z   ...
2026-12-23T05:51:05.8458248Z # Subtest: out of scope fails closed
2026-12-23T05:51:05.8459440Z ok 5 - out of scope fails closed
2026-12-23T05:51:05.8460379Z   ---
2026-12-23T05:51:05.8461167Z   duration_ms: 27.353814
2026-12-23T05:51:05.8462093Z   type: 'test'
2026-12-23T05:51:05.8462882Z   ...
2026-12-23T05:51:05.8510672Z 1..5
2026-12-23T05:51:05.8511416Z # tests 5
2026-12-23T05:51:05.8512714Z # suites 0
2026-12-23T05:51:05.8513468Z # pass 5
2026-12-23T05:51:05.8514169Z # fail 0
2026-12-23T05:51:05.8514809Z # cancelled 0
2026-12-23T05:51:05.8515383Z # skipped 0
2026-12-23T05:51:05.8515858Z # todo 0
2026-12-23T05:51:05.8516384Z # duration_ms 192.741414
2026-12-23T05:51:05.8613328Z ##[group]Run npm ci --ignore-scripts
2026-12-23T05:51:05.8614036Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T05:51:05.8647775Z shell: /usr/bin/bash -e {0}
2026-12-23T05:51:05.8648355Z ##[endgroup]
2026-12-23T05:51:06.4684606Z 
2026-12-23T05:51:06.4686041Z added 5 packages, and audited 6 packages in 563ms
2026-12-23T05:51:06.4689861Z 
2026-12-23T05:51:06.4690459Z found 0 vulnerabilities
2026-12-23T05:51:06.5058572Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T05:51:06.5059629Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T05:51:06.5093771Z shell: /usr/bin/bash -e {0}
2026-12-23T05:51:06.5094333Z ##[endgroup]
2026-12-23T05:51:06.9532101Z Installing dependencies...
2026-12-23T05:51:06.9595579Z Switching to root user to install dependencies...
2026-12-23T05:51:07.0360358Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:51:07.0697294Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T05:51:07.0887270Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T05:51:07.0905999Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T05:51:07.0943096Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T05:51:07.0979347Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T05:51:07.1115079Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T05:51:07.1316966Z Get:8 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T05:51:07.1391127Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T05:51:07.1430177Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T05:51:07.1476650Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T05:51:07.1508679Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T05:51:07.1556500Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T05:51:07.1557507Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T05:51:07.1566662Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T05:51:07.1575956Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T05:51:07.1693201Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T05:51:07.1724317Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T05:51:07.2227039Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T05:51:07.2236062Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T05:51:07.2254347Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T05:51:07.2264021Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T05:51:07.2271971Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T05:51:09.4175033Z Fetched 6229 kB in 0s (15.7 MB/s)
2026-12-23T05:51:09.9572456Z Reading package lists...
2026-12-23T05:51:09.9811436Z Reading package lists...
2026-12-23T05:51:10.1557634Z Building dependency tree...
2026-12-23T05:51:10.1565447Z Reading state information...
2026-12-23T05:51:10.1925578Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T05:51:10.1926032Z libasound2t64 set to manually installed.
2026-12-23T05:51:10.1926456Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:51:10.1926855Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T05:51:10.1927236Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:51:10.1927586Z libatk1.0-0t64 set to manually installed.
2026-12-23T05:51:10.1927966Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:51:10.1929036Z libatspi2.0-0t64 set to manually installed.
2026-12-23T05:51:10.1929550Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T05:51:10.1929864Z libcairo2 set to manually installed.
2026-12-23T05:51:10.1930205Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T05:51:10.1930569Z libcups2t64 set to manually installed.
2026-12-23T05:51:10.1930911Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T05:51:10.1931244Z libdbus-1-3 set to manually installed.
2026-12-23T05:51:10.1931602Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T05:51:10.1931938Z libdrm2 set to manually installed.
2026-12-23T05:51:10.1932303Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T05:51:10.1932643Z libgbm1 set to manually installed.
2026-12-23T05:51:10.1932986Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T05:51:10.1933371Z libglib2.0-0t64 set to manually installed.
2026-12-23T05:51:10.1933742Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T05:51:10.1934062Z libnspr4 set to manually installed.
2026-12-23T05:51:10.1934400Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T05:51:10.1934839Z libnss3 set to manually installed.
2026-12-23T05:51:10.1935189Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T05:51:10.1935512Z libx11-6 set to manually installed.
2026-12-23T05:51:10.1935827Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T05:51:10.1936207Z libxcb1 set to manually installed.
2026-12-23T05:51:10.1936556Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T05:51:10.1936903Z libxcomposite1 set to manually installed.
2026-12-23T05:51:10.1937233Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T05:51:10.1937550Z libxdamage1 set to manually installed.
2026-12-23T05:51:10.1937883Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T05:51:10.1938202Z libxext6 set to manually installed.
2026-12-23T05:51:10.1938531Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T05:51:10.1938858Z libxfixes3 set to manually installed.
2026-12-23T05:51:10.1939183Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T05:51:10.1939513Z libxkbcommon0 set to manually installed.
2026-12-23T05:51:10.1939863Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T05:51:10.1940186Z libxrandr2 set to manually installed.
2026-12-23T05:51:10.1940524Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T05:51:10.1940932Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T05:51:10.1941370Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T05:51:10.1941718Z libfontconfig1 set to manually installed.
2026-12-23T05:51:10.1942088Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T05:51:10.1942454Z libfreetype6 set to manually installed.
2026-12-23T05:51:10.1942827Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T05:51:10.1943189Z fonts-liberation set to manually installed.
2026-12-23T05:51:10.2506774Z Solving dependencies...
2026-12-23T05:51:10.3213461Z The following additional packages will be installed:
2026-12-23T05:51:10.3218836Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T05:51:10.3226310Z Recommended packages:
2026-12-23T05:51:10.3226604Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T05:51:10.3420043Z The following NEW packages will be installed:
2026-12-23T05:51:10.3420379Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T05:51:10.3427498Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T05:51:10.3427883Z   xfonts-utils
2026-12-23T05:51:10.3433214Z The following packages will be upgraded:
2026-12-23T05:51:10.3437738Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T05:51:10.3613428Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T05:51:10.3613861Z Need to get 22.2 MB of archives.
2026-12-23T05:51:10.3614233Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T05:51:10.3614826Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:51:10.4069225Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T05:51:10.4325471Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T05:51:10.4578210Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T05:51:10.4595411Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T05:51:10.4772235Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T05:51:10.5261268Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T05:51:10.5270707Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T05:51:10.5281755Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T05:51:10.5301672Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T05:51:10.5338895Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T05:51:10.5351563Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T05:51:10.5379093Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T05:51:10.8537727Z Fetched 22.2 MB in 0s (117 MB/s)
2026-12-23T05:51:10.8865261Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T05:51:10.9100574Z (Reading database ... 
2026-12-23T05:51:10.9101128Z (Reading database ... 5%
2026-12-23T05:51:10.9101454Z (Reading database ... 10%
2026-12-23T05:51:10.9101621Z (Reading database ... 15%
2026-12-23T05:51:10.9101774Z (Reading database ... 20%
2026-12-23T05:51:10.9101920Z (Reading database ... 25%
2026-12-23T05:51:10.9102070Z (Reading database ... 30%
2026-12-23T05:51:10.9102229Z (Reading database ... 35%
2026-12-23T05:51:10.9102375Z (Reading database ... 40%
2026-12-23T05:51:10.9102520Z (Reading database ... 45%
2026-12-23T05:51:10.9102666Z (Reading database ... 50%
2026-12-23T05:51:11.0224829Z (Reading database ... 55%
2026-12-23T05:51:11.0809626Z (Reading database ... 60%
2026-12-23T05:51:11.1291287Z (Reading database ... 65%
2026-12-23T05:51:11.1470556Z (Reading database ... 70%
2026-12-23T05:51:11.1653469Z (Reading database ... 75%
2026-12-23T05:51:11.2815548Z (Reading database ... 80%
2026-12-23T05:51:11.4239268Z (Reading database ... 85%
2026-12-23T05:51:11.6255140Z (Reading database ... 90%
2026-12-23T05:51:11.7773960Z (Reading database ... 95%
2026-12-23T05:51:11.7774483Z (Reading database ... 100%
2026-12-23T05:51:11.7774898Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T05:51:11.7811165Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T05:51:11.7965212Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:51:11.9158371Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T05:51:11.9264892Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T05:51:11.9272396Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:51:12.0223846Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T05:51:12.0331479Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T05:51:12.0339995Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:51:12.0570436Z Selecting previously unselected package fonts-unifont.
2026-12-23T05:51:12.0675523Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T05:51:12.0682604Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:51:12.2912936Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T05:51:12.3020269Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T05:51:12.3137355Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:51:12.4919186Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:51:12.4953030Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:51:12.5318207Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:51:12.5346826Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:51:12.5744240Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:51:12.5778832Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:51:12.6094017Z Selecting previously unselected package xfonts-encodings.
2026-12-23T05:51:12.6206455Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T05:51:12.6215117Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:51:12.6551004Z Selecting previously unselected package xfonts-utils.
2026-12-23T05:51:12.6659827Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T05:51:12.6667066Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:51:12.7565615Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T05:51:12.7699696Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T05:51:12.7708517Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:51:12.8098428Z Selecting previously unselected package xfonts-scalable.
2026-12-23T05:51:12.8212502Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T05:51:12.8223461Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:51:12.8778136Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:51:12.8807886Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:51:12.8947667Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:51:12.8971688Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:51:12.8995060Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:51:12.9016619Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:51:12.9074016Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T05:51:12.9306415Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:51:12.9327516Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:51:12.9351593Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:51:12.9374116Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:51:12.9437802Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:51:12.9827291Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:51:13.0179850Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:51:13.1717519Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:51:13.1740087Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:51:13.1755079Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:51:13.6908586Z 
2026-12-23T05:51:13.6909215Z Running kernel seems to be up-to-date.
2026-12-23T05:51:13.6909823Z 
2026-12-23T05:51:13.6928653Z Restarting services...
2026-12-23T05:51:13.6988082Z 
2026-12-23T05:51:13.6988677Z Service restarts being deferred:
2026-12-23T05:51:13.6991205Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:51:13.6991390Z 
2026-12-23T05:51:13.6992352Z No containers need to be restarted.
2026-12-23T05:51:13.6992470Z 
2026-12-23T05:51:13.6992600Z No user sessions are running outdated binaries.
2026-12-23T05:51:13.6992730Z 
2026-12-23T05:51:13.6992884Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:51:14.5688739Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T05:51:14.9537619Z |                                                                                |   0% of 207.9 MiB
2026-12-23T05:51:15.8275970Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T05:51:16.0940682Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T05:51:16.3809039Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T05:51:16.7358453Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T05:51:17.0472817Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T05:51:17.5386948Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T05:51:17.9987607Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T05:51:18.2074057Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T05:51:18.6692694Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T05:51:19.0252882Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T05:51:20.9846293Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T05:51:20.9849717Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T05:51:21.2413864Z |                                                                                |   0% of 2.2 MiB
2026-12-23T05:51:21.2458681Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T05:51:21.2495908Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T05:51:21.2508167Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T05:51:21.2528614Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T05:51:21.2531077Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T05:51:21.2541168Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T05:51:21.2557299Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T05:51:21.2562002Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T05:51:21.2569772Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T05:51:21.2575854Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T05:51:21.2960360Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T05:51:21.2963474Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T05:51:21.5874566Z |                                                                                |   0% of 131.6 MiB
2026-12-23T05:51:21.7166846Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T05:51:21.7859231Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T05:51:21.8533365Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T05:51:21.9247976Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T05:51:21.9916205Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T05:51:22.0811677Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T05:51:22.1547229Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T05:51:22.2457454Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T05:51:22.3326827Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T05:51:22.4037481Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T05:51:23.7106485Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T05:51:23.7332574Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T05:51:23.7332831Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T05:51:23.7366961Z shell: /usr/bin/bash -e {0}
2026-12-23T05:51:23.7367128Z ##[endgroup]
2026-12-23T05:51:23.7585222Z Reading package lists...
2026-12-23T05:51:23.9533872Z Building dependency tree...
2026-12-23T05:51:23.9540151Z Reading state information...
2026-12-23T05:51:24.0569368Z Solving dependencies...
2026-12-23T05:51:24.1749793Z The following additional packages will be installed:
2026-12-23T05:51:24.1756939Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T05:51:24.1766347Z Suggested packages:
2026-12-23T05:51:24.1766834Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T05:51:24.1767329Z   fonts-arphic-uming fonts-nanum
2026-12-23T05:51:24.1986853Z The following NEW packages will be installed:
2026-12-23T05:51:24.1993571Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T05:51:24.2206857Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T05:51:24.2207345Z Need to get 3607 kB of archives.
2026-12-23T05:51:24.2207766Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T05:51:24.2208255Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:51:24.2436543Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T05:51:24.2782241Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T05:51:24.2804527Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T05:51:24.2931372Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T05:51:24.5104322Z Fetched 3607 kB in 0s (42.0 MB/s)
2026-12-23T05:51:24.5323353Z Selecting previously unselected package poppler-data.
2026-12-23T05:51:24.5374395Z (Reading database ... 
2026-12-23T05:51:24.5375129Z (Reading database ... 5%
2026-12-23T05:51:24.5375435Z (Reading database ... 10%
2026-12-23T05:51:24.5375717Z (Reading database ... 15%
2026-12-23T05:51:24.5375995Z (Reading database ... 20%
2026-12-23T05:51:24.5376276Z (Reading database ... 25%
2026-12-23T05:51:24.5376546Z (Reading database ... 30%
2026-12-23T05:51:24.5376792Z (Reading database ... 35%
2026-12-23T05:51:24.5376965Z (Reading database ... 40%
2026-12-23T05:51:24.5377136Z (Reading database ... 45%
2026-12-23T05:51:24.5377288Z (Reading database ... 50%
2026-12-23T05:51:24.5400112Z (Reading database ... 55%
2026-12-23T05:51:24.5487512Z (Reading database ... 60%
2026-12-23T05:51:24.5505682Z (Reading database ... 65%
2026-12-23T05:51:24.5521228Z (Reading database ... 70%
2026-12-23T05:51:24.5538421Z (Reading database ... 75%
2026-12-23T05:51:24.5586212Z (Reading database ... 80%
2026-12-23T05:51:24.5716059Z (Reading database ... 85%
2026-12-23T05:51:24.5921662Z (Reading database ... 90%
2026-12-23T05:51:24.6031046Z (Reading database ... 95%
2026-12-23T05:51:24.6031323Z (Reading database ... 100%
2026-12-23T05:51:24.6031800Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T05:51:24.6070140Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T05:51:24.6081212Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T05:51:24.7698495Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T05:51:24.7810222Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T05:51:24.7826980Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:51:24.8081588Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T05:51:24.8193322Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:51:24.8201323Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:51:24.8727994Z Selecting previously unselected package poppler-utils.
2026-12-23T05:51:24.8840188Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:51:24.8847536Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:51:24.9558802Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:51:24.9584498Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T05:51:24.9655273Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:51:24.9677051Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:51:24.9702390Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:51:24.9825967Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:51:24.9843621Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:51:24.9858104Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:51:25.4534467Z 
2026-12-23T05:51:25.4535319Z Running kernel seems to be up-to-date.
2026-12-23T05:51:25.4535640Z 
2026-12-23T05:51:25.4535769Z Restarting services...
2026-12-23T05:51:25.4609533Z 
2026-12-23T05:51:25.4610154Z Service restarts being deferred:
2026-12-23T05:51:25.4610583Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:51:25.4610822Z 
2026-12-23T05:51:25.4610977Z No containers need to be restarted.
2026-12-23T05:51:25.4611159Z 
2026-12-23T05:51:25.4611354Z No user sessions are running outdated binaries.
2026-12-23T05:51:25.4611568Z 
2026-12-23T05:51:25.4611870Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:51:26.5940766Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T05:51:26.5941127Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T05:51:26.5971508Z shell: /usr/bin/bash -e {0}
2026-12-23T05:51:26.5971662Z env:
2026-12-23T05:51:26.5971828Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T05:51:26.5972040Z ##[endgroup]
2026-12-23T05:51:26.6341798Z TAP version 13
2026-12-23T05:51:27.2147262Z # Subtest: Chromium renders approved coverage
2026-12-23T05:51:27.2151542Z ok 1 - Chromium renders approved coverage
2026-12-23T05:51:27.2152209Z   ---
2026-12-23T05:51:27.2152421Z   duration_ms: 264.666789
2026-12-23T05:51:27.2152650Z   type: 'test'
2026-12-23T05:51:27.6997156Z   ...
2026-12-23T05:51:27.6997466Z # Subtest: Chromium renders unavailable coverage
2026-12-23T05:51:27.6998304Z ok 2 - Chromium renders unavailable coverage
2026-12-23T05:51:27.6999090Z   ---
2026-12-23T05:51:27.6999332Z   duration_ms: 414.317284
2026-12-23T05:51:27.7015923Z   type: 'test'
2026-12-23T05:51:27.7016097Z   ...
2026-12-23T05:51:27.7016304Z # Subtest: financial report rejects foreign site
2026-12-23T05:51:27.7016592Z ok 3 - financial report rejects foreign site
2026-12-23T05:51:27.7016770Z   ---
2026-12-23T05:51:27.7016909Z   duration_ms: 35.586024
2026-12-23T05:51:27.7017058Z   type: 'test'
2026-12-23T05:51:27.7017182Z   ...
2026-12-23T05:51:29.2522914Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T05:51:29.2523513Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T05:51:29.2536320Z   ---
2026-12-23T05:51:29.2536643Z   duration_ms: 783.964375
2026-12-23T05:51:29.2536938Z   type: 'test'
2026-12-23T05:51:29.2537158Z   ...
2026-12-23T05:51:29.2537639Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:51:29.2538292Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:51:29.2538744Z   ---
2026-12-23T05:51:29.2538937Z   duration_ms: 802.940756
2026-12-23T05:51:29.2539168Z   type: 'test'
2026-12-23T05:51:29.2539712Z   ...
2026-12-23T05:51:31.0685787Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:51:31.0687554Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:51:31.0688120Z   ---
2026-12-23T05:51:31.0688353Z   duration_ms: 1790.319857
2026-12-23T05:51:31.0688511Z   type: 'test'
2026-12-23T05:51:31.0688641Z   ...
2026-12-23T05:51:31.0688820Z # Subtest: evidence report rejects foreign scope
2026-12-23T05:51:31.0689057Z ok 7 - evidence report rejects foreign scope
2026-12-23T05:51:31.0689243Z   ---
2026-12-23T05:51:31.0689372Z   duration_ms: 28.917049
2026-12-23T05:51:31.0689517Z   type: 'test'
2026-12-23T05:51:31.0689636Z   ...
2026-12-23T05:51:33.0458262Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T05:51:33.0462180Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T05:51:33.0462599Z   ---
2026-12-23T05:51:33.0471343Z   duration_ms: 620.379013
2026-12-23T05:51:33.0476000Z   type: 'test'
2026-12-23T05:51:33.0476330Z   ...
2026-12-23T05:51:33.0476819Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T05:51:33.0477501Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T05:51:33.0477900Z   ---
2026-12-23T05:51:33.0478150Z   duration_ms: 675.575466
2026-12-23T05:51:33.0478380Z   type: 'test'
2026-12-23T05:51:33.0478610Z   ...
2026-12-23T05:51:33.0479007Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T05:51:33.0479568Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T05:51:33.0479973Z   ---
2026-12-23T05:51:33.0480175Z   duration_ms: 671.524844
2026-12-23T05:51:33.0480441Z   type: 'test'
2026-12-23T05:51:33.0480632Z   ...
2026-12-23T05:51:34.9238746Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T05:51:34.9239413Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T05:51:34.9241226Z   ---
2026-12-23T05:51:34.9241642Z   duration_ms: 1879.246367
2026-12-23T05:51:34.9242055Z   type: 'test'
2026-12-23T05:51:34.9242248Z   ...
2026-12-23T05:51:36.7285438Z # Subtest: live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:51:36.7286125Z ok 12 - live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:51:36.7286475Z   ---
2026-12-23T05:51:36.7286685Z   duration_ms: 1842.681544
2026-12-23T05:51:36.7286918Z   type: 'test'
2026-12-23T05:51:36.7287101Z   ...
2026-12-23T05:51:36.7450696Z 1..12
2026-12-23T05:51:36.7450985Z # tests 12
2026-12-23T05:51:36.7451172Z # suites 0
2026-12-23T05:51:36.7451356Z # pass 12
2026-12-23T05:51:36.7451538Z # fail 0
2026-12-23T05:51:36.7451714Z # cancelled 0
2026-12-23T05:51:36.7451930Z # skipped 0
2026-12-23T05:51:36.7452110Z # todo 0
2026-12-23T05:51:36.7452363Z # duration_ms 10118.958731
2026-12-23T05:51:36.7543197Z ##[group]Run actions/upload-artifact@v4
2026-12-23T05:51:36.7543477Z with:
2026-12-23T05:51:36.7543683Z   name: synthetic-financial-visual-proof
2026-12-23T05:51:36.7543973Z   path: /tmp/competitive-financial*
2026-12-23T05:51:36.7544205Z   retention-days: 1
2026-12-23T05:51:36.7544401Z   if-no-files-found: error
2026-12-23T05:51:36.7544613Z   compression-level: 6
2026-12-23T05:51:36.7544967Z   overwrite: false
2026-12-23T05:51:36.7545168Z   include-hidden-files: false
2026-12-23T05:51:36.7545399Z ##[endgroup]
2026-12-23T05:51:36.8605368Z (node:4313) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:51:36.8605838Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:51:36.8663403Z With the provided path, there will be 5 files uploaded
2026-12-23T05:51:36.8665938Z Artifact name is valid!
2026-12-23T05:51:36.8666383Z Root directory input is valid!
2026-12-23T05:51:37.2538825Z Beginning upload of artifact content to blob storage
2026-12-23T05:51:37.2784538Z (node:4313) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T05:51:37.8378569Z Uploaded bytes 413319
2026-12-23T05:51:37.9169555Z Finished uploading artifact content to blob storage!
2026-12-23T05:51:37.9170211Z SHA256 digest of uploaded artifact zip is 62cd061cae8b0374f7cf85822a43e5648efe3a552dfa3db225fac505e610a356
2026-12-23T05:51:37.9170913Z Finalizing artifact upload
2026-12-23T05:51:38.3029906Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17631547400
2026-12-23T05:51:38.3030742Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 413319 bytes. Artifact ID is 17631547400
2026-12-23T05:51:38.3035328Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51259996214/artifacts/17631547400
2026-12-23T05:51:38.3155599Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T05:51:38.3155931Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T05:51:38.3184472Z shell: /usr/bin/bash -e {0}
2026-12-23T05:51:38.3184622Z ##[endgroup]
2026-12-23T05:51:38.3505457Z TAP version 13
2026-12-23T05:51:38.5966018Z # (node:4332) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:51:38.5966825Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:51:40.1423020Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:51:40.1427320Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:51:40.1427684Z   ---
2026-12-23T05:51:40.1428107Z   duration_ms: 1543.801025
2026-12-23T05:51:40.1428478Z   type: 'test'
2026-12-23T05:51:40.1428723Z   ...
2026-12-23T05:51:41.7729176Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T05:51:41.7730126Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T05:51:41.7730566Z   ---
2026-12-23T05:51:41.7730907Z   duration_ms: 1628.994022
2026-12-23T05:51:41.7742655Z   type: 'test'
2026-12-23T05:51:41.7742962Z   ...
2026-12-23T05:51:41.8977674Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T05:51:41.8978455Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T05:51:41.8978795Z   ---
2026-12-23T05:51:41.8979012Z   duration_ms: 129.580999
2026-12-23T05:51:41.8979239Z   type: 'test'
2026-12-23T05:51:41.8979445Z   ...
2026-12-23T05:51:42.0209985Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T05:51:42.0211089Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T05:51:42.0211710Z   ---
2026-12-23T05:51:42.0212069Z   duration_ms: 122.629093
2026-12-23T05:51:42.0212451Z   type: 'test'
2026-12-23T05:51:42.0212776Z   ...
2026-12-23T05:51:42.1445165Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T05:51:42.1445704Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T05:51:42.1446421Z   ---
2026-12-23T05:51:42.1446682Z   duration_ms: 123.91507
2026-12-23T05:51:42.1446931Z   type: 'test'
2026-12-23T05:51:42.1447130Z   ...
2026-12-23T05:51:42.2606427Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T05:51:42.2607372Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T05:51:42.2607842Z   ---
2026-12-23T05:51:42.2608179Z   duration_ms: 115.216744
2026-12-23T05:51:42.2608518Z   type: 'test'
2026-12-23T05:51:42.2608825Z   ...
2026-12-23T05:51:42.3816766Z # Subtest: Chromium adapter generic unknown
2026-12-23T05:51:42.3817300Z ok 7 - Chromium adapter generic unknown
2026-12-23T05:51:42.3817577Z   ---
2026-12-23T05:51:42.3817800Z   duration_ms: 121.274339
2026-12-23T05:51:42.3818057Z   type: 'test'
2026-12-23T05:51:42.3818270Z   ...
2026-12-23T05:51:42.5019298Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T05:51:42.5020102Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T05:51:42.5020434Z   ---
2026-12-23T05:51:42.5020638Z   duration_ms: 120.219012
2026-12-23T05:51:42.5021266Z   type: 'test'
2026-12-23T05:51:42.5021475Z   ...
2026-12-23T05:51:42.6491841Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T05:51:42.6492418Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T05:51:42.6492773Z   ---
2026-12-23T05:51:42.6492992Z   duration_ms: 147.422021
2026-12-23T05:51:42.6493224Z   type: 'test'
2026-12-23T05:51:42.6493421Z   ...
2026-12-23T05:51:42.7861619Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T05:51:42.7862505Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T05:51:42.7863057Z   ---
2026-12-23T05:51:42.7863459Z   duration_ms: 136.976677
2026-12-23T05:51:42.7863651Z   type: 'test'
2026-12-23T05:51:42.7863789Z   ...
2026-12-23T05:51:42.9253029Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T05:51:42.9253509Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T05:51:42.9253764Z   ---
2026-12-23T05:51:42.9253910Z   duration_ms: 139.071426
2026-12-23T05:51:42.9254069Z   type: 'test'
2026-12-23T05:51:42.9254204Z   ...
2026-12-23T05:51:43.0662782Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T05:51:43.0663350Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T05:51:43.0663668Z   ---
2026-12-23T05:51:43.0663873Z   duration_ms: 141.036352
2026-12-23T05:51:43.0664112Z   type: 'test'
2026-12-23T05:51:43.0664297Z   ...
2026-12-23T05:51:43.2252180Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T05:51:43.2258994Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T05:51:43.2261433Z   ---
2026-12-23T05:51:43.2261690Z   duration_ms: 154.313025
2026-12-23T05:51:43.2261976Z   type: 'test'
2026-12-23T05:51:43.2262216Z   ...
2026-12-23T05:51:43.2262893Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T05:51:43.2263505Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T05:51:43.2263984Z   ---
2026-12-23T05:51:43.2264223Z   duration_ms: 0.617292
2026-12-23T05:51:43.2264501Z   type: 'test'
2026-12-23T05:51:43.2264889Z   ...
2026-12-23T05:51:43.2265279Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T05:51:43.2265903Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T05:51:43.2266282Z   ---
2026-12-23T05:51:43.2266482Z   duration_ms: 0.158627
2026-12-23T05:51:43.2266743Z   type: 'test'
2026-12-23T05:51:43.2267177Z   ...
2026-12-23T05:51:43.2267766Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T05:51:43.2268279Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T05:51:43.2268612Z   ---
2026-12-23T05:51:43.2268817Z   duration_ms: 0.125217
2026-12-23T05:51:43.2269051Z   type: 'test'
2026-12-23T05:51:43.2269267Z   ...
2026-12-23T05:51:43.2269657Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T05:51:43.2270243Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T05:51:43.2270600Z   ---
2026-12-23T05:51:43.2270798Z   duration_ms: 0.340648
2026-12-23T05:51:43.2271062Z   type: 'test'
2026-12-23T05:51:43.2271274Z   ...
2026-12-23T05:51:43.2271657Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T05:51:43.2272232Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T05:51:43.2272626Z   ---
2026-12-23T05:51:43.2272832Z   duration_ms: 0.066539
2026-12-23T05:51:43.2273044Z   type: 'test'
2026-12-23T05:51:43.2273228Z   ...
2026-12-23T05:51:43.2273532Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T05:51:43.2273946Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T05:51:43.2274238Z   ---
2026-12-23T05:51:43.2274430Z   duration_ms: 0.079659
2026-12-23T05:51:43.2274629Z   type: 'test'
2026-12-23T05:51:43.2274972Z   ...
2026-12-23T05:51:45.4381232Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:51:45.4382194Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:51:45.4382692Z   ---
2026-12-23T05:51:45.4382919Z   duration_ms: 2212.015608
2026-12-23T05:51:45.4383170Z   type: 'test'
2026-12-23T05:51:45.4383383Z   ...
2026-12-23T05:51:47.6732470Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:51:47.6733288Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:51:47.6733765Z   ---
2026-12-23T05:51:47.6734021Z   duration_ms: 2235.147292
2026-12-23T05:51:47.6734255Z   type: 'test'
2026-12-23T05:51:47.6734446Z   ...
2026-12-23T05:51:47.6735022Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T05:51:47.6735826Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T05:51:47.6736153Z   ---
2026-12-23T05:51:47.6736342Z   duration_ms: 0.52225
2026-12-23T05:51:47.6736563Z   type: 'test'
2026-12-23T05:51:47.6736754Z   ...
2026-12-23T05:51:49.8388499Z # Subtest: functional guarded platform fixture generic
2026-12-23T05:51:49.8389059Z ok 23 - functional guarded platform fixture generic
2026-12-23T05:51:49.8389456Z   ---
2026-12-23T05:51:49.8389759Z   duration_ms: 2165.555424
2026-12-23T05:51:49.8390127Z   type: 'test'
2026-12-23T05:51:49.8390439Z   ...
2026-12-23T05:51:52.0026531Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T05:51:52.0027276Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T05:51:52.0027805Z   ---
2026-12-23T05:51:52.0028072Z   duration_ms: 2164.020303
2026-12-23T05:51:52.0028339Z   type: 'test'
2026-12-23T05:51:52.0028555Z   ...
2026-12-23T05:51:54.2191800Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T05:51:54.2192732Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T05:51:54.2193477Z   ---
2026-12-23T05:51:54.2193739Z   duration_ms: 2215.90909
2026-12-23T05:51:54.2194014Z   type: 'test'
2026-12-23T05:51:54.2194230Z   ...
2026-12-23T05:51:56.4156241Z # Subtest: functional guarded platform fixture Magento
2026-12-23T05:51:56.4181230Z ok 26 - functional guarded platform fixture Magento
2026-12-23T05:51:56.4181521Z   ---
2026-12-23T05:51:56.4181664Z   duration_ms: 2196.934381
2026-12-23T05:51:56.4181810Z   type: 'test'
2026-12-23T05:51:56.4181935Z   ...
2026-12-23T05:51:58.8829833Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T05:51:58.8835834Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T05:51:58.8836175Z   ---
2026-12-23T05:51:58.8836390Z   duration_ms: 2461.27809
2026-12-23T05:51:58.8836545Z   type: 'test'
2026-12-23T05:51:58.8836677Z   ...
2026-12-23T05:51:58.8837986Z # Subtest: financial threshold boundaries after discount
2026-12-23T05:51:58.8846863Z ok 28 - financial threshold boundaries after discount
2026-12-23T05:51:58.8847308Z   ---
2026-12-23T05:51:58.8847599Z   duration_ms: 0.622539
2026-12-23T05:51:58.8847877Z   type: 'test'
2026-12-23T05:51:58.8848135Z   ...
2026-12-23T05:51:58.8848525Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:51:58.8848964Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:51:58.8849294Z   ---
2026-12-23T05:51:58.8849572Z   duration_ms: 0.232217
2026-12-23T05:51:58.8849837Z   type: 'test'
2026-12-23T05:51:58.8850115Z   ...
2026-12-23T05:51:58.8850452Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T05:51:58.8850876Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T05:51:58.8851200Z   ---
2026-12-23T05:51:58.8851466Z   duration_ms: 0.168421
2026-12-23T05:51:58.8851734Z   type: 'test'
2026-12-23T05:51:58.8851999Z   ...
2026-12-23T05:51:58.8852336Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T05:51:58.8852739Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T05:51:58.8853285Z   ---
2026-12-23T05:51:58.8853550Z   duration_ms: 0.083484
2026-12-23T05:51:58.8853809Z   type: 'test'
2026-12-23T05:51:58.8854079Z   ...
2026-12-23T05:51:59.0770694Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:51:59.0771713Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:51:59.0772218Z   ---
2026-12-23T05:51:59.0772628Z   duration_ms: 198.523377
2026-12-23T05:51:59.0773010Z   type: 'test'
2026-12-23T05:51:59.0773356Z   ...
2026-12-23T05:52:00.1664030Z # Subtest: guarded selector recovery approved
2026-12-23T05:52:00.1665569Z ok 33 - guarded selector recovery approved
2026-12-23T05:52:00.1666278Z   ---
2026-12-23T05:52:00.1666665Z   duration_ms: 1089.630775
2026-12-23T05:52:00.1666890Z   type: 'test'
2026-12-23T05:52:00.1667054Z   ...
2026-12-23T05:52:01.2319443Z # Subtest: guarded selector recovery missing
2026-12-23T05:52:01.2319960Z ok 34 - guarded selector recovery missing
2026-12-23T05:52:01.2320242Z   ---
2026-12-23T05:52:01.2320438Z   duration_ms: 1065.308634
2026-12-23T05:52:01.2320661Z   type: 'test'
2026-12-23T05:52:01.2320845Z   ...
2026-12-23T05:52:02.4852612Z # Subtest: guarded selector recovery wrong-path
2026-12-23T05:52:02.4853184Z ok 35 - guarded selector recovery wrong-path
2026-12-23T05:52:02.4853450Z   ---
2026-12-23T05:52:02.4853651Z   duration_ms: 1253.703866
2026-12-23T05:52:02.4853876Z   type: 'test'
2026-12-23T05:52:02.4854054Z   ...
2026-12-23T05:52:05.4195274Z # Subtest: guarded selector recovery ambiguous
2026-12-23T05:52:05.4195981Z ok 36 - guarded selector recovery ambiguous
2026-12-23T05:52:05.4196452Z   ---
2026-12-23T05:52:05.4196697Z   duration_ms: 2934.078788
2026-12-23T05:52:05.4196950Z   type: 'test'
2026-12-23T05:52:05.4197152Z   ...
2026-12-23T05:52:07.2430240Z # Subtest: guarded selector recovery wrong-target
2026-12-23T05:52:07.2430850Z ok 37 - guarded selector recovery wrong-target
2026-12-23T05:52:07.2431123Z   ---
2026-12-23T05:52:07.2431377Z   duration_ms: 1823.106749
2026-12-23T05:52:07.2431644Z   type: 'test'
2026-12-23T05:52:07.2431841Z   ...
2026-12-23T05:52:08.6126915Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T05:52:08.6127618Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T05:52:08.6127823Z   ---
2026-12-23T05:52:08.6127964Z   duration_ms: 1299.906131
2026-12-23T05:52:08.6128110Z   type: 'test'
2026-12-23T05:52:08.6128231Z   ...
2026-12-23T05:52:09.0178459Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:52:09.0179179Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:52:09.0179574Z   ---
2026-12-23T05:52:09.0179789Z   duration_ms: 477.848311
2026-12-23T05:52:09.0180022Z   type: 'test'
2026-12-23T05:52:09.0180215Z   ...
2026-12-23T05:52:09.0372613Z 1..39
2026-12-23T05:52:09.0372933Z # tests 39
2026-12-23T05:52:09.0373130Z # suites 0
2026-12-23T05:52:09.0373315Z # pass 39
2026-12-23T05:52:09.0373507Z # fail 0
2026-12-23T05:52:09.0373688Z # cancelled 0
2026-12-23T05:52:09.0373888Z # skipped 0
2026-12-23T05:52:09.0374037Z # todo 0
2026-12-23T05:52:09.0374178Z # duration_ms 30694.357843
2026-12-23T05:52:09.0453197Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T05:52:09.0453524Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T05:52:09.0485382Z shell: /usr/bin/bash -e {0}
2026-12-23T05:52:09.0485563Z ##[endgroup]
2026-12-23T05:52:09.0854367Z TAP version 13
2026-12-23T05:52:09.3970913Z # (node:7011) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:52:09.3971759Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:52:09.4062856Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T05:52:09.4067166Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T05:52:09.4067636Z   ---
2026-12-23T05:52:09.4068476Z   duration_ms: 10.825662
2026-12-23T05:52:09.4068758Z   type: 'test'
2026-12-23T05:52:09.4068972Z   ...
2026-12-23T05:52:09.4069568Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:52:09.4071072Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:52:09.4072004Z   ---
2026-12-23T05:52:09.4072212Z   duration_ms: 1.013851
2026-12-23T05:52:09.4072427Z   type: 'test'
2026-12-23T05:52:09.4072634Z   ...
2026-12-23T05:52:09.4083428Z # Subtest: timeout before commit permits safe retry
2026-12-23T05:52:09.4085927Z ok 3 - timeout before commit permits safe retry
2026-12-23T05:52:09.4086328Z   ---
2026-12-23T05:52:09.4086690Z   duration_ms: 1.010297
2026-12-23T05:52:09.4087147Z   type: 'test'
2026-12-23T05:52:09.4087365Z   ...
2026-12-23T05:52:09.4087740Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T05:52:09.4088197Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T05:52:09.4088519Z   ---
2026-12-23T05:52:09.4088700Z   duration_ms: 0.121782
2026-12-23T05:52:09.4088902Z   type: 'test'
2026-12-23T05:52:09.4089082Z   ...
2026-12-23T05:52:09.4089374Z # Subtest: decline and cancellation never create orders
2026-12-23T05:52:09.4089747Z ok 5 - decline and cancellation never create orders
2026-12-23T05:52:09.4090021Z   ---
2026-12-23T05:52:09.4090210Z   duration_ms: 0.197755
2026-12-23T05:52:09.4090416Z   type: 'test'
2026-12-23T05:52:09.4090605Z   ...
2026-12-23T05:52:09.4090980Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:52:09.4091499Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:52:09.4091831Z   ---
2026-12-23T05:52:09.4092020Z   duration_ms: 9.324724
2026-12-23T05:52:09.4092245Z   type: 'test'
2026-12-23T05:52:09.4092441Z   ...
2026-12-23T05:52:09.9013981Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:52:09.9015420Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:52:09.9016521Z   ---
2026-12-23T05:52:09.9017016Z   duration_ms: 762.166358
2026-12-23T05:52:09.9017475Z   type: 'test'
2026-12-23T05:52:09.9017875Z   ...
2026-12-23T05:52:09.9232294Z 1..7
2026-12-23T05:52:09.9232592Z # tests 7
2026-12-23T05:52:09.9232785Z # suites 0
2026-12-23T05:52:09.9232970Z # pass 7
2026-12-23T05:52:09.9233156Z # fail 0
2026-12-23T05:52:09.9233345Z # cancelled 0
2026-12-23T05:52:09.9233563Z # skipped 0
2026-12-23T05:52:09.9233745Z # todo 0
2026-12-23T05:52:09.9233967Z # duration_ms 846.258388
2026-12-23T05:52:09.9323229Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T05:52:09.9323633Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T05:52:09.9366565Z shell: /usr/bin/bash -e {0}
2026-12-23T05:52:09.9366880Z ##[endgroup]
2026-12-23T05:52:10.0048695Z (node:7094) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:52:10.0049339Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:52:10.5313223Z 
2026-12-23T05:52:10.5314213Z Running 16 tests using 2 workers
2026-12-23T05:52:10.5315044Z 
2026-12-23T05:52:10.8790760Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (34ms)
2026-12-23T05:52:10.8975232Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (41ms)
2026-12-23T05:52:10.9092720Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (23ms)
2026-12-23T05:52:10.9246633Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (23ms)
2026-12-23T05:52:10.9316342Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (14ms)
2026-12-23T05:52:10.9519783Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (15ms)
2026-12-23T05:52:10.9520904Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (14ms)
2026-12-23T05:52:10.9658911Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (12ms)
2026-12-23T05:52:10.9666266Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (10ms)
2026-12-23T05:52:11.4300401Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (390ms)
2026-12-23T05:52:11.4459838Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (390ms)
2026-12-23T05:52:11.7138375Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (283ms)
2026-12-23T05:52:11.8209955Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (368ms)
2026-12-23T05:52:12.0160136Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (294ms)
2026-12-23T05:52:12.1676118Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (341ms)
2026-12-23T05:52:12.2578706Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (239ms)
2026-12-23T05:52:12.3034677Z 
2026-12-23T05:52:12.3038159Z   16 passed (1.9s)
2026-12-23T05:52:12.7087065Z 
2026-12-23T05:52:12.7087773Z Running 16 tests using 2 workers
2026-12-23T05:52:12.7088151Z 
2026-12-23T05:52:13.0795895Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (33ms)
2026-12-23T05:52:13.1139459Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (25ms)
2026-12-23T05:52:13.1194395Z   ✘   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (52ms)
2026-12-23T05:52:13.1604408Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (27ms)
2026-12-23T05:52:13.5316752Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (74ms)
2026-12-23T05:52:13.5649545Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (48ms)
2026-12-23T05:52:13.9072978Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (33ms)
2026-12-23T05:52:13.9543542Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (59ms)
2026-12-23T05:52:13.9562967Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (26ms)
2026-12-23T05:52:14.7850049Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (414ms)
2026-12-23T05:52:14.7954310Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (447ms)
2026-12-23T05:52:15.1214633Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (327ms)
2026-12-23T05:52:15.3183411Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (462ms)
2026-12-23T05:52:15.4416704Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (314ms)
2026-12-23T05:52:15.8920462Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (363ms)
2026-12-23T05:52:16.1243881Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (412ms)
2026-12-23T05:52:16.1774120Z 
2026-12-23T05:52:16.1777428Z 
2026-12-23T05:52:16.1783341Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T05:52:16.1783696Z 
2026-12-23T05:52:16.1783821Z     Error: API-TYPE price
2026-12-23T05:52:16.1783922Z 
2026-12-23T05:52:16.1784095Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:52:16.1784310Z 
2026-12-23T05:52:16.1784408Z     Expected: "number"
2026-12-23T05:52:16.1784629Z     Received: "string"
2026-12-23T05:52:16.1784860Z 
2026-12-23T05:52:16.1785019Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:52:16.1785355Z       38 |             const value=field(body,check.path);
2026-12-23T05:52:16.1786000Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:52:16.1786923Z          |                                                                                                                                            ^
2026-12-23T05:52:16.1787522Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:52:16.1787946Z       41 |           }
2026-12-23T05:52:16.1788125Z       42 |         }
2026-12-23T05:52:16.1788570Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-h50sbU/tests/api.spec.ts:39:140
2026-12-23T05:52:16.1788904Z 
2026-12-23T05:52:16.1788972Z     Error: API-VALUE price
2026-12-23T05:52:16.1789058Z 
2026-12-23T05:52:16.1789160Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:52:16.1789297Z 
2026-12-23T05:52:16.1789394Z     Expected: 1200
2026-12-23T05:52:16.1789569Z     Received: "1200"
2026-12-23T05:52:16.1789649Z 
2026-12-23T05:52:16.1789742Z       38 |             const value=field(body,check.path);
2026-12-23T05:52:16.1790290Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:52:16.1790880Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:52:16.1791220Z          |                                                                                             ^
2026-12-23T05:52:16.1791414Z       41 |           }
2026-12-23T05:52:16.1791538Z       42 |         }
2026-12-23T05:52:16.1791967Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:52:16.1792544Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-h50sbU/tests/api.spec.ts:40:93
2026-12-23T05:52:16.1792750Z 
2026-12-23T05:52:16.1793395Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T05:52:16.1793609Z 
2026-12-23T05:52:16.1793837Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:52:16.1794234Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:52:16.1794562Z     Usage:
2026-12-23T05:52:16.1794659Z 
2026-12-23T05:52:16.1795330Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:52:16.1795620Z 
2026-12-23T05:52:16.1795816Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:52:16.1795965Z 
2026-12-23T05:52:16.1796189Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:52:16.1796378Z 
2026-12-23T05:52:16.1796445Z     Error: API-CONTENT-TYPE
2026-12-23T05:52:16.1796651Z 
2026-12-23T05:52:16.1796733Z     expect(received).toMatch(expected)
2026-12-23T05:52:16.1796843Z 
2026-12-23T05:52:16.1796951Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T05:52:16.1797172Z     Received string:  "application/json-seq"
2026-12-23T05:52:16.1797281Z 
2026-12-23T05:52:16.1797382Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:52:16.1797645Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:52:16.1797992Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:52:16.1798268Z          |                                                 ^
2026-12-23T05:52:16.1798529Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:52:16.1798870Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:52:16.1799149Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:52:16.1799452Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-h50sbU/tests/api.spec.ts:34:49
2026-12-23T05:52:16.1799659Z 
2026-12-23T05:52:16.1799891Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:52:16.1800105Z 
2026-12-23T05:52:16.1800320Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:52:16.1800688Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:52:16.1800915Z     Usage:
2026-12-23T05:52:16.1800984Z 
2026-12-23T05:52:16.1801219Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:52:16.1801440Z 
2026-12-23T05:52:16.1801626Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:52:16.1801783Z 
2026-12-23T05:52:16.1801989Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T05:52:16.1802174Z 
2026-12-23T05:52:16.1802253Z     Error: API-HEADER X-Stock-Version
2026-12-23T05:52:16.1802357Z 
2026-12-23T05:52:16.1802452Z     expect(received).toContain(expected) // indexOf
2026-12-23T05:52:16.1802576Z 
2026-12-23T05:52:16.1802636Z     Expected substring: "v2"
2026-12-23T05:52:16.1802789Z     Received string:    "v1"
2026-12-23T05:52:16.1802876Z 
2026-12-23T05:52:16.1803056Z       27 |         const headers = r.headers();
2026-12-23T05:52:16.1803283Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:52:16.1803569Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T05:52:16.1803834Z          |                                                                    ^
2026-12-23T05:52:16.1804011Z       30 |         }
2026-12-23T05:52:16.1804262Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T05:52:16.1804533Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:52:16.1806039Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-h50sbU/tests/api.spec.ts:29:68
2026-12-23T05:52:16.1806449Z 
2026-12-23T05:52:16.1806903Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T05:52:16.1807348Z 
2026-12-23T05:52:16.1807576Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:52:16.1807958Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:52:16.1808172Z     Usage:
2026-12-23T05:52:16.1808242Z 
2026-12-23T05:52:16.1808473Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:52:16.1808710Z 
2026-12-23T05:52:16.1809172Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:52:16.1809408Z 
2026-12-23T05:52:16.1809622Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T05:52:16.1809805Z 
2026-12-23T05:52:16.1809864Z     Error: API-STATUS
2026-12-23T05:52:16.1809949Z 
2026-12-23T05:52:16.1810051Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:52:16.1810185Z 
2026-12-23T05:52:16.1810244Z     Expected: 204
2026-12-23T05:52:16.1810380Z     Received: 200
2026-12-23T05:52:16.1810454Z 
2026-12-23T05:52:16.1810570Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:52:16.1810915Z       24 |         }
2026-12-23T05:52:16.1811172Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:52:16.1811420Z          |                                          ^
2026-12-23T05:52:16.1811742Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:52:16.1812027Z       27 |         const headers = r.headers();
2026-12-23T05:52:16.1812242Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:52:16.1812561Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-h50sbU/tests/api.spec.ts:25:42
2026-12-23T05:52:16.1812765Z 
2026-12-23T05:52:16.1812984Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T05:52:16.1813186Z 
2026-12-23T05:52:16.1813402Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:52:16.1813752Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:52:16.1814006Z     Usage:
2026-12-23T05:52:16.1814141Z 
2026-12-23T05:52:16.1814388Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:52:16.1814885Z 
2026-12-23T05:52:16.1815150Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:52:16.1815350Z 
2026-12-23T05:52:16.1825432Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T05:52:16.1825771Z 
2026-12-23T05:52:16.1825885Z     Error: API-JSON-PARSE
2026-12-23T05:52:16.1826025Z 
2026-12-23T05:52:16.1826227Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:52:16.1826797Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:52:16.1827141Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:52:16.1827404Z          |                                                           ^
2026-12-23T05:52:16.1827695Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:52:16.1828068Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:52:16.1828279Z       38 |             const value=field(body,check.path);
2026-12-23T05:52:16.1828597Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-h50sbU/tests/api.spec.ts:35:59
2026-12-23T05:52:16.1829045Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-h50sbU/tests/api.spec.ts:35:24
2026-12-23T05:52:16.1829248Z 
2026-12-23T05:52:16.1829517Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T05:52:16.1829729Z 
2026-12-23T05:52:16.1829948Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:52:16.1830298Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:52:16.1830521Z     Usage:
2026-12-23T05:52:16.1830587Z 
2026-12-23T05:52:16.1830823Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:52:16.1831066Z 
2026-12-23T05:52:16.1831254Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:52:16.1831407Z 
2026-12-23T05:52:16.1831620Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T05:52:16.1831812Z 
2026-12-23T05:52:16.1831868Z     Error: API-STATUS
2026-12-23T05:52:16.1831955Z 
2026-12-23T05:52:16.1832060Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:52:16.1832200Z 
2026-12-23T05:52:16.1832257Z     Expected: 404
2026-12-23T05:52:16.1832387Z     Received: 403
2026-12-23T05:52:16.1832463Z 
2026-12-23T05:52:16.1832581Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:52:16.1832750Z       24 |         }
2026-12-23T05:52:16.1832938Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:52:16.1833159Z          |                                          ^
2026-12-23T05:52:16.1833487Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:52:16.1833753Z       27 |         const headers = r.headers();
2026-12-23T05:52:16.1833977Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:52:16.1834298Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-h50sbU/tests/api.spec.ts:25:42
2026-12-23T05:52:16.1834499Z 
2026-12-23T05:52:16.1834972Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T05:52:16.1835193Z 
2026-12-23T05:52:16.1835406Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:52:16.1835768Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:52:16.1835996Z     Usage:
2026-12-23T05:52:16.1836062Z 
2026-12-23T05:52:16.1836302Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:52:16.1836532Z 
2026-12-23T05:52:16.1836714Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:52:16.1836867Z 
2026-12-23T05:52:16.1837077Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T05:52:16.1837274Z 
2026-12-23T05:52:16.1837348Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T05:52:16.1837449Z 
2026-12-23T05:52:16.1837544Z     expect(received).toHaveLength(expected)
2026-12-23T05:52:16.1837654Z 
2026-12-23T05:52:16.1837713Z     Expected length: 1
2026-12-23T05:52:16.1837849Z     Received length: 2
2026-12-23T05:52:16.1838091Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T05:52:16.1838268Z 
2026-12-23T05:52:16.1838350Z       40 |         const body=await r.json();
2026-12-23T05:52:16.1838569Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T05:52:16.1838939Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T05:52:16.1839189Z          |                                                   ^
2026-12-23T05:52:16.1839562Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T05:52:16.1839882Z       44 |       });
2026-12-23T05:52:16.1840006Z       45 |     }
2026-12-23T05:52:16.1840269Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-h50sbU/tests/sandbox.spec.ts:42:51
2026-12-23T05:52:16.1840484Z 
2026-12-23T05:52:16.1840699Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:52:16.1841098Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T05:52:16.1841495Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:52:16.1841652Z 
2026-12-23T05:52:16.1841861Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:52:16.1842224Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T05:52:16.1842599Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:52:16.1842746Z 
2026-12-23T05:52:16.1843051Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T05:52:16.1843271Z 
2026-12-23T05:52:16.1843483Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:52:16.1843858Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:52:16.1844092Z     Usage:
2026-12-23T05:52:16.1844161Z 
2026-12-23T05:52:16.1844418Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:52:16.1844654Z 
2026-12-23T05:52:16.1844973Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:52:16.1845124Z 
2026-12-23T05:52:16.1845334Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T05:52:16.1845519Z 
2026-12-23T05:52:16.1845593Z     Error: CRM-RECEIPT-MISSING
2026-12-23T05:52:16.1845690Z 
2026-12-23T05:52:16.1845795Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:52:16.1845925Z 
2026-12-23T05:52:16.1845987Z     - Expected  - 6
2026-12-23T05:52:16.1846116Z     + Received  + 1
2026-12-23T05:52:16.1846193Z 
2026-12-23T05:52:16.1846243Z     - Array [
2026-12-23T05:52:16.1846370Z     -   Object {
2026-12-23T05:52:16.1846518Z     -     "email": "qa@example.invalid",
2026-12-23T05:52:16.1846714Z     -     "message": "Synthetic QA fixture message",
2026-12-23T05:52:16.1846886Z     -   },
2026-12-23T05:52:16.1847094Z     - ]
2026-12-23T05:52:16.1847210Z     + Array []
2026-12-23T05:52:16.1847283Z 
2026-12-23T05:52:16.1847414Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T05:52:16.1847626Z       72 |       const body=await r.json();
2026-12-23T05:52:16.1847979Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T05:52:16.1848325Z          |                                                   ^
2026-12-23T05:52:16.1848499Z       74 |     });
2026-12-23T05:52:16.1848619Z       75 |   });
2026-12-23T05:52:16.1848737Z       76 | }
2026-12-23T05:52:16.1848998Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-h50sbU/tests/sandbox.spec.ts:73:51
2026-12-23T05:52:16.1849210Z 
2026-12-23T05:52:16.1849422Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:52:16.1849807Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T05:52:16.1850190Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:52:16.1850340Z 
2026-12-23T05:52:16.1850541Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:52:16.1850898Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T05:52:16.1851269Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:52:16.1851419Z 
2026-12-23T05:52:16.1851646Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T05:52:16.1851852Z 
2026-12-23T05:52:16.1852063Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:52:16.1852416Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:52:16.1852651Z     Usage:
2026-12-23T05:52:16.1852715Z 
2026-12-23T05:52:16.1852960Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:52:16.1853181Z 
2026-12-23T05:52:16.1853369Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:52:16.1853515Z 
2026-12-23T05:52:16.1853566Z   8 failed
2026-12-23T05:52:16.1853834Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T05:52:16.1854320Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:52:16.1854815Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T05:52:16.1855233Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T05:52:16.1855617Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T05:52:16.1856083Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T05:52:16.1856476Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T05:52:16.1856864Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T05:52:16.1857102Z   8 passed (3.5s)
2026-12-23T05:52:16.5541708Z 
2026-12-23T05:52:16.5542288Z Running 16 tests using 2 workers
2026-12-23T05:52:16.5542604Z 
2026-12-23T05:52:17.0026900Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (31ms)
2026-12-23T05:52:17.0081498Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (41ms)
2026-12-23T05:52:17.0254172Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (17ms)
2026-12-23T05:52:17.0429764Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (11ms)
2026-12-23T05:52:17.0574347Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (11ms)
2026-12-23T05:52:17.0705316Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (9ms)
2026-12-23T05:52:17.0774677Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (42ms)
2026-12-23T05:52:17.0853126Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (11ms)
2026-12-23T05:52:17.5266117Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (381ms)
2026-12-23T05:52:17.5783527Z   ✓  10 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (33ms)
2026-12-23T05:52:17.8791271Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (347ms)
2026-12-23T05:52:18.0183816Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (369ms)
2026-12-23T05:52:18.2855961Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (401ms)
2026-12-23T05:52:18.3861613Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (359ms)
2026-12-23T05:52:18.6314163Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (342ms)
2026-12-23T05:52:18.6548302Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (265ms)
2026-12-23T05:52:18.7150805Z 
2026-12-23T05:52:18.7153860Z 
2026-12-23T05:52:18.7160208Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:52:18.7160878Z 
2026-12-23T05:52:18.7161007Z     Error: API-VALUE items
2026-12-23T05:52:18.7161157Z 
2026-12-23T05:52:18.7161336Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:52:18.7161516Z 
2026-12-23T05:52:18.7161639Z     - Expected  - 1
2026-12-23T05:52:18.7162168Z     + Received  + 1
2026-12-23T05:52:18.7162293Z 
2026-12-23T05:52:18.7162381Z       Array [
2026-12-23T05:52:18.7162743Z         Object {
2026-12-23T05:52:18.7162952Z           "page": 2,
2026-12-23T05:52:18.7163174Z     -     "sku": "T44",
2026-12-23T05:52:18.7163385Z     +     "sku": "T43",
2026-12-23T05:52:18.7163596Z         },
2026-12-23T05:52:18.7163784Z       ]
2026-12-23T05:52:18.7163880Z 
2026-12-23T05:52:18.7164090Z       38 |             const value=field(body,check.path);
2026-12-23T05:52:18.7164943Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:52:18.7165785Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:52:18.7166485Z          |                                                                                             ^
2026-12-23T05:52:18.7166785Z       41 |           }
2026-12-23T05:52:18.7167005Z       42 |         }
2026-12-23T05:52:18.7167786Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:52:18.7168425Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-h50sbU/tests/api.spec.ts:40:93
2026-12-23T05:52:18.7168637Z 
2026-12-23T05:52:18.7169013Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:52:18.7170544Z 
2026-12-23T05:52:18.7171049Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:52:18.7171733Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:52:18.7172090Z     Usage:
2026-12-23T05:52:18.7172194Z 
2026-12-23T05:52:18.7172604Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:52:18.7172980Z 
2026-12-23T05:52:18.7173313Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:52:18.7173597Z 
2026-12-23T05:52:18.7173685Z   1 failed
2026-12-23T05:52:18.7174188Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:52:18.7174616Z   15 passed (2.2s)
2026-12-23T05:52:18.7309244Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T05:52:18.7445148Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T05:52:18.7445457Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T05:52:18.7475328Z shell: /usr/bin/bash -e {0}
2026-12-23T05:52:18.7475480Z ##[endgroup]
2026-12-23T05:52:18.7802030Z TAP version 13
2026-12-23T05:52:18.8079561Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T05:52:18.8083382Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T05:52:18.8083888Z   ---
2026-12-23T05:52:18.8084103Z   duration_ms: 0.625452
2026-12-23T05:52:18.8084324Z   type: 'test'
2026-12-23T05:52:18.8084516Z   ...
2026-12-23T05:52:18.8085759Z # Subtest: API-VALUE price
2026-12-23T05:52:18.8087610Z ok 2 - API-VALUE price
2026-12-23T05:52:18.8088296Z   ---
2026-12-23T05:52:18.8088502Z   duration_ms: 0.238686
2026-12-23T05:52:18.8088718Z   type: 'test'
2026-12-23T05:52:18.8088987Z   ...
2026-12-23T05:52:18.8089199Z # Subtest: ECONNREFUSED
2026-12-23T05:52:18.8090468Z ok 3 - ECONNREFUSED
2026-12-23T05:52:18.8090969Z   ---
2026-12-23T05:52:18.8091160Z   duration_ms: 0.056174
2026-12-23T05:52:18.8091429Z   type: 'test'
2026-12-23T05:52:18.8091628Z   ...
2026-12-23T05:52:18.8091871Z # Subtest: strict mode violation
2026-12-23T05:52:18.8092480Z ok 4 - strict mode violation
2026-12-23T05:52:18.8092825Z   ---
2026-12-23T05:52:18.8093012Z   duration_ms: 0.591172
2026-12-23T05:52:18.8093223Z   type: 'test'
2026-12-23T05:52:18.8093831Z   ...
2026-12-23T05:52:18.8094054Z # Subtest: arbitrary failure
2026-12-23T05:52:18.8094508Z ok 5 - arbitrary failure
2026-12-23T05:52:18.8094857Z   ---
2026-12-23T05:52:18.8095052Z   duration_ms: 0.17413
2026-12-23T05:52:18.8095325Z   type: 'test'
2026-12-23T05:52:18.8095521Z   ...
2026-12-23T05:52:18.8095800Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T05:52:18.8096242Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T05:52:18.8096502Z   ---
2026-12-23T05:52:18.8096743Z   duration_ms: 0.079027
2026-12-23T05:52:18.8096979Z   type: 'test'
2026-12-23T05:52:18.8097162Z   ...
2026-12-23T05:52:18.8100338Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:52:18.8100998Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:52:18.8101394Z   ---
2026-12-23T05:52:18.8101580Z   duration_ms: 0.627897
2026-12-23T05:52:18.8101790Z   type: 'test'
2026-12-23T05:52:18.8106275Z   ...
2026-12-23T05:52:18.8151621Z 1..7
2026-12-23T05:52:18.8151854Z # tests 7
2026-12-23T05:52:18.8152036Z # suites 0
2026-12-23T05:52:18.8152228Z # pass 7
2026-12-23T05:52:18.8155269Z # fail 0
2026-12-23T05:52:18.8165230Z # cancelled 0
2026-12-23T05:52:18.8165421Z # skipped 0
2026-12-23T05:52:18.8165600Z # todo 0
2026-12-23T05:52:18.8165801Z # duration_ms 42.092281
2026-12-23T05:52:18.8238902Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T05:52:18.8239219Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T05:52:18.8269129Z shell: /usr/bin/bash -e {0}
2026-12-23T05:52:18.8269281Z ##[endgroup]
2026-12-23T05:52:18.8600333Z TAP version 13
2026-12-23T05:52:19.2359327Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T05:52:19.2359683Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T05:52:19.2359894Z   ---
2026-12-23T05:52:19.2360038Z   duration_ms: 139.536886
2026-12-23T05:52:19.2360194Z   type: 'test'
2026-12-23T05:52:19.2360327Z   ...
2026-12-23T05:52:19.3403410Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T05:52:19.3408800Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T05:52:19.3409182Z   ---
2026-12-23T05:52:19.3409431Z   duration_ms: 106.195701
2026-12-23T05:52:19.3409683Z   type: 'test'
2026-12-23T05:52:19.3409903Z   ...
2026-12-23T05:52:19.4770391Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:52:19.4772528Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:52:19.4772915Z   ---
2026-12-23T05:52:19.4773111Z   duration_ms: 136.863029
2026-12-23T05:52:19.4773340Z   type: 'test'
2026-12-23T05:52:19.4773532Z   ...
2026-12-23T05:52:19.5992960Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:52:19.5993698Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:52:19.5993925Z   ---
2026-12-23T05:52:19.5994061Z   duration_ms: 122.061916
2026-12-23T05:52:19.5994241Z   type: 'test'
2026-12-23T05:52:19.5994375Z   ...
2026-12-23T05:52:19.7081305Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T05:52:19.7082462Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T05:52:19.7082909Z   ---
2026-12-23T05:52:19.7083277Z   duration_ms: 108.556906
2026-12-23T05:52:19.7083617Z   type: 'test'
2026-12-23T05:52:19.7083923Z   ...
2026-12-23T05:52:19.7261284Z 1..5
2026-12-23T05:52:19.7261566Z # tests 5
2026-12-23T05:52:19.7261773Z # suites 0
2026-12-23T05:52:19.7261962Z # pass 5
2026-12-23T05:52:19.7262147Z # fail 0
2026-12-23T05:52:19.7262341Z # cancelled 0
2026-12-23T05:52:19.7263825Z # skipped 0
2026-12-23T05:52:19.7264029Z # todo 0
2026-12-23T05:52:19.7264248Z # duration_ms 872.975472
2026-12-23T05:52:19.7327665Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T05:52:19.7328004Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T05:52:19.7358089Z shell: /usr/bin/bash -e {0}
2026-12-23T05:52:19.7358371Z ##[endgroup]
2026-12-23T05:52:19.7690430Z TAP version 13
2026-12-23T05:52:20.0268175Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T05:52:20.0271525Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T05:52:20.0271952Z   ---
2026-12-23T05:52:20.0272154Z   duration_ms: 1.066169
2026-12-23T05:52:20.0272395Z   type: 'test'
2026-12-23T05:52:20.0272593Z   ...
2026-12-23T05:52:20.0282299Z # Subtest: rejects foreign run and site
2026-12-23T05:52:20.0282612Z ok 2 - rejects foreign run and site
2026-12-23T05:52:20.0282850Z   ---
2026-12-23T05:52:20.0283038Z   duration_ms: 0.205336
2026-12-23T05:52:20.0283249Z   type: 'test'
2026-12-23T05:52:20.0283438Z   ...
2026-12-23T05:52:20.0283821Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T05:52:20.0284265Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T05:52:20.0284679Z   ---
2026-12-23T05:52:20.0285089Z   duration_ms: 0.127891
2026-12-23T05:52:20.0285333Z   type: 'test'
2026-12-23T05:52:20.0285573Z   ...
2026-12-23T05:52:20.2566941Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T05:52:20.2567508Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T05:52:20.2567824Z   ---
2026-12-23T05:52:20.2568032Z   duration_ms: 236.26333
2026-12-23T05:52:20.2568254Z   type: 'test'
2026-12-23T05:52:20.2568438Z   ...
2026-12-23T05:52:20.2723685Z 1..4
2026-12-23T05:52:20.2723842Z # tests 4
2026-12-23T05:52:20.2724885Z # suites 0
2026-12-23T05:52:20.2725115Z # pass 4
2026-12-23T05:52:20.2725281Z # fail 0
2026-12-23T05:52:20.2725483Z # cancelled 0
2026-12-23T05:52:20.2725640Z # skipped 0
2026-12-23T05:52:20.2725774Z # todo 0
2026-12-23T05:52:20.2725946Z # duration_ms 511.582091
2026-12-23T05:52:20.2803092Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T05:52:20.2803630Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T05:52:20.2845218Z shell: /usr/bin/bash -e {0}
2026-12-23T05:52:20.2845473Z ##[endgroup]
2026-12-23T05:52:20.3170385Z TAP version 13
2026-12-23T05:52:20.9922774Z # Subtest: Chromium axe and keyboard clean
2026-12-23T05:52:20.9928059Z ok 1 - Chromium axe and keyboard clean
2026-12-23T05:52:20.9928804Z   ---
2026-12-23T05:52:20.9928997Z   duration_ms: 382.737176
2026-12-23T05:52:20.9929244Z   type: 'test'
2026-12-23T05:52:20.9929479Z   ...
2026-12-23T05:52:21.3306102Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T05:52:21.3306618Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T05:52:21.3307043Z   ---
2026-12-23T05:52:21.3307256Z   duration_ms: 338.826041
2026-12-23T05:52:21.3307561Z   type: 'test'
2026-12-23T05:52:21.3307740Z   ...
2026-12-23T05:52:21.3467419Z 1..2
2026-12-23T05:52:21.3467738Z # tests 2
2026-12-23T05:52:21.3467990Z # suites 0
2026-12-23T05:52:21.3468397Z # pass 2
2026-12-23T05:52:21.3468680Z # fail 0
2026-12-23T05:52:21.3481582Z # cancelled 0
2026-12-23T05:52:21.3481878Z # skipped 0
2026-12-23T05:52:21.3482104Z # todo 0
2026-12-23T05:52:21.3482331Z # duration_ms 1036.672082
2026-12-23T05:52:21.3538365Z ##[group]Run node --test scripts/check-competitive-performance.test.mjs
2026-12-23T05:52:21.3538675Z [36;1mnode --test scripts/check-competitive-performance.test.mjs[0m
2026-12-23T05:52:21.3569719Z shell: /usr/bin/bash -e {0}
2026-12-23T05:52:21.3569880Z ##[endgroup]
2026-12-23T05:52:21.3912187Z TAP version 13
2026-12-23T05:52:21.6688857Z # Subtest: lab median rejects invalid samples and detects regression
2026-12-23T05:52:21.6689747Z ok 1 - lab median rejects invalid samples and detects regression
2026-12-23T05:52:21.6690194Z   ---
2026-12-23T05:52:21.6690506Z   duration_ms: 0.922756
2026-12-23T05:52:21.6690843Z   type: 'test'
2026-12-23T05:52:21.6691151Z   ...
2026-12-23T05:52:22.7040206Z # Subtest: Chromium controlled latency on loopback fixture
2026-12-23T05:52:22.7040827Z ok 2 - Chromium controlled latency on loopback fixture
2026-12-23T05:52:22.7041140Z   ---
2026-12-23T05:52:22.7041354Z   duration_ms: 1043.950631
2026-12-23T05:52:22.7041948Z   type: 'test'
2026-12-23T05:52:22.7042193Z   ...
2026-12-23T05:52:22.7223244Z 1..2
2026-12-23T05:52:22.7223447Z # tests 2
2026-12-23T05:52:22.7223771Z # suites 0
2026-12-23T05:52:22.7224078Z # pass 2
2026-12-23T05:52:22.7224514Z # fail 0
2026-12-23T05:52:22.7225367Z # cancelled 0
2026-12-23T05:52:22.7225611Z # skipped 0
2026-12-23T05:52:22.7225865Z # todo 0
2026-12-23T05:52:22.7226163Z # duration_ms 1338.242216
2026-12-23T05:52:22.7344225Z Post job cleanup.
2026-12-23T05:52:22.8196157Z (node:8899) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:52:22.8196930Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:52:22.8315922Z Post job cleanup.
2026-12-23T05:52:22.8912136Z [command]/usr/bin/git version
2026-12-23T05:52:22.8946180Z git version 2.56.1
2026-12-23T05:52:22.8972900Z Temporarily overriding HOME='/home/runner/work/_temp/e62458d1-e9c0-4c9b-803d-810ce5bda838' before making global git config changes
2026-12-23T05:52:22.8973705Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:52:22.8976060Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:52:22.9009796Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:52:22.9039021Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:52:22.9306550Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:52:22.9347558Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:52:22.9668943Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:52:22.9703447Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:52:23.0064593Z Cleaning up orphan processes
2026-12-23T05:52:23.0308476Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
