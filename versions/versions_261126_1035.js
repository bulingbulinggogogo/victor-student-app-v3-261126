window.STUDENT_APP_VERSIONS = {
  "schemaVersion": 2,
  "revision": 72,
  "projectId": "victor-student-app-new-demo-261126-1035",
  "projectName": "学生端APP 新Demo",
  "catalogMode": "public",
  "versions": [
    {
      "id": "student-app-v1-261126-1035",
      "version": "V1",
      "name": "作答规则与状态案例微调版",
      "generatedAt": "2026-11-26T11:35+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "victor-student-source-20261125_1946.zip",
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
        "userAcceptance": "待用户验收",
        "browserVerified": false,
        "audioVerified": false
      }
    },
    {
      "id": "student-app-v2-261126-1216",
      "version": "V2",
      "name": "考试播放恢复修复版",
      "generatedAt": "2026-11-26T12:23+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V1",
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
        "userAcceptance": "待用户验收",
        "browserVerified": false,
        "audioVerified": false
      }
    },
    {
      "id": "student-app-v3-261126-1240",
      "version": "V3",
      "name": "GitHub静态发布适配版",
      "generatedAt": "2026-11-26T12:47+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V2",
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
      "online": {
        "url": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v3_261126_1240/index.html",
        "workbenchUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v3_261126_1240/workbench_261126_1035.html",
        "versionCenterUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/",
        "repositoryUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126",
        "branch": "main",
        "commit": "bcf7509c63d829c14dc26d49509adf7249ef201c",
        "runUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126/actions/runs/45769179893",
        "deployedAt": "2026-11-26T14:35:42+08:00",
        "status": "Pages已部署；网页交互与声音待验收"
      },
      "verification": {
        "status": "仓库87文件核对一致，Pages部署成功；浏览器与声音待验收",
        "userAcceptance": "待用户验收",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": true
      }
    },
    {
      "id": "student-app-v4-261126-1516",
      "version": "V4",
      "name": "多状态任务与套题版",
      "generatedAt": "2026-11-26T15:38:18+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "学生端APP_v3_261126_1240",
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
      "online": {
        "url": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v4_261126_1516/index.html",
        "workbenchUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v4_261126_1516/workbench_261126_1035.html",
        "versionCenterUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/",
        "repositoryUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126",
        "branch": "main",
        "commit": "df551127057a79827a5fc85fd7c326c0f2fa9fca",
        "runUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126/actions/runs/45776817829",
        "deployedAt": "2026-11-26T15:39:23+08:00",
        "status": "前轮已部署；用户指出的问题转本地V5修复，非已验收版本"
      },
      "verification": {
        "status": "前轮V4已部署；用户指出的交互问题转V5修复",
        "userAcceptance": "未通过完整用户验收，问题在本地V5处理",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": true
      }
    },
    {
      "id": "student-app-v5-261126-1541",
      "version": "V5",
      "name": "本地交互与样式修正版",
      "generatedAt": "2026-11-26T16:10:41+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V4",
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
        "userAcceptance": "用户反馈需修正，参见本地V6",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v6-261126-1653",
      "version": "V6",
      "name": "套题列表与组合案例修正版",
      "generatedAt": "2026-11-26T16:59:48+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V5",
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
        "userAcceptance": "待用户本地确认",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v7-261126-1705",
      "version": "V7",
      "name": "案例编排与PRD截图导航版",
      "generatedAt": "2026-11-26T17:22:28+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V6",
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
        "userAcceptance": "用户反馈Word对照偏差，修正在V8；未通过完整验收",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v8-261127-0853",
      "version": "V8",
      "name": "Word逐条校准与教师配置补齐版",
      "generatedAt": "2026-11-27T09:35:00+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V7",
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
        "userAcceptance": "用户指出成绩单文案、记录行和正答率问题，V9处理；未通过完整验收",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v9-261127-0946",
      "version": "V9",
      "name": "共用成绩单与正答率规则修正版",
      "generatedAt": "2026-11-27T09:53:24+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V8",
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
        "userAcceptance": "最终稿修订以V9为基线转V10；V9原版保留，未标记完整用户验收通过",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v10-261127-1056",
      "version": "V10",
      "name": "最终确认稿全量校准版",
      "generatedAt": "2026-11-27T11:11:32+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V9",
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
        "userAcceptance": "用户指出列表UI、长名称及设置入口问题，修正在V11；未通过完整UI验收",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v11-261127-1130",
      "version": "V11",
      "name": "原版行高与单字案例名版",
      "generatedAt": "2026-11-27T11:42:24+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V10",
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
        "userAcceptance": "用户补充记录、材料分页与过期书规则；V12处理，V11未通过完整验收",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v12-261127-1245",
      "version": "V12",
      "name": "作答记录与材料分页及过期书只读版",
      "generatedAt": "2026-11-27T13:00:56+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V11",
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
        "userAcceptance": "用户指出时间点/时长理解反了，由V13修正；未通过完整验收",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v13-261127-1308",
      "version": "V13",
      "name": "记录时间点与整数正答率修正版",
      "generatedAt": "2026-11-27T13:11:27+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V12",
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
        "userAcceptance": "用户指出错题集残留入口并要求恢复名称，由V14修正；未通过完整验收",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v14-261127-1406",
      "version": "V14",
      "name": "错题集记录入口移除与中文名称恢复版",
      "generatedAt": "2026-11-27T14:11:18+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V13",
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
        "userAcceptance": "用户指出存稿模拟数据覆盖不足，V15补全；V14未通过完整验收",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v15-261127-1503",
      "version": "V15",
      "name": "存稿全状态对照与案例清单版",
      "generatedAt": "2026-11-27T15:12:09+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V14",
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
        "userAcceptance": "用户指出目录与规则偏差，V16修正；V15未通过完整验收",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v16-261127-1612",
      "version": "V16",
      "name": "案例归并重编号与任务统计规则修正版",
      "generatedAt": "2026-11-27T16:35:27+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V15",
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
      "online": {
        "url": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v16_261127_1612/index.html",
        "workbenchUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v16_261127_1612/workbench_261126_1035.html",
        "versionCenterUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/",
        "repositoryUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126",
        "branch": "main",
        "commit": "45d4007a067f8c2d7cc655695d50663f73832d83",
        "runUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126/actions/runs/45974442489",
        "status": "前轮V16已部署；本轮重新核对Pages deploy成功。本轮PRD仅本地，未发布。"
      },
      "verification": {
        "status": "本地完成，源码/受控DOM及静态核对通过，待原生及用户确认",
        "userAcceptance": "待用户本地确认",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": true
      }
    },
    {
      "id": "student-app-v17-261130-1355",
      "version": "V17",
      "name": "成绩单权限、书籍返回和案例去重",
      "generatedAt": "2026-11-30T14:06:52+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V16",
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
        "userAcceptance": "待用户本地确认",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v18-261130-1414",
      "version": "V18",
      "name": "解析与错题巩固提示按原因细分",
      "generatedAt": "2026-11-30T14:20:00+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V17",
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
        "userAcceptance": "待用户本地确认",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v19-261130-1424",
      "version": "V19",
      "name": "已达标且公布后立即开放解析",
      "generatedAt": "2026-11-30T14:27:30+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V18",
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
        "userAcceptance": "待用户本地确认",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v20-261130-1433",
      "version": "V20",
      "name": "未达标提示补充受限功能说明",
      "generatedAt": "2026-11-30T14:34:21+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V19",
      "updates": [
        {
          "before": "您还没有达到老师设置的70%达标线，请重新作答",
          "after": "您还没有达到老师设置的70%达标线，暂时无法查看解析和进行错题巩固。请重新作答。70随任务配置变化。"
        }
      ],
      "online": {
        "url": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v20_261130_1433/index.html",
        "workbenchUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v20_261130_1433/workbench_261126_1035.html",
        "versionCenterUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/",
        "repositoryUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126",
        "branch": "main",
        "commit": "c006f3755a11070067bece9df0058e3dead04496",
        "runUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126/actions/runs/46369385493",
        "deployedAt": "2026-11-30T06:52:43Z",
        "status": "GitHub Pages build和deploy成功；原首页进入V20，页面交互和声音待验收"
      },
      "verification": {
        "status": "提示和权限相关9项回归通过，页面像素待实测",
        "userAcceptance": "待用户本地确认",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": true
      }
    },
    {
      "id": "student-app-v21-261130-1452",
      "version": "V21",
      "name": "自主购买书籍成绩记录与过期查看修复",
      "generatedAt": "2026-11-30T15:04:26+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V20",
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
        "userAcceptance": "待用户本地确认",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v22-261130-1511",
      "version": "V22",
      "name": "书籍原始按钮文案与过期存稿清理",
      "generatedAt": "2026-11-30T15:16:45+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V21",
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
      "online": {
        "url": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v22_261130_1511/index.html",
        "workbenchUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v22_261130_1511/workbench_261126_1035.html",
        "versionCenterUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/",
        "repositoryUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126",
        "branch": "main",
        "commit": "fb4e9cfa8e7073bf52843d69722d13caa2acd100",
        "runUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126/actions/runs/46378779759",
        "deployedAt": "2026-11-30T08:06:48Z",
        "status": "GitHub Pages build与deploy成功；原首页进入V22，真实页面交互与音频待验收"
      },
      "verification": {
        "status": "140项源码与受控DOM回归通过，Excel读回通过；原生页面待确认",
        "userAcceptance": "待用户本地确认",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": true
      }
    },
    {
      "id": "student-app-v23-261130-1655",
      "version": "V23",
      "name": "任务公开统一可见性与套题时间范围修正",
      "generatedAt": "2026-11-30T17:03:38+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V22",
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
      "online": {
        "url": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v23_261130_1655/index.html",
        "workbenchUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v23_261130_1655/workbench_261126_1035.html",
        "versionCenterUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/",
        "repositoryUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126",
        "branch": "main",
        "commit": "2eab1714954ebc5535607ee15ec208f101e4ce2a",
        "runUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126/actions/runs/46388629722",
        "deployedAt": "2026-11-30T09:15:17Z",
        "status": "GitHub Pages build与deploy成功；原首页进入V23，真实页面交互与音频待验收"
      },
      "verification": {
        "status": "281项源码与受控DOM回归及Excel读回通过，原生页面待确认",
        "userAcceptance": "待用户本地确认",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": true
      }
    },
    {
      "id": "student-app-v24-261130-1717",
      "version": "V24",
      "name": "按有效展示与操作差异精简案例",
      "generatedAt": "2026-11-30T17:26:25+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V23",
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
      "online": {
        "url": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v24_261130_1717/index.html",
        "workbenchUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v24_261130_1717/workbench_261126_1035.html",
        "versionCenterUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/",
        "repositoryUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126",
        "branch": "main",
        "commit": "03e1ff3023e1b7407656984c2a67381f320c88b4",
        "runUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126/actions/runs/46586687716",
        "deployedAt": "2026-12-01T05:57:49Z",
        "status": "GitHub Pages build与deploy成功；原首页进入V24，真实页面交互与音频待验收"
      },
      "verification": {
        "status": "277项源码及受控DOM检查与Excel读回通过，原生页面待确认",
        "userAcceptance": "待用户本地确认",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": true
      }
    },
    {
      "id": "student-app-v25-261202-1552",
      "version": "V25",
      "name": "任务卡片改用用户原图状态印章",
      "generatedAt": "2026-12-02T16:12:26+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V24",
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
      "online": {
        "url": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v25_261202_1552/index.html",
        "workbenchUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/v25_261202_1552/workbench_261126_1035.html",
        "versionCenterUrl": "https://bulingbulinggogogo.github.io/victor-student-app-v3-261126/versions/",
        "repositoryUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126",
        "branch": "main",
        "commit": "1222c627d35b514677efdb5fad35491692173ffa",
        "runUrl": "https://github.com/bulingbulinggogogo/victor-student-app-v3-261126/actions/runs/47008501475",
        "deployedAt": "2026-12-03T01:06:03Z",
        "status": "GitHub Pages发布成功；Chrome确认V25入口、印章加载及整卡点击"
      },
      "verification": {
        "status": "三份原图逐字节校验、38项代码及受控DOM检查通过；原生排版待确认",
        "userAcceptance": "待用户本地确认",
        "browserVerified": true,
        "audioVerified": false,
        "deployed": true
      }
    },
    {
      "id": "student-app-v26-261203-1350",
      "version": "V26",
      "name": "会议规则简化与错题重做回写版",
      "generatedAt": "2026-12-03T14:06:47+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V25",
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
        "userAcceptance": "待用户本地确认",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v27-261203-1415",
      "version": "V27",
      "name": "评审批注修复与全层数据联动版",
      "generatedAt": "2026-12-03T14:26:03+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V26",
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
        "userAcceptance": "待用户本地确认",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v28-261203-1452",
      "version": "V28",
      "name": "详细状态案例与答题卡提交修复版",
      "generatedAt": "2026-12-03T15:03:05+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V27",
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
        "userAcceptance": "待用户本地确认",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v29-261203-1514",
      "version": "V29",
      "name": "书籍内外样式统一与首页数量提示联动版",
      "generatedAt": "2026-12-03T15:18:49+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V28",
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
        "userAcceptance": "待用户本地确认",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v30-261203-1520",
      "version": "V30",
      "name": "放弃作答取消二次确认版",
      "generatedAt": "2026-12-03T15:22:28+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V29",
      "updates": [
        {
          "before": "V26把旧考试P03确认弹窗嵌入暂存弹窗的放弃按钮，V28和V29继承；选择放弃后还要确认放弃。",
          "after": "返回仍显示放弃本次作答/确认暂存；点击放弃立即清除本次存稿并回来源套题列表，不再二次确认；移除废弃P03定义。"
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
        "status": "GitHub Pages发布成功；浏览器交互与真实音频另记验收结果"
      },
      "verification": {
        "status": "92项规则与受控DOM集成、19项静态与HTTP检查通过；实际浏览器未实测",
        "userAcceptance": "待用户本地确认",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": true
      }
    },
    {
      "id": "student-app-v31-261203-1545",
      "version": "V31",
      "name": "会议修改全清单核对与考试设置修复版",
      "generatedAt": "2026-12-03T15:58:41+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V30",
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
        "userAcceptance": "待用户本地确认",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v32-261203-1617",
      "version": "V32",
      "name": "答题卡入口及过期只读与成绩单权限修复版",
      "generatedAt": "2026-12-03T16:26:59+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V31",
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
        "userAcceptance": "待用户本地确认",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v33-261203-1632",
      "version": "V33",
      "name": "全部删除休息一下按钮版",
      "generatedAt": "2026-12-03T16:34:24+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V32",
      "updates": [
        {
          "before": "有效书籍及其任务成绩单仍显示休息一下，仅过期时隐藏。",
          "after": "不再创建休息一下，删除其专属事件和样式；所有成绩单通过左上角返回对应套题列表。"
        }
      ],
      "verification": {
        "status": "120项规则与受控DOM/CSS、19项静态HTTP检查通过；真实浏览器未实测",
        "userAcceptance": "待用户本地确认",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v34-261203-1635",
      "version": "V34",
      "name": "弹窗外关闭与播放器及过期案例完善版",
      "generatedAt": "2026-12-03T16:53:15+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V33",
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
        "userAcceptance": "待用户本地确认",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v35-261203-1657",
      "version": "V35",
      "name": "过期作业答题卡提示及来源保留修复版",
      "generatedAt": "2026-12-03T17:01:00+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V34",
      "updates": [
        {
          "before": "答题卡只检查report.bookId，作业来源漏判后误走打开过期书籍目录的分支。",
          "after": "答题卡共用reportReviewAllowed校验；过期作业与书籍均只弹相同过期提示，关闭保持原成绩单；解析/重做入口也移除目录跳转。"
        }
      ],
      "verification": {
        "status": "145项规则及受控DOM/CSS、19项静态HTTP检查通过；实际浏览器未实测",
        "userAcceptance": "待用户本地确认",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v36-261203-1704",
      "version": "V36",
      "name": "书籍与任务时间约束及合法案例修正版",
      "generatedAt": "2026-12-03T17:12:50+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V35",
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
        "userAcceptance": "待用户本地确认",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v37-261203-1714",
      "version": "V37",
      "name": "正式作答分页与片段播放器及我的页修复版",
      "generatedAt": "2026-12-03T17:26:17+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V36",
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
        "userAcceptance": "待用户本地确认",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": false
      }
    },
    {
      "id": "student-app-v38-261203-1734",
      "version": "V38",
      "name": "音频提示去除倒计时版",
      "generatedAt": "2026-12-03T17:36:16+08:00",
      "ready": true,
      "category": "main",
      "categoryLabel": "主线功能版",
      "previousVersionLabel": "V37",
      "updates": [
        {
          "before": "读题、答题、检查提示后附带剩余倒计时。",
          "after": "练习和考试均仅显示请阅读相关小题、请回答、请检查；右侧片段当前时间/总时长保留，内部等待与播放衔接不变。"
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
        "status": "GitHub Pages发布成功；浏览器交互与真实音频另记验收结果"
      },
      "verification": {
        "status": "本轮15项播放器与页面受控检查、19项静态HTTP检查通过；原生浏览器未实测",
        "userAcceptance": "待用户本地确认",
        "browserVerified": false,
        "audioVerified": false,
        "deployed": true
      }
    }
  ]
};
