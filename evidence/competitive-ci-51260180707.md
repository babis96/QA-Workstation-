2026-12-23T05:52:15.5624271Z Current runner version: '2.338.2'
2026-12-23T05:52:15.5650116Z ##[group]Runner Image Provisioner
2026-12-23T05:52:15.5650988Z Hosted Compute Agent
2026-12-23T05:52:15.5651620Z Version: 20261207.648
2026-12-23T05:52:15.5652327Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T05:52:15.5653091Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T05:52:15.5653815Z Worker ID: {a298f1f2-0493-464c-b71d-fe39e08c748b}
2026-12-23T05:52:15.5654538Z Region: eastus
2026-12-23T05:52:15.5655118Z Cloud: Azure
2026-12-23T05:52:15.5655712Z ##[endgroup]
2026-12-23T05:52:15.5657190Z ##[group]Operating System
2026-12-23T05:52:15.5657874Z Ubuntu
2026-12-23T05:52:15.5658848Z 26.04.1
2026-12-23T05:52:15.5659456Z LTS
2026-12-23T05:52:15.5660416Z ##[endgroup]
2026-12-23T05:52:15.5661036Z ##[group]Runner Image
2026-12-23T05:52:15.5661689Z Image: ubuntu-26.04
2026-12-23T05:52:15.5662276Z Version: 20261214.36.1
2026-12-23T05:52:15.5663592Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T05:52:15.5665213Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T05:52:15.5666268Z ##[endgroup]
2026-12-23T05:52:15.5667431Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T05:52:15.5670378Z Contents: read
2026-12-23T05:52:15.5671144Z Metadata: read
2026-12-23T05:52:15.5671715Z ##[endgroup]
2026-12-23T05:52:15.5673927Z Secret source: Actions
2026-12-23T05:52:15.5674965Z Cache mode: write
2026-12-23T05:52:15.5675779Z Prepare workflow directory
2026-12-23T05:52:15.6005608Z Prepare all required actions
2026-12-23T05:52:15.6074475Z Getting action download info
2026-12-23T05:52:15.9077389Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T05:52:16.0258881Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T05:52:16.0992469Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T05:52:16.2951182Z Complete job name: dashboard
2026-12-23T05:52:16.3903912Z ##[group]Run actions/checkout@v4
2026-12-23T05:52:16.3904823Z with:
2026-12-23T05:52:16.3905284Z   persist-credentials: false
2026-12-23T05:52:16.3905831Z   repository: babis96/QA-Workstation-
2026-12-23T05:52:16.3909874Z   token: ***
2026-12-23T05:52:16.3910322Z   ssh-strict: true
2026-12-23T05:52:16.3910765Z   ssh-user: git
2026-12-23T05:52:16.3911184Z   clean: true
2026-12-23T05:52:16.3911639Z   sparse-checkout-cone-mode: true
2026-12-23T05:52:16.3912155Z   fetch-depth: 1
2026-12-23T05:52:16.3912582Z   fetch-tags: false
2026-12-23T05:52:16.3913021Z   show-progress: true
2026-12-23T05:52:16.3913466Z   lfs: false
2026-12-23T05:52:16.3913874Z   submodules: false
2026-12-23T05:52:16.3914318Z   set-safe-directory: true
2026-12-23T05:52:16.3914824Z   allow-unsafe-pr-checkout: false
2026-12-23T05:52:16.3915592Z ##[endgroup]
2026-12-23T05:52:16.4938266Z Syncing repository: babis96/QA-Workstation-
2026-12-23T05:52:16.4940917Z ##[group]Getting Git version info
2026-12-23T05:52:16.4941823Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:52:16.4943023Z [command]/usr/bin/git version
2026-12-23T05:52:16.4989576Z git version 2.56.1
2026-12-23T05:52:16.5008661Z ##[endgroup]
2026-12-23T05:52:16.5024670Z Temporarily overriding HOME='/home/runner/work/_temp/d3ccafbd-a21d-4c8b-a260-c166828fa2ab' before making global git config changes
2026-12-23T05:52:16.5027095Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:52:16.5031157Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:52:16.5109608Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T05:52:16.5113197Z ##[group]Initializing the repository
2026-12-23T05:52:16.5118719Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:52:16.5296541Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T05:52:16.5298727Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T05:52:16.5300358Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T05:52:16.5301626Z hint: call:
2026-12-23T05:52:16.5302322Z hint:
2026-12-23T05:52:16.5303183Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T05:52:16.5304246Z hint:
2026-12-23T05:52:16.5305310Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T05:52:16.5306955Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T05:52:16.5308239Z hint:
2026-12-23T05:52:16.5309096Z hint: 	git branch -m <name>
2026-12-23T05:52:16.5309699Z hint:
2026-12-23T05:52:16.5310697Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T05:52:16.5319929Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T05:52:16.5332746Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T05:52:16.5417119Z ##[endgroup]
2026-12-23T05:52:16.5418720Z ##[group]Disabling automatic garbage collection
2026-12-23T05:52:16.5421701Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T05:52:16.5482545Z ##[endgroup]
2026-12-23T05:52:16.5484213Z ##[group]Setting up auth
2026-12-23T05:52:16.5486060Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:52:16.5526328Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:52:16.6158657Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:52:16.6211691Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:52:16.6502251Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:52:16.6542185Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:52:16.6842383Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T05:52:16.6885454Z ##[endgroup]
2026-12-23T05:52:16.6886615Z ##[group]Fetching the repository
2026-12-23T05:52:16.6896930Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +0e2587a46c4bc326f6e1efa4b6594d595795fea1:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:52:17.1825890Z From https://github.com/babis96/QA-Workstation-
2026-12-23T05:52:17.1827501Z  * [new ref]         0e2587a46c4bc326f6e1efa4b6594d595795fea1 -> origin/design/qa-competitive-advantage
2026-12-23T05:52:17.1830883Z ##[endgroup]
2026-12-23T05:52:17.1831771Z ##[group]Determining the checkout info
2026-12-23T05:52:17.1833090Z ##[endgroup]
2026-12-23T05:52:17.1840668Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T05:52:17.1918701Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T05:52:17.1950854Z ##[group]Checking out the ref
2026-12-23T05:52:17.1958183Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T05:52:17.2331346Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T05:52:17.2336814Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T05:52:17.2345985Z ##[endgroup]
2026-12-23T05:52:17.2397173Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T05:52:17.2422448Z 0e2587a46c4bc326f6e1efa4b6594d595795fea1
2026-12-23T05:52:17.2433564Z ##[group]Removing auth
2026-12-23T05:52:17.2437914Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:52:17.2472441Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:52:17.2751313Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:52:17.2774179Z http.https://github.com/.extraheader
2026-12-23T05:52:17.2783766Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T05:52:17.2820830Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:52:17.3165499Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:52:17.3172909Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:52:17.3401455Z ##[endgroup]
2026-12-23T05:52:17.3762494Z ##[group]Run actions/setup-node@v4
2026-12-23T05:52:17.3763733Z with:
2026-12-23T05:52:17.3764607Z   node-version: 22
2026-12-23T05:52:17.3765576Z   always-auth: false
2026-12-23T05:52:17.3766569Z   check-latest: false
2026-12-23T05:52:17.3775806Z   token: ***
2026-12-23T05:52:17.3776744Z ##[endgroup]
2026-12-23T05:52:17.5267828Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T05:52:17.5271332Z (node:2483) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:52:17.5274580Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:52:17.5276917Z ##[group]Environment details
2026-12-23T05:52:17.9923999Z node: v22.24.0
2026-12-23T05:52:17.9925622Z npm: 10.9.9
2026-12-23T05:52:17.9926100Z yarn: 1.22.22
2026-12-23T05:52:17.9928277Z ##[endgroup]
2026-12-23T05:52:18.0085092Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T05:52:18.0085774Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T05:52:18.0137575Z shell: /usr/bin/bash -e {0}
2026-12-23T05:52:18.0137914Z ##[endgroup]
2026-12-23T05:52:18.0664942Z TAP version 13
2026-12-23T05:52:18.3102539Z # Subtest: missing approval never reports coverage
2026-12-23T05:52:18.3109677Z ok 1 - missing approval never reports coverage
2026-12-23T05:52:18.3111971Z   ---
2026-12-23T05:52:18.3114753Z   duration_ms: 43.481026
2026-12-23T05:52:18.3115488Z   type: 'test'
2026-12-23T05:52:18.3116173Z   ...
2026-12-23T05:52:18.3117131Z # Subtest: approved scope retains missing requirements
2026-12-23T05:52:18.3123391Z ok 2 - approved scope retains missing requirements
2026-12-23T05:52:18.3124529Z   ---
2026-12-23T05:52:18.3125401Z   duration_ms: 43.185217
2026-12-23T05:52:18.3126390Z   type: 'test'
2026-12-23T05:52:18.3127291Z   ...
2026-12-23T05:52:18.3131515Z # Subtest: wrong run fails closed
2026-12-23T05:52:18.3140658Z ok 3 - wrong run fails closed
2026-12-23T05:52:18.3141598Z   ---
2026-12-23T05:52:18.3142402Z   duration_ms: 36.559812
2026-12-23T05:52:18.3143266Z   type: 'test'
2026-12-23T05:52:18.3144010Z   ...
2026-12-23T05:52:18.3145004Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T05:52:18.3146364Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T05:52:18.3147488Z   ---
2026-12-23T05:52:18.3148647Z   duration_ms: 39.688473
2026-12-23T05:52:18.3149673Z   type: 'test'
2026-12-23T05:52:18.3150449Z   ...
2026-12-23T05:52:18.3151329Z # Subtest: out of scope fails closed
2026-12-23T05:52:18.3152543Z ok 5 - out of scope fails closed
2026-12-23T05:52:18.3153468Z   ---
2026-12-23T05:52:18.3154327Z   duration_ms: 38.850001
2026-12-23T05:52:18.3155137Z   type: 'test'
2026-12-23T05:52:18.3156013Z   ...
2026-12-23T05:52:18.3236252Z 1..5
2026-12-23T05:52:18.3236798Z # tests 5
2026-12-23T05:52:18.3238112Z # suites 0
2026-12-23T05:52:18.3238943Z # pass 5
2026-12-23T05:52:18.3240490Z # fail 0
2026-12-23T05:52:18.3240935Z # cancelled 0
2026-12-23T05:52:18.3241377Z # skipped 0
2026-12-23T05:52:18.3241784Z # todo 0
2026-12-23T05:52:18.3242242Z # duration_ms 270.79038
2026-12-23T05:52:18.3345611Z ##[group]Run npm ci --ignore-scripts
2026-12-23T05:52:18.3346038Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T05:52:18.3384283Z shell: /usr/bin/bash -e {0}
2026-12-23T05:52:18.3384600Z ##[endgroup]
2026-12-23T05:52:19.4175076Z 
2026-12-23T05:52:19.4176162Z added 5 packages, and audited 6 packages in 1s
2026-12-23T05:52:19.4185075Z 
2026-12-23T05:52:19.4185403Z found 0 vulnerabilities
2026-12-23T05:52:19.4634776Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T05:52:19.4635319Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T05:52:19.4674153Z shell: /usr/bin/bash -e {0}
2026-12-23T05:52:19.4674421Z ##[endgroup]
2026-12-23T05:52:20.2777845Z Installing dependencies...
2026-12-23T05:52:20.3065181Z Switching to root user to install dependencies...
2026-12-23T05:52:20.5910132Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:52:20.6252166Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T05:52:20.6254194Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T05:52:20.6332508Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T05:52:20.6348768Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T05:52:20.6362651Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T05:52:20.6731563Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T05:52:20.6913398Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T05:52:20.6939816Z Get:16 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T05:52:20.7020137Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T05:52:20.7106785Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T05:52:20.7139719Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T05:52:20.7159670Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T05:52:20.7220028Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T05:52:20.7233001Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T05:52:20.7288108Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T05:52:20.7304581Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T05:52:20.7355439Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T05:52:20.7817838Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T05:52:20.7870091Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T05:52:20.7882642Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T05:52:20.7914557Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T05:52:20.7931974Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T05:52:23.8930178Z Fetched 6229 kB in 1s (11.8 MB/s)
2026-12-23T05:52:24.6590665Z Reading package lists...
2026-12-23T05:52:24.6871201Z Reading package lists...
2026-12-23T05:52:24.8776661Z Building dependency tree...
2026-12-23T05:52:24.8784435Z Reading state information...
2026-12-23T05:52:24.9147248Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T05:52:24.9148115Z libasound2t64 set to manually installed.
2026-12-23T05:52:24.9149327Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:52:24.9149977Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T05:52:24.9150620Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:52:24.9151178Z libatk1.0-0t64 set to manually installed.
2026-12-23T05:52:24.9152069Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T05:52:24.9153702Z libatspi2.0-0t64 set to manually installed.
2026-12-23T05:52:24.9154638Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T05:52:24.9155373Z libcairo2 set to manually installed.
2026-12-23T05:52:24.9156104Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T05:52:24.9156824Z libcups2t64 set to manually installed.
2026-12-23T05:52:24.9157538Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T05:52:24.9158144Z libdbus-1-3 set to manually installed.
2026-12-23T05:52:24.9158925Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T05:52:24.9159376Z libdrm2 set to manually installed.
2026-12-23T05:52:24.9159825Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T05:52:24.9160259Z libgbm1 set to manually installed.
2026-12-23T05:52:24.9160718Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T05:52:24.9161188Z libglib2.0-0t64 set to manually installed.
2026-12-23T05:52:24.9161668Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T05:52:24.9162105Z libnspr4 set to manually installed.
2026-12-23T05:52:24.9162550Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T05:52:24.9162969Z libnss3 set to manually installed.
2026-12-23T05:52:24.9163413Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T05:52:24.9163841Z libx11-6 set to manually installed.
2026-12-23T05:52:24.9164264Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T05:52:24.9164781Z libxcb1 set to manually installed.
2026-12-23T05:52:24.9165237Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T05:52:24.9165679Z libxcomposite1 set to manually installed.
2026-12-23T05:52:24.9166071Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T05:52:24.9166435Z libxdamage1 set to manually installed.
2026-12-23T05:52:24.9166821Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T05:52:24.9167293Z libxext6 set to manually installed.
2026-12-23T05:52:24.9167684Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T05:52:24.9168066Z libxfixes3 set to manually installed.
2026-12-23T05:52:24.9168656Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T05:52:24.9169049Z libxkbcommon0 set to manually installed.
2026-12-23T05:52:24.9169462Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T05:52:24.9169851Z libxrandr2 set to manually installed.
2026-12-23T05:52:24.9170235Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T05:52:24.9170745Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T05:52:24.9171270Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T05:52:24.9171680Z libfontconfig1 set to manually installed.
2026-12-23T05:52:24.9172133Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T05:52:24.9172573Z libfreetype6 set to manually installed.
2026-12-23T05:52:24.9173006Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T05:52:24.9173435Z fonts-liberation set to manually installed.
2026-12-23T05:52:24.9798941Z Solving dependencies...
2026-12-23T05:52:25.0697387Z The following additional packages will be installed:
2026-12-23T05:52:25.0704609Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T05:52:25.0712489Z Recommended packages:
2026-12-23T05:52:25.0712870Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T05:52:25.0961606Z The following NEW packages will be installed:
2026-12-23T05:52:25.0962260Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T05:52:25.0968880Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T05:52:25.0969340Z   xfonts-utils
2026-12-23T05:52:25.0973959Z The following packages will be upgraded:
2026-12-23T05:52:25.0978179Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T05:52:25.1188335Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T05:52:25.1189076Z Need to get 22.2 MB of archives.
2026-12-23T05:52:25.1189574Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T05:52:25.1190139Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:52:25.1414727Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T05:52:25.1665008Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T05:52:25.2020146Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T05:52:25.2041894Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T05:52:25.2251078Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T05:52:25.2721509Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T05:52:25.2734075Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T05:52:25.2747998Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T05:52:25.2772923Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T05:52:25.2813154Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T05:52:25.2830288Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T05:52:25.2901620Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T05:52:25.6453751Z Fetched 22.2 MB in 0s (117 MB/s)
2026-12-23T05:52:25.6711314Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T05:52:25.7061941Z (Reading database ... 
2026-12-23T05:52:25.7062473Z (Reading database ... 5%
2026-12-23T05:52:25.7062795Z (Reading database ... 10%
2026-12-23T05:52:25.7063057Z (Reading database ... 15%
2026-12-23T05:52:25.7063302Z (Reading database ... 20%
2026-12-23T05:52:25.7063539Z (Reading database ... 25%
2026-12-23T05:52:25.7063776Z (Reading database ... 30%
2026-12-23T05:52:25.7064017Z (Reading database ... 35%
2026-12-23T05:52:25.7064256Z (Reading database ... 40%
2026-12-23T05:52:25.7064622Z (Reading database ... 45%
2026-12-23T05:52:25.7065074Z (Reading database ... 50%
2026-12-23T05:52:25.8005948Z (Reading database ... 55%
2026-12-23T05:52:25.9021823Z (Reading database ... 60%
2026-12-23T05:52:25.9522148Z (Reading database ... 65%
2026-12-23T05:52:25.9985413Z (Reading database ... 70%
2026-12-23T05:52:26.0498631Z (Reading database ... 75%
2026-12-23T05:52:26.1511594Z (Reading database ... 80%
2026-12-23T05:52:26.3515941Z (Reading database ... 85%
2026-12-23T05:52:26.5561318Z (Reading database ... 90%
2026-12-23T05:52:26.7160354Z (Reading database ... 95%
2026-12-23T05:52:26.7160907Z (Reading database ... 100%
2026-12-23T05:52:26.7162149Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T05:52:26.7204736Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T05:52:26.7304404Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:52:26.8038870Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T05:52:26.8178081Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T05:52:26.8185934Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:52:26.9030393Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T05:52:26.9170382Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T05:52:26.9177946Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:52:26.9429126Z Selecting previously unselected package fonts-unifont.
2026-12-23T05:52:26.9567793Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T05:52:26.9576435Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:52:27.0834053Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T05:52:27.0971190Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T05:52:27.1115619Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:52:27.2470673Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:52:27.2512472Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:52:27.2913801Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:52:27.2948752Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:52:27.3347836Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T05:52:27.3374078Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T05:52:27.3641470Z Selecting previously unselected package xfonts-encodings.
2026-12-23T05:52:27.3779672Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T05:52:27.3787797Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:52:27.4105392Z Selecting previously unselected package xfonts-utils.
2026-12-23T05:52:27.4243302Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T05:52:27.4251823Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:52:27.4722587Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T05:52:27.4861758Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T05:52:27.4870468Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:52:27.5234869Z Selecting previously unselected package xfonts-scalable.
2026-12-23T05:52:27.5373643Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T05:52:27.5382306Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:52:27.5896230Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:52:27.5923290Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T05:52:27.6081300Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T05:52:27.6102811Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T05:52:27.6124835Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T05:52:27.6145895Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T05:52:27.6213139Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T05:52:27.6232818Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:52:27.6254708Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T05:52:27.6276550Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T05:52:27.6297920Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T05:52:27.6356037Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T05:52:27.6807358Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T05:52:27.7227078Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:52:27.7579114Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:52:27.7607391Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:52:27.7620626Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:52:28.5398943Z 
2026-12-23T05:52:28.5399627Z Running kernel seems to be up-to-date.
2026-12-23T05:52:28.5399948Z 
2026-12-23T05:52:28.5400407Z Restarting services...
2026-12-23T05:52:28.5495687Z 
2026-12-23T05:52:28.5496211Z Service restarts being deferred:
2026-12-23T05:52:28.5499548Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:52:28.5500064Z 
2026-12-23T05:52:28.5500572Z No containers need to be restarted.
2026-12-23T05:52:28.5500871Z 
2026-12-23T05:52:28.5501428Z No user sessions are running outdated binaries.
2026-12-23T05:52:28.5501813Z 
2026-12-23T05:52:28.5502338Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:52:29.6503276Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T05:52:30.0328837Z |                                                                                |   0% of 207.9 MiB
2026-12-23T05:52:30.2045158Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T05:52:30.3034827Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T05:52:30.3836409Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T05:52:30.4527458Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T05:52:30.5241259Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T05:52:30.5986852Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T05:52:30.6744610Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T05:52:30.7506383Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T05:52:30.8420125Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T05:52:30.9229747Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T05:52:33.6596409Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T05:52:33.6601321Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T05:52:34.0389135Z |                                                                                |   0% of 2.2 MiB
2026-12-23T05:52:34.0410873Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T05:52:34.0449757Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T05:52:34.0460613Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T05:52:34.0492458Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T05:52:34.0494685Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T05:52:34.0515439Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T05:52:34.0531559Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T05:52:34.0549147Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T05:52:34.0568674Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T05:52:34.0585491Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T05:52:34.1483967Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T05:52:34.1494125Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T05:52:34.5322054Z |                                                                                |   0% of 131.6 MiB
2026-12-23T05:52:34.7372390Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T05:52:34.8051288Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T05:52:34.8792633Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T05:52:34.9343999Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T05:52:34.9882133Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T05:52:35.0391333Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T05:52:35.0892973Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T05:52:35.1381374Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T05:52:35.1832150Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T05:52:35.2265202Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T05:52:37.1904081Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T05:52:37.2142566Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T05:52:37.2142999Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T05:52:37.2182506Z shell: /usr/bin/bash -e {0}
2026-12-23T05:52:37.2182767Z ##[endgroup]
2026-12-23T05:52:37.2444087Z Reading package lists...
2026-12-23T05:52:37.4275058Z Building dependency tree...
2026-12-23T05:52:37.4284035Z Reading state information...
2026-12-23T05:52:37.5402560Z Solving dependencies...
2026-12-23T05:52:37.6245094Z The following additional packages will be installed:
2026-12-23T05:52:37.6251518Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T05:52:37.6258770Z Suggested packages:
2026-12-23T05:52:37.6259508Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T05:52:37.6260327Z   fonts-arphic-uming fonts-nanum
2026-12-23T05:52:37.6426149Z The following NEW packages will be installed:
2026-12-23T05:52:37.6430573Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T05:52:37.6640213Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T05:52:37.6640968Z Need to get 3607 kB of archives.
2026-12-23T05:52:37.6641706Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T05:52:37.6642558Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T05:52:37.6873512Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T05:52:37.7289279Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T05:52:37.7318171Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T05:52:37.7652450Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T05:52:38.0335713Z Fetched 3607 kB in 0s (30.2 MB/s)
2026-12-23T05:52:38.0543224Z Selecting previously unselected package poppler-data.
2026-12-23T05:52:38.0598989Z (Reading database ... 
2026-12-23T05:52:38.0599531Z (Reading database ... 5%
2026-12-23T05:52:38.0600049Z (Reading database ... 10%
2026-12-23T05:52:38.0600550Z (Reading database ... 15%
2026-12-23T05:52:38.0601064Z (Reading database ... 20%
2026-12-23T05:52:38.0601567Z (Reading database ... 25%
2026-12-23T05:52:38.0602078Z (Reading database ... 30%
2026-12-23T05:52:38.0602430Z (Reading database ... 35%
2026-12-23T05:52:38.0602741Z (Reading database ... 40%
2026-12-23T05:52:38.0603049Z (Reading database ... 45%
2026-12-23T05:52:38.0603362Z (Reading database ... 50%
2026-12-23T05:52:38.0624048Z (Reading database ... 55%
2026-12-23T05:52:38.0759348Z (Reading database ... 60%
2026-12-23T05:52:38.0783778Z (Reading database ... 65%
2026-12-23T05:52:38.0804673Z (Reading database ... 70%
2026-12-23T05:52:38.0827324Z (Reading database ... 75%
2026-12-23T05:52:38.0888784Z (Reading database ... 80%
2026-12-23T05:52:38.1053166Z (Reading database ... 85%
2026-12-23T05:52:38.1277347Z (Reading database ... 90%
2026-12-23T05:52:38.1375150Z (Reading database ... 95%
2026-12-23T05:52:38.1375808Z (Reading database ... 100%
2026-12-23T05:52:38.1376560Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T05:52:38.1416790Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T05:52:38.1426169Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T05:52:38.2610927Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T05:52:38.2751019Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T05:52:38.2766264Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:52:38.3043015Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T05:52:38.3180975Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:52:38.3190761Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:52:38.3587034Z Selecting previously unselected package poppler-utils.
2026-12-23T05:52:38.3724541Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T05:52:38.3751694Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:52:38.4276749Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T05:52:38.4299785Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T05:52:38.4376980Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T05:52:38.4400293Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T05:52:38.4425307Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T05:52:38.4552285Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T05:52:38.4569627Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T05:52:38.4582545Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T05:52:39.0317621Z 
2026-12-23T05:52:39.0318724Z Running kernel seems to be up-to-date.
2026-12-23T05:52:39.0319131Z 
2026-12-23T05:52:39.0319319Z Restarting services...
2026-12-23T05:52:39.0402989Z 
2026-12-23T05:52:39.0403575Z Service restarts being deferred:
2026-12-23T05:52:39.0404213Z  systemctl restart hosted-compute-agent.service
2026-12-23T05:52:39.0404623Z 
2026-12-23T05:52:39.0404877Z No containers need to be restarted.
2026-12-23T05:52:39.0405190Z 
2026-12-23T05:52:39.0405496Z No user sessions are running outdated binaries.
2026-12-23T05:52:39.0405864Z 
2026-12-23T05:52:39.0406365Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T05:52:39.9615572Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T05:52:39.9616190Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T05:52:39.9653015Z shell: /usr/bin/bash -e {0}
2026-12-23T05:52:39.9653272Z env:
2026-12-23T05:52:39.9653550Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T05:52:39.9653894Z ##[endgroup]
2026-12-23T05:52:40.0108150Z TAP version 13
2026-12-23T05:52:40.8076722Z # Subtest: Chromium renders approved coverage
2026-12-23T05:52:40.8089628Z ok 1 - Chromium renders approved coverage
2026-12-23T05:52:40.8090366Z   ---
2026-12-23T05:52:40.8090873Z   duration_ms: 320.721402
2026-12-23T05:52:40.8091263Z   type: 'test'
2026-12-23T05:52:40.8091842Z   ...
2026-12-23T05:52:41.1209018Z # Subtest: Chromium renders unavailable coverage
2026-12-23T05:52:41.1210532Z ok 2 - Chromium renders unavailable coverage
2026-12-23T05:52:41.1211541Z   ---
2026-12-23T05:52:41.1212210Z   duration_ms: 238.711702
2026-12-23T05:52:41.1212829Z   type: 'test'
2026-12-23T05:52:41.1213662Z   ...
2026-12-23T05:52:41.1215401Z # Subtest: financial report rejects foreign site
2026-12-23T05:52:41.1218154Z ok 3 - financial report rejects foreign site
2026-12-23T05:52:41.1220380Z   ---
2026-12-23T05:52:41.1220620Z   duration_ms: 38.254062
2026-12-23T05:52:41.1220867Z   type: 'test'
2026-12-23T05:52:41.1221079Z   ...
2026-12-23T05:52:43.1097388Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T05:52:43.1098915Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T05:52:43.1099771Z   ---
2026-12-23T05:52:43.1100039Z   duration_ms: 934.954181
2026-12-23T05:52:43.1100322Z   type: 'test'
2026-12-23T05:52:43.1100560Z   ...
2026-12-23T05:52:43.1105425Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:52:43.1106878Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T05:52:43.1108087Z   ---
2026-12-23T05:52:43.1108961Z   duration_ms: 1091.996454
2026-12-23T05:52:43.1109480Z   type: 'test'
2026-12-23T05:52:43.1109898Z   ...
2026-12-23T05:52:44.3603136Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:52:44.3609539Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T05:52:44.3610377Z   ---
2026-12-23T05:52:44.3610764Z   duration_ms: 1211.402979
2026-12-23T05:52:44.3611179Z   type: 'test'
2026-12-23T05:52:44.3611506Z   ...
2026-12-23T05:52:44.3611980Z # Subtest: evidence report rejects foreign scope
2026-12-23T05:52:44.3612656Z ok 7 - evidence report rejects foreign scope
2026-12-23T05:52:44.3613145Z   ---
2026-12-23T05:52:44.3613483Z   duration_ms: 39.546393
2026-12-23T05:52:44.3613859Z   type: 'test'
2026-12-23T05:52:44.3614188Z   ...
2026-12-23T05:52:47.0352692Z # Subtest: private evidence metadata reaches real PDF without raw secret
2026-12-23T05:52:47.0358841Z ok 8 - private evidence metadata reaches real PDF without raw secret
2026-12-23T05:52:47.0359653Z   ---
2026-12-23T05:52:47.0360232Z   duration_ms: 885.039425
2026-12-23T05:52:47.0360942Z   type: 'test'
2026-12-23T05:52:47.0361575Z   ...
2026-12-23T05:52:47.0371848Z # Subtest: client-report stages evidence PDF without private bytes or publication
2026-12-23T05:52:47.0373158Z ok 9 - client-report stages evidence PDF without private bytes or publication
2026-12-23T05:52:47.0373968Z   ---
2026-12-23T05:52:47.0374444Z   duration_ms: 941.48979
2026-12-23T05:52:47.0375029Z   type: 'test'
2026-12-23T05:52:47.0375507Z   ...
2026-12-23T05:52:47.0376288Z # Subtest: client-report transfers accessibility observations to actual PDF
2026-12-23T05:52:47.0377383Z ok 10 - client-report transfers accessibility observations to actual PDF
2026-12-23T05:52:47.0378261Z   ---
2026-12-23T05:52:47.0378982Z   duration_ms: 836.935512
2026-12-23T05:52:47.0379663Z   type: 'test'
2026-12-23T05:52:47.0380220Z   ...
2026-12-23T05:52:49.4344633Z # Subtest: live guarded Chromium accessibility runner to client PDF
2026-12-23T05:52:49.4355807Z ok 11 - live guarded Chromium accessibility runner to client PDF
2026-12-23T05:52:49.4356430Z   ---
2026-12-23T05:52:49.4356798Z   duration_ms: 2407.517567
2026-12-23T05:52:49.4357198Z   type: 'test'
2026-12-23T05:52:49.4357535Z   ...
2026-12-23T05:52:51.7761421Z # Subtest: live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:52:51.7762461Z ok 12 - live reserved Chromium accessibility runner reaches private PDF
2026-12-23T05:52:51.7763105Z   ---
2026-12-23T05:52:51.7763435Z   duration_ms: 2384.602324
2026-12-23T05:52:51.7763822Z   type: 'test'
2026-12-23T05:52:51.7764031Z   ...
2026-12-23T05:52:51.7975256Z 1..12
2026-12-23T05:52:51.7975553Z # tests 12
2026-12-23T05:52:51.7975881Z # suites 0
2026-12-23T05:52:51.7976564Z # pass 12
2026-12-23T05:52:51.7977029Z # fail 0
2026-12-23T05:52:51.7977731Z # cancelled 0
2026-12-23T05:52:51.7978324Z # skipped 0
2026-12-23T05:52:51.7979561Z # todo 0
2026-12-23T05:52:51.7980242Z # duration_ms 11798.61293
2026-12-23T05:52:51.8133924Z ##[group]Run actions/upload-artifact@v4
2026-12-23T05:52:51.8134453Z with:
2026-12-23T05:52:51.8134855Z   name: synthetic-financial-visual-proof
2026-12-23T05:52:51.8135441Z   path: /tmp/competitive-financial*
2026-12-23T05:52:51.8135931Z   retention-days: 1
2026-12-23T05:52:51.8136326Z   if-no-files-found: error
2026-12-23T05:52:51.8136764Z   compression-level: 6
2026-12-23T05:52:51.8137167Z   overwrite: false
2026-12-23T05:52:51.8137550Z   include-hidden-files: false
2026-12-23T05:52:51.8137989Z ##[endgroup]
2026-12-23T05:52:51.9902204Z (node:4570) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:52:51.9903204Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:52:52.0009268Z With the provided path, there will be 5 files uploaded
2026-12-23T05:52:52.0010252Z Artifact name is valid!
2026-12-23T05:52:52.0010696Z Root directory input is valid!
2026-12-23T05:52:52.2226132Z Beginning upload of artifact content to blob storage
2026-12-23T05:52:52.2631397Z (node:4570) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T05:52:52.3433867Z Uploaded bytes 413518
2026-12-23T05:52:52.3649286Z Finished uploading artifact content to blob storage!
2026-12-23T05:52:52.3650532Z SHA256 digest of uploaded artifact zip is 2ce84aae2c344750f2bbcbab0753ead8c7db19c3a8de394b567fc62e6f0e1a4c
2026-12-23T05:52:52.3651795Z Finalizing artifact upload
2026-12-23T05:52:52.6917066Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17632162823
2026-12-23T05:52:52.6918663Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 413518 bytes. Artifact ID is 17632162823
2026-12-23T05:52:52.6925329Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51260180707/artifacts/17632162823
2026-12-23T05:52:52.7057024Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T05:52:52.7057620Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T05:52:52.7094058Z shell: /usr/bin/bash -e {0}
2026-12-23T05:52:52.7094318Z ##[endgroup]
2026-12-23T05:52:52.7556411Z TAP version 13
2026-12-23T05:52:53.1960042Z # (node:4589) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:52:53.1961543Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:52:55.3965569Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:52:55.3973120Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T05:52:55.3973942Z   ---
2026-12-23T05:52:55.3974207Z   duration_ms: 2198.805554
2026-12-23T05:52:55.3974470Z   type: 'test'
2026-12-23T05:52:55.3974677Z   ...
2026-12-23T05:52:57.7464395Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T05:52:57.7465742Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T05:52:57.7466574Z   ---
2026-12-23T05:52:57.7467210Z   duration_ms: 2342.80186
2026-12-23T05:52:57.7467756Z   type: 'test'
2026-12-23T05:52:57.7468348Z   ...
2026-12-23T05:52:57.9390251Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T05:52:57.9404248Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T05:52:57.9404763Z   ---
2026-12-23T05:52:57.9405075Z   duration_ms: 203.003386
2026-12-23T05:52:57.9405445Z   type: 'test'
2026-12-23T05:52:57.9405754Z   ...
2026-12-23T05:52:58.1131674Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T05:52:58.1139195Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T05:52:58.1160474Z   ---
2026-12-23T05:52:58.1198955Z   duration_ms: 175.023577
2026-12-23T05:52:58.1209087Z   type: 'test'
2026-12-23T05:52:58.1209962Z   ...
2026-12-23T05:52:58.2858874Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T05:52:58.2859640Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T05:52:58.2860158Z   ---
2026-12-23T05:52:58.2860496Z   duration_ms: 171.026078
2026-12-23T05:52:58.2860891Z   type: 'test'
2026-12-23T05:52:58.2861219Z   ...
2026-12-23T05:52:58.4806629Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T05:52:58.4807470Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T05:52:58.4807818Z   ---
2026-12-23T05:52:58.4808061Z   duration_ms: 195.359916
2026-12-23T05:52:58.4808320Z   type: 'test'
2026-12-23T05:52:58.4808852Z   ...
2026-12-23T05:52:58.6218711Z # Subtest: Chromium adapter generic unknown
2026-12-23T05:52:58.6219446Z ok 7 - Chromium adapter generic unknown
2026-12-23T05:52:58.6219962Z   ---
2026-12-23T05:52:58.6220331Z   duration_ms: 141.471808
2026-12-23T05:52:58.6220761Z   type: 'test'
2026-12-23T05:52:58.6221132Z   ...
2026-12-23T05:52:58.7686072Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T05:52:58.7687324Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T05:52:58.7687807Z   ---
2026-12-23T05:52:58.7688189Z   duration_ms: 146.938711
2026-12-23T05:52:58.7689091Z   type: 'test'
2026-12-23T05:52:58.7689305Z   ...
2026-12-23T05:52:58.9476962Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T05:52:58.9478820Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T05:52:58.9479672Z   ---
2026-12-23T05:52:58.9480122Z   duration_ms: 178.970694
2026-12-23T05:52:58.9480643Z   type: 'test'
2026-12-23T05:52:58.9481189Z   ...
2026-12-23T05:52:59.1163460Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T05:52:59.1164732Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T05:52:59.1170945Z   ---
2026-12-23T05:52:59.1171208Z   duration_ms: 168.86556
2026-12-23T05:52:59.1171485Z   type: 'test'
2026-12-23T05:52:59.1171695Z   ...
2026-12-23T05:52:59.2902180Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T05:52:59.2903155Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T05:52:59.2903844Z   ---
2026-12-23T05:52:59.2904206Z   duration_ms: 173.54073
2026-12-23T05:52:59.2904583Z   type: 'test'
2026-12-23T05:52:59.2904800Z   ...
2026-12-23T05:52:59.4668795Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T05:52:59.4669981Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T05:52:59.4670776Z   ---
2026-12-23T05:52:59.4671152Z   duration_ms: 176.44318
2026-12-23T05:52:59.4671588Z   type: 'test'
2026-12-23T05:52:59.4672004Z   ...
2026-12-23T05:52:59.6420062Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T05:52:59.6421389Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T05:52:59.6422355Z   ---
2026-12-23T05:52:59.6422912Z   duration_ms: 169.513242
2026-12-23T05:52:59.6423654Z   type: 'test'
2026-12-23T05:52:59.6424135Z   ...
2026-12-23T05:52:59.6425039Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T05:52:59.6426235Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T05:52:59.6427057Z   ---
2026-12-23T05:52:59.6427551Z   duration_ms: 0.677284
2026-12-23T05:52:59.6428083Z   type: 'test'
2026-12-23T05:52:59.6428801Z   ...
2026-12-23T05:52:59.6439508Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T05:52:59.6443200Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T05:52:59.6444082Z   ---
2026-12-23T05:52:59.6444720Z   duration_ms: 0.225481
2026-12-23T05:52:59.6445203Z   type: 'test'
2026-12-23T05:52:59.6445595Z   ...
2026-12-23T05:52:59.6446273Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T05:52:59.6447229Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T05:52:59.6447864Z   ---
2026-12-23T05:52:59.6448242Z   duration_ms: 0.1821
2026-12-23T05:52:59.6449117Z   type: 'test'
2026-12-23T05:52:59.6449514Z   ...
2026-12-23T05:52:59.6450312Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T05:52:59.6453000Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T05:52:59.6453691Z   ---
2026-12-23T05:52:59.6454035Z   duration_ms: 0.549565
2026-12-23T05:52:59.6454437Z   type: 'test'
2026-12-23T05:52:59.6454779Z   ...
2026-12-23T05:52:59.6455470Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T05:52:59.6456495Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T05:52:59.6457136Z   ---
2026-12-23T05:52:59.6457471Z   duration_ms: 0.169156
2026-12-23T05:52:59.6457870Z   type: 'test'
2026-12-23T05:52:59.6458201Z   ...
2026-12-23T05:52:59.6459007Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T05:52:59.6459936Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T05:52:59.6460677Z   ---
2026-12-23T05:52:59.6461096Z   duration_ms: 0.178774
2026-12-23T05:52:59.6461652Z   type: 'test'
2026-12-23T05:52:59.6462039Z   ...
2026-12-23T05:53:02.7211969Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:53:02.7213668Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T05:53:02.7214515Z   ---
2026-12-23T05:53:02.7214902Z   duration_ms: 3079.120804
2026-12-23T05:53:02.7215183Z   type: 'test'
2026-12-23T05:53:02.7215411Z   ...
2026-12-23T05:53:05.5678695Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:53:05.5680656Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T05:53:05.5681393Z   ---
2026-12-23T05:53:05.5686404Z   duration_ms: 2845.966422
2026-12-23T05:53:05.5686829Z   type: 'test'
2026-12-23T05:53:05.5687165Z   ...
2026-12-23T05:53:05.5687774Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T05:53:05.5689298Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T05:53:05.5689977Z   ---
2026-12-23T05:53:05.5690330Z   duration_ms: 0.646967
2026-12-23T05:53:05.5690706Z   type: 'test'
2026-12-23T05:53:05.5691044Z   ...
2026-12-23T05:53:08.2699908Z # Subtest: functional guarded platform fixture generic
2026-12-23T05:53:08.2700744Z ok 23 - functional guarded platform fixture generic
2026-12-23T05:53:08.2701407Z   ---
2026-12-23T05:53:08.2701761Z   duration_ms: 2702.008773
2026-12-23T05:53:08.2702147Z   type: 'test'
2026-12-23T05:53:08.2702474Z   ...
2026-12-23T05:53:11.1635356Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T05:53:11.1636751Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T05:53:11.1637251Z   ---
2026-12-23T05:53:11.1637475Z   duration_ms: 2894.155878
2026-12-23T05:53:11.1637714Z   type: 'test'
2026-12-23T05:53:11.1637919Z   ...
2026-12-23T05:53:13.8362414Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T05:53:13.8364094Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T05:53:13.8365005Z   ---
2026-12-23T05:53:13.8365614Z   duration_ms: 2672.068002
2026-12-23T05:53:13.8366293Z   type: 'test'
2026-12-23T05:53:13.8366890Z   ...
2026-12-23T05:53:16.5277906Z # Subtest: functional guarded platform fixture Magento
2026-12-23T05:53:16.5279558Z ok 26 - functional guarded platform fixture Magento
2026-12-23T05:53:16.5280427Z   ---
2026-12-23T05:53:16.5280931Z   duration_ms: 2691.620153
2026-12-23T05:53:16.5281522Z   type: 'test'
2026-12-23T05:53:16.5281899Z   ...
2026-12-23T05:53:19.2225639Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T05:53:19.2226673Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T05:53:19.2227334Z   ---
2026-12-23T05:53:19.2227735Z   duration_ms: 2689.173268
2026-12-23T05:53:19.2228185Z   type: 'test'
2026-12-23T05:53:19.2228842Z   ...
2026-12-23T05:53:19.2229483Z # Subtest: financial threshold boundaries after discount
2026-12-23T05:53:19.2232819Z ok 28 - financial threshold boundaries after discount
2026-12-23T05:53:19.2234082Z   ---
2026-12-23T05:53:19.2234531Z   duration_ms: 0.656935
2026-12-23T05:53:19.2234973Z   type: 'test'
2026-12-23T05:53:19.2235353Z   ...
2026-12-23T05:53:19.2236347Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:53:19.2246417Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T05:53:19.2246826Z   ---
2026-12-23T05:53:19.2247038Z   duration_ms: 0.296173
2026-12-23T05:53:19.2247281Z   type: 'test'
2026-12-23T05:53:19.2247488Z   ...
2026-12-23T05:53:19.2247856Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T05:53:19.2248602Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T05:53:19.2248980Z   ---
2026-12-23T05:53:19.2249181Z   duration_ms: 0.26786
2026-12-23T05:53:19.2249406Z   type: 'test'
2026-12-23T05:53:19.2249606Z   ...
2026-12-23T05:53:19.2249965Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T05:53:19.2250483Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T05:53:19.2251143Z   ---
2026-12-23T05:53:19.2251344Z   duration_ms: 0.212997
2026-12-23T05:53:19.2251573Z   type: 'test'
2026-12-23T05:53:19.2251769Z   ...
2026-12-23T05:53:19.4556904Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:53:19.4558342Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T05:53:19.4559447Z   ---
2026-12-23T05:53:19.4560141Z   duration_ms: 236.917483
2026-12-23T05:53:19.4560863Z   type: 'test'
2026-12-23T05:53:19.4561300Z   ...
2026-12-23T05:53:20.8245368Z # Subtest: guarded selector recovery approved
2026-12-23T05:53:20.8245853Z ok 33 - guarded selector recovery approved
2026-12-23T05:53:20.8246151Z   ---
2026-12-23T05:53:20.8246374Z   duration_ms: 1368.5475
2026-12-23T05:53:20.8246619Z   type: 'test'
2026-12-23T05:53:20.8246829Z   ...
2026-12-23T05:53:22.1636028Z # Subtest: guarded selector recovery missing
2026-12-23T05:53:22.1637319Z ok 34 - guarded selector recovery missing
2026-12-23T05:53:22.1638055Z   ---
2026-12-23T05:53:22.1639402Z   duration_ms: 1339.040501
2026-12-23T05:53:22.1639853Z   type: 'test'
2026-12-23T05:53:22.1640196Z   ...
2026-12-23T05:53:23.5067312Z # Subtest: guarded selector recovery wrong-path
2026-12-23T05:53:23.5068261Z ok 35 - guarded selector recovery wrong-path
2026-12-23T05:53:23.5069173Z   ---
2026-12-23T05:53:23.5069656Z   duration_ms: 1342.086737
2026-12-23T05:53:23.5070172Z   type: 'test'
2026-12-23T05:53:23.5070610Z   ...
2026-12-23T05:53:24.8395951Z # Subtest: guarded selector recovery ambiguous
2026-12-23T05:53:24.8397109Z ok 36 - guarded selector recovery ambiguous
2026-12-23T05:53:24.8397720Z   ---
2026-12-23T05:53:24.8398131Z   duration_ms: 1333.867321
2026-12-23T05:53:24.8399247Z   type: 'test'
2026-12-23T05:53:24.8399622Z   ...
2026-12-23T05:53:26.1815949Z # Subtest: guarded selector recovery wrong-target
2026-12-23T05:53:26.1817245Z ok 37 - guarded selector recovery wrong-target
2026-12-23T05:53:26.1817748Z   ---
2026-12-23T05:53:26.1818108Z   duration_ms: 1341.394662
2026-12-23T05:53:26.1818699Z   type: 'test'
2026-12-23T05:53:26.1818917Z   ...
2026-12-23T05:53:27.9556494Z # Subtest: guarded browse audits actual accessibility defects
2026-12-23T05:53:27.9558103Z ok 38 - guarded browse audits actual accessibility defects
2026-12-23T05:53:27.9558986Z   ---
2026-12-23T05:53:27.9559543Z   duration_ms: 1657.521449
2026-12-23T05:53:27.9559904Z   type: 'test'
2026-12-23T05:53:27.9560214Z   ...
2026-12-23T05:53:28.4601282Z # Subtest: reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:53:28.4602371Z ok 39 - reserved checkout fixture detects label and focus trap without submitting
2026-12-23T05:53:28.4602873Z   ---
2026-12-23T05:53:28.4603305Z   duration_ms: 625.140535
2026-12-23T05:53:28.4603910Z   type: 'test'
2026-12-23T05:53:28.4604294Z   ...
2026-12-23T05:53:28.4863726Z 1..39
2026-12-23T05:53:28.4864226Z # tests 39
2026-12-23T05:53:28.4864610Z # suites 0
2026-12-23T05:53:28.4864987Z # pass 39
2026-12-23T05:53:28.4865383Z # fail 0
2026-12-23T05:53:28.4865752Z # cancelled 0
2026-12-23T05:53:28.4866291Z # skipped 0
2026-12-23T05:53:28.4866990Z # todo 0
2026-12-23T05:53:28.4867656Z # duration_ms 35742.586599
2026-12-23T05:53:28.4958267Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T05:53:28.4959091Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T05:53:28.4996896Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:28.4997167Z ##[endgroup]
2026-12-23T05:53:28.5509289Z TAP version 13
2026-12-23T05:53:29.0242272Z # (node:7238) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:53:29.0244023Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:53:29.0380034Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T05:53:29.0388066Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T05:53:29.0389242Z   ---
2026-12-23T05:53:29.0389823Z   duration_ms: 13.62069
2026-12-23T05:53:29.0391083Z   type: 'test'
2026-12-23T05:53:29.0391599Z   ...
2026-12-23T05:53:29.0392606Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:53:29.0393921Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T05:53:29.0394907Z   ---
2026-12-23T05:53:29.0395571Z   duration_ms: 1.305996
2026-12-23T05:53:29.0396339Z   type: 'test'
2026-12-23T05:53:29.0397077Z   ...
2026-12-23T05:53:29.0400720Z # Subtest: timeout before commit permits safe retry
2026-12-23T05:53:29.0402752Z ok 3 - timeout before commit permits safe retry
2026-12-23T05:53:29.0403312Z   ---
2026-12-23T05:53:29.0403850Z   duration_ms: 0.281415
2026-12-23T05:53:29.0404340Z   type: 'test'
2026-12-23T05:53:29.0404781Z   ...
2026-12-23T05:53:29.0405916Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T05:53:29.0407459Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T05:53:29.0408133Z   ---
2026-12-23T05:53:29.0408900Z   duration_ms: 1.147992
2026-12-23T05:53:29.0409503Z   type: 'test'
2026-12-23T05:53:29.0410054Z   ...
2026-12-23T05:53:29.0410791Z # Subtest: decline and cancellation never create orders
2026-12-23T05:53:29.0412005Z ok 5 - decline and cancellation never create orders
2026-12-23T05:53:29.0412625Z   ---
2026-12-23T05:53:29.0413049Z   duration_ms: 0.313304
2026-12-23T05:53:29.0413501Z   type: 'test'
2026-12-23T05:53:29.0414076Z   ...
2026-12-23T05:53:29.0416183Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:53:29.0417957Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T05:53:29.0418915Z   ---
2026-12-23T05:53:29.0419299Z   duration_ms: 7.793499
2026-12-23T05:53:29.0419770Z   type: 'test'
2026-12-23T05:53:29.0420175Z   ...
2026-12-23T05:53:29.5707731Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:53:29.5709445Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T05:53:29.5710471Z   ---
2026-12-23T05:53:29.5710965Z   duration_ms: 953.179149
2026-12-23T05:53:29.5711465Z   type: 'test'
2026-12-23T05:53:29.5711899Z   ...
2026-12-23T05:53:29.5929928Z 1..7
2026-12-23T05:53:29.5930254Z # tests 7
2026-12-23T05:53:29.5930591Z # suites 0
2026-12-23T05:53:29.5930806Z # pass 7
2026-12-23T05:53:29.5931114Z # fail 0
2026-12-23T05:53:29.5931713Z # cancelled 0
2026-12-23T05:53:29.5932428Z # skipped 0
2026-12-23T05:53:29.5932845Z # todo 0
2026-12-23T05:53:29.5933502Z # duration_ms 1054.653809
2026-12-23T05:53:29.6020851Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T05:53:29.6021243Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T05:53:29.6057947Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:29.6058208Z ##[endgroup]
2026-12-23T05:53:29.6707617Z (node:7322) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T05:53:29.6708661Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T05:53:30.5714383Z 
2026-12-23T05:53:30.5715002Z Running 16 tests using 2 workers
2026-12-23T05:53:30.5715993Z 
2026-12-23T05:53:31.1020458Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (58ms)
2026-12-23T05:53:31.1369776Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (58ms)
2026-12-23T05:53:31.1409287Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (26ms)
2026-12-23T05:53:31.1740521Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (29ms)
2026-12-23T05:53:31.1860731Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (32ms)
2026-12-23T05:53:31.2060533Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (14ms)
2026-12-23T05:53:31.2120212Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (20ms)
2026-12-23T05:53:31.2302328Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (21ms)
2026-12-23T05:53:31.2390649Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (14ms)
2026-12-23T05:53:31.8095159Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (462ms)
2026-12-23T05:53:31.8398111Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (466ms)
2026-12-23T05:53:32.2260503Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (405ms)
2026-12-23T05:53:32.3420117Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (490ms)
2026-12-23T05:53:32.6933189Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (458ms)
2026-12-23T05:53:32.7933274Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (430ms)
2026-12-23T05:53:32.9956115Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (298ms)
2026-12-23T05:53:33.0565857Z 
2026-12-23T05:53:33.0571214Z   16 passed (2.7s)
2026-12-23T05:53:33.6595033Z 
2026-12-23T05:53:33.6595892Z Running 16 tests using 2 workers
2026-12-23T05:53:33.6598198Z 
2026-12-23T05:53:34.2411282Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (54ms)
2026-12-23T05:53:34.2770557Z   ✘   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (78ms)
2026-12-23T05:53:34.2779723Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (28ms)
2026-12-23T05:53:34.3613502Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (43ms)
2026-12-23T05:53:34.9397832Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (77ms)
2026-12-23T05:53:34.9799680Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (74ms)
2026-12-23T05:53:35.5103940Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (56ms)
2026-12-23T05:53:35.5894823Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (74ms)
2026-12-23T05:53:35.5901664Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (44ms)
2026-12-23T05:53:36.7571021Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (548ms)
2026-12-23T05:53:36.7741456Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (587ms)
2026-12-23T05:53:37.1893223Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (425ms)
2026-12-23T05:53:37.4429632Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (553ms)
2026-12-23T05:53:37.6147763Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (419ms)
2026-12-23T05:53:38.0440644Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (342ms)
2026-12-23T05:53:38.5383563Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (438ms)
2026-12-23T05:53:38.6069689Z 
2026-12-23T05:53:38.6075300Z 
2026-12-23T05:53:38.6084455Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T05:53:38.6085222Z 
2026-12-23T05:53:38.6085465Z     Error: API-TYPE price
2026-12-23T05:53:38.6085764Z 
2026-12-23T05:53:38.6086148Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:53:38.6086600Z 
2026-12-23T05:53:38.6086785Z     Expected: "number"
2026-12-23T05:53:38.6087248Z     Received: "string"
2026-12-23T05:53:38.6087510Z 
2026-12-23T05:53:38.6087813Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:53:38.6089250Z       38 |             const value=field(body,check.path);
2026-12-23T05:53:38.6090716Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:53:38.6092689Z          |                                                                                                                                            ^
2026-12-23T05:53:38.6094056Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:53:38.6095032Z       41 |           }
2026-12-23T05:53:38.6095457Z       42 |         }
2026-12-23T05:53:38.6096396Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-urLfCi/tests/api.spec.ts:39:140
2026-12-23T05:53:38.6097185Z 
2026-12-23T05:53:38.6097392Z     Error: API-VALUE price
2026-12-23T05:53:38.6097699Z 
2026-12-23T05:53:38.6098053Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:53:38.6098710Z 
2026-12-23T05:53:38.6098908Z     Expected: 1200
2026-12-23T05:53:38.6099289Z     Received: "1200"
2026-12-23T05:53:38.6099510Z 
2026-12-23T05:53:38.6099834Z       38 |             const value=field(body,check.path);
2026-12-23T05:53:38.6101254Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:53:38.6103031Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:53:38.6104254Z          |                                                                                             ^
2026-12-23T05:53:38.6104939Z       41 |           }
2026-12-23T05:53:38.6105363Z       42 |         }
2026-12-23T05:53:38.6106915Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:53:38.6109051Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-urLfCi/tests/api.spec.ts:40:93
2026-12-23T05:53:38.6109787Z 
2026-12-23T05:53:38.6112625Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T05:53:38.6113256Z 
2026-12-23T05:53:38.6113805Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:53:38.6114516Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:53:38.6114930Z     Usage:
2026-12-23T05:53:38.6115048Z 
2026-12-23T05:53:38.6115736Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T05:53:38.6116185Z 
2026-12-23T05:53:38.6116552Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:38.6116846Z 
2026-12-23T05:53:38.6117250Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:53:38.6117605Z 
2026-12-23T05:53:38.6117717Z     Error: API-CONTENT-TYPE
2026-12-23T05:53:38.6118030Z 
2026-12-23T05:53:38.6118177Z     expect(received).toMatch(expected)
2026-12-23T05:53:38.6118610Z 
2026-12-23T05:53:38.6118866Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T05:53:38.6119281Z     Received string:  "application/json-seq"
2026-12-23T05:53:38.6119484Z 
2026-12-23T05:53:38.6119655Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:53:38.6120132Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:53:38.6120785Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:53:38.6121331Z          |                                                 ^
2026-12-23T05:53:38.6121812Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:53:38.6122447Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:53:38.6122957Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:53:38.6123525Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-urLfCi/tests/api.spec.ts:34:49
2026-12-23T05:53:38.6123912Z 
2026-12-23T05:53:38.6124385Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:53:38.6124796Z 
2026-12-23T05:53:38.6125195Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:53:38.6125872Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:53:38.6126285Z     Usage:
2026-12-23T05:53:38.6126399Z 
2026-12-23T05:53:38.6126860Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:53:38.6127291Z 
2026-12-23T05:53:38.6127633Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:38.6127924Z 
2026-12-23T05:53:38.6128565Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T05:53:38.6128971Z 
2026-12-23T05:53:38.6129162Z     Error: API-HEADER X-Stock-Version
2026-12-23T05:53:38.6129456Z 
2026-12-23T05:53:38.6129694Z     expect(received).toContain(expected) // indexOf
2026-12-23T05:53:38.6130047Z 
2026-12-23T05:53:38.6130223Z     Expected substring: "v2"
2026-12-23T05:53:38.6130634Z     Received string:    "v1"
2026-12-23T05:53:38.6130887Z 
2026-12-23T05:53:38.6131356Z       27 |         const headers = r.headers();
2026-12-23T05:53:38.6132033Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:53:38.6132907Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T05:53:38.6133738Z          |                                                                    ^
2026-12-23T05:53:38.6134249Z       30 |         }
2026-12-23T05:53:38.6134976Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T05:53:38.6135834Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T05:53:38.6136776Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-urLfCi/tests/api.spec.ts:29:68
2026-12-23T05:53:38.6137439Z 
2026-12-23T05:53:38.6138161Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T05:53:38.6139147Z 
2026-12-23T05:53:38.6139853Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:53:38.6141013Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:53:38.6141670Z     Usage:
2026-12-23T05:53:38.6141859Z 
2026-12-23T05:53:38.6142608Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T05:53:38.6143375Z 
2026-12-23T05:53:38.6143988Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:38.6144826Z 
2026-12-23T05:53:38.6145513Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T05:53:38.6146128Z 
2026-12-23T05:53:38.6146293Z     Error: API-STATUS
2026-12-23T05:53:38.6146520Z 
2026-12-23T05:53:38.6146892Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:53:38.6147320Z 
2026-12-23T05:53:38.6147462Z     Expected: 204
2026-12-23T05:53:38.6147841Z     Received: 200
2026-12-23T05:53:38.6148058Z 
2026-12-23T05:53:38.6148595Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:53:38.6149067Z       24 |         }
2026-12-23T05:53:38.6149594Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:53:38.6150214Z          |                                          ^
2026-12-23T05:53:38.6151163Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:53:38.6151983Z       27 |         const headers = r.headers();
2026-12-23T05:53:38.6152609Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:53:38.6153577Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-urLfCi/tests/api.spec.ts:25:42
2026-12-23T05:53:38.6154220Z 
2026-12-23T05:53:38.6154886Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T05:53:38.6155632Z 
2026-12-23T05:53:38.6156481Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:53:38.6157733Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:53:38.6158630Z     Usage:
2026-12-23T05:53:38.6171675Z 
2026-12-23T05:53:38.6172506Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T05:53:38.6173183Z 
2026-12-23T05:53:38.6173792Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:38.6174258Z 
2026-12-23T05:53:38.6174896Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T05:53:38.6175464Z 
2026-12-23T05:53:38.6175628Z     Error: API-JSON-PARSE
2026-12-23T05:53:38.6175885Z 
2026-12-23T05:53:38.6176346Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T05:53:38.6177694Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T05:53:38.6178995Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T05:53:38.6179824Z          |                                                           ^
2026-12-23T05:53:38.6180698Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T05:53:38.6181710Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T05:53:38.6182303Z       38 |             const value=field(body,check.path);
2026-12-23T05:53:38.6183227Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-urLfCi/tests/api.spec.ts:35:59
2026-12-23T05:53:38.6184497Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-urLfCi/tests/api.spec.ts:35:24
2026-12-23T05:53:38.6185157Z 
2026-12-23T05:53:38.6185903Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T05:53:38.6186565Z 
2026-12-23T05:53:38.6187249Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:53:38.6188333Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:53:38.6189112Z     Usage:
2026-12-23T05:53:38.6189278Z 
2026-12-23T05:53:38.6189998Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T05:53:38.6190675Z 
2026-12-23T05:53:38.6191242Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:38.6191720Z 
2026-12-23T05:53:38.6192406Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T05:53:38.6193012Z 
2026-12-23T05:53:38.6193162Z     Error: API-STATUS
2026-12-23T05:53:38.6193381Z 
2026-12-23T05:53:38.6193676Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T05:53:38.6194081Z 
2026-12-23T05:53:38.6194229Z     Expected: 404
2026-12-23T05:53:38.6194559Z     Received: 403
2026-12-23T05:53:38.6194754Z 
2026-12-23T05:53:38.6195076Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T05:53:38.6195540Z       24 |         }
2026-12-23T05:53:38.6196072Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T05:53:38.6196707Z          |                                          ^
2026-12-23T05:53:38.6197679Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T05:53:38.6198626Z       27 |         const headers = r.headers();
2026-12-23T05:53:38.6199271Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T05:53:38.6200259Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-urLfCi/tests/api.spec.ts:25:42
2026-12-23T05:53:38.6200906Z 
2026-12-23T05:53:38.6201814Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T05:53:38.6202504Z 
2026-12-23T05:53:38.6203159Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:53:38.6204280Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:53:38.6204961Z     Usage:
2026-12-23T05:53:38.6205133Z 
2026-12-23T05:53:38.6205921Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T05:53:38.6206659Z 
2026-12-23T05:53:38.6207235Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:38.6207713Z 
2026-12-23T05:53:38.6208510Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T05:53:38.6209116Z 
2026-12-23T05:53:38.6209313Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T05:53:38.6209583Z 
2026-12-23T05:53:38.6209833Z     expect(received).toHaveLength(expected)
2026-12-23T05:53:38.6210154Z 
2026-12-23T05:53:38.6210305Z     Expected length: 1
2026-12-23T05:53:38.6210662Z     Received length: 2
2026-12-23T05:53:38.6211352Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T05:53:38.6211895Z 
2026-12-23T05:53:38.6212114Z       40 |         const body=await r.json();
2026-12-23T05:53:38.6212758Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T05:53:38.6213785Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T05:53:38.6214513Z          |                                                   ^
2026-12-23T05:53:38.6215758Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T05:53:38.6216800Z       44 |       });
2026-12-23T05:53:38.6217146Z       45 |     }
2026-12-23T05:53:38.6217954Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-urLfCi/tests/sandbox.spec.ts:42:51
2026-12-23T05:53:38.6218771Z 
2026-12-23T05:53:38.6219443Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:53:38.6220662Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T05:53:38.6221923Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:38.6222427Z 
2026-12-23T05:53:38.6223090Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:53:38.6224282Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T05:53:38.6225493Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:38.6225939Z 
2026-12-23T05:53:38.6226903Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T05:53:38.6227617Z 
2026-12-23T05:53:38.6228262Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:53:38.6229582Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:53:38.6230324Z     Usage:
2026-12-23T05:53:38.6230508Z 
2026-12-23T05:53:38.6231367Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T05:53:38.6232164Z 
2026-12-23T05:53:38.6232766Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:38.6233245Z 
2026-12-23T05:53:38.6233915Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T05:53:38.6234478Z 
2026-12-23T05:53:38.6234677Z     Error: CRM-RECEIPT-MISSING
2026-12-23T05:53:38.6234938Z 
2026-12-23T05:53:38.6235224Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:53:38.6235591Z 
2026-12-23T05:53:38.6235741Z     - Expected  - 6
2026-12-23T05:53:38.6236079Z     + Received  + 1
2026-12-23T05:53:38.6236278Z 
2026-12-23T05:53:38.6236404Z     - Array [
2026-12-23T05:53:38.6236715Z     -   Object {
2026-12-23T05:53:38.6237098Z     -     "email": "qa@example.invalid",
2026-12-23T05:53:38.6237653Z     -     "message": "Synthetic QA fixture message",
2026-12-23T05:53:38.6238147Z     -   },
2026-12-23T05:53:38.6238870Z     - ]
2026-12-23T05:53:38.6239174Z     + Array []
2026-12-23T05:53:38.6239369Z 
2026-12-23T05:53:38.6239695Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T05:53:38.6240315Z       72 |       const body=await r.json();
2026-12-23T05:53:38.6241440Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T05:53:38.6242518Z          |                                                   ^
2026-12-23T05:53:38.6242969Z       74 |     });
2026-12-23T05:53:38.6243284Z       75 |   });
2026-12-23T05:53:38.6243588Z       76 | }
2026-12-23T05:53:38.6244364Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-urLfCi/tests/sandbox.spec.ts:73:51
2026-12-23T05:53:38.6245036Z 
2026-12-23T05:53:38.6245729Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T05:53:38.6247021Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T05:53:38.6248259Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:38.6248897Z 
2026-12-23T05:53:38.6249564Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T05:53:38.6250673Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T05:53:38.6251796Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:38.6252261Z 
2026-12-23T05:53:38.6252964Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T05:53:38.6253649Z 
2026-12-23T05:53:38.6254303Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:53:38.6255427Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:53:38.6256135Z     Usage:
2026-12-23T05:53:38.6256308Z 
2026-12-23T05:53:38.6257083Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T05:53:38.6257805Z 
2026-12-23T05:53:38.6258523Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:38.6258997Z 
2026-12-23T05:53:38.6259135Z   8 failed
2026-12-23T05:53:38.6259954Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T05:53:38.6261355Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:53:38.6262581Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T05:53:38.6263780Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T05:53:38.6265004Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T05:53:38.6266392Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T05:53:38.6267650Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T05:53:38.6269204Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T05:53:38.6269994Z   8 passed (5.0s)
2026-12-23T05:53:39.2209864Z 
2026-12-23T05:53:39.2210530Z Running 16 tests using 2 workers
2026-12-23T05:53:39.2210907Z 
2026-12-23T05:53:39.7763182Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (48ms)
2026-12-23T05:53:39.8010630Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (70ms)
2026-12-23T05:53:39.8141341Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (28ms)
2026-12-23T05:53:39.8518294Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (26ms)
2026-12-23T05:53:39.8698024Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (13ms)
2026-12-23T05:53:39.8771060Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (48ms)
2026-12-23T05:53:39.9007382Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (25ms)
2026-12-23T05:53:39.9352236Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (26ms)
2026-12-23T05:53:40.4066694Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (390ms)
2026-12-23T05:53:40.6343049Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (56ms)
2026-12-23T05:53:40.7441184Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (324ms)
2026-12-23T05:53:41.1997366Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (441ms)
2026-12-23T05:53:41.2001711Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (444ms)
2026-12-23T05:53:41.6257298Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (420ms)
2026-12-23T05:53:41.6417674Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (435ms)
2026-12-23T05:53:41.8932462Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (263ms)
2026-12-23T05:53:41.9629304Z 
2026-12-23T05:53:41.9633515Z 
2026-12-23T05:53:41.9641605Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T05:53:41.9642294Z 
2026-12-23T05:53:41.9642497Z     Error: API-VALUE items
2026-12-23T05:53:41.9642778Z 
2026-12-23T05:53:41.9643092Z     expect(received).toEqual(expected) // deep equality
2026-12-23T05:53:41.9643499Z 
2026-12-23T05:53:41.9643673Z     - Expected  - 1
2026-12-23T05:53:41.9644342Z     + Received  + 1
2026-12-23T05:53:41.9644567Z 
2026-12-23T05:53:41.9644720Z       Array [
2026-12-23T05:53:41.9645065Z         Object {
2026-12-23T05:53:41.9645444Z           "page": 2,
2026-12-23T05:53:41.9645831Z     -     "sku": "T44",
2026-12-23T05:53:41.9646214Z     +     "sku": "T43",
2026-12-23T05:53:41.9646587Z         },
2026-12-23T05:53:41.9646907Z       ]
2026-12-23T05:53:41.9647068Z 
2026-12-23T05:53:41.9647262Z       38 |             const value=field(body,check.path);
2026-12-23T05:53:41.9648143Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T05:53:41.9649481Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T05:53:41.9650206Z          |                                                                                             ^
2026-12-23T05:53:41.9650596Z       41 |           }
2026-12-23T05:53:41.9650849Z       42 |         }
2026-12-23T05:53:41.9651735Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T05:53:41.9653472Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-urLfCi/tests/api.spec.ts:40:93
2026-12-23T05:53:41.9654273Z 
2026-12-23T05:53:41.9654940Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T05:53:41.9655855Z 
2026-12-23T05:53:41.9656547Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T05:53:41.9657777Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:53:41.9658797Z     Usage:
2026-12-23T05:53:41.9659008Z 
2026-12-23T05:53:41.9659921Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T05:53:41.9660777Z 
2026-12-23T05:53:41.9661467Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T05:53:41.9662027Z 
2026-12-23T05:53:41.9662199Z   1 failed
2026-12-23T05:53:41.9663170Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T05:53:41.9663962Z   15 passed (2.8s)
2026-12-23T05:53:41.9777987Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T05:53:41.9926852Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T05:53:41.9927379Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T05:53:41.9964022Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:41.9964299Z ##[endgroup]
2026-12-23T05:53:42.0420448Z TAP version 13
2026-12-23T05:53:42.0849083Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T05:53:42.0854273Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T05:53:42.0854885Z   ---
2026-12-23T05:53:42.0855406Z   duration_ms: 1.129253
2026-12-23T05:53:42.0855868Z   type: 'test'
2026-12-23T05:53:42.0856254Z   ...
2026-12-23T05:53:42.0862207Z # Subtest: API-VALUE price
2026-12-23T05:53:42.0864296Z ok 2 - API-VALUE price
2026-12-23T05:53:42.0865303Z   ---
2026-12-23T05:53:42.0865708Z   duration_ms: 0.376201
2026-12-23T05:53:42.0866140Z   type: 'test'
2026-12-23T05:53:42.0866513Z   ...
2026-12-23T05:53:42.0867453Z # Subtest: ECONNREFUSED
2026-12-23T05:53:42.0871247Z ok 3 - ECONNREFUSED
2026-12-23T05:53:42.0872683Z   ---
2026-12-23T05:53:42.0873089Z   duration_ms: 0.121416
2026-12-23T05:53:42.0873523Z   type: 'test'
2026-12-23T05:53:42.0873900Z   ...
2026-12-23T05:53:42.0874893Z # Subtest: strict mode violation
2026-12-23T05:53:42.0876650Z ok 4 - strict mode violation
2026-12-23T05:53:42.0889240Z   ---
2026-12-23T05:53:42.0889845Z   duration_ms: 0.883295
2026-12-23T05:53:42.0890556Z   type: 'test'
2026-12-23T05:53:42.0891164Z   ...
2026-12-23T05:53:42.0892340Z # Subtest: arbitrary failure
2026-12-23T05:53:42.0892983Z ok 5 - arbitrary failure
2026-12-23T05:53:42.0893546Z   ---
2026-12-23T05:53:42.0894059Z   duration_ms: 0.298936
2026-12-23T05:53:42.0894605Z   type: 'test'
2026-12-23T05:53:42.0895092Z   ...
2026-12-23T05:53:42.0895754Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T05:53:42.0896596Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T05:53:42.0897250Z   ---
2026-12-23T05:53:42.0897747Z   duration_ms: 0.155049
2026-12-23T05:53:42.0898299Z   type: 'test'
2026-12-23T05:53:42.0899048Z   ...
2026-12-23T05:53:42.0899994Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:53:42.0901335Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T05:53:42.0902203Z   ---
2026-12-23T05:53:42.0902784Z   duration_ms: 1.108193
2026-12-23T05:53:42.0903401Z   type: 'test'
2026-12-23T05:53:42.0903991Z   ...
2026-12-23T05:53:42.0987771Z 1..7
2026-12-23T05:53:42.0988260Z # tests 7
2026-12-23T05:53:42.0989070Z # suites 0
2026-12-23T05:53:42.0989950Z # pass 7
2026-12-23T05:53:42.0990505Z # fail 0
2026-12-23T05:53:42.0991008Z # cancelled 0
2026-12-23T05:53:42.0991494Z # skipped 0
2026-12-23T05:53:42.0992104Z # todo 0
2026-12-23T05:53:42.0992620Z # duration_ms 68.764965
2026-12-23T05:53:42.1073672Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T05:53:42.1074211Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T05:53:42.1110536Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:42.1110800Z ##[endgroup]
2026-12-23T05:53:42.1571837Z TAP version 13
2026-12-23T05:53:42.7763411Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T05:53:42.7774554Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T05:53:42.7779291Z   ---
2026-12-23T05:53:42.7779938Z   duration_ms: 193.34973
2026-12-23T05:53:42.7780620Z   type: 'test'
2026-12-23T05:53:42.7780981Z   ...
2026-12-23T05:53:42.9190012Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T05:53:42.9190937Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T05:53:42.9199283Z   ---
2026-12-23T05:53:42.9199663Z   duration_ms: 142.784915
2026-12-23T05:53:42.9200078Z   type: 'test'
2026-12-23T05:53:42.9200409Z   ...
2026-12-23T05:53:43.0815679Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:53:43.0817854Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T05:53:43.0818916Z   ---
2026-12-23T05:53:43.0819278Z   duration_ms: 163.025149
2026-12-23T05:53:43.0819670Z   type: 'test'
2026-12-23T05:53:43.0819995Z   ...
2026-12-23T05:53:43.2158594Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:53:43.2159838Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T05:53:43.2160572Z   ---
2026-12-23T05:53:43.2160969Z   duration_ms: 134.134878
2026-12-23T05:53:43.2161438Z   type: 'test'
2026-12-23T05:53:43.2161881Z   ...
2026-12-23T05:53:43.3476307Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T05:53:43.3477302Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T05:53:43.3477917Z   ---
2026-12-23T05:53:43.3478570Z   duration_ms: 132.176196
2026-12-23T05:53:43.3479048Z   type: 'test'
2026-12-23T05:53:43.3479434Z   ...
2026-12-23T05:53:43.3705680Z 1..5
2026-12-23T05:53:43.3706092Z # tests 5
2026-12-23T05:53:43.3706410Z # suites 0
2026-12-23T05:53:43.3706721Z # pass 5
2026-12-23T05:53:43.3707266Z # fail 0
2026-12-23T05:53:43.3707759Z # cancelled 0
2026-12-23T05:53:43.3708316Z # skipped 0
2026-12-23T05:53:43.3709052Z # todo 0
2026-12-23T05:53:43.3709696Z # duration_ms 1225.68492
2026-12-23T05:53:43.3791156Z ##[group]Run node --test scripts/check-competitive-evidence.test.mjs
2026-12-23T05:53:43.3791697Z [36;1mnode --test scripts/check-competitive-evidence.test.mjs[0m
2026-12-23T05:53:43.3828556Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:43.3829110Z ##[endgroup]
2026-12-23T05:53:43.4289620Z TAP version 13
2026-12-23T05:53:43.8499809Z # Subtest: redacts injected secrets and hashes exported text
2026-12-23T05:53:43.8508224Z ok 1 - redacts injected secrets and hashes exported text
2026-12-23T05:53:43.8509064Z   ---
2026-12-23T05:53:43.8512273Z   duration_ms: 1.687928
2026-12-23T05:53:43.8512719Z   type: 'test'
2026-12-23T05:53:43.8513087Z   ...
2026-12-23T05:53:43.8537915Z # Subtest: rejects foreign run and site
2026-12-23T05:53:43.8538690Z ok 2 - rejects foreign run and site
2026-12-23T05:53:43.8539103Z   ---
2026-12-23T05:53:43.8539443Z   duration_ms: 0.350554
2026-12-23T05:53:43.8539860Z   type: 'test'
2026-12-23T05:53:43.8540197Z   ...
2026-12-23T05:53:43.8540882Z # Subtest: rejects duplicate IDs and unsupported binary content
2026-12-23T05:53:43.8541820Z ok 3 - rejects duplicate IDs and unsupported binary content
2026-12-23T05:53:43.8542399Z   ---
2026-12-23T05:53:43.8542750Z   duration_ms: 0.268411
2026-12-23T05:53:43.8543161Z   type: 'test'
2026-12-23T05:53:43.8543495Z   ...
2026-12-23T05:53:44.1433193Z # Subtest: real Chromium media stays private and tampering is detected
2026-12-23T05:53:44.1434509Z ok 4 - real Chromium media stays private and tampering is detected
2026-12-23T05:53:44.1435422Z   ---
2026-12-23T05:53:44.1435966Z   duration_ms: 302.969753
2026-12-23T05:53:44.1436591Z   type: 'test'
2026-12-23T05:53:44.1437110Z   ...
2026-12-23T05:53:44.1627820Z 1..4
2026-12-23T05:53:44.1629136Z # tests 4
2026-12-23T05:53:44.1629800Z # suites 0
2026-12-23T05:53:44.1630371Z # pass 4
2026-12-23T05:53:44.1630949Z # fail 0
2026-12-23T05:53:44.1631538Z # cancelled 0
2026-12-23T05:53:44.1632111Z # skipped 0
2026-12-23T05:53:44.1632681Z # todo 0
2026-12-23T05:53:44.1633361Z # duration_ms 745.923456
2026-12-23T05:53:44.1719546Z ##[group]Run node --test scripts/check-competitive-accessibility.test.mjs
2026-12-23T05:53:44.1720146Z [36;1mnode --test scripts/check-competitive-accessibility.test.mjs[0m
2026-12-23T05:53:44.1757395Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:44.1757677Z ##[endgroup]
2026-12-23T05:53:44.2214873Z TAP version 13
2026-12-23T05:53:45.2786767Z # Subtest: Chromium axe and keyboard clean
2026-12-23T05:53:45.2797222Z ok 1 - Chromium axe and keyboard clean
2026-12-23T05:53:45.2798629Z   ---
2026-12-23T05:53:45.2811579Z   duration_ms: 552.965762
2026-12-23T05:53:45.2811978Z   type: 'test'
2026-12-23T05:53:45.2812310Z   ...
2026-12-23T05:53:45.7610061Z # Subtest: Chromium axe and keyboard faulty
2026-12-23T05:53:45.7612004Z ok 2 - Chromium axe and keyboard faulty
2026-12-23T05:53:45.7612690Z   ---
2026-12-23T05:53:45.7613253Z   duration_ms: 482.791324
2026-12-23T05:53:45.7613697Z   type: 'test'
2026-12-23T05:53:45.7614058Z   ...
2026-12-23T05:53:45.7838845Z 1..2
2026-12-23T05:53:45.7839640Z # tests 2
2026-12-23T05:53:45.7849321Z # suites 0
2026-12-23T05:53:45.7849684Z # pass 2
2026-12-23T05:53:45.7850005Z # fail 0
2026-12-23T05:53:45.7850341Z # cancelled 0
2026-12-23T05:53:45.7850691Z # skipped 0
2026-12-23T05:53:45.7851031Z # todo 0
2026-12-23T05:53:45.7851401Z # duration_ms 1574.221962
2026-12-23T05:53:45.7926050Z ##[group]Run node --test scripts/check-competitive-performance.test.mjs
2026-12-23T05:53:45.7926616Z [36;1mnode --test scripts/check-competitive-performance.test.mjs[0m
2026-12-23T05:53:45.7963320Z shell: /usr/bin/bash -e {0}
2026-12-23T05:53:45.7963595Z ##[endgroup]
2026-12-23T05:53:45.8438720Z TAP version 13
2026-12-23T05:53:46.2609811Z # Subtest: lab median rejects invalid samples and detects regression
2026-12-23T05:53:46.2639655Z ok 1 - lab median rejects invalid samples and detects regression
2026-12-23T05:53:46.2640296Z   ---
2026-12-23T05:53:46.2640637Z   duration_ms: 1.597941
2026-12-23T05:53:46.2641142Z   type: 'test'
2026-12-23T05:53:46.2659049Z   ...
2026-12-23T05:53:47.4164044Z # Subtest: Chromium controlled latency on loopback fixture
2026-12-23T05:53:47.4165613Z ok 2 - Chromium controlled latency on loopback fixture
2026-12-23T05:53:47.4166250Z   ---
2026-12-23T05:53:47.4166665Z   duration_ms: 1169.238896
2026-12-23T05:53:47.4167535Z   type: 'test'
2026-12-23T05:53:47.4167971Z   ...
2026-12-23T05:53:47.4390856Z 1..2
2026-12-23T05:53:47.4391770Z # tests 2
2026-12-23T05:53:47.4392681Z # suites 0
2026-12-23T05:53:47.4393345Z # pass 2
2026-12-23T05:53:47.4394002Z # fail 0
2026-12-23T05:53:47.4395425Z # cancelled 0
2026-12-23T05:53:47.4395998Z # skipped 0
2026-12-23T05:53:47.4396588Z # todo 0
2026-12-23T05:53:47.4397217Z # duration_ms 1607.285967
2026-12-23T05:53:47.4529207Z Post job cleanup.
2026-12-23T05:53:47.5792979Z (node:9090) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T05:53:47.5793961Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T05:53:47.5965364Z Post job cleanup.
2026-12-23T05:53:47.6937794Z [command]/usr/bin/git version
2026-12-23T05:53:47.6987615Z git version 2.56.1
2026-12-23T05:53:47.7033420Z Temporarily overriding HOME='/home/runner/work/_temp/bf2bfcdc-72f3-49da-8084-004b26a61202' before making global git config changes
2026-12-23T05:53:47.7034746Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T05:53:47.7039332Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T05:53:47.7084215Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T05:53:47.7123859Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T05:53:47.7447068Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T05:53:47.7516520Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T05:53:47.7867815Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T05:53:47.7919481Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T05:53:47.8367115Z Cleaning up orphan processes
2026-12-23T05:53:47.8764386Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
