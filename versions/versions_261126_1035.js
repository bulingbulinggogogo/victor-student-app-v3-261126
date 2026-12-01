window.STUDENT_APP_VERSIONS = {
  "schemaVersion": 2,
  "revision": 43,
  "projectId": "victor-student-app-new-demo-261126-1035",
  "projectName": "学生端APP 新Demo",
  "versions": [
    {
      "id": "student-app-v1-261126-1035",
      "version": "V1",
      "name": "作答规则与状态案例微调版",
      "ready": true,
      "generatedAt": "2026-11-26T11:35+08:00",
      "firstDelivery": true,
      "filesGenerated": true,
      "updates": [
        {
          "before": "旧副本中考试检查为60秒，部分播放控制未限制。",
          "after": "检查改为2分钟，考试固定1.0倍速、只允许中断后继续，禁止主动暂停、拖动及重播；有权限的到点交卷进入成绩单。"
        },
        {
          "before": "返回直接退出，没有真实持久化草稿。",
          "after": "练习暂存、考试确认放弃、非主动中断恢复答案和位置；错题及同类题独立暂存，不覆盖原作业草稿。"
        },
        {
          "before": "提交只定位缺答，截止和补交状态主要为静态展示。",
          "after": "缺答灰态提示，手动和自动共用截止校验，补交弹窗只有放弃本次与立即补交。"
        },
        {
          "before": "我的作答使用固定样例，未保存同套题多次记录。",
          "after": "成功提交含未达标均计次及留历史；曾达标决定完成，最新一次决定最终成绩，新增作答记录页。"
        },
        {
          "before": "成绩和解析未完整受公布及达标状态控制。",
          "after": "按当前公布状态和是否曾达标显示，所有解析入口一致；未作答历史显示空成绩单。"
        },
        {
          "before": "选项固定，同类题选中即显示答案。",
          "after": "新作答支持随机选项，恢复保留排列；子练习最后材料整轮提交，普通作业解析复用。"
        },
        {
          "before": "任务数量及完成量为静态样例。",
          "after": "按大任务归类，全部套题曾达标才完成；筛曾达标套题、按最新成绩及题数加权汇总。"
        },
        {
          "before": "源ZIP没有独立状态控制工具和本地交付管理入口。",
          "after": "增加任务级控制工作台、38个具名案例、本地版本中心、可复用双击启动入口、产品PRD及案例说明。"
        }
      ],
      "verification": {
        "status": "文件已完成，离线检查通过，待本机与用户验收",
        "filesGenerated": true,
        "offlineModelTests": 15,
        "offlineIntegrationContracts": 16,
        "offlineDeliveryChecks": 10,
        "localOpen": "启动器已执行，服务因环境权限未能启动",
        "userAcceptance": "待用户验收",
        "browserVerified": false,
        "audioVerified": false,
        "startupVerified": false,
        "passed": [
          "15项状态模型测试通过：全部成功作答历史、曾达标与最新成绩分离、缺答与自动空题、截止补交、交卷防重、动态公布、任务汇总、持久化与案例隔离。",
          "16项离线集成契约通过：38案例初始化、成绩展示、提交与补交弹窗、历史标题、子练习独立暂存与来源返回、乱序答题卡映射、解析权限及订阅重入。",
          "10项离线交付检查通过：原ZIP及素材哈希、本地引用、版本路径、检查时长、内存HTTP处理的健康/范围/HEAD/权限与无效请求。没有实际启动HTTP服务。",
          "7段JavaScript脚本或内联脚本语法通过；Python文件语法及双击启动脚本zsh语法通过。",
          "工作台40个直接ID引用和版本中心10个ID引用全部有对应元素；双击入口具有可执行权限。"
        ],
        "notVerified": [
          "浏览器真实画面、布局、点击、复制和完整页面路径尚未实测；浏览器file协议访问曾被安全策略拒绝，当前无可用浏览器验收入口。",
          "已实际执行本地启动器，19360至19369均因Operation not permitted未能绑定；成功启动、重复启动和端口冲突仍未验收。",
          "真实音频播放、拖动、倍速、自动播放及系统后台行为未实测；离线契约中的原媒体和布局函数使用桩替代。",
          "Finder打开、原生剪贴板、手机及其他浏览器未实测。",
          "本地file模式不同文件的数据同步依浏览器而异；完整工作台联动使用双击启动后的HTTP入口。"
        ],
        "testEvidence": [
          "离线脚本验证结果_261126_1035.json",
          "状态模型测试结果_261126_1035.json",
          "delivery_checks_261126_1035.py"
        ],
        "scopeNote": "离线契约采用最小DOM及媒体函数桩，不等同浏览器、音频或设备验证。",
        "startupAttempted": true,
        "startupResult": "实际运行启动器，受环境端口权限拦截",
        "startupEvidence": "补充验收记录_261126_1214.json"
      },
      "baselineSha256": "8ddceac88e2cf627a8cf99faf6f5892360c19fd589792ef6f1c3403218d039f8",
      "caseCount": 38,
      "notes": "本版首次交付；ready表示文件与登记已完成，不表示浏览器或用户验收通过。",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "category": "main",
      "categoryLabel": "主线功能版",
      "remarks": "首次功能微调版，沿用用户提供的旧Demo；仅本地。原始压缩包列为基线，不另造版本号。",
      "artifacts": [
        {
          "id": "v1-original-source",
          "label": "用户提供的原始Demo压缩包",
          "kind": "source",
          "ownerConversationId": "student-app-current-thread",
          "status": "只读原始基线",
          "openable": false,
          "note": "可复制位置后在Finder定位；不是新制作版本。",
          "displayName": "victor-student-source-20261125_1946.zip"
        }
      ],
      "localFolderName": "学生端APP_v1_261126_1035",
      "localAvailable": true,
      "previousVersionLabel": "victor-student-source-20261125_1946.zip"
    },
    {
      "id": "student-app-v2-261126-1216",
      "version": "V2",
      "name": "考试播放恢复修复版",
      "generatedAt": "2026-11-26T12:23+08:00",
      "firstDelivery": false,
      "ready": true,
      "filesGenerated": true,
      "caseCount": 38,
      "updates": [
        {
          "before": "首次播放Promise被拒后仍可能保持正在播放标志。",
          "after": "当前播放失败时恢复可继续状态，旧请求失败不影响新请求。"
        },
        {
          "before": "暂停或切材料后，迟到的元数据回调仍可能启动音频。",
          "after": "按播放请求编号及目标材料校验加载回调，暂停和重置使旧请求失效。"
        }
      ],
      "verification": {
        "status": "V2文件已完成，离线回归通过，待本机与用户验收",
        "filesGenerated": true,
        "offlineModelTests": 15,
        "offlineIntegrationContracts": 16,
        "offlineMediaFunctionTests": 9,
        "offlineDeliveryChecks": 10,
        "localOpen": "共同启动器受环境端口权限拦截，V2成功启动尚未实测",
        "userAcceptance": "待用户验收",
        "browserVerified": false,
        "audioVerified": false,
        "startupVerified": false,
        "passed": [
          "15项状态模型、16项离线集成契约、9项真实播放函数回归、10项交付检查通过，共50项离线检查。",
          "7段JavaScript或内联脚本语法通过；V2素材与V1基线缓存指纹一致。",
          "同组媒体回归在临时V1副本复现7个失败分支，在V2全部通过；没有修改V1。",
          "V1的21个非素材交付文件与本轮基线缓存一致；V2使用独立状态和演示窗口命名。"
        ],
        "notVerified": [
          "本轮共同启动器复试仍返回Operation not permitted，19360至19369端口未能绑定；成功启动、重复启动和端口冲突待验收。",
          "当前无可用浏览器验收入口。真实浏览器布局、点击、复制及版本中心到Demo的完整路径未实测。",
          "媒体回归使用真实函数与受控fake audio，真实声音、自动播放策略、系统后台行为仍未实测。",
          "Finder、原生剪贴板、手机及其他浏览器未实测。"
        ],
        "testEvidence": [
          "离线脚本验证结果_261126_1035.json",
          "音频播放回归结果_261126_1216.json",
          "基线文件指纹_261126_1216.json"
        ],
        "scopeNote": "离线测试不等同真实浏览器、媒体输出或设备验收。"
      },
      "notes": "基于V1的独立修复版；ready代表本版文件和登记已完成，不代表本机与用户验收通过。",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "category": "main",
      "categoryLabel": "主线功能版",
      "remarks": "考试播放恢复修复版，仅本地；保留V1及其演示记录。",
      "artifacts": [],
      "localFolderName": "学生端APP_v2_261126_1216",
      "localAvailable": true,
      "previousVersionLabel": "V1"
    },
    {
      "id": "student-app-v3-261126-1240",
      "version": "V3",
      "name": "GitHub静态发布适配版",
      "generatedAt": "2026-11-26T12:47+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "caseCount": 38,
      "updates": [
        {
          "before": "V2消息接收保留file来源兼容。",
          "after": "HTTP及HTTPS严格限制同源，file只允许opener的null来源。"
        },
        {
          "before": "部分工作台提示仅针对本机服务。",
          "after": "按网页与本机环境提示，明确配置及记录仅保存在当前浏览器。"
        },
        {
          "before": "当前统一中心收录V1和V2。",
          "after": "增量收录独立V3，保留旧演示数据；另准备在线中心及GitHub Pages发布副本。"
        },
        {
          "before": "初次发布准备使用自定义Actions上传site目录。",
          "after": "已核实教研真实发布方式，另做main根目录静态发布副本，沿用内置Pages；学生作答规则与布局不变。"
        },
        {
          "before": "发布准备为93文件的完整在线中心加版本子目录，尚未上线。",
          "after": "已接手另一对话实发的87文件副本：学生页在根目录，工作台回轻量versions中心；产品86文件保留，Pages成功。"
        }
      ],
      "verification": {
        "status": "仓库87文件核对一致，Pages部署成功；浏览器与声音待验收",
        "filesGenerated": true,
        "offlineModelTests": 15,
        "offlineIntegrationContracts": 16,
        "offlineMediaFunctionTests": 9,
        "offlinePublishCompatibilityTests": 15,
        "passed": [
          "55项学生行为用例、7段语法及9项静态检查通过",
          "在线中心8项静态检查、9项最小DOM契约通过",
          "发布脚本11项纯mock回归通过",
          "93个网页运行文件静态引用及本机路径排查通过",
          "按教研实际结构制作独立发布副本：93个运行文件位于main根目录，无自定义workflow；与V3原发布内容哈希一致。",
          "已核对真实公开仓库victor-student-app-v3-261126，main提交bcf7509c63d829c14dc26d49509adf7249ef201c。",
          "远端87文件与实际本地发布副本的Git blob SHA1和大小全部一致，missing/extra/changed均为0。",
          "对应Pages运行45769179893于北京时间14:35完成且success，部署日志已读回实际网址。"
        ],
        "notVerified": [
          "当前网页读取工具未能访问Pages首页和版本中心；线上页面、脚本及音频HTTP响应未独立核对。",
          "真实浏览器布局、点击、工作台跨标签联动、38案例及业务交互尚未实测。",
          "真实音频声音、自动播放、考试中断继续和系统后台计时尚未实测。",
          "本地启动器成功启动、重复启动、端口占用、Finder与剪贴板仍未实测。"
        ],
        "browserVerified": false,
        "audioVerified": false,
        "startupVerified": false,
        "deployed": true,
        "localOpen": "共同本地启动器曾受端口权限拦截，本轮未宣称启动成功",
        "userAcceptance": "待用户验收",
        "testEvidence": [
          "验证记录_261126_1240.json",
          "离线脚本验证结果_261126_1240.json"
        ],
        "scopeNote": "离线DOM、媒体及部署mock不等同真实浏览器、音频或线上验收。",
        "repositoryVerified": true,
        "httpVerified": false
      },
      "notes": "实际线上仓库及87文件已核对并登记；本地产品V3与既有演示数据保留。在线轻量版本中心不同于原93文件准备方案，浏览器/音频/用户验收尚未完成。",
      "managementEvents": [
        "v3-main-root-release-prepared-261126-1326"
      ],
      "deploymentPreparation": {
        "method": "GitHub内置Pages，main / (root)",
        "runtimeFiles": 93,
        "layoutVerified": true,
        "deployed": false,
        "targetRepository": "bulingbulinggogogo/victor-student-app-demo",
        "referenceRepository": "bulingbulinggogogo/editorial-workbench-demo",
        "referenceRun": "43999965519"
      },
      "online": {
        "url": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v3_261126_1240/index.html",
        "workbenchUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v3_261126_1240/workbench_261126_1035.html",
        "versionCenterUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/",
        "repositoryUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126",
        "branch": "main",
        "commit": "bcf7509c63d829c14dc26d49509adf7249ef201c",
        "deployedAt": "2026-11-26T14:35:42+08:00",
        "runUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126/actions/runs/45769179893",
        "status": "Pages已部署；网页交互与声音待验收",
        "fileCount": 87,
        "repositoryFileConsistency": "87个Git blob SHA1及大小一致",
        "httpVerified": false,
        "browserVerified": false,
        "audioVerified": false,
        "historicalSnapshotNote": "本轮将发布前原首页全部对象保留到独立V3入口；Git对象一致。"
      },
      "conversationIds": [
        "student-app-current-thread",
        "demo-deploy-github"
      ],
      "category": "main",
      "categoryLabel": "主线功能版",
      "remarks": "跨两次对话：当前对话制作发布适配版，demo部署github完成实际部署。线上采用87文件根目录副本；早期93文件准备方案未直接上线，分别备注保留。",
      "artifacts": [
        {
          "id": "v3-deployed-source",
          "label": "demo部署github实际发布的V3副本",
          "kind": "deployed-source",
          "ownerConversationId": "demo-deploy-github",
          "status": "已发布的本地副本",
          "openable": false,
          "note": "与已登记线上提交bcf7509的87文件Git对象指纹及大小核对一致；真实浏览器未验收。",
          "displayName": "学生端APP_v3_261126_1240"
        },
        {
          "id": "v3-actions-preparation",
          "label": "V3早期Actions发布准备副本",
          "kind": "release-preparation",
          "ownerConversationId": "student-app-current-thread",
          "status": "历史准备方案，未按此方案上线",
          "openable": false,
          "note": "保留最初93文件准备方案及工作记录；不代表额外产品版本。",
          "displayName": "site"
        },
        {
          "id": "v3-root-preparation",
          "label": "V3教研方式根目录发布准备副本",
          "kind": "release-preparation",
          "ownerConversationId": "student-app-current-thread",
          "status": "历史准备方案，与实发87文件方案不同",
          "openable": false,
          "note": "main根目录93文件准备包；旧版只读保留。",
          "displayName": "repository"
        },
        {
          "id": "v3-prepared-archive",
          "label": "V3早期发布准备压缩包",
          "kind": "release-preparation",
          "ownerConversationId": "student-app-current-thread",
          "status": "历史准备包",
          "openable": false,
          "note": "压缩包需通过文件位置手动打开。",
          "displayName": "学生端APP_GitHub发布包_v3_261126_1240.zip"
        },
        {
          "id": "v3-retained-in-v4-release",
          "label": "V4发布包保留的V3根入口",
          "kind": "deployed-source",
          "ownerConversationId": "student-app-current-thread",
          "status": "V4发布时保留V3根入口",
          "openable": false,
          "note": "与V4共处同一发布包，V3根产品文件保留；不是另一条V3功能分支。",
          "displayName": "repository"
        }
      ],
      "localFolderName": "学生端APP_v3_261126_1240",
      "localAvailable": true,
      "previousVersionLabel": "V2"
    },
    {
      "id": "student-app-v4-261126-1516",
      "version": "V4",
      "name": "多状态任务与套题版",
      "generatedAt": "2026-11-26T15:38:18+08:00",
      "firstDelivery": false,
      "ready": true,
      "filesGenerated": true,
      "caseCount": 38,
      "updates": [
        {
          "before": "38个状态主要通过切换案例入口体验。",
          "after": "在默认Demo并存多种状态任务和套题，名称对应状态，保留原任务；42任务、66套题。"
        },
        {
          "before": "工作台与状态案例入口需要额外查找。",
          "after": "工作台按任务编辑，提供默认案例检索与单案例恢复，保留独立案例URL。"
        },
        {
          "before": "线上仅V3根入口与轻量版本页。",
          "after": "追加V4独立入口及在线版本中心，保留V3产品目录。"
        }
      ],
      "verification": {
        "status": "前轮V4已部署；用户指出的交互问题转V5修复",
        "filesGenerated": true,
        "offlineTestsPassed": 86,
        "passed": [
          "86项离线回归与7项脚本语法通过。",
          "main提交df551127057a79827a5fc85fd7c326c0f2fa9fca上传完成。",
          "Pages运行45776817829于北京时间15:39:23完成，结论success。"
        ],
        "notVerified": [
          "用户随后指出按钮、记录、错题、可见和提交交互问题，V4不标记为用户验收通过。",
          "真实浏览器、声音、HTTP页面及本地启动链未完整实测。"
        ],
        "deployed": true,
        "browserVerified": false,
        "audioVerified": false,
        "startupVerified": false,
        "userAcceptance": "未通过完整用户验收，问题在本地V5处理",
        "localOpen": "静态路径已核对，浏览器未实测"
      },
      "online": {
        "url": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v4_261126_1516/index.html",
        "workbenchUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v4_261126_1516/workbench_261126_1035.html",
        "versionCenterUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/",
        "repositoryUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126",
        "branch": "main",
        "commit": "df551127057a79827a5fc85fd7c326c0f2fa9fca",
        "deployedAt": "2026-11-26T15:39:23+08:00",
        "runUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126/actions/runs/45776817829",
        "status": "前轮已部署；用户指出的问题转本地V5修复，非已验收版本",
        "httpVerified": false,
        "browserVerified": false,
        "audioVerified": false
      },
      "notes": "本条补登记此前已经上传的V4，不执行新发布。用户最新要求仅本地修改；V5确认前不更新GitHub。",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "category": "main",
      "categoryLabel": "主线功能版",
      "remarks": "多状态任务与套题版，前轮已经上线；用户随后指出的交互问题在本地V5修复，V4没有通过完整用户验收。",
      "artifacts": [
        {
          "id": "v4-release-copy",
          "label": "V4实际发布的独立版本副本",
          "kind": "deployed-source",
          "ownerConversationId": "student-app-current-thread",
          "status": "前轮已发布",
          "openable": false,
          "note": "保留发布原文件；本轮不改写。",
          "displayName": "v4_261126_1516"
        }
      ],
      "localFolderName": "学生端APP_v4_261126_1516",
      "localAvailable": true,
      "previousVersionLabel": "学生端APP_v3_261126_1240"
    },
    {
      "id": "student-app-v5-261126-1541",
      "version": "V5",
      "name": "本地交互与样式修正版",
      "generatedAt": "2026-11-26T16:10:41+08:00",
      "firstDelivery": false,
      "ready": true,
      "filesGenerated": true,
      "caseCount": 38,
      "studentVisibleCaseCount": 37,
      "updates": [
        {
          "before": "重新作答独立文字样式，与另两个成绩单操作不一致。",
          "after": "共用按钮尺寸、字重、间距和SVG结构，重新作答使用循环箭头图标。"
        },
        {
          "before": "作答记录使用独立布局，完整点击与返回链缺少验收；装饰层存在覆盖点击区域的风险。",
          "after": "复用历史练习导航与卡片结构，记录整行可点击，补齐历史成绩单及巩固的返回链，装饰层不接收点击。"
        },
        {
          "before": "错题分页依赖固定题号范围，材料题号说明可能包含正确题。",
          "after": "按实际材料DOM归属分组，只显示错题及其题号说明；同材料11/12一起显示且隐藏正确的10，并验证同材料6至8的通用结构。"
        },
        {
          "before": "未到可见时间的任务有学生演示入口或弹窗。",
          "after": "学生列表、案例目录和直达入口均静默隐藏未到可见时间的任务；外部工作台可配置。"
        },
        {
          "before": "漏答时可触发提交弹窗，部分页面还有额外提交入口。",
          "after": "手动提交仅末题所在材料页出现；漏答为真实禁用且不弹窗，自动交卷仍按原提交规则校验。"
        },
        {
          "before": "V4案例与PRD未完整覆盖以上细节。",
          "after": "同步V5 PRD、流程及案例，C27包含错题7、11、12、18；独立存储保留所有旧版记录。"
        }
      ],
      "verification": {
        "status": "历史本地V5，后续反馈由V6修正",
        "filesGenerated": true,
        "offlineTestsPassed": 106,
        "scriptSyntaxPassed": 7,
        "suiteCounts": {
          "state": 15,
          "integration": 16,
          "media": 9,
          "publishCompatibility": 15,
          "showcaseState": 14,
          "showcaseIntegration": 17,
          "v5Interaction": 20
        },
        "passed": [
          "7项脚本语法检查通过；7套共106项离线回归通过，退出码均为0。",
          "新增20项真实源码的最小DOM交互回归，覆盖按钮结构、记录页与返回、当前公布状态、隐藏任务、末页禁用提交、同材料错题过滤及自动交卷。",
          "79项素材与V4哈希一致，原index.html及工作台CSS未改变；学生页与工作台的本地静态引用完整。",
          "PRD、流程及案例索引已同步；42任务、66套题、38案例定义，其中37个当前可见学生案例。"
        ],
        "notVerified": [
          "真实浏览器排版、CSS命中、导航实际点击及剪贴板未实测，须本地确认。",
          "真实音频声音、自动播放、系统中断继续和后台计时未实测。",
          "本地启动器尝试绑定19360至19369端口均受当前环境权限限制；重复启动、端口占用及Finder操作未实测。可手动双击静态版本中心或本版index.html。",
          "file模式跨文件工作台存储同步依浏览器而异，同源HTTP联动未完成真实浏览器验收。"
        ],
        "browserVerified": false,
        "audioVerified": false,
        "startupVerified": false,
        "deployed": false,
        "localOpen": "静态入口已核对；启动器端口绑定受限，真实浏览器待确认",
        "userAcceptance": "用户反馈需修正，参见本地V6",
        "testEvidence": [
          "离线脚本验证结果_261126_1541.json",
          "V5交互回归结果_261126_1541.json",
          "本地交付静态核对_261126_1541.json"
        ],
        "scopeNote": "离线最小DOM、受控媒体及时间夹具不等同真实浏览器、声音或设备验收。"
      },
      "notes": "仅本地修改，尚未上传GitHub；用户本地确认后才可发布。V5使用独立演示记录，不清浏览器数据。",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "category": "main",
      "categoryLabel": "主线功能版",
      "remarks": "本地交互与样式修正版，106项离线回归通过；待用户本地确认，未上传、未上线。使用V5本地入口确认，线上V4不代表V5。 用户后续反馈套题按钮、案例提示、标签及记录样式问题，由本地V6修正。",
      "artifacts": [],
      "localFolderName": "学生端APP_v5_261126_1541",
      "localAvailable": true,
      "previousVersionLabel": "V4"
    },
    {
      "id": "student-app-v6-261126-1653",
      "version": "V6",
      "name": "套题列表与组合案例修正版",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "caseCount": 58,
      "studentVisibleCaseCount": 57,
      "conversationIds": [
        "student-app-current-thread"
      ],
      "category": "main",
      "categoryLabel": "主线功能版",
      "remarks": "仅本地，待用户确认。移除状态案例提示，修正套题互斥按钮、标签和作答记录结构，补齐每任务至少两套题的组合案例。未上传GitHub。 案例展示编排由本地V7继续优化。",
      "artifacts": [],
      "updates": [
        {
          "before": "学生界面有状态案例提示及目录。",
          "after": "移除学生端辅助入口及浮层，任务直接展示，配置保持在产品外。"
        },
        {
          "before": "未达标套题同时出现作答和我的作答；未开始有按钮。",
          "after": "每行最多一个按钮：去作答或我的作答；未开始无按钮。保留截止不可补交的我的作答规则。"
        },
        {
          "before": "正答率因纵向补充样式排到第二行，未公布仍显示占位标签。",
          "after": "与标题同一行；答案未公布时，摘要、套题和记录均不显示正答率小标签。"
        },
        {
          "before": "每次作答记录是大书籍卡片，和试题列表结构不同。",
          "after": "改用试题列表的顶部摘要、导航及分隔行，保留全部记录及返回链。"
        },
        {
          "before": "多数案例任务只有一套题，交叉状态不足。",
          "after": "新增20个正交组合任务，保留并修正38个功能场景；全部62任务至少两套题，共143套题。"
        }
      ],
      "verification": {
        "status": "本地V6完成，114项离线通过，待用户本地确认",
        "filesGenerated": true,
        "offlineTestsPassed": 114,
        "scriptSyntaxPassed": 7,
        "passed": [
          "7脚本语法及7套114项离线回归通过。",
          "25项V6新增回归逐套检查20个组合任务、互斥操作、公布条件、摘要及记录组件；20项V5交互继续通过。",
          "62任务143套题，58状态案例；每个任务至少2套题。",
          "V5基线运行文件哈希未变；79素材与既有指纹一致，原始题目HTML未改。"
        ],
        "notVerified": [
          "真实浏览器排版、CSS命中、原生点击、设备声音、后台行为未实测。",
          "现有本机启动器未改；本环境先前端口绑定受限，重复启动、Finder和剪贴板成功分支未实测。"
        ],
        "browserVerified": false,
        "audioVerified": false,
        "startupVerified": false,
        "deployed": false,
        "localOpen": "静态文件和引用核对；真实浏览器待用户确认",
        "userAcceptance": "待用户本地确认",
        "testEvidence": [
          "离线脚本验证结果_261126_1653.json",
          "case_index_261126_1653.json"
        ],
        "scopeNote": "测试使用实际源码与受控最小DOM；不等于真实浏览器或设备验收。"
      },
      "generatedAt": "2026-11-26T16:59:48+08:00",
      "localFolderName": "学生端APP_v6_261126_1653",
      "localAvailable": true,
      "previousVersionLabel": "V5"
    },
    {
      "id": "student-app-v7-261126-1705",
      "version": "V7",
      "name": "案例编排与PRD截图导航版",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "artifacts": [],
      "caseCount": 16,
      "studentVisibleCaseCount": 15,
      "advancedCaseCount": 47,
      "captureRecipeCount": 64,
      "coverageMatrixRows": 36,
      "remarks": "仅本地。默认展示由62任务收敛到16任务57套题；相同配置的六种作答历史并列。外部工作台新增去重64项截图导航、显式复位与业务时钟冻结，供后续PRD skill实际截图；本轮未拍摄、未上线。 用户随后指出次数标签、续答、文案与覆盖问题，V8按原Word重新校准。",
      "updates": [
        {
          "before": "默认62任务143套题，38功能案例与20交叉案例混在同一列表。",
          "after": "重排为16任务57套题；按套题成绩、时间、汇总、恢复、巩固分组，Z01仍对学生不可见。"
        },
        {
          "before": "相同配置按历史组合拆成多份任务。",
          "after": "六个任务分别覆盖公布与截止/补交配置，每任务六种历史，对应36个合法交叉状态。"
        },
        {
          "before": "自动交卷等过程场景与可直接截图的状态混排。",
          "after": "外部工作台提供稳定页/过程筛选，64个固定编号与预期、动作、URL、复位范围；高级演练收起。"
        },
        {
          "before": "PRD截图需临时找入口和调整状态，倒计时容易漂移。",
          "after": "提供截图JSON、覆盖矩阵及步骤；带capture的定位冻结业务时钟，可定位补交弹窗与整轮结果；原生操作明确留待执行。"
        }
      ],
      "verification": {
        "status": "本地V7完成，155项离线通过，待本地确认及真实截图",
        "filesGenerated": true,
        "offlineTestsPassed": 155,
        "scriptSyntaxPassed": 8,
        "passed": [
          "16个默认任务、57套题，每任务至少两套；Z01不可见，15个学生可见任务。",
          "六种任务配置各放六种历史，覆盖36个组合；118个覆盖标识映射到64个去重截图入口。",
          "155项离线回归通过，含64个入口预设准备、工作台筛选/打开/局部复位及原有业务回归。",
          "PRD、案例索引、截图JSON与Markdown交接已同步。",
          "V6基线运行文件哈希未变；79素材与缓存指纹一致；学生HTML原内联题目及作答脚本不变。"
        ],
        "notVerified": [
          "未实际拍摄截图；prepared仅表示预设命令执行，不等于截图或浏览器验收。",
          "真实浏览器排版、音频、手势续播、后台计时、系统剪贴板和Finder尚未实测。",
          "本机启动器未修改；此前环境端口权限受限，未宣称真实启动及重复启动通过。"
        ],
        "browserVerified": false,
        "audioVerified": false,
        "startupVerified": false,
        "deployed": false,
        "localOpen": "静态入口与引用核对，真实浏览器待本地确认",
        "userAcceptance": "用户反馈Word对照偏差，修正在V8；未通过完整验收",
        "testEvidence": [
          "离线脚本验证结果_261126_1705.json",
          "screenshot_manifest_261126_1705.json",
          "coverage_matrix_261126_1705.json"
        ],
        "scopeNote": "使用实际源码和受控最小DOM；外部截图导航与时钟控制不进入学生产品流程。"
      },
      "generatedAt": "2026-11-26T17:22:28+08:00",
      "localFolderName": "学生端APP_v7_261126_1705",
      "localAvailable": true,
      "previousVersionLabel": "V6"
    },
    {
      "id": "student-app-v8-261127-0853",
      "version": "V8",
      "name": "Word逐条校准与教师配置补齐版",
      "generatedAt": "2026-11-27T09:35:00+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "caseCount": 29,
      "studentVisibleCaseCount": 27,
      "advancedCaseCount": 60,
      "captureRecipeCount": 84,
      "coverageMatrixRows": 72,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "remarks": "仅本地，未上传GitHub。针对用户指出的Word对照偏差校准，原生浏览器和用户验收待完成。教师配置为本版配套页，其他既有教师项目未改动。 本轮后续反馈由V9修正；公布后无论达标均显示正答率为V9新确认规则。",
      "updates": [
        {
          "before": "V6/V7将次数标签简化；有存稿仍显示去作答。",
          "after": "恢复首次正答率80%、多次第X次作答：正答率80%；合法存稿显示继续作答，未公布不显示标签。"
        },
        {
          "before": "状态名称不完整，考试矩阵和多次历史不足。",
          "after": "任务名显示模式、公布、截止及补交；套题名显示曾达标、次数、记录与存稿，补齐双模式72组合及第5次作答。"
        },
        {
          "before": "我的书籍每栏只有单本样例。",
          "after": "已激活和已购各2本，能进入对应学习页；按书籍隔离学习草稿。"
        },
        {
          "before": "考试退出弹窗混用Word两处措辞；作答记录以次数作主名称。",
          "after": "按本轮确认分练习暂存与考试放弃；考试精确文案是否放弃本次作答？、取消、确认放弃；记录以具体日期时间作主名称。"
        },
        {
          "before": "错题顺序仅验证默认顺序，同类题对应解析缺少实际数据映射回归。",
          "after": "按原作答顺序分材料只保留错题，增加非默认顺序、真实解析与高亮状态函数回归。"
        },
        {
          "before": "Word教师设置未完整映射到本版操作入口。",
          "after": "经本轮确认增加独立教师任务配置页，补计划天数、上海自然日每日解锁、三种公布策略及公布答案按钮；锁定行可见无作答入口。"
        },
        {
          "before": "派生PRD和测试沿用了错误规则，缺少原文逐条追踪及冲突裁决。",
          "after": "登记原文144段10图、确认覆盖关系和遗漏原因，更新学生PRD、模拟数据、84个截图入口及72组合矩阵。"
        }
      ],
      "verification": {
        "status": "本地文件及离线检查已完成，待用户本地验收",
        "filesGenerated": true,
        "offlineTestsPassed": 209,
        "scriptSyntaxPassed": 8,
        "staticDeliveryChecksPassed": 11,
        "browserVerified": false,
        "audioVerified": false,
        "startupVerified": false,
        "deployed": false,
        "userAcceptance": "用户指出成绩单文案、记录行和正答率问题，V9处理；未通过完整验收",
        "localOpen": "本地入口及引用已静态核对；当前环境启动链未完成原生验收",
        "passed": [
          "209项离线检查通过，含Word逐条约束、真实源码函数和教师策略专项；8项脚本语法及11项静态交付检查通过。",
          "144个有内容段落和10张原文配图已逐条登记，明确后续确认覆盖项、冲突裁决和原生待验证项。",
          "29任务123套题，每任务至少2套；两种模式72个公布/截止/作答历史组合；84个截图入口；两栏各2本书。",
          "V7的9个基线运行文件、原始Word及79个缓存素材指纹保持一致。"
        ],
        "notVerified": [
          "真实浏览器布局、点击、长名称换行、历史页面与教师学生跨标签联动尚未原生验收。",
          "真实声音、播放手势、系统后台/强杀后恢复与计时尚未原生验收。",
          "共同启动器此前受环境端口权限拦截；本轮未宣称成功启动、重复启动、端口占用、Finder及原生剪贴板通过。",
          "84条为待拍摄步骤和预设，未实际拍摄当前版本截图；prepared不等于截图或用户验收。"
        ],
        "testEvidence": [
          "离线脚本验证结果_261127_0853.json",
          "静态交付核对_261127_0853.json",
          "Word逐条核对矩阵_261127_0853.json"
        ],
        "scopeNote": "离线最小DOM、受控媒体和业务时钟不能代替真实浏览器与设备验收。教师任务配置为本版独立配套页，未改写其他教师端项目。"
      },
      "artifacts": [
        {
          "id": "v8-teacher-task-config",
          "label": "教师任务配置",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "仅本地，待确认",
          "openable": false,
          "note": "与本版学生Demo共享任务配置的独立演示页；不另造产品版本。",
          "displayName": "学生端APP_v8_261127_0853"
        }
      ],
      "localFolderName": "学生端APP_v8_261127_0853",
      "localAvailable": true,
      "previousVersionLabel": "V7"
    },
    {
      "id": "student-app-v9-261127-0946",
      "version": "V9",
      "name": "共用成绩单与正答率规则修正版",
      "generatedAt": "2026-11-27T09:53:24+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "caseCount": 29,
      "studentVisibleCaseCount": 27,
      "advancedCaseCount": 60,
      "captureRecipeCount": 84,
      "coverageMatrixRows": 72,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "remarks": "仅本地，未更新GitHub。按本轮四条反馈修改按钮、共用成绩单、整行记录与公布后正答率。原生及用户验收待完成。 本轮最终确认稿以V9为只读基线，规则统一修订在V10；不回写V9。",
      "updates": [
        {
          "before": "重新作答在错题巩固后，沿用蓝色。",
          "after": "改为01柔紫渐变，统一位于最左，其后依次错题巩固、题目解析。"
        },
        {
          "before": "同一渲染函数内存在子练习文案分叉，显示练习成绩单和再次练习。",
          "after": "统一我的成绩单和重新作答，抽出共用resultPolicy；保留各来源题目范围和返回目标，不增加原作业记录。"
        },
        {
          "before": "记录行带右侧我的作答按钮，公布但未曾达标时标签为占位。",
          "after": "删除右侧按钮，整行原生按钮可点击；日期、标签和行内点击均进入所选记录，公布后显示该次正答率数值。"
        },
        {
          "before": "正答率与曾达标同时绑定，未达标已公布仍隐藏数值。",
          "after": "新规则仅以公布和有记录决定正答率显示，覆盖套题行、记录和成绩单；同步PRD、Word覆盖关系与72组合预期。"
        }
      ],
      "verification": {
        "status": "V9本地文件完成，离线通过，待用户本地验收",
        "filesGenerated": true,
        "offlineTestsPassed": 219,
        "scriptSyntaxPassed": 8,
        "staticDeliveryChecksPassed": 11,
        "browserVerified": false,
        "audioVerified": false,
        "startupVerified": false,
        "deployed": false,
        "userAcceptance": "最终稿修订以V9为基线转V10；V9原版保留，未标记完整用户验收通过",
        "localOpen": "三入口及版本登记静态核对，原生完整启动链仍待验收",
        "passed": [
          "9组219项离线检查、8项脚本语法与11项静态交付检查通过。",
          "72个公布/截止/历史组合的套题标签与成绩单逐项验证；未达标且已公布也显示数值。",
          "真实流程对比普通、错题、同类题与书籍成绩单的共用页面、文案、操作顺序和显示策略。",
          "验证点击记录日期、正答率标签和整行均进入对应记录；返回链及子练习重新作答题目范围通过。",
          "V8全部48个已交付顶层文件及79项素材缓存指纹保持一致；V9独立存储和演示窗口。"
        ],
        "notVerified": [
          "真实浏览器柔紫渐变效果、布局、键盘交互及长名称换行尚未原生验收。",
          "真实音频、系统后台/强杀恢复、跨标签联动、系统剪贴板及Finder尚未原生验收。",
          "共同启动器此前受环境端口权限拦截；成功启动、重复启动与完整版本中心到Demo路径仍待验收。",
          "84个截图入口为预设与步骤，未实际拍摄V9截图，prepared不等于截图或用户验收。"
        ],
        "testEvidence": [
          "离线脚本验证结果_261127_0946.json",
          "静态交付核对_261127_0946.json",
          "修改与原因说明_261127_0946.md",
          "Word逐条核对矩阵_261127_0946.json"
        ],
        "scopeNote": "使用实际源码和受控DOM/媒体；离线通过不代表原生浏览器或设备验收。"
      },
      "artifacts": [
        {
          "id": "v9-teacher-task-config",
          "label": "教师任务配置",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "仅本地，待确认",
          "openable": false,
          "note": "沿用V8配套配置能力，本轮只更新版本入口与截图清单链接。",
          "displayName": "学生端APP_v9_261127_0946"
        }
      ],
      "localFolderName": "学生端APP_v9_261127_0946",
      "localAvailable": true,
      "previousVersionLabel": "V8"
    },
    {
      "id": "student-app-v10-261127-1056",
      "version": "V10",
      "name": "最终确认稿全量校准版",
      "generatedAt": "2026-11-27T11:11:32+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "caseCount": 49,
      "studentVisibleCaseCount": 46,
      "advancedCaseCount": 80,
      "captureRecipeCount": 104,
      "coverageMatrixRows": 72,
      "wordAcceptanceScenarioCount": 20,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "remarks": "按2026-11-27最终Word统一修订，仅本地，未更新GitHub。20情景受控DOM通过，原生页面0项实测；P02取消承载保留未定。 后续用户反馈行高/长名/考试设置和任务动作，由V11修正；V10原件保留。",
      "updates": [
        {
          "before": "V9恢复按钮取决于canStart，逾期、曾达标或禁止补交会挡住存稿。",
          "after": "列表canResume独立；已可见开始有存稿即继续；恢复、新开和提交分别判断。"
        },
        {
          "before": "自动交卷与P02确认可能沿用checkDeadline或初次弹窗时间。",
          "after": "生产提交仅使用当前now，恢复/自动/立即补交均重新读取时间、补交设置及此前达标记录；旧时间参数不能绕过资格。"
        },
        {
          "before": "公布无记录隐藏标签，未达标公布时分数仍隐藏。",
          "after": "公布无记录显示正答率--，有记录显示真实正答率和分数；未公布隐藏标签；首次/多次格式保留。"
        },
        {
          "before": "显式0阈值正确，但缺省阈值及页面fallback不统一，多数新作答未随机选项。",
          "after": "统一passRateOf为0口径；无成功提交无达标，首次成功0%达标；全部新轮打乱，恢复保留同轮排列。"
        },
        {
          "before": "原案例无法直接演示最终20项，原素材7/8不是同一录音；CSS存在字面换行片段。",
          "after": "新增F01—F20各2套，真实同材料素材映射展示6—8仅巩固7/8；清理CSS片段，柔紫重新作答规则静态可匹配。"
        },
        {
          "before": "旧派生需求与检查未按本轮最终稿统一。",
          "after": "同步完整最终稿PRD、4张流程图、163条款对照、20情景报告、数据和104截图入口；旧断言按新稿更新，不冒充真实页面验收。"
        }
      ],
      "verification": {
        "status": "最终确认稿逐条核对及本地文件完成，离线通过，原生及用户本地验收待完成",
        "filesGenerated": true,
        "offlineTestsPassed": 274,
        "offlineSuiteCount": 11,
        "scriptSyntaxPassed": 9,
        "staticDeliveryChecksPassed": 15,
        "wordParagraphsRead": 86,
        "wordTablesRead": 9,
        "wordTableRowsRead": 77,
        "wordImagesRead": 4,
        "wordSourceRowsCompared": 163,
        "wordSemanticGroups": 37,
        "wordAcceptanceScenariosPassedOffline": 20,
        "wordAcceptanceScenariosNativeTested": 0,
        "browserVerified": false,
        "audioVerified": false,
        "startupAttempted": true,
        "startupVerified": false,
        "deployed": false,
        "userAcceptance": "用户指出列表UI、长名称及设置入口问题，修正在V11；未通过完整UI验收",
        "localOpen": "本地三个入口与版本路径静态核对；原启动器实际尝试失败，环境端口绑定Operation not permitted",
        "passed": [
          "最终稿86段、9表全部77行、4张图完整读取，163来源条目和37语义组完成Word—V9—V10—验证方式对照。",
          "11组274项源码与受控DOM/媒体检查通过；最终稿20验收情景20/20及额外9项提交边界通过；9项脚本语法及15项静态交付检查通过。",
          "49任务163套题，每个任务至少2套，最终20情景均有独立默认任务和FINAL编号；104个截图导航。",
          "已可见开始存稿始终继续；每次实际提交及补交确认按当前时间和资格重验，P01—P04统一逐字文案；0%阈值、无记录标签、已公布成绩与随机选项已对照。",
          "独立情景20复用真实同材料题干/音频/解析并按本套编号展示6至8；巩固只显示同页7、8；其他任务编号恢复。",
          "V9全部38个顶层交付文件未改写，79项素材指纹及原始内联作答题目脚本保持。"
        ],
        "notVerified": [
          "真实浏览器颜色、布局、键盘/触摸、长标签同行、跨标签联动和实际截图未验收。",
          "真实音频、自动播放手势、系统后台/强杀恢复及设备时间行为未验收。",
          "原启动器本轮实际执行失败，19360至19369端口绑定被环境拒绝；成功启动、重复启动、端口冲突、Finder与剪贴板未实测。",
          "104条为后续截图入口和步骤，不是已截图证据；20项通过均为实际源码受控DOM，真实页面20项均未测。",
          "P02取消承载方式由最终稿明确保留未定，本版只保留已确认两个按钮，未新增第三按钮或取消载体。"
        ],
        "testEvidence": [
          "离线脚本验证结果_261127_1056.json",
          "静态交付核对_261127_1056.json",
          "Word条款对照表_261127_1056.md",
          "Word条款对照表_261127_1056.json",
          "最终20情景核对结果_261127_1056.json"
        ],
        "scopeNote": "新Word为本轮统一依据；源码离线执行与静态检查不等同原生页面、声音、设备或用户验收。"
      },
      "artifacts": [
        {
          "id": "v10-teacher-task-config",
          "label": "教师任务配置",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "仅本地，待确认",
          "openable": false,
          "note": "沿用任务配置工具；新作答打乱按最终稿固定，入口关联本版。",
          "displayName": "学生端APP_v10_261127_1056"
        }
      ],
      "localFolderName": "学生端APP_v10_261127_1056",
      "localAvailable": true,
      "previousVersionLabel": "V9"
    },
    {
      "id": "student-app-v11-261127-1130",
      "version": "V11",
      "name": "原版行高与单字案例名版",
      "generatedAt": "2026-11-27T11:42:24+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "caseCount": 49,
      "studentVisibleCaseCount": 46,
      "advancedCaseCount": 80,
      "captureRecipeCount": 104,
      "coverageMatrixRows": 72,
      "wordAcceptanceScenarioCount": 20,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "remarks": "仅本地，未更新GitHub。恢复V0参考列表尺寸和单行省略；单字状态名+Excel完整对照；考试无设置入口，大任务使用动作按钮。真实排版待确认。 后续记录、训练分页及过期书反馈由V12修正；V11产品目录保留。",
      "updates": [
        {
          "before": "V10试题行改为68px、上下12px，状态长名允许换行。",
          "after": "按原始ZIP内V0参考恢复48px、上下8px及原字号；单行省略，不用换行撑高。"
        },
        {
          "before": "任务和试题名直接拼完整状态说明，摘要与作答页仍有全名。",
          "after": "统一短名如C01·练隐前补、题1·达首记无；每维状态一字，完整状态移入Excel，所有名称显示路径用同一getter。"
        },
        {
          "before": "考试仍能看到或通过其他路径打开学习设置。",
          "after": "考试隐藏并禁用设置按钮，拦点击/命令/直接函数，模式切换强制关闭抽屉；练习保留。"
        },
        {
          "before": "任务卡按钮显示待完成、待补交等状态名。",
          "after": "已开始待完成去作答、待补交去补交、已完成/历史/未开始查看详情。"
        },
        {
          "before": "没有覆盖全部任务与试题的独立短名对照工作簿。",
          "after": "新增四表Excel，含默认49任务163套与80高级数据空间，逐行短名/全名/条件/ID可筛选查询；同步PRD、流程、数据及截图导航。"
        }
      ],
      "verification": {
        "status": "本地V11及Excel完成，源码离线/静态和Excel读回通过，待原生与用户确认",
        "filesGenerated": true,
        "offlineTestsPassed": 285,
        "offlineSuiteCount": 12,
        "scriptSyntaxPassed": 9,
        "staticDeliveryChecksPassed": 14,
        "excelTaskRows": 369,
        "excelPaperRows": 868,
        "excelVerifiedCells": 17767,
        "wordAcceptanceScenariosPassedOffline": 20,
        "browserVerified": false,
        "audioVerified": false,
        "excelNativeVerified": false,
        "startupVerified": false,
        "deployed": false,
        "userAcceptance": "用户补充记录、材料分页与过期书规则；V12处理，V11未通过完整验收",
        "localOpen": "三个HTML入口及Excel链接静态核对，沿用原启动器；完整原生启动链未验收",
        "passed": [
          "以用户所称V0对应的原始ZIP内CSS为参照，试题行恢复48px、上下8px、名称13px及标签10px，名称单行ellipsis；此项是源码样式对照。",
          "12组285项实际源码/受控DOM与媒体回归、9项语法和14项静态交付检查通过；含本轮11项UI合同和最终稿20情景。",
          "任务与试题显示统一单字状态码，覆盖列表、摘要、导航、作答标题和管理选择器；完整标签通过独立full getter导出Excel。",
          "考试设置点击、命令、直接函数入口及练习转考试均拒绝/关闭，练习设置继续可用。",
          "任务卡动作去作答/去补交/查看详情；套题按钮与计分提交资格不变。",
          "Excel四表覆盖369条任务、868条试题、20个单字代码、81个数据空间；17767单元格逐格读回一致。",
          "V10全部48个顶层交付文件、79项原素材指纹及原内联题目作答脚本未改写。"
        ],
        "notVerified": [
          "真实浏览器48px效果、单行省略、窄屏布局、视觉一致性和真实颜色尚未原生验收。",
          "原生Excel显示/打印未实测；已做openpyxl读回、冻结筛选和数据对应核验。",
          "真实音频、后台恢复、跨标签、系统剪贴板及Finder未原生实测。",
          "原启动器未改；此前V10本环境实际端口绑定失败，本轮未重复尝试，完整启动链、重复启动和端口占用仍待用户本机验收。",
          "104条截图入口仅为预设步骤，本轮没有实际拍摄V11页面。"
        ],
        "testEvidence": [
          "离线脚本验证结果_261127_1130.json",
          "静态交付核对_261127_1130.json",
          "Excel对照表验证_261127_1130.json",
          "V0列表样式对照说明_261127_1130.md"
        ],
        "scopeNote": "受控DOM与CSS源码核对不等同原生排版验收；Excel为初始模拟数据快照，状态码随后续作答重算，稳定编号不变。"
      },
      "artifacts": [
        {
          "id": "v11-name-mapping-excel",
          "label": "任务与试题名称对照 Excel",
          "kind": "mapping-document",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地已生成并读回验证",
          "openable": false,
          "note": "可在本版工作台下载Excel，或复制文件位置手动打开；不是额外产品版本。",
          "displayName": "任务与试题名称对照_261127_1130.xlsx"
        },
        {
          "id": "v11-teacher-task-config",
          "label": "教师任务配置",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "仅本地，待确认",
          "openable": false,
          "note": "沿用既有任务配置，名称也使用本版短名。",
          "displayName": "学生端APP_v11_261127_1130"
        }
      ],
      "localFolderName": "学生端APP_v11_261127_1130",
      "localAvailable": true,
      "previousVersionLabel": "V10"
    },
    {
      "id": "student-app-v12-261127-1245",
      "version": "V12",
      "name": "作答记录与材料分页及过期书只读版",
      "generatedAt": "2026-11-27T13:00:56+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "caseCount": 49,
      "studentVisibleCaseCount": 46,
      "advancedCaseCount": 80,
      "captureRecipeCount": 104,
      "coverageMatrixRows": 72,
      "wordAcceptanceScenarioCount": 20,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "remarks": "仅本地，未更新GitHub。对应本轮记录、材料分页、错题集与过期书补充；原生排版待确认。 后续用户明确保留提交时间点、删除时长及整数正答率，由V13修正；V12产品原件保留。",
      "updates": [
        {
          "before": "记录主名称使用提交日期时间，摘要为任务名。",
          "after": "主名称为第N次作答，不显示具体提交时间；摘要为试题名及该套统计；选中记录成绩单标题同步序号。"
        },
        {
          "before": "三类训练短对话沿用整组同页。",
          "after": "短对话一题一页；长对话及独白按录音稿同页，仅显示本轮选入题目；正式任务原分页保留。"
        },
        {
          "before": "错题集结果沿用本地训练规则，缺少明确无历史限制。",
          "after": "错题集不提供作答记录入口，直接调用也不进入记录页。"
        },
        {
          "before": "已购两本书仍可进入学习。",
          "after": "改为已过期两本，卡片查看详情，只能浏览列表及保存答题卡；无题目、正确答案、解析或新记录写入。"
        }
      ],
      "verification": {
        "status": "本地完成，离线与静态核对通过，待原生及用户确认",
        "filesGenerated": true,
        "offlineTestsPassed": 291,
        "offlineSuiteCount": 13,
        "scriptSyntaxPassed": 9,
        "staticDeliveryChecksPassed": 14,
        "excelTaskRows": 369,
        "excelPaperRows": 868,
        "excelVerifiedCells": 17767,
        "wordAcceptanceScenariosPassedOffline": 20,
        "browserVerified": false,
        "audioVerified": false,
        "excelNativeVerified": false,
        "startupVerified": false,
        "deployed": false,
        "userAcceptance": "用户指出时间点/时长理解反了，由V13修正；未通过完整验收",
        "passed": [
          "13组291项实际源码受控DOM/媒体模型回归及9项语法通过；本轮6项覆盖记录、三类分页及过期书只读。",
          "记录摘要为试题名称及当前套题统计，次数为主文案，具体提交日期时间删除；保留整行进入及返回对应记录。",
          "同类题、错题巩固、错题集短对话一题一页；长对话和独白同录音稿只展示选定题；测试含独白18/20同页。",
          "错题集结果无作答记录，直接打开记录命令也不进入。",
          "两本已过期书仅查看详情、列表和学生保存答题卡；拦截过期书开始和暂存；直接答题卡路由刷新及作答中变为过期的分流受控DOM检查通过。",
          "14项静态交付核对及Excel17767单元格读回通过；V11顶层45份文件、79项素材指纹和原内联作答脚本不变。"
        ],
        "notVerified": [
          "真实浏览器排版、颜色、题面及答题卡视觉没有原生实测。",
          "真实音频、后台生命周期、跨标签、系统剪贴板、Finder及Excel原生显示未实测。",
          "沿用原启动器；此前端口绑定受环境限制，完整启动链、重复启动和端口占用未验收。",
          "104条截图预设已更新过期书和记录要求，本轮未实际拍摄截图。"
        ],
        "testEvidence": [
          "离线脚本验证结果_261127_1245.json",
          "本轮交互验证_261127_1245.json",
          "静态交付核对_261127_1245.json",
          "最终20情景核对结果_261127_1245.json",
          "Excel对照表验证_261127_1245.json"
        ],
        "scopeNote": "受控DOM执行和CSS静态检查不等同真实页面测试；不清空旧版浏览器数据，不部署GitHub。"
      },
      "artifacts": [
        {
          "id": "v12-name-mapping-excel",
          "label": "任务与试题名称对照 Excel",
          "kind": "mapping-document",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地生成并读回验证",
          "openable": false,
          "note": "本地实体文件；可在工作台下载或Finder按实际位置打开。",
          "displayName": "任务与试题名称对照_261127_1245.xlsx"
        },
        {
          "id": "v12-teacher-task-config",
          "label": "教师任务配置",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "仅本地，待确认",
          "openable": false,
          "note": "位于学生正式流程外。",
          "displayName": "学生端APP_v12_261127_1245"
        }
      ],
      "localFolderName": "学生端APP_v12_261127_1245",
      "localAvailable": true,
      "previousVersionLabel": "V11"
    },
    {
      "id": "student-app-v13-261127-1308",
      "version": "V13",
      "name": "记录时间点与整数正答率修正版",
      "generatedAt": "2026-11-27T13:11:27+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "caseCount": 49,
      "studentVisibleCaseCount": 46,
      "advancedCaseCount": 80,
      "captureRecipeCount": 104,
      "coverageMatrixRows": 72,
      "wordAcceptanceScenarioCount": 20,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "remarks": "仅本地，未更新GitHub。纠正时长/时间点误解：保留提交日期时间，删除用时；正答率统一整数展示，精度判定不变。原生视觉待确认。 后续用户反馈错题集入口仍可见及缩写难读，由V14修正；V13产品原件保留。",
      "updates": [
        {
          "before": "V12记录次行显示用时，隐藏提交日期时间。",
          "after": "保留第N次作答主文案，次行显示实际提交日期时间；不显示作答时长，submittedAt保存并在重开后仍显示原值。"
        },
        {
          "before": "部分正答率已是整数，摘要和管理工具仍可能出现小数。",
          "after": "所有正答率统一整数百分比，Excel同步0%格式；底层准确率和达标判断精度保留。"
        }
      ],
      "verification": {
        "status": "本地完成，离线及静态通过，待用户本机确认",
        "filesGenerated": true,
        "offlineTestsPassed": 293,
        "offlineSuiteCount": 14,
        "scriptSyntaxPassed": 9,
        "staticDeliveryChecksPassed": 14,
        "excelTaskRows": 369,
        "excelPaperRows": 868,
        "excelVerifiedCells": 17767,
        "wordAcceptanceScenariosPassedOffline": 20,
        "browserVerified": false,
        "audioVerified": false,
        "excelNativeVerified": false,
        "startupVerified": false,
        "deployed": false,
        "userAcceptance": "用户指出错题集残留入口并要求恢复名称，由V14修正；未通过完整验收",
        "passed": [
          "14组293项真实源码受控DOM/模型回归、9项脚本语法及14项静态交付检查通过。",
          "记录主文案第N次作答、次行真实提交日期时间（上海时区，分钟），删除作答时长；重开保持原submittedAt。",
          "正答率在列表、摘要、成绩单、作答记录、书籍摘要及管理工具显示整数；87.5%展示88%，内部精度和88%达标线下的未达标状态不变。",
          "Excel17767单元格读回通过，正答率显示格式改为0%，数据精度保留。",
          "V12已交付文件、79项素材指纹及原始题目内联脚本未改。"
        ],
        "notVerified": [
          "真实浏览器布局、字号与日期时间视觉未实测。",
          "真实音频、系统生命周期、跨标签及原生Excel显示未实测。",
          "沿用原本地启动器，完整启动链、重复启动和端口占用未在本轮实测；此前环境端口绑定受限。",
          "截图预设已更新，本轮未实际拍摄页面。"
        ],
        "testEvidence": [
          "离线脚本验证结果_261127_1308.json",
          "本轮交互验证_261127_1308.json",
          "静态交付核对_261127_1308.json",
          "最终20情景核对结果_261127_1308.json",
          "Excel对照表验证_261127_1308.json"
        ]
      },
      "artifacts": [
        {
          "id": "v13-name-mapping-excel",
          "label": "任务与试题名称对照 Excel",
          "kind": "mapping-document",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地生成并读回验证",
          "openable": false,
          "note": "本地实体文件；可在工作台下载或Finder按实际位置打开。",
          "displayName": "任务与试题名称对照_261127_1308.xlsx"
        },
        {
          "id": "v13-teacher-task-config",
          "label": "教师任务配置",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "仅本地，待确认",
          "openable": false,
          "note": "位于学生正式流程外。",
          "displayName": "学生端APP_v13_261127_1308"
        }
      ],
      "localFolderName": "学生端APP_v13_261127_1308",
      "localAvailable": true,
      "previousVersionLabel": "V12"
    },
    {
      "id": "student-app-v14-261127-1406",
      "version": "V14",
      "name": "错题集记录入口移除与中文名称恢复版",
      "generatedAt": "2026-11-27T14:11:18+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "caseCount": 49,
      "studentVisibleCaseCount": 46,
      "advancedCaseCount": 80,
      "captureRecipeCount": 104,
      "coverageMatrixRows": 72,
      "wordAcceptanceScenarioCount": 20,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "remarks": "仅本地，未更新GitHub。错题集成绩单移除记录入口，修复hidden被display样式覆盖；恢复中文完整任务及试题名，单行省略保留。原生视觉待确认。 后续用户指出存稿案例覆盖不完整，由V15补矩阵与清单；V14原件保留。",
      "updates": [
        {
          "before": "错题集成绩单只置hidden，display:flex可覆盖隐藏，入口可见但点击被拒绝。",
          "after": "非任务成绩单移除入口DOM，刷新保持；普通任务挂回可点击入口，补hidden强制隐藏样式。"
        },
        {
          "before": "任务、试题和高级案例使用一字状态缩写。",
          "after": "统一恢复完整中文状态名称，作答标题、记录摘要、管理选项和Excel同步；仍48px行高、超长单行省略。"
        }
      ],
      "verification": {
        "status": "本地完成，源码离线及静态检查通过，待原生及用户确认",
        "filesGenerated": true,
        "offlineTestsPassed": 295,
        "offlineSuiteCount": 15,
        "scriptSyntaxPassed": 9,
        "staticDeliveryChecksPassed": 14,
        "excelTaskRows": 369,
        "excelPaperRows": 868,
        "excelVerifiedCells": 17767,
        "wordAcceptanceScenariosPassedOffline": 20,
        "browserVerified": false,
        "audioVerified": false,
        "excelNativeVerified": false,
        "startupVerified": false,
        "deployed": false,
        "userAcceptance": "用户指出存稿模拟数据覆盖不足，V15补全；V14未通过完整验收",
        "passed": [
          "15组295项真实源码受控DOM/模型回归、9项语法及14项静态交付核对通过。",
          "错题集成绩单入口从DOM移除，刷新后仍不存在；切回普通任务成绩单重新挂回且点击进入记录。",
          "明确hidden与display:flex覆盖原因；新增DOM缺席断言和hidden强制隐藏CSS，避免只验证hidden属性。",
          "49任务163套及80高级案例恢复中文名称；作答标题、记录摘要、管理选项由统一getter输出；48px及单行省略声明保留。",
          "Excel映射369任务868试题17767单元格读回一致；工作簿显示名称改为本版中文名称，历史缩写字典明确标注为历史。",
          "V13已交付文件、79项素材及原内联题目作答脚本未改。"
        ],
        "notVerified": [
          "真实浏览器排版、按钮实际视觉、长名称省略效果未原生实测。",
          "真实音频、OS生命周期、跨标签、系统剪贴板及Excel原生显示未实测。",
          "沿用原启动器，完整启动链、重复启动及端口占用未实测；此前环境端口绑定受限。",
          "104条截图预设为准备状态，本轮没有实际拍摄页面。"
        ],
        "testEvidence": [
          "离线脚本验证结果_261127_1406.json",
          "本轮交互验证_261127_1406.json",
          "静态交付核对_261127_1406.json",
          "最终20情景核对结果_261127_1406.json",
          "Excel对照表验证_261127_1406.json"
        ]
      },
      "artifacts": [
        {
          "id": "v14-name-mapping-excel",
          "label": "任务与试题名称对照 Excel",
          "kind": "mapping-document",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地生成并读回验证",
          "openable": false,
          "note": "本地实体文件；可在工作台下载或Finder按实际位置打开。",
          "displayName": "任务与试题名称对照_261127_1406.xlsx"
        },
        {
          "id": "v14-teacher-task-config",
          "label": "教师任务配置",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "仅本地，待确认",
          "openable": false,
          "note": "位于学生正式流程外。",
          "displayName": "学生端APP_v14_261127_1406"
        }
      ],
      "localFolderName": "学生端APP_v14_261127_1406",
      "localAvailable": true,
      "previousVersionLabel": "V13"
    },
    {
      "id": "student-app-v15-261127-1503",
      "version": "V15",
      "name": "存稿全状态对照与案例清单版",
      "generatedAt": "2026-11-27T15:12:09+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "caseCount": 89,
      "studentVisibleCaseCount": 78,
      "advancedCaseCount": 120,
      "captureRecipeCount": 144,
      "coverageMatrixRows": 659,
      "wordAcceptanceScenarioCount": 20,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "remarks": "仅本地，未更新GitHub。G组40个任务提供存稿/无存稿全状态对照；新增本版案例清单HTML、Excel及文字版，后续每轮案例同步清单。真实页面待确认。 后续用户指出案例重复、加权统计、全任务达标后公布及未提交标签问题，由V16修正，V15原件保留。",
      "updates": [
        {
          "before": "默认49任务163套中仅8套存稿，未全交叉组合模式、公布、补交、时间及成功历史。",
          "after": "保留旧案例，追加40任务496套；480种目标条件有/无存稿成对，另16套解锁前置，默认共248套有存稿。"
        },
        {
          "before": "名称对照表缺少列表按钮、提交结果、存稿筛选及完整案例覆盖证明。",
          "after": "从本版数据生成可筛选案例清单及Excel/文字版，覆盖全部默认659套、120高级演练和144截图入口；工作台与版本中心提供入口，写入后续维护约定。"
        }
      ],
      "verification": {
        "status": "本地案例及清单完成，离线与静态通过，待原生及用户确认",
        "filesGenerated": true,
        "offlineTestsPassed": 338,
        "offlineSuiteCount": 16,
        "scriptSyntaxPassed": 10,
        "staticDeliveryChecksPassed": 15,
        "excelTaskRows": 569,
        "excelPaperRows": 2100,
        "excelVerifiedCells": 38015,
        "wordAcceptanceScenariosPassedOffline": 20,
        "browserVerified": false,
        "audioVerified": false,
        "excelNativeVerified": false,
        "startupVerified": false,
        "deployed": false,
        "userAcceptance": "用户指出目录与规则偏差，V16修正；V15未通过完整验收",
        "passed": [
          "16组338项实际源码/受控DOM回归，10项脚本语法及15项静态交付核对通过。",
          "新增40组任务、496套题；480套目标覆盖2模式×2公布×2补交×5时间/解锁状态×6成功历史×2存稿状态，另16套解锁前置。",
          "矩阵有存稿240套、无存稿240套，组合无缺漏；默认总89任务659套，248套有存稿。",
          "480套目标列表条件受控DOM逐项核对；144套已开始有存稿逐一恢复7题答案、180秒断点且恢复不计次，提交按当前截止和曾达标校验。",
          "本版案例清单含可筛选HTML、Excel和文字版；默认有存稿筛选，全部659套与480矩阵目标逐格读回20502单元格。",
          "全名称映射569任务2100试题38015单元格读回；V14文件与原素材、题目内联脚本保留。"
        ],
        "notVerified": [
          "真实浏览器页面排版、HTML筛选交互视觉和案例Excel原生显示未实测。",
          "真实音频、后台/系统生命周期和跨标签未原生实测。",
          "沿用原启动器，本轮完整启动链、重复启动及端口占用未实测；此前环境端口绑定受限。",
          "144个截图入口是预设，没有实际拍摄本版页面。"
        ],
        "testEvidence": [
          "离线脚本验证结果_261127_1503.json",
          "本轮交互验证_261127_1503.json",
          "案例清单核对_261127_1503.json",
          "静态交付核对_261127_1503.json",
          "最终20情景核对结果_261127_1503.json"
        ]
      },
      "artifacts": [
        {
          "id": "v15-name-mapping-excel",
          "label": "任务与试题名称对照 Excel",
          "kind": "mapping-document",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地生成并读回验证",
          "openable": false,
          "note": "本地实体文件；可在工作台下载或Finder按实际位置打开。",
          "displayName": "任务与试题名称对照_261127_1503.xlsx"
        },
        {
          "id": "v15-teacher-task-config",
          "label": "教师任务配置",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "仅本地，待确认",
          "openable": false,
          "note": "位于学生正式流程外。",
          "displayName": "学生端APP_v15_261127_1503"
        },
        {
          "id": "v15-case-checklist",
          "label": "本版案例清单（筛选存稿）",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地生成，数据已核对，原生页面待确认",
          "openable": false,
          "note": "默认筛选有存稿；可搜索任务编号和状态。初始快照，不自动清理演示记录。",
          "displayName": "学生端APP_v15_261127_1503"
        },
        {
          "id": "v15-case-checklist-excel",
          "label": "本版完整案例清单 Excel",
          "kind": "mapping-document",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地已生成并读回",
          "openable": false,
          "note": "清单网页提供下载，亦可复制实体文件路径打开。",
          "displayName": "案例清单_261127_1503.xlsx"
        }
      ],
      "draftMatrixTargetCount": 480,
      "localFolderName": "学生端APP_v15_261127_1503",
      "localAvailable": true,
      "previousVersionLabel": "V14"
    },
    {
      "id": "student-app-v16-261127-1612",
      "version": "V16",
      "name": "案例归并重编号与任务统计规则修正版",
      "generatedAt": "2026-11-27T16:35:27+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "caseCount": 49,
      "studentVisibleCaseCount": 41,
      "advancedCaseCount": 15,
      "captureRecipeCount": 66,
      "coverageMatrixRows": 528,
      "wordAcceptanceScenarioCount": 20,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "remarks": "V16已于前轮部署至GitHub Pages；页面及声音仍待实测。PRD v2按本地Skill v0.3.31另起工作稿，正式Word与图文验收尚未完成；本轮未更新GitHub。",
      "updates": [
        {
          "before": "旧案例与存稿矩阵直接叠加，89任务659套中有同配置同条件重复项。",
          "after": "49任务组528套，T/P重编号，659条旧新映射及248套存稿保留，组键/套题指纹唯一。"
        },
        {
          "before": "曾达标套题最新结果按题数加权。",
          "after": "仅对曾达标套题各自最新正答率求平均，最新未达标也纳入；整数显示。"
        },
        {
          "before": "擅自提供全部套题达标后公布设置。",
          "after": "删除该选项和自动行为，任务完成与公布互不推导。"
        },
        {
          "before": "已公布但未提交，截止前也显示正答率--。",
          "after": "截止前不显示；过截止后且已公布才显示--，不设达标线也相同。"
        }
      ],
      "verification": {
        "status": "本地完成，源码/受控DOM及静态核对通过，待原生及用户确认",
        "filesGenerated": true,
        "offlineTestsPassed": 243,
        "offlineSuiteCount": 17,
        "scriptSyntaxPassed": 10,
        "staticDeliveryChecksPassed": 17,
        "excelTaskRows": 109,
        "excelPaperRows": 648,
        "excelVerifiedCells": 10787,
        "caseChecklistVerifiedCells": 8840,
        "wordAcceptanceScenariosPassedOffline": 20,
        "browserVerified": false,
        "audioVerified": false,
        "excelNativeVerified": false,
        "startupVerified": false,
        "deployed": true,
        "userAcceptance": "待用户本地确认",
        "passed": [
          "默认任务按模式、时间、公布、补交、达标线、解锁/公布设置及任务完成状态归并：89任务659套→49组528套，248套存稿保留。",
          "任务组键与组内初始套题状态指纹均无重复，任务T01起连续编号、作答过程P01起；旧659个套题入口均映射新位置，存稿/成功次数/曾达标状态逐条比对保留。",
          "480种旧存稿交叉条件均映射到新位置，全部可恢复存稿实际执行恢复且不计次。",
          "任务正答率只对曾达标套题的各自最新正答率求平均，最新未达标仍纳入；不同题数60%与80%均值70%，不按题数加权。",
          "任务全部套题曾达标才完成，完成不会自动公布；删除全部达标后公布选项及行为，旧策略补丁按手动处理。",
          "未公布不显示标签；截止前无成功记录不显示，截止后且已公布才显示正答率--，含0%达标线和考试/练习。",
          "17组243项离线合同、10项语法与17项静态交付核对通过；新目录和导航合同按去重结果重建，计数不能直接与含重复入口的旧版相比。",
          "本版清单HTML/Excel/文字同步，包含659条旧新编号对照；V15顶层54份文件、79项素材与原内联题目脚本不变。"
        ],
        "notVerified": [
          "真实浏览器列表、编号显示、筛选及省略效果未原生实测。",
          "真实音频、系统生命周期、跨标签及Excel原生显示未实测。",
          "沿用原启动器，本轮完整启动链、重复启动及端口占用未实测；此前环境端口绑定受限。",
          "66个截图入口是预设，本轮未实际拍摄截图。"
        ],
        "latestOverrides": [
          "Word情景14采用本轮确认：截止前未提交不显示正答率标签；过截止后且公布才显示--。",
          "任务统计与任务完成/答案公布分离使用本轮用户确认。"
        ],
        "testEvidence": [
          "离线脚本验证结果_261127_1612.json",
          "本轮交互验证_261127_1612.json",
          "案例清单核对_261127_1612.json",
          "静态交付核对_261127_1612.json",
          "最终20情景核对结果_261127_1612.json"
        ]
      },
      "artifacts": [
        {
          "id": "student-app-v16-prd-v2-261127_1841-reader",
          "label": "PRD v2 文字工作稿（原Skill，待图证与验收）",
          "kind": "prd-draft",
          "ownerConversationId": "student-app-current-thread",
          "status": "正文与静态字段归属已修订；真实图证、Word实物和正式发布未完成",
          "openable": false,
          "note": "按V16真实代码修订，保留正常操作与独立实现差异；静态检查不等于页面或Word验收。本轮没有更新GitHub。",
          "updatedAt": "2026-11-27T20:09:26.022829+08:00",
          "displayName": "学生端APP_PRD_v2_261127_1809"
        },
        {
          "id": "v16-name-mapping-excel",
          "label": "任务与试题名称对照 Excel",
          "kind": "mapping-document",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地生成并读回验证",
          "openable": false,
          "note": "本地实体文件；可在工作台下载或Finder按实际位置打开。",
          "displayName": "任务与试题名称对照_261127_1612.xlsx"
        },
        {
          "id": "v16-teacher-task-config",
          "label": "教师任务配置",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "仅本地，待确认",
          "openable": false,
          "note": "位于学生正式流程外。",
          "displayName": "学生端APP_v16_261127_1612"
        },
        {
          "id": "v16-case-checklist",
          "label": "本版案例清单（含旧新编号对照）",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地生成，数据已核对，原生页面待确认",
          "openable": false,
          "note": "按新编号与存稿筛选，Excel含旧659条编号映射；初始快照，不自动清理演示记录。",
          "displayName": "学生端APP_v16_261127_1612"
        },
        {
          "id": "v16-case-checklist-excel",
          "label": "本版完整案例清单 Excel",
          "kind": "mapping-document",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地已生成并读回",
          "openable": false,
          "note": "按新编号与存稿筛选，Excel含旧659条编号映射；初始快照，不自动清理演示记录。",
          "displayName": "案例清单_261127_1612.xlsx"
        },
        {
          "id": "student-app-v16-prd-v1-261127_1656-reader",
          "label": "历史参考 v1 · PRD正文核对稿（待图证）",
          "kind": "prd-draft",
          "ownerConversationId": "student-app-current-thread",
          "status": "历史参考；未按本地Skill完整构建，不作本轮正式PRD",
          "openable": false,
          "note": "保留实体历史文件；本轮作者输入未使用旧稿。后续以PRD v2独立工作稿和检查记录继续。",
          "displayName": "学生端APP_PRD_v1_261127_1643"
        },
        {
          "id": "student-app-v16-prd-v1-261127_1656-questions",
          "label": "历史参考 v1 · PRD独立确认页",
          "kind": "prd-draft",
          "ownerConversationId": "student-app-current-thread",
          "status": "历史参考；未按本地Skill完整构建，不作本轮正式PRD",
          "openable": false,
          "note": "保留实体历史文件；本轮作者输入未使用旧稿。后续以PRD v2独立工作稿和检查记录继续。",
          "displayName": "学生端APP_PRD_v1_261127_1643"
        },
        {
          "id": "student-app-v16-prd-v1-261127_1656-progress",
          "label": "历史参考 v1 · 本轮PRD入口与进度",
          "kind": "prd-draft",
          "ownerConversationId": "student-app-current-thread",
          "status": "历史参考；未按本地Skill完整构建，不作本轮正式PRD",
          "openable": false,
          "note": "保留实体历史文件；本轮作者输入未使用旧稿。后续以PRD v2独立工作稿和检查记录继续。",
          "displayName": "学生端APP_PRD_v1_261127_1643"
        }
      ],
      "draftMatrixTargetCount": 480,
      "online": {
        "url": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v16_261127_1612/index.html",
        "workbenchUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v16_261127_1612/workbench_261126_1035.html",
        "versionCenterUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/",
        "repositoryUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126",
        "branch": "main",
        "commit": "45d4007a067f8c2d7cc655695d50663f73832d83",
        "catalogCommit": "fcc25f90c1d75b989686f7c8b043243758b5ee76",
        "runUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126/actions/runs/45974442489",
        "status": "前轮V16已部署；本轮重新核对Pages deploy成功。本轮PRD仅本地，未发布。",
        "checkedAt": "2026-11-27T18:51:48.324491+08:00",
        "httpVerified": false,
        "browserVerified": false,
        "audioVerified": false,
        "catalogSync": "此前线上V3/V4/V16入口已更新；本轮完整规范索引和PRD条目尚未上传"
      },
      "localFolderName": "学生端APP_v16_261127_1612",
      "localAvailable": true,
      "previousVersionLabel": "V15"
    },
    {
      "id": "student-app-v17-261130-1355",
      "version": "V17",
      "name": "成绩单权限、书籍返回和案例去重",
      "generatedAt": "2026-11-30T14:06:52+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 49,
      "studentVisibleCaseCount": 41,
      "advancedCaseCount": 15,
      "captureRecipeCount": 66,
      "coverageMatrixRows": 523,
      "artifacts": [
        {
          "id": "student-app-v17-261130-1355-cases",
          "label": "V17 案例清单",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地文件已生成",
          "openable": false,
          "note": "本轮 V17 的独立文件。",
          "displayName": "学生端APP_v17_261130_1355"
        },
        {
          "id": "student-app-v17-261130-1355-teacher",
          "label": "教师任务配置",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地文件已生成",
          "openable": false,
          "note": "本轮 V17 的独立文件。",
          "displayName": "学生端APP_v17_261130_1355"
        },
        {
          "id": "student-app-v17-261130-1355-cases-excel",
          "label": "V17 案例及旧新编号 Excel",
          "kind": "mapping-document",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地文件已生成",
          "openable": false,
          "note": "Excel 可在案例清单或工作台下载。",
          "displayName": "案例清单_261130_1355.xlsx"
        },
        {
          "id": "student-app-v17-261130-1355-names-excel",
          "label": "V17 任务与试题名称对照 Excel",
          "kind": "mapping-document",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地文件已生成",
          "openable": false,
          "note": "Excel 可在案例清单或工作台下载。",
          "displayName": "任务与试题名称对照_261130_1355.xlsx"
        },
        {
          "id": "student-app-v17-261130-1355-rules",
          "label": "V17 作答规则补充",
          "kind": "prd-draft",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地文件已生成",
          "openable": false,
          "note": "本轮 V17 的独立文件。",
          "displayName": "学生端APP听力作答PRD补充_v17_261130_1355.md"
        },
        {
          "id": "student-app-v17-flow-analysis-261130-1425",
          "label": "V17 功能页面与完整流程梳理",
          "kind": "flow-document",
          "ownerConversationId": "source-unverified-v17-flow-261130-1425",
          "status": "文档已生成，480组组合及4项回归通过；未实测原生浏览器",
          "openable": false,
          "note": "仅新增V17说明文档；25张矢量图、31页PDF、SVG、Mermaid源稿。按V17实际运行代码，未读旧流程图。真实对话ID未知。",
          "displayName": "V17完整流程梳理_261130_1425"
        }
      ],
      "remarks": "本地 V17。新权限规则优先，PRD 补充随版保存。真实浏览器页面待确认。",
      "updates": [
        {
          "before": "成绩单解析与巩固要求已有作答且曾达标，未校验是否还能作答。",
          "after": "公布答案且截止后没有补交资格才开放解析与巩固。无记录也可查看并练习未答题。"
        },
        {
          "before": "旧成绩入口可能沿用上一个任务的成绩上下文。",
          "after": "书籍及地图旧成绩使用独立上下文，返回打开成绩单的页面。"
        },
        {
          "before": "部分套题仅模拟分数或具体选项不同。",
          "after": "从 528 套归并为 523 套，保留全对、零分、次数与存稿等有实际区别的案例。"
        },
        {
          "before": "任务名省略后无鼠标提示。",
          "after": "悬浮任务卡及任务详情的两处标题时显示完整名称。"
        }
      ],
      "verification": {
        "status": "本地完成，受控 DOM 与数据回归通过，待真实页面确认",
        "filesGenerated": true,
        "offlineTestsPassed": 247,
        "offlineSuiteCount": 18,
        "scriptSyntaxPassed": 10,
        "browserVerified": false,
        "audioVerified": false,
        "excelNativeVerified": false,
        "startupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户本地确认",
        "passed": [
          "成绩单权限随公布、截止、补交及既往达标记录变化。零记录可进入解析和未答题巩固。",
          "书籍存档成绩使用独立上下文，返回原书籍目录及滚动位置。",
          "任务卡、详情标题及信息卡均提供真实全称 title，未改列表样式。",
          "49 组 523 套、248 个存稿，528 个 V16 编号全部有新位置，Excel 已读回。"
        ],
        "notVerified": [
          "内置浏览器连接超时，本机无头浏览器未启动成功。",
          "悬浮提示实际渲染、音频、真机与启动器完整图形路径尚未实测。"
        ],
        "testEvidence": [
          "离线脚本验证结果_261130_1355.json",
          "案例清单核对_261130_1355.json",
          "Excel对照表验证_261130_1355.json"
        ]
      },
      "localFolderName": "学生端APP_v17_261130_1355",
      "localAvailable": true,
      "previousVersionLabel": "V16"
    },
    {
      "id": "student-app-v18-261130-1414",
      "version": "V18",
      "name": "解析与错题巩固提示按原因细分",
      "generatedAt": "2026-11-30T14:20:00+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 49,
      "studentVisibleCaseCount": 41,
      "advancedCaseCount": 15,
      "captureRecipeCount": 66,
      "coverageMatrixRows": 523,
      "artifacts": [
        {
          "id": "student-app-v18-261130-1414-cases",
          "label": "V18 案例清单",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地文件已生成",
          "openable": false,
          "note": "本轮 V18 的独立文件。",
          "displayName": "学生端APP_v18_261130_1414"
        },
        {
          "id": "student-app-v18-261130-1414-teacher",
          "label": "教师任务配置",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地文件已生成",
          "openable": false,
          "note": "本轮 V18 的独立文件。",
          "displayName": "学生端APP_v18_261130_1414"
        },
        {
          "id": "student-app-v18-261130-1414-cases-excel",
          "label": "V18 案例及旧新编号 Excel",
          "kind": "mapping-document",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地文件已生成",
          "openable": false,
          "note": "Excel 可在案例清单或工作台下载。",
          "displayName": "案例清单_261130_1414.xlsx"
        },
        {
          "id": "student-app-v18-261130-1414-names-excel",
          "label": "V18 任务与试题名称对照 Excel",
          "kind": "mapping-document",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地文件已生成",
          "openable": false,
          "note": "Excel 可在案例清单或工作台下载。",
          "displayName": "任务与试题名称对照_261130_1414.xlsx"
        },
        {
          "id": "student-app-v18-261130-1414-rules",
          "label": "V18 作答规则补充",
          "kind": "prd-draft",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地文件已生成",
          "openable": false,
          "note": "本轮 V18 的独立文件。",
          "displayName": "学生端APP听力作答PRD补充_v18_261130_1414.md"
        },
        {
          "id": "student-app-v18-261130-1414-copy",
          "label": "V18 提示文案分支对照",
          "kind": "prd-draft",
          "ownerConversationId": "student-app-current-thread",
          "status": "已按本轮确认保存",
          "openable": false,
          "note": "多条件采用可见、开始、公布、达标、截止的优先级。",
          "displayName": "提示文案确认_261130_1414.md"
        }
      ],
      "remarks": "本地 V18，成绩单拒绝提示逐原因展示；未达标数值使用当前教师配置。页面提示未原生实测。",
      "updates": [
        {
          "before": "解析与巩固使用含“或”的合并原因提示。",
          "after": "共用当前原因判断，分别显示未公布、未达标及任务尚未截止等提示。"
        },
        {
          "before": "未达标提示未指出教师设置的实际达标线。",
          "after": "使用“您还没有达到老师设置的70%达标线，请重新作答”，70读取当前任务配置。"
        }
      ],
      "verification": {
        "status": "源码及受控DOM回归通过，提示页面像素待实测",
        "filesGenerated": true,
        "offlineTestsPassed": 253,
        "offlineSuiteCount": 19,
        "scriptSyntaxPassed": 10,
        "browserVerified": false,
        "audioVerified": false,
        "excelNativeVerified": false,
        "startupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户本地确认",
        "passed": [
          "6项专门回归覆盖单一原因、动态达标线、多个入口和可查看分支。",
          "49组523套和248个存稿保持，V17至V18编号映射已生成并核对。",
          "案例Excel及名称对照Excel均已读回验证。"
        ],
        "notVerified": [
          "本轮未执行原生浏览器弹窗像素及真机测试。"
        ],
        "testEvidence": [
          "V18回归验证结果_261130_1414.json",
          "案例清单核对_261130_1414.json",
          "Excel对照表验证_261130_1414.json"
        ]
      },
      "localFolderName": "学生端APP_v18_261130_1414",
      "localAvailable": true,
      "previousVersionLabel": "V17"
    },
    {
      "id": "student-app-v19-261130-1424",
      "version": "V19",
      "name": "已达标且公布后立即开放解析",
      "generatedAt": "2026-11-30T14:27:30+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 49,
      "studentVisibleCaseCount": 41,
      "advancedCaseCount": 15,
      "captureRecipeCount": 66,
      "coverageMatrixRows": 523,
      "artifacts": [
        {
          "id": "student-app-v19-261130-1424-cases",
          "label": "V19 案例清单",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地文件已生成",
          "openable": false,
          "note": "本轮 V19 的独立文件。",
          "displayName": "学生端APP_v19_261130_1424"
        },
        {
          "id": "student-app-v19-261130-1424-teacher",
          "label": "教师任务配置",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地文件已生成",
          "openable": false,
          "note": "本轮 V19 的独立文件。",
          "displayName": "学生端APP_v19_261130_1424"
        },
        {
          "id": "student-app-v19-261130-1424-cases-excel",
          "label": "V19 案例及旧新编号 Excel",
          "kind": "mapping-document",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地文件已生成",
          "openable": false,
          "note": "Excel 可在案例清单或工作台下载。",
          "displayName": "案例清单_261130_1424.xlsx"
        },
        {
          "id": "student-app-v19-261130-1424-names-excel",
          "label": "V19 任务与试题名称对照 Excel",
          "kind": "mapping-document",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地文件已生成",
          "openable": false,
          "note": "Excel 可在案例清单或工作台下载。",
          "displayName": "任务与试题名称对照_261130_1424.xlsx"
        },
        {
          "id": "student-app-v19-261130-1424-rules",
          "label": "V19 作答规则补充",
          "kind": "prd-draft",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地文件已生成",
          "openable": false,
          "note": "本轮 V19 的独立文件。",
          "displayName": "学生端APP听力作答PRD补充_v19_261130_1424.md"
        },
        {
          "id": "student-app-v19-261130-1424-copy",
          "label": "V19 提示文案分支对照",
          "kind": "prd-draft",
          "ownerConversationId": "student-app-current-thread",
          "status": "已按本轮确认保存",
          "openable": false,
          "note": "多条件采用可见、开始、公布、达标的优先级。",
          "displayName": "提示文案确认_261130_1424.md"
        },
        {
          "id": "student-app-v19-261130-1424-permission",
          "label": "V19 我的成绩单权限确认",
          "kind": "prd-draft",
          "ownerConversationId": "student-app-current-thread",
          "status": "已按本轮确认修正",
          "openable": false,
          "note": "已达标且已公布立即开放，截止后禁止补交额外开放。",
          "displayName": "我的成绩单权限确认_v19_261130_1424.md"
        }
      ],
      "remarks": "本地 V19，纠正已达标仍被截止时间拦截。未做原生页面实测。",
      "updates": [
        {
          "before": "已达标且答案已公布时，截止前仍隐藏解析与错题巩固并弹出拦截提示。",
          "after": "曾经达标且答案已公布即开放解析与错题巩固，不要求截止；截止后禁止补交仍向未达标及无记录学生开放。"
        },
        {
          "before": "案例清单按错误的截止限制标注解析权限。",
          "after": "从当前 V19 数据重导案例清单和Excel，49组523套及248存稿保留，V18编号均有对应。"
        }
      ],
      "verification": {
        "status": "源码与受控DOM回归通过，待用户页面确认",
        "filesGenerated": true,
        "offlineTestsPassed": 256,
        "offlineSuiteCount": 20,
        "scriptSyntaxPassed": 6,
        "browserVerified": false,
        "audioVerified": false,
        "excelNativeVerified": false,
        "startupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户本地确认",
        "passed": [
          "练习/考试、公布、曾经达标、截止、补交设置32种组合核对。",
          "实际80%成绩单从题目解析入口进入，返回后可开始4道错题的巩固，正式记录保持1次。",
          "先达标后未达标仍可查看；未公布仍拦截；截止后禁止补交的空记录仍可查看。",
          "49组523套和248个存稿、523条V18到V19对应清单已核对。"
        ],
        "notVerified": [
          "本轮没有真实浏览器截图与弹窗像素验收。"
        ],
        "testEvidence": [
          "V19回归验证结果_261130_1424.json",
          "案例清单核对_261130_1424.json",
          "Excel对照表验证_261130_1424.json"
        ]
      },
      "localFolderName": "学生端APP_v19_261130_1424",
      "localAvailable": true,
      "previousVersionLabel": "V18"
    },
    {
      "id": "student-app-v20-261130-1433",
      "version": "V20",
      "name": "未达标提示补充受限功能说明",
      "generatedAt": "2026-11-30T14:34:21+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 49,
      "studentVisibleCaseCount": 41,
      "advancedCaseCount": 15,
      "captureRecipeCount": 66,
      "coverageMatrixRows": 523,
      "artifacts": [
        {
          "id": "student-app-v20-261130-1433-cases",
          "label": "V20 案例清单",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地生成并核对",
          "openable": false,
          "note": "本版实体文件",
          "displayName": "学生端APP_v20_261130_1433"
        },
        {
          "id": "student-app-v20-261130-1433-cases-excel",
          "label": "V20 案例和编号对照 Excel",
          "kind": "mapping-document",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地生成并核对",
          "openable": false,
          "note": "本版实体文件",
          "displayName": "案例清单_261130_1433.xlsx"
        },
        {
          "id": "student-app-v20-261130-1433-names-excel",
          "label": "V20 任务与试题名称对照 Excel",
          "kind": "mapping-document",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地生成并核对",
          "openable": false,
          "note": "本版实体文件",
          "displayName": "任务与试题名称对照_261130_1433.xlsx"
        },
        {
          "id": "student-app-v20-261130-1433-copy",
          "label": "V20 提示文案确认",
          "kind": "prd-draft",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地生成并核对",
          "openable": false,
          "note": "本版实体文件",
          "displayName": "V20提示文案确认_261130_1433.md"
        },
        {
          "id": "student-app-v20-261130-1433-teacher",
          "label": "教师任务配置",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地生成并核对",
          "openable": false,
          "note": "本版实体文件",
          "displayName": "学生端APP_v20_261130_1433"
        },
        {
          "id": "student-app-v20-merged-flows-261130_1445",
          "label": "V20 独立完整流程与PDF字体修复版",
          "kind": "flow-document",
          "ownerConversationId": "source-unverified-v20-flow-261130_1445",
          "status": "8图合并完成，480组状态与9项回归通过；PDF双引擎文字可见",
          "openable": false,
          "note": "文档修订，不新增产品版本；主PDF嵌入中文字体，另附矢量轮廓兼容版。真实对话ID未知。",
          "displayName": "V20合并流程修订版_261130_1445"
        },
        {
          "id": "student-app-v20-github-release-261130_1445",
          "label": "V20 GitHub发布副本及验证记录",
          "kind": "release-copy",
          "openable": false,
          "status": "Pages发布成功",
          "note": "关联V20产品版本；仅适配发布副本管理入口，原始V20未修改。",
          "displayName": "GitHub_V20发布_261130_1445"
        },
        {
          "id": "student-app-v20-standard-drawio-261130_1510",
          "label": "V20 标准流程重绘与逐条件展开",
          "kind": "flow-document",
          "ownerConversationId": "source-unverified-v20-standard-261130_1510",
          "status": "7图及draw.io源文件已生成，12288组权限与重做判断核对通过",
          "openable": false,
          "note": "去匿名圆点、规范起止／处理／判断与箭头；复杂权限在本图内完整展开。原生编辑器连接超时，导入未实测。真实对话ID未知。",
          "displayName": "V20标准流程图重绘_261130_1510"
        }
      ],
      "remarks": "V20 已部署至原GitHub仓库，原首页进入V20；未达标提示及成绩单权限9项回归通过，原生页面和音频待验收。",
      "updates": [
        {
          "before": "您还没有达到老师设置的70%达标线，请重新作答",
          "after": "您还没有达到老师设置的70%达标线，暂时无法查看解析和进行错题巩固。请重新作答。70随任务配置变化。"
        }
      ],
      "verification": {
        "status": "提示和权限相关9项回归通过，页面像素待实测",
        "filesGenerated": true,
        "offlineTestsPassed": 9,
        "offlineSuiteCount": 2,
        "browserVerified": false,
        "audioVerified": false,
        "excelNativeVerified": false,
        "startupVerified": false,
        "deployed": true,
        "userAcceptance": "待用户本地确认",
        "passed": [
          "当前提示文案及70、85、87.5动态达标线检查通过。",
          "已达标且公布后立即开放解析和巩固的32种组合保持通过。",
          "49组523套及248存稿保留，V19至V20编号映射和Excel读回通过。"
        ],
        "notVerified": [
          "真实浏览器弹窗像素与真机未实测。"
        ],
        "testEvidence": [
          "V20提示验证_261130_1433.json",
          "案例清单核对_261130_1433.json",
          "Excel对照表验证_261130_1433.json"
        ]
      },
      "online": {
        "url": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v20_261130_1433/index.html",
        "workbenchUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v20_261130_1433/workbench_261126_1035.html",
        "versionCenterUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/",
        "repositoryUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126",
        "branch": "main",
        "status": "GitHub Pages build和deploy成功；原首页进入V20，页面交互和声音待验收",
        "browserVerified": false,
        "audioVerified": false,
        "commit": "c006f3755a11070067bece9df0058e3dead04496",
        "runUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126/actions/runs/46369385493",
        "deployedAt": "2026-11-30T06:52:43Z",
        "checkedAt": "2026-11-30T14:53:00+08:00",
        "httpVerified": false,
        "catalogSync": "本轮统一规范索引公开投影已上传，发布结果同步中"
      },
      "localFolderName": "学生端APP_v20_261130_1433",
      "localAvailable": true,
      "previousVersionLabel": "V19"
    },
    {
      "id": "student-app-v21-261130-1452",
      "version": "V21",
      "name": "自主购买书籍成绩记录与过期查看修复",
      "generatedAt": "2026-11-30T15:04:26+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 49,
      "studentVisibleCaseCount": 41,
      "advancedCaseCount": 15,
      "captureRecipeCount": 66,
      "coverageMatrixRows": 523,
      "bookCount": 4,
      "bookPaperCaseCount": 168,
      "savedBookAttempts": 28,
      "artifacts": [
        {
          "id": "student-app-v21-261130-1452-cases",
          "label": "V21 全部任务案例",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地实体文件已生成并核对",
          "openable": false,
          "note": "本版文件；未更新GitHub。",
          "displayName": "学生端APP_v21_261130_1452"
        },
        {
          "id": "student-app-v21-261130-1452-book-cases",
          "label": "V21 书籍案例及权限清单",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地实体文件已生成并核对",
          "openable": false,
          "note": "本版文件；未更新GitHub。",
          "displayName": "学生端APP_v21_261130_1452"
        },
        {
          "id": "student-app-v21-261130-1452-case-excel",
          "label": "V21 案例清单与书籍逐次成绩 Excel",
          "kind": "mapping-document",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地实体文件已生成并核对",
          "openable": false,
          "note": "本版文件；未更新GitHub。",
          "displayName": "案例清单_261130_1452.xlsx"
        },
        {
          "id": "student-app-v21-261130-1452-name-excel",
          "label": "V21 任务与试题名称对照 Excel",
          "kind": "mapping-document",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地实体文件已生成并核对",
          "openable": false,
          "note": "本版文件；未更新GitHub。",
          "displayName": "任务与试题名称对照_261130_1452.xlsx"
        },
        {
          "id": "student-app-v21-261130-1452-book-rules",
          "label": "V21 书籍规则说明",
          "kind": "prd-draft",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地实体文件已生成并核对",
          "openable": false,
          "note": "本版文件；未更新GitHub。",
          "displayName": "学生端APP书籍规则补充_v21_261130_1452.md"
        },
        {
          "id": "student-app-v21-261130-1452-teacher",
          "label": "教师任务配置",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "本地实体文件已生成并核对",
          "openable": false,
          "note": "本版文件；未更新GitHub。",
          "displayName": "学生端APP_v21_261130_1452"
        }
      ],
      "remarks": "本地V21，保留V20及其线上部署。书籍取消教师达标与截止规则，过期共用目录并允许多次记录查看。本版未更新GitHub；原生页面待确认。",
      "updates": [
        {
          "before": "书籍目录正答率为静态值，成绩单使用固定结果，缺少按书籍及试题隔离的多次成功作答。",
          "after": "改为真实持久化的书籍作答记录；列表取最新一次，历史可打开对应成绩单，0%也保存。书籍和单元汇总按各套最新正确题数与对应总题数统计。"
        },
        {
          "before": "自主购买书籍未形成清晰独立于教师任务的成绩与权限链路。",
          "after": "有效书籍开放作答、重新作答、解析和巩固，无教师达标线、截止及补交限制。书籍之间及正式任务之间记录隔离。"
        },
        {
          "before": "已过期书籍进入独立简化页面，目录和已激活书籍不同，无法查看完整多次记录。",
          "after": "与有效书籍共用目录、成绩单和记录页面，可看历史成绩及答题卡；禁止新作答和具体题目、解析、同类题、巩固。作答期间过期不新增记录。"
        },
        {
          "before": "书籍案例未覆盖完整的多次作答成绩查看。",
          "after": "2本有效、2本已过期，每本42套题，包含无记录、首次、多次；共168书籍试题案例与28条初始成功记录，附清单和Excel。"
        }
      ],
      "verification": {
        "status": "265项源码与受控DOM回归通过，Excel读回通过；原生页面待确认",
        "filesGenerated": true,
        "offlineTestsPassed": 265,
        "offlineSuiteCount": 21,
        "scriptSyntaxPassed": 6,
        "browserVerified": false,
        "audioVerified": false,
        "excelNativeVerified": false,
        "startupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户本地确认",
        "passed": [
          "实际源码和受控DOM的21套共265项回归通过，新增9项书籍规则与交互回归。",
          "实际提交0%可生成第4次记录，刷新仍保存；不同书籍成绩与草稿隔离。",
          "过期目录与有效目录共用，可查看所有历史成绩；新作答与具体题目入口、解析、巩固被拦截。",
          "49组523套及248存稿条件保留，V20至V21编号523条对应；名称映射和书籍案例Excel读回通过。"
        ],
        "notVerified": [
          "原生浏览器连接本轮超时，未实测像素排版、截图与真实音频。",
          "受控DOM运行实际代码，不能代替真实浏览器或手机验收。",
          "原生Excel界面及Finder双击启动器未实测。"
        ],
        "testEvidence": [
          "V21回归验证结果_261130_1452.json",
          "V21初次回归记录_261130_1452.json",
          "书籍目录断言重跑_261130_1452.json",
          "V21书籍回归验证_261130_1452.json",
          "案例清单核对_261130_1452.json",
          "书籍案例清单核对_261130_1452.json",
          "Excel对照表验证_261130_1452.json"
        ]
      },
      "localFolderName": "学生端APP_v21_261130_1452",
      "localAvailable": true,
      "previousVersionLabel": "V20"
    },
    {
      "id": "student-app-v22-261130-1511",
      "version": "V22",
      "name": "书籍原始按钮文案与过期存稿清理",
      "generatedAt": "2026-11-30T15:16:45+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 49,
      "studentVisibleCaseCount": 41,
      "advancedCaseCount": 15,
      "captureRecipeCount": 66,
      "coverageMatrixRows": 523,
      "bookCount": 4,
      "bookPaperCaseCount": 176,
      "savedBookAttempts": 28,
      "artifacts": [
        {
          "id": "student-app-v22-261130-1511-cases",
          "label": "V22 全部任务案例",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "已随V22发布到GitHub Pages",
          "openable": false,
          "note": "本版实体文件已发布；真实页面及原生Excel显示待验收。",
          "displayName": "学生端APP_v22_261130_1511"
        },
        {
          "id": "student-app-v22-261130-1511-book-cases",
          "label": "V22 书籍案例及权限清单",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "已随V22发布到GitHub Pages",
          "openable": false,
          "note": "本版实体文件已发布；真实页面及原生Excel显示待验收。",
          "displayName": "学生端APP_v22_261130_1511"
        },
        {
          "id": "student-app-v22-261130-1511-case-excel",
          "label": "V22 案例清单与书籍逐次成绩 Excel",
          "kind": "mapping-document",
          "ownerConversationId": "student-app-current-thread",
          "status": "已随V22发布到GitHub Pages",
          "openable": false,
          "note": "本版实体文件已发布；真实页面及原生Excel显示待验收。",
          "displayName": "案例清单_261130_1511.xlsx"
        },
        {
          "id": "student-app-v22-261130-1511-name-excel",
          "label": "V22 任务与试题名称对照 Excel",
          "kind": "mapping-document",
          "ownerConversationId": "student-app-current-thread",
          "status": "已随V22发布到GitHub Pages",
          "openable": false,
          "note": "本版实体文件已发布；真实页面及原生Excel显示待验收。",
          "displayName": "任务与试题名称对照_261130_1511.xlsx"
        },
        {
          "id": "student-app-v22-261130-1511-book-rules",
          "label": "V22 书籍规则说明",
          "kind": "prd-draft",
          "ownerConversationId": "student-app-current-thread",
          "status": "已随V22发布到GitHub Pages",
          "openable": false,
          "note": "本版实体文件已发布；真实页面及原生Excel显示待验收。",
          "displayName": "学生端APP书籍规则补充_v22_261130_1511.md"
        },
        {
          "id": "student-app-v22-261130-1511-teacher",
          "label": "教师任务配置",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "已随V22发布到GitHub Pages",
          "openable": false,
          "note": "本版实体文件已发布；真实页面及原生Excel显示待验收。",
          "displayName": "学生端APP_v22_261130_1511"
        },
        {
          "id": "student-app-v22-separated-flows-png-261130-1542",
          "label": "V22 书籍与试题中心分组流程及10张PNG",
          "kind": "flow-document",
          "ownerConversationId": "待核实",
          "status": "10张PNG及PDF已生成并核对，原生编辑器导入未实测",
          "openable": false,
          "note": "独立文档修订，基于V22；试题中心6图、书籍3图、结构1图。正答率按记录分路，PDF嵌入中文字体。产品源码未改，未发布GitHub。",
          "displayName": "V22分场景流程与PNG_261130_1542"
        },
        {
          "id": "student-app-v22-layout-fix-261130-1601",
          "label": "V22 流程排版修正版 261130_1601 含HTML和PNG",
          "kind": "flow-document",
          "ownerConversationId": "待核实",
          "status": "316处标签碰撞检查通过，PNG与PDF已重导，原生编辑器导入未实测",
          "openable": false,
          "note": "修复标签重叠和白底遮线；两类业务分组不变，HTML内嵌全部矢量图。替代1542批次作为本轮最新流程文档，旧文件保留。产品源码未改，未发布GitHub。",
          "displayName": "V22流程排版修正版_261130_1601"
        },
        {
          "id": "student-app-v22-github-release-261130_1559",
          "label": "V22 GitHub发布副本和验证记录",
          "kind": "release-copy",
          "openable": false,
          "status": "Pages发布成功",
          "note": "关联产品V22，仅适配发布副本的管理入口；原始V22代码不改。",
          "displayName": "GitHub_V22发布_261130_1559"
        },
        {
          "id": "student-app-v22-phase-flows-261130-1621",
          "label": "V22 分阶段精简流程 23张图 261130_1621",
          "kind": "flow-document",
          "ownerConversationId": "待核实",
          "status": "23张图及中文PDF已核对；实际按钮显示与点击入口各6144组条件通过",
          "openable": false,
          "note": "合并去作答与继续作答的点击处理；按显示、点击、交卷和保存拆图，单图最多24节点及1次解锁判断。书籍与试题中心分组，图内无跨图编号引用。HTML内嵌23图，附PNG与draw.io；原生编辑器导入未实测。产品源码未改，未发布GitHub。",
          "displayName": "V22分阶段精简流程_261130_1621"
        }
      ],
      "remarks": "V22 已部署至原仓库；原首页进入V22，V20及其他历史版本保留。140项相关回归、6项脚本语法、远端文件一致性检查通过；真实浏览器及音频待验收。",
      "updates": [
        {
          "before": "书籍未作答按钮被误改为去作答。",
          "after": "恢复书籍原版去做题；有效存稿继续作答；教师任务文案保留。"
        },
        {
          "before": "书籍目录只枚举42个directory-child，遗漏期中、期末两个独立检测行，过期仍残留去做题。",
          "after": "将两个独立检测行纳入记录和权限，全部44套在过期时只显示我的作答；无记录进入空成绩单及空历史。"
        },
        {
          "before": "过期只禁止新增或恢复作答，没有自动清理已有未完成存稿。",
          "after": "加载、状态更新、读取和定时检查均清理过期书普通和子练习存稿，保留成功记录、其他书与教师任务存稿。"
        },
        {
          "before": "作答中途过期时，打开书籍会重复通知当前会话，存在重入风险。",
          "after": "选书过程避免状态通知重入，安全停止作答并返回同一书籍目录，不产生新成绩。"
        },
        {
          "before": "书籍清单遗漏2个独立检测行。",
          "after": "更新为4本书共176个试题条件、28条初始记录及本轮6项验收清单，任务49组523套和248存稿条件保留。"
        }
      ],
      "verification": {
        "status": "140项源码与受控DOM回归通过，Excel读回通过；原生页面待确认",
        "filesGenerated": true,
        "offlineTestsPassed": 140,
        "offlineSuiteCount": 8,
        "scriptSyntaxPassed": 6,
        "browserVerified": false,
        "audioVerified": false,
        "excelNativeVerified": false,
        "startupVerified": false,
        "deployed": true,
        "userAcceptance": "待用户本地确认",
        "passed": [
          "8个相关回归套件共140项通过，含6项本轮文案、完整按钮清点、两个独立检测提交、过期实时清理和缓存加载清理。",
          "两本过期书籍共88个操作均为我的作答，独立检测可打开空成绩单和空记录页。",
          "作答中途过期后删除本书未完成存稿；刷新仍删除；其他有效书、教师任务存稿和成功成绩保持。",
          "案例Excel、书籍176条与28条记录、名称对照读回通过；V21三份运行源码哈希保持不变。"
        ],
        "notVerified": [
          "原生浏览器连接本轮超时，未实测像素排版、截图与真实音频。",
          "受控DOM运行实际代码，不能代替真实浏览器或手机验收。",
          "原生Excel界面及Finder双击启动器未实测。"
        ],
        "testEvidence": [
          "V22回归验证结果_261130_1511.json",
          "V22书籍按钮与过期验证_261130_1511.json",
          "案例清单核对_261130_1511.json",
          "书籍案例清单核对_261130_1511.json",
          "Excel对照表验证_261130_1511.json"
        ]
      },
      "online": {
        "url": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v22_261130_1511/index.html",
        "workbenchUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v22_261130_1511/workbench_261126_1035.html",
        "versionCenterUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/",
        "repositoryUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126",
        "branch": "main",
        "commit": "fb4e9cfa8e7073bf52843d69722d13caa2acd100",
        "runUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126/actions/runs/46378779759",
        "deployedAt": "2026-11-30T08:06:48Z",
        "checkedAt": "2026-11-30T16:07:04+08:00",
        "status": "GitHub Pages build与deploy成功；原首页进入V22，真实页面交互与音频待验收",
        "httpVerified": false,
        "browserVerified": false,
        "audioVerified": false,
        "catalogSource": "本地规范索引的公开投影"
      },
      "localFolderName": "学生端APP_v22_261130_1511",
      "localAvailable": true,
      "previousVersionLabel": "V21"
    },
    {
      "id": "student-app-v23-261130-1655",
      "version": "V23",
      "name": "任务公开统一可见性与套题时间范围修正",
      "generatedAt": "2026-11-30T17:03:38+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 49,
      "studentVisibleCaseCount": 41,
      "advancedCaseCount": 15,
      "captureRecipeCount": 66,
      "coverageMatrixRows": 523,
      "bookCount": 4,
      "bookPaperCaseCount": 176,
      "savedBookAttempts": 28,
      "remarks": "V23 已部署至原仓库；原首页进入V23，V22及其他历史版本保留。281项相关回归、6项脚本语法、远端文件一致性检查通过；真实浏览器及音频待验收。",
      "updates": [
        {
          "before": "套题独立读取visibleAt/startAt，公开任务内仍可能隐藏单套题。",
          "after": "删除试题独立可见与起止时间字段，可见性只随任务；公开后所有套题行均显示。"
        },
        {
          "before": "存稿能绕过每日未解锁限制。",
          "after": "未解锁即使有存稿也不能进入或提交；解锁后恢复，重锁时保留存稿并返回列表。"
        },
        {
          "before": "未校验解锁计划是否超过任务时间范围。",
          "after": "统一任务开始不晚于套题解锁、解锁早于任务截止；工作台拒绝无效配置且不改变原配置。"
        },
        {
          "before": "超过截止才执行截止规则，恰好到点仍按截止前处理。",
          "after": "达到截止即执行手动、恢复存稿和自动交卷的原截止补交校验。"
        },
        {
          "before": "清单没有逐套可作答窗口。",
          "after": "重新导出49组523套与书籍清单，新增523套时间窗口与10项本轮验收。"
        }
      ],
      "verification": {
        "status": "281项源码与受控DOM回归及Excel读回通过，原生页面待确认",
        "filesGenerated": true,
        "offlineTestsPassed": 281,
        "offlineSuiteCount": 23,
        "scriptSyntaxPassed": 6,
        "browserVerified": false,
        "audioVerified": false,
        "excelNativeVerified": false,
        "startupVerified": false,
        "deployed": true,
        "userAcceptance": "待用户本地确认",
        "passed": [
          "新增10项任务公开、未解锁存稿、四阶段、精确截止、无效配置原子拒绝、缓存兼容检查通过。",
          "23个相关回归套件共281项通过，包含考试、练习、原书籍历史与过期存稿规则。",
          "49组523套、248存稿条件及V22编号映射保留，523套时间窗口和10项验收Excel读回通过。",
          "V22原版三份运行源码哈希保持不变。"
        ],
        "notVerified": [
          "原生浏览器页面排版、真实音频、手机和原生Excel界面未实测。"
        ],
        "testEvidence": [
          "V23回归验证结果_261130_1655.json",
          "V23任务时间验证_261130_1655.json",
          "V23教师时间断言重跑_261130_1655.json",
          "V23初次回归记录_261130_1655.json",
          "V23时间案例核对_261130_1655.json",
          "案例清单核对_261130_1655.json",
          "书籍案例清单核对_261130_1655.json",
          "Excel对照表验证_261130_1655.json"
        ]
      },
      "artifacts": [
        {
          "id": "student-app-v23-261130-1655-cases",
          "label": "V23 全部案例清单",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "已随V23发布到GitHub Pages",
          "openable": false,
          "note": "本版实体文件已发布；真实页面及原生Excel显示待验收。",
          "displayName": "学生端APP_v23_261130_1655"
        },
        {
          "id": "student-app-v23-261130-1655-book-cases",
          "label": "V23 书籍案例",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "已随V23发布到GitHub Pages",
          "openable": false,
          "note": "本版实体文件已发布；真实页面及原生Excel显示待验收。",
          "displayName": "学生端APP_v23_261130_1655"
        },
        {
          "id": "student-app-v23-261130-1655-case-excel",
          "label": "V23 案例、时间范围与验收Excel",
          "kind": "mapping-document",
          "ownerConversationId": "student-app-current-thread",
          "status": "已随V23发布到GitHub Pages",
          "openable": false,
          "note": "本版实体文件已发布；真实页面及原生Excel显示待验收。",
          "displayName": "案例清单_261130_1655.xlsx"
        },
        {
          "id": "student-app-v23-261130-1655-names",
          "label": "V23 任务与试题名称对照",
          "kind": "mapping-document",
          "ownerConversationId": "student-app-current-thread",
          "status": "已随V23发布到GitHub Pages",
          "openable": false,
          "note": "本版实体文件已发布；真实页面及原生Excel显示待验收。",
          "displayName": "任务与试题名称对照_261130_1655.xlsx"
        },
        {
          "id": "student-app-v23-261130-1655-time-rules",
          "label": "V23 任务公开与套题时间规则",
          "kind": "prd-draft",
          "ownerConversationId": "student-app-current-thread",
          "status": "已随V23发布到GitHub Pages",
          "openable": false,
          "note": "本版实体文件已发布；真实页面及原生Excel显示待验收。",
          "displayName": "任务公开与套题时间规则_v23_261130_1655.md"
        },
        {
          "id": "student-app-v23-261130-1655-book-rules",
          "label": "V23 书籍规则",
          "kind": "prd-draft",
          "ownerConversationId": "student-app-current-thread",
          "status": "已随V23发布到GitHub Pages",
          "openable": false,
          "note": "本版实体文件已发布；真实页面及原生Excel显示待验收。",
          "displayName": "学生端APP书籍规则补充_v23_261130_1655.md"
        },
        {
          "id": "student-app-v23-261130-1655-teacher",
          "label": "V23 教师任务配置",
          "kind": "management",
          "ownerConversationId": "student-app-current-thread",
          "status": "已随V23发布到GitHub Pages",
          "openable": false,
          "note": "本版实体文件已发布；真实页面及原生Excel显示待验收。",
          "displayName": "学生端APP_v23_261130_1655"
        },
        {
          "id": "student-app-v23-phase-flows-261130-1709",
          "label": "V23 最新Demo分阶段流程 26张 261130_1709",
          "kind": "flow-document",
          "ownerConversationId": "待核实",
          "status": "26图与中文PDF已核对；实际代码分支及31项相关回归通过",
          "openable": false,
          "note": "按V23当前源码重画；任务统一公开、存稿不绕过未解锁、截止边界为大于等于，补充四阶段和动态重新锁定。试题中心18、书籍7、结构1。HTML内嵌全部图，附PNG/PDF/draw.io。产品源码未改，未发布GitHub；原生导入待实测。",
          "displayName": "V23分阶段精简流程_261130_1709"
        },
        {
          "id": "student-app-v23-github-release-261130_1709",
          "label": "V23 GitHub发布副本和验证记录",
          "kind": "release-copy",
          "openable": false,
          "status": "Pages发布成功",
          "note": "关联产品V23，仅适配发布副本的管理入口；原始V23代码不改。",
          "displayName": "GitHub_V23发布_261130_1709"
        }
      ],
      "online": {
        "url": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v23_261130_1655/index.html",
        "workbenchUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v23_261130_1655/workbench_261126_1035.html",
        "versionCenterUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/",
        "repositoryUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126",
        "branch": "main",
        "commit": "2eab1714954ebc5535607ee15ec208f101e4ce2a",
        "runUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126/actions/runs/46388629722",
        "deployedAt": "2026-11-30T09:15:17Z",
        "checkedAt": "2026-11-30T17:15:20+08:00",
        "status": "GitHub Pages build与deploy成功；原首页进入V23，真实页面交互与音频待验收",
        "httpVerified": false,
        "browserVerified": false,
        "audioVerified": false,
        "catalogSource": "本地规范索引的公开投影"
      },
      "localFolderName": "学生端APP_v23_261130_1655",
      "localAvailable": true,
      "previousVersionLabel": "V22"
    },
    {
      "id": "student-app-v24-261130-1717",
      "version": "V24",
      "name": "按有效展示与操作差异精简案例",
      "generatedAt": "2026-11-30T17:26:25+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 39,
      "studentVisibleCaseCount": 37,
      "advancedCaseCount": 15,
      "captureRecipeCount": 56,
      "coverageMatrixRows": 342,
      "defaultDraftCount": 160,
      "bookCount": 4,
      "bookPaperCaseCount": 176,
      "savedBookAttempts": 28,
      "remarks": "V24 已部署至原仓库；原首页进入V24，V23及其他历史版本保留。277项相关回归、6项脚本语法、远端文件一致性检查通过；真实浏览器及音频待验收。",
      "updates": [
        {
          "before": "49组523套，任务未公开和未解锁阶段机械组合答案公布、补交和各类历史。",
          "after": "按实际展示与操作差异精简到39组342套；未公开96到4，未解锁202到113。"
        },
        {
          "before": "每轮继续保留所有历史参数组合，默认列表冗长。",
          "after": "可作答121套及截止后104套全部保留；存稿对照保留，非开放阶段只保留有效代表。"
        },
        {
          "before": "旧编号不能直接表达合并关系。",
          "after": "重新连续编号，保留523条原名称、新编号和合并原因；全部旧链接可解析到代表案例。"
        },
        {
          "before": "案例清单仍引用V23的49组523套。",
          "after": "Demo、外部工作台、HTML和Excel清单同步到V24，书籍案例及过程用例保持。"
        }
      ],
      "verification": {
        "status": "277项源码及受控DOM检查与Excel读回通过，原生页面待确认",
        "filesGenerated": true,
        "offlineTestsPassed": 277,
        "offlineSuiteCount": 24,
        "scriptSyntaxPassed": 6,
        "browserVerified": false,
        "audioVerified": false,
        "excelNativeVerified": false,
        "startupVerified": false,
        "deployed": true,
        "userAcceptance": "待用户本地确认",
        "passed": [
          "学生Demo实际任务从49到39，套题从523到342，不只是修改文档清单。",
          "全部523个旧案例链接有代表用例对应，可作答及已截止的225个条件保持历史和权限。",
          "未开放阶段合并181个冗余条件，保留有无存稿、记录与曾达标代表；每组至少两套，编号连续。",
          "书籍4本176套及28条初始记录保持，15项过程用例保留。",
          "24套共277项源码及受控DOM检查通过，案例、名称和时间范围Excel读回通过。"
        ],
        "notVerified": [
          "原生浏览器排版、真实音频、手机与原生Excel界面未实测。"
        ],
        "testEvidence": [
          "V24回归验证结果_261130_1717.json",
          "V24案例精简验证_261130_1717.json",
          "V24初次回归记录_261130_1717.json",
          "V24编号入口断言重跑_261130_1717.json",
          "V24同材料入口断言重跑_261130_1717.json",
          "案例清单核对_261130_1717.json",
          "Excel对照表验证_261130_1717.json",
          "V24时间案例核对_261130_1717.json"
        ]
      },
      "artifacts": [
        {
          "id": "student-app-v24-261130-1717-cases",
          "label": "V24 全部案例清单",
          "kind": "management",
          "openable": false,
          "ownerConversationId": "student-app-current-thread",
          "status": "已随V24发布到GitHub Pages",
          "note": "本版实体文件已发布；真实页面及原生Excel显示待验收。",
          "displayName": "学生端APP_v24_261130_1717"
        },
        {
          "id": "student-app-v24-261130-1717-books",
          "label": "V24 书籍案例清单",
          "kind": "management",
          "openable": false,
          "ownerConversationId": "student-app-current-thread",
          "status": "已随V24发布到GitHub Pages",
          "note": "本版实体文件已发布；真实页面及原生Excel显示待验收。",
          "displayName": "学生端APP_v24_261130_1717"
        },
        {
          "id": "student-app-v24-261130-1717-case-excel",
          "label": "V24 案例与523条旧新编号对照",
          "kind": "mapping-document",
          "openable": false,
          "ownerConversationId": "student-app-current-thread",
          "status": "已随V24发布到GitHub Pages",
          "note": "本版实体文件已发布；真实页面及原生Excel显示待验收。",
          "displayName": "案例清单_261130_1717.xlsx"
        },
        {
          "id": "student-app-v24-261130-1717-names",
          "label": "V24 任务及试题名称对照",
          "kind": "mapping-document",
          "openable": false,
          "ownerConversationId": "student-app-current-thread",
          "status": "已随V24发布到GitHub Pages",
          "note": "本版实体文件已发布；真实页面及原生Excel显示待验收。",
          "displayName": "任务与试题名称对照_261130_1717.xlsx"
        },
        {
          "id": "student-app-v24-261130-1717-compaction",
          "label": "V24 精简说明与覆盖范围",
          "kind": "mapping-document",
          "openable": false,
          "ownerConversationId": "student-app-current-thread",
          "status": "已随V24发布到GitHub Pages",
          "note": "本版实体文件已发布；真实页面及原生Excel显示待验收。",
          "displayName": "案例精简说明与覆盖_261130_1717.md"
        },
        {
          "id": "student-app-v24-261130-1717-rules",
          "label": "V24 书籍规则",
          "kind": "mapping-document",
          "openable": false,
          "ownerConversationId": "student-app-current-thread",
          "status": "已随V24发布到GitHub Pages",
          "note": "本版实体文件已发布；真实页面及原生Excel显示待验收。",
          "displayName": "学生端APP书籍规则补充_v24_261130_1717.md"
        },
        {
          "id": "student-app-v24-261130-1717-teacher",
          "label": "V24 教师任务配置",
          "kind": "management",
          "openable": false,
          "ownerConversationId": "student-app-current-thread",
          "status": "已随V24发布到GitHub Pages",
          "note": "本版实体文件已发布；真实页面及原生Excel显示待验收。",
          "displayName": "学生端APP_v24_261130_1717"
        },
        {
          "id": "student-app-v24-github-release-261201_1353",
          "label": "V24 GitHub发布副本和验证记录",
          "kind": "release-copy",
          "openable": false,
          "status": "Pages发布成功",
          "note": "关联产品V24，仅适配发布副本的管理入口；原始V24代码不改。",
          "displayName": "GitHub_V24发布_261201_1353"
        }
      ],
      "online": {
        "url": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v24_261130_1717/index.html",
        "workbenchUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v24_261130_1717/workbench_261126_1035.html",
        "versionCenterUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/",
        "repositoryUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126",
        "branch": "main",
        "commit": "03e1ff3023e1b7407656984c2a67381f320c88b4",
        "runUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126/actions/runs/46586687716",
        "deployedAt": "2026-12-01T05:57:49Z",
        "checkedAt": "2026-12-01T13:57:54+08:00",
        "status": "GitHub Pages build与deploy成功；原首页进入V24，真实页面交互与音频待验收",
        "httpVerified": false,
        "browserVerified": false,
        "audioVerified": false,
        "catalogSource": "本地规范索引的公开投影"
      },
      "localFolderName": "学生端APP_v24_261130_1717",
      "localAvailable": true,
      "previousVersionLabel": "V23"
    }
  ],
  "catalogMode": "public",
  "catalogScope": "学生端APP 新demo制作项目：跨对话统一收录已核实产品版本及其发布副本",
  "updatedAt": "2026-12-01T13:57:54+08:00",
  "conversations": [
    {
      "id": "student-app-current-thread",
      "name": "学生端APP 新demo制作（当前对话）",
      "evidence": "本对话需求、独立V1至V16目录及登记记录；来源标签，不伪造聊天ID或链接。"
    },
    {
      "id": "demo-deploy-github",
      "name": "demo部署github",
      "evidence": "用户明确说明该对话已部署；线上发布V3交接资料及既有87文件核对记录。"
    }
  ],
  "localOpenInstruction": "本地版本请双击项目中的启动学生端APP版本中心_261126_1035.command。仅本地版本没有线上作答入口。"
};
