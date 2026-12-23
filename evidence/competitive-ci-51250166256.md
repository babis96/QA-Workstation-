2026-12-23T04:47:52.2276789Z Current runner version: '2.338.2'
2026-12-23T04:47:52.2314677Z ##[group]Runner Image Provisioner
2026-12-23T04:47:52.2316166Z Hosted Compute Agent
2026-12-23T04:47:52.2317262Z Version: 20261207.648
2026-12-23T04:47:52.2318402Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T04:47:52.2319654Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T04:47:52.2321223Z Worker ID: {79ed7be4-40e3-44ab-af42-c9f9abf07da1}
2026-12-23T04:47:52.2322544Z Region: eastus
2026-12-23T04:47:52.2323601Z Cloud: Azure
2026-12-23T04:47:52.2324541Z ##[endgroup]
2026-12-23T04:47:52.2327246Z ##[group]Operating System
2026-12-23T04:47:52.2328334Z Ubuntu
2026-12-23T04:47:52.2329292Z 26.04.1
2026-12-23T04:47:52.2331064Z LTS
2026-12-23T04:47:52.2332001Z ##[endgroup]
2026-12-23T04:47:52.2333068Z ##[group]Runner Image
2026-12-23T04:47:52.2334131Z Image: ubuntu-26.04
2026-12-23T04:47:52.2335166Z Version: 20261214.36.1
2026-12-23T04:47:52.2337436Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T04:47:52.2340262Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T04:47:52.2342271Z ##[endgroup]
2026-12-23T04:47:52.2344268Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T04:47:52.2347314Z Contents: read
2026-12-23T04:47:52.2348463Z Metadata: read
2026-12-23T04:47:52.2349514Z ##[endgroup]
2026-12-23T04:47:52.2353307Z Secret source: Actions
2026-12-23T04:47:52.2354870Z Cache mode: write
2026-12-23T04:47:52.2356505Z Prepare workflow directory
2026-12-23T04:47:52.2866679Z Prepare all required actions
2026-12-23T04:47:52.2977742Z Getting action download info
2026-12-23T04:47:52.6008255Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T04:47:52.7258186Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T04:47:52.8028447Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T04:47:53.0019387Z Complete job name: dashboard
2026-12-23T04:47:53.0977491Z ##[group]Run actions/checkout@v4
2026-12-23T04:47:53.0978405Z with:
2026-12-23T04:47:53.0978852Z   persist-credentials: false
2026-12-23T04:47:53.0979393Z   repository: babis96/QA-Workstation-
2026-12-23T04:47:53.0983400Z   token: ***
2026-12-23T04:47:53.0983834Z   ssh-strict: true
2026-12-23T04:47:53.0984270Z   ssh-user: git
2026-12-23T04:47:53.0984680Z   clean: true
2026-12-23T04:47:53.0985127Z   sparse-checkout-cone-mode: true
2026-12-23T04:47:53.0985646Z   fetch-depth: 1
2026-12-23T04:47:53.0986075Z   fetch-tags: false
2026-12-23T04:47:53.0986521Z   show-progress: true
2026-12-23T04:47:53.0986958Z   lfs: false
2026-12-23T04:47:53.0987362Z   submodules: false
2026-12-23T04:47:53.0987808Z   set-safe-directory: true
2026-12-23T04:47:53.0988313Z   allow-unsafe-pr-checkout: false
2026-12-23T04:47:53.0989092Z ##[endgroup]
2026-12-23T04:47:53.2119226Z Syncing repository: babis96/QA-Workstation-
2026-12-23T04:47:53.2122628Z ##[group]Getting Git version info
2026-12-23T04:47:53.2124044Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:47:53.2125873Z [command]/usr/bin/git version
2026-12-23T04:47:53.2152113Z git version 2.56.1
2026-12-23T04:47:53.2174798Z ##[endgroup]
2026-12-23T04:47:53.2191358Z Temporarily overriding HOME='/home/runner/work/_temp/e20cfab3-0e06-4b9f-aec0-8536ae2044d4' before making global git config changes
2026-12-23T04:47:53.2193788Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:47:53.2197295Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:47:53.2297356Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:47:53.2307549Z ##[group]Initializing the repository
2026-12-23T04:47:53.2314551Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:47:53.2509449Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T04:47:53.2534947Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T04:47:53.2538965Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T04:47:53.2539967Z hint: call:
2026-12-23T04:47:53.2540585Z hint:
2026-12-23T04:47:53.2541937Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T04:47:53.2543082Z hint:
2026-12-23T04:47:53.2544169Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T04:47:53.2546038Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T04:47:53.2547278Z hint:
2026-12-23T04:47:53.2548060Z hint: 	git branch -m <name>
2026-12-23T04:47:53.2549041Z hint:
2026-12-23T04:47:53.2550491Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T04:47:53.2552910Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T04:47:53.2556158Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T04:47:53.2652192Z ##[endgroup]
2026-12-23T04:47:53.2653705Z ##[group]Disabling automatic garbage collection
2026-12-23T04:47:53.2655146Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T04:47:53.2694312Z ##[endgroup]
2026-12-23T04:47:53.2695635Z ##[group]Setting up auth
2026-12-23T04:47:53.2705936Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:47:53.2766900Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:47:53.3330098Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:47:53.3372319Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:47:53.3677905Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:47:53.3724487Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:47:53.4011349Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T04:47:53.4054977Z ##[endgroup]
2026-12-23T04:47:53.4056024Z ##[group]Fetching the repository
2026-12-23T04:47:53.4066001Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +5f5886ec2918e6c17e0f038afee0a4f5100ce10d:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:47:53.7455393Z From https://github.com/babis96/QA-Workstation-
2026-12-23T04:47:53.7458906Z  * [new ref]         5f5886ec2918e6c17e0f038afee0a4f5100ce10d -> origin/design/qa-competitive-advantage
2026-12-23T04:47:53.7466055Z ##[endgroup]
2026-12-23T04:47:53.7468789Z ##[group]Determining the checkout info
2026-12-23T04:47:53.7471873Z ##[endgroup]
2026-12-23T04:47:53.7473997Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T04:47:53.7536648Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T04:47:53.7570168Z ##[group]Checking out the ref
2026-12-23T04:47:53.7575421Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:47:53.7893706Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T04:47:53.7901060Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T04:47:53.7909662Z ##[endgroup]
2026-12-23T04:47:53.7965471Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T04:47:53.7995232Z 5f5886ec2918e6c17e0f038afee0a4f5100ce10d
2026-12-23T04:47:53.8006763Z ##[group]Removing auth
2026-12-23T04:47:53.8009693Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:47:53.8045039Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:47:53.8340773Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:47:53.8366794Z http.https://github.com/.extraheader
2026-12-23T04:47:53.8376139Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T04:47:53.8413777Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:47:53.8704958Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:47:53.8741790Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:47:53.9025575Z ##[endgroup]
2026-12-23T04:47:53.9492784Z ##[group]Run actions/setup-node@v4
2026-12-23T04:47:53.9494003Z with:
2026-12-23T04:47:53.9494861Z   node-version: 22
2026-12-23T04:47:53.9495810Z   always-auth: false
2026-12-23T04:47:53.9496807Z   check-latest: false
2026-12-23T04:47:53.9507036Z   token: ***
2026-12-23T04:47:53.9507938Z ##[endgroup]
2026-12-23T04:47:54.1080616Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T04:47:54.1085470Z (node:2386) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:47:54.1088981Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:47:54.1091832Z ##[group]Environment details
2026-12-23T04:47:54.8862047Z node: v22.24.0
2026-12-23T04:47:54.8863271Z npm: 10.9.9
2026-12-23T04:47:54.8864337Z yarn: 1.22.22
2026-12-23T04:47:54.8866498Z ##[endgroup]
2026-12-23T04:47:54.9049064Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T04:47:54.9051552Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T04:47:54.9106049Z shell: /usr/bin/bash -e {0}
2026-12-23T04:47:54.9107176Z ##[endgroup]
2026-12-23T04:47:54.9686998Z TAP version 13
2026-12-23T04:47:55.2308574Z # Subtest: missing approval never reports coverage
2026-12-23T04:47:55.2315472Z ok 1 - missing approval never reports coverage
2026-12-23T04:47:55.2333094Z   ---
2026-12-23T04:47:55.2335074Z   duration_ms: 43.591067
2026-12-23T04:47:55.2337599Z   type: 'test'
2026-12-23T04:47:55.2339209Z   ...
2026-12-23T04:47:55.2341461Z # Subtest: approved scope retains missing requirements
2026-12-23T04:47:55.2344687Z ok 2 - approved scope retains missing requirements
2026-12-23T04:47:55.2347249Z   ---
2026-12-23T04:47:55.2349060Z   duration_ms: 43.644279
2026-12-23T04:47:55.2351320Z   type: 'test'
2026-12-23T04:47:55.2353347Z   ...
2026-12-23T04:47:55.2355695Z # Subtest: wrong run fails closed
2026-12-23T04:47:55.2358177Z ok 3 - wrong run fails closed
2026-12-23T04:47:55.2360212Z   ---
2026-12-23T04:47:55.2362352Z   duration_ms: 44.78159
2026-12-23T04:47:55.2363813Z   type: 'test'
2026-12-23T04:47:55.2364702Z   ...
2026-12-23T04:47:55.2365870Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:47:55.2367520Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:47:55.2368814Z   ---
2026-12-23T04:47:55.2369668Z   duration_ms: 43.51836
2026-12-23T04:47:55.2370664Z   type: 'test'
2026-12-23T04:47:55.2371867Z   ...
2026-12-23T04:47:55.2372832Z # Subtest: out of scope fails closed
2026-12-23T04:47:55.2374318Z ok 5 - out of scope fails closed
2026-12-23T04:47:55.2375475Z   ---
2026-12-23T04:47:55.2376352Z   duration_ms: 42.201367
2026-12-23T04:47:55.2377355Z   type: 'test'
2026-12-23T04:47:55.2378245Z   ...
2026-12-23T04:47:55.2430196Z 1..5
2026-12-23T04:47:55.2431863Z # tests 5
2026-12-23T04:47:55.2433974Z # suites 0
2026-12-23T04:47:55.2435425Z # pass 5
2026-12-23T04:47:55.2436287Z # fail 0
2026-12-23T04:47:55.2437121Z # cancelled 0
2026-12-23T04:47:55.2438016Z # skipped 0
2026-12-23T04:47:55.2438890Z # todo 0
2026-12-23T04:47:55.2439775Z # duration_ms 288.595918
2026-12-23T04:47:55.2577809Z ##[group]Run npm ci --ignore-scripts
2026-12-23T04:47:55.2579029Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T04:47:55.2621283Z shell: /usr/bin/bash -e {0}
2026-12-23T04:47:55.2622304Z ##[endgroup]
2026-12-23T04:47:56.3181638Z 
2026-12-23T04:47:56.3182953Z added 5 packages, and audited 6 packages in 991ms
2026-12-23T04:47:56.3191653Z 
2026-12-23T04:47:56.3192431Z found 0 vulnerabilities
2026-12-23T04:47:56.3678473Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T04:47:56.3679049Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T04:47:56.3715709Z shell: /usr/bin/bash -e {0}
2026-12-23T04:47:56.3715998Z ##[endgroup]
2026-12-23T04:47:57.1618092Z Installing dependencies...
2026-12-23T04:47:57.1714210Z Switching to root user to install dependencies...
2026-12-23T04:47:57.2906369Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:47:57.3216774Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T04:47:57.3337082Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T04:47:57.3368982Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T04:47:57.3434758Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T04:47:57.3437104Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T04:47:57.3590164Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T04:47:57.3929208Z Get:8 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T04:47:57.4159230Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T04:47:57.4219284Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T04:47:57.4252944Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T04:47:57.4363614Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T04:47:57.4372414Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T04:47:57.4387808Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T04:47:57.4415222Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T04:47:57.4433689Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T04:47:57.4595016Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T04:47:57.4642796Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T04:47:57.5125089Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T04:47:57.5195415Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T04:47:57.5271596Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T04:47:57.5282637Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T04:47:57.5284597Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T04:48:00.9877311Z Fetched 6229 kB in 1s (11.1 MB/s)
2026-12-23T04:48:01.9176406Z Reading package lists...
2026-12-23T04:48:01.9477008Z Reading package lists...
2026-12-23T04:48:02.1543785Z Building dependency tree...
2026-12-23T04:48:02.1552018Z Reading state information...
2026-12-23T04:48:02.1990807Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T04:48:02.1992237Z libasound2t64 set to manually installed.
2026-12-23T04:48:02.1993196Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:48:02.1994184Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T04:48:02.1995179Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:48:02.1995756Z libatk1.0-0t64 set to manually installed.
2026-12-23T04:48:02.1996379Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:48:02.1997643Z libatspi2.0-0t64 set to manually installed.
2026-12-23T04:48:02.1998144Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T04:48:02.1998595Z libcairo2 set to manually installed.
2026-12-23T04:48:02.1999106Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T04:48:02.1999626Z libcups2t64 set to manually installed.
2026-12-23T04:48:02.2000135Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T04:48:02.2000622Z libdbus-1-3 set to manually installed.
2026-12-23T04:48:02.2001411Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T04:48:02.2001909Z libdrm2 set to manually installed.
2026-12-23T04:48:02.2002402Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T04:48:02.2002887Z libgbm1 set to manually installed.
2026-12-23T04:48:02.2003398Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T04:48:02.2003926Z libglib2.0-0t64 set to manually installed.
2026-12-23T04:48:02.2004481Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T04:48:02.2004962Z libnspr4 set to manually installed.
2026-12-23T04:48:02.2005445Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T04:48:02.2005921Z libnss3 set to manually installed.
2026-12-23T04:48:02.2006412Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T04:48:02.2006883Z libx11-6 set to manually installed.
2026-12-23T04:48:02.2007347Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T04:48:02.2007811Z libxcb1 set to manually installed.
2026-12-23T04:48:02.2008277Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T04:48:02.2008717Z libxcomposite1 set to manually installed.
2026-12-23T04:48:02.2009122Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T04:48:02.2009511Z libxdamage1 set to manually installed.
2026-12-23T04:48:02.2009934Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T04:48:02.2010321Z libxext6 set to manually installed.
2026-12-23T04:48:02.2010733Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T04:48:02.2011351Z libxfixes3 set to manually installed.
2026-12-23T04:48:02.2011744Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T04:48:02.2012132Z libxkbcommon0 set to manually installed.
2026-12-23T04:48:02.2012718Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T04:48:02.2013319Z libxrandr2 set to manually installed.
2026-12-23T04:48:02.2013961Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T04:48:02.2014773Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T04:48:02.2015635Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T04:48:02.2016358Z libfontconfig1 set to manually installed.
2026-12-23T04:48:02.2017106Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T04:48:02.2017815Z libfreetype6 set to manually installed.
2026-12-23T04:48:02.2018274Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T04:48:02.2018709Z fonts-liberation set to manually installed.
2026-12-23T04:48:02.2760017Z Solving dependencies...
2026-12-23T04:48:02.3840057Z The following additional packages will be installed:
2026-12-23T04:48:02.3849891Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T04:48:02.3858899Z Recommended packages:
2026-12-23T04:48:02.3859433Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T04:48:02.4156012Z The following NEW packages will be installed:
2026-12-23T04:48:02.4156740Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T04:48:02.4168598Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T04:48:02.4169293Z   xfonts-utils
2026-12-23T04:48:02.4176510Z The following packages will be upgraded:
2026-12-23T04:48:02.4182839Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T04:48:02.4437911Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:48:02.4438694Z Need to get 22.2 MB of archives.
2026-12-23T04:48:02.4439459Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T04:48:02.4440348Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:48:02.4650781Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T04:48:02.5216051Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T04:48:02.5671802Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T04:48:02.5691383Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T04:48:02.5941026Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T04:48:02.6949241Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T04:48:02.6959668Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T04:48:02.6983724Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T04:48:02.7013382Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T04:48:02.7077534Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T04:48:02.7097104Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T04:48:02.7141391Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T04:48:03.0845696Z Fetched 22.2 MB in 0s (77.3 MB/s)
2026-12-23T04:48:03.1110231Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T04:48:03.1442079Z (Reading database ... 
2026-12-23T04:48:03.1442933Z (Reading database ... 5%
2026-12-23T04:48:03.1443595Z (Reading database ... 10%
2026-12-23T04:48:03.1444125Z (Reading database ... 15%
2026-12-23T04:48:03.1444594Z (Reading database ... 20%
2026-12-23T04:48:03.1445070Z (Reading database ... 25%
2026-12-23T04:48:03.1445567Z (Reading database ... 30%
2026-12-23T04:48:03.1445981Z (Reading database ... 35%
2026-12-23T04:48:03.1446399Z (Reading database ... 40%
2026-12-23T04:48:03.1446811Z (Reading database ... 45%
2026-12-23T04:48:03.1447229Z (Reading database ... 50%
2026-12-23T04:48:03.2309141Z (Reading database ... 55%
2026-12-23T04:48:03.3166268Z (Reading database ... 60%
2026-12-23T04:48:03.3668866Z (Reading database ... 65%
2026-12-23T04:48:03.4069577Z (Reading database ... 70%
2026-12-23T04:48:03.4486735Z (Reading database ... 75%
2026-12-23T04:48:03.5377839Z (Reading database ... 80%
2026-12-23T04:48:03.7369486Z (Reading database ... 85%
2026-12-23T04:48:03.9401858Z (Reading database ... 90%
2026-12-23T04:48:04.0992950Z (Reading database ... 95%
2026-12-23T04:48:04.0993817Z (Reading database ... 100%
2026-12-23T04:48:04.0994489Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T04:48:04.1036959Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T04:48:04.1135577Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:48:04.1887028Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T04:48:04.2022478Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T04:48:04.2031904Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:48:04.2976928Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T04:48:04.3119835Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T04:48:04.3129678Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:48:04.3386503Z Selecting previously unselected package fonts-unifont.
2026-12-23T04:48:04.3532145Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T04:48:04.3543614Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:48:04.4664225Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T04:48:04.4805373Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T04:48:04.4963213Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:48:04.6099849Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:48:04.6133947Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:48:04.6549121Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:48:04.6574172Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:48:04.6985931Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:48:04.7012250Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:48:04.7297235Z Selecting previously unselected package xfonts-encodings.
2026-12-23T04:48:04.7474446Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T04:48:04.7485934Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:48:04.7816988Z Selecting previously unselected package xfonts-utils.
2026-12-23T04:48:04.7957839Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T04:48:04.7968712Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:48:04.8367960Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T04:48:04.8508391Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T04:48:04.8518985Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:48:04.8895891Z Selecting previously unselected package xfonts-scalable.
2026-12-23T04:48:04.9038952Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T04:48:04.9048119Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:48:04.9540043Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:48:04.9564598Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:48:04.9729802Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:48:04.9755533Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:48:04.9777670Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:48:04.9797261Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:48:04.9865548Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T04:48:04.9882753Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:48:04.9912546Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:48:04.9933294Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:48:04.9952498Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:48:05.0013953Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:48:05.0498471Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:48:05.0946956Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:48:05.1290067Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:48:05.1320089Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:48:05.1336149Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:48:05.9298420Z 
2026-12-23T04:48:05.9299262Z Running kernel seems to be up-to-date.
2026-12-23T04:48:05.9299635Z 
2026-12-23T04:48:05.9300293Z Restarting services...
2026-12-23T04:48:05.9398631Z 
2026-12-23T04:48:05.9399236Z Service restarts being deferred:
2026-12-23T04:48:05.9403248Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:48:05.9403686Z 
2026-12-23T04:48:05.9404529Z No containers need to be restarted.
2026-12-23T04:48:05.9404880Z 
2026-12-23T04:48:05.9405331Z No user sessions are running outdated binaries.
2026-12-23T04:48:05.9405725Z 
2026-12-23T04:48:05.9432062Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:48:07.0798638Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T04:48:07.4602624Z |                                                                                |   0% of 207.9 MiB
2026-12-23T04:48:07.7628355Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T04:48:07.8575168Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T04:48:07.9310503Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T04:48:08.0018666Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T04:48:08.0797152Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T04:48:08.1624966Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T04:48:08.2358403Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T04:48:08.3039395Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T04:48:08.3771283Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T04:48:08.4590167Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T04:48:11.0784116Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T04:48:11.0788357Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T04:48:11.4381919Z |                                                                                |   0% of 2.2 MiB
2026-12-23T04:48:11.4446164Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T04:48:11.4483565Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T04:48:11.4503254Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T04:48:11.4519975Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T04:48:11.4533066Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T04:48:11.4554846Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T04:48:11.4567030Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T04:48:11.4581389Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T04:48:11.4604891Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T04:48:11.4619781Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T04:48:11.5354641Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T04:48:11.5358719Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T04:48:11.9196171Z |                                                                                |   0% of 131.6 MiB
2026-12-23T04:48:12.0661493Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T04:48:12.1284843Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T04:48:12.1930243Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T04:48:12.2453088Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T04:48:12.2897802Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T04:48:12.3342524Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T04:48:12.3766861Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T04:48:12.4195142Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T04:48:12.4613625Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T04:48:12.5008530Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T04:48:14.5195228Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T04:48:14.5458183Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T04:48:14.5458658Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T04:48:14.5496851Z shell: /usr/bin/bash -e {0}
2026-12-23T04:48:14.5497143Z ##[endgroup]
2026-12-23T04:48:14.5757127Z Reading package lists...
2026-12-23T04:48:14.7922215Z Building dependency tree...
2026-12-23T04:48:14.7934185Z Reading state information...
2026-12-23T04:48:14.9159265Z Solving dependencies...
2026-12-23T04:48:15.0123411Z The following additional packages will be installed:
2026-12-23T04:48:15.0129421Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T04:48:15.0136592Z Suggested packages:
2026-12-23T04:48:15.0137370Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T04:48:15.0138211Z   fonts-arphic-uming fonts-nanum
2026-12-23T04:48:15.0343507Z The following NEW packages will be installed:
2026-12-23T04:48:15.0351391Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T04:48:15.0610144Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:48:15.0611130Z Need to get 3607 kB of archives.
2026-12-23T04:48:15.0611900Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T04:48:15.0612778Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:48:15.0873192Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T04:48:15.1034687Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T04:48:15.1052554Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T04:48:15.1157474Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T04:48:15.4539463Z Fetched 3607 kB in 0s (50.8 MB/s)
2026-12-23T04:48:15.4778279Z Selecting previously unselected package poppler-data.
2026-12-23T04:48:15.4839768Z (Reading database ... 
2026-12-23T04:48:15.4840472Z (Reading database ... 5%
2026-12-23T04:48:15.4841556Z (Reading database ... 10%
2026-12-23T04:48:15.4842434Z (Reading database ... 15%
2026-12-23T04:48:15.4843103Z (Reading database ... 20%
2026-12-23T04:48:15.4843699Z (Reading database ... 25%
2026-12-23T04:48:15.4844263Z (Reading database ... 30%
2026-12-23T04:48:15.4844784Z (Reading database ... 35%
2026-12-23T04:48:15.4845455Z (Reading database ... 40%
2026-12-23T04:48:15.4846020Z (Reading database ... 45%
2026-12-23T04:48:15.4846554Z (Reading database ... 50%
2026-12-23T04:48:15.4873893Z (Reading database ... 55%
2026-12-23T04:48:15.5017737Z (Reading database ... 60%
2026-12-23T04:48:15.5042500Z (Reading database ... 65%
2026-12-23T04:48:15.5064005Z (Reading database ... 70%
2026-12-23T04:48:15.5087759Z (Reading database ... 75%
2026-12-23T04:48:15.5156433Z (Reading database ... 80%
2026-12-23T04:48:15.5335569Z (Reading database ... 85%
2026-12-23T04:48:15.5577264Z (Reading database ... 90%
2026-12-23T04:48:15.5687838Z (Reading database ... 95%
2026-12-23T04:48:15.5688403Z (Reading database ... 100%
2026-12-23T04:48:15.5689163Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T04:48:15.5731489Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T04:48:15.5743419Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T04:48:15.6979952Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T04:48:15.7120141Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T04:48:15.7147617Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:48:15.7475103Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T04:48:15.7623212Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:48:15.7632633Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:48:15.8083232Z Selecting previously unselected package poppler-utils.
2026-12-23T04:48:15.8262985Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:48:15.8275954Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:48:15.8924387Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:48:15.8948237Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T04:48:15.9026659Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:48:15.9055541Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:48:15.9083274Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:48:15.9221201Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:48:15.9241652Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:48:15.9259113Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:48:16.5215686Z 
2026-12-23T04:48:16.5216398Z Running kernel seems to be up-to-date.
2026-12-23T04:48:16.5216814Z 
2026-12-23T04:48:16.5217140Z Restarting services...
2026-12-23T04:48:16.5316885Z 
2026-12-23T04:48:16.5317635Z Service restarts being deferred:
2026-12-23T04:48:16.5318532Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:48:16.5319147Z 
2026-12-23T04:48:16.5319574Z No containers need to be restarted.
2026-12-23T04:48:16.5320057Z 
2026-12-23T04:48:16.5320522Z No user sessions are running outdated binaries.
2026-12-23T04:48:16.5321310Z 
2026-12-23T04:48:16.5321989Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:48:17.7001236Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T04:48:17.7001910Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T04:48:17.7038225Z shell: /usr/bin/bash -e {0}
2026-12-23T04:48:17.7038489Z env:
2026-12-23T04:48:17.7038783Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T04:48:17.7039144Z ##[endgroup]
2026-12-23T04:48:17.7507709Z TAP version 13
2026-12-23T04:48:18.5711816Z # Subtest: Chromium renders approved coverage
2026-12-23T04:48:18.5722707Z ok 1 - Chromium renders approved coverage
2026-12-23T04:48:18.5723266Z   ---
2026-12-23T04:48:18.5723596Z   duration_ms: 350.579935
2026-12-23T04:48:18.5723871Z   type: 'test'
2026-12-23T04:48:18.5724078Z   ...
2026-12-23T04:48:18.9145811Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:48:18.9152478Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:48:18.9153624Z   ---
2026-12-23T04:48:18.9155406Z   duration_ms: 263.141146
2026-12-23T04:48:18.9156116Z   type: 'test'
2026-12-23T04:48:18.9156627Z   ...
2026-12-23T04:48:18.9157164Z # Subtest: financial report rejects foreign site
2026-12-23T04:48:18.9157855Z ok 3 - financial report rejects foreign site
2026-12-23T04:48:18.9158242Z   ---
2026-12-23T04:48:18.9158459Z   duration_ms: 39.956554
2026-12-23T04:48:18.9158708Z   type: 'test'
2026-12-23T04:48:18.9158912Z   ...
2026-12-23T04:48:20.9206238Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T04:48:20.9207481Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T04:48:20.9208400Z   ---
2026-12-23T04:48:20.9208904Z   duration_ms: 933.416618
2026-12-23T04:48:20.9209447Z   type: 'test'
2026-12-23T04:48:20.9210718Z   ...
2026-12-23T04:48:20.9212404Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:48:20.9214710Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:48:20.9215592Z   ---
2026-12-23T04:48:20.9215951Z   duration_ms: 1111.323222
2026-12-23T04:48:20.9216394Z   type: 'test'
2026-12-23T04:48:20.9217236Z   ...
2026-12-23T04:48:22.3932705Z # Subtest: scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:48:22.3933939Z ok 6 - scoped cross-browser triage renders in Chromium and actual PDF
2026-12-23T04:48:22.3936144Z   ---
2026-12-23T04:48:22.3937013Z   duration_ms: 1515.352517
2026-12-23T04:48:22.3937793Z   type: 'test'
2026-12-23T04:48:22.3938405Z   ...
2026-12-23T04:48:22.4149989Z 1..6
2026-12-23T04:48:22.4150385Z # tests 6
2026-12-23T04:48:22.4150596Z # suites 0
2026-12-23T04:48:22.4151300Z # pass 6
2026-12-23T04:48:22.4151844Z # fail 0
2026-12-23T04:48:22.4152427Z # cancelled 0
2026-12-23T04:48:22.4153067Z # skipped 0
2026-12-23T04:48:22.4153678Z # todo 0
2026-12-23T04:48:22.4154285Z # duration_ms 4676.374112
2026-12-23T04:48:22.4271259Z ##[group]Run actions/upload-artifact@v4
2026-12-23T04:48:22.4271599Z with:
2026-12-23T04:48:22.4271835Z   name: synthetic-financial-visual-proof
2026-12-23T04:48:22.4272158Z   path: /tmp/competitive-financial*
2026-12-23T04:48:22.4272429Z   retention-days: 1
2026-12-23T04:48:22.4272665Z   if-no-files-found: error
2026-12-23T04:48:22.4272904Z   compression-level: 6
2026-12-23T04:48:22.4273124Z   overwrite: false
2026-12-23T04:48:22.4273347Z   include-hidden-files: false
2026-12-23T04:48:22.4273604Z ##[endgroup]
2026-12-23T04:48:22.6039430Z (node:3756) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:48:22.6041154Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:48:22.6188383Z With the provided path, there will be 5 files uploaded
2026-12-23T04:48:22.6190255Z Artifact name is valid!
2026-12-23T04:48:22.6191387Z Root directory input is valid!
2026-12-23T04:48:22.8264956Z Beginning upload of artifact content to blob storage
2026-12-23T04:48:22.8677105Z (node:3756) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T04:48:22.9451291Z Uploaded bytes 412996
2026-12-23T04:48:22.9665216Z Finished uploading artifact content to blob storage!
2026-12-23T04:48:22.9666818Z SHA256 digest of uploaded artifact zip is d4ad8c3831338438fd6c6c08b4d6e2121bbf5b2b8b9cda20c6a554e3c34dbf3d
2026-12-23T04:48:22.9668218Z Finalizing artifact upload
2026-12-23T04:48:23.2687432Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17628571488
2026-12-23T04:48:23.2689374Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 412996 bytes. Artifact ID is 17628571488
2026-12-23T04:48:23.2695919Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51250166256/artifacts/17628571488
2026-12-23T04:48:23.2836224Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T04:48:23.2836843Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T04:48:23.2873389Z shell: /usr/bin/bash -e {0}
2026-12-23T04:48:23.2873677Z ##[endgroup]
2026-12-23T04:48:23.3376787Z TAP version 13
2026-12-23T04:48:23.7802379Z # (node:3775) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:48:23.7804456Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:48:25.7364171Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:48:25.7372977Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:48:25.7374824Z   ---
2026-12-23T04:48:25.7375081Z   duration_ms: 1953.941543
2026-12-23T04:48:25.7375521Z   type: 'test'
2026-12-23T04:48:25.7375896Z   ...
2026-12-23T04:48:27.7321324Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:48:27.7322979Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T04:48:27.7324067Z   ---
2026-12-23T04:48:27.7324773Z   duration_ms: 1992.937058
2026-12-23T04:48:27.7326031Z   type: 'test'
2026-12-23T04:48:27.7326433Z   ...
2026-12-23T04:48:27.8978480Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T04:48:27.8979725Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T04:48:27.8980582Z   ---
2026-12-23T04:48:27.8981535Z   duration_ms: 172.901572
2026-12-23T04:48:27.8982154Z   type: 'test'
2026-12-23T04:48:27.8982524Z   ...
2026-12-23T04:48:28.0436344Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T04:48:28.0437212Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T04:48:28.0437917Z   ---
2026-12-23T04:48:28.0438278Z   duration_ms: 145.04854
2026-12-23T04:48:28.0438701Z   type: 'test'
2026-12-23T04:48:28.0439048Z   ...
2026-12-23T04:48:28.1893038Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T04:48:28.1894158Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T04:48:28.1894726Z   ---
2026-12-23T04:48:28.1895088Z   duration_ms: 146.044846
2026-12-23T04:48:28.1895521Z   type: 'test'
2026-12-23T04:48:28.1895919Z   ...
2026-12-23T04:48:28.3168193Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T04:48:28.3169365Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T04:48:28.3170214Z   ---
2026-12-23T04:48:28.3170652Z   duration_ms: 127.699426
2026-12-23T04:48:28.3171371Z   type: 'test'
2026-12-23T04:48:28.3171793Z   ...
2026-12-23T04:48:28.4604643Z # Subtest: Chromium adapter generic unknown
2026-12-23T04:48:28.4605783Z ok 7 - Chromium adapter generic unknown
2026-12-23T04:48:28.4606557Z   ---
2026-12-23T04:48:28.4607858Z   duration_ms: 142.755373
2026-12-23T04:48:28.4608555Z   type: 'test'
2026-12-23T04:48:28.4609131Z   ...
2026-12-23T04:48:28.6061030Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T04:48:28.6062918Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T04:48:28.6063527Z   ---
2026-12-23T04:48:28.6063797Z   duration_ms: 145.865793
2026-12-23T04:48:28.6064066Z   type: 'test'
2026-12-23T04:48:28.6064281Z   ...
2026-12-23T04:48:28.7841501Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T04:48:28.7842836Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T04:48:28.7843667Z   ---
2026-12-23T04:48:28.7844219Z   duration_ms: 178.054091
2026-12-23T04:48:28.7844725Z   type: 'test'
2026-12-23T04:48:28.7845358Z   ...
2026-12-23T04:48:28.9566426Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T04:48:28.9568122Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T04:48:28.9568544Z   ---
2026-12-23T04:48:28.9568777Z   duration_ms: 172.474543
2026-12-23T04:48:28.9569042Z   type: 'test'
2026-12-23T04:48:28.9569267Z   ...
2026-12-23T04:48:29.1692727Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T04:48:29.1693978Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T04:48:29.1694627Z   ---
2026-12-23T04:48:29.1695015Z   duration_ms: 212.381515
2026-12-23T04:48:29.1695462Z   type: 'test'
2026-12-23T04:48:29.1695854Z   ...
2026-12-23T04:48:29.3766573Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T04:48:29.3767876Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T04:48:29.3768682Z   ---
2026-12-23T04:48:29.3769618Z   duration_ms: 207.320031
2026-12-23T04:48:29.3770376Z   type: 'test'
2026-12-23T04:48:29.3771027Z   ...
2026-12-23T04:48:29.5916135Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T04:48:29.5922492Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T04:48:29.5923407Z   ---
2026-12-23T04:48:29.5924121Z   duration_ms: 208.128663
2026-12-23T04:48:29.5925118Z   type: 'test'
2026-12-23T04:48:29.5939902Z   ...
2026-12-23T04:48:29.5941205Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T04:48:29.5943190Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T04:48:29.5944096Z   ---
2026-12-23T04:48:29.5945127Z   duration_ms: 0.896555
2026-12-23T04:48:29.5945736Z   type: 'test'
2026-12-23T04:48:29.5946261Z   ...
2026-12-23T04:48:29.5947113Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T04:48:29.5948259Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T04:48:29.5949078Z   ---
2026-12-23T04:48:29.5949607Z   duration_ms: 0.221634
2026-12-23T04:48:29.5950183Z   type: 'test'
2026-12-23T04:48:29.5950705Z   ...
2026-12-23T04:48:29.5951793Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T04:48:29.5952866Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T04:48:29.5953622Z   ---
2026-12-23T04:48:29.5954154Z   duration_ms: 0.224159
2026-12-23T04:48:29.5954736Z   type: 'test'
2026-12-23T04:48:29.5955264Z   ...
2026-12-23T04:48:29.5956192Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T04:48:29.5957548Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T04:48:29.5958548Z   ---
2026-12-23T04:48:29.5959095Z   duration_ms: 0.72817
2026-12-23T04:48:29.5959695Z   type: 'test'
2026-12-23T04:48:29.5960235Z   ...
2026-12-23T04:48:29.5982828Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T04:48:29.5984277Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T04:48:29.5985508Z   ---
2026-12-23T04:48:29.5986212Z   duration_ms: 0.16026
2026-12-23T04:48:29.5986938Z   type: 'test'
2026-12-23T04:48:29.5987579Z   ...
2026-12-23T04:48:29.5988504Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T04:48:29.5990761Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T04:48:29.5991806Z   ---
2026-12-23T04:48:29.5992374Z   duration_ms: 0.233596
2026-12-23T04:48:29.5992986Z   type: 'test'
2026-12-23T04:48:29.5993525Z   ...
2026-12-23T04:48:32.3262049Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:48:32.3264298Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:48:32.3265201Z   ---
2026-12-23T04:48:32.3265588Z   duration_ms: 2734.820084
2026-12-23T04:48:32.3266021Z   type: 'test'
2026-12-23T04:48:32.3266306Z   ...
2026-12-23T04:48:34.8384031Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:48:34.8386180Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:48:34.8386972Z   ---
2026-12-23T04:48:34.8392140Z   duration_ms: 2511.133245
2026-12-23T04:48:34.8392590Z   type: 'test'
2026-12-23T04:48:34.8392929Z   ...
2026-12-23T04:48:34.8393526Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T04:48:34.8394737Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T04:48:34.8395367Z   ---
2026-12-23T04:48:34.8395719Z   duration_ms: 0.617103
2026-12-23T04:48:34.8396138Z   type: 'test'
2026-12-23T04:48:34.8396483Z   ...
2026-12-23T04:48:37.3386387Z # Subtest: functional guarded platform fixture generic
2026-12-23T04:48:37.3387536Z ok 23 - functional guarded platform fixture generic
2026-12-23T04:48:37.3388422Z   ---
2026-12-23T04:48:37.3388917Z   duration_ms: 2499.453188
2026-12-23T04:48:37.3389365Z   type: 'test'
2026-12-23T04:48:37.3389716Z   ...
2026-12-23T04:48:39.8519945Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T04:48:39.8523718Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T04:48:39.8524358Z   ---
2026-12-23T04:48:39.8524760Z   duration_ms: 2514.474503
2026-12-23T04:48:39.8525221Z   type: 'test'
2026-12-23T04:48:39.8525599Z   ...
2026-12-23T04:48:42.3822654Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T04:48:42.3824377Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T04:48:42.3824947Z   ---
2026-12-23T04:48:42.3825313Z   duration_ms: 2530.786581
2026-12-23T04:48:42.3825732Z   type: 'test'
2026-12-23T04:48:42.3826091Z   ...
2026-12-23T04:48:44.9193053Z # Subtest: functional guarded platform fixture Magento
2026-12-23T04:48:44.9194956Z ok 26 - functional guarded platform fixture Magento
2026-12-23T04:48:44.9195547Z   ---
2026-12-23T04:48:44.9195896Z   duration_ms: 2536.506939
2026-12-23T04:48:44.9196308Z   type: 'test'
2026-12-23T04:48:44.9196644Z   ...
2026-12-23T04:48:47.4553226Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T04:48:47.4554747Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T04:48:47.4555449Z   ---
2026-12-23T04:48:47.4555851Z   duration_ms: 2530.052276
2026-12-23T04:48:47.4556322Z   type: 'test'
2026-12-23T04:48:47.4556727Z   ...
2026-12-23T04:48:47.4557541Z # Subtest: financial threshold boundaries after discount
2026-12-23T04:48:47.4558473Z ok 28 - financial threshold boundaries after discount
2026-12-23T04:48:47.4559772Z   ---
2026-12-23T04:48:47.4560231Z   duration_ms: 0.667251
2026-12-23T04:48:47.4560693Z   type: 'test'
2026-12-23T04:48:47.4561375Z   ...
2026-12-23T04:48:47.4563749Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:48:47.4564865Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:48:47.4566482Z   ---
2026-12-23T04:48:47.4567092Z   duration_ms: 0.323707
2026-12-23T04:48:47.4567999Z   type: 'test'
2026-12-23T04:48:47.4568361Z   ...
2026-12-23T04:48:47.4569039Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T04:48:47.4591778Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T04:48:47.4592439Z   ---
2026-12-23T04:48:47.4592777Z   duration_ms: 0.280105
2026-12-23T04:48:47.4593152Z   type: 'test'
2026-12-23T04:48:47.4593492Z   ...
2026-12-23T04:48:47.4594105Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T04:48:47.4594910Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T04:48:47.4595441Z   ---
2026-12-23T04:48:47.4595660Z   duration_ms: 0.167764
2026-12-23T04:48:47.4595900Z   type: 'test'
2026-12-23T04:48:47.4596124Z   ...
2026-12-23T04:48:47.6753697Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:48:47.6754772Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:48:47.6755977Z   ---
2026-12-23T04:48:47.6756355Z   duration_ms: 228.287008
2026-12-23T04:48:47.6756777Z   type: 'test'
2026-12-23T04:48:47.6757058Z   ...
2026-12-23T04:48:47.6993800Z 1..32
2026-12-23T04:48:47.6994197Z # tests 32
2026-12-23T04:48:47.6995113Z # suites 0
2026-12-23T04:48:47.6995468Z # pass 32
2026-12-23T04:48:47.7001542Z # fail 0
2026-12-23T04:48:47.7001911Z # cancelled 0
2026-12-23T04:48:47.7002172Z # skipped 0
2026-12-23T04:48:47.7002390Z # todo 0
2026-12-23T04:48:47.7003006Z # duration_ms 24373.926259
2026-12-23T04:48:47.7102769Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T04:48:47.7103588Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T04:48:47.7145431Z shell: /usr/bin/bash -e {0}
2026-12-23T04:48:47.7145733Z ##[endgroup]
2026-12-23T04:48:47.7635105Z TAP version 13
2026-12-23T04:48:48.2489489Z # (node:5876) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:48:48.2492868Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:48:48.2640493Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T04:48:48.2648052Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T04:48:48.2648822Z   ---
2026-12-23T04:48:48.2649333Z   duration_ms: 11.780517
2026-12-23T04:48:48.2649862Z   type: 'test'
2026-12-23T04:48:48.2650344Z   ...
2026-12-23T04:48:48.2653909Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:48:48.2655926Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:48:48.2657829Z   ---
2026-12-23T04:48:48.2658074Z   duration_ms: 1.395618
2026-12-23T04:48:48.2658770Z   type: 'test'
2026-12-23T04:48:48.2659002Z   ...
2026-12-23T04:48:48.2660484Z # Subtest: timeout before commit permits safe retry
2026-12-23T04:48:48.2663573Z ok 3 - timeout before commit permits safe retry
2026-12-23T04:48:48.2664450Z   ---
2026-12-23T04:48:48.2664693Z   duration_ms: 0.259627
2026-12-23T04:48:48.2664957Z   type: 'test'
2026-12-23T04:48:48.2670612Z   ...
2026-12-23T04:48:48.2671331Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T04:48:48.2672864Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T04:48:48.2673634Z   ---
2026-12-23T04:48:48.2691946Z   duration_ms: 0.218951
2026-12-23T04:48:48.2692752Z   type: 'test'
2026-12-23T04:48:48.2693139Z   ...
2026-12-23T04:48:48.2693876Z # Subtest: decline and cancellation never create orders
2026-12-23T04:48:48.2694524Z ok 5 - decline and cancellation never create orders
2026-12-23T04:48:48.2697338Z   ---
2026-12-23T04:48:48.2697659Z   duration_ms: 0.285926
2026-12-23T04:48:48.2697922Z   type: 'test'
2026-12-23T04:48:48.2698152Z   ...
2026-12-23T04:48:48.2698584Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:48:48.2699386Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:48:48.2700015Z   ---
2026-12-23T04:48:48.2700291Z   duration_ms: 8.677717
2026-12-23T04:48:48.2700533Z   type: 'test'
2026-12-23T04:48:48.2700743Z   ...
2026-12-23T04:48:48.7882584Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:48:48.7883888Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:48:48.7884704Z   ---
2026-12-23T04:48:48.7885122Z   duration_ms: 957.717767
2026-12-23T04:48:48.7885608Z   type: 'test'
2026-12-23T04:48:48.7886004Z   ...
2026-12-23T04:48:48.8114324Z 1..7
2026-12-23T04:48:48.8114712Z # tests 7
2026-12-23T04:48:48.8114943Z # suites 0
2026-12-23T04:48:48.8115186Z # pass 7
2026-12-23T04:48:48.8115405Z # fail 0
2026-12-23T04:48:48.8115636Z # cancelled 0
2026-12-23T04:48:48.8115894Z # skipped 0
2026-12-23T04:48:48.8116133Z # todo 0
2026-12-23T04:48:48.8116399Z # duration_ms 1060.098796
2026-12-23T04:48:48.8203270Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T04:48:48.8203695Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T04:48:48.8240378Z shell: /usr/bin/bash -e {0}
2026-12-23T04:48:48.8240659Z ##[endgroup]
2026-12-23T04:48:48.8977584Z (node:5961) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:48:48.8978997Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:48:49.7527136Z 
2026-12-23T04:48:49.7527703Z Running 16 tests using 2 workers
2026-12-23T04:48:49.7529284Z 
2026-12-23T04:48:50.3000172Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (58ms)
2026-12-23T04:48:50.3070469Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (56ms)
2026-12-23T04:48:50.3484646Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (38ms)
2026-12-23T04:48:50.3563288Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (36ms)
2026-12-23T04:48:50.3838891Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (28ms)
2026-12-23T04:48:50.3960115Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (30ms)
2026-12-23T04:48:50.4112969Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (21ms)
2026-12-23T04:48:50.4182662Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (17ms)
2026-12-23T04:48:50.4373149Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (21ms)
2026-12-23T04:48:51.0064001Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (502ms)
2026-12-23T04:48:51.0310377Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (476ms)
2026-12-23T04:48:51.4021153Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (386ms)
2026-12-23T04:48:51.4966104Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (456ms)
2026-12-23T04:48:51.8794127Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (465ms)
2026-12-23T04:48:51.9330011Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (428ms)
2026-12-23T04:48:52.1794801Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (295ms)
2026-12-23T04:48:52.8778057Z 
2026-12-23T04:48:52.8783371Z   16 passed (3.3s)
2026-12-23T04:48:53.4870686Z 
2026-12-23T04:48:53.4901933Z Running 16 tests using 2 workers
2026-12-23T04:48:53.4903377Z 
2026-12-23T04:48:54.0879286Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (57ms)
2026-12-23T04:48:54.1093848Z   ✘   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (72ms)
2026-12-23T04:48:54.1232732Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (28ms)
2026-12-23T04:48:54.1937817Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (41ms)
2026-12-23T04:48:54.7293360Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (73ms)
2026-12-23T04:48:54.8374590Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (70ms)
2026-12-23T04:48:55.3013617Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (52ms)
2026-12-23T04:48:55.3736890Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (39ms)
2026-12-23T04:48:55.4624171Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (72ms)
2026-12-23T04:48:56.5122603Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (534ms)
2026-12-23T04:48:56.6063555Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (479ms)
2026-12-23T04:48:56.9165202Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (393ms)
2026-12-23T04:48:57.2997885Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (592ms)
2026-12-23T04:48:57.3557579Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (435ms)
2026-12-23T04:48:57.7872863Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (371ms)
2026-12-23T04:48:58.4041670Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (457ms)
2026-12-23T04:48:58.4734097Z 
2026-12-23T04:48:58.4740169Z 
2026-12-23T04:48:58.4750261Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T04:48:58.4751399Z 
2026-12-23T04:48:58.4751730Z     Error: API-TYPE price
2026-12-23T04:48:58.4752029Z 
2026-12-23T04:48:58.4752415Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:48:58.4752936Z 
2026-12-23T04:48:58.4753146Z     Expected: "number"
2026-12-23T04:48:58.4753610Z     Received: "string"
2026-12-23T04:48:58.4753881Z 
2026-12-23T04:48:58.4754197Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:48:58.4754971Z       38 |             const value=field(body,check.path);
2026-12-23T04:48:58.4756432Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:48:58.4758022Z          |                                                                                                                                            ^
2026-12-23T04:48:58.4759433Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:48:58.4760810Z       41 |           }
2026-12-23T04:48:58.4761454Z       42 |         }
2026-12-23T04:48:58.4762455Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-XE00wT/tests/api.spec.ts:39:140
2026-12-23T04:48:58.4763232Z 
2026-12-23T04:48:58.4763438Z     Error: API-VALUE price
2026-12-23T04:48:58.4763748Z 
2026-12-23T04:48:58.4764079Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:48:58.4764533Z 
2026-12-23T04:48:58.4764724Z     Expected: 1200
2026-12-23T04:48:58.4765153Z     Received: "1200"
2026-12-23T04:48:58.4765429Z 
2026-12-23T04:48:58.4765795Z       38 |             const value=field(body,check.path);
2026-12-23T04:48:58.4767051Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:48:58.4768849Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:48:58.4770093Z          |                                                                                             ^
2026-12-23T04:48:58.4770774Z       41 |           }
2026-12-23T04:48:58.4771437Z       42 |         }
2026-12-23T04:48:58.4773004Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:48:58.4774948Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-XE00wT/tests/api.spec.ts:40:93
2026-12-23T04:48:58.4775693Z 
2026-12-23T04:48:58.4776938Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T04:48:58.4777756Z 
2026-12-23T04:48:58.4778704Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:48:58.4779991Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:48:58.4780700Z     Usage:
2026-12-23T04:48:58.4781107Z 
2026-12-23T04:48:58.4782205Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:48:58.4782955Z 
2026-12-23T04:48:58.4783573Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:48:58.4784076Z 
2026-12-23T04:48:58.4784775Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:48:58.4785389Z 
2026-12-23T04:48:58.4785562Z     Error: API-CONTENT-TYPE
2026-12-23T04:48:58.4785832Z 
2026-12-23T04:48:58.4786059Z     expect(received).toMatch(expected)
2026-12-23T04:48:58.4786368Z 
2026-12-23T04:48:58.4786688Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T04:48:58.4787337Z     Received string:  "application/json-seq"
2026-12-23T04:48:58.4787687Z 
2026-12-23T04:48:58.4787971Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:48:58.4789028Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:48:58.4790143Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:48:58.4791252Z          |                                                 ^
2026-12-23T04:48:58.4792018Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:48:58.4793064Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:48:58.4793922Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:48:58.4794888Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-XE00wT/tests/api.spec.ts:34:49
2026-12-23T04:48:58.4795574Z 
2026-12-23T04:48:58.4796396Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:48:58.4797077Z 
2026-12-23T04:48:58.4797815Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:48:58.4798950Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:48:58.4799630Z     Usage:
2026-12-23T04:48:58.4799807Z 
2026-12-23T04:48:58.4800578Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:48:58.4801478Z 
2026-12-23T04:48:58.4802068Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:48:58.4802555Z 
2026-12-23T04:48:58.4803294Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T04:48:58.4803895Z 
2026-12-23T04:48:58.4804120Z     Error: API-HEADER X-Stock-Version
2026-12-23T04:48:58.4804431Z 
2026-12-23T04:48:58.4804691Z     expect(received).toContain(expected) // indexOf
2026-12-23T04:48:58.4805068Z 
2026-12-23T04:48:58.4805271Z     Expected substring: "v2"
2026-12-23T04:48:58.4805716Z     Received string:    "v1"
2026-12-23T04:48:58.4805981Z 
2026-12-23T04:48:58.4806465Z       27 |         const headers = r.headers();
2026-12-23T04:48:58.4807156Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:48:58.4808037Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T04:48:58.4808850Z          |                                                                    ^
2026-12-23T04:48:58.4809375Z       30 |         }
2026-12-23T04:48:58.4810103Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T04:48:58.4811088Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:48:58.4812072Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-XE00wT/tests/api.spec.ts:29:68
2026-12-23T04:48:58.4812731Z 
2026-12-23T04:48:58.4813450Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T04:48:58.4814202Z 
2026-12-23T04:48:58.4814950Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:48:58.4816095Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:48:58.4816752Z     Usage:
2026-12-23T04:48:58.4816941Z 
2026-12-23T04:48:58.4817690Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:48:58.4818388Z 
2026-12-23T04:48:58.4818979Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:48:58.4819475Z 
2026-12-23T04:48:58.4820137Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T04:48:58.4820709Z 
2026-12-23T04:48:58.4820994Z     Error: API-STATUS
2026-12-23T04:48:58.4821227Z 
2026-12-23T04:48:58.4821517Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:48:58.4822133Z 
2026-12-23T04:48:58.4822285Z     Expected: 204
2026-12-23T04:48:58.4822646Z     Received: 200
2026-12-23T04:48:58.4822847Z 
2026-12-23T04:48:58.4823180Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:48:58.4823638Z       24 |         }
2026-12-23T04:48:58.4824170Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:48:58.4824813Z          |                                          ^
2026-12-23T04:48:58.4825777Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:48:58.4826611Z       27 |         const headers = r.headers();
2026-12-23T04:48:58.4827248Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:48:58.4828245Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-XE00wT/tests/api.spec.ts:25:42
2026-12-23T04:48:58.4828895Z 
2026-12-23T04:48:58.4829563Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T04:48:58.4830193Z 
2026-12-23T04:48:58.4830990Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:48:58.4832069Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:48:58.4832682Z     Usage:
2026-12-23T04:48:58.4832858Z 
2026-12-23T04:48:58.4833556Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:48:58.4834202Z 
2026-12-23T04:48:58.4834765Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:48:58.4835230Z 
2026-12-23T04:48:58.4835861Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T04:48:58.4836438Z 
2026-12-23T04:48:58.4836603Z     Error: API-JSON-PARSE
2026-12-23T04:48:58.4836853Z 
2026-12-23T04:48:58.4837332Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:48:58.4838677Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:48:58.4839774Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:48:58.4840602Z          |                                                           ^
2026-12-23T04:48:58.4841683Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:48:58.4842544Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:48:58.4843180Z       38 |             const value=field(body,check.path);
2026-12-23T04:48:58.4844158Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-XE00wT/tests/api.spec.ts:35:59
2026-12-23T04:48:58.4845421Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-XE00wT/tests/api.spec.ts:35:24
2026-12-23T04:48:58.4846365Z 
2026-12-23T04:48:58.4847140Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T04:48:58.4847822Z 
2026-12-23T04:48:58.4848513Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:48:58.4849659Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:48:58.4850336Z     Usage:
2026-12-23T04:48:58.4850528Z 
2026-12-23T04:48:58.4851451Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:48:58.4852175Z 
2026-12-23T04:48:58.4852788Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:48:58.4853286Z 
2026-12-23T04:48:58.4853963Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T04:48:58.4854582Z 
2026-12-23T04:48:58.4854745Z     Error: API-STATUS
2026-12-23T04:48:58.4854991Z 
2026-12-23T04:48:58.4855287Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:48:58.4855695Z 
2026-12-23T04:48:58.4855836Z     Expected: 404
2026-12-23T04:48:58.4856202Z     Received: 403
2026-12-23T04:48:58.4856396Z 
2026-12-23T04:48:58.4856716Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:48:58.4857179Z       24 |         }
2026-12-23T04:48:58.4857730Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:48:58.4858367Z          |                                          ^
2026-12-23T04:48:58.4859319Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:48:58.4860118Z       27 |         const headers = r.headers();
2026-12-23T04:48:58.4860743Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:48:58.4861868Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-XE00wT/tests/api.spec.ts:25:42
2026-12-23T04:48:58.4862540Z 
2026-12-23T04:48:58.4863455Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T04:48:58.4864133Z 
2026-12-23T04:48:58.4864789Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:48:58.4865915Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:48:58.4866605Z     Usage:
2026-12-23T04:48:58.4866788Z 
2026-12-23T04:48:58.4867560Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:48:58.4868263Z 
2026-12-23T04:48:58.4868849Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:48:58.4869319Z 
2026-12-23T04:48:58.4869979Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T04:48:58.4870597Z 
2026-12-23T04:48:58.4870818Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T04:48:58.4871233Z 
2026-12-23T04:48:58.4871484Z     expect(received).toHaveLength(expected)
2026-12-23T04:48:58.4871813Z 
2026-12-23T04:48:58.4871958Z     Expected length: 1
2026-12-23T04:48:58.4872327Z     Received length: 2
2026-12-23T04:48:58.4873004Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T04:48:58.4873556Z 
2026-12-23T04:48:58.4873772Z       40 |         const body=await r.json();
2026-12-23T04:48:58.4874426Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T04:48:58.4875257Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T04:48:58.4875983Z          |                                                   ^
2026-12-23T04:48:58.4877128Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T04:48:58.4878174Z       44 |       });
2026-12-23T04:48:58.4878730Z       45 |     }
2026-12-23T04:48:58.4879558Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-XE00wT/tests/sandbox.spec.ts:42:51
2026-12-23T04:48:58.4880267Z 
2026-12-23T04:48:58.4881137Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:48:58.4882449Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T04:48:58.4883707Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:48:58.4884198Z 
2026-12-23T04:48:58.4884851Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:48:58.4886039Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T04:48:58.4887249Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:48:58.4887767Z 
2026-12-23T04:48:58.4888758Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T04:48:58.4889513Z 
2026-12-23T04:48:58.4890196Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:48:58.4891560Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:48:58.4892313Z     Usage:
2026-12-23T04:48:58.4892497Z 
2026-12-23T04:48:58.4893358Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:48:58.4894145Z 
2026-12-23T04:48:58.4894746Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:48:58.4895238Z 
2026-12-23T04:48:58.4895921Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T04:48:58.4896549Z 
2026-12-23T04:48:58.4896748Z     Error: CRM-RECEIPT-MISSING
2026-12-23T04:48:58.4897058Z 
2026-12-23T04:48:58.4897369Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:48:58.4897766Z 
2026-12-23T04:48:58.4897932Z     - Expected  - 6
2026-12-23T04:48:58.4898303Z     + Received  + 1
2026-12-23T04:48:58.4898523Z 
2026-12-23T04:48:58.4898669Z     - Array [
2026-12-23T04:48:58.4899002Z     -   Object {
2026-12-23T04:48:58.4899423Z     -     "email": "qa@example.invalid",
2026-12-23T04:48:58.4900001Z     -     "message": "Synthetic QA fixture message",
2026-12-23T04:48:58.4900472Z     -   },
2026-12-23T04:48:58.4900778Z     - ]
2026-12-23T04:48:58.4901219Z     + Array []
2026-12-23T04:48:58.4901405Z 
2026-12-23T04:48:58.4901723Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T04:48:58.4902326Z       72 |       const body=await r.json();
2026-12-23T04:48:58.4903424Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T04:48:58.4904665Z          |                                                   ^
2026-12-23T04:48:58.4905141Z       74 |     });
2026-12-23T04:48:58.4905473Z       75 |   });
2026-12-23T04:48:58.4905793Z       76 | }
2026-12-23T04:48:58.4906569Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-XE00wT/tests/sandbox.spec.ts:73:51
2026-12-23T04:48:58.4907243Z 
2026-12-23T04:48:58.4907902Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:48:58.4909078Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T04:48:58.4910249Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:48:58.4910727Z 
2026-12-23T04:48:58.4911512Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:48:58.4912615Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T04:48:58.4913783Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:48:58.4914250Z 
2026-12-23T04:48:58.4914965Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T04:48:58.4915674Z 
2026-12-23T04:48:58.4916359Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:48:58.4917562Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:48:58.4918261Z     Usage:
2026-12-23T04:48:58.4918449Z 
2026-12-23T04:48:58.4919256Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:48:58.4919998Z 
2026-12-23T04:48:58.4920605Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:48:58.4921278Z 
2026-12-23T04:48:58.4921422Z   8 failed
2026-12-23T04:48:58.4922329Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T04:48:58.4923802Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:48:58.4925090Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T04:48:58.4926368Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T04:48:58.4927630Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T04:48:58.4928899Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T04:48:58.4930195Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T04:48:58.4931679Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T04:48:58.4932646Z   8 passed (5.0s)
2026-12-23T04:48:59.0952385Z 
2026-12-23T04:48:59.0967935Z Running 16 tests using 2 workers
2026-12-23T04:48:59.0979352Z 
2026-12-23T04:48:59.6679149Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (56ms)
2026-12-23T04:48:59.6917551Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (63ms)
2026-12-23T04:48:59.7086960Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (23ms)
2026-12-23T04:48:59.7422454Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (27ms)
2026-12-23T04:48:59.7649024Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (14ms)
2026-12-23T04:48:59.7812084Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (54ms)
2026-12-23T04:48:59.7891646Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (20ms)
2026-12-23T04:48:59.8093959Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (14ms)
2026-12-23T04:49:00.3247559Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (418ms)
2026-12-23T04:49:00.5442354Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (70ms)
2026-12-23T04:49:00.7025607Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (362ms)
2026-12-23T04:49:01.1401329Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (485ms)
2026-12-23T04:49:01.2300720Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (513ms)
2026-12-23T04:49:01.6309513Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (484ms)
2026-12-23T04:49:01.6813797Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (443ms)
2026-12-23T04:49:01.9300834Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (291ms)
2026-12-23T04:49:02.0010492Z 
2026-12-23T04:49:02.0016116Z 
2026-12-23T04:49:02.0024749Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:49:02.0025555Z 
2026-12-23T04:49:02.0025795Z     Error: API-VALUE items
2026-12-23T04:49:02.0026116Z 
2026-12-23T04:49:02.0026462Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:49:02.0026934Z 
2026-12-23T04:49:02.0027137Z     - Expected  - 1
2026-12-23T04:49:02.0027576Z     + Received  + 1
2026-12-23T04:49:02.0027827Z 
2026-12-23T04:49:02.0027982Z       Array [
2026-12-23T04:49:02.0028354Z         Object {
2026-12-23T04:49:02.0028735Z           "page": 2,
2026-12-23T04:49:02.0028996Z     -     "sku": "T44",
2026-12-23T04:49:02.0029253Z     +     "sku": "T43",
2026-12-23T04:49:02.0029485Z         },
2026-12-23T04:49:02.0029684Z       ]
2026-12-23T04:49:02.0029803Z 
2026-12-23T04:49:02.0030276Z       38 |             const value=field(body,check.path);
2026-12-23T04:49:02.0031393Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:49:02.0032382Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:49:02.0033054Z          |                                                                                             ^
2026-12-23T04:49:02.0033422Z       41 |           }
2026-12-23T04:49:02.0033659Z       42 |         }
2026-12-23T04:49:02.0034515Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:49:02.0035585Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-XE00wT/tests/api.spec.ts:40:93
2026-12-23T04:49:02.0036283Z 
2026-12-23T04:49:02.0037387Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:49:02.0038278Z 
2026-12-23T04:49:02.0039192Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:49:02.0040572Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:49:02.0041583Z     Usage:
2026-12-23T04:49:02.0041786Z 
2026-12-23T04:49:02.0042713Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:49:02.0043566Z 
2026-12-23T04:49:02.0044273Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:49:02.0044856Z 
2026-12-23T04:49:02.0045034Z   1 failed
2026-12-23T04:49:02.0046006Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:49:02.0046831Z   15 passed (3.0s)
2026-12-23T04:49:02.0181401Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T04:49:02.0348934Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T04:49:02.0349927Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T04:49:02.0400354Z shell: /usr/bin/bash -e {0}
2026-12-23T04:49:02.0400662Z ##[endgroup]
2026-12-23T04:49:02.0894812Z TAP version 13
2026-12-23T04:49:02.1323836Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T04:49:02.1332782Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T04:49:02.1333349Z   ---
2026-12-23T04:49:02.1342100Z   duration_ms: 1.338899
2026-12-23T04:49:02.1342762Z   type: 'test'
2026-12-23T04:49:02.1343166Z   ...
2026-12-23T04:49:02.1343782Z # Subtest: API-VALUE price
2026-12-23T04:49:02.1344466Z ok 2 - API-VALUE price
2026-12-23T04:49:02.1345087Z   ---
2026-12-23T04:49:02.1345594Z   duration_ms: 0.379742
2026-12-23T04:49:02.1346176Z   type: 'test'
2026-12-23T04:49:02.1346747Z   ...
2026-12-23T04:49:02.1347364Z # Subtest: ECONNREFUSED
2026-12-23T04:49:02.1348497Z ok 3 - ECONNREFUSED
2026-12-23T04:49:02.1349491Z   ---
2026-12-23T04:49:02.1349849Z   duration_ms: 0.115567
2026-12-23T04:49:02.1350385Z   type: 'test'
2026-12-23T04:49:02.1350750Z   ...
2026-12-23T04:49:02.1351808Z # Subtest: strict mode violation
2026-12-23T04:49:02.1353325Z ok 4 - strict mode violation
2026-12-23T04:49:02.1354081Z   ---
2026-12-23T04:49:02.1354490Z   duration_ms: 0.834394
2026-12-23T04:49:02.1354942Z   type: 'test'
2026-12-23T04:49:02.1355344Z   ...
2026-12-23T04:49:02.1356658Z # Subtest: arbitrary failure
2026-12-23T04:49:02.1357740Z ok 5 - arbitrary failure
2026-12-23T04:49:02.1361479Z   ---
2026-12-23T04:49:02.1361903Z   duration_ms: 0.302116
2026-12-23T04:49:02.1362367Z   type: 'test'
2026-12-23T04:49:02.1362767Z   ...
2026-12-23T04:49:02.1363333Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T04:49:02.1364090Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T04:49:02.1365153Z   ---
2026-12-23T04:49:02.1365546Z   duration_ms: 0.178254
2026-12-23T04:49:02.1365986Z   type: 'test'
2026-12-23T04:49:02.1366389Z   ...
2026-12-23T04:49:02.1367443Z # Subtest: same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:49:02.1368832Z ok 7 - same scoped evidence correlates browsers but not other scopes or errors
2026-12-23T04:49:02.1369624Z   ---
2026-12-23T04:49:02.1370017Z   duration_ms: 1.052703
2026-12-23T04:49:02.1370468Z   type: 'test'
2026-12-23T04:49:02.1370841Z   ...
2026-12-23T04:49:02.1453122Z 1..7
2026-12-23T04:49:02.1453515Z # tests 7
2026-12-23T04:49:02.1461724Z # suites 0
2026-12-23T04:49:02.1479820Z # pass 7
2026-12-23T04:49:02.1491730Z # fail 0
2026-12-23T04:49:02.1492033Z # cancelled 0
2026-12-23T04:49:02.1492308Z # skipped 0
2026-12-23T04:49:02.1492551Z # todo 0
2026-12-23T04:49:02.1492822Z # duration_ms 68.191525
2026-12-23T04:49:02.1555550Z ##[group]Run node --test scripts/check-competitive-selectors.test.mjs
2026-12-23T04:49:02.1556856Z [36;1mnode --test scripts/check-competitive-selectors.test.mjs[0m
2026-12-23T04:49:02.1604415Z shell: /usr/bin/bash -e {0}
2026-12-23T04:49:02.1604779Z ##[endgroup]
2026-12-23T04:49:02.2094238Z TAP version 13
2026-12-23T04:49:02.8322780Z # Subtest: review-required <button id="new">Search</button>
2026-12-23T04:49:02.8330033Z ok 1 - review-required <button id="new">Search</button>
2026-12-23T04:49:02.8331055Z   ---
2026-12-23T04:49:02.8331783Z   duration_ms: 192.636407
2026-12-23T04:49:02.8332275Z   type: 'test'
2026-12-23T04:49:02.8332526Z   ...
2026-12-23T04:49:02.9808581Z # Subtest: unchanged <button id="old">Search</button>
2026-12-23T04:49:02.9814158Z ok 2 - unchanged <button id="old">Search</button>
2026-12-23T04:49:02.9814766Z   ---
2026-12-23T04:49:02.9815136Z   duration_ms: 149.029575
2026-12-23T04:49:02.9815564Z   type: 'test'
2026-12-23T04:49:02.9815915Z   ...
2026-12-23T04:49:03.1531584Z # Subtest: blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T04:49:03.1534962Z ok 3 - blocked <button id="new">Search</button><button id="other">Search</button>
2026-12-23T04:49:03.1551955Z   ---
2026-12-23T04:49:03.1552497Z   duration_ms: 172.230477
2026-12-23T04:49:03.1553090Z   type: 'test'
2026-12-23T04:49:03.1553639Z   ...
2026-12-23T04:49:03.3050396Z # Subtest: blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T04:49:03.3051784Z ok 4 - blocked <button id="old">Pay</button><button id="new">Search</button>
2026-12-23T04:49:03.3054429Z   ---
2026-12-23T04:49:03.3054989Z   duration_ms: 151.864188
2026-12-23T04:49:03.3055579Z   type: 'test'
2026-12-23T04:49:03.3056027Z   ...
2026-12-23T04:49:03.4428571Z # Subtest: blocked <button id="new" disabled>Search</button>
2026-12-23T04:49:03.4429687Z ok 5 - blocked <button id="new" disabled>Search</button>
2026-12-23T04:49:03.4430410Z   ---
2026-12-23T04:49:03.4430787Z   duration_ms: 138.03995
2026-12-23T04:49:03.4431448Z   type: 'test'
2026-12-23T04:49:03.4431814Z   ...
2026-12-23T04:49:03.4642375Z 1..5
2026-12-23T04:49:03.4642871Z # tests 5
2026-12-23T04:49:03.4643265Z # suites 0
2026-12-23T04:49:03.4643642Z # pass 5
2026-12-23T04:49:03.4644029Z # fail 0
2026-12-23T04:49:03.4644399Z # cancelled 0
2026-12-23T04:49:03.4646449Z # skipped 0
2026-12-23T04:49:03.4646894Z # todo 0
2026-12-23T04:49:03.4647305Z # duration_ms 1267.188947
2026-12-23T04:49:03.4786325Z Post job cleanup.
2026-12-23T04:49:03.6098365Z (node:7303) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:49:03.6099888Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:49:03.6299788Z Post job cleanup.
2026-12-23T04:49:03.7315190Z [command]/usr/bin/git version
2026-12-23T04:49:03.7365464Z git version 2.56.1
2026-12-23T04:49:03.7412978Z Temporarily overriding HOME='/home/runner/work/_temp/79d4ce36-ab29-4ae3-8f7b-ea1ec74cded0' before making global git config changes
2026-12-23T04:49:03.7414163Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:49:03.7419648Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:49:03.7470480Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:49:03.7514477Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:49:03.7850704Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:49:03.7899012Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:49:03.8349418Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:49:03.8405976Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:49:03.8951743Z Cleaning up orphan processes
2026-12-23T04:49:03.9520781Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
