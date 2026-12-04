window.STUDENT_APP_VERSIONS = {
  "schemaVersion": 2,
  "revision": 122,
  "projectId": "victor-student-app-new-demo-261126-1035",
  "projectName": "学生端APP 新Demo",
  "versions": [
    {
      "ready": true,
      "version": "V61",
      "generatedAt": "2026-12-04T19:15:32+08:00",
      "updates": [
        {
          "item": "单独锁图标的胶囊自适应",
          "before": "锁胶囊虽然width:auto，但继承通用按钮min-width:50px，仅图标时仍占50px。",
          "after": "只在锁胶囊选择器中增加min-width:0；单锁实测24×22px，带明日解锁仍71×22px。内边距、字号、圆角、颜色、图标均不变；去作答、继续作答、我的作答完全保持V60样式。"
        }
      ],
      "verification": {
        "status": "单锁24px与文字锁71px专项通过，其他三类按钮原样；待用户验收",
        "browserVerified": true,
        "nativeLayoutVerified": true,
        "startupVerified": true,
        "deployed": true,
        "userAcceptance": "待用户验收",
        "passed": [
          "T01：同一页两种锁胶囊前后实测，单锁50→24px，文字锁71px不变，均高22px，min-width由50px改为0px。",
          "T02：去作答45×22px、继续作答56×22px，所有读取的渲染参数均与V60完全一致。",
          "T07：我的作答56×22px，所有读取的渲染参数均与V60完全一致。",
          "代码范围核对确认仅锁胶囊新增min-width:0，页面与作答脚本等逐字节未变；历史版本文件指纹未变。",
          "最终目录T01实测单锁24×22px、明日解锁71×22px，并截图观察；版本中心搜索、复制、打开通过。"
        ],
        "notVerified": [
          "本轮仅样式专项；未重复全场景作答、真机或其他浏览器检查。",
          "冷启动与端口占用切换未复测；待用户最终视觉验收。"
        ],
        "pendingDecisions": [],
        "baselineFilesUnchanged": 197,
        "testEvidence": [
          "浏览器样式对照_261204_1915.json",
          "静态与范围核对_261204_1915.json",
          "修改范围核对_261204_1915.json",
          "交付复核_261204_1917.json"
        ],
        "localOpen": "已从原版本中心点击打开V61正式目录",
        "versionCenterFinalClick": "搜索V61、复制路径读回核实、打开Demo通过",
        "launcherReuse": "连续两次复用同一端口和PID，冷启动未测"
      },
      "id": "student-app-v61-261204-1915",
      "name": "单锁胶囊取消最小宽度修正版",
      "registeredAt": "2026-12-04T19:15:32+08:00",
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-v53-change-request",
        "student-app-v61-github-update"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "bookCount": 4,
      "remarks": "V61已部署到原固定网址（线上V38→V61）；194文件哈希一致、20项核心规则回归通过。V61相对V60的单锁胶囊改动保留；发布不等于用户验收。",
      "online": {
        "url": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v61_261204_1915/index.html",
        "fixedUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/",
        "workbenchUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v61_261204_1915/workbench_261204_1915.html",
        "versionCenterUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/",
        "repositoryUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126",
        "branch": "main",
        "commit": "771cd67002bd950ed693708efaaa1abf89bbd6ad",
        "runUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126/actions/runs/47325137308",
        "deployedAt": "2026-12-04T11:27:12Z",
        "checkedAt": "2026-12-04T20:56:57+08:00",
        "status": "GitHub Pages发布成功；194文件线上HTTP哈希一致；原生浏览器交互、声音和真机待验收",
        "repositoryVerified": true,
        "httpVerified": true,
        "browserVerified": false,
        "audioVerified": false,
        "previousOnlineVersion": "V38",
        "previousOnlineCommit": "7a1c6d0ad4258572b5f24a222ef15ad7f1d56116"
      },
      "deployed": true,
      "artifacts": [
        {
          "id": "v61-cases",
          "label": "V61专项核对入口",
          "kind": "management",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "学生端APP_v61_261204_1915"
        },
        {
          "id": "v61-guide",
          "label": "V61交付说明",
          "kind": "mapping-document",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "本地交付说明_261204_1915.md"
        },
        {
          "id": "student-app-v61-github-deployed-261204_1919",
          "label": "V61 GitHub发布副本及核验记录",
          "kind": "release-copy",
          "openable": false,
          "ownerConversationId": "student-app-v61-github-update",
          "status": "Pages发布成功；原生浏览器交互与声音待验收",
          "note": "关联产品V61，不另造产品版本；线上基线为V38，本地产物基线为V60。",
          "displayName": "GitHub_V61发布_261204_1919"
        }
      ],
      "localFolderName": "学生端APP_v61_261204_1915",
      "localAvailable": true,
      "previousVersionLabel": "V60"
    },
    {
      "ready": true,
      "version": "V60",
      "generatedAt": "2026-12-04T19:08:54+08:00",
      "updates": [
        {
          "item": "待完成为0的文案",
          "before": "今天没有待完成的练习",
          "after": "待完成清零啦，耶！；仅待完成数量为0时显示，非零提示不变。"
        },
        {
          "item": "待补交为0的文案",
          "before": "今天没有逾期未交的作业",
          "after": "没有待补交，真棒！；仅待补交数量为0时显示，非零提示不变。"
        },
        {
          "item": "去作答自适应宽度",
          "before": "作业去作答和书籍去作答为50px固定宽度。",
          "after": "为去作答单独添加样式类，宽度随内容并取消固定最小宽度；当前三字文案实测45×22px，字号、内边距、圆角和颜色不变。继续作答、我的作答和灰色锁胶囊沿用V59自适应规则。"
        }
      ],
      "verification": {
        "status": "三项专项通过：零任务提示、非零提示保留、作业与书籍去作答自适应；待用户验收",
        "browserVerified": true,
        "nativeLayoutVerified": true,
        "scriptSyntaxPassed": 9,
        "assetHttpVerified": 134,
        "httpEntrancesVerified": 145,
        "baselineFilesUnchanged": 197,
        "startupVerified": true,
        "deployed": false,
        "userAcceptance": "待用户验收",
        "passed": [
          "正常首页实测待完成5、待补交2，均继续显示原非零提示。",
          "工作台模拟后实测待完成0、待补交5：只更换待完成提示为待完成清零啦，耶！。",
          "工作台模拟到期后实测两项均0，分别显示待完成清零啦，耶！与没有待补交，真棒！。",
          "T02作业及书籍入口的去作答实测45×22px；继续作答仍56×22px，字号和原蓝色未变。",
          "顺序策略和页面逐字节保留；脚本仅两处文案和去作答样式类，CSS仅追加去作答专用宽度。",
          "正式目录默认待完成5、待补交2，正常业务时间和非零提示保留；T02去作答45×22px、继续作答56×22px；原版本中心链路通过。"
        ],
        "notVerified": [
          "本轮仅文案与样式专项，未重复全场景作答回归、真机或其他浏览器检查。",
          "冷启动与端口占用切换未复测；待用户最终验收。"
        ],
        "pendingDecisions": [],
        "testEvidence": [
          "浏览器专项核对_261204_1908.json",
          "静态与范围核对_261204_1908.json",
          "修改范围核对_261204_1908.json",
          "交付复核_261204_1910.json"
        ],
        "localOpen": "已从原版本中心实测打开V60正式目录",
        "versionCenterFinalClick": "搜索V60、复制路径读回核实、打开Demo通过",
        "launcherReuse": "两次复用同一端口和PID，冷启动未测"
      },
      "id": "student-app-v60-261204-1908",
      "name": "零任务鼓励文案与去作答自适应版",
      "registeredAt": "2026-12-04T19:08:55+08:00",
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-v53-change-request"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "bookCount": 4,
      "remarks": "仅本地；两条数量0提示更新，去作答自适应；其他按钮与顺序规则保留，待用户验收。",
      "online": false,
      "deployed": false,
      "artifacts": [
        {
          "id": "v60-cases",
          "label": "V60专项核对入口",
          "kind": "management",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "学生端APP_v60_261204_1908"
        },
        {
          "id": "v60-guide",
          "label": "V60交付说明",
          "kind": "mapping-document",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "本地交付说明_261204_1908.md"
        }
      ],
      "localFolderName": "学生端APP_v60_261204_1908",
      "localAvailable": true,
      "previousVersionLabel": "V59"
    },
    {
      "ready": true,
      "version": "V59",
      "generatedAt": "2026-12-04T18:56:35+08:00",
      "updates": [
        {
          "item": "继续作答自适应",
          "before": "V58作业和书籍的继续作答沿用50px固定宽度。",
          "after": "仅为继续作答添加专用样式类并设置width:auto；当前四字文案实测56×22px。去作答维持50×22px。"
        },
        {
          "item": "我的作答自适应",
          "before": "V58我的作答使用56px固定宽度。",
          "after": "我的作答改为width:auto，覆盖作业和书籍入口；当前四字文案仍为56×22px。"
        },
        {
          "item": "其余样式与逻辑",
          "before": "V58锁胶囊已为灰色自适应。",
          "after": "继续保留灰色锁胶囊自适应，实测71×22px；高度、字号、字重、内边距、圆角和颜色不变。保留V57的顺序修复，不调整作答业务规则。"
        }
      ],
      "verification": {
        "status": "作业、书籍及锁胶囊样式专项通过；待用户验收",
        "browserVerified": true,
        "nativeLayoutVerified": true,
        "scriptSyntaxPassed": 9,
        "assetHttpVerified": 134,
        "httpEntrancesVerified": 145,
        "baselineFilesUnchanged": 196,
        "startupVerified": true,
        "deployed": false,
        "userAcceptance": "待用户验收",
        "passed": [
          "T02作业：去作答50×22px不变；继续作答使用自适应专用类，实测56×22px，11px字号及原蓝色不变。",
          "T07作业：我的作答匹配width:auto规则，实测56×22px，原绿色不变。",
          "书籍：继续作答、我的作答均匹配自适应规则；未作答入口仍50×22px。",
          "T14锁胶囊维持灰色自适应71×22px；未重新设置固定宽度。",
          "JS变更仅新增继续作答样式类；CSS仅追加两类按钮的width:auto，顺序策略和页面逐字节未变。",
          "正式目录T02实测去作答50×22px、继续作答56×22px；版本中心搜索、复制和打开通过。"
        ],
        "notVerified": [
          "本轮仅样式专项；未重复全场景作答回归、真机或其他浏览器验证。",
          "冷启动与端口占用切换未复测；待用户最终视觉验收。"
        ],
        "pendingDecisions": [],
        "confirmedDecisions": [
          "用户改为锁胶囊保持自适应，让继续作答也自适应。",
          "用户随后补充我的作答也自适应。"
        ],
        "testEvidence": [
          "浏览器样式核对_261204_1856.json",
          "静态与范围核对_261204_1856.json",
          "样式范围核对_261204_1856.json",
          "交付复核_261204_1858.json"
        ],
        "localOpen": "已从原版本中心点击打开V59正式目录",
        "versionCenterFinalClick": "搜索V59、复制路径读回核实、打开Demo均通过",
        "launcherReuse": "两次复用同一端口和PID，冷启动未测"
      },
      "id": "student-app-v59-261204-1856",
      "name": "继续作答与我的作答自适应宽度版",
      "registeredAt": "2026-12-04T18:56:36+08:00",
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-v53-change-request"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "bookCount": 4,
      "remarks": "仅本地；继续作答、我的作答自适应，灰色锁胶囊维持自适应；去作答和其余样式不变，待用户验收。",
      "online": false,
      "deployed": false,
      "artifacts": [
        {
          "id": "v59-cases",
          "label": "V59样式核对入口",
          "kind": "management",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "学生端APP_v59_261204_1856"
        },
        {
          "id": "v59-guide",
          "label": "V59交付说明",
          "kind": "mapping-document",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "本地交付说明_261204_1856.md"
        }
      ],
      "localFolderName": "学生端APP_v59_261204_1856",
      "localAvailable": true,
      "previousVersionLabel": "V58"
    },
    {
      "ready": true,
      "version": "V58",
      "generatedAt": "2026-12-04T18:50:20+08:00",
      "updates": [
        {
          "item": "恢复原作答按钮",
          "before": "V57给整个试题列表的directory-do加了72px统一宽度，误改去作答、继续作答、我的作答。",
          "after": "撤销全局覆盖：去作答/继续作答恢复50×22px，我的作答恢复56×22px；字体、圆角、背景、文字颜色和内边距均恢复V56原值。"
        },
        {
          "item": "只调整锁胶囊",
          "before": "锁胶囊和其他按钮一起被强制设为72px宽。",
          "after": "只在demo-paper-lock选择器中设置灰色与自适应宽度；沿用原按钮22px高度、11px字号、400字重、8px圆角和1px 6px内边距。含锁图和明日解锁时实测71px宽，不改文案。"
        }
      ],
      "verification": {
        "status": "三组浏览器样式对照与范围检查通过；待用户验收",
        "browserGroupsVerified": 3,
        "browserVerified": true,
        "nativeLayoutVerified": true,
        "scriptSyntaxPassed": 9,
        "assetHttpVerified": 134,
        "httpEntrancesVerified": 145,
        "baselineFilesUnchanged": 199,
        "startupVerified": true,
        "deployed": false,
        "userAcceptance": "待用户验收",
        "passed": [
          "T02：去作答及继续作答的真实渲染参数逐项与V56完全相同，宽50px、高22px。",
          "T07：我的作答真实渲染参数逐项与V56完全相同，宽56px、高22px，绿色配色恢复。",
          "T14：继续作答维持原样；灰色锁胶囊采用相同高度、字号、字重、圆角和内边距，仅锁图/长文案使宽度自适应。",
          "除锁胶囊相关选择器外，所有CSS规则与V56一致；V57选项顺序运行逻辑、页面和策略文件逐字节保留。",
          "正式目录T14实测继续作答宽50px；截图观察灰色锁胶囊；原版本中心搜索、复制、打开链路通过。"
        ],
        "notVerified": [
          "真机、其他浏览器未实测；本轮仅做样式及范围检查，未重复V57全场景作答回归。",
          "冷启动、端口占用切换未复测；最终用户视觉验收待完成。"
        ],
        "pendingDecisions": [],
        "testEvidence": [
          "浏览器样式对照_261204_1850.json",
          "静态与范围核对_261204_1850.json",
          "交付复核_261204_1851.json"
        ],
        "localOpen": "已从原版本中心实测点击打开V58正式目录",
        "versionCenterFinalClick": "搜索V58、复制路径读回核实、打开Demo均通过",
        "launcherReuse": "两次复用端口19360、PID66813"
      },
      "id": "student-app-v58-261204-1850",
      "name": "原作答按钮恢复与锁胶囊单独样式修正版",
      "registeredAt": "2026-12-04T18:50:21+08:00",
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-v53-change-request"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "bookCount": 4,
      "remarks": "仅本地；还原原按钮，仅单独调整灰色锁胶囊；保留V57顺序修复；待用户验收。",
      "online": false,
      "deployed": false,
      "artifacts": [
        {
          "id": "v58-cases",
          "label": "V58样式核对入口",
          "kind": "management",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "学生端APP_v58_261204_1850"
        },
        {
          "id": "v58-guide",
          "label": "V58交付说明",
          "kind": "mapping-document",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "本地交付说明_261204_1850.md"
        }
      ],
      "localFolderName": "学生端APP_v58_261204_1850",
      "localAvailable": true,
      "previousVersionLabel": "V57"
    },
    {
      "id": "student-app-analysis-modal-review-v10-261204-1845",
      "version": "抽屉样稿 v10",
      "name": "补齐抽屉收起动画",
      "generatedAt": "2026-12-04T18:45:25.004764+08:00",
      "registeredAt": "2026-12-04T18:45:25.004764+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "styleBaselinePath": "学生端APP_v54_261204_1327",
      "category": "review",
      "categoryLabel": "独立评审样稿",
      "conversationIds": [
        "student-app-v53-change-request"
      ],
      "caseCount": 30,
      "remarks": "收起向下退出并淡出遮罩；30案例沿用v9。独立样稿，未接主Demo，浏览器超时，待视觉评审。",
      "updates": [
        {
          "item": "收起动画",
          "before": "关闭时立即隐藏，抽屉没有退出动画。",
          "after": "抽屉向下退出220ms，遮罩同步淡出；动画结束后隐藏。关闭按钮、遮罩和Esc共用逻辑。"
        },
        {
          "item": "关闭时序",
          "before": "没有关闭动画期间的状态。",
          "after": "重复关闭只执行一次；收起中重新打开会取消关闭；减少动态效果时立即关闭；异常情况320ms后完成隐藏。"
        }
      ],
      "verification": {
        "status": "关闭逻辑与静态核对通过；浏览器超时，待动画视觉评审",
        "recordedAt": "2026-12-04T18:45:25.004764+08:00",
        "browserVerified": false,
        "startupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户视觉评审",
        "passed": [
          "关闭生命周期6项断言通过：退出期间保留可见、动画结束隐藏并归还焦点、重复关闭保护、重新打开取消关闭、超时回退、减少动态效果直接关闭。",
          "30案例内容渲染与v9一致；数据除资源路径时间戳外逐字一致。",
          "JS及zsh启动脚本语法通过。",
          "v9全部文件SHA256未改。",
          "64个最终文件HTTP范围请求通过。"
        ],
        "notVerified": [
          "浏览器创建预览超时，本轮未完成动画视觉及实际点击路径实测。",
          "版本中心打开、复制、双击启动与重复启动本轮未实测。",
          "真机触控与完整媒体听感待验证；本版独立样稿未接主Demo，未上线。"
        ]
      },
      "artifacts": [
        {
          "id": "v10-local-guide",
          "label": "本地使用与修改说明",
          "kind": "guide",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "本地使用与修改说明_v10_261204_1845.md"
        }
      ],
      "itemCount": 30,
      "sourceRowCount": 34,
      "localFolderName": "学生端APP解析弹窗样稿_v10_261204_1845",
      "localAvailable": true,
      "previousVersionLabel": "抽屉样稿 v9"
    },
    {
      "id": "student-app-analysis-modal-review-v9-261204-1839",
      "version": "抽屉样稿 v9",
      "name": "统一词汇与语音说明区样式",
      "generatedAt": "2026-12-04T18:39:42.224892+08:00",
      "registeredAt": "2026-12-04T18:39:42.224892+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "styleBaselinePath": "学生端APP_v54_261204_1327",
      "category": "review",
      "categoryLabel": "独立评审样稿",
      "conversationIds": [
        "student-app-v53-change-request"
      ],
      "caseCount": 30,
      "remarks": "删除说明标题并统一虚线分隔及正文；独立样稿，浏览器超时未视觉核验，未接主Demo，未上线。",
      "updates": [
        {
          "item": "词汇说明",
          "before": "显示说明标题，上方为实线。",
          "after": "移除说明标题，上方为虚线，直接展示原说明正文。"
        },
        {
          "item": "语音说明",
          "before": "蓝色底提示框，与词汇说明的字号和间距不同。",
          "after": "与词汇说明共用渲染和样式：虚线分隔、13px灰色正文、相同段落间距。"
        }
      ],
      "verification": {
        "status": "静态与渲染核对通过，浏览器预览超时，待视觉评审",
        "recordedAt": "2026-12-04T18:39:42.224892+08:00",
        "browserVerified": false,
        "startupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户视觉评审",
        "renderChecks": {
          "passed": 30,
          "total": 30,
          "noteCases": 4
        },
        "passed": [
          "执行全部30案例渲染，修改仅涉及说明区；数据与v8除资源时间路径外逐字一致。",
          "4个含说明的案例统一使用相同HTML结构：无说明标题、无蓝色提示框、虚线分隔、13px正文。",
          "词汇alone及major、语音nationality及Indonesia均覆盖说明样式。",
          "JS语法、zsh启动脚本语法通过。",
          "v8全部66个文件SHA256未变化。",
          "62个当前文件HTTP范围请求成功，最终页面资源路径可解析。"
        ],
        "notVerified": [
          "本轮浏览器创建页面两次超时，浏览器状态检查也超时，未完成当前页面视觉及交互实测。",
          "版本中心本轮搜索、打开、复制、双击启动及重复启动未实测；继承原有入口。",
          "真实手机触控、媒体完整听感待验收。",
          "独立样稿未接入主Demo，未上线，待用户视觉评审。"
        ]
      },
      "artifacts": [
        {
          "id": "v9-local-guide",
          "label": "本地使用与修改说明",
          "kind": "guide",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "本地使用与修改说明_v9_261204_1839.md"
        }
      ],
      "itemCount": 30,
      "sourceRowCount": 34,
      "localFolderName": "学生端APP解析弹窗样稿_v9_261204_1839",
      "localAvailable": true,
      "previousVersionLabel": "抽屉样稿 v8"
    },
    {
      "ready": true,
      "version": "V57",
      "generatedAt": "2026-12-04T18:38:34+08:00",
      "updates": [
        {
          "item": "错题巩固继承原题目和选项顺序",
          "before": "作业、书籍和同类题的错题巩固入口统一调用随机排列，导致本轮顺序与上一份提交记录不同。",
          "after": "三类来源的错题巩固均筛选原提交记录中的错题，保留相对题序，并逐题继承原选项顺序；退出重进仍不洗牌。巩固提交保留原题序；历史没有选项顺序时沿用ABC。"
        },
        {
          "item": "作答页中英文对应",
          "before": "作答页中文按显示字母取值，打乱后可能与英文内容错配；同类题还可能沿用原题的中文。",
          "after": "作答页按真实选项身份绑定中文，随英文一起移动；同类题使用自身题干和选项翻译。答题卡及解析继续使用提交时的选项顺序。"
        },
        {
          "item": "灰色锁胶囊",
          "before": "V56实测继续作答50×22px、明日解锁71×22px，锁按钮仍为蓝色。",
          "after": "试题列表的操作胶囊统一72×22px、11px字号、400字重、8px圆角和1px 6px内边距；锁按钮使用灰色背景、灰色文字和SVG锁图。较V56正常按钮加宽22px，标题可显示区域相应减少，仍保留完整title提示。"
        }
      ],
      "verification": {
        "status": "31项隔离集成检查、8组浏览器矩阵及本轮专项通过；待用户验收",
        "rulesAndControlledTestsPassed": 31,
        "browserGroupsVerified": 8,
        "scriptSyntaxPassed": 10,
        "assetHttpVerified": 134,
        "httpEntrancesVerified": 146,
        "baselineFilesUnchanged": 197,
        "browserVerified": true,
        "nativeLayoutVerified": true,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户验收",
        "passed": [
          "作业：暂存续答20题不变；放弃后20题重排；完整提交、解析和13道错题巩固顺序一致，退出重进与巩固后提交一致。",
          "书籍：暂存答案及20题顺序保留；放弃重进20题重排；完整提交、解析及11道错题巩固顺序一致。",
          "同类题：放弃重进3题重排；提交、解析、3道错题巩固及巩固提交一致；刷新和再次进入仍为同一结果。",
          "锁胶囊和继续作答实测均72×22px，字号/字重/圆角/内边距相同，锁胶囊背景与文字为灰色。",
          "作答中文已实测随英文身份显示；正常题和同类题对应中文一致。",
          "正式目录最终胶囊实测：继续作答与明日解锁均72×22px、11px字号；灰色锁样式截图已观察；原版本中心搜索/复制/打开链路通过。"
        ],
        "notVerified": [
          "真机触控、系统后台恢复、其他浏览器未实测；全部旧业务规则和全部音频听感未全量回归。",
          "冷启动与端口占用切换未复测。",
          "待用户最终视觉和业务验收。"
        ],
        "pendingDecisions": [],
        "confirmedDecisions": [
          "不新增同类题与错题巩固暂存；只核对现有暂存场景。",
          "错题巩固沿用上一次提交的题目相对顺序和每题选项顺序。",
          "V57独立目录和原版本中心，仅本地。"
        ],
        "testEvidence": [
          "全场景顺序核对结果_261204_1838.json",
          "浏览器顺序矩阵_261204_1838.json",
          "静态与HTTP核对_261204_1838.json",
          "交付复核_261204_1839.json"
        ],
        "localOpen": "已从原版本中心实测点击打开V57正式目录",
        "versionCenterFinalClick": "搜索V57、复制完整目录并读回核实、点击打开Demo均通过",
        "launcherReuse": "两次复用端口19360、PID66813；冷启动未测"
      },
      "id": "student-app-v57-261204-1838",
      "name": "全场景顺序核对与错题继承及灰色锁胶囊修正版",
      "registeredAt": "2026-12-04T18:38:34+08:00",
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-v53-change-request"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "studentVisibleCaseCount": 15,
      "bookCount": 4,
      "remarks": "仅本地；作业/书籍/同类题及错题巩固顺序专项通过，待用户验收；不新增暂存。",
      "online": false,
      "deployed": false,
      "artifacts": [
        {
          "id": "v57-cases",
          "label": "V57顺序核对矩阵",
          "kind": "management",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "学生端APP_v57_261204_1838"
        },
        {
          "id": "v57-guide",
          "label": "V57交付说明",
          "kind": "mapping-document",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "本地交付说明_261204_1838.md"
        }
      ],
      "localFolderName": "学生端APP_v57_261204_1838",
      "localAvailable": true,
      "previousVersionLabel": "V56"
    },
    {
      "id": "student-app-analysis-modal-review-v8-261204-1827",
      "version": "抽屉样稿 v8",
      "name": "现有结构原样移入底部抽屉",
      "generatedAt": "2026-12-04T18:27:00+08:00",
      "registeredAt": "2026-12-04T18:27:38.917247+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "styleBaselinePath": "学生端APP_v54_261204_1327",
      "category": "review",
      "categoryLabel": "独立评审样稿",
      "conversationIds": [
        "student-app-v53-change-request"
      ],
      "caseCount": 30,
      "remarks": "用户确认先独立预览。只改容器为贴底铺满的半屏抽屉，内部结构、播放器和30案例沿用v7；未接主Demo、未上线，待视觉评审。",
      "updates": [
        {
          "item": "展示容器",
          "before": "居中圆角弹窗，左右有外边距。",
          "after": "贴底抽屉，左右铺满，上圆角、向上进入，底部留系统指示条空间；保留半屏上限。"
        },
        {
          "item": "内部内容",
          "before": "v7的标题、字段顺序、播放器及30个真实案例。",
          "after": "原样移入抽屉；数据和内容树保持一致，不改变字段或补充案例。"
        },
        {
          "item": "预览范围",
          "before": "主Demo未集成该独立样稿。",
          "after": "按用户明确答复仍为独立样稿，仅预览抽屉效果。"
        }
      ],
      "verification": {
        "status": "抽屉布局与主要交互已验证，待用户视觉评审",
        "recordedAt": "2026-12-04T18:27:18.668857+08:00",
        "browser": "Codex内置浏览器",
        "browserVerified": true,
        "nativeLayoutVerified": true,
        "startupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户视觉评审",
        "layoutChecks": [
          {
            "viewport": [
              1594,
              955
            ],
            "passed": 30,
            "total": 30,
            "deviceWidth": 375,
            "deviceHeight": 812,
            "maxDialogHeight": 406
          },
          {
            "viewport": [
              375,
              812
            ],
            "passed": 30,
            "total": 30,
            "deviceWidth": 375,
            "deviceHeight": 688,
            "maxDialogHeight": 344
          }
        ],
        "passed": [
          "30案例贴底、宽度铺满、半屏上限、展开后高度及字段检查全部通过。",
          "major抽屉实测底部偏差0px、左侧偏差0px，宽375px，手机高812px时高度379.234375px。",
          "播放器球顶与按钮顶偏差0px，时间行底与按钮底偏差0px，球行与时间行间距5px。",
          "展开、关闭、重新打开已实际操作成功。",
          "数据与v7除版本资源路径外逐字一致；本轮确认只做独立预览。",
          "v7全部64个文件哈希未改。",
          "最终62文件HTTP范围请求成功，JS与启动脚本语法通过。",
          "v7与v8全部30个案例的内部HTML经执行后逐项比较，除媒体路径时间戳外完全一致。",
          "最终1827页面已打开；原版本中心搜索抽屉样稿 v8显示1/64，复制路径与最终目录逐字一致。"
        ],
        "notVerified": [
          "真实手机触控、全部媒体完整听感待验收。",
          "独立样稿未接入主Demo，未上线。",
          "版本中心在Finder中打开返回失败，已核对复制路径可用；可复制后在Finder按Command Shift G定位。",
          "最终双击启动及版本中心点击后新标签完整链路未计通过；该次浏览器响应超时。"
        ],
        "versionCenterSearchVerified": true,
        "versionCenterCopyVerified": true,
        "versionCenterVerified": false
      },
      "artifacts": [
        {
          "id": "v8-local-guide",
          "label": "本地使用与修改说明",
          "kind": "guide",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "本地使用与修改说明_v8_261204_1827.md"
        }
      ],
      "itemCount": 30,
      "sourceRowCount": 34,
      "localFolderName": "学生端APP解析弹窗样稿_v8_261204_1827",
      "localAvailable": true,
      "previousVersionLabel": "弹窗样稿 v7"
    },
    {
      "ready": true,
      "version": "V56",
      "generatedAt": "2026-12-04T18:23:50+08:00",
      "updates": [
        {
          "item": "锁胶囊统一",
          "before": "独立的26px高、全圆角胶囊，背景和文字颜色与现有操作按钮不同。",
          "after": "锁胶囊共用directory-do样式：22px高度、8px圆角、同字号与配色；仅按锁图加文字内容自然扩宽，使用12px SVG锁图。"
        },
        {
          "item": "考试播放图标",
          "before": "旧考试CSS强制显示播放三角，播放时按钮仍显示三角。",
          "after": "移除旧覆盖，播放中显示暂停双竖线，暂停时显示播放三角；考试仍可暂停播放、禁拖并隐藏进度条。"
        },
        {
          "item": "选项顺序与提交记录",
          "before": "普通题解析采用原始顺序，与实际作答随机顺序不一致；放弃后重新随机可能偶然与上次相同。",
          "after": "提交后作答、成绩答题卡和解析共用已保存的选项顺序，正确和用户答案字母同步映射，中文随真实选项移动；放弃后再进为每题生成与上次不同的顺序；暂存续答保持原顺序，历史按所属作业或书籍隔离并可跨刷新保留。"
        }
      ],
      "verification": {
        "status": "11项选项专项和Chrome三项专项通过；待用户验收",
        "rulesAndControlledTestsPassed": 11,
        "scriptSyntaxPassed": 10,
        "assetHttpVerified": 134,
        "httpEntrancesVerified": 146,
        "baselineFilesUnchanged": 198,
        "browserVerified": true,
        "nativeLayoutVerified": true,
        "audioPlaybackProgressVerified": true,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户验收",
        "passed": [
          "T14截图确认锁图胶囊与继续作答共用现有高度、圆角和配色，锁图保留SVG。",
          "T03-01实际播放：按钮为暂停音频，截图见双竖线；暂停后按钮为继续播放，截图见三角；进度条未出现。",
          "T02-01首次第1题顺序为布丁、保存土豆、吃土豆；选择后放弃，无存稿；再次点击去作答，第1题顺序变为保存土豆、布丁、吃土豆；当前可见前5题的顺序均改变。",
          "第二次作答第1至5题选择C/A/C/C/B，作答答题卡显示一致；完成20题首次提交，成绩单28.5分、95%，第1至5题仍为C/A/C/C/B。",
          "成绩单点第1题进入解析，顺序仍为A保存土豆、B布丁、C吃土豆；AI翻译对应A保存土豆、B吃点布丁、C吃掉剩下的土豆。第19题解析保持原作答A/B/C顺序，C为错选，B为正确选项，符合成绩答题卡19 C×。",
          "提交后刷新，成绩及20个答题卡字母均保留。",
          "正式命名后11项选项专项、脚本语法和入口HTTP复核通过；原版本中心搜索/复制/打开V56链路通过；启动脚本连续两次复用同一服务。"
        ],
        "notVerified": [
          "真机触控、系统后台恢复、其他浏览器和全部旧业务规则未全量回归。",
          "全部原有音频听感、冷启动与端口占用切换未复测。",
          "待用户最终视觉与业务验收。"
        ],
        "pendingDecisions": [],
        "testEvidence": [
          "选项专项验证结果_261204_1823.json",
          "静态与HTTP核对_261204_1823.json",
          "浏览器专项核对_261204_1823.json",
          "交付复核_261204_1824.json"
        ],
        "localOpen": "已从原版本中心点击打开V56正式目录",
        "versionCenterFinalClick": "已实测搜索V56、复制并粘贴核实完整目录、点击打开本地Demo",
        "launcherReuse": "两次复用端口19360、PID66813；未关闭用户已有服务"
      },
      "id": "student-app-v56-261204-1823",
      "name": "锁胶囊统一与播放图标及选项顺序修正版",
      "registeredAt": "2026-12-04T18:23:51+08:00",
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-v53-change-request"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "studentVisibleCaseCount": 15,
      "bookCount": 4,
      "remarks": "仅本地；三项专项通过，待用户验收。暂存保持顺序；放弃后重排；提交后答题卡解析一致。",
      "online": false,
      "deployed": false,
      "artifacts": [
        {
          "id": "v56-cases",
          "label": "V56专项核对入口",
          "kind": "management",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "学生端APP_v56_261204_1823"
        },
        {
          "id": "v56-guide",
          "label": "V56交付说明",
          "kind": "mapping-document",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "本地交付说明_261204_1823.md"
        }
      ],
      "localFolderName": "学生端APP_v56_261204_1823",
      "localAvailable": true,
      "previousVersionLabel": "V55"
    },
    {
      "ready": true,
      "version": "V55",
      "generatedAt": "2026-12-04T17:50:23+08:00",
      "updates": [
        {
          "item": "过期样式与任务日期",
          "before": "过期书籍目录和任务行会额外置灰；任务日期被过期说明替代。",
          "after": "取消过期页面、卡片与任务行的额外置灰，仅书封灰度；作业卡片和详情保留开始、结束时间，书封下红字已过期。"
        },
        {
          "item": "我的留白与投诉回跳",
          "before": "移除设置后同时删去顶部整行；投诉成功停留在表单。",
          "after": "保留顶部空行，头像姓名下移；成功提示后约2.2秒回到我的。"
        },
        {
          "item": "考试音频控制",
          "before": "考试禁止手动暂停及调整进度。",
          "after": "考试允许暂停和继续播放，全程禁止拖动且隐藏进度条；其他模式阶段规则沿用V54。"
        },
        {
          "item": "暂存录音稿定位",
          "before": "暂存持有整套时间线的精确播放秒数。",
          "after": "仅保留录音稿身份和当前遍次；再次进入从该稿该遍的0秒暂停，保存答案、选项顺序和作答累计时间；作业和自主学习存储接口均剔除精确播放位置。"
        },
        {
          "item": "同类题确认与成绩回访",
          "before": "更换弹窗有灰色说明；再次进入同一原题同类题会重新作答。",
          "after": "更换仅显示黑色提示“更换将不保留当前未提交的答案，是否更换？”；按所属作业或书籍及原题保存最新提交成绩，同题再次进入直接展示该成绩单，刷新后仍保留。"
        },
        {
          "item": "锁胶囊与行动文案",
          "before": "使用锁emoji；部分入口写去做题。",
          "after": "改为独立SVG锁图加胶囊；产品去做题统一改为去作答。"
        }
      ],
      "verification": {
        "status": "17项数据专项、9段脚本语法、145个HTTP入口与本轮Chrome专项通过；待用户验收",
        "rulesAndControlledTestsPassed": 17,
        "scriptSyntaxPassed": 9,
        "assetHttpVerified": 134,
        "httpEntrancesVerified": 145,
        "baselineFilesUnchanged": 199,
        "browserVerified": true,
        "nativeLayoutVerified": true,
        "audioPlaybackProgressVerified": true,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户验收",
        "passed": [
          "Chrome实际填写投诉表单并提交，先出现提交成功，随后URL和页面均回到我的；截图确认头像姓名上方保留空行。",
          "T03-02考试进入第6段录音，实际播放、暂停、继续控制可用；无音频滑块；确认暂存后再进入仍为第6段、第1遍、暂停状态。",
          "T07-01第1题的同类题填写3个答案提交，得到10分、正答率33%、9秒；重新加载同一原题入口直接显示同一个result ID和相同成绩，未进入作答；第2原题进入独立的数字与计算同类题。",
          "第2题同类题已选答案后切换来源，实测弹窗只有指定黑色标题、取消和确认更换，无灰色说明。",
          "T10过期作业详情截图：书封灰度、封下红色已过期；两项日期保留；任务标题为黑色，操作和进度保持颜色。",
          "T14待解锁试题截图确认SVG锁图胶囊。",
          "历史书籍基础巩固目录实测：页面及操作保留正常颜色，仅书封灰度；子题标题沿用有效书籍原有文字颜色。",
          "通过：搜索V55、复制文件夹路径并粘贴核实、点击打开本地Demo"
        ],
        "notVerified": [
          "真机触控、系统后台生命周期、全部旧规则全量回归与全部音频听感未复测。",
          "冷启动、端口占用切换未实测；已有服务两次复用同一PID通过。",
          "用户最终视觉与业务验收待完成。"
        ],
        "pendingDecisions": [],
        "versionCenterFinalClick": "通过：搜索V55、复制文件夹路径并粘贴核实、点击打开本地Demo",
        "testEvidence": [
          "专项验证结果_261204_1750.json",
          "静态与HTTP核对_261204_1750.json",
          "浏览器专项核对_261204_1750.json",
          "交付复核_261204_1752.json"
        ],
        "localOpen": "Chrome已从原版本中心点击打开V55正式目录",
        "launcherReuse": "两次--no-open复用同一PID 66813；原双击入口保留可执行",
        "verificationScope": "功能专项在同轮V55工作副本验证；正式命名后17项数据检查和资源入口再次通过，最终版本中心打开正式目录成功"
      },
      "id": "student-app-v55-261204-1750",
      "name": "过期书封范围、考试暂停与录音稿暂存修正版",
      "registeredAt": "2026-12-04T17:50:44+08:00",
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-v53-change-request"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "studentVisibleCaseCount": 15,
      "bookCount": 4,
      "remarks": "仅本地；六组修改专项完成，待用户验收；旧规则未全量回归。",
      "online": false,
      "deployed": false,
      "artifacts": [
        {
          "id": "v55-cases",
          "label": "V55专项核对入口",
          "kind": "management",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "学生端APP_v55_261204_1750"
        },
        {
          "id": "v55-guide",
          "label": "V55本地交付说明",
          "kind": "mapping-document",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "本地交付说明_261204_1750.md"
        }
      ],
      "localFolderName": "学生端APP_v55_261204_1750",
      "localAvailable": true,
      "previousVersionLabel": "V54"
    },
    {
      "id": "student-app-analysis-modal-review-v7-261204-1600",
      "version": "弹窗样稿 v7",
      "name": "进度球与播放按钮上下边界对齐",
      "generatedAt": "2026-12-04T16:00:00+08:00",
      "registeredAt": "2026-12-04T16:00:43.191281+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "styleBaselinePath": "学生端APP_v54_261204_1327",
      "category": "review",
      "categoryLabel": "独立评审样稿",
      "conversationIds": [
        "student-app-v53-change-request"
      ],
      "caseCount": 30,
      "remarks": "沿用v6数据与30案例，仅修正指导播放器：球顶=播放按钮顶，时间行底=按钮底。静态尺寸与资源检查通过，实际浏览器截图待复验。独立样稿，未接主Demo、未上线。",
      "updates": [
        {
          "item": "上下边界",
          "before": "右侧时间轴35px，左侧播放按钮26px；只有底部对齐，球顶部与按钮顶部错位。",
          "after": "右侧26px总高：12px球行＋5px间距＋9px时间行；与26px按钮共用顶边和底边。"
        },
        {
          "item": "球尺寸与填色",
          "before": "球尺寸依赖浏览器默认控件。",
          "after": "统一12px球尺寸，球顶部与输入框顶部一致；播放与拖动继续更新进度填色。"
        }
      ],
      "verification": {
        "status": "双边界对齐已实现，静态尺寸与资源检查通过，浏览器视觉待复验",
        "recordedAt": "2026-12-04T16:00:14.212083+08:00",
        "browserVerified": false,
        "startupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户视觉评审",
        "passed": [
          "播放按钮与时间轴均26px高：12px进度球行＋5px间距＋9px时间行。",
          "自定义12px球与输入框顶部一致，球顶=按钮顶；时间行底=按钮底。",
          "v6案例数据仅更新路径，内容逐字一致；源文件未改。",
          "最终61个文件HTTP范围请求成功；JS与command语法通过。"
        ],
        "notVerified": [
          "浏览器通道连续超时，本轮实际像素截图未验证。",
          "真机触控、双击启动及用户视觉验收待完成。",
          "独立样稿，未接主Demo，未上线。"
        ],
        "alignment": {
          "playButtonPx": 26,
          "thumbPx": 12,
          "thumbRowPx": 12,
          "gapPx": 5,
          "timeRowPx": 9,
          "timelineTotalPx": 26,
          "topEdge": "thumb.top = play.top",
          "bottomEdge": "time.bottom = play.bottom"
        }
      },
      "artifacts": [
        {
          "id": "v7-alignment-guide",
          "label": "本地使用与修改说明",
          "kind": "guide",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "本地使用与修改说明_v7_261204_1600.md"
        }
      ],
      "itemCount": 30,
      "sourceRowCount": 34,
      "localFolderName": "学生端APP解析弹窗样稿_v7_261204_1600",
      "localAvailable": true,
      "previousVersionLabel": "弹窗样稿 v6"
    },
    {
      "id": "student-app-analysis-modal-review-v6-261204-1552",
      "version": "弹窗样稿 v6",
      "name": "一期真实字段案例重整与播放器间距",
      "generatedAt": "2026-12-04T15:52:00+08:00",
      "registeredAt": "2026-12-04T15:53:51.452237+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "styleBaselinePath": "学生端APP_v54_261204_1327",
      "category": "review",
      "categoryLabel": "独立评审样稿",
      "conversationIds": [
        "student-app-v53-change-request"
      ],
      "caseCount": 30,
      "remarks": "只读梳理全批7934条解析和4个工作簿；案例仅选690本书。30个真实结构案例，34条源记录，54个原媒体。静态渲染通过，浏览器视觉待验收。独立样稿，未接主Demo、未上线。",
      "updates": [
        {
          "item": "案例依据",
          "before": "部分按单元拼接内容；实用表达关联词条及媒体并存分支覆盖不足。",
          "after": "按Excel真实字段组合重建30例，仅合并相同源位置记录；不补无音频现象、无译文例句等不存在组合。"
        },
        {
          "item": "原始字段展示",
          "before": "语法硬拆原句/译文；实用表达漏词条关联；视频存在时独立图片被省略。",
          "after": "语法原文整体展示；表达补齐说明与词条关系；图片/视频前置并保留独立配图，相同封面不重复。"
        },
        {
          "item": "指导播放器",
          "before": "时间行紧贴进度条，播放器垂直居中。",
          "after": "时间行与进度条留7px，时间行底部对齐26px播放按钮底部；实际像素效果待浏览器复验。"
        },
        {
          "item": "数据说明",
          "before": "缺少全批各类字段频次与结构结论。",
          "after": "新增4工作簿职责、7分类字段/频次、跨表ID核对及案例设计依据。"
        }
      ],
      "verification": {
        "status": "数据、模板渲染及资源核对通过，浏览器视觉验收待完成",
        "recordedAt": "2026-12-04T15:52:52.983288+08:00",
        "browserVerified": false,
        "nativeLayoutVerified": false,
        "startupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户视觉评审",
        "caseCounts": {
          "word": 6,
          "voice": 5,
          "grammar": 2,
          "expression": 4,
          "knowledge": 13
        },
        "caseCount": 30,
        "sourceRows": 34,
        "passed": [
          "只读梳理一期4个Excel，7934条解析，词库4802词/5658词性/9190释义；跨表ID关联异常0条。",
          "30/30模板在隔离JS环境执行渲染通过：资源引用、正文、媒体并存/封面去重、例句必有字段、词性组合及原来源条件。",
          "案例按本书真实结构选择，全部来自690；相关词与例句仅合并相同源位置。",
          "54个媒体副本SHA-256与源文件一致，无缺失；最终67文件HTTP范围请求成功。",
          "JS、Python及command语法检查通过。",
          "v5全部46个文件哈希未变。"
        ],
        "notVerified": [
          "内置浏览器连接超时，原生Chrome核验被手动操作与超时打断；30例本轮浏览器布局未计通过。",
          "播放器7px间距和底部对齐为已实现CSS规则，实际像素效果尚未实测。",
          "真机触控、全部媒体听感及完整视频未验收。",
          "双击启动与版本中心复制路径本轮未计通过。",
          "独立样稿未接主Demo，未上线。"
        ],
        "playerLayoutRule": {
          "trackToTimePx": 7,
          "timeLineHeightPx": 12,
          "trackBoxHeightPx": 16,
          "playButtonPx": 26,
          "align": "flex-end"
        }
      },
      "artifacts": [
        {
          "id": "v6-data-structure",
          "label": "一期数据结构与案例设计说明",
          "kind": "guide",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "一期数据结构与案例设计说明_v6_261204_1552.md"
        },
        {
          "id": "v6-local-guide",
          "label": "本地使用与评审说明",
          "kind": "guide",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "本地使用与评审说明_v6_261204_1552.md"
        }
      ],
      "itemCount": 30,
      "sourceRowCount": 34,
      "localFolderName": "学生端APP解析弹窗样稿_v6_261204_1552",
      "localAvailable": true,
      "previousVersionLabel": "弹窗样稿 v5"
    },
    {
      "id": "student-app-analysis-modal-review-v5-261204-1532",
      "version": "弹窗样稿 v5",
      "name": "高一上真实数据与合并释义及统一指导",
      "generatedAt": "2026-12-04T15:32:00+08:00",
      "registeredAt": "2026-12-04T15:33:43.381635+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "styleBaselinePath": "学生端APP_v54_261204_1327",
      "category": "review",
      "categoryLabel": "独立评审样稿",
      "conversationIds": [
        "student-app-v53-change-request"
      ],
      "caseCount": 18,
      "remarks": "全部样例选自新高中英语听力进阶 高一上（690）；18案例22内容、2关联词、34个真实媒体。全书1291条未全部接入。独立评审，未接主Demo、未上线。",
      "updates": [
        {
          "item": "释义与音标",
          "before": "按词性分别显示音标音频。",
          "after": "同框连续释义，仅词头下保留一组英美发音；取消重复音标、音频及分隔线。"
        },
        {
          "item": "词性字体",
          "before": "继承无衬线字体。",
          "after": "与教师端一致，Times New Roman斜体600字重，手机字号。"
        },
        {
          "item": "数据",
          "before": "旧样稿的多书示例与模拟内容。",
          "after": "按690解析行关联词库及媒体重建，保留来源与哈希。"
        },
        {
          "item": "指导卡片",
          "before": "work模拟示范与真实教师指导样式不同。",
          "after": "改用major等本书真实指导，词汇与语音共用教师头像和播放器；无录音不显示。"
        }
      ],
      "verification": {
        "status": "实现、来源与桌面手机预览布局已验证，待用户视觉评审",
        "recordedAt": "2026-12-04T15:32:45.817688+08:00",
        "browser": "macOS Chrome 原生界面",
        "browserVerified": true,
        "startupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户视觉评审",
        "layoutChecks": [
          {
            "viewport": [
              1456,
              806
            ],
            "passed": 18,
            "total": 18,
            "deviceWidth": 375,
            "deviceHeight": 671,
            "maxDialogHeight": 335.5,
            "scope": "每个案例第一条内容；展开后再次量测"
          }
        ],
        "passed": [
          "单组英美音标在词头下，释义内没有音标或音频；展开/收起位于释义区底部，无分隔线。",
          "词性computed fontFamily包含Times New Roman、fontStyle=italic；继承正式教师端字体定义。",
          "词汇与语音使用同一真实教师卡片渲染，无中性模拟指导。",
          "alone当前adv与展开adj分组已实际截图核对；major指导按钮进入暂停状态，Chrome显示正在播放。",
          "全部22条展示内容仅来自bookId690；34个媒体副本SHA-256与原文件一致，无缺失。",
          "最终43个文件HTTP范围请求成功，全部JS与command语法通过。",
          "v4全部43个文件SHA-256未变。",
          "最终1532目录HTTP页面已实际打开，显示major、真实教师头像及对应指导卡片。",
          "原版本中心已显示v5；搜索弹窗样稿 v5显示1/59；打开链接地址指向最终1532目录。"
        ],
        "notVerified": [
          "真实手机、窄屏浏览器视口本轮未重跑；全部翻页内容、媒体听感及完整视频未逐条验收。",
          "本轮双击启动执行未计通过；HTTP预览已实测。",
          "内置浏览器连接超时，本轮改用原生Chrome。",
          "仍为独立样稿，未接入主Demo，未上线。",
          "版本中心复制路径与最终双击执行本轮未确认成功，未计为通过。"
        ],
        "caseCounts": {
          "word": 4,
          "voice": 4,
          "grammar": 3,
          "expression": 3,
          "knowledge": 4
        },
        "itemCounts": {
          "word": 4,
          "voice": 5,
          "grammar": 3,
          "expression": 6,
          "knowledge": 4
        },
        "book": {
          "id": 690,
          "name": "新高中英语听力进阶 高一上",
          "sourceAnalysisCount": 1291
        },
        "versionCenterVerified": false,
        "versionCenterSearchVerified": true
      },
      "artifacts": [
        {
          "id": "v5-review-guide",
          "label": "本地使用与字段评审说明",
          "kind": "guide",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "本地使用与字段评审说明_v5_261204_1532.md"
        }
      ],
      "itemCount": 22,
      "localFolderName": "学生端APP解析弹窗样稿_v5_261204_1532",
      "localAvailable": true,
      "previousVersionLabel": "弹窗样稿 v4"
    },
    {
      "id": "student-app-analysis-modal-review-v4-261204-1514",
      "version": "弹窗样稿 v4",
      "name": "释义顺序与教师端语音标记对齐",
      "generatedAt": "2026-12-04T15:14:00+08:00",
      "registeredAt": "2026-12-04T15:16:45.434765+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "styleBaselinePath": "学生端APP_v54_261204_1327",
      "category": "review",
      "categoryLabel": "独立评审样稿",
      "conversationIds": [
        "student-app-v53-change-request"
      ],
      "caseCount": 18,
      "remarks": "保留半屏、学生端字号配色与紧凑布局。18例覆盖五套模板，语音现象另含六类标记集中示例。真实数据与模拟内容逐例说明。未接入主Demo、未上线，待用户视觉评审。",
      "updates": [
        {
          "item": "释义展开位置",
          "before": "按钮位于其他释义之前，展开区有上分隔线。",
          "after": "展开与收起按钮均位于全部释义之后，取消分隔线，保留滑动动画。"
        },
        {
          "item": "语音指导与相关词",
          "before": "语音指导位于说明后，相关词区域有标题。",
          "after": "指导紧跟音标、位于释义之前；删除关联单词标题，保留相关词。"
        },
        {
          "item": "语音现象",
          "before": "旧标记简化为蓝色高亮，缺少六类固定语义样式。",
          "after": "对照正式端脚本与旧教师端代码恢复六类规则，支持blocks/nodes/marks与旧标记语法；添加集中展示的模拟规则案例。"
        },
        {
          "item": "英文释义",
          "before": "词条显示英文释义。",
          "after": "取消英文释义显示，保留源字段。"
        }
      ],
      "verification": {
        "status": "实现与浏览器核验通过，待用户视觉评审",
        "recordedAt": "2026-12-04T15:14:57.354112+08:00",
        "browser": "Codex内置浏览器，DOM与实际样式核验",
        "browserVerified": true,
        "nativeLayoutVerified": true,
        "deployed": false,
        "userAcceptance": "待用户视觉评审",
        "layoutChecks": [
          {
            "viewport": [
              1280,
              720
            ],
            "passed": 18,
            "total": 18,
            "deviceHeight": 585,
            "maxDialogHeight": 292.5
          },
          {
            "viewport": [
              375,
              812
            ],
            "passed": 18,
            "total": 18,
            "deviceHeight": 688,
            "maxDialogHeight": 344
          }
        ],
        "passed": [
          "展开按钮lastElementChild=true，收起文案正确，其他释义borderTopWidth=0px。",
          "语音指导前一元素为音标、后一元素为释义，真实头像naturalWidth大于0。",
          "无关联单词标题，无英文释义DOM。",
          "六类标记实测红色rgb(240,68,68)；同化underline，连读2px弧线，省音[t]，不完全爆破(d)，重读样式。",
          "跨节点范围、未知标记忽略、旧标记转换验证通过。",
          "v3全部43个文件SHA-256未改。",
          "最终目录40个文件HTTP范围请求成功，JS与command语法通过。",
          "内置浏览器版本中心搜索v4显示1/58；复制路径逐字正确；点击打开本地Demo后已确认新标签显示最终1514页面。"
        ],
        "notVerified": [
          "真实手机触控、全部音频听感、完整视频未验收。",
          "独立样稿未接入主Demo，未上线。",
          "本轮原生Finder定位受用户操作打断，最终command语法已验证，双击执行未计通过；HTTP入口已实测。"
        ],
        "caseCounts": {
          "word": 4,
          "voice": 4,
          "grammar": 3,
          "expression": 3,
          "knowledge": 4
        },
        "startupVerified": false,
        "versionCenterVerified": true
      },
      "artifacts": [
        {
          "id": "v4-review-guide",
          "label": "本地使用与字段评审说明",
          "kind": "guide",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "本地使用与字段评审说明_v4_261204_1514.md"
        }
      ],
      "localFolderName": "学生端APP解析弹窗样稿_v4_261204_1514",
      "localAvailable": true,
      "previousVersionLabel": "弹窗样稿 v3"
    },
    {
      "id": "student-app-analysis-modal-review-v3-261204-1500",
      "version": "弹窗样稿 v3",
      "name": "释义展开、语音头像与媒体前置",
      "generatedAt": "2026-12-04T15:00:00+08:00",
      "registeredAt": "2026-12-04T15:01:12.891997+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "styleBaselinePath": "学生端APP_v54_261204_1327",
      "category": "review",
      "categoryLabel": "独立评审样稿",
      "conversationIds": [
        "student-app-v53-change-request"
      ],
      "caseCount": 18,
      "remarks": "独立样稿v3，保留半屏和学生端字号配色。18例覆盖五套模板。真实数据与模拟内容逐例标注。未接入主Demo，未上线，待用户视觉评审。",
      "updates": [
        {
          "item": "释义展开",
          "before": "描边胶囊按钮，直接显示释义。",
          "after": "参考图蓝色文字加箭头；220ms滑动展开，文案变为收起其他释义。"
        },
        {
          "item": "语音指导头像",
          "before": "缺少教师头像。",
          "after": "真实指导恢复官方燕翎老师头像及身份；模拟示范使用中性图标。"
        },
        {
          "item": "例句播放",
          "before": "句旁播放之外另有例句进度条。",
          "after": "只保留句旁播放按钮，移除例句进度条。"
        },
        {
          "item": "词汇媒体",
          "before": "v2额外拼接词条配图/视频模拟覆盖。",
          "after": "核对本批源表词汇无媒体，移除模拟词条媒体，包括关联词条；保留有说明与无说明、可展开与不可展开案例。"
        },
        {
          "item": "媒体顺序",
          "before": "百科/话题词汇及实用表达媒体在正文后。",
          "after": "图片或视频置于弹窗正文最前，之后展示标题、讲解和例句。"
        }
      ],
      "verification": {
        "status": "实现与主要交互已验证，待用户视觉评审",
        "recordedAt": "2026-12-04T15:00:23.605128+08:00",
        "browser": "macOS Chrome 原生界面",
        "browserVerified": true,
        "deployed": false,
        "userAcceptance": "待用户评审",
        "layoutChecks": [
          {
            "viewport": [
              1456,
              806
            ],
            "passed": 18,
            "total": 18,
            "deviceHeight": 671,
            "maxDialogHeight": 335.5
          },
          {
            "viewport": [
              375,
              812
            ],
            "passed": 18,
            "total": 18,
            "deviceHeight": 688,
            "maxDialogHeight": 344
          }
        ],
        "passed": [
          "展开后显示收起其他释义；220ms滑动展开，核验等待动画结束。",
          "布局检查包含半屏、横向溢出、条件字段、词汇无媒体、例句无进度条、媒体前置。",
          "燕翎老师真实头像已在浏览器显示。",
          "例句按钮实际切换暂停例句，Chrome显示正在播放音频。",
          "v2基线42个文件SHA-256保持不变。",
          "最终目录41个文件HTTP范围请求成功，全部JS及双击入口语法检查通过。",
          "已从既有根command打开版本中心，再由打开本地Demo进入最终v3 HTTP页面。",
          "搜索弹窗样稿 v3显示1/57条；复制路径粘贴核对为最终1500目录。"
        ],
        "notVerified": [
          "真实手机触控、全部媒体听感及完整视频尚未验收。",
          "独立样稿未接入主Demo，未上线。"
        ],
        "caseCounts": {
          "word": 4,
          "voice": 4,
          "grammar": 3,
          "expression": 3,
          "knowledge": 4
        },
        "styleContract": {
          "maxHeightRatio": 0.5,
          "bodyFontPx": 13,
          "wordFontPx": 18,
          "audioButtonPx": 22,
          "mainColor": "#496efc"
        },
        "startupVerified": true,
        "localOpen": "Finder双击最终1500目录command已打开file页面，半屏335.5px/671px。",
        "versionCenterVerified": true
      },
      "artifacts": [
        {
          "id": "v3-review-guide",
          "label": "本地使用与字段评审说明",
          "kind": "guide",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "本地使用与字段评审说明_v3_261204_1500.md"
        }
      ],
      "localFolderName": "学生端APP解析弹窗样稿_v3_261204_1500",
      "localAvailable": true,
      "previousVersionLabel": "弹窗样稿 v2"
    },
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
        },
        {
          "id": "student-app-v24-chapter-flows-261201-1400",
          "label": "V24 七章分层清晰流程 30张PNG及HTML",
          "kind": "flow-document",
          "ownerConversationId": "待核实",
          "status": "30张图、40页中文PDF及31项源码回归通过；原生编辑器导入和真实浏览器待验收",
          "openable": false,
          "note": "基于V24当前源码；试题中心20图、书籍9图、结构1图，另附22项页面功能映射。每章独立阅读，无跨图编号引用，解析权限分步展开。产品源码未改，未发布GitHub。",
          "displayName": "V24章节分层清晰流程_261201_1400"
        },
        {
          "id": "student-app-v24-visible-entry-fix-261201-1420",
          "label": "V24 正常按钮点击修正 02.02及全套30图",
          "kind": "flow-document",
          "ownerConversationId": "待核实",
          "status": "30张图、40页中文PDF及31项源码回归通过；原生编辑器导入和真实浏览器待验收",
          "openable": false,
          "note": "基于V24当前源码；试题中心20图、书籍9图、结构1图，另附22项页面功能映射。本轮修正02.02：只从已显示的作答按钮进入，不可达防御检查移出正常图；新增防御说明。每章独立阅读，无跨图引用。产品源码未改，未发布GitHub。",
          "displayName": "V24正常点击流程修正_261201_1420"
        },
        {
          "id": "student-app-v24-all-reachability-no-crossing-261201-1434",
          "label": "V24 全图可达性与无交叉修正 32图",
          "kind": "flow-document",
          "ownerConversationId": "待核实",
          "openable": false,
          "status": "32图可达性逐图复核；2361对边无交叉、重叠或含糊T接点；52项源码检查通过",
          "note": "分开正常显示、可见点击与动态事件；03.02删除未公开成绩单分支。保留灰色题号、训练重做及跨截止提交的真实提示；代码防御另列，旧版保留。产品源码未改，未发布GitHub；真实浏览器和原生draw.io导入待验收。",
          "displayName": "V24全图可达性与无交叉修正_261201_1434"
        },
        {
          "id": "student-app-v24-mode-isolation-auto-submit-261201-1523",
          "label": "V24 作答模式互斥与考试自动交卷修正 35图",
          "kind": "flow-document",
          "ownerConversationId": "待核实",
          "openable": false,
          "status": "35图模式互斥检查通过；26项模式及空题自动交卷专项通过；全图无交叉及含糊T接点",
          "note": "分开正式考试自动、考试检查期手动、任务练习与训练练习；来源任务为考试也不改变训练的练习模式。本轮仅修正文档，V24源码未改。保留灰色题号、训练重做及跨截止提交的真实提示；代码防御另列，旧版保留。产品源码未改，未发布GitHub；真实浏览器和原生draw.io导入待验收。",
          "displayName": "V24作答模式互斥修正_261201_1523"
        },
        {
          "id": "student-app-v24-illustrated-flow-261201-1658",
          "label": "V24 分章节流程与 Demo 实际界面截图",
          "kind": "flow-document",
          "ownerConversationId": "待核实",
          "openable": false,
          "status": "全35图，231个已配图节点，226个浏览器实截场景，22条弹窗分支含操作落点",
          "note": "学生端V24；浏览器375×812逐场景实截、HTML图内定位与放大、PDF嵌入中文、图片包与完整包已核验。正式成绩显示保留最多两位小数。交付文档修订，本地登记。",
          "displayName": "V24逐场景实景配图_261201_1658"
        },
        {
          "id": "student-app-v24-inline-branch-shots-261202-1317",
          "label": "V24 分支内嵌截图流程 104张独立图",
          "kind": "flow-document",
          "ownerConversationId": "待核实",
          "openable": false,
          "status": "104图、226张原截图、318次嵌图与中文PDF检查通过；HTML浏览器交互复验受限",
          "note": "截图直接进入所属分支，连续操作分步连接，补交弹窗按钮分别接结果。七章分开书籍与试题中心，无跨图查编号。沿用2026年12月1日V24实截界面。本轮未改产品、未发布GitHub；浏览器策略禁止打开本地file协议，原生draw.io导入待实测。",
          "displayName": "V24分支内嵌截图流程_261202_1317"
        },
        {
          "id": "student-app-v24-fixed-orthogonal-routes-261202-1451",
          "label": "V24 全图折线排查修复 35图368条连线",
          "kind": "flow-document",
          "ownerConversationId": "待核实",
          "openable": false,
          "status": "35图368条固定直角连线及736个端点检查通过；PNG与可选中文PDF已复核；网页交互及原生draw.io待验收",
          "note": "基于用户提供的261201_1523原稿；关闭可编辑稿自动折线路由与周界偏移，固定全部拐点；保持节点、分支和业务文字。独立修正版，旧稿保留，未修改Demo，未发布GitHub。",
          "generatedAt": "2026-12-02T14:55:21.440019+08:00",
          "verification": {
            "geometryChecked": true,
            "pdfTextChecked": true,
            "imageReview": true,
            "browserVerified": false,
            "nativeDrawioVerified": false,
            "userAcceptance": "待用户验收"
          },
          "displayName": "V24全图折线排查修复_261202_1451"
        },
        {
          "id": "student-app-v24-four-exit-recovery-scenarios-261202-1603",
          "label": "V24 退出与恢复四场景补全 完整37图",
          "kind": "flow-document",
          "ownerConversationId": "待核实",
          "openable": false,
          "generatedAt": "2026-12-02T16:07:08.782020+08:00",
          "status": "四场景专项与完整37图生成；402条连线、804个端点及PDF检查通过；网页交互与原生draw.io待验收",
          "note": "原05.06、05.07拆为考试主动返回、练习主动返回、考试非主动中断、练习非主动中断。补齐弹窗按钮、退出落点、恢复门槛、原检查计时及过期提交资格；其他33图保留。未改Demo，未发布GitHub。",
          "displayName": "V24退出与恢复四场景补全_261202_1603"
        },
        {
          "id": "student-app-v24-normal-resumption-no-defensive-gates-261202-1630",
          "label": "V24 正常流程去重复校验复核 全37图",
          "kind": "flow-document",
          "ownerConversationId": "待核实",
          "openable": false,
          "generatedAt": "2026-12-02T16:38:35.314467+08:00",
          "status": "37图逐图审查；修改4图，删除6处重复或内部标记判断并去除auto技术参数；390条连线及780个端点核验；网页交互和原生draw.io待验收",
          "note": "05.08、05.09正常恢复不重复公开、开始、解锁校验，移除笼统资格复核；05.04去掉内部补交确认标记；05.01去掉auto参数。其他33图保持，真实灰色题号提示、自然跨截止补交与独立状态事件保留。未改Demo，未发布GitHub。",
          "displayName": "V24正常流程去重复校验复核_261202_1630"
        },
        {
          "id": "student-app-v24-practice-resume-submit-deadline-261202-1703",
          "label": "V24 05.09恢复练习后手动提交与截止补全",
          "kind": "flow-document",
          "ownerConversationId": "待核实",
          "openable": false,
          "generatedAt": "2026-12-02T17:06:04.302146+08:00",
          "status": "仅05.09补齐，其他36图保持；6项恢复存稿后提交截止规则执行通过；409条连线和818个端点检查通过",
          "note": "代码原有提交时截止、达标历史、补交校验。原图停在恢复练习造成后续遗漏，现补到手动提交按钮、截止判断、P01／P02和成绩单。不重复公开／解锁校验，未改Demo，未发布GitHub；网页与原生draw.io待验收。",
          "displayName": "V24练习恢复后提交补全_261202_1703"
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
    },
    {
      "id": "student-app-v25-261202-1552",
      "version": "V25",
      "name": "任务卡片改用用户原图状态印章",
      "generatedAt": "2026-12-02T16:12:26+08:00",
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
      "remarks": "V25已更新到原固定网址；30项回归及111文件远端哈希核对通过，Chrome确认V25入口、原图加载及整卡进入试题列表。音频播放及移动设备待验收。",
      "updates": [
        {
          "before": "任务卡片右下角显示去作答、去补交或查看详情。",
          "after": "删除该角落操作，右侧显示状态印章，整卡点击继续进入试题列表。"
        },
        {
          "before": "任务状态通过角落操作文字体现。",
          "after": "待完成、待补交均蓝色待完成；已完成绿色已完成；历史任务完成为绿色，未完成为灰色。"
        },
        {
          "before": "本轮制作过程中曾接入自行生成的章框。",
          "after": "按用户补充替换为待完成.png、未完成.png、已完成.png原图，生成素材从本版Demo删除，原图不作调色或文字覆盖。"
        },
        {
          "before": "案例清单未记录印章呈现。",
          "after": "新增五种情况、39任务的印章表与入口，完整业务案例沿用V24。"
        }
      ],
      "verification": {
        "status": "三份原图逐字节校验、38项代码及受控DOM检查通过；原生排版待确认",
        "filesGenerated": true,
        "offlineTestsPassed": 38,
        "offlineSuiteCount": 5,
        "browserVerified": true,
        "audioVerified": false,
        "excelNativeVerified": false,
        "startupVerified": false,
        "deployed": true,
        "userAcceptance": "待用户本地确认",
        "passed": [
          "任务卡片取消角落操作，整卡、封面、标题、日期、进度和印章均进入对应试题列表。",
          "待完成及待补交使用蓝色待完成；已完成使用绿色已完成；历史任务按实际完成度使用绿色已完成或灰色未完成。",
          "直接使用用户三张PNG，保留原图文字、颜色、透明度和角度；三份拷贝SHA-256与本地原文件逐一相同。",
          "生成章框已移出本版Demo，无mask调色、额外透明度、旋转或可见文字覆盖。",
          "五情况与39任务印章表、342套案例及书籍案例Excel读回通过。"
        ],
        "notVerified": [
          "CUA连接超时；Chrome无头截图进程以SIGABRT退出，未完成原生排版和截图验收。",
          "真实音频、手机和原生Excel界面未实测。"
        ],
        "testEvidence": [
          "V25印章与交互验证_261202_1552.json",
          "V25印章案例核对_261202_1552.json",
          "验证与截图_261202_1552/原图校验_261202_1552.json",
          "验证与截图_261202_1552/浏览器尝试结果_261202_1552.json",
          "案例清单核对_261202_1552.json",
          "Excel对照表验证_261202_1552.json"
        ]
      },
      "artifacts": [
        {
          "id": "student-app-v25-261202-1552-stamp-cases",
          "label": "V25 印章五情况及原图预览",
          "kind": "management",
          "openable": false,
          "ownerConversationId": "student-app-current-thread",
          "status": "已随V25发布到GitHub Pages",
          "note": "V25发布文件已核对。",
          "displayName": "学生端APP_v25_261202_1552"
        },
        {
          "id": "student-app-v25-261202-1552-cases",
          "label": "V25 全部案例清单",
          "kind": "management",
          "openable": false,
          "ownerConversationId": "student-app-current-thread",
          "status": "已随V25发布到GitHub Pages",
          "note": "V25发布文件已核对。",
          "displayName": "学生端APP_v25_261202_1552"
        },
        {
          "id": "student-app-v25-261202-1552-case-excel",
          "label": "V25 案例及任务印章Excel",
          "kind": "mapping-document",
          "openable": false,
          "ownerConversationId": "student-app-current-thread",
          "status": "本地实体文件已生成并核对",
          "note": "采用用户原始印章PNG，未更新GitHub。",
          "displayName": "案例清单_261202_1552.xlsx"
        },
        {
          "id": "student-app-v25-261202-1552-names",
          "label": "V25 任务与试题名称对照",
          "kind": "mapping-document",
          "openable": false,
          "ownerConversationId": "student-app-current-thread",
          "status": "本地实体文件已生成并核对",
          "note": "采用用户原始印章PNG，未更新GitHub。",
          "displayName": "任务与试题名称对照_261202_1552.xlsx"
        },
        {
          "id": "student-app-v25-261202-1552-rules",
          "label": "V25 任务卡片印章规则",
          "kind": "mapping-document",
          "openable": false,
          "ownerConversationId": "student-app-current-thread",
          "status": "本地实体文件已生成并核对",
          "note": "采用用户原始印章PNG，未更新GitHub。",
          "displayName": "任务卡片印章规则_v25_261202_1552.md"
        },
        {
          "id": "student-app-v25-261202-1552-teacher",
          "label": "V25 教师任务配置",
          "kind": "management",
          "openable": false,
          "ownerConversationId": "student-app-current-thread",
          "status": "已随V25发布到GitHub Pages",
          "note": "V25发布文件已核对。",
          "displayName": "学生端APP_v25_261202_1552"
        },
        {
          "id": "student-app-v25-github-release-261203_0850",
          "label": "V25 GitHub发布副本和验证记录",
          "kind": "release-copy",
          "openable": false,
          "status": "Pages发布成功",
          "note": "关联产品V25，公开版本中心仅使用产品发布字段。",
          "displayName": "GitHub_V25发布_261203_0850"
        }
      ],
      "online": {
        "url": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v25_261202_1552/index.html",
        "workbenchUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v25_261202_1552/workbench_261126_1035.html",
        "versionCenterUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/",
        "repositoryUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126",
        "branch": "main",
        "commit": "1222c627d35b514677efdb5fad35491692173ffa",
        "runUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126/actions/runs/47008501475",
        "deployedAt": "2026-12-03T01:06:03Z",
        "checkedAt": "2026-12-03T09:06:19+08:00",
        "status": "GitHub Pages发布成功；Chrome确认V25入口、印章加载及整卡点击",
        "httpVerified": true,
        "browserVerified": true,
        "audioVerified": false,
        "catalogSource": "规范索引公开字段投影"
      },
      "localFolderName": "学生端APP_v25_261202_1552",
      "localAvailable": true,
      "previousVersionLabel": "V24"
    },
    {
      "id": "student-app-v26-261203-1350",
      "version": "V26",
      "name": "会议规则简化与错题重做回写版",
      "generatedAt": "2026-12-03T14:06:47+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 14,
      "studentVisibleCaseCount": 14,
      "paperCaseCount": 28,
      "bookCount": 4,
      "remarks": "仅本地评审，未更新GitHub。按本轮确认删除达标/公布/整套重做/历史记录；任务截止保留存稿，书籍到期清稿。原生浏览器与音频待验收。",
      "updates": [
        {
          "before": "学生端按达标及答案公布控制完成与解析。",
          "after": "成功提交即完成、提交后可看解析；删除达标、公布状态及空成绩单。"
        },
        {
          "before": "考试固定倍速、独立指令页、两分钟检查和强制交卷。",
          "after": "两种模式指令时显示题目但保留音频；考试仅倍速设置，音频结束可补答，不限时、不自动交卷，全部答完可提前提交。"
        },
        {
          "before": "答题卡底部提交隐藏。",
          "after": "恢复绿色提交，漏答灰色禁用，与最后题页共用提交规则。"
        },
        {
          "before": "首次作答退出与用时处理不统一。",
          "after": "所有退出保留首次进度、主动可放弃；离开停止计时、恢复继续；任务截止保留存稿，书籍到期才清除相关存稿。"
        },
        {
          "before": "错题练习生成独立结果，不更新原分数。",
          "after": "错题重做按材料分组，覆盖对应题目并合并完整成绩单和累计用时；直接重做结果隐藏重做，正常重进才开放。"
        },
        {
          "before": "学生端保留整套重做、历史记录及多次标签。",
          "after": "删除整套重做和作答记录，展示最新整数正答率；全部成绩单增加最左侧休息一下。"
        },
        {
          "before": "任务和书籍数据缺少明确隔离及同步。",
          "after": "首次机会分开；作业正式数据单向同步书籍并删除书籍存稿，书籍不回写作业；任务正答率按已提交套题平均。"
        },
        {
          "before": "任务四分类、案例存在旧状态，书籍缺少有效期与最近作答。",
          "after": "任务三分类带数量、开始时间倒序、原印章保留；14任务组28套、书籍各2本，卡片按钮保留并增加有效期/最近作答/状态。"
        },
        {
          "before": "我的、首页与解析保留本轮取消项。",
          "after": "删除空设置、总学习时长、AI自习室、生词本/错题集/我的学情；保留班级/反馈；限免和左侧话题标签。"
        }
      ],
      "verification": {
        "status": "52项真实模块规则/最小DOM集成及19项静态HTTP检查通过，原生页面与音频待实测",
        "filesGenerated": true,
        "offlineTestsPassed": 52,
        "staticAndHttpChecksPassed": 19,
        "browserVerified": false,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "startupNote": "实际两次调用原启动器--no-open，均复用已运行的19360服务；未停止原服务重测冷启动。",
        "deployed": false,
        "userAcceptance": "待用户本地确认",
        "passed": [
          "真实状态模块与页面增强模块执行52项规则/最小DOM集成检查。",
          "19项JS语法、内联脚本、运行时引用、HTTP内容、原版指纹、用户印章和启动器复用检查。",
          "14任务组、28套题、有效/历史书籍各2本；原书籍目录保留。",
          "V25四个运行时文件指纹一致；三份用户印章逐字节一致；本版无软链接。"
        ],
        "notVerified": [
          "真实浏览器排版、按钮位置、原生点击与截图尚未实测：命令行Chrome启动失败、浏览器连接两次超时。",
          "真实音频播放、2倍速、音频自然结束、手机系统清理及后台恢复未实测。",
          "Finder、原生剪贴板未实测；原服务运行中，未停止重测冷启动。"
        ],
        "testEvidence": [
          "验证_261203_1350/规则与集成验证结果_261203_1350.json",
          "验证_261203_1350/静态与HTTP验证结果_261203_1350.json"
        ],
        "scopeNote": "最小DOM检查替代原媒体、布局及部分原页面函数，不等于浏览器实测。"
      },
      "artifacts": [
        {
          "id": "v26-cases",
          "label": "V26 14任务28套案例清单",
          "kind": "management",
          "openable": false,
          "status": "仅本地，待用户验收",
          "displayName": "学生端APP_v26_261203_1350"
        },
        {
          "id": "v26-guide",
          "label": "V26 本地交付与验证说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261203_1350.md"
        }
      ],
      "localFolderName": "学生端APP_v26_261203_1350",
      "localAvailable": true,
      "previousVersionLabel": "V25"
    },
    {
      "id": "student-app-v27-261203-1415",
      "version": "V27",
      "name": "评审批注修复与全层数据联动版",
      "generatedAt": "2026-12-03T14:26:03+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 14,
      "paperCaseCount": 28,
      "studentVisibleCaseCount": 14,
      "bookCount": 4,
      "remarks": "仅本地，未更新GitHub。4条批注及数据联动修复，真实浏览器排版和音频待验收。",
      "updates": [
        {
          "before": "书籍状态标签独占一行，版本说明和进度定位造成重叠。",
          "after": "删除版本说明；书名和状态同行，长名省略，进度与最近作答正常布局，原按钮保留。"
        },
        {
          "before": "我的班级入口没有列表页面。",
          "after": "新增14人模拟姓名学号列表、姓名或学号搜索、空结果和返回。"
        },
        {
          "before": "历史练习入口的hidden被原CSS覆盖。",
          "after": "从源HTML删除入口，移除旧页面挂载，旧入口转全部任务。"
        },
        {
          "before": "休息一下为普通浅色且无指定图标。",
          "after": "使用原重新作答柔紫渐变；休息一下和错题重做交换指定图标。"
        },
        {
          "before": "数据刷新分散，部分本地写入跳过订阅刷新。",
          "after": "统一刷新任务套题、任务汇总、分类数量、印章、书籍套题、单元、整书、最近作答及当前成绩单。"
        },
        {
          "before": "初始任务与书籍存在独立样例分数。",
          "after": "初始正式结果通过相同单向同步规则生成；第二本有效书籍初始最近作答为--，提交后联动更新。"
        }
      ],
      "verification": {
        "status": "65项规则与受控DOM集成、19项静态HTTP检查通过；原生页面待验收",
        "filesGenerated": true,
        "offlineTestsPassed": 65,
        "staticAndHttpChecksPassed": 19,
        "browserVerified": false,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户本地确认",
        "passed": [
          "4条批注代码及受控DOM核对。",
          "首次提交、错题重做、单向同步、第二页面刷新及外层汇总核对。",
          "原V26代码与用户三张印章指纹一致，无软链接，本地HTTP及启动器复用核对。"
        ],
        "notVerified": [
          "浏览器连接再次超时；真实排版、原生点击和修改后截图未实测。",
          "真实音频、手机后台清理、Finder及剪贴板未实测。",
          "未停止现有服务测试冷启动。"
        ],
        "testEvidence": [
          "验证_261203_1415/规则与集成验证结果_261203_1415.json",
          "验证_261203_1415/静态与HTTP验证结果_261203_1415.json"
        ],
        "scopeNote": "受控DOM检查不等同浏览器布局、音频或原生生命周期实测。"
      },
      "artifacts": [
        {
          "id": "v27-cases",
          "label": "V27 案例与批注及联动清单",
          "kind": "management",
          "openable": false,
          "status": "仅本地，待用户验收",
          "displayName": "学生端APP_v27_261203_1415"
        },
        {
          "id": "v27-guide",
          "label": "V27 本地交付与验证说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261203_1415.md"
        }
      ],
      "localFolderName": "学生端APP_v27_261203_1415",
      "localAvailable": true,
      "previousVersionLabel": "V26"
    },
    {
      "id": "student-app-v28-261203-1452",
      "version": "V28",
      "name": "详细状态案例与答题卡提交修复版",
      "generatedAt": "2026-12-03T15:03:05+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 14,
      "paperCaseCount": 28,
      "studentVisibleCaseCount": 14,
      "bookCount": 4,
      "remarks": "仅本地，未更新GitHub。修复4条批注、恢复详细状态名称；真实浏览器排版待验收。",
      "updates": [
        {
          "before": "书籍卡片被增加到172px，进度与原按钮锚点不一致。",
          "after": "按最初源ZIP恢复126px卡片、16px内边距、9px信息间距和原按钮位置/大小，保留新增元数据。"
        },
        {
          "before": "答题卡提交成功后结果已保存，但抽屉仍覆盖成绩单。",
          "after": "离开作答统一关闭抽屉，无会话提交禁用；普通、书籍、错题重做、同类题和补交路径增加回归。"
        },
        {
          "before": "话题标签在题目考点旁。",
          "after": "移到录音稿左下角，与录音稿AI翻译同排。"
        },
        {
          "before": "限免标记尺寸偏大且全部位于按钮外。",
          "after": "宽高缩为一半，以按钮上边缘为中心一半重叠，按钮点击区域不变。"
        },
        {
          "before": "任务和套题使用简略名称，URL可残留旧书籍参数。",
          "after": "恢复动态详细状态名称和悬浮全名；提交、存稿、解锁、截止补交与到期状态同步标注，清除任务路由旧书籍参数。"
        }
      ],
      "verification": {
        "status": "77项规则与受控DOM集成、19项静态HTTP检查通过；真实页面待验收",
        "filesGenerated": true,
        "offlineTestsPassed": 77,
        "staticAndHttpChecksPassed": 19,
        "browserVerified": false,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户本地确认",
        "passed": [
          "答题卡提交后抽屉关闭、无重复记录、完整成绩单和来源路由核对。",
          "录音稿底部话题、限免缩放和原版书籍CSS尺寸静态比对。",
          "动态详细名称和原数据联动回归。",
          "V27四个运行时文件指纹一致，三张用户印章逐字节保留，无软链接；HTTP与启动器复用通过。"
        ],
        "notVerified": [
          "浏览器连接本轮仍超时，没有修改后真实截图、原生排版或点击实测。",
          "真实音频、手机后台清理、Finder、剪贴板与服务冷启动未实测。"
        ],
        "scopeNote": "原版尺寸为CSS静态比对；受控DOM与媒体替代函数不等同真实浏览器验证。",
        "testEvidence": [
          "验证_261203_1452/规则与集成验证结果_261203_1452.json",
          "验证_261203_1452/静态与HTTP验证结果_261203_1452.json",
          "验证_261203_1452/原版书籍卡片尺寸对照_261203_1452.json",
          "验证_261203_1452/浏览器验证限制_261203_1452.json"
        ]
      },
      "artifacts": [
        {
          "id": "v28-cases",
          "label": "V28 详细状态案例及批注清单",
          "kind": "management",
          "openable": false,
          "status": "仅本地，待用户验收",
          "displayName": "学生端APP_v28_261203_1452"
        },
        {
          "id": "v28-guide",
          "label": "V28 本地交付与验证说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261203_1452.md"
        }
      ],
      "localFolderName": "学生端APP_v28_261203_1452",
      "localAvailable": true,
      "previousVersionLabel": "V27"
    },
    {
      "id": "student-app-v29-261203-1514",
      "version": "V29",
      "name": "书籍内外样式统一与首页数量提示联动版",
      "generatedAt": "2026-12-03T15:18:49+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 14,
      "paperCaseCount": 28,
      "studentVisibleCaseCount": 14,
      "bookCount": 4,
      "remarks": "仅本地，未更新GitHub。完成5条批注；真实浏览器排版待用户验收。",
      "updates": [
        {
          "before": "书籍卡片显示最近作答。",
          "after": "删除我的书籍和历史书籍卡片的最近作答整行；作答日期时间继续保存。"
        },
        {
          "before": "书籍内页采用独立旧模板，仍显示版本且没有状态与有效期。",
          "after": "内外共用卡片模板与126px尺寸、封面、书名同排标签、有效期和进度位置；内页额外显示正答率，移除版本行。"
        },
        {
          "before": "我的班级使用额外学生列表标题、人数和带边框的容器。",
          "after": "导航下直接显示搜索框与姓名学号列表；复用套题列表行高、内边距和分隔线，无额外围框。"
        },
        {
          "before": "待完成数量已联动，但提示固定不随零数量变化。",
          "after": "大于0显示今天的练习还没有完成哦，为0显示今天没有待完成的练习。"
        },
        {
          "before": "待补交数量已联动，但提示固定为没有作业逾期未交。",
          "after": "大于0显示逾期未交的作业还没完成哦，为0显示今天没有逾期未交的作业；两处提示与数量同源刷新。"
        }
      ],
      "verification": {
        "status": "86项规则与受控DOM集成、19项静态HTTP检查通过；真实页面待验收",
        "filesGenerated": true,
        "offlineTestsPassed": 86,
        "staticAndHttpChecksPassed": 19,
        "browserVerified": false,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户本地确认",
        "passed": [
          "4本书籍内外标题、状态、有效期、进度与封面内容一致；无版本行、无最近作答。",
          "首页零/非零四种提示、提交后数量刷新、书籍过期后清零联动。",
          "14人班级搜索、姓名及学号筛选、清空与无结果、返回路径。",
          "原作答提交与错题重做、单向同步和详细状态命名回归。",
          "V28四份运行时指纹未变，三份用户印章原字节保留；语法引用HTTP及重复启动复用检查。"
        ],
        "notVerified": [
          "浏览器getState本轮30秒超时，没有修改后的真实页面截图、排版或原生点击验证。",
          "真实音频、手机生命周期、Finder、剪贴板和服务冷启动未实测。"
        ],
        "scopeNote": "规则测试使用真实状态/增强模块的受控DOM和媒体替代函数；不是实际浏览器。",
        "testEvidence": [
          "验证_261203_1514/规则与集成验证结果_261203_1514.json",
          "验证_261203_1514/静态与HTTP验证结果_261203_1514.json",
          "验证_261203_1514/浏览器验证限制_261203_1514.json"
        ]
      },
      "artifacts": [
        {
          "id": "v29-cases",
          "label": "V29 详细状态案例与五条批注清单",
          "kind": "management",
          "openable": false,
          "status": "仅本地，待用户验收",
          "displayName": "学生端APP_v29_261203_1514"
        },
        {
          "id": "v29-guide",
          "label": "V29 本地交付与验证说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261203_1514.md"
        },
        {
          "id": "v29-rules",
          "label": "V29 页面规则与流程增量",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "页面规则与流程增量_261203_1514.md"
        }
      ],
      "localFolderName": "学生端APP_v29_261203_1514",
      "localAvailable": true,
      "previousVersionLabel": "V28"
    },
    {
      "id": "student-app-v30-261203-1520",
      "version": "V30",
      "name": "放弃作答取消二次确认版",
      "generatedAt": "2026-12-03T15:22:28+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 14,
      "paperCaseCount": 28,
      "studentVisibleCaseCount": 14,
      "bookCount": 4,
      "remarks": "V30已部署到原固定网址，92项受控DOM规则集成回归及99文件远端哈希核对通过。浏览器及真实音频另记验收结果。",
      "updates": [
        {
          "before": "V26把旧考试P03确认弹窗嵌入暂存弹窗的放弃按钮，V28和V29继承；选择放弃后还要确认放弃。",
          "after": "返回仍显示放弃本次作答/确认暂存；点击放弃立即清除本次存稿并回来源套题列表，不再二次确认；移除废弃P03定义。"
        }
      ],
      "verification": {
        "status": "92项规则与受控DOM集成、19项静态与HTTP检查通过；实际浏览器未实测",
        "filesGenerated": true,
        "offlineTestsPassed": 92,
        "staticAndHttpChecksPassed": 19,
        "browserVerified": false,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": true,
        "userAcceptance": "待用户本地确认",
        "passed": [
          "练习、考试、书籍首次作答放弃无二次确认，存稿清除，返回来源列表，首次机会保留。",
          "暂存保留进度；补交P02放弃保持直接退出；错题重做和同类题保留原一次退出确认，不改原成绩。",
          "继承V29书籍卡片、班级列表、首页提示和数据同步回归。",
          "V29运行时指纹一致、三份用户印章未变、无软链接、静态语法引用与HTTP、启动器复用通过。"
        ],
        "notVerified": [
          "浏览器连接此前超时；本轮未重复连接，未进行原生排版、点击、音频及截图实测。",
          "设备后台行为、Finder、剪贴板及服务冷启动未实测。"
        ],
        "scopeNote": "受控DOM与媒体替代函数不等于实际浏览器。",
        "testEvidence": [
          "验证_261203_1520/规则与集成验证结果_261203_1520.json",
          "验证_261203_1520/静态与HTTP验证结果_261203_1520.json"
        ]
      },
      "artifacts": [
        {
          "id": "v30-cases",
          "label": "V30 详细状态与退出案例清单",
          "kind": "management",
          "openable": false,
          "status": "仅本地，待用户验收",
          "displayName": "学生端APP_v30_261203_1520"
        },
        {
          "id": "v30-guide",
          "label": "V30 本地交付与原因说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261203_1520.md"
        },
        {
          "id": "v30-rules",
          "label": "V30 退出规则与流程增量",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "页面规则与流程增量_261203_1520.md"
        },
        {
          "id": "student-app-v30-github-release-261203-1527",
          "label": "V30 GitHub发布副本和验证记录",
          "kind": "release-copy",
          "openable": false,
          "status": "Pages发布成功",
          "note": "关联产品V30，沿用原仓库固定网址。",
          "displayName": "GitHub_V30发布_261203_1527"
        }
      ],
      "online": {
        "url": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v30_261203_1520/index.html",
        "workbenchUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v30_261203_1520/workbench_261203_1520.html",
        "versionCenterUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/",
        "repositoryUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126",
        "branch": "main",
        "commit": "71ed6f0d58a6ad1ac9a3e6b64f47fac2230cb1dd",
        "runUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126/actions/runs/47058631232",
        "deployedAt": "2026-12-03T07:39:06Z",
        "checkedAt": "2026-12-03T15:39:42+08:00",
        "status": "GitHub Pages发布成功；浏览器交互与真实音频另记验收结果",
        "browserVerified": false,
        "audioVerified": false
      },
      "localFolderName": "学生端APP_v30_261203_1520",
      "localAvailable": true,
      "previousVersionLabel": "V29"
    },
    {
      "id": "student-app-v31-261203-1545",
      "version": "V31",
      "name": "会议修改全清单核对与考试设置修复版",
      "generatedAt": "2026-12-03T15:58:41+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 14,
      "paperCaseCount": 28,
      "studentVisibleCaseCount": 14,
      "bookCount": 4,
      "remarks": "仅本地；72项逐项核对，V30六项不一致已修复。保留V30及其线上登记，不部署GitHub；真实浏览器未验收。",
      "updates": [
        {
          "before": "考试学习设置被旧CSS强制隐藏。",
          "after": "删除旧隐藏规则，恢复考试右上角学习设置，仅保留倍速。"
        },
        {
          "before": "原页面模式刷新可能再次隐藏倍速组。",
          "after": "统一在每次原页面模式刷新后重设组显隐，考试只保留倍速，练习保留主指令跳过。"
        },
        {
          "before": "跳过主指令功能仍有跳过指令及包含段落指令的旧说明。",
          "after": "选项称跳过主指令，默认关闭，说明段落指令仍正常播放。"
        },
        {
          "before": "书籍到期时存稿已删，但作答和重做仍停留在旧题页。",
          "after": "到期立即停止并结束会话，回对应任务列表或书籍目录；解析回只读已有成绩单。"
        },
        {
          "before": "旧保存成绩入口仍可调用虚构成绩单兜底。",
          "after": "兼容入口仅允许打开持久记录；无记录回列表，不再调用合成结果路径。"
        },
        {
          "before": "未公开任务卡片和首页数量仍可出现。",
          "after": "任务列表、分类和首页数量按公开时间过滤，模型阻止未公开任务作答与提交。"
        }
      ],
      "verification": {
        "status": "72条逐项核对，修复6项不一致；92项原有、14项补充、20项静态HTTP检查通过；实际浏览器未验收",
        "filesGenerated": true,
        "requirementsChecked": 72,
        "baselineFindingsFixed": 6,
        "offlineTestsPassed": 92,
        "supplementalTestsPassed": 14,
        "staticAndHttpChecksPassed": 20,
        "browserVerified": false,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户本地确认",
        "passed": [
          "保留修复前复现证据，真实CSS规则和所选原设置函数的补充检查覆盖旧测试盲区。",
          "原作答/提交/恢复/补交/成绩联动/列表/书籍/退出全部回归通过。",
          "V30四份运行时指纹未变，原用户印章保留，无软链接；语法引用HTTP和原启动器复用通过。"
        ],
        "notVerified": [
          "浏览器getState本轮约30秒超时，没有修改后真实截图、原生点击、像素排版与音频实测。",
          "手机强杀/后台、服务冷启动、Finder、剪贴板未实测。"
        ],
        "scopeNote": "所选原页面函数仍运行于受控DOM；CSS为源码规则分析，不能等同真实浏览器computed style或截图。",
        "testEvidence": [
          "本轮修改逐项核对_261203_1545.json",
          "验证_261203_1545/规则与集成验证结果_261203_1545.json",
          "验证_261203_1545/全清单补充核对结果_261203_1545.json",
          "验证_261203_1545/V30问题复现结果_261203_1545.json",
          "验证_261203_1545/V30未公开任务复现_261203_1545.json",
          "验证_261203_1545/静态与HTTP验证结果_261203_1545.json",
          "验证_261203_1545/浏览器验证限制_261203_1545.json"
        ]
      },
      "artifacts": [
        {
          "id": "v31-audit",
          "label": "V31 本轮72条逐项核对与6项修复",
          "kind": "management",
          "openable": false,
          "status": "代码层核对完成，真实浏览器待验收",
          "displayName": "学生端APP_v31_261203_1545"
        },
        {
          "id": "v31-cases",
          "label": "V31 状态与回归案例清单",
          "kind": "management",
          "openable": false,
          "status": "仅本地",
          "displayName": "学生端APP_v31_261203_1545"
        },
        {
          "id": "v31-guide",
          "label": "V31 本地交付及验证范围",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261203_1545.md"
        }
      ],
      "localFolderName": "学生端APP_v31_261203_1545",
      "localAvailable": true,
      "previousVersionLabel": "V30"
    },
    {
      "id": "student-app-v32-261203-1617",
      "version": "V32",
      "name": "答题卡入口及过期只读与成绩单权限修复版",
      "generatedAt": "2026-12-03T16:26:59+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 14,
      "paperCaseCount": 28,
      "studentVisibleCaseCount": 14,
      "bookCount": 4,
      "remarks": "仅本地，保留V31修复。统一过期标签、成绩单返回及错题重做权限；取消使用中与过期休息一下。未部署GitHub。",
      "updates": [
        {
          "before": "考试全局样式可在提交及返回列表后继续显示右侧答题卡。",
          "after": "限定为有效作答会话与作答页；提交、返回、切页后隐藏禁用入口并关闭抽屉。"
        },
        {
          "before": "有效书籍显示使用中，过期关联任务缺少统一标签。",
          "after": "所有使用中标签删除；书籍内外和过期任务卡片、摘要统一灰色已过期标签及有效期。"
        },
        {
          "before": "作业过期列表未与书籍共用只读样式。",
          "after": "共用过期只读列表样式；有记录仅我的作答，无记录无作答按钮，过期存稿删除。"
        },
        {
          "before": "过期成绩单仍显示休息一下。",
          "after": "过期书籍与关联任务的成绩单隐藏休息一下；有效期内保留。"
        },
        {
          "before": "重做或同类题结果返回可能回上一成绩单或解析。",
          "after": "所有成绩单返回均进入对应任务套题列表或原书籍目录。"
        },
        {
          "before": "错题重做仍受截止/补交、重做后隐藏、同类题结果等额外限制。",
          "after": "错题重做与解析同权限，截止不再限制重做；全对点击提示无错题，同类题重做只改自身结果；首次提交P01/P02仍保留。"
        }
      ],
      "verification": {
        "status": "120项规则及受控DOM/CSS检查、19项静态HTTP通过；真实浏览器未实测",
        "filesGenerated": true,
        "requirementsChecked": 73,
        "offlineTestsPassed": 92,
        "supplementalTestsPassed": 14,
        "latestRequestTestsPassed": 14,
        "staticAndHttpChecksPassed": 19,
        "browserVerified": false,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户本地确认",
        "passed": [
          "考试提交后及所有非作答页面无答题卡悬浮入口；其点击无效且抽屉关闭。",
          "书籍及任务统一过期标签和只读列表；有效期内没有使用中。",
          "过期成绩单无休息一下，所有成绩单返回来源列表。",
          "重做与解析同权限，截止后可重做；首次提交仍P01/P02；同类题局部重做不污染原套题。",
          "原92项检查按新要求更新9处旧预期，全部保留；原14项与新增14项补充通过。",
          "V31四个运行时指纹保持、印章逐字节保留、无软链接；语法引用HTTP及启动器复用通过。"
        ],
        "notVerified": [
          "此前连接浏览器持续超时；本轮未重试连接，没有原生排版、点击、音频与截图实测。",
          "设备后台/强杀、Finder、剪贴板和服务冷启动未实测。"
        ],
        "scopeNote": "使用真实状态及增强模块、所选原页面函数、受控DOM和CSS规则分析；不是实际浏览器。",
        "testEvidence": [
          "本轮修改逐项核对_261203_1617.json",
          "验证_261203_1617/规则与集成验证结果_261203_1617.json",
          "验证_261203_1617/全清单补充核对结果_261203_1617.json",
          "验证_261203_1617/本轮回归检查结果_261203_1617.json",
          "验证_261203_1617/本轮替代旧规则说明_261203_1617.json",
          "验证_261203_1617/静态与HTTP验证结果_261203_1617.json"
        ]
      },
      "artifacts": [
        {
          "id": "v32-cases",
          "label": "V32 状态及14项本轮回归案例",
          "kind": "management",
          "openable": false,
          "status": "仅本地，待用户确认",
          "displayName": "学生端APP_v32_261203_1617"
        },
        {
          "id": "v32-audit",
          "label": "V32 现行73条逐项核对",
          "kind": "management",
          "openable": false,
          "status": "已按本轮新口径更新",
          "displayName": "学生端APP_v32_261203_1617"
        },
        {
          "id": "v32-guide",
          "label": "V32 本地交付与原因说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261203_1617.md"
        }
      ],
      "localFolderName": "学生端APP_v32_261203_1617",
      "localAvailable": true,
      "previousVersionLabel": "V31"
    },
    {
      "id": "student-app-v33-261203-1632",
      "version": "V33",
      "name": "全部删除休息一下按钮版",
      "generatedAt": "2026-12-03T16:34:24+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 14,
      "paperCaseCount": 28,
      "studentVisibleCaseCount": 14,
      "bookCount": 4,
      "remarks": "仅本地，所有成绩单删除休息一下，保留左上角返回对应套题列表。其余V32规则保留，未部署GitHub。",
      "updates": [
        {
          "before": "有效书籍及其任务成绩单仍显示休息一下，仅过期时隐藏。",
          "after": "不再创建休息一下，删除其专属事件和样式；所有成绩单通过左上角返回对应套题列表。"
        }
      ],
      "verification": {
        "status": "120项规则与受控DOM/CSS、19项静态HTTP检查通过；真实浏览器未实测",
        "filesGenerated": true,
        "offlineTestsPassed": 92,
        "supplementalTestsPassed": 14,
        "latestRequestTestsPassed": 14,
        "staticAndHttpChecksPassed": 19,
        "browserVerified": false,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户本地确认",
        "passed": [
          "不再创建休息一下按钮，删除专属事件和样式；普通、重做、同类题、书籍、过期成绩单均使用相同结果模块。",
          "保留左上角返回对应列表与原错题重做箭头图标。",
          "V32四份运行时指纹保持，原印章保留，无软链接；语法引用HTTP、原启动器复用通过。"
        ],
        "notVerified": [
          "此前浏览器持续连接超时，本轮未重试，真实排版、原生点击、音频及截图未实测。",
          "设备后台/强杀、Finder、剪贴板和服务冷启动未实测。"
        ],
        "scopeNote": "受控DOM和所选原页面函数/CSS分析，不能等同浏览器实测。",
        "testEvidence": [
          "验证_261203_1632/规则与集成验证结果_261203_1632.json",
          "验证_261203_1632/全清单补充核对结果_261203_1632.json",
          "验证_261203_1632/本轮回归检查结果_261203_1632.json",
          "验证_261203_1632/静态与HTTP验证结果_261203_1632.json"
        ]
      },
      "artifacts": [
        {
          "id": "v33-cases",
          "label": "V33 状态案例清单",
          "kind": "management",
          "openable": false,
          "status": "仅本地",
          "displayName": "学生端APP_v33_261203_1632"
        },
        {
          "id": "v33-audit",
          "label": "V33 现行规则核对表",
          "kind": "management",
          "openable": false,
          "status": "已更新删除按钮规则",
          "displayName": "学生端APP_v33_261203_1632"
        },
        {
          "id": "v33-guide",
          "label": "V33 本地交付说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261203_1632.md"
        }
      ],
      "localFolderName": "学生端APP_v33_261203_1632",
      "localAvailable": true,
      "previousVersionLabel": "V32"
    },
    {
      "id": "student-app-v34-261203-1635",
      "version": "V34",
      "name": "弹窗外关闭与播放器及过期案例完善版",
      "generatedAt": "2026-12-03T16:53:15+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 16,
      "paperCaseCount": 32,
      "studentVisibleCaseCount": 16,
      "bookCount": 4,
      "remarks": "仅本地，包含V33删除休息一下及此前修复。新增弹窗外关闭、紧凑设置、练习进度和三类过期任务。未部署GitHub。",
      "updates": [
        {
          "before": "确认弹窗无统一外部关闭，补交状态可能在取消后停留等待。",
          "after": "点击弹窗外只关闭并恢复触发前会话、播放、计时及原答题卡，不提交、不放弃；复原补交等待标记，内部点击不关闭，不穿透。"
        },
        {
          "before": "答题卡、设置、词汇抽屉只依赖局部遮罩关闭。",
          "after": "统一支持点击内容外关闭，包括页面其他区域，保留已主动选择的即时设置。"
        },
        {
          "before": "考试仅倍速设置仍沿用304px最小高度。",
          "after": "删除固定最小高度，内容自适应并限高滚动，不留固定大片空白。"
        },
        {
          "before": "练习进度仅在英文片段出现，标签与进度不能同时看到。",
          "after": "练习连续显示可播放音频进度，提示在上方、当前/总时长在最右；可拖动且保留暂停/播放状态，考试不可拖动。"
        },
        {
          "before": "过期只配置一组未完成案例，且未截止过期任务被强制归入历史。",
          "after": "书籍有效期和任务完成/截止分别计算；保留T10过期未完成，新增T15过期已完成、T16过期未截止待完成，三组均只读。"
        }
      ],
      "verification": {
        "status": "139项规则及受控DOM/CSS检查、19项静态HTTP通过；真实浏览器未验收",
        "filesGenerated": true,
        "requirementsChecked": 77,
        "offlineTestsPassed": 92,
        "supplementalTestsPassed": 14,
        "previousRequestTestsPassed": 14,
        "outsideDismissTestsPassed": 12,
        "playerAndExpiredCaseTestsPassed": 7,
        "staticAndHttpChecksPassed": 19,
        "browserVerified": false,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户本地确认",
        "passed": [
          "退出、补交、无法提交及普通提示外关闭恢复会话；保留答案与原弹出的答题卡，计时/播放按原状态恢复，不计弹窗等待时间。",
          "重置P02等待标记，可再次提交；无点击穿透、弹窗内部不关闭、到期状态不能被恢复成可作答。",
          "学习设置、答题卡、词汇抽屉支持外关闭。",
          "取消304px固定最小高度；练习连续可拖动进度及右侧时间，排除跳过片段和取消的检查时间，考试拖动仍禁止。",
          "T10已截止未完成、T15已完成、T16未截止待完成均有过期标签，只读逻辑一致。",
          "V33四份运行时指纹未变，三份印章保留，无软链接；本地引用、语法、HTTP和启动器复用通过。"
        ],
        "notVerified": [
          "本轮getState约30秒超时，没有新页面真实截图、原生排版、点击或可听音频实测。",
          "手机后台/强杀、Finder、剪贴板与服务冷启动未实测。"
        ],
        "scopeNote": "原页面部分函数、受控DOM、媒体替代与CSS规则检查不等同实际浏览器；不能仅凭min-height参数认定视觉验收。",
        "testEvidence": [
          "本轮修改逐项核对_261203_1635.json",
          "验证_261203_1635/规则与集成验证结果_261203_1635.json",
          "验证_261203_1635/全清单补充核对结果_261203_1635.json",
          "验证_261203_1635/本轮回归检查结果_261203_1635.json",
          "验证_261203_1635/弹窗外关闭检查结果_261203_1635.json",
          "验证_261203_1635/播放器与过期案例检查结果_261203_1635.json",
          "验证_261203_1635/静态与HTTP验证结果_261203_1635.json"
        ]
      },
      "artifacts": [
        {
          "id": "v34-cases",
          "label": "V34 16组任务与三类过期案例清单",
          "kind": "management",
          "openable": false,
          "status": "仅本地，待用户确认",
          "displayName": "学生端APP_v34_261203_1635"
        },
        {
          "id": "v34-audit",
          "label": "V34 现行77条规则核对",
          "kind": "management",
          "openable": false,
          "status": "已更新本轮新要求",
          "displayName": "学生端APP_v34_261203_1635"
        },
        {
          "id": "v34-guide",
          "label": "V34 本地交付及交互说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261203_1635.md"
        }
      ],
      "localFolderName": "学生端APP_v34_261203_1635",
      "localAvailable": true,
      "previousVersionLabel": "V33"
    },
    {
      "id": "student-app-v35-261203-1657",
      "version": "V35",
      "name": "过期作业答题卡提示及来源保留修复版",
      "generatedAt": "2026-12-03T17:01:00+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 16,
      "paperCaseCount": 32,
      "studentVisibleCaseCount": 16,
      "bookCount": 4,
      "remarks": "仅本地，修复过期作业点题号误跳书籍目录，统一提示并保持原成绩单。保留V34全部修改，未部署GitHub。",
      "updates": [
        {
          "before": "答题卡只检查report.bookId，作业来源漏判后误走打开过期书籍目录的分支。",
          "after": "答题卡共用reportReviewAllowed校验；过期作业与书籍均只弹相同过期提示，关闭保持原成绩单；解析/重做入口也移除目录跳转。"
        }
      ],
      "verification": {
        "status": "145项规则及受控DOM/CSS、19项静态HTTP检查通过；实际浏览器未实测",
        "filesGenerated": true,
        "requirementsChecked": 78,
        "offlineTestsPassed": 92,
        "supplementalTestsPassed": 14,
        "previousRequestTestsPassed": 14,
        "outsideDismissTestsPassed": 12,
        "playerAndExpiredCaseTestsPassed": 7,
        "expiredAnswerCardTestsPassed": 6,
        "staticAndHttpChecksPassed": 19,
        "browserVerified": false,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户本地确认",
        "passed": [
          "过期任务T10/T15点击答题卡正确/错误题号只弹过期提示，关闭后页面、URL、书籍选择、记录ID和数据revision不变。",
          "过期书籍提示一致，确认和外部关闭均留原成绩单，左上角仍回对应列表。",
          "过期解析/错题重做的直接入口也不再打开过期书籍目录；有效入口继续打开解析。",
          "成绩单打开期间书籍到期后同样只弹提示；既有139项回归均通过。",
          "V34四个运行时指纹不变、原印章保留、无软链接；语法引用HTTP及启动器复用通过。"
        ],
        "notVerified": [
          "此前浏览器连接持续超时，本轮未重试；没有原生排版、点击、音频或截图实测。",
          "设备后台/强杀、Finder、剪贴板和服务冷启动未实测。"
        ],
        "scopeNote": "真实状态与增强模块、受控DOM、所选原页面函数/CSS分析不等于实际浏览器。",
        "testEvidence": [
          "验证_261203_1657/规则与集成验证结果_261203_1657.json",
          "验证_261203_1657/全清单补充核对结果_261203_1657.json",
          "验证_261203_1657/本轮回归检查结果_261203_1657.json",
          "验证_261203_1657/弹窗外关闭检查结果_261203_1657.json",
          "验证_261203_1657/播放器与过期案例检查结果_261203_1657.json",
          "验证_261203_1657/过期答题卡点击检查结果_261203_1657.json",
          "验证_261203_1657/静态与HTTP验证结果_261203_1657.json"
        ]
      },
      "artifacts": [
        {
          "id": "v35-cases",
          "label": "V35 过期答题卡及完整状态案例",
          "kind": "management",
          "openable": false,
          "status": "仅本地，待用户确认",
          "displayName": "学生端APP_v35_261203_1657"
        },
        {
          "id": "v35-audit",
          "label": "V35 现行78条规则核对",
          "kind": "management",
          "openable": false,
          "status": "已补充过期答题卡行为",
          "displayName": "学生端APP_v35_261203_1657"
        },
        {
          "id": "v35-guide",
          "label": "V35 本地交付与原因说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261203_1657.md"
        }
      ],
      "localFolderName": "学生端APP_v35_261203_1657",
      "localAvailable": true,
      "previousVersionLabel": "V34"
    },
    {
      "id": "student-app-v36-261203-1704",
      "version": "V36",
      "name": "书籍与任务时间约束及合法案例修正版",
      "generatedAt": "2026-12-03T17:12:50+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "studentVisibleCaseCount": 15,
      "bookCount": 4,
      "remarks": "仅本地，纠正T16错误时间组合并删除该案例；书籍到期必须晚于任务截止，工作台防止生成矛盾配置。未部署GitHub。",
      "updates": [
        {
          "before": "错误构造T16：任务未截止但书籍已过期。",
          "after": "删除T16，保留T10过期未完成和T15过期已完成；15组任务、30套题。"
        },
        {
          "before": "原过期任务截止与书籍到期相同，历史书籍部分种子记录在到期后。",
          "after": "任务截止提前到书籍到期前，所有初始任务/套题及历史记录通过时间边界检查。"
        },
        {
          "before": "工作台可缩短书籍有效期制造矛盾数据。",
          "after": "任务截止必须早于书籍到期，套题解锁在任务时间内；任务/书籍更新、重新关联和复位同样校验，失败不修改数据。"
        },
        {
          "before": "模拟过期通过将到期日期设为当前时间之前。",
          "after": "改为推进演示业务时钟至自然到期，不改书籍有效期或电脑时间。"
        }
      ],
      "verification": {
        "status": "153项规则/受控DOM检查、19项静态HTTP通过；实际浏览器未实测",
        "filesGenerated": true,
        "requirementsChecked": 79,
        "offlineTestsPassed": 92,
        "supplementalTestsPassed": 14,
        "previousRequestTestsPassed": 14,
        "outsideDismissTestsPassed": 12,
        "playerAndExpiredCaseTestsPassed": 7,
        "expiredAnswerCardTestsPassed": 6,
        "temporalBoundaryTestsPassed": 8,
        "staticAndHttpChecksPassed": 19,
        "browserVerified": false,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户本地确认",
        "passed": [
          "删除不成立T16，所有15组任务截止严格早于书籍到期，套题解锁在任务时间内。",
          "任务及书籍编辑、切换关联书籍、案例复位均先校验后修改；拒绝时原日期、存稿及revision不变。",
          "自然推进到书籍到期后不存在过期且待完成/待补交的任务；只保留已完成及已结束未完成。",
          "修正原过期案例截止等于书籍到期，以及一本历史书籍的种子记录晚于到期的问题。",
          "工作台模拟到期使用演示时钟，不缩短书籍期限，不改电脑时间。",
          "V35四份运行时代码指纹不变，原印章保留，无软链接；语法引用HTTP及原启动器复用通过。"
        ],
        "notVerified": [
          "此前浏览器连接持续超时，本轮未重试；未完成原生点击、排版、音频和截图实测。",
          "手机后台/强杀、Finder、剪贴板及服务冷启动未实测。"
        ],
        "scopeNote": "真实模块、受控DOM、所选原函数和CSS/工作台源码检查不等于真实浏览器验收。",
        "testEvidence": [
          "验证_261203_1704/规则与集成验证结果_261203_1704.json",
          "验证_261203_1704/全清单补充核对结果_261203_1704.json",
          "验证_261203_1704/本轮回归检查结果_261203_1704.json",
          "验证_261203_1704/弹窗外关闭检查结果_261203_1704.json",
          "验证_261203_1704/播放器与过期案例检查结果_261203_1704.json",
          "验证_261203_1704/过期答题卡点击检查结果_261203_1704.json",
          "验证_261203_1704/时间边界检查结果_261203_1704.json",
          "验证_261203_1704/静态与HTTP验证结果_261203_1704.json"
        ]
      },
      "artifacts": [
        {
          "id": "v36-cases",
          "label": "V36 合法时间案例清单（15组）",
          "kind": "management",
          "openable": false,
          "status": "仅本地，待用户确认",
          "displayName": "学生端APP_v36_261203_1704"
        },
        {
          "id": "v36-audit",
          "label": "V36 现行79条规则核对",
          "kind": "management",
          "openable": false,
          "status": "已纠正日期约束",
          "displayName": "学生端APP_v36_261203_1704"
        },
        {
          "id": "v36-guide",
          "label": "V36 时间关系修正及本地说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261203_1704.md"
        }
      ],
      "localFolderName": "学生端APP_v36_261203_1704",
      "localAvailable": true,
      "previousVersionLabel": "V35"
    },
    {
      "id": "student-app-v37-261203-1714",
      "version": "V37",
      "name": "正式作答分页与片段播放器及我的页修复版",
      "generatedAt": "2026-12-03T17:26:17+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "studentVisibleCaseCount": 15,
      "bookCount": 4,
      "remarks": "仅本地；修复我的页留白、正式短对话分页及统一当前片段播放器。未部署GitHub。",
      "updates": [
        {
          "before": "我的页保留200px固定头部和空设置容器，学生资料下方留白过大。",
          "after": "移除空容器，头部按内容高度收缩，资料与下方入口保留正常间距。"
        },
        {
          "before": "考试按当前录音过滤短对话，只显示一道题。",
          "after": "正式练习和考试短对话同页；一个录音稿一页只应用于错题重做及同类题。"
        },
        {
          "before": "练习进度为整套长进度，考试指令阶段进度隐藏、英文阶段提示缺失，样式不统一。",
          "after": "考试和练习共用当前指令或录音稿的进度、上方提示、右侧时间；练习可拖当前片段，考试不可拖。"
        }
      ],
      "verification": {
        "status": "161项规则/受控DOM检查、19项静态HTTP通过；实际浏览器未实测",
        "filesGenerated": true,
        "requirementsChecked": 81,
        "offlineTestsPassed": 92,
        "supplementalTestsPassed": 14,
        "previousRequestTestsPassed": 14,
        "outsideDismissTestsPassed": 12,
        "playerAndExpiredCaseTestsPassed": 7,
        "expiredAnswerCardTestsPassed": 6,
        "temporalBoundaryTestsPassed": 8,
        "profileAndClipPlayerTestsPassed": 8,
        "staticAndHttpChecksPassed": 19,
        "browserVerified": false,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户本地确认",
        "passed": [
          "我的页移除空设置容器，头部高度自适应。",
          "正式练习和考试的五道短对话同页，播放不隐藏其余题；重做及同类题仍一录音稿一页，退出训练后正式范围恢复。",
          "原生播放器函数与增强模块联合检查：指令及录音显示对应文字和片段时间，两个模式共用样式；练习只拖当前片段，考试禁用。",
          "等待读题/答题显示提示和禁用进度；考试音频播完仍可补答，不自动提交或回放。",
          "提交、存稿、补交、过期、同步等原有规则回归通过；V36指纹及原印章不变。"
        ],
        "notVerified": [
          "本轮浏览器连接检查超时，未完成原生点击、实际排版、音频和截图实测。",
          "手机后台/强杀、Finder、剪贴板及服务冷启动未实测。"
        ],
        "scopeNote": "真实模块、受控DOM、所选原函数和CSS源码检查不等于真实浏览器验收。",
        "testEvidence": [
          "验证_261203_1714/规则与集成验证结果_261203_1714.json",
          "验证_261203_1714/全清单补充核对结果_261203_1714.json",
          "验证_261203_1714/本轮回归检查结果_261203_1714.json",
          "验证_261203_1714/弹窗外关闭检查结果_261203_1714.json",
          "验证_261203_1714/播放器与过期案例检查结果_261203_1714.json",
          "验证_261203_1714/过期答题卡点击检查结果_261203_1714.json",
          "验证_261203_1714/时间边界检查结果_261203_1714.json",
          "验证_261203_1714/页面与片段播放器检查结果_261203_1714.json",
          "验证_261203_1714/静态与HTTP验证结果_261203_1714.json"
        ]
      },
      "artifacts": [
        {
          "id": "v37-cases",
          "label": "V37 案例清单及本轮专项入口",
          "kind": "management",
          "openable": false,
          "status": "仅本地，待用户确认",
          "displayName": "学生端APP_v37_261203_1714"
        },
        {
          "id": "v37-audit",
          "label": "V37 现行81条规则核对",
          "kind": "management",
          "openable": false,
          "status": "受控检查通过，浏览器待确认",
          "displayName": "学生端APP_v37_261203_1714"
        },
        {
          "id": "v37-guide",
          "label": "V37 本地修改说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261203_1714.md"
        }
      ],
      "localFolderName": "学生端APP_v37_261203_1714",
      "localAvailable": true,
      "previousVersionLabel": "V36"
    },
    {
      "id": "student-app-v38-261203-1734",
      "version": "V38",
      "name": "音频提示去除倒计时版",
      "generatedAt": "2026-12-03T17:36:16+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "studentVisibleCaseCount": 15,
      "bookCount": 4,
      "remarks": "V38已部署到原固定网址，161项受控DOM规则集成回归及100文件远端哈希核对通过。浏览器及真实音频另记验收结果。",
      "updates": [
        {
          "before": "读题、答题、检查提示后附带剩余倒计时。",
          "after": "练习和考试均仅显示请阅读相关小题、请回答、请检查；右侧片段当前时间/总时长保留，内部等待与播放衔接不变。"
        }
      ],
      "verification": {
        "status": "本轮15项播放器与页面受控检查、19项静态HTTP检查通过；原生浏览器未实测",
        "filesGenerated": true,
        "playerAndPageTestsPassed": 8,
        "playerRegressionTestsPassed": 7,
        "staticAndHttpChecksPassed": 19,
        "browserVerified": false,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": true,
        "userAcceptance": "待用户本地确认",
        "passed": [
          "原生提示函数与增强提示都删除读题、答题、检查文字后的倒计时。",
          "练习及考试在等待不同时间点均仅显示相应文字，进度条右侧时间继续正确更新，等待进度仍禁用。",
          "音频指令和录音进度、考试拖动限制、训练分页与正式分页原有播放器回归通过。",
          "语法、引用、HTTP、启动器重复复用与V37基线指纹、原印章检查通过。"
        ],
        "notVerified": [
          "本轮未再次连接浏览器，实际画面、音频和原生点击未实测；此前浏览器连接持续超时。",
          "设备生命周期、Finder、剪贴板与服务冷启动未实测。"
        ],
        "scopeNote": "本轮未重跑V37全部161项检查。其余规则继承V37，不能把继承证据当作本轮执行。",
        "testEvidence": [
          "验证_261203_1734/页面与片段播放器检查结果_261203_1734.json",
          "验证_261203_1734/播放器与过期案例检查结果_261203_1734.json",
          "验证_261203_1734/静态与HTTP验证结果_261203_1734.json"
        ]
      },
      "artifacts": [
        {
          "id": "v38-cases",
          "label": "V38 案例清单与提示验证入口",
          "kind": "management",
          "openable": false,
          "status": "仅本地，待用户确认",
          "displayName": "学生端APP_v38_261203_1734"
        },
        {
          "id": "v38-audit",
          "label": "V38 现行规则核对（继承81条）",
          "kind": "management",
          "openable": false,
          "status": "本轮更新提示规则",
          "displayName": "学生端APP_v38_261203_1734"
        },
        {
          "id": "v38-guide",
          "label": "V38 本地说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261203_1734.md"
        },
        {
          "id": "student-app-v38-github-release-261203-1741",
          "label": "V38 GitHub发布副本和验证记录",
          "kind": "release-copy",
          "openable": false,
          "status": "Pages发布成功",
          "note": "关联产品V38，沿用原仓库固定网址。",
          "displayName": "GitHub_V38发布_261203_1741"
        },
        {
          "id": "v38-standard-flow-261203-1742",
          "label": "V38 普通标准流程图（9章59图）",
          "kind": "flowchart",
          "openable": false,
          "status": "仅本地文档；静态及图面通过，浏览器与原生导入未验证",
          "note": "基于V38代码，本地普通流程图Skill 1.1；与Canva版独立。未修改Demo、未更新线上发布。",
          "displayName": "最终交付_261203_1809"
        },
        {
          "id": "v38-standard-flow-review-261203-1742",
          "label": "V38 流程图标准对比与迭代审查",
          "kind": "mapping-document",
          "openable": false,
          "status": "初轮问题、原因、修订与实际验证范围",
          "displayName": "最终交付_261203_1809"
        }
      ],
      "online": {
        "url": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v38_261203_1734/index.html",
        "workbenchUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v38_261203_1734/workbench_261203_1734.html",
        "versionCenterUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/",
        "repositoryUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126",
        "branch": "main",
        "commit": "5afde0fde2b8ee66f8905438507ef22515f8ceda",
        "runUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126/actions/runs/47079181362",
        "deployedAt": "2026-12-03T09:46:47Z",
        "checkedAt": "2026-12-03T17:47:29+08:00",
        "status": "GitHub Pages发布成功；浏览器交互与真实音频另记验收结果",
        "browserVerified": false,
        "audioVerified": false
      },
      "localFolderName": "学生端APP_v38_261203_1734",
      "localAvailable": true,
      "previousVersionLabel": "V37"
    },
    {
      "id": "student-app-v39-261203-1814",
      "version": "V39",
      "name": "开始时间锁定与未开始案例修正版",
      "generatedAt": "2026-12-03T18:17:46+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "studentVisibleCaseCount": 15,
      "bookCount": 4,
      "remarks": "仅本地；同步开始时间到达后不可改的约束，修正未开始与未开放套题预置存稿。未部署GitHub。",
      "updates": [
        {
          "before": "已开始任务可在演示工作台重新修改开始时间，甚至改回未来。",
          "after": "开始前可修改，到点禁用且接口拦截；其他字段仍可保存，原开始时间精度保留。"
        },
        {
          "before": "T01未开始任务预置存稿，T14存稿位于未来解锁套题且草稿开始时间早于任务开始。",
          "after": "T01两套无记录无存稿；T14存稿放在已开放第一套并修正时间，第二套未解锁无数据。"
        },
        {
          "before": "直接保存存稿或调整演示时间可能制造未开始带作答数据。",
          "after": "保存与提交校验开始/解锁时间，演示时间若产生该矛盾则拒绝且保留原数据。"
        }
      ],
      "verification": {
        "status": "171项规则与受控DOM检查、19项静态HTTP检查通过；原生浏览器未实测",
        "filesGenerated": true,
        "requirementsChecked": 83,
        "rulesAndControlledTestsPassed": 171,
        "startTimeTestsPassed": 10,
        "staticAndHttpChecksPassed": 19,
        "browserVerified": false,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户本地确认",
        "passed": [
          "T01两套无未开始存稿/记录；T14存稿移至已开放第一套、第二套未解锁无数据，草稿开始时间不早于开放。",
          "开始前可调整开始时间，恰好到点锁定；工作台禁用与接口拒绝一致；失败原子性检查通过。",
          "其他配置仍可保存，禁用的开始时间不会因界面分钟精度改变原始值。",
          "saveDraft与submit拒绝未开始/未解锁，模拟时间不允许制造未来任务带记录/存稿；拒绝时数据保留。",
          "提交、补交、过期、跨书籍数据同步、弹窗、分页与播放器回归通过。",
          "V38运行时指纹与原印章不变；原启动器重复复用、语法、引用及HTTP检查通过。"
        ],
        "notVerified": [
          "本轮未重试此前持续超时的浏览器连接，实际排版、点击、音频及截图未实测。",
          "设备生命周期、Finder、剪贴板及服务冷启动未实测。"
        ],
        "scopeNote": "真实模块、所选原函数、工作台受控DOM与源码检查不等同原生浏览器验收。",
        "testEvidence": [
          "验证_261203_1814/规则与集成验证结果_261203_1814.json",
          "验证_261203_1814/全清单补充核对结果_261203_1814.json",
          "验证_261203_1814/本轮回归检查结果_261203_1814.json",
          "验证_261203_1814/弹窗外关闭检查结果_261203_1814.json",
          "验证_261203_1814/播放器与过期案例检查结果_261203_1814.json",
          "验证_261203_1814/过期答题卡点击检查结果_261203_1814.json",
          "验证_261203_1814/时间边界检查结果_261203_1814.json",
          "验证_261203_1814/页面与片段播放器检查结果_261203_1814.json",
          "验证_261203_1814/开始时间规则检查结果_261203_1814.json",
          "验证_261203_1814/静态与HTTP验证结果_261203_1814.json"
        ]
      },
      "artifacts": [
        {
          "id": "v39-cases",
          "label": "V39 案例清单及开始时间检查入口",
          "kind": "management",
          "openable": false,
          "status": "仅本地，待用户确认",
          "displayName": "学生端APP_v39_261203_1814"
        },
        {
          "id": "v39-audit",
          "label": "V39 现行83条规则核对",
          "kind": "management",
          "openable": false,
          "status": "受控检查通过",
          "displayName": "学生端APP_v39_261203_1814"
        },
        {
          "id": "v39-guide",
          "label": "V39 本地修改说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261203_1814.md"
        }
      ],
      "localFolderName": "学生端APP_v39_261203_1814",
      "localAvailable": true,
      "previousVersionLabel": "V38"
    },
    {
      "id": "student-app-v40-261203-1835",
      "version": "V40",
      "name": "七项UI修正与同类题来源切换版",
      "generatedAt": "2026-12-03T18:49:16+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "studentVisibleCaseCount": 15,
      "bookCount": 4,
      "remarks": "仅本地；同类题来源/换题、未开始章、绿色提交与退出文案等七项更新。两处偏好待回复；实时教师端未能连接。未部署GitHub。",
      "updates": [
        {
          "before": "任务日期文字仍为开始日期和截止日期。",
          "after": "改为开始时间和结束之间，后者按用户原文保留。"
        },
        {
          "before": "未开始任务也盖待完成章。",
          "after": "新增未开始文字SVG，开始前显示；其余状态保留原三PNG。"
        },
        {
          "before": "最后页提交沿用下一页的白底样式。",
          "after": "最后页提交与答题卡提交均绿色白字，漏答灰色禁用。"
        },
        {
          "before": "限免缩放后过小，位置可能覆盖按钮文字。",
          "after": "高12px、最小宽22px，放按钮上沿外侧并预留上间距。"
        },
        {
          "before": "错题重做与同类题退出为标题加灰色说明，确认按钮浅底红字。",
          "after": "统一为黑色标题退出将不保留本次作答记录，是否退出？无灰色小字；确认退出红底白字。"
        },
        {
          "before": "同类题缺来源、章与换题，且重用邻近材料。",
          "after": "补来源、灰色同类题章及换一换，实际按同考点切换题目、选项、答案、原录音；局部成绩独立。"
        },
        {
          "before": "同类题设置没有来源选择。",
          "after": "设置第一项增加高考/本书，切换真实题池；未提交有答案时先确认；无候选显示空态。"
        }
      ],
      "verification": {
        "status": "191项规则/受控DOM检查、29项静态HTTP/素材检查通过；实际浏览器与教师端未实测",
        "filesGenerated": true,
        "requirementsChecked": 88,
        "rulesAndControlledTestsPassed": 191,
        "currentRequestTestsPassed": 20,
        "staticAndHttpChecksPassed": 29,
        "browserVerified": false,
        "audioVerified": false,
        "teacherLiveVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户本地确认",
        "pendingDecisions": [
          {
            "item": "结束文案",
            "current": "按用户原文实现为结束之间，已询问是否意为结束时间，尚未收到回复。"
          },
          {
            "item": "同类题有未提交答案时更换",
            "current": "暂按先确认再清空换题；已询问是否偏好直接清空，尚未收到回复。"
          }
        ],
        "passed": [
          "开始日期与截止日期已替换，未开始使用独立SVG章，到点恢复原待完成章；原三PNG字节未改。",
          "最后题页和答题卡提交统一绿色白字，漏答灰色禁用。限免胶囊增大并移至按钮文字上方外侧。",
          "不保留进度的退出提示只有黑色标题，确认退出红底白字；正式首次作答仍暂存；取消与外部关闭恢复会话。",
          "同类题显示来源、灰色圆章横幅和换一换，设置首项高考/本书；换题更新题、选项、答案与录音，不是仅改标签。",
          "高考题库使用本地已有74道同考点题、48段原音频；本书使用当前Demo20题按同考点录音分组。无候选不伪造题或空成绩单。",
          "已提交的同类题不重复抽取，错题重做与刷新均使用局部题目和答案快照，不回写原套题成绩；离开后正式题目与音频恢复。",
          "原有提交、存稿、补交、过期、同步、弹窗与开始时间规则回归通过；新音频哈希、SVG、引用、HTTP及原启动器复用通过。"
        ],
        "notVerified": [
          "扩展浏览器连接初始化失败；内置浏览器打开教师端超时。没有登录教师端，未使用或保存用户提供的凭据。",
          "以用户附图、本地旧教师端素材及题库实现，未对照教师端当前线上实际交互。",
          "实际浏览器排版、文字遮挡、原生点击、音频、截图、设备生命周期、Finder、剪贴板和服务冷启动未实测。"
        ],
        "scopeNote": "真实模块与受控DOM、CSS、静态文件/HTTP检查不等于原生界面和音频验收。",
        "testEvidence": [
          "验证_261203_1835/规则与集成验证结果_261203_1835.json",
          "验证_261203_1835/全清单补充核对结果_261203_1835.json",
          "验证_261203_1835/本轮回归检查结果_261203_1835.json",
          "验证_261203_1835/弹窗外关闭检查结果_261203_1835.json",
          "验证_261203_1835/播放器与过期案例检查结果_261203_1835.json",
          "验证_261203_1835/过期答题卡点击检查结果_261203_1835.json",
          "验证_261203_1835/时间边界检查结果_261203_1835.json",
          "验证_261203_1835/页面与片段播放器检查结果_261203_1835.json",
          "验证_261203_1835/开始时间规则检查结果_261203_1835.json",
          "验证_261203_1835/本轮七项修改检查结果_261203_1835.json",
          "验证_261203_1835/静态与HTTP验证结果_261203_1835.json"
        ]
      },
      "artifacts": [
        {
          "id": "v40-cases",
          "label": "V40 案例清单及本轮七项入口",
          "kind": "management",
          "openable": false,
          "status": "仅本地，待用户确认",
          "displayName": "学生端APP_v40_261203_1835"
        },
        {
          "id": "v40-audit",
          "label": "V40 现行88条规则核对",
          "kind": "management",
          "openable": false,
          "status": "受控检查通过，实际排版待确认",
          "displayName": "学生端APP_v40_261203_1835"
        },
        {
          "id": "v40-guide",
          "label": "V40 本地修改与待确认说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261203_1835.md"
        }
      ],
      "localFolderName": "学生端APP_v40_261203_1835",
      "localAvailable": true,
      "previousVersionLabel": "V39"
    },
    {
      "id": "student-app-v41-261204-0834",
      "version": "V41",
      "name": "结束时间文案确认版",
      "generatedAt": "2026-12-04T08:35:49+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "studentVisibleCaseCount": 15,
      "bookCount": 4,
      "remarks": "仅本地；按用户更正统一结束时间，移除该待确认项；其他V40规则保留。",
      "updates": [
        {
          "before": "结束字段为误写的结束之间，并标为待确认。",
          "after": "用户已确认，列表、详情、原生模板、案例与说明统一为结束时间，移除该待确认项。"
        }
      ],
      "verification": {
        "status": "结束时间文案确认；1项原有日期标签检查、29项静态HTTP及素材检查通过",
        "filesGenerated": true,
        "dateLabelChecksPassed": 1,
        "staticAndHttpChecksPassed": 29,
        "browserVerified": false,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "文案已由用户确认；本版待本地查看",
        "pendingDecisions": [
          {
            "item": "同类题有未提交答案时更换",
            "current": "暂按先确认再清空换题；已询问是否偏好直接清空，尚未收到回复。"
          }
        ],
        "passed": [
          "任务卡、详情及原生模板统一为结束时间。",
          "移除结束文案待确认项；案例与说明同步。",
          "V40基线指纹、原印章与音频素材保持；语法、引用、HTTP和启动器复用通过。"
        ],
        "notVerified": [
          "本轮为文案更正，未重跑V40其他逻辑检查。",
          "原生浏览器排版与点击未实测。"
        ],
        "testEvidence": [
          "验证_261204_0834/本轮七项修改检查结果_261204_0834.json",
          "验证_261204_0834/静态与HTTP验证结果_261204_0834.json"
        ]
      },
      "artifacts": [
        {
          "id": "v41-cases",
          "label": "V41 案例清单",
          "kind": "management",
          "openable": false,
          "status": "仅本地",
          "displayName": "学生端APP_v41_261204_0834"
        },
        {
          "id": "v41-audit",
          "label": "V41 现行规则核对",
          "kind": "management",
          "openable": false,
          "status": "结束文案已确认",
          "displayName": "学生端APP_v41_261204_0834"
        },
        {
          "id": "v41-guide",
          "label": "V41 本地说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261204_0834.md"
        }
      ],
      "localFolderName": "学生端APP_v41_261204_0834",
      "localAvailable": true,
      "previousVersionLabel": "V40"
    },
    {
      "id": "student-app-v42-261204-0837",
      "version": "V42",
      "name": "未开始印章替换为用户原图版",
      "generatedAt": "2026-12-04T08:39:28+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "studentVisibleCaseCount": 15,
      "bookCount": 4,
      "remarks": "仅本地；未开始印章替换为用户透明PNG原图，原始字节不变；保留结束时间更正和其余规则。",
      "updates": [
        {
          "before": "未开始印章使用绘制的文字SVG。",
          "after": "改为用户当前消息提供的500×500透明PNG原图，不重绘、不改色、不改透明度，沿用原显示位置与等比尺寸；到点换章逻辑不变。"
        }
      ],
      "verification": {
        "status": "用户未开始原图接入；1项原有印章状态检查、29项静态HTTP及素材检查通过",
        "filesGenerated": true,
        "stampStateChecksPassed": 1,
        "staticAndHttpChecksPassed": 29,
        "browserVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "按用户指定原图实现，待本地查看",
        "pendingDecisions": [
          {
            "item": "同类题有未提交答案时更换",
            "current": "暂按先确认再清空换题；已询问是否偏好直接清空，尚未收到回复。"
          }
        ],
        "passed": [
          "使用本次用户提供500×500 RGBA PNG，原始字节与SHA256一致。",
          "未开始任务显示新PNG，到点改为原待完成章；已完成章及原三PNG不变。",
          "结束时间文案更正保留；语法、引用、新PNG HTTP、旧版指纹及启动器复用通过。"
        ],
        "notVerified": [
          "本轮仅替换素材，未重跑其他交互检查。",
          "未实测原生浏览器画面与点击。"
        ],
        "testEvidence": [
          "验证_261204_0837/本轮七项修改检查结果_261204_0837.json",
          "验证_261204_0837/静态与HTTP验证结果_261204_0837.json"
        ]
      },
      "artifacts": [
        {
          "id": "v42-cases",
          "label": "V42 原图印章案例清单",
          "kind": "management",
          "openable": false,
          "status": "仅本地",
          "displayName": "学生端APP_v42_261204_0837"
        },
        {
          "id": "v42-audit",
          "label": "V42 现行规则核对",
          "kind": "management",
          "openable": false,
          "status": "使用用户原图",
          "displayName": "学生端APP_v42_261204_0837"
        },
        {
          "id": "v42-guide",
          "label": "V42 本地说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261204_0837.md"
        }
      ],
      "localFolderName": "学生端APP_v42_261204_0837",
      "localAvailable": true,
      "previousVersionLabel": "V41"
    },
    {
      "id": "student-app-v43-261204-0846",
      "version": "V43",
      "name": "限免对齐与同类题出处排版修复版",
      "generatedAt": "2026-12-04T08:50:31+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "studentVisibleCaseCount": 15,
      "bookCount": 4,
      "remarks": "仅本地；修复限免主体错位、同类题出处竖排及操作区位置，修复练习录音结束归零。保留用户原图和结束时间文案。",
      "updates": [
        {
          "before": "带限免按钮单独加12px上边距，主体被拉低；胶囊悬在按钮上方。",
          "after": "移除单独外边距，按钮主体同排对齐；胶囊采用早先小标签约1.3倍尺寸，半重叠上沿留白。"
        },
        {
          "before": "出处作为题干网格第三个子元素，被排进题号24px窄列。",
          "after": "出处放到题干文字span末尾，随文字自然换行，题干网格保持题号/文字两列。"
        },
        {
          "before": "恢复题目顺序和活动题排序时把已插入的同类题操作区推到顶部，且显示旧材料编号。",
          "after": "重排结束后固定footer为卡片最后一个元素，章与换一换留在题目下方；同类题隐藏借用编号提示。"
        },
        {
          "before": "练习录音结束时找不到当前片段，显示00:00/00:00。",
          "after": "在时间轴末尾回退到最后音频片段，保留当前/总时长及练习拖动；考试禁止回放不变。"
        }
      ],
      "verification": {
        "status": "199项规则/受控DOM/原函数检查、29项静态HTTP与素材检查通过；原生画面未实测",
        "filesGenerated": true,
        "rulesAndControlledTestsPassed": 199,
        "layoutAndPlayerEndTestsPassed": 8,
        "staticAndHttpChecksPassed": 29,
        "browserVerified": false,
        "nativeLayoutVerified": false,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户本地查看",
        "pendingDecisions": [
          {
            "item": "同类题有未提交答案时更换",
            "current": "暂按先确认再清空换题；已询问是否偏好直接清空，尚未收到回复。"
          }
        ],
        "passed": [
          "取消限免按钮独立上边距，主体居中；限免为早先小标签约1.3倍，top=0/上移50%，下沿4.25px小于源码文字上留白5.5px。",
          "出处嵌入题干文字span，题号/题干网格保持两个直接子元素；长出处完整保留并可自然换行。",
          "题目重排后将同类题footer重新置于卡片底部；多次刷新/换题不再挪到顶部，不改变已选答案。",
          "同类题隐藏借用的旧材料编号提示，原正式作答提示保留。",
          "使用原生播放器进度函数验证练习录音结束：保留最后片段时长、支持范围拖回，不退回00:00/00:00、不自动提交；考试规则回归通过。",
          "原存稿、提交、补交、过期、数据同步、同类题来源/换题、开始时间限制等回归通过。",
          "V42基线指纹、用户原始未开始PNG和原三图、48段音频字节保持，HTTP及启动器复用通过。"
        ],
        "notVerified": [
          "本轮再次尝试内置浏览器连接，仍超时；实际排版、像素位置、字体及截图未对照。",
          "实际音频播放、原生点击、设备生命周期、Finder、剪贴板和服务冷启动未实测。"
        ],
        "scopeNote": "CSS参数几何、原生函数与受控DOM检查不等同浏览器计算后的真实布局/音频验收。",
        "testEvidence": [
          "验证_261204_0846/规则与集成验证结果_261204_0846.json",
          "验证_261204_0846/全清单补充核对结果_261204_0846.json",
          "验证_261204_0846/本轮回归检查结果_261204_0846.json",
          "验证_261204_0846/弹窗外关闭检查结果_261204_0846.json",
          "验证_261204_0846/播放器与过期案例检查结果_261204_0846.json",
          "验证_261204_0846/过期答题卡点击检查结果_261204_0846.json",
          "验证_261204_0846/时间边界检查结果_261204_0846.json",
          "验证_261204_0846/页面与片段播放器检查结果_261204_0846.json",
          "验证_261204_0846/开始时间规则检查结果_261204_0846.json",
          "验证_261204_0846/本轮七项修改检查结果_261204_0846.json",
          "验证_261204_0846/标签与同类题排版检查结果_261204_0846.json",
          "验证_261204_0846/静态与HTTP验证结果_261204_0846.json"
        ]
      },
      "artifacts": [
        {
          "id": "v43-cases",
          "label": "V43 反馈定位案例清单",
          "kind": "management",
          "openable": false,
          "status": "仅本地，待用户确认",
          "displayName": "学生端APP_v43_261204_0846"
        },
        {
          "id": "v43-audit",
          "label": "V43 现行规则核对",
          "kind": "management",
          "openable": false,
          "status": "受控检查通过，真实排版待确认",
          "displayName": "学生端APP_v43_261204_0846"
        },
        {
          "id": "v43-guide",
          "label": "V43 原因与本地说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261204_0846.md"
        }
      ],
      "localFolderName": "学生端APP_v43_261204_0846",
      "localAvailable": true,
      "previousVersionLabel": "V42"
    },
    {
      "id": "student-app-v44-261204-0902",
      "version": "V44",
      "name": "同类题沿用错题巩固样式及默认三题版",
      "generatedAt": "2026-12-04T09:05:32+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "studentVisibleCaseCount": 15,
      "bookCount": 4,
      "remarks": "仅本地；按最新确认沿用错题巩固样式。同来源同考点默认3题，可跨录音，一录音一页；真实题库不足明确提示。",
      "updates": [
        {
          "before": "抽题限制在首个录音组，短对话经常只有1题。",
          "after": "同来源同考点默认抽3题，可跨录音；每段录音独立分页和进度。"
        },
        {
          "before": "同类题有额外题干布局；曾计划恢复旧版独立样式。",
          "after": "按最新确认共用错题巩固样式，不恢复旧版圆点导航。"
        },
        {
          "before": "解析统一使用第一题录音。",
          "after": "每题解析使用实际所属录音与译文；局部结果刷新恢复保持全部题目。"
        },
        {
          "before": "题库不足3题无数量提示。",
          "after": "不足3题明确提示实际题量，保留同考点和真实来源。"
        }
      ],
      "verification": {
        "status": "211项规则/受控DOM/原函数检查及29项静态与HTTP检查通过；真实浏览器画面与音频未验收",
        "rulesAndControlledTestsPassed": 211,
        "staticAndHttpChecksPassed": 29,
        "browserVerified": false,
        "nativeLayoutVerified": false,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户本地查看",
        "pendingDecisions": [
          {
            "item": "同类题有未提交答案时更换",
            "current": "暂按先确认再清空换题；已询问是否偏好直接清空，尚未收到回复。"
          }
        ],
        "passed": [
          "同类题与错题巩固共用正常练习题卡/选项/分页/播放器，去掉同类题私有题干样式，不恢复旧版圆点导航。",
          "从同来源同考点默认抽3道，跨录音补足；同录音多题同页，不同录音分开。",
          "每录音片段独立时间轴；解析按本题录音和译文，不再统一读首段音频。",
          "局部提交、刷新恢复和错题重做保留全部实际题目，不改正式成绩。",
          "稀缺题库不足3题时提示实际数量，不重复或改考点凑数。",
          "原199项规则与本轮12项检查通过，V43基线及原图/音频字节保留、HTTP和启动器重复复用通过。"
        ],
        "notVerified": [
          "浏览器连接此前持续超时，本轮未完成真实画面、原生点击和实际音频验收。",
          "设备生命周期、Finder、剪贴板和服务冷启动未实测。"
        ],
        "testEvidence": [
          "验证_261204_0902/全清单补充核对结果_261204_0902.json",
          "验证_261204_0902/同类题三题检查结果_261204_0902.json",
          "验证_261204_0902/开始时间规则检查结果_261204_0902.json",
          "验证_261204_0902/弹窗外关闭检查结果_261204_0902.json",
          "验证_261204_0902/播放器与过期案例检查结果_261204_0902.json",
          "验证_261204_0902/时间边界检查结果_261204_0902.json",
          "验证_261204_0902/本轮七项修改检查结果_261204_0902.json",
          "验证_261204_0902/本轮回归检查结果_261204_0902.json",
          "验证_261204_0902/标签与同类题排版检查结果_261204_0902.json",
          "验证_261204_0902/规则与集成验证结果_261204_0902.json",
          "验证_261204_0902/过期答题卡点击检查结果_261204_0902.json",
          "验证_261204_0902/静态与HTTP验证结果_261204_0902.json",
          "验证_261204_0902/页面与片段播放器检查结果_261204_0902.json"
        ]
      },
      "artifacts": [
        {
          "id": "v44-cases",
          "label": "V44 案例清单及三题验证入口",
          "kind": "management",
          "openable": false,
          "status": "仅本地，待用户确认",
          "displayName": "学生端APP_v44_261204_0902"
        },
        {
          "id": "v44-audit",
          "label": "V44 现行规则核对",
          "kind": "management",
          "openable": false,
          "status": "受控检查通过，实际画面未验收",
          "displayName": "学生端APP_v44_261204_0902"
        },
        {
          "id": "v44-guide",
          "label": "V44 原因及本地说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261204_0902.md"
        }
      ],
      "localFolderName": "学生端APP_v44_261204_0902",
      "localAvailable": true,
      "previousVersionLabel": "V43"
    },
    {
      "id": "student-app-v45-261204-0906",
      "version": "V45",
      "name": "暂存提示与同类题来源布局调整版",
      "generatedAt": "2026-12-04T09:08:42+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "studentVisibleCaseCount": 15,
      "bookCount": 4,
      "remarks": "仅本地；暂存提示改成一段黑色标题，删除灰色说明；同类题来源标题在上、两列按钮在下，与短对话播放一致。",
      "updates": [
        {
          "before": "暂存弹窗为短标题加灰色说明。",
          "after": "统一黑色标题“是否暂存本次作答？下次可继续作答”，无灰色说明。"
        },
        {
          "before": "同类题来源为横排标题与紧凑切换胶囊。",
          "after": "标题“同类题来源”在上，下方高考/本书两列按钮，复用短对话播放样式。"
        }
      ],
      "verification": {
        "status": "48项受控规则/DOM/交互及29项静态HTTP检查通过；实际画面与音频未实测",
        "rulesAndControlledTestsPassed": 48,
        "staticAndHttpChecksPassed": 29,
        "browserVerified": false,
        "nativeLayoutVerified": false,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户本地查看",
        "pendingDecisions": [
          {
            "item": "同类题有未提交答案时更换",
            "current": "暂按先确认再清空换题；已询问是否偏好直接清空，尚未收到回复。"
          }
        ],
        "passed": [
          "P04统一为指定黑色标题，无灰色说明；正式练习、考试、书籍首次作答确认暂存有效。",
          "点击弹窗外关闭及原状态恢复回归通过；放弃/暂存按钮逻辑保持。",
          "来源标题“同类题来源”在上，复用短对话播放两列按钮及选中样式；来源切换和三题抽取回归通过。",
          "语法、引用、原始图及音频、V44基线、HTTP和启动器重复复用通过。"
        ],
        "notVerified": [
          "实际浏览器画面、字体、原生点击与实际音频未实测。",
          "设备生命周期、Finder、剪贴板及服务冷启动未实测。",
          "本版其他继承测试文件未执行，不将上版211项算作本版已跑。"
        ],
        "testEvidence": [
          "验证_261204_0906/本轮交互核对结果_261204_0906.json",
          "验证_261204_0906/同类题三题检查结果_261204_0906.json",
          "验证_261204_0906/本轮七项修改检查结果_261204_0906.json",
          "验证_261204_0906/静态与HTTP验证结果_261204_0906.json",
          "验证_261204_0906/弹窗外关闭检查结果_261204_0906.json"
        ]
      },
      "artifacts": [
        {
          "id": "v45-cases",
          "label": "V45 案例清单及反馈入口",
          "kind": "management",
          "openable": false,
          "status": "仅本地，待用户确认",
          "displayName": "学生端APP_v45_261204_0906"
        },
        {
          "id": "v45-audit",
          "label": "V45 现行规则核对",
          "kind": "management",
          "openable": false,
          "status": "受控检查通过，实际画面未验收",
          "displayName": "学生端APP_v45_261204_0906"
        },
        {
          "id": "v45-guide",
          "label": "V45 本地交付说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261204_0906.md"
        }
      ],
      "localFolderName": "学生端APP_v45_261204_0906",
      "localAvailable": true,
      "previousVersionLabel": "V44"
    },
    {
      "id": "student-app-v46-261204-0920",
      "version": "V46",
      "name": "同类题原图印章右侧底层叠放修复版",
      "generatedAt": "2026-12-04T09:25:09+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "studentVisibleCaseCount": 15,
      "bookCount": 4,
      "remarks": "仅本地；使用用户原图，印章置于选项右侧底层，文字在上且不占行；换一换独立下方右对齐。默认三题及V45规则保留。",
      "updates": [
        {
          "before": "印章与换一换在普通footer中横排，min-height60px，印章占据题目下方一行。",
          "after": "印章移入每组选项绝对定位于右侧底层，选项文字高一层，印章不占流、不拦截点击。"
        },
        {
          "before": "使用简化重绘SVG印章，65px显示。",
          "after": "使用用户提供的622×500灰色同类题PNG原图，保留原始字节，按选项区域缩放。"
        },
        {
          "before": "footer包含印章与换题按钮并预留额外高度。",
          "after": "footer仅换一换，删除最小高度，右对齐放在下方；默认三题和错题巩固作答结构保留。"
        }
      ],
      "verification": {
        "status": "40项受控检查和31项静态HTTP检查通过；浏览器连接超时，实际画面未验收",
        "rulesAndControlledTestsPassed": 40,
        "staticAndHttpChecksPassed": 31,
        "browserVerified": false,
        "nativeLayoutVerified": false,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户本地查看",
        "pendingDecisions": [
          {
            "item": "同类题有未提交答案时更换",
            "current": "暂按先确认再清空换题；已询问是否偏好直接清空，尚未收到回复。"
          }
        ],
        "passed": [
          "使用用户提供的622×500灰色同类题原始PNG，原始字节及HTTP核对通过。",
          "印章从footer移入各组选项，absolute/right0/bottom0/z0；选项文字z1，印章不占流、不拦截点击。",
          "footer只留换一换且删除60px最小高度；出处继续跟随题干自然换行。",
          "三题、同录音合页、来源切换/换题、局部提交/刷新恢复及离开清理回归通过。",
          "V45基线、原图/原音频字节、语法与引用、HTTP及启动器重复复用通过。"
        ],
        "notVerified": [
          "本轮再次连接当前内置浏览器，30秒超时并重置。未完成浏览器计算布局、真实画面、字体、原生点击与实际音频验收。",
          "设备生命周期、Finder、剪贴板及服务冷启动未实测。",
          "其他继承测试文件未执行，不将上版结果计作本版已跑。"
        ],
        "testEvidence": [
          "验证_261204_0920/本轮七项修改检查结果_261204_0920.json",
          "验证_261204_0920/同类题三题检查结果_261204_0920.json",
          "验证_261204_0920/标签与同类题排版检查结果_261204_0920.json",
          "验证_261204_0920/静态与HTTP验证结果_261204_0920.json"
        ]
      },
      "artifacts": [
        {
          "id": "v46-cases",
          "label": "V46 案例清单及印章位置入口",
          "kind": "management",
          "openable": false,
          "status": "仅本地，待用户确认",
          "displayName": "学生端APP_v46_261204_0920"
        },
        {
          "id": "v46-audit",
          "label": "V46 现行规则核对",
          "kind": "management",
          "openable": false,
          "status": "受控检查通过，实际画面未验收",
          "displayName": "学生端APP_v46_261204_0920"
        },
        {
          "id": "v46-guide",
          "label": "V46 原因与本地说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261204_0920.md"
        }
      ],
      "localFolderName": "学生端APP_v46_261204_0920",
      "localAvailable": true,
      "previousVersionLabel": "V45"
    },
    {
      "id": "student-app-v47-261204-0927",
      "version": "V47",
      "name": "非考试下一页与录音联动回归修复版",
      "generatedAt": "2026-12-04T09:31:59+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "studentVisibleCaseCount": 15,
      "bookCount": 4,
      "remarks": "仅本地；修复short-N新分页与旧音频页名映射不一致导致只切画面。两种下一页统一按活动题定位材料音频，保持播放状态；考试不重播。",
      "updates": [
        {
          "before": "短对话按录音分页加入short-N，旧音频定位只认first/material-N，找不到cue直接返回。",
          "after": "按下一页真实活动题定位当前时间轴的材料cue，非考试翻页同时切换音频。"
        },
        {
          "before": "页面内和右侧下一页分属不同路径，别名规范化与活动题过滤不统一。",
          "after": "统一下一页入口及提示页别名处理；切换后保存新位置，保持播放/暂停。"
        },
        {
          "before": "此前受控翻页音频使用简化替身，未验证实际页名和媒体源。",
          "after": "新增12项真实时间轴构建/原生seek回归，核对媒体源、clipStart、位置、播放状态及考试防回放。"
        }
      ],
      "verification": {
        "status": "46项受控检查及31项静态HTTP检查通过；真实音频播放未验收",
        "rulesAndControlledTestsPassed": 46,
        "staticAndHttpChecksPassed": 31,
        "browserVerified": false,
        "nativeLayoutVerified": false,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户本地查看",
        "pendingDecisions": [
          {
            "item": "同类题有未提交答案时更换",
            "current": "暂按先确认再清空换题；已询问是否偏好直接清空，尚未收到回复。"
          }
        ],
        "passed": [
          "补齐short-N页名映射遗漏：按下一页真实活动题查找材料cue，不依赖旧固定页名。",
          "页面内与右侧下一页统一入口，同步切页、seek和保存音频位置，保持原播放/暂停。",
          "新增12项联动回归执行真实源码时间轴构建及原生seek，在受控媒体上核对src、clipStart、位置及播放状态，覆盖作业/书籍/错题/同类题与两类下一页。",
          "同录音多题合页、提示页别名、考试结束后翻页不重播及末页提交检查通过。",
          "已有14项回归、8项页面播放器、12项三题检查通过；V46基线、原始PNG/录音、语法/引用/HTTP及启动器复用通过。"
        ],
        "notVerified": [
          "浏览器连接此前持续超时，本轮未完成真实浏览器画面、原生点击与实际音频播放验收。",
          "受控媒体的音频源及进度变化不等同扬声器实际播放。",
          "其他继承测试文件未执行；设备生命周期、Finder、剪贴板及服务冷启动未实测。"
        ],
        "testEvidence": [
          "验证_261204_0927/同类题三题检查结果_261204_0927.json",
          "验证_261204_0927/翻页音频联动检查结果_261204_0927.json",
          "验证_261204_0927/页面与片段播放器检查结果_261204_0927.json",
          "验证_261204_0927/静态与HTTP验证结果_261204_0927.json",
          "验证_261204_0927/本轮回归检查结果_261204_0927.json"
        ]
      },
      "artifacts": [
        {
          "id": "v47-cases",
          "label": "V47 案例清单及翻页音频入口",
          "kind": "management",
          "openable": false,
          "status": "仅本地，待用户确认",
          "displayName": "学生端APP_v47_261204_0927"
        },
        {
          "id": "v47-audit",
          "label": "V47 现行规则核对",
          "kind": "management",
          "openable": false,
          "status": "受控检查通过，实际音频待验收",
          "displayName": "学生端APP_v47_261204_0927"
        },
        {
          "id": "v47-guide",
          "label": "V47 原因及交付说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261204_0927.md"
        }
      ],
      "localFolderName": "学生端APP_v47_261204_0927",
      "localAvailable": true,
      "previousVersionLabel": "V46"
    },
    {
      "id": "student-app-v48-261204-0932",
      "version": "V48",
      "name": "非考试所有片段进度可拖动修复版",
      "generatedAt": "2026-12-04T09:35:52+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "studentVisibleCaseCount": 15,
      "bookCount": 4,
      "remarks": "仅本地；解除非考试阅读/作答等待片段的滑块与输入双重限制；所有片段可拖动并保持播放状态，考试继续禁用，保留V47翻页联动。",
      "updates": [
        {
          "before": "read/answer等等待片段被归为audio=false，滑块disabled，input也用!audio直接拒绝seek。",
          "after": "非考试模式只按有效时长及会话权限判断，指令/录音/阅读/作答等当前片段均可拖动。"
        },
        {
          "before": "等待阶段进度一律不可拖动，并沿用录音进度的无障碍标签。",
          "after": "等待阶段可前后拖动、保存进度并保持播放/暂停，使用阅读/作答等对应进度标签；考试保持禁用。"
        },
        {
          "before": "旧G08将等待片段一律禁用当成预期。",
          "after": "G08按非考试可拖/考试禁用更正；新增17项真实时间轴及原生seek回归，覆盖反馈T14的20秒阅读。"
        }
      ],
      "verification": {
        "status": "37项受控检查及31项静态HTTP检查通过；实际浏览器拖动与音频未验收",
        "rulesAndControlledTestsPassed": 37,
        "staticAndHttpChecksPassed": 31,
        "browserVerified": false,
        "nativeLayoutVerified": false,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户本地查看",
        "pendingDecisions": [
          {
            "item": "同类题有未提交答案时更换",
            "current": "暂按先确认再清空换题；已询问是否偏好直接清空，尚未收到回复。"
          }
        ],
        "passed": [
          "移除!audio导致的滑块disabled与input拦截，非考试所有有效时长片段可拖动。",
          "新增17项检查使用真实时间轴构建及原生seek，受控媒体核对作业/书籍/错题/同类题，包含截图T14第9段20秒阅读的拖动及保存。",
          "指令/录音/阅读/作答/提示音/结束片段可拖；保持播放/暂停、实际音频src及clipStart；考试各阶段仍锁定。",
          "8项播放器及12项V47翻页音频联动回归通过；V47基线、原图/录音字节、语法/引用/HTTP及启动器复用通过。"
        ],
        "notVerified": [
          "浏览器此前持续超时，本轮未完成真实鼠标/触摸拖动、画面及实际音频播放。",
          "其他继承测试文件未执行；设备生命周期、Finder、剪贴板和服务冷启动未实测。"
        ],
        "testEvidence": [
          "验证_261204_0932/全片段拖动检查结果_261204_0932.json",
          "验证_261204_0932/静态与HTTP验证结果_261204_0932.json",
          "验证_261204_0932/页面与片段播放器检查结果_261204_0932.json",
          "验证_261204_0932/翻页音频联动检查结果_261204_0932.json"
        ]
      },
      "artifacts": [
        {
          "id": "v48-cases",
          "label": "V48 案例清单及所有片段拖动入口",
          "kind": "management",
          "openable": false,
          "status": "仅本地，待用户确认",
          "displayName": "学生端APP_v48_261204_0932"
        },
        {
          "id": "v48-audit",
          "label": "V48 现行规则核对",
          "kind": "management",
          "openable": false,
          "status": "受控检查通过，真实拖动待验收",
          "displayName": "学生端APP_v48_261204_0932"
        },
        {
          "id": "v48-guide",
          "label": "V48 原因及本地说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261204_0932.md"
        }
      ],
      "localFolderName": "学生端APP_v48_261204_0932",
      "localAvailable": true,
      "previousVersionLabel": "V47"
    },
    {
      "id": "student-app-v49-261204-1013",
      "version": "V49",
      "name": "听录音提示区分播放遍次版",
      "generatedAt": "2026-12-04T10:16:22+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "studentVisibleCaseCount": 15,
      "bookCount": 4,
      "remarks": "仅本地；录音提示按实际遍次显示“听录音 · 第1遍”“听录音 · 第2遍”，不改变播放次数及其他作答规则。",
      "updates": [
        {
          "before": "所有录音统一显示听录音，无法区分第1遍与第2遍。",
          "after": "按当前英文录音的repeat字段显示听录音 · 第1遍/第2遍；单遍片段显示第1遍，共享文案及兜底保持一致。"
        }
      ],
      "verification": {
        "status": "16项现有受控检查、31项静态HTTP检查及10个遍次文案观察点通过",
        "rulesAndControlledTestsPassed": 16,
        "staticAndHttpChecksPassed": 31,
        "recordingLabelObservationsPassed": 10,
        "browserVerified": false,
        "nativeLayoutVerified": false,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户本地查看",
        "pendingDecisions": [
          {
            "item": "同类题有未提交答案时更换",
            "current": "暂按先确认再清空换题；已询问是否偏好直接清空，尚未收到回复。"
          }
        ],
        "passed": [
          "共享提示及兼容兜底按当前录音repeat显示听录音 · 第1遍/第2遍。",
          "真实时间轴及原生提示函数核对练习、考试、书籍、错题两遍与同类题单遍、提示音共10个观察点。",
          "现有播放器、显示结束态等16项检查及31项静态/HTTP/素材/基线/启动器复用检查通过。"
        ],
        "notVerified": [
          "真实浏览器画面、触摸点击、实际音频及设备生命周期未实测。",
          "未执行其余继承测试；V48一致性报告中的其他问题未在本轮修改。"
        ],
        "testEvidence": [
          "验证_261204_1013/静态与HTTP验证结果_261204_1013.json",
          "验证_261204_1013/页面与片段播放器检查结果_261204_1013.json",
          "验证_261204_1013/标签与同类题排版检查结果_261204_1013.json",
          "验证_261204_1013/录音遍次文案核对_261204_1013.json"
        ]
      },
      "artifacts": [
        {
          "id": "v49-cases",
          "label": "V49 案例清单及遍次提示入口",
          "kind": "management",
          "openable": false,
          "status": "仅本地，待用户确认",
          "displayName": "学生端APP_v49_261204_1013"
        },
        {
          "id": "v49-audit",
          "label": "V49 现行规则核对",
          "kind": "management",
          "openable": false,
          "status": "受控检查通过，真实画面未实测",
          "displayName": "学生端APP_v49_261204_1013"
        },
        {
          "id": "v49-guide",
          "label": "V49 本地交付说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261204_1013.md"
        }
      ],
      "localFolderName": "学生端APP_v49_261204_1013",
      "localAvailable": true,
      "previousVersionLabel": "V48"
    },
    {
      "id": "student-app-v50-261204-1200",
      "version": "V50",
      "name": "同类题三短对话单页与列表分批加载调整版",
      "generatedAt": "2026-12-04T12:10:44+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "studentVisibleCaseCount": 15,
      "bookCount": 4,
      "remarks": "仅本地；12项调整。灰度书封/日历，同类题仅短对话同页且无章无换题，解锁提示/单黑色标题弹窗，任务首4条及滚动批次、首页文案。主要原生页面已核对。",
      "updates": [
        {
          "title": "过期书封",
          "before": "原封面保持彩色。",
          "after": "过期书籍、关联作业列表/详情及书内摘要的封面灰度并降低不透明度，只作用于书封。",
          "evidence": "O01—O03；原生浏览器历史书籍/过期任务截图核对"
        },
        {
          "title": "有效期日历图标",
          "before": "有效期前仅文字。",
          "after": "在有效期至前增加参考图同形细线日历SVG；书籍内外及过期作业共用expiryDateMarkup。",
          "evidence": "O01—O03；原生浏览器核对"
        },
        {
          "title": "同类题标题",
          "before": "同类题练习。",
          "after": "同类题-该题对应考点，例如同类题-人物与事件。",
          "evidence": "O05；原生浏览器核对"
        },
        {
          "title": "同类题学习设置",
          "before": "包含播放设置组。",
          "after": "删除播放设置组；保留同类题来源、短对话播放次数和倍速。",
          "evidence": "O06；原生浏览器核对"
        },
        {
          "title": "同类题换题按钮",
          "before": "卡片下方有换一换。",
          "after": "不生成换一换按钮；来源切换仍可用，有答案时先确认。",
          "evidence": "O07；原生浏览器核对"
        },
        {
          "title": "同类题印章",
          "before": "选项右侧底层显示印章。",
          "after": "不再生成同类题印章，原素材文件保留作为历史基线，不参与显示。",
          "evidence": "O07；原生浏览器核对"
        },
        {
          "title": "同类题题型与分页",
          "before": "同考点抽题可含长对话/独白，按录音分页。",
          "after": "默认只抽3个同来源同考点短对话，全部在一页；独立音频仍对应各题，播放次数1/2遍设置生效。不足3道时提示实际数量，不混考点或长对话凑数。",
          "evidence": "O04、O08—O12；原生浏览器确认3题同页"
        },
        {
          "title": "套题锁定提示",
          "before": "未解锁无明确锁定图标。",
          "after": "未到解锁时间加🔒；下一个且解锁日为明日时写🔒明日解锁；其他日期只锁标，避免错误日期。书籍过期不加锁标。",
          "evidence": "O13—O16；原生浏览器T14核对"
        },
        {
          "title": "补交确认弹窗",
          "before": "标题补交作答，灰色说明。",
          "after": "只保留黑色标题“您已经超过了老师的规定作答时间，是否立即补交？”，原标题/灰字删除，按钮与提交校验保留。",
          "evidence": "O17；原生画面未核对"
        },
        {
          "title": "书籍过期弹窗",
          "before": "提示标题和灰色书籍过期说明。",
          "after": "只保留黑色标题“书籍已过期”，删除原提示标题和灰字；任务与书籍成绩单一致。",
          "evidence": "O18—O19；原生浏览器题号点击弹窗核对"
        },
        {
          "title": "任务列表分批加载",
          "before": "一次渲染所有任务。",
          "after": "每个分类首屏4个，向下滚动显示加载中，再追加4个；全部加载后显示已经到最底部啦。分类计数保留全量，切分类回首批，状态刷新不清掉已加载数量。",
          "evidence": "O20—O23；原生真实滚动依次观察4/8/12/15、加载中与到底提示"
        },
        {
          "title": "首页待补交说明",
          "before": "逾期未交的作业还没完成哦。",
          "after": "数量大于0改为逾期的作业还没有补交哦；为0仍显示今天没有逾期未交的作业。",
          "evidence": "O24；原生浏览器首页核对"
        }
      ],
      "verification": {
        "status": "67项受控检查+33项静态HTTP检查通过；主要原生页面与真实滚动已核对",
        "rulesAndControlledTestsPassed": 67,
        "staticAndHttpChecksPassed": 33,
        "browserVerified": true,
        "nativeLayoutVerified": true,
        "browserVerificationScope": "首页、历史书籍/过期任务、同类题单页/精简设置、明日解锁、过期题号弹窗、任务滚动分批加载及到底提示；并非全量页面验收",
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户确认",
        "pendingDecisions": [
          {
            "item": "同类题有未提交答案时切换来源",
            "current": "保留先确认再清空的现行逻辑；原换一换按钮已删除。"
          },
          {
            "item": "同考点短对话不足3道时的处理",
            "current": "已发偏好询问，未收到回复；按推荐保持同来源同考点，显示实际数量/空态，不跨考点补数。"
          }
        ],
        "passed": [
          "过期封面灰度，书籍内外和关联作业的日期前共用日历SVG。",
          "同类题标题为同类题-考点，默认抽3个同来源同考点短对话同页；删除播放设置/换一换/印章；保留来源、短对话遍数和倍速，遍数设置应用于实际短对话。",
          "未解锁🔒，下一套且日期为明日显示🔒明日解锁，过期书籍不显示锁标。",
          "补交与已过期提示采用指定单黑色标题，删除旧标题与灰字；首页逾期文案按要求更新。",
          "任务每分类默认4个，原生滚动观察加载中及4/8/12/15批次与底部提示；切分类/重复滚动/刷新回归通过。",
          "用户原始印章与录音文件、V49基线、语法/引用/日历SVG/HTTP及启动器复用通过。"
        ],
        "notVerified": [
          "原生补交弹窗画面、真实音频播放、触屏拖动、设备生命周期、Finder、剪贴板与服务冷启动未实测。",
          "仅运行注明的现行检查；其余继承测试未执行或不再适配本轮已取消的UI，不计为本轮已跑。",
          "V48一致性报告的其他问题未在本轮一并修改。"
        ],
        "testEvidence": [
          "验证_261204_1200/时间边界检查结果_261204_1200.json",
          "验证_261204_1200/本轮批量修改检查结果_261204_1200.json",
          "验证_261204_1200/静态与HTTP验证结果_261204_1200.json",
          "验证_261204_1200/页面与片段播放器检查结果_261204_1200.json",
          "验证_261204_1200/全片段拖动检查结果_261204_1200.json",
          "验证_261204_1200/开始时间规则检查结果_261204_1200.json",
          "验证_261204_1200/原生浏览器核对_261204_1200.json"
        ]
      },
      "artifacts": [
        {
          "id": "v50-cases",
          "label": "V50 案例清单及12项反馈入口",
          "kind": "management",
          "openable": false,
          "status": "100项检查与主要浏览器核对，待用户确认",
          "displayName": "学生端APP_v50_261204_1200"
        },
        {
          "id": "v50-audit",
          "label": "V50 101条现行规则核对",
          "kind": "management",
          "openable": false,
          "status": "标明已验证及未实测范围",
          "displayName": "学生端APP_v50_261204_1200"
        },
        {
          "id": "v50-guide",
          "label": "V50 本地交付说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261204_1200.md"
        }
      ],
      "localFolderName": "学生端APP_v50_261204_1200",
      "localAvailable": true,
      "previousVersionLabel": "V49"
    },
    {
      "id": "student-app-v51-261204-1217",
      "version": "V51",
      "name": "过期标识合并到有效期行版",
      "generatedAt": "2026-12-04T12:21:09+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "studentVisibleCaseCount": 15,
      "bookCount": 4,
      "remarks": "仅本地；删除过期胶囊，将原有效期日期行改为已过期。灰色书封保留，书籍内外与关联作业共用展示。",
      "updates": [
        {
          "item": "过期标识统一",
          "before": "标题旁显示已过期胶囊，有效期行仍显示具体日期。",
          "after": "删除已过期胶囊，原有效期行显示日历图标和已过期；有效书籍仍显示有效期至及日期。书籍列表、书内摘要和关联作业共用此展示，灰色书封保留。"
        }
      ],
      "verification": {
        "status": "24项既有受控检查+33项静态HTTP检查通过；历史书籍及T15详情已观察",
        "rulesAndControlledTestsPassed": 24,
        "staticAndHttpChecksPassed": 33,
        "browserVerified": true,
        "nativeLayoutVerified": true,
        "browserVerificationScope": "历史书籍列表AX及截图；T15关联过期作业详情AX。未全量验收其他页面。",
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户确认",
        "pendingDecisions": [
          {
            "item": "同类题有未提交答案时切换来源",
            "current": "保留先确认再清空的现行逻辑；原换一换按钮已删除。"
          },
          {
            "item": "同考点短对话不足3道时的处理",
            "current": "已发偏好询问，未收到回复；按推荐保持同来源同考点，显示实际数量/空态，不跨考点补数。"
          }
        ],
        "passed": [
          "删除独立过期胶囊，日期行显示日历图标与已过期；共享书籍/关联作业模板。",
          "有效书籍保留有效期至及具体日期，灰度书封和访问权限不变。",
          "V50运行时指纹未变；语法、资源、HTTP和启动器复用通过。"
        ],
        "notVerified": [
          "本轮无真实音频、触屏、设备生命周期或服务冷启动实测。",
          "其他继承规则未逐项重测；V48一致性报告其余问题本轮未修改。"
        ],
        "testEvidence": [
          "验证_261204_1217/本轮批量修改检查结果_261204_1217.json",
          "验证_261204_1217/静态与HTTP验证结果_261204_1217.json",
          "验证_261204_1217/原生浏览器核对_261204_1217.json"
        ]
      },
      "artifacts": [
        {
          "id": "v51-cases",
          "label": "V51 案例清单及过期展示入口",
          "kind": "management",
          "openable": false,
          "status": "57项检查与局部浏览器核对，待用户确认",
          "displayName": "学生端APP_v51_261204_1217"
        },
        {
          "id": "v51-audit",
          "label": "V51 101条现行规则",
          "kind": "management",
          "openable": false,
          "status": "区分本轮检查与继承规则",
          "displayName": "学生端APP_v51_261204_1217"
        },
        {
          "id": "v51-guide",
          "label": "V51 本地交付说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261204_1217.md"
        }
      ],
      "localFolderName": "学生端APP_v51_261204_1217",
      "localAvailable": true,
      "previousVersionLabel": "V50"
    },
    {
      "id": "student-app-v52-261204-1229",
      "version": "V52",
      "name": "我的班级学校信息卡与头像成员列表版",
      "generatedAt": "2026-12-04T12:32:44+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-current-thread"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "studentVisibleCaseCount": 15,
      "bookCount": 4,
      "remarks": "仅本地；我的班级按参考图改为学校信息卡和带头像的成员列表。保留现有班级14位成员；移除搜索学号，班级页隐藏底部导航按钮。",
      "updates": [
        {
          "item": "我的班级界面",
          "before": "页面标题我的班级，下方搜索框与姓名学号列表，保留底部导航。",
          "after": "参照用户截图，顶部显示班级名，渐变学校卡展示学校和总人数、右侧学校插画；成员列表增加淡蓝图标与圆形头像，白色圆角列表细分隔线；移除搜索框、学号及当前成员高亮，隐藏此页底部导航按钮，只留系统指示条；保留原14位成员数据及返回我的路径。"
        }
      ],
      "verification": {
        "status": "40项静态HTTP与基线检查通过；班级页原生截图、滚动和往返已观察",
        "rulesAndControlledTestsPassed": 0,
        "staticAndHttpChecksPassed": 40,
        "browserVerified": true,
        "nativeLayoutVerified": true,
        "browserVerificationScope": "375x812手机容器中的我的班级版式、14位成员实际滚动、返回我的和再次进入；其他页面未全量验收。",
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户确认",
        "pendingDecisions": [
          {
            "item": "同类题有未提交答案时切换来源",
            "current": "保留先确认再清空的现行逻辑；原换一换按钮已删除。"
          },
          {
            "item": "同考点短对话不足3道时的处理",
            "current": "已发偏好询问，未收到回复；按推荐保持同来源同考点，显示实际数量/空态，不跨考点补数。"
          }
        ],
        "passed": [
          "顶部班级名、学校卡、人数、右侧学校插画、成员图标和头像列表按参考图布局；保留原14人数据。",
          "班级页无搜索/学号/底部导航按钮，只留系统指示条；返回我的恢复导航，再次进入回顶部。",
          "V51运行时基线未变；语法、资源引用、新SVG、HTTP和启动器复用通过。"
        ],
        "notVerified": [
          "真实移动设备、真实音频和服务冷启动未实测。",
          "其他继承规则未逐项重测；V48一致性报告其余问题未修改。"
        ],
        "testEvidence": [
          "验证_261204_1229/静态与HTTP验证结果_261204_1229.json",
          "验证_261204_1229/原生浏览器核对_261204_1229.json"
        ]
      },
      "artifacts": [
        {
          "id": "v52-cases",
          "label": "V52 案例清单及班级页面入口",
          "kind": "management",
          "openable": false,
          "status": "40项静态检查与班级页浏览器核对，待用户确认",
          "displayName": "学生端APP_v52_261204_1229"
        },
        {
          "id": "v52-audit",
          "label": "V52 101条现行规则",
          "kind": "management",
          "openable": false,
          "status": "区分本轮检查与继承规则",
          "displayName": "学生端APP_v52_261204_1229"
        },
        {
          "id": "v52-guide",
          "label": "V52 本地交付说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "本地实体文件",
          "displayName": "本地交付说明_261204_1229.md"
        }
      ],
      "localFolderName": "学生端APP_v52_261204_1229",
      "localAvailable": true,
      "previousVersionLabel": "V51"
    },
    {
      "id": "student-app-v53-261204-1300",
      "version": "V53",
      "name": "反馈表单与历史局部灰态及同类题补齐版",
      "generatedAt": "2026-12-04T13:00:00+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-v53-change-request"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "studentVisibleCaseCount": 15,
      "bookCount": 4,
      "remarks": "仅本地，待用户验收。反馈为模拟提交；真实短对话不足时使用明确标记的同考点模拟题。",
      "updates": [
        {
          "item": "投诉与反馈",
          "before": "我的页面有入口，未接入反馈表单。",
          "after": "按参考图增加反馈内容、联系邮箱、格式校验红框红字、固定底部提交及遮罩成功提示；仅本地模拟提交，不调用后台或发送邮件。"
        },
        {
          "item": "历史书籍置灰范围",
          "before": "过期页使用页面级过期标记，任务局部灰态不统一。",
          "after": "移除书籍详情页的页面级过期标记，灰度仅作用于过期书封和任务行；标题、背景、目录分组及导航保留原色；访问权限沿用V52。"
        },
        {
          "item": "同类题短对话补齐",
          "before": "高考或本书同考点短对话不足3道时显示实际数量或空态。",
          "after": "优先保留现有同来源同考点短对话，不足3道用同考点模拟短对话补齐，标记Demo模拟题；新增9考点共27道配套双人音频、原文、译文、选项、答案和解析。修正同类题解析的乱序选项及正确状态映射，模拟录音稿保留实际说话人标签。"
        }
      ],
      "verification": {
        "status": "60组题源选择、7段脚本语法、27段模拟音频及18处HTML资源检查通过；三项专项浏览器验证完成",
        "browserVerified": true,
        "nativeLayoutVerified": true,
        "browserVerificationScope": "反馈表单三态与返回；历史书籍局部灰态；两来源模拟题的播放、提交、解析、翻译、返回及成绩单刷新",
        "selectionChecksPassed": 60,
        "scriptSyntaxPassed": 7,
        "simulatedAudioFilesVerified": 27,
        "htmlReferencesVerified": 18,
        "baselineFilesUnchanged": 21,
        "audioVerified": false,
        "audioPlaybackProgressVerified": true,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户确认",
        "passed": [
          "反馈页默认、邮箱红框红字、提交成功遮罩和自动消失、空内容校验、我的入口和返回",
          "短桌面窗口聚焦邮箱后页头/提交按钮保持可见",
          "历史书籍书封及任务行computed filter=grayscale(1)，body/phone/app/书籍页/目录分组/导航filter=none；返回历史书籍列表",
          "高考及本书数字计算同类题均显示3题并标记Demo模拟题",
          "模拟音频currentTime实际前进、readyState=4、paused=false且无error",
          "三题答完后提交100%成绩，解析字母、选项、正确标记和解释一致，模拟男女说话人标签对应，翻译及返回链已操作",
          "同类题成绩单刷新后保留3题100%结果",
          "正式目录已从原版本中心打开；V53搜索和复制路径已验证，两个启动器复用检查均返回PID 66813。"
        ],
        "notVerified": [
          "没有对扬声器实际听感、所有27道音频逐条试听、真机触控和设备生命周期进行验收",
          "未全量复测V52继承规则；反馈不连接真实后台",
          "本轮复用既有服务；冷启动和端口冲突未重新实测。",
          "Finder按钮实测未打开，页面显示替代方法；已核对复制出的路径，可在Finder按Command Shift G粘贴定位。"
        ],
        "pendingDecisions": [
          {
            "item": "同类题有未提交答案时切换来源",
            "current": "沿用先确认再清空的既有逻辑。"
          }
        ],
        "resolvedDecisions": [
          {
            "item": "同考点短对话不足3道",
            "decision": "用户已明确允许模拟，补齐至3题。"
          }
        ],
        "testEvidence": [
          "同类题补齐验证结果_261204_1300.json",
          "静态与HTTP验证结果_261204_1300.json",
          "原生浏览器核对_261204_1300.json"
        ],
        "localOpen": "已从原版本中心打开V53，再由我的进入投诉与反馈；原启动器内部复用逻辑两次返回相同服务PID。",
        "versionCenterVerified": true,
        "finderVerified": false,
        "copyPathVerified": true
      },
      "artifacts": [
        {
          "id": "v53-cases",
          "label": "V53案例与专项核对入口",
          "kind": "management",
          "openable": false,
          "status": "专项验证通过；继承案例未全量复测",
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "学生端APP_v53_261204_1300"
        },
        {
          "id": "v53-guide",
          "label": "V53本地交付说明",
          "kind": "mapping-document",
          "openable": false,
          "status": "实际修改、验证边界和手动启动方法",
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "本地交付说明_261204_1300.md"
        }
      ],
      "registeredAt": "2026-12-04T13:01:44+08:00",
      "localFolderName": "学生端APP_v53_261204_1300",
      "localAvailable": true,
      "previousVersionLabel": "V52"
    },
    {
      "id": "student-app-v54-261204-1327",
      "version": "V54",
      "name": "正式播放阶段对齐与反馈班级图片修复版",
      "generatedAt": "2026-12-04T13:27:00+08:00",
      "registeredAt": "2026-12-04T13:28:43+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "category": "main",
      "categoryLabel": "主线功能版",
      "conversationIds": [
        "student-app-v53-change-request"
      ],
      "caseCount": 15,
      "paperCaseCount": 30,
      "studentVisibleCaseCount": 15,
      "bookCount": 4,
      "remarks": "仅本地；考试全程禁拖。其他模式只在录音阶段可拖动，禁拖时隐藏进度条。反馈留白和说明删除，班级图片修复，未开始使用用户原图。",
      "updates": [
        {
          "item": "正式教师端播放阶段规则",
          "before": "练习模式所有片段均可拖动；阶段提示缺少计时，提示音归入听录音。",
          "after": "非考试仅录音阶段显示并允许拖动进度条；指令、阅读、回答、检查均隐藏。按正式版提示显示阶段、倒计时及暂停状态；考试继续全程禁拖。仅改变拖动与阶段提示，保留原计时、播放次数和提交规则。"
        },
        {
          "item": "投诉反馈页面",
          "before": "标题区最小高度130px，标题下留有额外空白；邮箱下有联系说明。",
          "after": "移除标题区额外高度，导航到反馈卡保留8px常规间距；删除“方便我们联系您，反馈处理结果”。保留邮箱校验与提交成功提示。"
        },
        {
          "item": "我的班级图片",
          "before": "脚本引用class_school和class_avatar的1300后缀，文件实际为1229后缀，7个素材地址失配。",
          "after": "恢复与真实文件名一致的动态引用。学校插画及14个成员头像均通过浏览器加载检查。"
        },
        {
          "item": "未开始印章原图",
          "before": "引用之前复制的task_stamp_not_started_261204_0837.png。",
          "after": "改为本轮用户指定原图的逐字节副本，保留透明度、尺寸和文件内容；浏览器已确认加载。"
        }
      ],
      "verification": {
        "status": "37项专项验证、8段语法、133个素材HTTP检查通过；四项专项浏览器验证完成",
        "rulesAndControlledTestsPassed": 37,
        "scriptSyntaxPassed": 8,
        "assetHttpVerified": 133,
        "baselineFilesUnchanged": 199,
        "browserVerified": true,
        "nativeLayoutVerified": true,
        "audioPlaybackProgressVerified": true,
        "audioVerified": false,
        "startupVerified": true,
        "freshStartupVerified": false,
        "deployed": false,
        "userAcceptance": "待用户验收",
        "localOpen": "原启动器复用成功；最终V54路径已打开反馈与班级页。",
        "browserVerificationScope": "正式教师端阶段与暂停；学生反馈、班级图片、原图印章、练习鼠标拖动、考试隐藏进度条。",
        "passed": [
          "投诉反馈：导航到反馈卡8px间距，页头高度92px，原130px最小高度已移除；说明节点数量0；截图观察正常；错误邮箱报错与有效邮箱提交成功均实际触发。",
          "班级页：学校SVG及14个头像complete=true且naturalWidth>0，截图无破图；保留14位成员。",
          "练习模式：听指令进度条hidden=true/disabled=true/display=none；播放第1题进入阅读阶段，请阅读相关小题 00:05，滑块隐藏。",
          "录音阶段：听录音 · 第1遍，滑块可见可用；实际键盘调整与鼠标从30%拖到70.4%，录音实际currentTime变化；暂停后提示听录音 · 第1遍 · 已暂停。",
          "考试T03-02存稿：听录音 · 第2遍 · 已暂停；进度条hidden=true/disabled=true/display=none。",
          "未开始印章：T01卡片使用本轮原图副本，complete=true/naturalWidth=500，截图观察已显示原图。",
          "最终目录15张班级图片加载成功，broken=[]；V53共199个文件指纹不变。"
        ],
        "notVerified": [
          "真机触控、系统后台生命周期、所有原规则全量回归未重测。",
          "正式站点回答/检查/结束阶段依据当前发布代码核对，未等待整套录音走完；本轮不改原有计时长度。",
          "真机触控、后台生命周期、全部音频听感、冷启动与端口占用未重测。",
          "本轮版本中心最终点击链路工具超时，未计为浏览器通过；本地索引、实际路径及Demo/工作台HTTP入口已核对。"
        ],
        "pendingDecisions": [],
        "confirmedDecisions": [
          "用户已确认考试全程禁拖，其他模式按正式阶段规则。"
        ],
        "testEvidence": [
          "专项验证结果_261204_1327.json",
          "静态与HTTP核对_261204_1327.json",
          "原生浏览器核对_261204_1327.json",
          "正式教师端播放规则核对_261204_1327.json"
        ]
      },
      "artifacts": [
        {
          "id": "v54-cases",
          "label": "V54专项核对入口",
          "kind": "management",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "学生端APP_v54_261204_1327"
        },
        {
          "id": "v54-guide",
          "label": "V54本地交付说明",
          "kind": "mapping-document",
          "openable": false,
          "displayName": "本地交付说明_261204_1327.md"
        }
      ],
      "localFolderName": "学生端APP_v54_261204_1327",
      "localAvailable": true,
      "previousVersionLabel": "V53"
    },
    {
      "id": "student-app-analysis-modal-review-v1-261204-1401",
      "version": "弹窗样稿 v1",
      "name": "五套手机端解析弹窗真实数据样稿",
      "generatedAt": "2026-12-04T14:01:00+08:00",
      "registeredAt": "2026-12-04T14:02:56+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": true,
      "category": "review",
      "categoryLabel": "独立评审样稿",
      "conversationIds": [
        "student-app-v53-change-request"
      ],
      "remarks": "沿用本轮V53/V54既有本地对话登记标签；未填造应用聊天ID。独立样稿首版，V54仅为UI参考基线。58条源记录定位、11个真实示例、17个原始媒体副本。未接入主Demo、未上线。",
      "caseCount": 11,
      "updates": [
        {
          "item": "手机端展示形态",
          "before": "V54点击知识点后为标题与一段说明的底部抽屉。",
          "after": "在独立评审页设计居中圆角弹窗，分为词汇、语音、语法、实用表达、综合知识五套模板；不改变V54。"
        },
        {
          "item": "真实字段与媒体",
          "before": "学生端抽屉未呈现教师端的完整内容层级。",
          "after": "真实词性/释义/英美音标音频、当前语境、构词说明、语音指导、关联词、语法长文、例句及译文、百科图文、话题视频与微技能，按手机单列重排。"
        },
        {
          "item": "独立评审入口",
          "before": "尚无五套弹窗的独立评审页。",
          "after": "新增单套预览、五套总览、11示例切换、来源定位、双击离线入口及使用说明；统一中心增量收录为独立评审样稿。"
        }
      ],
      "verification": {
        "status": "五套模板与11个真实示例已完成浏览器核验，待用户视觉验收",
        "browserVerified": true,
        "nativeLayoutVerified": true,
        "startupVerified": true,
        "deployed": false,
        "filesGenerated": true,
        "userAcceptance": "待用户评审",
        "localOpen": "独立command双击已实测；既有版本中心启动器及重复启动已实测，复用19360服务。",
        "passed": [
          "11个真实示例均已逐项打开，五套模板正文均无横向溢出。",
          "375×812视口下五套模板均无页面和正文横向溢出，弹窗内容宽343px。",
          "展开/收起释义、上一条/下一条、长文滚动、配图加载/放大、关闭/重开、五套总览均已实测。",
          "英美发音切换已实测；语音指导与例句AAC实际进入播放状态；指导音频8.126984秒、例句5.248秒；指导进度End操作实际跳至末尾。",
          "话题视频媒体readyState=4，时长465.002秒；百科配图已加载960×540。",
          "17个媒体副本SHA-256与源文件一致；24个交付文件HTTP范围请求正常，脚本语法检查通过。",
          "最终1401目录独立双击启动已实测；离线指导音频播放及暂停已实测。",
          "V54 index.html SHA-256与本轮制作前一致；未修改主Demo，未发布GitHub。",
          "统一版本中心搜索“弹窗样稿 v1”仅匹配1条；“打开本地Demo”地址与最终样稿一致；复制文件夹路径后与实际路径逐字一致。",
          "既有版本中心启动器实际执行两次，继续使用原19360服务。"
        ],
        "notVerified": [
          "用户视觉验收、真实手机触控、后台生命周期未验证。",
          "17个媒体未逐个试听，视频未完整观看；浏览器播放状态不等于听感验收。",
          "未接入主Demo；集成后的作答计时、音频互斥和返回恢复待以后验证。",
          "内置浏览器在点击新标签后连接超时；原生复核时用户切换到教师端，未强行切回。最终“版本中心点击后新标签显示样稿”的步骤未计通过；样稿独立HTTP与离线入口已验证。"
        ],
        "confirmedDecisions": [
          "仅制作五套独立手机弹窗样稿，使用真实数据，沿用学生端UI风格。",
          "用户确认独立样稿目录，并登记既有版本中心；暂不接入主Demo。"
        ]
      },
      "artifacts": [
        {
          "id": "modal-review-v1-guide",
          "label": "本地使用与评审说明",
          "kind": "guide",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "本地使用与评审说明_v1_261204_1401.md"
        }
      ],
      "localFolderName": "学生端APP解析弹窗样稿_v1_261204_1401",
      "localAvailable": true,
      "previousVersionLabel": "V54"
    },
    {
      "id": "student-app-analysis-modal-review-v2-261204-1434",
      "version": "弹窗样稿 v2",
      "name": "半屏密度对齐与完整字段案例",
      "generatedAt": "2026-12-04T14:34:00+08:00",
      "registeredAt": "2026-12-04T14:38:07+08:00",
      "ready": true,
      "filesGenerated": true,
      "firstDelivery": false,
      "styleBaselinePath": "学生端APP_v54_261204_1327",
      "category": "review",
      "categoryLabel": "独立评审样稿",
      "conversationIds": [
        "student-app-v53-change-request"
      ],
      "caseCount": 18,
      "remarks": "沿用本轮既有对话登记标签；独立样稿v2，不是主线V55。最大半屏、字号/间距/音频按钮对齐学生端，18例覆盖5模板的主要字段和缺省分支。真实数据与模拟补充逐例标注。未接入主Demo、未上线。",
      "updates": [
        {
          "item": "高度与密度",
          "before": "v1最大随容器占多数屏幕，词头32px，正文/媒体间距偏大，发音按钮30px。",
          "after": "解析弹窗最大为手机预览屏幕50%，头尾固定、正文滚动。词头18px、正文13px、标题15px、音标12px；发音22px、紧凑播放器26px。主蓝#496efc，发音色#4d82f0。"
        },
        {
          "item": "当前语境与展开",
          "before": "语境标签独占上方一行，词性与释义分离；展开入口居中占整行。",
          "after": "词性、当前释义与语境标签同区；展开改为同释义框中右对齐的小描边胶囊。单义项不显示展开；无语境ID直接列出全部词性释义，含词性发音差异。"
        },
        {
          "item": "字段与分支案例",
          "before": "v1以11条真实数据为例，未覆盖完整字段与缺省分支；案例翻页与内容翻页混用。",
          "after": "18代表案例：词汇4、语音4、语法3、实用表达3、综合知识4。完整字段集中展示，另补说明/译文/指导/媒体/语境缺省与图视频分支。案例切换移到手机外，只有多条内容才有内置翻页。增加字段排查与实测布局入口。"
        }
      ],
      "verification": {
        "status": "实现、布局与主要交互已验证，待用户视觉评审",
        "recordedAt": "2026-12-04T14:35:28.035705+08:00",
        "browser": "macOS Chrome 原生界面",
        "browserVerified": true,
        "nativeLayoutVerified": true,
        "deployed": false,
        "userAcceptance": "待用户评审",
        "layoutChecks": [
          {
            "viewport": [
              1456,
              806
            ],
            "passed": 18,
            "total": 18,
            "deviceHeight": 671,
            "maxDialogHeight": 335.5
          },
          {
            "viewport": [
              375,
              812
            ],
            "passed": 18,
            "total": 18,
            "deviceHeight": 688,
            "maxDialogHeight": 344
          },
          {
            "viewport": [
              320,
              568
            ],
            "passed": 18,
            "total": 18,
            "deviceHeight": 444,
            "maxDialogHeight": 222
          }
        ],
        "passed": [
          "渲染后实测半屏上限、展开后上限、正文与页面横向溢出、语境和展开显隐、说明/译文/正文缺省、真实内容翻页、18px词头和13px正文。",
          "原生展开后显示不同词性、及物/可数用法、英文释义和口语标记。",
          "人物描述视频已实际播放，显示暂停按钮。",
          "work模拟指导音频实际进入正在播放状态；配图放大与关闭已验证，并停止音频。",
          "补齐词条配图与表达词条指导后，桌面18例再次通过。",
          "v1的27个文件SHA-256全部不变。",
          "最终目录的40个文件HTTP范围请求成功；脚本语法与双击启动程序语法通过；最终离线双击入口已实测。",
          "最终版本中心搜索“弹窗样稿 v2”显示1/56条；复制文件夹路径后粘贴核对与实际1434目录逐字一致。",
          "从既有根启动器到统一版本中心，再点击“打开本地Demo”，已实际打开最终v2 HTTP页面。"
        ],
        "notVerified": [
          "补齐语音配图与表达指导后，窄屏未重跑；样式未变化。",
          "真实手机触控、后台生命周期、所有媒体听感与完整视频未验收。",
          "内置浏览器连接超时，本轮采用原生Chrome核验。",
          "仍为独立样稿，未接入主Demo，未上线。"
        ],
        "styleContract": {
          "maxHeightRatio": 0.5,
          "bodyFontPx": 13,
          "wordFontPx": 18,
          "titleFontPx": 15,
          "phoneticFontPx": 12,
          "audioButtonPx": 22,
          "playerButtonPx": 26,
          "mainColor": "#496efc",
          "audioColor": "#4d82f0",
          "bodyLineHeight": 1.55,
          "bodyPaddingPx": [
            11,
            13,
            13
          ]
        },
        "caseCounts": {
          "word": 4,
          "voice": 4,
          "grammar": 3,
          "expression": 3,
          "knowledge": 4
        },
        "startupVerified": true,
        "localOpen": "最终1434目录已由Finder双击command实际打开file入口，并显示半屏335.5px/671px；HTTP入口也已核对。",
        "versionCenterVerified": true
      },
      "artifacts": [
        {
          "id": "v2-review-guide",
          "label": "本地使用与字段评审说明",
          "kind": "guide",
          "openable": false,
          "ownerConversationId": "student-app-v53-change-request",
          "displayName": "本地使用与字段评审说明_v2_261204_1434.md"
        }
      ],
      "localFolderName": "学生端APP解析弹窗样稿_v2_261204_1434",
      "localAvailable": true,
      "previousVersionLabel": "弹窗样稿 v1"
    }
  ],
  "catalogMode": "public",
  "catalogScope": "学生端APP 新demo制作项目：跨对话统一收录已核实产品版本及其发布副本",
  "updatedAt": "2026-12-04T20:56:57+08:00",
  "conversations": [
    {
      "id": "student-app-v53-change-request",
      "name": "学生端APP界面与播放修改（V53起）",
      "evidence": "本聊天V53及V54需求、截图和位置确认；V54已确认考试禁拖。来源标签不代表聊天ID。"
    },
    {
      "id": "student-app-current-thread",
      "name": "学生端APP 新demo制作（当前对话）",
      "evidence": "本对话需求、独立V1至V16目录及登记记录；来源标签，不伪造聊天ID或链接。"
    },
    {
      "id": "demo-deploy-github",
      "name": "demo部署github",
      "evidence": "用户明确说明该对话已部署；线上发布V3交接资料及既有87文件核对记录。"
    },
    {
      "id": "student-app-v61-github-update",
      "name": "学生端APP V61原GitHub Pages网址更新",
      "evidence": "本次用户明确要求发布最新学生端APP至原网址；这是来源标签，不是聊天ID。"
    }
  ],
  "localOpenInstruction": "本地版本请双击项目中的启动学生端APP版本中心_261126_1035.command。仅本地版本没有线上作答入口。"
};
