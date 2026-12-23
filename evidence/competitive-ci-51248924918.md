2026-12-23T04:39:41.7592036Z Current runner version: '2.338.2'
2026-12-23T04:39:41.7617034Z ##[group]Runner Image Provisioner
2026-12-23T04:39:41.7617941Z Hosted Compute Agent
2026-12-23T04:39:41.7618670Z Version: 20261207.648
2026-12-23T04:39:41.7619350Z Commit: 28fb6ac5947595b6550f32bd231881ac121b6eb5
2026-12-23T04:39:41.7620091Z Build Date: 2026-12-07T12:11:09Z
2026-12-23T04:39:41.7620840Z Worker ID: {ca19e96e-393f-41d8-b733-85d0cf2b5935}
2026-12-23T04:39:41.7621577Z Region: westus
2026-12-23T04:39:41.7622237Z Cloud: Azure
2026-12-23T04:39:41.7622807Z ##[endgroup]
2026-12-23T04:39:41.7624652Z ##[group]Operating System
2026-12-23T04:39:41.7625418Z Ubuntu
2026-12-23T04:39:41.7625976Z 26.04.1
2026-12-23T04:39:41.7626525Z LTS
2026-12-23T04:39:41.7627140Z ##[endgroup]
2026-12-23T04:39:41.7627734Z ##[group]Runner Image
2026-12-23T04:39:41.7628372Z Image: ubuntu-26.04
2026-12-23T04:39:41.7628964Z Version: 20261214.36.1
2026-12-23T04:39:41.7630680Z Included Software: https://github.com/actions/runner-images/blob/ubuntu26/20261214.36/images/ubuntu/Ubuntu2604-Readme.md
2026-12-23T04:39:41.7632264Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261214.36
2026-12-23T04:39:41.7633292Z ##[endgroup]
2026-12-23T04:39:41.7634828Z ##[group]GITHUB_TOKEN Permissions
2026-12-23T04:39:41.7637079Z Contents: read
2026-12-23T04:39:41.7637712Z Metadata: read
2026-12-23T04:39:41.7638270Z ##[endgroup]
2026-12-23T04:39:41.7640411Z Secret source: Actions
2026-12-23T04:39:41.7641424Z Cache mode: write
2026-12-23T04:39:41.7642246Z Prepare workflow directory
2026-12-23T04:39:41.8002568Z Prepare all required actions
2026-12-23T04:39:41.8100684Z Getting action download info
2026-12-23T04:39:42.2875469Z Download action repository 'actions/checkout@v4' (SHA:11d5960a326750d5838078e36cf38b85af677262)
2026-12-23T04:39:42.4131956Z Download action repository 'actions/setup-node@v4' (SHA:49933ea5288caeca8642d1e84afbd3f7d6820020)
2026-12-23T04:39:42.4816536Z Download action repository 'actions/upload-artifact@v4' (SHA:ea165f8d65b6e75b540449e92b4886f43607fa02)
2026-12-23T04:39:42.6715128Z Complete job name: dashboard
2026-12-23T04:39:42.7643330Z ##[group]Run actions/checkout@v4
2026-12-23T04:39:42.7644658Z with:
2026-12-23T04:39:42.7645135Z   persist-credentials: false
2026-12-23T04:39:42.7645703Z   repository: babis96/QA-Workstation-
2026-12-23T04:39:42.7649377Z   token: ***
2026-12-23T04:39:42.7649829Z   ssh-strict: true
2026-12-23T04:39:42.7650286Z   ssh-user: git
2026-12-23T04:39:42.7650726Z   clean: true
2026-12-23T04:39:42.7651185Z   sparse-checkout-cone-mode: true
2026-12-23T04:39:42.7651741Z   fetch-depth: 1
2026-12-23T04:39:42.7652197Z   fetch-tags: false
2026-12-23T04:39:42.7652659Z   show-progress: true
2026-12-23T04:39:42.7653120Z   lfs: false
2026-12-23T04:39:42.7653691Z   submodules: false
2026-12-23T04:39:42.7654237Z   set-safe-directory: true
2026-12-23T04:39:42.7654787Z   allow-unsafe-pr-checkout: false
2026-12-23T04:39:42.7655576Z ##[endgroup]
2026-12-23T04:39:42.8771577Z Syncing repository: babis96/QA-Workstation-
2026-12-23T04:39:42.8773800Z ##[group]Getting Git version info
2026-12-23T04:39:42.8774814Z Working directory is '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:39:42.8824768Z [command]/usr/bin/git version
2026-12-23T04:39:42.8874118Z git version 2.56.1
2026-12-23T04:39:42.8896685Z ##[endgroup]
2026-12-23T04:39:42.8911301Z Temporarily overriding HOME='/home/runner/work/_temp/46b57b36-cb56-4df2-8aeb-92e6855bc96e' before making global git config changes
2026-12-23T04:39:42.8914293Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:39:42.8916953Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:39:42.8996258Z Deleting the contents of '/home/runner/work/QA-Workstation-/QA-Workstation-'
2026-12-23T04:39:42.8999517Z ##[group]Initializing the repository
2026-12-23T04:39:42.9004398Z [command]/usr/bin/git init /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:39:42.9185423Z hint: Using 'master' as the name for the initial branch. This default branch name
2026-12-23T04:39:42.9186904Z hint: will change to "main" in Git 3.0. To configure the initial branch name
2026-12-23T04:39:42.9187886Z hint: to use in all of your new repositories, which will suppress this warning,
2026-12-23T04:39:42.9188660Z hint: call:
2026-12-23T04:39:42.9189240Z hint:
2026-12-23T04:39:42.9189960Z hint: 	git config --global init.defaultBranch <name>
2026-12-23T04:39:42.9190613Z hint:
2026-12-23T04:39:42.9191214Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2026-12-23T04:39:42.9192423Z hint: 'development'. The just-created branch can be renamed via this command:
2026-12-23T04:39:42.9193197Z hint:
2026-12-23T04:39:42.9194075Z hint: 	git branch -m <name>
2026-12-23T04:39:42.9194935Z hint:
2026-12-23T04:39:42.9196005Z hint: Disable this message with "git config set advice.defaultBranchName false"
2026-12-23T04:39:42.9197898Z Initialized empty Git repository in /home/runner/work/QA-Workstation-/QA-Workstation-/.git/
2026-12-23T04:39:42.9211688Z [command]/usr/bin/git remote add origin https://github.com/babis96/QA-Workstation-
2026-12-23T04:39:42.9281970Z ##[endgroup]
2026-12-23T04:39:42.9284022Z ##[group]Disabling automatic garbage collection
2026-12-23T04:39:42.9287603Z [command]/usr/bin/git config --local gc.auto 0
2026-12-23T04:39:42.9336657Z ##[endgroup]
2026-12-23T04:39:42.9337955Z ##[group]Setting up auth
2026-12-23T04:39:42.9355375Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:39:42.9400727Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:39:42.9914251Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:39:42.9952267Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:39:43.0230278Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:39:43.0265677Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:39:43.0538791Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2026-12-23T04:39:43.0577849Z ##[endgroup]
2026-12-23T04:39:43.0578868Z ##[group]Fetching the repository
2026-12-23T04:39:43.0588529Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +69ab9d7f239aa825ffedc3bd32434409be5c8038:refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:39:43.5699054Z From https://github.com/babis96/QA-Workstation-
2026-12-23T04:39:43.5702466Z  * [new ref]         69ab9d7f239aa825ffedc3bd32434409be5c8038 -> origin/design/qa-competitive-advantage
2026-12-23T04:39:43.5708849Z ##[endgroup]
2026-12-23T04:39:43.5711031Z ##[group]Determining the checkout info
2026-12-23T04:39:43.5713115Z ##[endgroup]
2026-12-23T04:39:43.5714511Z [command]/usr/bin/git sparse-checkout disable
2026-12-23T04:39:43.5770300Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2026-12-23T04:39:43.5800596Z ##[group]Checking out the ref
2026-12-23T04:39:43.5807121Z [command]/usr/bin/git checkout --progress --force -B design/qa-competitive-advantage refs/remotes/origin/design/qa-competitive-advantage
2026-12-23T04:39:43.6101694Z Switched to a new branch 'design/qa-competitive-advantage'
2026-12-23T04:39:43.6108475Z branch 'design/qa-competitive-advantage' set up to track 'origin/design/qa-competitive-advantage'.
2026-12-23T04:39:43.6115251Z ##[endgroup]
2026-12-23T04:39:43.6161659Z [command]/usr/bin/git log -1 --format=%H
2026-12-23T04:39:43.6186964Z 69ab9d7f239aa825ffedc3bd32434409be5c8038
2026-12-23T04:39:43.6199196Z ##[group]Removing auth
2026-12-23T04:39:43.6203052Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:39:43.6236500Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:39:43.6511920Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:39:43.6535203Z http.https://github.com/.extraheader
2026-12-23T04:39:43.6545088Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2026-12-23T04:39:43.6581960Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:39:43.6846385Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:39:43.6876962Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:39:43.7136361Z ##[endgroup]
2026-12-23T04:39:43.7571249Z ##[group]Run actions/setup-node@v4
2026-12-23T04:39:43.7572460Z with:
2026-12-23T04:39:43.7573286Z   node-version: 22
2026-12-23T04:39:43.7574469Z   always-auth: false
2026-12-23T04:39:43.7575416Z   check-latest: false
2026-12-23T04:39:43.7585025Z   token: ***
2026-12-23T04:39:43.7585917Z ##[endgroup]
2026-12-23T04:39:43.9073170Z Found in cache @ /opt/hostedtoolcache/node/22.24.0/x64
2026-12-23T04:39:43.9077927Z (node:2517) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:39:43.9079086Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:39:43.9080652Z ##[group]Environment details
2026-12-23T04:39:44.3575476Z node: v22.24.0
2026-12-23T04:39:44.3575969Z npm: 10.9.9
2026-12-23T04:39:44.3576709Z yarn: 1.22.22
2026-12-23T04:39:44.3577982Z ##[endgroup]
2026-12-23T04:39:44.3732737Z ##[group]Run node --test scripts/check-competitive-dashboard.test.mjs
2026-12-23T04:39:44.3733960Z [36;1mnode --test scripts/check-competitive-dashboard.test.mjs[0m
2026-12-23T04:39:44.3785498Z shell: /usr/bin/bash -e {0}
2026-12-23T04:39:44.3786044Z ##[endgroup]
2026-12-23T04:39:44.4313126Z TAP version 13
2026-12-23T04:39:44.6660878Z # Subtest: missing approval never reports coverage
2026-12-23T04:39:44.6665682Z ok 1 - missing approval never reports coverage
2026-12-23T04:39:44.6667084Z   ---
2026-12-23T04:39:44.6668040Z   duration_ms: 40.603523
2026-12-23T04:39:44.6669020Z   type: 'test'
2026-12-23T04:39:44.6669949Z   ...
2026-12-23T04:39:44.6672889Z # Subtest: approved scope retains missing requirements
2026-12-23T04:39:44.6675398Z ok 2 - approved scope retains missing requirements
2026-12-23T04:39:44.6676658Z   ---
2026-12-23T04:39:44.6677563Z   duration_ms: 40.43513
2026-12-23T04:39:44.6678527Z   type: 'test'
2026-12-23T04:39:44.6679441Z   ...
2026-12-23T04:39:44.6680529Z # Subtest: wrong run fails closed
2026-12-23T04:39:44.6681706Z ok 3 - wrong run fails closed
2026-12-23T04:39:44.6682709Z   ---
2026-12-23T04:39:44.6683798Z   duration_ms: 38.524358
2026-12-23T04:39:44.6684889Z   type: 'test'
2026-12-23T04:39:44.6685831Z   ...
2026-12-23T04:39:44.6687091Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:39:44.6688549Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:39:44.6689688Z   ---
2026-12-23T04:39:44.6693872Z   duration_ms: 39.11788
2026-12-23T04:39:44.6694811Z   type: 'test'
2026-12-23T04:39:44.6695656Z   ...
2026-12-23T04:39:44.6696621Z # Subtest: out of scope fails closed
2026-12-23T04:39:44.6697859Z ok 5 - out of scope fails closed
2026-12-23T04:39:44.6698867Z   ---
2026-12-23T04:39:44.6699750Z   duration_ms: 36.501221
2026-12-23T04:39:44.6700678Z   type: 'test'
2026-12-23T04:39:44.6701631Z   ...
2026-12-23T04:39:44.6775076Z 1..5
2026-12-23T04:39:44.6775937Z # tests 5
2026-12-23T04:39:44.6777410Z # suites 0
2026-12-23T04:39:44.6778369Z # pass 5
2026-12-23T04:39:44.6779189Z # fail 0
2026-12-23T04:39:44.6780007Z # cancelled 0
2026-12-23T04:39:44.6780890Z # skipped 0
2026-12-23T04:39:44.6781705Z # todo 0
2026-12-23T04:39:44.6782572Z # duration_ms 260.166008
2026-12-23T04:39:44.6889073Z ##[group]Run npm ci --ignore-scripts
2026-12-23T04:39:44.6889704Z [36;1mnpm ci --ignore-scripts[0m
2026-12-23T04:39:44.6928420Z shell: /usr/bin/bash -e {0}
2026-12-23T04:39:44.6928934Z ##[endgroup]
2026-12-23T04:39:45.7478904Z 
2026-12-23T04:39:45.7479660Z added 5 packages, and audited 6 packages in 996ms
2026-12-23T04:39:45.7487348Z 
2026-12-23T04:39:45.7487599Z found 0 vulnerabilities
2026-12-23T04:39:45.7931870Z ##[group]Run npx --no-install playwright install --with-deps chromium
2026-12-23T04:39:45.7932455Z [36;1mnpx --no-install playwright install --with-deps chromium[0m
2026-12-23T04:39:45.7971002Z shell: /usr/bin/bash -e {0}
2026-12-23T04:39:45.7971304Z ##[endgroup]
2026-12-23T04:39:46.5516316Z Installing dependencies...
2026-12-23T04:39:46.5610168Z Switching to root user to install dependencies...
2026-12-23T04:39:46.6767967Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:39:46.7108651Z Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
2026-12-23T04:39:46.7326029Z Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
2026-12-23T04:39:46.7356677Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
2026-12-23T04:39:46.7410550Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
2026-12-23T04:39:46.7456476Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
2026-12-23T04:39:46.7713907Z Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [232 kB]
2026-12-23T04:39:46.7986899Z Get:8 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [245 kB]
2026-12-23T04:39:46.8165602Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [1091 kB]
2026-12-23T04:39:46.8222350Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [238 kB]
2026-12-23T04:39:46.8284921Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [818 kB]
2026-12-23T04:39:46.8334223Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [186 kB]
2026-12-23T04:39:46.8335686Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [790 kB]
2026-12-23T04:39:46.8359077Z Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [167 kB]
2026-12-23T04:39:46.8384751Z Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [34.5 kB]
2026-12-23T04:39:46.8394807Z Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [6780 B]
2026-12-23T04:39:46.8516900Z Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [864 kB]
2026-12-23T04:39:46.8564784Z Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [189 kB]
2026-12-23T04:39:46.8991589Z Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [628 kB]
2026-12-23T04:39:46.9020017Z Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [127 kB]
2026-12-23T04:39:46.9033127Z Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [144 kB]
2026-12-23T04:39:46.9047566Z Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse amd64v3 Packages [44.6 kB]
2026-12-23T04:39:46.9058969Z Get:23 http://azure.archive.ubuntu.com/ubuntu resolute-security/multiverse Translation-en [8320 B]
2026-12-23T04:39:49.9757820Z Fetched 6229 kB in 1s (11.2 MB/s)
2026-12-23T04:39:50.6991694Z Reading package lists...
2026-12-23T04:39:50.7263105Z Reading package lists...
2026-12-23T04:39:50.9068151Z Building dependency tree...
2026-12-23T04:39:50.9075510Z Reading state information...
2026-12-23T04:39:50.9408339Z libasound2t64 is already the newest version (1.2.15.3-1ubuntu1.3).
2026-12-23T04:39:50.9409137Z libasound2t64 set to manually installed.
2026-12-23T04:39:50.9410023Z libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:39:50.9410888Z libatk-bridge2.0-0t64 set to manually installed.
2026-12-23T04:39:50.9411709Z libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:39:50.9412659Z libatk1.0-0t64 set to manually installed.
2026-12-23T04:39:50.9413318Z libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
2026-12-23T04:39:50.9414797Z libatspi2.0-0t64 set to manually installed.
2026-12-23T04:39:50.9415361Z libcairo2 is already the newest version (1.18.4-3).
2026-12-23T04:39:50.9415884Z libcairo2 set to manually installed.
2026-12-23T04:39:50.9416481Z libcups2t64 is already the newest version (2.4.16-1ubuntu1.6).
2026-12-23T04:39:50.9417080Z libcups2t64 set to manually installed.
2026-12-23T04:39:50.9417672Z libdbus-1-3 is already the newest version (1.16.2-2ubuntu4.1).
2026-12-23T04:39:50.9418241Z libdbus-1-3 set to manually installed.
2026-12-23T04:39:50.9418845Z libdrm2 is already the newest version (2.4.134-3~ubuntu0.26.04.1).
2026-12-23T04:39:50.9419424Z libdrm2 set to manually installed.
2026-12-23T04:39:50.9420001Z libgbm1 is already the newest version (26.2.4-1ubuntu1~26.04.1).
2026-12-23T04:39:50.9420567Z libgbm1 set to manually installed.
2026-12-23T04:39:50.9421155Z libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
2026-12-23T04:39:50.9421694Z libglib2.0-0t64 set to manually installed.
2026-12-23T04:39:50.9422154Z libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
2026-12-23T04:39:50.9422570Z libnspr4 set to manually installed.
2026-12-23T04:39:50.9422974Z libnss3 is already the newest version (2:3.120-1ubuntu2.2).
2026-12-23T04:39:50.9423354Z libnss3 set to manually installed.
2026-12-23T04:39:50.9423895Z libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
2026-12-23T04:39:50.9424290Z libx11-6 set to manually installed.
2026-12-23T04:39:50.9424672Z libxcb1 is already the newest version (1.17.0-2ubuntu1).
2026-12-23T04:39:50.9425049Z libxcb1 set to manually installed.
2026-12-23T04:39:50.9425472Z libxcomposite1 is already the newest version (1:0.4.6-1build1).
2026-12-23T04:39:50.9425900Z libxcomposite1 set to manually installed.
2026-12-23T04:39:50.9426299Z libxdamage1 is already the newest version (1:1.1.7-1).
2026-12-23T04:39:50.9426676Z libxdamage1 set to manually installed.
2026-12-23T04:39:50.9427070Z libxext6 is already the newest version (2:1.3.4-1build3).
2026-12-23T04:39:50.9427569Z libxext6 set to manually installed.
2026-12-23T04:39:50.9428320Z libxfixes3 is already the newest version (1:6.0.0-2build2).
2026-12-23T04:39:50.9429031Z libxfixes3 set to manually installed.
2026-12-23T04:39:50.9429531Z libxkbcommon0 is already the newest version (1.13.1-1).
2026-12-23T04:39:50.9429924Z libxkbcommon0 set to manually installed.
2026-12-23T04:39:50.9430353Z libxrandr2 is already the newest version (2:1.5.4-1build1).
2026-12-23T04:39:50.9430760Z libxrandr2 set to manually installed.
2026-12-23T04:39:50.9431156Z xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
2026-12-23T04:39:50.9431658Z fonts-noto-color-emoji is already the newest version (2.051-1build1).
2026-12-23T04:39:50.9432182Z libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
2026-12-23T04:39:50.9432598Z libfontconfig1 set to manually installed.
2026-12-23T04:39:50.9433046Z libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
2026-12-23T04:39:50.9433713Z libfreetype6 set to manually installed.
2026-12-23T04:39:50.9434335Z fonts-liberation is already the newest version (1:2.1.5-3build1).
2026-12-23T04:39:50.9434768Z fonts-liberation set to manually installed.
2026-12-23T04:39:51.0033325Z Solving dependencies...
2026-12-23T04:39:51.0878596Z The following additional packages will be installed:
2026-12-23T04:39:51.0884956Z   libpangocairo-1.0-0 libpangoft2-1.0-0 xfonts-encodings xfonts-utils
2026-12-23T04:39:51.0891118Z Recommended packages:
2026-12-23T04:39:51.0891616Z   fonts-ipafont-mincho fonts-tlwg-loma
2026-12-23T04:39:51.1112946Z The following NEW packages will be installed:
2026-12-23T04:39:51.1113830Z   fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
2026-12-23T04:39:51.1118123Z   fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
2026-12-23T04:39:51.1118625Z   xfonts-utils
2026-12-23T04:39:51.1122698Z The following packages will be upgraded:
2026-12-23T04:39:51.1126878Z   libpango-1.0-0 libpangocairo-1.0-0 libpangoft2-1.0-0
2026-12-23T04:39:51.1324760Z 3 upgraded, 9 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:39:51.1325539Z Need to get 22.2 MB of archives.
2026-12-23T04:39:51.1326291Z After this operation, 80.2 MB of additional disk space will be used.
2026-12-23T04:39:51.1327227Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:39:51.1512271Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
2026-12-23T04:39:51.1745723Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
2026-12-23T04:39:51.2075538Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
2026-12-23T04:39:51.2094166Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
2026-12-23T04:39:51.2338984Z Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
2026-12-23T04:39:51.3284164Z Get:7 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangocairo-1.0-0 amd64 1.57.0-1ubuntu0.1 [29.3 kB]
2026-12-23T04:39:51.3295047Z Get:8 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpangoft2-1.0-0 amd64 1.57.0-1ubuntu0.1 [52.9 kB]
2026-12-23T04:39:51.3309772Z Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpango-1.0-0 amd64 1.57.0-1ubuntu0.1 [236 kB]
2026-12-23T04:39:51.3352136Z Get:10 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
2026-12-23T04:39:51.3443277Z Get:11 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
2026-12-23T04:39:51.3458290Z Get:12 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
2026-12-23T04:39:51.3497232Z Get:13 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
2026-12-23T04:39:51.6882035Z Fetched 22.2 MB in 0s (95.5 MB/s)
2026-12-23T04:39:51.7145450Z Selecting previously unselected package fonts-ipafont-gothic.
2026-12-23T04:39:51.7479221Z (Reading database ... 
2026-12-23T04:39:51.7479948Z (Reading database ... 5%
2026-12-23T04:39:51.7480741Z (Reading database ... 10%
2026-12-23T04:39:51.7481527Z (Reading database ... 15%
2026-12-23T04:39:51.7482118Z (Reading database ... 20%
2026-12-23T04:39:51.7482672Z (Reading database ... 25%
2026-12-23T04:39:51.7483399Z (Reading database ... 30%
2026-12-23T04:39:51.7484293Z (Reading database ... 35%
2026-12-23T04:39:51.7484927Z (Reading database ... 40%
2026-12-23T04:39:51.7485355Z (Reading database ... 45%
2026-12-23T04:39:51.7485786Z (Reading database ... 50%
2026-12-23T04:39:51.8445397Z (Reading database ... 55%
2026-12-23T04:39:51.9468837Z (Reading database ... 60%
2026-12-23T04:39:51.9938114Z (Reading database ... 65%
2026-12-23T04:39:52.0355302Z (Reading database ... 70%
2026-12-23T04:39:52.0827768Z (Reading database ... 75%
2026-12-23T04:39:52.1898274Z (Reading database ... 80%
2026-12-23T04:39:52.3384936Z (Reading database ... 85%
2026-12-23T04:39:52.5414452Z (Reading database ... 90%
2026-12-23T04:39:52.7525423Z (Reading database ... 95%
2026-12-23T04:39:52.7526186Z (Reading database ... 100%
2026-12-23T04:39:52.7526816Z (Reading database ... 214874 files and directories currently installed.)
2026-12-23T04:39:52.7570050Z Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
2026-12-23T04:39:52.7679478Z Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:39:52.8372256Z Selecting previously unselected package fonts-freefont-ttf.
2026-12-23T04:39:52.8511913Z Preparing to unpack .../01-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
2026-12-23T04:39:52.8531497Z Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:39:52.9429321Z Selecting previously unselected package fonts-tlwg-loma-otf.
2026-12-23T04:39:52.9570526Z Preparing to unpack .../02-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
2026-12-23T04:39:52.9579377Z Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:39:52.9830838Z Selecting previously unselected package fonts-unifont.
2026-12-23T04:39:52.9969633Z Preparing to unpack .../03-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
2026-12-23T04:39:52.9977528Z Unpacking fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:39:53.1261871Z Selecting previously unselected package fonts-wqy-zenhei.
2026-12-23T04:39:53.1403845Z Preparing to unpack .../04-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
2026-12-23T04:39:53.1557435Z Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:39:53.2655098Z Preparing to unpack .../05-libpangocairo-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:39:53.2698936Z Unpacking libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:39:53.3145335Z Preparing to unpack .../06-libpangoft2-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:39:53.3172798Z Unpacking libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:39:53.3587179Z Preparing to unpack .../07-libpango-1.0-0_1.57.0-1ubuntu0.1_amd64v3.deb ...
2026-12-23T04:39:53.3615527Z Unpacking libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) over (1.57.0-1) ...
2026-12-23T04:39:53.3898975Z Selecting previously unselected package xfonts-encodings.
2026-12-23T04:39:53.4041903Z Preparing to unpack .../08-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
2026-12-23T04:39:53.4051089Z Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:39:53.4368996Z Selecting previously unselected package xfonts-utils.
2026-12-23T04:39:53.4509670Z Preparing to unpack .../09-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
2026-12-23T04:39:53.4518681Z Unpacking xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:39:53.4942823Z Selecting previously unselected package xfonts-cyrillic.
2026-12-23T04:39:53.5083763Z Preparing to unpack .../10-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
2026-12-23T04:39:53.5103002Z Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:39:53.5459155Z Selecting previously unselected package xfonts-scalable.
2026-12-23T04:39:53.5598711Z Preparing to unpack .../11-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
2026-12-23T04:39:53.5607225Z Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:39:53.6081102Z Setting up libpango-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:39:53.6107775Z Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
2026-12-23T04:39:53.6271828Z Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
2026-12-23T04:39:53.6296491Z Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
2026-12-23T04:39:53.6321107Z Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
2026-12-23T04:39:53.6349387Z Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
2026-12-23T04:39:53.6422032Z update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
2026-12-23T04:39:53.6442180Z Setting up libpangoft2-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:39:53.6467593Z Setting up libpangocairo-1.0-0:amd64 (1.57.0-1ubuntu0.1) ...
2026-12-23T04:39:53.6493244Z Setting up fonts-unifont (1:16.0.04-1build1) ...
2026-12-23T04:39:53.6522130Z Setting up xfonts-utils (1:7.7+7build1) ...
2026-12-23T04:39:53.6588989Z Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
2026-12-23T04:39:53.7054812Z Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
2026-12-23T04:39:53.7474733Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:39:53.7781413Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:39:53.7805450Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:39:53.7819369Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:39:54.5472875Z 
2026-12-23T04:39:54.5473751Z Running kernel seems to be up-to-date.
2026-12-23T04:39:54.5474155Z 
2026-12-23T04:39:54.5474648Z Restarting services...
2026-12-23T04:39:54.5571547Z 
2026-12-23T04:39:54.5572007Z Service restarts being deferred:
2026-12-23T04:39:54.5575261Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:39:54.5575809Z 
2026-12-23T04:39:54.5576265Z No containers need to be restarted.
2026-12-23T04:39:54.5576594Z 
2026-12-23T04:39:54.5577025Z No user sessions are running outdated binaries.
2026-12-23T04:39:54.5577414Z 
2026-12-23T04:39:54.5577916Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:39:55.4974495Z Downloading Chrome for Testing 161.0.8219.4 (playwright chromium v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-linux64.zip
2026-12-23T04:39:55.9313136Z |                                                                                |   0% of 207.9 MiB
2026-12-23T04:39:56.1217632Z |■■■■■■■■                                                                        |  10% of 207.9 MiB
2026-12-23T04:39:56.2456778Z |■■■■■■■■■■■■■■■■                                                                |  20% of 207.9 MiB
2026-12-23T04:39:56.4414379Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 207.9 MiB
2026-12-23T04:39:56.6020205Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 207.9 MiB
2026-12-23T04:39:56.7665553Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 207.9 MiB
2026-12-23T04:39:56.9141315Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 207.9 MiB
2026-12-23T04:39:57.0873141Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 207.9 MiB
2026-12-23T04:39:57.2690837Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 207.9 MiB
2026-12-23T04:39:57.4235553Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 207.9 MiB
2026-12-23T04:39:57.5658487Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 207.9 MiB
2026-12-23T04:40:00.3710618Z Chrome for Testing 161.0.8219.4 (playwright chromium v1260) downloaded to /home/runner/.cache/ms-playwright/chromium-1260
2026-12-23T04:40:00.3715958Z Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
2026-12-23T04:40:00.7575181Z |                                                                                |   0% of 2.2 MiB
2026-12-23T04:40:00.7757961Z |■■■■■■■■                                                                        |  10% of 2.2 MiB
2026-12-23T04:40:00.7837083Z |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
2026-12-23T04:40:00.7894099Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
2026-12-23T04:40:00.7918536Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
2026-12-23T04:40:00.7980461Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
2026-12-23T04:40:00.7981640Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
2026-12-23T04:40:00.8004361Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
2026-12-23T04:40:00.8025317Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
2026-12-23T04:40:00.8053703Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
2026-12-23T04:40:00.8055048Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
2026-12-23T04:40:01.0414521Z FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
2026-12-23T04:40:01.0417831Z Downloading Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) from https://cdn.playwright.dev/builds/cft/161.0.8219.4/linux64/chrome-headless-shell-linux64.zip
2026-12-23T04:40:01.4608977Z |                                                                                |   0% of 131.6 MiB
2026-12-23T04:40:01.7341591Z |■■■■■■■■                                                                        |  10% of 131.6 MiB
2026-12-23T04:40:01.8524166Z |■■■■■■■■■■■■■■■■                                                                |  20% of 131.6 MiB
2026-12-23T04:40:01.9574559Z |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 131.6 MiB
2026-12-23T04:40:02.0371901Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 131.6 MiB
2026-12-23T04:40:02.1335944Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 131.6 MiB
2026-12-23T04:40:02.2385752Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 131.6 MiB
2026-12-23T04:40:02.3063162Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 131.6 MiB
2026-12-23T04:40:02.3754324Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 131.6 MiB
2026-12-23T04:40:02.4426709Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 131.6 MiB
2026-12-23T04:40:02.5321752Z |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 131.6 MiB
2026-12-23T04:40:04.5202143Z Chrome Headless Shell 161.0.8219.4 (playwright chromium-headless-shell v1260) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1260
2026-12-23T04:40:04.5436085Z ##[group]Run sudo apt-get install -y poppler-utils
2026-12-23T04:40:04.5436512Z [36;1msudo apt-get install -y poppler-utils[0m
2026-12-23T04:40:04.5475665Z shell: /usr/bin/bash -e {0}
2026-12-23T04:40:04.5475947Z ##[endgroup]
2026-12-23T04:40:04.5733067Z Reading package lists...
2026-12-23T04:40:04.7679028Z Building dependency tree...
2026-12-23T04:40:04.7686364Z Reading state information...
2026-12-23T04:40:04.8766045Z Solving dependencies...
2026-12-23T04:40:04.9821039Z The following additional packages will be installed:
2026-12-23T04:40:04.9830212Z   libgpgmepp7 libpoppler156 poppler-data
2026-12-23T04:40:04.9840531Z Suggested packages:
2026-12-23T04:40:04.9841375Z   ghostscript fonts-japanese-mincho | fonts-ipafont-mincho fonts-arphic-ukai
2026-12-23T04:40:04.9842227Z   fonts-arphic-uming fonts-nanum
2026-12-23T04:40:05.0070647Z The following NEW packages will be installed:
2026-12-23T04:40:05.0079276Z   libgpgmepp7 libpoppler156 poppler-data poppler-utils
2026-12-23T04:40:05.0294674Z 0 upgraded, 4 newly installed, 0 to remove and 94 not upgraded.
2026-12-23T04:40:05.0295472Z Need to get 3607 kB of archives.
2026-12-23T04:40:05.0296262Z After this operation, 18.8 MB of additional disk space will be used.
2026-12-23T04:40:05.0297164Z Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
2026-12-23T04:40:05.1864719Z Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 poppler-data all 0.4.12-1build1 [2000 kB]
2026-12-23T04:40:05.2070104Z Get:3 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 libgpgmepp7 amd64 2.0.0-2 [132 kB]
2026-12-23T04:40:05.2098134Z Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libpoppler156 amd64 26.01.0-2ubuntu0.3 [1243 kB]
2026-12-23T04:40:05.2245176Z Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 poppler-utils amd64 26.01.0-2ubuntu0.3 [231 kB]
2026-12-23T04:40:05.4916050Z Fetched 3607 kB in 0s (17.2 MB/s)
2026-12-23T04:40:05.5158764Z Selecting previously unselected package poppler-data.
2026-12-23T04:40:05.5214396Z (Reading database ... 
2026-12-23T04:40:05.5214917Z (Reading database ... 5%
2026-12-23T04:40:05.5215766Z (Reading database ... 10%
2026-12-23T04:40:05.5216347Z (Reading database ... 15%
2026-12-23T04:40:05.5216896Z (Reading database ... 20%
2026-12-23T04:40:05.5217437Z (Reading database ... 25%
2026-12-23T04:40:05.5217974Z (Reading database ... 30%
2026-12-23T04:40:05.5218543Z (Reading database ... 35%
2026-12-23T04:40:05.5219077Z (Reading database ... 40%
2026-12-23T04:40:05.5219617Z (Reading database ... 45%
2026-12-23T04:40:05.5220157Z (Reading database ... 50%
2026-12-23T04:40:05.5242795Z (Reading database ... 55%
2026-12-23T04:40:05.5384272Z (Reading database ... 60%
2026-12-23T04:40:05.5409481Z (Reading database ... 65%
2026-12-23T04:40:05.5430313Z (Reading database ... 70%
2026-12-23T04:40:05.5452910Z (Reading database ... 75%
2026-12-23T04:40:05.5513190Z (Reading database ... 80%
2026-12-23T04:40:05.5673133Z (Reading database ... 85%
2026-12-23T04:40:05.5878846Z (Reading database ... 90%
2026-12-23T04:40:05.5968508Z (Reading database ... 95%
2026-12-23T04:40:05.5968990Z (Reading database ... 100%
2026-12-23T04:40:05.5969741Z (Reading database ... 215141 files and directories currently installed.)
2026-12-23T04:40:05.6010718Z Preparing to unpack .../poppler-data_0.4.12-1build1_all.deb ...
2026-12-23T04:40:05.6021397Z Unpacking poppler-data (0.4.12-1build1) ...
2026-12-23T04:40:05.7150052Z Selecting previously unselected package libgpgmepp7:amd64.
2026-12-23T04:40:05.7290070Z Preparing to unpack .../libgpgmepp7_2.0.0-2_amd64v3.deb ...
2026-12-23T04:40:05.7307778Z Unpacking libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:40:05.7572176Z Selecting previously unselected package libpoppler156:amd64.
2026-12-23T04:40:05.7707989Z Preparing to unpack .../libpoppler156_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:40:05.7717109Z Unpacking libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:40:05.8110163Z Selecting previously unselected package poppler-utils.
2026-12-23T04:40:05.8252356Z Preparing to unpack .../poppler-utils_26.01.0-2ubuntu0.3_amd64v3.deb ...
2026-12-23T04:40:05.8262556Z Unpacking poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:40:05.8774149Z Setting up libgpgmepp7:amd64 (2.0.0-2) ...
2026-12-23T04:40:05.8801626Z Setting up poppler-data (0.4.12-1build1) ...
2026-12-23T04:40:05.8874423Z Setting up libpoppler156:amd64 (26.01.0-2ubuntu0.3) ...
2026-12-23T04:40:05.8894736Z Setting up poppler-utils (26.01.0-2ubuntu0.3) ...
2026-12-23T04:40:05.8918514Z Processing triggers for libc-bin (2.43-2ubuntu2.8) ...
2026-12-23T04:40:05.9045951Z Processing triggers for man-db (2.13.1-1build1) ...
2026-12-23T04:40:05.9063246Z Not building database; man-db/auto-update is not 'true'.
2026-12-23T04:40:05.9075184Z Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
2026-12-23T04:40:06.4821141Z 
2026-12-23T04:40:06.4821842Z Running kernel seems to be up-to-date.
2026-12-23T04:40:06.4822246Z 
2026-12-23T04:40:06.4822437Z Restarting services...
2026-12-23T04:40:06.4908108Z 
2026-12-23T04:40:06.4908670Z Service restarts being deferred:
2026-12-23T04:40:06.4909295Z  systemctl restart hosted-compute-agent.service
2026-12-23T04:40:06.4909724Z 
2026-12-23T04:40:06.4910486Z No containers need to be restarted.
2026-12-23T04:40:06.4910682Z 
2026-12-23T04:40:06.4910896Z No user sessions are running outdated binaries.
2026-12-23T04:40:06.4911313Z 
2026-12-23T04:40:06.4911999Z No VM guests are running outdated hypervisor (qemu) binaries on this host.
2026-12-23T04:40:07.4682672Z ##[group]Run node --test scripts/check-competitive-dashboard-browser.test.mjs
2026-12-23T04:40:07.4683288Z [36;1mnode --test scripts/check-competitive-dashboard-browser.test.mjs[0m
2026-12-23T04:40:07.4719407Z shell: /usr/bin/bash -e {0}
2026-12-23T04:40:07.4719655Z env:
2026-12-23T04:40:07.4719927Z   QA_SYNTHETIC_PDF_ARTIFACT: /tmp/competitive-financial.pdf
2026-12-23T04:40:07.4720274Z ##[endgroup]
2026-12-23T04:40:07.5174422Z TAP version 13
2026-12-23T04:40:08.3170719Z # Subtest: Chromium renders approved coverage
2026-12-23T04:40:08.3177505Z ok 1 - Chromium renders approved coverage
2026-12-23T04:40:08.3179188Z   ---
2026-12-23T04:40:08.3179610Z   duration_ms: 344.357546
2026-12-23T04:40:08.3180070Z   type: 'test'
2026-12-23T04:40:08.3180450Z   ...
2026-12-23T04:40:08.6469525Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:40:08.6470035Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:40:08.6470338Z   ---
2026-12-23T04:40:08.6470760Z   duration_ms: 251.987521
2026-12-23T04:40:08.6471140Z   type: 'test'
2026-12-23T04:40:08.6471441Z   ...
2026-12-23T04:40:08.6471880Z # Subtest: financial report rejects foreign site
2026-12-23T04:40:08.6472508Z ok 3 - financial report rejects foreign site
2026-12-23T04:40:08.6472985Z   ---
2026-12-23T04:40:08.6473286Z   duration_ms: 38.810218
2026-12-23T04:40:08.6473932Z   type: 'test'
2026-12-23T04:40:08.6474241Z   ...
2026-12-23T04:40:10.5868806Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T04:40:10.5870124Z ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T04:40:10.5870962Z   ---
2026-12-23T04:40:10.5871487Z   duration_ms: 957.064539
2026-12-23T04:40:10.5872087Z   type: 'test'
2026-12-23T04:40:10.5872592Z   ...
2026-12-23T04:40:10.5873826Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:40:10.5875491Z ok 5 - client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:40:10.5876561Z   ---
2026-12-23T04:40:10.5877123Z   duration_ms: 1060.230662
2026-12-23T04:40:10.5877690Z   type: 'test'
2026-12-23T04:40:10.5878864Z   ...
2026-12-23T04:40:10.6086950Z 1..5
2026-12-23T04:40:10.6087341Z # tests 5
2026-12-23T04:40:10.6087703Z # suites 0
2026-12-23T04:40:10.6088054Z # pass 5
2026-12-23T04:40:10.6088398Z # fail 0
2026-12-23T04:40:10.6088992Z # cancelled 0
2026-12-23T04:40:10.6089560Z # skipped 0
2026-12-23T04:40:10.6090165Z # todo 0
2026-12-23T04:40:10.6090768Z # duration_ms 3103.01631
2026-12-23T04:40:10.6211394Z ##[group]Run actions/upload-artifact@v4
2026-12-23T04:40:10.6211691Z with:
2026-12-23T04:40:10.6211911Z   name: synthetic-financial-visual-proof
2026-12-23T04:40:10.6212215Z   path: /tmp/competitive-financial*
2026-12-23T04:40:10.6212476Z   retention-days: 1
2026-12-23T04:40:10.6212692Z   if-no-files-found: error
2026-12-23T04:40:10.6212921Z   compression-level: 6
2026-12-23T04:40:10.6213134Z   overwrite: false
2026-12-23T04:40:10.6213346Z   include-hidden-files: false
2026-12-23T04:40:10.6213837Z ##[endgroup]
2026-12-23T04:40:10.7970880Z (node:3672) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:40:10.7972843Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:40:10.8094729Z With the provided path, there will be 2 files uploaded
2026-12-23T04:40:10.8096506Z Artifact name is valid!
2026-12-23T04:40:10.8097226Z Root directory input is valid!
2026-12-23T04:40:11.2196015Z Beginning upload of artifact content to blob storage
2026-12-23T04:40:11.2463714Z (node:3672) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
2026-12-23T04:40:11.7140794Z Uploaded bytes 144880
2026-12-23T04:40:11.7934837Z Finished uploading artifact content to blob storage!
2026-12-23T04:40:11.7936449Z SHA256 digest of uploaded artifact zip is bf49d71695679c96c58589508126eb8da54c34269c8d514a550a80d63ca4ff65
2026-12-23T04:40:11.7937654Z Finalizing artifact upload
2026-12-23T04:40:12.1804879Z Artifact synthetic-financial-visual-proof.zip successfully finalized. Artifact ID 17627991936
2026-12-23T04:40:12.1807242Z Artifact synthetic-financial-visual-proof has been successfully uploaded! Final size is 144880 bytes. Artifact ID is 17627991936
2026-12-23T04:40:12.1813311Z Artifact download URL: https://github.com/babis96/QA-Workstation-/actions/runs/51248924918/artifacts/17627991936
2026-12-23T04:40:12.1953429Z ##[group]Run node --test scripts/check-competitive-discovery-live.test.mjs
2026-12-23T04:40:12.1954299Z [36;1mnode --test scripts/check-competitive-discovery-live.test.mjs[0m
2026-12-23T04:40:12.1990591Z shell: /usr/bin/bash -e {0}
2026-12-23T04:40:12.1990855Z ##[endgroup]
2026-12-23T04:40:12.2463983Z TAP version 13
2026-12-23T04:40:12.6845909Z # (node:3691) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:40:12.6848516Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:40:14.6101240Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:40:14.6108758Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:40:14.6109474Z   ---
2026-12-23T04:40:14.6109846Z   duration_ms: 1922.963312
2026-12-23T04:40:14.6110239Z   type: 'test'
2026-12-23T04:40:14.6124729Z   ...
2026-12-23T04:40:16.5379872Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:40:16.5381410Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T04:40:16.5384393Z   ---
2026-12-23T04:40:16.5384795Z   duration_ms: 1925.120599
2026-12-23T04:40:16.5385248Z   type: 'test'
2026-12-23T04:40:16.5385629Z   ...
2026-12-23T04:40:16.7117942Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T04:40:16.7120167Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T04:40:16.7120523Z   ---
2026-12-23T04:40:16.7120743Z   duration_ms: 181.094724
2026-12-23T04:40:16.7120995Z   type: 'test'
2026-12-23T04:40:16.7121796Z   ...
2026-12-23T04:40:16.8535681Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T04:40:16.8538859Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T04:40:16.8539421Z   ---
2026-12-23T04:40:16.8539799Z   duration_ms: 141.430085
2026-12-23T04:40:16.8540233Z   type: 'test'
2026-12-23T04:40:16.8540592Z   ...
2026-12-23T04:40:16.9924962Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T04:40:16.9925848Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T04:40:16.9926393Z   ---
2026-12-23T04:40:16.9926677Z   duration_ms: 138.834603
2026-12-23T04:40:16.9926938Z   type: 'test'
2026-12-23T04:40:16.9927145Z   ...
2026-12-23T04:40:17.1327340Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T04:40:17.1328219Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T04:40:17.1330149Z   ---
2026-12-23T04:40:17.1330406Z   duration_ms: 140.244072
2026-12-23T04:40:17.1330706Z   type: 'test'
2026-12-23T04:40:17.1330928Z   ...
2026-12-23T04:40:17.2745466Z # Subtest: Chromium adapter generic unknown
2026-12-23T04:40:17.2747660Z ok 7 - Chromium adapter generic unknown
2026-12-23T04:40:17.2748460Z   ---
2026-12-23T04:40:17.2749020Z   duration_ms: 140.662983
2026-12-23T04:40:17.2749598Z   type: 'test'
2026-12-23T04:40:17.2750121Z   ...
2026-12-23T04:40:17.4096034Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T04:40:17.4097610Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T04:40:17.4098287Z   ---
2026-12-23T04:40:17.4098866Z   duration_ms: 135.682651
2026-12-23T04:40:17.4099475Z   type: 'test'
2026-12-23T04:40:17.4099856Z   ...
2026-12-23T04:40:17.5848163Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T04:40:17.5849181Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T04:40:17.5849828Z   ---
2026-12-23T04:40:17.5850229Z   duration_ms: 175.373291
2026-12-23T04:40:17.5850664Z   type: 'test'
2026-12-23T04:40:17.5851032Z   ...
2026-12-23T04:40:17.7555272Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T04:40:17.7556615Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T04:40:17.7557485Z   ---
2026-12-23T04:40:17.7557969Z   duration_ms: 170.579367
2026-12-23T04:40:17.7558537Z   type: 'test'
2026-12-23T04:40:17.7559000Z   ...
2026-12-23T04:40:17.9277866Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T04:40:17.9278573Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T04:40:17.9279116Z   ---
2026-12-23T04:40:17.9279528Z   duration_ms: 171.938024
2026-12-23T04:40:17.9279964Z   type: 'test'
2026-12-23T04:40:17.9280193Z   ...
2026-12-23T04:40:18.0973018Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T04:40:18.0974245Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T04:40:18.0974884Z   ---
2026-12-23T04:40:18.0975232Z   duration_ms: 169.257154
2026-12-23T04:40:18.0975626Z   type: 'test'
2026-12-23T04:40:18.0975940Z   ...
2026-12-23T04:40:18.2827890Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T04:40:18.2836674Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T04:40:18.2837476Z   ---
2026-12-23T04:40:18.2838070Z   duration_ms: 180.190468
2026-12-23T04:40:18.2838825Z   type: 'test'
2026-12-23T04:40:18.2839521Z   ...
2026-12-23T04:40:18.2841130Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T04:40:18.2842498Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T04:40:18.2843429Z   ---
2026-12-23T04:40:18.2854526Z   duration_ms: 0.716948
2026-12-23T04:40:18.2855249Z   type: 'test'
2026-12-23T04:40:18.2855886Z   ...
2026-12-23T04:40:18.2856857Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T04:40:18.2871168Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T04:40:18.2871867Z   ---
2026-12-23T04:40:18.2872229Z   duration_ms: 0.181549
2026-12-23T04:40:18.2873148Z   type: 'test'
2026-12-23T04:40:18.2873738Z   ...
2026-12-23T04:40:18.2874406Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T04:40:18.2875056Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T04:40:18.2875415Z   ---
2026-12-23T04:40:18.2875736Z   duration_ms: 0.17691
2026-12-23T04:40:18.2876155Z   type: 'test'
2026-12-23T04:40:18.2876502Z   ...
2026-12-23T04:40:18.2877295Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T04:40:18.2878421Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T04:40:18.2879081Z   ---
2026-12-23T04:40:18.2879424Z   duration_ms: 0.656094
2026-12-23T04:40:18.2879836Z   type: 'test'
2026-12-23T04:40:18.2880192Z   ...
2026-12-23T04:40:18.2880893Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T04:40:18.2881868Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T04:40:18.2882531Z   ---
2026-12-23T04:40:18.2882872Z   duration_ms: 0.128169
2026-12-23T04:40:18.2883266Z   type: 'test'
2026-12-23T04:40:18.2883947Z   ...
2026-12-23T04:40:18.2884583Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T04:40:18.2885470Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T04:40:18.2886058Z   ---
2026-12-23T04:40:18.2886389Z   duration_ms: 0.174615
2026-12-23T04:40:18.2886774Z   type: 'test'
2026-12-23T04:40:18.2887114Z   ...
2026-12-23T04:40:20.8779667Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:40:20.8781597Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:40:20.8782888Z   ---
2026-12-23T04:40:20.8783723Z   duration_ms: 2594.596382
2026-12-23T04:40:20.8784036Z   type: 'test'
2026-12-23T04:40:20.8784263Z   ...
2026-12-23T04:40:23.3562643Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:40:23.3564772Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:40:23.3565826Z   ---
2026-12-23T04:40:23.3566375Z   duration_ms: 2478.359097
2026-12-23T04:40:23.3566801Z   type: 'test'
2026-12-23T04:40:23.3567140Z   ...
2026-12-23T04:40:23.3567785Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T04:40:23.3569019Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T04:40:23.3569655Z   ---
2026-12-23T04:40:23.3570013Z   duration_ms: 0.698713
2026-12-23T04:40:23.3570404Z   type: 'test'
2026-12-23T04:40:23.3570738Z   ...
2026-12-23T04:40:25.8402087Z # Subtest: functional guarded platform fixture generic
2026-12-23T04:40:25.8403948Z ok 23 - functional guarded platform fixture generic
2026-12-23T04:40:25.8404620Z   ---
2026-12-23T04:40:25.8405025Z   duration_ms: 2483.66787
2026-12-23T04:40:25.8405510Z   type: 'test'
2026-12-23T04:40:25.8405907Z   ...
2026-12-23T04:40:28.3055773Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T04:40:28.3058102Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T04:40:28.3058907Z   ---
2026-12-23T04:40:28.3059430Z   duration_ms: 2465.388479
2026-12-23T04:40:28.3059972Z   type: 'test'
2026-12-23T04:40:28.3060439Z   ...
2026-12-23T04:40:30.7972923Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T04:40:30.7974333Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T04:40:30.7974745Z   ---
2026-12-23T04:40:30.7974998Z   duration_ms: 2490.894886
2026-12-23T04:40:30.7975291Z   type: 'test'
2026-12-23T04:40:30.7975524Z   ...
2026-12-23T04:40:33.2832518Z # Subtest: functional guarded platform fixture Magento
2026-12-23T04:40:33.2833891Z ok 26 - functional guarded platform fixture Magento
2026-12-23T04:40:33.2835393Z   ---
2026-12-23T04:40:33.2835876Z   duration_ms: 2486.691404
2026-12-23T04:40:33.2836303Z   type: 'test'
2026-12-23T04:40:33.2836644Z   ...
2026-12-23T04:40:35.7551712Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T04:40:35.7553885Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T04:40:35.7572602Z   ---
2026-12-23T04:40:35.7572862Z   duration_ms: 2466.181856
2026-12-23T04:40:35.7573130Z   type: 'test'
2026-12-23T04:40:35.7573685Z   ...
2026-12-23T04:40:35.7576761Z # Subtest: financial threshold boundaries after discount
2026-12-23T04:40:35.7597975Z ok 28 - financial threshold boundaries after discount
2026-12-23T04:40:35.7604516Z   ---
2026-12-23T04:40:35.7604910Z   duration_ms: 0.642308
2026-12-23T04:40:35.7605307Z   type: 'test'
2026-12-23T04:40:35.7605643Z   ...
2026-12-23T04:40:35.7606373Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:40:35.7607343Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:40:35.7607947Z   ---
2026-12-23T04:40:35.7608277Z   duration_ms: 0.34864
2026-12-23T04:40:35.7608518Z   type: 'test'
2026-12-23T04:40:35.7608727Z   ...
2026-12-23T04:40:35.7609114Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T04:40:35.7609658Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T04:40:35.7610001Z   ---
2026-12-23T04:40:35.7610274Z   duration_ms: 0.319827
2026-12-23T04:40:35.7610543Z   type: 'test'
2026-12-23T04:40:35.7610791Z   ...
2026-12-23T04:40:35.7611354Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T04:40:35.7612764Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T04:40:35.7613873Z   ---
2026-12-23T04:40:35.7614445Z   duration_ms: 0.173193
2026-12-23T04:40:35.7615093Z   type: 'test'
2026-12-23T04:40:35.7615602Z   ...
2026-12-23T04:40:35.9970530Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:40:35.9972627Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:40:35.9973291Z   ---
2026-12-23T04:40:35.9973739Z   duration_ms: 249.193038
2026-12-23T04:40:35.9974058Z   type: 'test'
2026-12-23T04:40:36.0164247Z   ...
2026-12-23T04:40:36.0164688Z 1..32
2026-12-23T04:40:36.0165057Z # tests 32
2026-12-23T04:40:36.0165421Z # suites 0
2026-12-23T04:40:36.0165802Z # pass 32
2026-12-23T04:40:36.0166164Z # fail 0
2026-12-23T04:40:36.0166535Z # cancelled 0
2026-12-23T04:40:36.0167035Z # skipped 0
2026-12-23T04:40:36.0167688Z # todo 0
2026-12-23T04:40:36.0168649Z # duration_ms 23781.769311
2026-12-23T04:40:36.0272714Z ##[group]Run node --test tests/qbe-payment-plan.test.mjs
2026-12-23T04:40:36.0273190Z [36;1mnode --test tests/qbe-payment-plan.test.mjs[0m
2026-12-23T04:40:36.0312223Z shell: /usr/bin/bash -e {0}
2026-12-23T04:40:36.0312491Z ##[endgroup]
2026-12-23T04:40:36.0776736Z TAP version 13
2026-12-23T04:40:36.5324086Z # (node:5775) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:40:36.5325808Z # (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:40:36.5445743Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T04:40:36.5452966Z ok 1 - planned payment fixture completes exactly once without real payment
2026-12-23T04:40:36.5454200Z   ---
2026-12-23T04:40:36.5454760Z   duration_ms: 10.785421
2026-12-23T04:40:36.5455387Z   type: 'test'
2026-12-23T04:40:36.5455907Z   ...
2026-12-23T04:40:36.5459315Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:40:36.5461177Z ok 2 - payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:40:36.5462462Z   ---
2026-12-23T04:40:36.5462852Z   duration_ms: 1.264991
2026-12-23T04:40:36.5463294Z   type: 'test'
2026-12-23T04:40:36.5463923Z   ...
2026-12-23T04:40:36.5465405Z # Subtest: timeout before commit permits safe retry
2026-12-23T04:40:36.5467776Z ok 3 - timeout before commit permits safe retry
2026-12-23T04:40:36.5468401Z   ---
2026-12-23T04:40:36.5468791Z   duration_ms: 0.955602
2026-12-23T04:40:36.5469219Z   type: 'test'
2026-12-23T04:40:36.5469588Z   ...
2026-12-23T04:40:36.5470935Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T04:40:36.5472239Z ok 4 - timeout after commit recovers without duplicate order
2026-12-23T04:40:36.5472925Z   ---
2026-12-23T04:40:36.5473312Z   duration_ms: 0.159478
2026-12-23T04:40:36.5474106Z   type: 'test'
2026-12-23T04:40:36.5474488Z   ...
2026-12-23T04:40:36.5475152Z # Subtest: decline and cancellation never create orders
2026-12-23T04:40:36.5478404Z ok 5 - decline and cancellation never create orders
2026-12-23T04:40:36.5479047Z   ---
2026-12-23T04:40:36.5479574Z   duration_ms: 0.301202
2026-12-23T04:40:36.5480133Z   type: 'test'
2026-12-23T04:40:36.5480647Z   ...
2026-12-23T04:40:36.5481520Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:40:36.5484368Z ok 6 - lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:40:36.5485057Z   ---
2026-12-23T04:40:36.5485403Z   duration_ms: 7.675659
2026-12-23T04:40:36.5485779Z   type: 'test'
2026-12-23T04:40:36.5486135Z   ...
2026-12-23T04:40:37.0983845Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:40:37.0984992Z ok 7 - Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:40:37.0985827Z   ---
2026-12-23T04:40:37.0986301Z   duration_ms: 958.923528
2026-12-23T04:40:37.0986852Z   type: 'test'
2026-12-23T04:40:37.0987290Z   ...
2026-12-23T04:40:37.1200742Z 1..7
2026-12-23T04:40:37.1201168Z # tests 7
2026-12-23T04:40:37.1201523Z # suites 0
2026-12-23T04:40:37.1201882Z # pass 7
2026-12-23T04:40:37.1202474Z # fail 0
2026-12-23T04:40:37.1202979Z # cancelled 0
2026-12-23T04:40:37.1203762Z # skipped 0
2026-12-23T04:40:37.1204475Z # todo 0
2026-12-23T04:40:37.1205125Z # duration_ms 1054.398015
2026-12-23T04:40:37.1305440Z ##[group]Run node scripts/check-sandbox.mjs
2026-12-23T04:40:37.1306102Z [36;1mnode scripts/check-sandbox.mjs[0m
2026-12-23T04:40:37.1360960Z shell: /usr/bin/bash -e {0}
2026-12-23T04:40:37.1361490Z ##[endgroup]
2026-12-23T04:40:37.2017801Z (node:5856) ExperimentalWarning: SQLite is an experimental feature and might change at any time
2026-12-23T04:40:37.2018877Z (Use `node --trace-warnings ...` to show where the warning was created)
2026-12-23T04:40:38.0617190Z 
2026-12-23T04:40:38.0618067Z Running 16 tests using 2 workers
2026-12-23T04:40:38.0618894Z 
2026-12-23T04:40:38.6134289Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (64ms)
2026-12-23T04:40:38.6227187Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (63ms)
2026-12-23T04:40:38.6510547Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (29ms)
2026-12-23T04:40:38.6680922Z   ✓   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (32ms)
2026-12-23T04:40:38.6906172Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (25ms)
2026-12-23T04:40:38.6968510Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (20ms)
2026-12-23T04:40:38.7132750Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (15ms)
2026-12-23T04:40:38.7265032Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (17ms)
2026-12-23T04:40:38.7346381Z   ✓   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (16ms)
2026-12-23T04:40:39.2687123Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (420ms)
2026-12-23T04:40:39.3356806Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (498ms)
2026-12-23T04:40:39.6691992Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (387ms)
2026-12-23T04:40:39.7971013Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (449ms)
2026-12-23T04:40:40.1114775Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (435ms)
2026-12-23T04:40:40.2699833Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (462ms)
2026-12-23T04:40:40.4225934Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (306ms)
2026-12-23T04:40:40.4832996Z 
2026-12-23T04:40:40.4837901Z   16 passed (2.6s)
2026-12-23T04:40:41.0774369Z 
2026-12-23T04:40:41.0791619Z Running 16 tests using 2 workers
2026-12-23T04:40:41.0792695Z 
2026-12-23T04:40:41.6734882Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (61ms)
2026-12-23T04:40:41.7059397Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (21ms)
2026-12-23T04:40:41.7204459Z   ✘   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (71ms)
2026-12-23T04:40:41.7854658Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (39ms)
2026-12-23T04:40:42.3096860Z   ✘   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (63ms)
2026-12-23T04:40:42.3985538Z   ✘   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (66ms)
2026-12-23T04:40:42.8816225Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (49ms)
2026-12-23T04:40:42.9521018Z   ✘   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (42ms)
2026-12-23T04:40:43.0335782Z   ✘   9 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (63ms)
2026-12-23T04:40:44.0721861Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (532ms)
2026-12-23T04:40:44.2455714Z   ✓  11 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (540ms)
2026-12-23T04:40:44.4839408Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (396ms)
2026-12-23T04:40:44.8710492Z   ✘  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (553ms)
2026-12-23T04:40:44.8848304Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (392ms)
2026-12-23T04:40:45.2889960Z   ✘  15 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (341ms)
2026-12-23T04:40:45.9503349Z   ✓  16 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (439ms)
2026-12-23T04:40:46.0186101Z 
2026-12-23T04:40:46.0191229Z 
2026-12-23T04:40:46.0199774Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ────────────────────
2026-12-23T04:40:46.0200451Z 
2026-12-23T04:40:46.0200657Z     Error: API-TYPE price
2026-12-23T04:40:46.0200849Z 
2026-12-23T04:40:46.0201118Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:40:46.0201433Z 
2026-12-23T04:40:46.0201549Z     Expected: "number"
2026-12-23T04:40:46.0201839Z     Received: "string"
2026-12-23T04:40:46.0202034Z 
2026-12-23T04:40:46.0202307Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:40:46.0202926Z       38 |             const value=field(body,check.path);
2026-12-23T04:40:46.0204202Z     > 39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:40:46.0205344Z          |                                                                                                                                            ^
2026-12-23T04:40:46.0206304Z       40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:40:46.0206981Z       41 |           }
2026-12-23T04:40:46.0207259Z       42 |         }
2026-12-23T04:40:46.0207929Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-57FdKJ/tests/api.spec.ts:39:140
2026-12-23T04:40:46.0208466Z 
2026-12-23T04:40:46.0208600Z     Error: API-VALUE price
2026-12-23T04:40:46.0208806Z 
2026-12-23T04:40:46.0209281Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:40:46.0209595Z 
2026-12-23T04:40:46.0209714Z     Expected: 1200
2026-12-23T04:40:46.0210054Z     Received: "1200"
2026-12-23T04:40:46.0210345Z 
2026-12-23T04:40:46.0210680Z       38 |             const value=field(body,check.path);
2026-12-23T04:40:46.0212318Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:40:46.0214412Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:40:46.0215607Z          |                                                                                             ^
2026-12-23T04:40:46.0216225Z       41 |           }
2026-12-23T04:40:46.0216601Z       42 |         }
2026-12-23T04:40:46.0218000Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:40:46.0219177Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-57FdKJ/tests/api.spec.ts:40:93
2026-12-23T04:40:46.0219612Z 
2026-12-23T04:40:46.0220553Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/error-context.md
2026-12-23T04:40:46.0221039Z 
2026-12-23T04:40:46.0221479Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:40:46.0222179Z     test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:40:46.0222587Z     Usage:
2026-12-23T04:40:46.0222698Z 
2026-12-23T04:40:46.0223683Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-product-desktop/trace.zip
2026-12-23T04:40:46.0224493Z 
2026-12-23T04:40:46.0225133Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:40:46.0225661Z 
2026-12-23T04:40:46.0226313Z   2) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:40:46.0226718Z 
2026-12-23T04:40:46.0226863Z     Error: API-CONTENT-TYPE
2026-12-23T04:40:46.0227080Z 
2026-12-23T04:40:46.0227265Z     expect(received).toMatch(expected)
2026-12-23T04:40:46.0227483Z 
2026-12-23T04:40:46.0227705Z     Expected pattern: /^application\/(?:[\w.+-]+\+)?json$/i
2026-12-23T04:40:46.0228255Z     Received string:  "application/json-seq"
2026-12-23T04:40:46.0228468Z 
2026-12-23T04:40:46.0228637Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:40:46.0229123Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:40:46.0229795Z     > 34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:40:46.0230317Z          |                                                 ^
2026-12-23T04:40:46.0231011Z       35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:40:46.0231677Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:40:46.0232211Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:40:46.0232789Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-57FdKJ/tests/api.spec.ts:34:49
2026-12-23T04:40:46.0233212Z 
2026-12-23T04:40:46.0233953Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:40:46.0234381Z 
2026-12-23T04:40:46.0234829Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:40:46.0235517Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:40:46.0235936Z     Usage:
2026-12-23T04:40:46.0236047Z 
2026-12-23T04:40:46.0236547Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:40:46.0236998Z 
2026-12-23T04:40:46.0237344Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:40:46.0237636Z 
2026-12-23T04:40:46.0238085Z   3) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ─────────────────────
2026-12-23T04:40:46.0238451Z 
2026-12-23T04:40:46.0238593Z     Error: API-HEADER X-Stock-Version
2026-12-23T04:40:46.0238779Z 
2026-12-23T04:40:46.0238946Z     expect(received).toContain(expected) // indexOf
2026-12-23T04:40:46.0239177Z 
2026-12-23T04:40:46.0239286Z     Expected substring: "v2"
2026-12-23T04:40:46.0239546Z     Received string:    "v1"
2026-12-23T04:40:46.0239704Z 
2026-12-23T04:40:46.0239998Z       27 |         const headers = r.headers();
2026-12-23T04:40:46.0240443Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:40:46.0240980Z     > 29 |           expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
2026-12-23T04:40:46.0241485Z          |                                                                    ^
2026-12-23T04:40:46.0241803Z       30 |         }
2026-12-23T04:40:46.0242231Z       31 |         if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
2026-12-23T04:40:46.0242735Z       32 |         if (c.json?.length || c.fields?.length) {
2026-12-23T04:40:46.0243320Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-57FdKJ/tests/api.spec.ts:29:68
2026-12-23T04:40:46.0243953Z 
2026-12-23T04:40:46.0244657Z     Error Context: test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/error-context.md
2026-12-23T04:40:46.0245335Z 
2026-12-23T04:40:46.0246018Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:40:46.0247223Z     test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:40:46.0247910Z     Usage:
2026-12-23T04:40:46.0248108Z 
2026-12-23T04:40:46.0248864Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-HEAD-api-stock-desktop/trace.zip
2026-12-23T04:40:46.0249570Z 
2026-12-23T04:40:46.0250172Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:40:46.0250668Z 
2026-12-23T04:40:46.0251326Z   4) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ──────────────────────
2026-12-23T04:40:46.0251928Z 
2026-12-23T04:40:46.0252081Z     Error: API-STATUS
2026-12-23T04:40:46.0252312Z 
2026-12-23T04:40:46.0252608Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:40:46.0253008Z 
2026-12-23T04:40:46.0253151Z     Expected: 204
2026-12-23T04:40:46.0253677Z     Received: 200
2026-12-23T04:40:46.0253894Z 
2026-12-23T04:40:46.0254247Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:40:46.0254735Z       24 |         }
2026-12-23T04:40:46.0255291Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:40:46.0256258Z          |                                          ^
2026-12-23T04:40:46.0257271Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:40:46.0258147Z       27 |         const headers = r.headers();
2026-12-23T04:40:46.0258826Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:40:46.0259870Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-57FdKJ/tests/api.spec.ts:25:42
2026-12-23T04:40:46.0260574Z 
2026-12-23T04:40:46.0261275Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/error-context.md
2026-12-23T04:40:46.0261951Z 
2026-12-23T04:40:46.0262652Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:40:46.0263869Z     test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:40:46.0264523Z     Usage:
2026-12-23T04:40:46.0264695Z 
2026-12-23T04:40:46.0265434Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-empty-desktop/trace.zip
2026-12-23T04:40:46.0266074Z 
2026-12-23T04:40:46.0266628Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:40:46.0267090Z 
2026-12-23T04:40:46.0267711Z   5) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ───────────────────
2026-12-23T04:40:46.0268271Z 
2026-12-23T04:40:46.0268429Z     Error: API-JSON-PARSE
2026-12-23T04:40:46.0268670Z 
2026-12-23T04:40:46.0269083Z       33 |           const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
2026-12-23T04:40:46.0270343Z       34 |           expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
2026-12-23T04:40:46.0271401Z     > 35 |           const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
2026-12-23T04:40:46.0272170Z          |                                                           ^
2026-12-23T04:40:46.0273025Z       36 |           for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
2026-12-23T04:40:46.0274022Z       37 |           for (const check of c.fields ?? []) {
2026-12-23T04:40:46.0274628Z       38 |             const value=field(body,check.path);
2026-12-23T04:40:46.0275559Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-57FdKJ/tests/api.spec.ts:35:59
2026-12-23T04:40:46.0276817Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-57FdKJ/tests/api.spec.ts:35:24
2026-12-23T04:40:46.0277527Z 
2026-12-23T04:40:46.0278266Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/error-context.md
2026-12-23T04:40:46.0278915Z 
2026-12-23T04:40:46.0279558Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:40:46.0280755Z     test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:40:46.0281656Z     Usage:
2026-12-23T04:40:46.0281838Z 
2026-12-23T04:40:46.0282562Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-document-desktop/trace.zip
2026-12-23T04:40:46.0283246Z 
2026-12-23T04:40:46.0284016Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:40:46.0284538Z 
2026-12-23T04:40:46.0285215Z   6) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ───────────────
2026-12-23T04:40:46.0285796Z 
2026-12-23T04:40:46.0285942Z     Error: API-STATUS
2026-12-23T04:40:46.0286153Z 
2026-12-23T04:40:46.0286438Z     expect(received).toBe(expected) // Object.is equality
2026-12-23T04:40:46.0286844Z 
2026-12-23T04:40:46.0286981Z     Expected: 404
2026-12-23T04:40:46.0287315Z     Received: 403
2026-12-23T04:40:46.0287499Z 
2026-12-23T04:40:46.0287843Z       23 |           test.skip(true, 'μπλοκαρίστηκε');
2026-12-23T04:40:46.0288334Z       24 |         }
2026-12-23T04:40:46.0288892Z     > 25 |         expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
2026-12-23T04:40:46.0289554Z          |                                          ^
2026-12-23T04:40:46.0290552Z       26 |         expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
2026-12-23T04:40:46.0291373Z       27 |         const headers = r.headers();
2026-12-23T04:40:46.0292005Z       28 |         for (const [k,v] of Object.entries(c.headers ?? {})) {
2026-12-23T04:40:46.0292978Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-57FdKJ/tests/api.spec.ts:25:42
2026-12-23T04:40:46.0293777Z 
2026-12-23T04:40:46.0294696Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/error-context.md
2026-12-23T04:40:46.0295421Z 
2026-12-23T04:40:46.0296116Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:40:46.0297312Z     test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:40:46.0298040Z     Usage:
2026-12-23T04:40:46.0298227Z 
2026-12-23T04:40:46.0299035Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-discontinued-desktop/trace.zip
2026-12-23T04:40:46.0299743Z 
2026-12-23T04:40:46.0300315Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:40:46.0300784Z 
2026-12-23T04:40:46.0301456Z   7) [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ───────────
2026-12-23T04:40:46.0302152Z 
2026-12-23T04:40:46.0302366Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T04:40:46.0302643Z 
2026-12-23T04:40:46.0302893Z     expect(received).toHaveLength(expected)
2026-12-23T04:40:46.0303234Z 
2026-12-23T04:40:46.0303386Z     Expected length: 1
2026-12-23T04:40:46.0303928Z     Received length: 2
2026-12-23T04:40:46.0304669Z     Received array:  [{"amount": 1200, "currency": "EUR"}, {"amount": 1200, "currency": "EUR"}]
2026-12-23T04:40:46.0305294Z 
2026-12-23T04:40:46.0305521Z       40 |         const body=await r.json();
2026-12-23T04:40:46.0306219Z       41 |         const paid=outcome==='success'||outcome==='duplicate';
2026-12-23T04:40:46.0307086Z     > 42 |         expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
2026-12-23T04:40:46.0307818Z          |                                                   ^
2026-12-23T04:40:46.0308956Z       43 |         if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
2026-12-23T04:40:46.0309960Z       44 |       });
2026-12-23T04:40:46.0310302Z       45 |     }
2026-12-23T04:40:46.0311146Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-57FdKJ/tests/sandbox.spec.ts:42:51
2026-12-23T04:40:46.0311847Z 
2026-12-23T04:40:46.0312517Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:40:46.0314117Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T04:40:46.0315330Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:40:46.0315811Z 
2026-12-23T04:40:46.0316442Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:40:46.0317591Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/video.webm
2026-12-23T04:40:46.0318745Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:40:46.0319220Z 
2026-12-23T04:40:46.0320153Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/error-context.md
2026-12-23T04:40:46.0320914Z 
2026-12-23T04:40:46.0321584Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:40:46.0322728Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:40:46.0323453Z     Usage:
2026-12-23T04:40:46.0323768Z 
2026-12-23T04:40:46.0324597Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/trace.zip
2026-12-23T04:40:46.0325354Z 
2026-12-23T04:40:46.0325913Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:40:46.0326385Z 
2026-12-23T04:40:46.0327045Z   8) [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ─────────────────
2026-12-23T04:40:46.0327643Z 
2026-12-23T04:40:46.0327832Z     Error: CRM-RECEIPT-MISSING
2026-12-23T04:40:46.0328098Z 
2026-12-23T04:40:46.0328391Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:40:46.0328752Z 
2026-12-23T04:40:46.0328899Z     - Expected  - 6
2026-12-23T04:40:46.0329237Z     + Received  + 1
2026-12-23T04:40:46.0329432Z 
2026-12-23T04:40:46.0329565Z     - Array [
2026-12-23T04:40:46.0329873Z     -   Object {
2026-12-23T04:40:46.0330280Z     -     "email": "qa@example.invalid",
2026-12-23T04:40:46.0330824Z     -     "message": "Synthetic QA fixture message",
2026-12-23T04:40:46.0331276Z     -   },
2026-12-23T04:40:46.0331575Z     - ]
2026-12-23T04:40:46.0331884Z     + Array []
2026-12-23T04:40:46.0332071Z 
2026-12-23T04:40:46.0332385Z       71 |       expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
2026-12-23T04:40:46.0332986Z       72 |       const body=await r.json();
2026-12-23T04:40:46.0334266Z     > 73 |       expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
2026-12-23T04:40:46.0335384Z          |                                                   ^
2026-12-23T04:40:46.0335876Z       74 |     });
2026-12-23T04:40:46.0336209Z       75 |   });
2026-12-23T04:40:46.0336526Z       76 | }
2026-12-23T04:40:46.0337297Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-57FdKJ/tests/sandbox.spec.ts:73:51
2026-12-23T04:40:46.0338159Z 
2026-12-23T04:40:46.0338820Z     attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
2026-12-23T04:40:46.0340005Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T04:40:46.0341220Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:40:46.0341717Z 
2026-12-23T04:40:46.0342379Z     attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
2026-12-23T04:40:46.0343660Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/video.webm
2026-12-23T04:40:46.0344867Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:40:46.0345340Z 
2026-12-23T04:40:46.0346045Z     Error Context: test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/error-context.md
2026-12-23T04:40:46.0346695Z 
2026-12-23T04:40:46.0347325Z     attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:40:46.0348437Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:40:46.0349113Z     Usage:
2026-12-23T04:40:46.0349294Z 
2026-12-23T04:40:46.0350078Z         npx playwright show-trace test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/trace.zip
2026-12-23T04:40:46.0350828Z 
2026-12-23T04:40:46.0351431Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:40:46.0351933Z 
2026-12-23T04:40:46.0352056Z   8 failed
2026-12-23T04:40:46.0352915Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product ─────────────────────
2026-12-23T04:40:46.0354501Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:40:46.0355723Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock ──────────────────────
2026-12-23T04:40:46.0356993Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty ───────────────────────
2026-12-23T04:40:46.0358258Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document ────────────────────
2026-12-23T04:40:46.0359513Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued ────────────────
2026-12-23T04:40:46.0360823Z     [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate ────────────
2026-12-23T04:40:46.0362084Z     [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT ──────────────────
2026-12-23T04:40:46.0362796Z   8 passed (5.0s)
2026-12-23T04:40:46.6227373Z 
2026-12-23T04:40:46.6235100Z Running 16 tests using 2 workers
2026-12-23T04:40:46.6235503Z 
2026-12-23T04:40:47.2166001Z   ✓   1 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/product (69ms)
2026-12-23T04:40:47.2545967Z   ✓   2 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/missing (67ms)
2026-12-23T04:40:47.2603265Z   ✓   3 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=1 (29ms)
2026-12-23T04:40:47.3031788Z   ✓   5 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › HEAD /api/stock (31ms)
2026-12-23T04:40:47.3328610Z   ✓   6 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/empty (13ms)
2026-12-23T04:40:47.3533427Z   ✘   4 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 (63ms)
2026-12-23T04:40:47.3615802Z   ✓   7 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/moved (23ms)
2026-12-23T04:40:47.3799269Z   ✓   8 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/discontinued (13ms)
2026-12-23T04:40:47.8758764Z   ✓   9 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-success (399ms)
2026-12-23T04:40:48.1160637Z   ✓  11 [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/document (53ms)
2026-12-23T04:40:48.2735750Z   ✓  10 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-declined (378ms)
2026-12-23T04:40:48.6600567Z   ✓  12 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-cancelled (437ms)
2026-12-23T04:40:48.7632842Z   ✓  13 [desktop] › tests/sandbox.spec.ts:25:7 › Sandbox Demo · sandbox › PAYMENT-duplicate (478ms)
2026-12-23T04:40:49.1626096Z   ✓  14 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-before (494ms)
2026-12-23T04:40:49.2107198Z   ✓  15 [desktop] › tests/sandbox.spec.ts:47:7 › Sandbox Demo · sandbox › PAYMENT-timeout-after (438ms)
2026-12-23T04:40:49.4563827Z   ✓  16 [desktop] › tests/sandbox.spec.ts:62:5 › Sandbox Demo · sandbox › CRM-RECEIPT (289ms)
2026-12-23T04:40:49.5208879Z 
2026-12-23T04:40:49.5213152Z 
2026-12-23T04:40:49.5221109Z   1) [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ────────────────
2026-12-23T04:40:49.5221967Z 
2026-12-23T04:40:49.5222184Z     Error: API-VALUE items
2026-12-23T04:40:49.5222484Z 
2026-12-23T04:40:49.5222824Z     expect(received).toEqual(expected) // deep equality
2026-12-23T04:40:49.5223179Z 
2026-12-23T04:40:49.5223319Z     - Expected  - 1
2026-12-23T04:40:49.5223824Z     + Received  + 1
2026-12-23T04:40:49.5223997Z 
2026-12-23T04:40:49.5224107Z       Array [
2026-12-23T04:40:49.5224378Z         Object {
2026-12-23T04:40:49.5224649Z           "page": 2,
2026-12-23T04:40:49.5225013Z     -     "sku": "T44",
2026-12-23T04:40:49.5225420Z     +     "sku": "T43",
2026-12-23T04:40:49.5225833Z         },
2026-12-23T04:40:49.5226082Z       ]
2026-12-23T04:40:49.5226223Z 
2026-12-23T04:40:49.5226442Z       38 |             const value=field(body,check.path);
2026-12-23T04:40:49.5227499Z       39 |             if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
2026-12-23T04:40:49.5228755Z     > 40 |             if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
2026-12-23T04:40:49.5229808Z          |                                                                                             ^
2026-12-23T04:40:49.5230265Z       41 |           }
2026-12-23T04:40:49.5230581Z       42 |         }
2026-12-23T04:40:49.5232128Z       43 |         testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
2026-12-23T04:40:49.5234469Z         at /home/runner/work/QA-Workstation-/QA-Workstation-/.qa-sandbox-57FdKJ/tests/api.spec.ts:40:93
2026-12-23T04:40:49.5235032Z 
2026-12-23T04:40:49.5235716Z     Error Context: test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/error-context.md
2026-12-23T04:40:49.5236401Z 
2026-12-23T04:40:49.5236939Z     attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
2026-12-23T04:40:49.5237861Z     test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:40:49.5238419Z     Usage:
2026-12-23T04:40:49.5238569Z 
2026-12-23T04:40:49.5239179Z         npx playwright show-trace test-results/api-Sandbox-Demo-·-api-GET-api-page-page-2-desktop/trace.zip
2026-12-23T04:40:49.5239774Z 
2026-12-23T04:40:49.5240228Z     ────────────────────────────────────────────────────────────────────────────────────────────────
2026-12-23T04:40:49.5240612Z 
2026-12-23T04:40:49.5240717Z   1 failed
2026-12-23T04:40:49.5241222Z     [desktop] › tests/api.spec.ts:13:7 › Sandbox Demo · api › GET /api/page?page=2 ─────────────────
2026-12-23T04:40:49.5241679Z   15 passed (2.9s)
2026-12-23T04:40:49.5393845Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T04:40:49.5539691Z ##[group]Run node --test scripts/check-competitive-triage.test.mjs
2026-12-23T04:40:49.5540214Z [36;1mnode --test scripts/check-competitive-triage.test.mjs[0m
2026-12-23T04:40:49.5577107Z shell: /usr/bin/bash -e {0}
2026-12-23T04:40:49.5577376Z ##[endgroup]
2026-12-23T04:40:49.6062595Z TAP version 13
2026-12-23T04:40:49.6471214Z # Subtest: PAYMENT-ORDER-COUNT
2026-12-23T04:40:49.6475590Z ok 1 - PAYMENT-ORDER-COUNT
2026-12-23T04:40:49.6476295Z   ---
2026-12-23T04:40:49.6476696Z   duration_ms: 1.321736
2026-12-23T04:40:49.6477136Z   type: 'test'
2026-12-23T04:40:49.6477524Z   ...
2026-12-23T04:40:49.6480849Z # Subtest: API-VALUE price
2026-12-23T04:40:49.6483136Z ok 2 - API-VALUE price
2026-12-23T04:40:49.6484233Z   ---
2026-12-23T04:40:49.6484628Z   duration_ms: 0.377454
2026-12-23T04:40:49.6485045Z   type: 'test'
2026-12-23T04:40:49.6485384Z   ...
2026-12-23T04:40:49.6485794Z # Subtest: ECONNREFUSED
2026-12-23T04:40:49.6492763Z ok 3 - ECONNREFUSED
2026-12-23T04:40:49.6493438Z   ---
2026-12-23T04:40:49.6494179Z   duration_ms: 0.145241
2026-12-23T04:40:49.6494587Z   type: 'test'
2026-12-23T04:40:49.6494925Z   ...
2026-12-23T04:40:49.6495337Z # Subtest: strict mode violation
2026-12-23T04:40:49.6495876Z ok 4 - strict mode violation
2026-12-23T04:40:49.6496245Z   ---
2026-12-23T04:40:49.6496453Z   duration_ms: 0.108633
2026-12-23T04:40:49.6496686Z   type: 'test'
2026-12-23T04:40:49.6496886Z   ...
2026-12-23T04:40:49.6499329Z # Subtest: arbitrary failure
2026-12-23T04:40:49.6500438Z ok 5 - arbitrary failure
2026-12-23T04:40:49.6506850Z   ---
2026-12-23T04:40:49.6507217Z   duration_ms: 0.333282
2026-12-23T04:40:49.6507610Z   type: 'test'
2026-12-23T04:40:49.6507939Z   ...
2026-12-23T04:40:49.6508434Z # Subtest: flaky overrides assertion hypothesis
2026-12-23T04:40:49.6509096Z ok 6 - flaky overrides assertion hypothesis
2026-12-23T04:40:49.6509609Z   ---
2026-12-23T04:40:49.6509916Z   duration_ms: 0.152244
2026-12-23T04:40:49.6510252Z   type: 'test'
2026-12-23T04:40:49.6510540Z   ...
2026-12-23T04:40:49.6607963Z 1..6
2026-12-23T04:40:49.6608370Z # tests 6
2026-12-23T04:40:49.6608838Z # suites 0
2026-12-23T04:40:49.6609406Z # pass 6
2026-12-23T04:40:49.6610545Z # fail 0
2026-12-23T04:40:49.6611391Z # cancelled 0
2026-12-23T04:40:49.6611798Z # skipped 0
2026-12-23T04:40:49.6612174Z # todo 0
2026-12-23T04:40:49.6612598Z # duration_ms 66.901594
2026-12-23T04:40:49.6743850Z Post job cleanup.
2026-12-23T04:40:49.7981312Z (node:6851) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
2026-12-23T04:40:49.7982522Z (Use `node --trace-deprecation ...` to show where the warning was created)
2026-12-23T04:40:49.8210248Z Post job cleanup.
2026-12-23T04:40:49.9205910Z [command]/usr/bin/git version
2026-12-23T04:40:49.9260481Z git version 2.56.1
2026-12-23T04:40:49.9312199Z Temporarily overriding HOME='/home/runner/work/_temp/41ee63ad-35b9-45c2-bdd0-96d5e125478b' before making global git config changes
2026-12-23T04:40:49.9314068Z Adding repository directory to the temporary git global config as a safe directory
2026-12-23T04:40:49.9319298Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/QA-Workstation-/QA-Workstation-
2026-12-23T04:40:49.9372760Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2026-12-23T04:40:49.9420235Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2026-12-23T04:40:49.9800780Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2026-12-23T04:40:49.9845694Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2026-12-23T04:40:50.0214226Z [command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
2026-12-23T04:40:50.0270748Z [command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
2026-12-23T04:40:50.0738852Z Cleaning up orphan processes
2026-12-23T04:40:50.1164666Z ##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-node@v4, actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
