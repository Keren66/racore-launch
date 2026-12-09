/* ============================================================
   Racore 发布数据源 —— index.html 与 changelog.html 共享
   未来产品更新：只需在 UPDATES 数组【头部】加一个对象
   ------------------------------------------------------------
   字段说明:
     date     "YYYY-MM" 或 "YYYY-MM-DD"，同时用作条目锚点 id
     type     "LAUNCH"(新产品发布) | "UPDATE"(能力更新) | "SOON"(预告)
     product  产品名（不翻译的保留英文）
     short    {zh, en}  更新日志时间轴上的短标签
     title    {zh, en}  条目标题
     body     {zh:[段落…], en:[段落…]}  支持简单 HTML（<code> <strong>）
     bullets  {zh:[…], en:[…]}  可选，要点列表
     link     {href, zh, en}  可选，"查看详情"链接
   页面联动: 首页 Hero 控制台 / 眉标日期 / 日志页 meta 自动读取最新的非 SOON 条目
   ============================================================ */
const UPDATES = [
  {
    date: "2026-12-09",
    type: "UPDATE",
    product: "Fusion CDN",
    short: { zh: "融合 CDN 1.1.3", en: "Fusion CDN 1.1.3" },
    title: { zh: "融合 CDN 1.1.3 版本发布：用户控制台上线「我的账单」，账单支持边缘计算", en: "Fusion CDN 1.1.3: My Bills in the user console, with edge compute billing" },
    body: {
      zh: [
        "<strong class=\"log-lead\">用户控制台上线「我的账单」</strong>按量计费用户可在控制台查看账单列表、详情、资源清单与消费明细，在线支付，并导出 Excel / PDF；账单新增边缘计算计费项（CloudFront Functions、Lambda@Edge），按实际调用次数展示。",
        "<strong class=\"log-lead\">与账单平台全面打通</strong>用户与分配绑定数据每小时自动同步到账单平台，支付状态实时回传；新增 AWS 分配映射管理。同时上线 6 项体验优化与 3 项问题修复。"
      ],
      en: [
        "<strong class=\"log-lead\">My Bills arrives in the user console</strong>pay-as-you-go users can view the bill list, bill details, resource inventory and consumption lines, pay online, and export to Excel / PDF; bills now include edge compute items (CloudFront Functions and Lambda@Edge), shown as actual invocation counts.",
        "<strong class=\"log-lead\">Fully connected to the billing platform</strong>user and distribution bindings sync to the billing platform every hour, payment status flows back in real time, and AWS distribution mapping can be managed in one place. Six improvements and three fixes ship with it."
      ]
    },
    bullets: {
      zh: [
        "新增：用户控制台「我的账单」，支持账单列表、详情、资源清单、消费明细与在线支付，面向按量计费用户",
        "新增：账单支持导出 Excel / PDF",
        "新增：账单支持边缘计算计费项（CloudFront Functions、Lambda@Edge），按原始调用次数展示",
        "新增：用户与分配绑定数据每小时自动同步到账单平台，支付状态回传",
        "新增：AWS 分配映射管理，支持查询、补录、更正归属与变更记录",
        "优化：导出 PDF 体积压缩 80% 以上，导出 Excel 列宽自适应",
        "优化：加速域名列表支持按用户名、分配关键字搜索",
        "优化：流量带宽统计中「回源带宽 / 流量」改称「未命中带宽 / 流量」",
        "优化：账单资源清单新增释放时间；实付金额为 0 时显示「无需支付」",
        "优化：账单详情加载失败时可一键重试",
        "优化：运行异常告警覆盖更多场景，关键操作补充分级日志",
        "修复：已删除的分配与域名查询不到监控数据",
        "修复：域名开启 / 关闭时记录日志报错",
        "修复：AWS 日志投递授权策略累计超出 20KB 限制导致投递失败"
      ],
      en: [
        "New: My Bills in the user console, with the bill list, details, resource inventory, consumption lines and online payment for pay-as-you-go users",
        "New: bills export to Excel / PDF",
        "New: edge compute billing items (CloudFront Functions and Lambda@Edge), shown as raw invocation counts",
        "New: user and distribution bindings sync to the billing platform every hour, with payment status sent back",
        "New: AWS distribution mapping management — search, backfill, ownership correction and change history",
        "Improved: exported PDFs are over 80% smaller, and Excel column widths fit their content",
        "Improved: the acceleration domain list can be searched by username and distribution keyword",
        "Improved: \"origin bandwidth / traffic\" in traffic statistics is renamed \"miss bandwidth / traffic\"",
        "Improved: the bill resource inventory shows the release time, and a zero amount due shows \"No payment needed\"",
        "Improved: a failed bill detail load can be retried in one click",
        "Improved: runtime alerts cover more failure cases, and key operations log at graded levels",
        "Fixed: deleted distributions and domains returned no monitoring data",
        "Fixed: logging failed when a domain was enabled or disabled",
        "Fixed: AWS log delivery failed once the accumulated authorization policy exceeded the 20 KB limit"
      ]
    },
    link: null
  },
  {
    date: "2026-12-09",
    type: "UPDATE",
    product: "Racore Billing",
    short: { zh: "账单系统 1.1.3", en: "Billing 1.1.3" },
    title: { zh: "账单系统 1.1.3：融合 CDN 出账管理上线", en: "Billing System 1.1.3: Fusion CDN billing management is live" },
    body: {
      zh: [
        "<strong class=\"log-lead\">融合 CDN 出账管理上线</strong>计费管理后台新增「融合 CDN / 出账管理」模块，覆盖账单映射、计费配置、月度出账、用户账单、三维对比与告警风控，从用量到账单发布在一个后台完成。",
        "<strong class=\"log-lead\">出账自动化</strong>每天自动释放上月资源，每月 4 日自动发布到期账单，推送失败每 5 分钟自动重试；开放接口支持签名验证、账单透传、三维对比与支付回调。"
      ],
      en: [
        "<strong class=\"log-lead\">Fusion CDN billing management is live</strong>the billing back office gains a Fusion CDN / Billing module covering bill mapping, pricing configuration, monthly billing, customer bills, three-way comparison and alert risk control — from usage to a published bill in one place.",
        "<strong class=\"log-lead\">Automated billing runs</strong>last month's resources are released daily, due bills publish automatically on the 4th of each month, and failed pushes retry every 5 minutes; the open API supports signature verification, bill pass-through, three-way comparison and payment callbacks."
      ]
    },
    bullets: {
      zh: [
        "新增：账单映射，管理分配与渠道 UID 的对应关系、转移记录与资源释放 / 保留",
        "新增：计费配置，支持流量 / 请求 / 特殊计费项、区域与时段价、折扣、税率、币种，草稿与定稿两阶段",
        "新增：月度出账，支持快照、草稿覆盖与人工发布；每月 4 日自动发布到期账单",
        "新增：用户账单，支持列表、详情、消费明细与汇总、成本毛利，导出 Excel / PDF，查看告警与支付状态",
        "新增：三维对比，按分配与计费项对比用量、识别偏差并分析利润",
        "新增：告警与风控，整单九项超量告警、告警重算与通知、规则组，以及调价 / 豁免处置",
        "新增：开放接口，支持签名验证、账单透传、三维对比、支付回调与计费流量",
        "优化：推送失败每 5 分钟自动重试，操作日志保留 180 天后自动清理",
        "优化：金额展示统一为明细 8 位小数、汇总 2 位小数"
      ],
      en: [
        "New: bill mapping for distribution-to-channel UID relationships, transfer history and resource release / retention",
        "New: pricing configuration for traffic, request and special items, regional and time-of-day prices, discounts, tax rates and currencies, with draft and final stages",
        "New: monthly billing with snapshots, draft overwrite and manual publishing; due bills publish automatically on the 4th of each month",
        "New: customer bills with list, details, consumption lines and summaries, cost and gross margin, Excel / PDF export, and alert and payment status",
        "New: three-way comparison of usage by distribution and billing item, with deviation detection and profit analysis",
        "New: alerts and risk control — nine bill-level overage alerts, alert recalculation and notification, rule groups, and price-adjustment / waiver handling",
        "New: an open API with signature verification, bill pass-through, three-way comparison, payment callbacks and billed traffic",
        "Improved: failed pushes retry every 5 minutes, and operation logs are cleaned up after 180 days",
        "Improved: amounts show 8 decimal places on line items and 2 on summaries"
      ]
    },
    link: null
  },
  {
    date: "2026-12-02",
    type: "UPDATE",
    product: "Racore Billing",
    short: { zh: "账单系统更新", en: "Billing update" },
    title: { zh: "账单系统：AWS 账单溢价配置、成本分摊优化，Racore 账单新增财务审核流程", en: "Billing System: AWS bill premium settings, refined cost allocation, and a finance review flow for Racore bills" },
    body: {
      zh: [
        "<strong class=\"log-lead\">AWS 账单新增 AI 产品溢价配置</strong>支持汇总导出总账单各类产品的成本信息，成本分析新增 CMA 查询维度，CSP 分摊公式优化，未被消耗完的 CSP 成本会分摊到购买 Usage 上。",
        "<strong class=\"log-lead\">Racore 账单新增财务审核流程</strong>审核通过后加盖公章，才可发送 Invoice 与付款通知单；Payment Notice 与 Invoice 样式同步优化，账单明细 Excel 导出新增 Region 统计表。微软账单同步上线月汇总排序与告警记录、邮件查询。"
      ],
      en: [
        "<strong class=\"log-lead\">AWS bills now support premium settings for AI products</strong>the consolidated bill export includes a cost summary by product type, cost analysis adds a CMA query dimension, and the CSP allocation formula is refined so unconsumed CSP cost is allocated to the Usage that was purchased.",
        "<strong class=\"log-lead\">Racore bills add a finance review flow</strong>an invoice and payment notice can be sent only after review and the official seal; the Payment Notice and Invoice layouts are polished, and the bill detail Excel export adds a Region summary sheet. Microsoft bills also gain sorting on the monthly summary and alert history with email search."
      ]
    },
    bullets: {
      zh: [
        "AWS：新增 AI 产品溢价配置",
        "AWS：汇总导出的总账单包含各类产品成本汇总信息",
        "AWS：成本分析查询维度新增 CMA",
        "AWS：CSP 分摊公式优化，未消耗完的 CSP 成本分摊到购买 Usage 上",
        "AWS：未标记 CDN 标识的 Payer 统计邮件新增 CMA 信息",
        "微软：月汇总新增排序功能",
        "微软：告警新增告警记录与邮件查询",
        "Racore：Payment Notice 与 Invoice 样式优化",
        "Racore：新增财务审核流程，审核通过后加盖公章，并允许发送 Invoice 与付款通知单",
        "Racore：账单明细 Excel 导出新增 Region 统计表"
      ],
      en: [
        "AWS: premium settings for AI products",
        "AWS: the consolidated bill export carries a cost summary by product type",
        "AWS: CMA added as a cost analysis query dimension",
        "AWS: refined CSP allocation, with unconsumed CSP cost allocated to the purchased Usage",
        "AWS: the statistics email for Payers without a CDN flag now includes CMA",
        "Microsoft: sorting on the monthly summary",
        "Microsoft: alert history and email search for alerts",
        "Racore: Payment Notice and Invoice layouts polished",
        "Racore: a finance review flow; after approval the official seal is applied and the Invoice and payment notice can be sent",
        "Racore: the bill detail Excel export adds a Region summary sheet"
      ]
    },
    link: null
  },
  {
    date: "2026-11-30",
    type: "UPDATE",
    product: "RacoreClaw",
    short: { zh: "RacoreClaw 更新", en: "RacoreClaw update" },
    title: { zh: "RacoreClaw 新版发布：桌面端 v0.5.21 与控制台 v0.0.29", en: "RacoreClaw update: Desktop v0.5.21 and Console v0.0.29" },
    body: {
      zh: [
        "<strong class=\"log-lead\">桌面端 v0.5.21 与控制台 v0.0.29 发布</strong>近两周连接器、权限与网关能力持续升级：云端连接器支持 OAuth 授权并自动返回客户端，新增 Workspace Guard 工作空间文件访问权限，网关支持 openai-responses 协议，并新增 ECharts 图表渲染。",
        "<strong class=\"log-lead\">快速开始</strong>在 <a href=\"https://racoreclaw.verycloud.cn/login\" target=\"_blank\" rel=\"noopener\">服务端</a>登录（支持账号密码或 Authentik 登录），再到<a href=\"https://racoreclaw.verycloud.cn/download\" target=\"_blank\" rel=\"noopener\">下载页</a>获取 macOS（Apple 芯片 / Intel）与 Windows（x64 / ARM64）客户端。"
      ],
      en: [
        "<strong class=\"log-lead\">Desktop v0.5.21 and Console v0.0.29 are out</strong>over the past two weeks connectors, permissions and the gateway kept improving: cloud connectors support OAuth with an automatic return to the client, Workspace Guard controls file access, the gateway supports the openai-responses protocol, and ECharts charts now render in chat.",
        "<strong class=\"log-lead\">Quick start</strong>sign in on the <a href=\"https://racoreclaw.verycloud.cn/login\" target=\"_blank\" rel=\"noopener\">server</a> (username/password or Authentik), then get the client for macOS (Apple silicon / Intel) and Windows (x64 / ARM64) from the <a href=\"https://racoreclaw.verycloud.cn/download\" target=\"_blank\" rel=\"noopener\">download page</a>."
      ]
    },
    bullets: {
      zh: [
        "新增：桌面端云端连接器 OAuth 授权完成后自动返回客户端（deep-link）",
        "新增：桌面端 Workspace Guard 工作空间文件访问权限、远程技能、PAT 连接器令牌绑定",
        "新增：桌面端连接器「Try it」试用流程，全局 UI 视觉刷新，新增 Windows ARM 构建",
        "新增：桌面端 ECharts 图表渲染，支持 openai-responses 协议，通知改为顶部居中",
        "新增：控制台连接器支持用户级 OAuth2 授权，新增托管 Skills 管理",
        "新增：控制台网关新增厂商路由精确转发与计费，模型协议新增 openai-responses",
        "新增：控制台用户管理新增「钱包余额」列与「增加余额」入口",
        "修复：订阅升级误报低于当前等级、Dashboard 积分统计、多个登录与授权回跳问题"
      ],
      en: [
        "New: Desktop cloud-connector OAuth returns to the client automatically (deep link)",
        "New: Desktop Workspace Guard for file access, remote skills and PAT connector token binding",
        "New: Desktop \"Try it\" flow for connectors, a refreshed global UI and a Windows ARM build",
        "New: Desktop ECharts rendering, the openai-responses protocol, and notifications moved to top centre",
        "New: Console user-level OAuth2 for connectors and managed Skills management",
        "New: Console gateway adds exact vendor routing with billing, and the openai-responses model protocol",
        "New: Console wallet balance column and an add-balance action in user management",
        "Fixed: a false \"below current plan\" message on subscription upgrade, Dashboard credit statistics, and several sign-in and authorization return issues"
      ]
    },
    link: { href: "https://racoreclaw.verycloud.cn/changelog", zh: "查看 RacoreClaw 完整更新日志", en: "View the full RacoreClaw changelog" }
  },
  {
    date: "2026-11-13",
    type: "UPDATE",
    product: "Racore Billing",
    short: { zh: "账单系统更新", en: "Billing update" },
    title: { zh: "账单系统：微软账单权限与导出调整，AWS 账单费用概览与 CDN 批量定价优化", en: "Billing System: role-aware Microsoft bill exports, clearer AWS cost overview and bulk CDN pricing" },
    body: {
      zh: [
        "<strong class=\"log-lead\">微软账单按角色裁剪页面与导出</strong>项目管理移除「销售」列，账单明细与月汇总导出字段按角色裁剪，订阅管理新增渠道查询，支持筛选「未配置」。",
        "<strong class=\"log-lead\">AWS 账单 4 项优化</strong>费用概览中的 AI 产品由编码改为具体模型名称，CDN 价格支持批量设置，新增非 CDN 类型 Payer 的 CloudFront 金额告警，工单对接用户标识由用户名改为邮箱。"
      ],
      en: [
        "<strong class=\"log-lead\">Microsoft bills now tailor pages and exports by role</strong>the Sales column is removed from project management, bill detail and monthly summary exports are trimmed per role, and subscription management adds a channel query that can filter for \"not configured\".",
        "<strong class=\"log-lead\">Four AWS bill improvements</strong>AI products in the cost overview show specific model names instead of codes, CDN prices can be set in bulk, CloudFront amount alerts cover non-CDN Payers, and tickets now identify users by email, which each user can update in their profile."
      ]
    },
    bullets: {
      zh: [
        "微软：项目管理移除「销售」列",
        "微软：账单明细、月汇总导出字段按角色裁剪",
        "微软：订阅管理新增渠道查询，支持筛选「未配置」",
        "AWS：费用概览中 AI 产品名称由编码优化为具体模型名称",
        "AWS：CDN 价格新增支持批量设置",
        "AWS：新增非 CDN 类型 Payer 的 CloudFront 金额告警",
        "AWS：工单对接用户标识由用户名改为邮箱，并支持在个人信息中更新自己的邮箱"
      ],
      en: [
        "Microsoft: the Sales column is removed from project management",
        "Microsoft: bill detail and monthly summary exports are trimmed by role",
        "Microsoft: subscription management adds a channel query, with a \"not configured\" filter",
        "AWS: AI products in the cost overview show model names instead of codes",
        "AWS: CDN prices can be set in bulk",
        "AWS: CloudFront amount alerts for non-CDN Payers",
        "AWS: tickets identify users by email instead of username, and users can update their own email in their profile"
      ]
    },
    link: null
  },
  {
    date: "2026-11-04",
    type: "UPDATE",
    product: "AI 网关",
    short: { zh: "AI 网关更新", en: "AI Gateway update" },
    title: { zh: "AI 网关：新增工单浮窗", en: "AI Gateway: a floating ticket widget" },
    body: {
      zh: [
        "<strong class=\"log-lead\">AI 网关新增工单浮窗</strong>使用中遇到问题，可直接在界面内提交工单并跟进处理，无需离开当前工作流。"
      ],
      en: [
        "<strong class=\"log-lead\">The AI Gateway gains a floating ticket widget</strong>raise and follow up a ticket right where you work, without leaving your current flow."
      ]
    },
    bullets: {
      zh: [
        "新增：AI 网关工单浮窗"
      ],
      en: [
        "New: a floating ticket widget in the AI Gateway"
      ]
    },
    link: null
  },
  {
    date: "2026-11-04",
    type: "UPDATE",
    product: "Racoder",
    short: { zh: "Racoder 更新", en: "Racoder update" },
    title: { zh: "Racoder：IDE 新增工单浮窗", en: "Racoder: a floating ticket widget in the IDE" },
    body: {
      zh: [
        "<strong class=\"log-lead\">IDE 新增工单浮窗</strong>使用中遇到问题，可直接在界面内提交工单并跟进处理，无需离开当前工作流。"
      ],
      en: [
        "<strong class=\"log-lead\">The IDE gains a floating ticket widget</strong>raise and follow up a ticket right where you work, without leaving your current flow."
      ]
    },
    bullets: {
      zh: [
        "新增：IDE 内工单浮窗"
      ],
      en: [
        "New: a floating ticket widget in the IDE"
      ]
    },
    link: null
  },
  {
    date: "2026-11-02",
    type: "UPDATE",
    product: "Racore Billing",
    short: { zh: "账单系统更新", en: "Billing update" },
    title: { zh: "账单系统：AI 账单分析与问题反馈通道上线", en: "Billing System: AI bill analysis and an in-app issue feedback channel" },
    body: {
      zh: [
        "<strong class=\"log-lead\">AI 账单分析与问题反馈通道上线</strong>账单页面新增工单浮窗，使用中遇到的账单问题可直接提交反馈，由运营跟进处理，无需切换到其他渠道。"
      ],
      en: [
        "<strong class=\"log-lead\">AI bill analysis and an issue feedback channel are live</strong>a floating ticket widget on billing pages lets you submit bill questions in place and have them followed up by operations, without switching channels."
      ]
    },
    bullets: {
      zh: [
        "新增：AI 账单分析",
        "新增：账单页面工单浮窗，直接提交问题反馈"
      ],
      en: [
        "New: AI bill analysis",
        "New: a floating ticket widget on billing pages for submitting feedback in place"
      ]
    },
    link: null
  },
  {
    date: "2026-10-23",
    type: "UPDATE",
    product: "Fusion CDN",
    short: { zh: "融合 CDN 1.1.2", en: "Fusion CDN 1.1.2" },
    title: { zh: "融合 CDN 1.1.2 版本发布：Cloudflare 渠道全面接入", en: "Fusion CDN 1.1.2: Cloudflare channel support, TLS 1.3 and a new logging stack" },
    body: {
      zh: [
        "<strong class=\"log-lead\">融合 CDN 1.1.2 正式发布</strong>新增 Cloudflare 渠道支持，创建域名时可指定回源协议（HTTP / HTTPS）与回源端口，HTTPS 支持 TLS 1.3；注册审核通过后通过站内信与邮件通知，日志架构全面换代。",
        "<strong class=\"log-lead\">同时上线 5 项体验优化与 4 项问题修复</strong>证书状态自动更新并识别即将过期/已过期，证书访问权限收紧，缓存规则支持批量设置，域名与证书列表页优化（导出可附带标签），平均流量命中率改为按实际流量加权。"
      ],
      en: [
        "<strong class=\"log-lead\">Fusion CDN 1.1.2 is out</strong>full Cloudflare channel support, a configurable origin protocol (HTTP / HTTPS) and origin port at domain creation, TLS 1.3 over HTTPS, signup-review results delivered by in-app message and email, and a completely rebuilt logging architecture.",
        "Five experience improvements and four fixes ship with it: certificate status updates automatically with expiring/expired detection, certificate access control is tightened, cache rules can be set in bulk, the domain and certificate lists are cleaner (domain export can carry tags), and the average cache hit ratio is now weighted by real traffic."
      ]
    },
    bullets: {
      zh: [
        "新增：全面支持 Cloudflare 渠道，与 CloudFront 同台调度",
        "新增：创建域名时可指定回源协议（HTTP / HTTPS）与回源端口",
        "新增：HTTPS 支持 TLS 1.3",
        "新增：注册审核通过后，通过站内信与邮件通知",
        "新增：全面支持全新日志架构",
        "优化：证书状态自动更新，可识别即将过期/已过期，即将过期的证书仍可正常使用，创建域名时仅展示可用证书",
        "优化：加强证书访问权限控制，保障账户数据安全",
        "优化：缓存规则支持批量设置，设置不可修改的请求头/响应头时增加提示",
        "优化：域名、证书列表页优化，导出域名时支持附带标签",
        "优化：平均流量命中率改为按实际流量加权，更准确反映整体缓存效果",
        "修复：文件后缀包含 . 时缓存规则不生效",
        "修复：同一账号可创建同名标签",
        "修复：任务中心按日期筛选时无法查询结束日当天任务",
        "修复：内容包含特殊字符时显示异常或保存失败；工单联系电话改为选填并支持常见号码格式"
      ],
      en: [
        "New: full Cloudflare channel support, dispatched alongside CloudFront",
        "New: configurable origin protocol (HTTP / HTTPS) and origin port at domain creation",
        "New: TLS 1.3 support over HTTPS",
        "New: signup-review results delivered by in-app message and email",
        "New: the rebuilt logging architecture is fully supported",
        "Improved: certificate status updates automatically with expiring/expired detection — an expiring cert still serves, and only usable certs are offered at domain creation",
        "Improved: tighter certificate access control to protect account data",
        "Improved: cache rules can be set in bulk, with a hint when a header cannot be modified",
        "Improved: cleaner domain and certificate lists, and domain export can include tags",
        "Improved: the average cache hit ratio is weighted by real traffic for a truer picture of cache efficiency",
        "Fixed: cache rules failed to apply when a file extension contained a dot",
        "Fixed: the same account could create duplicate tag names",
        "Fixed: the task centre could not query tasks on the end date when filtering by date",
        "Fixed: content with special characters displayed incorrectly or failed to save; the ticket phone number is now optional and accepts common formats"
      ]
    },
    link: { href: "assets/racore-fusioncdn-whitepaper-v1.1.pdf", zh: "下载产品白皮书", en: "Download the whitepaper" }
  },
  {
    date: "2026-10-19",
    type: "LAUNCH",
    product: "Racore Billing",
    short: { zh: "账单系统 v0.1", en: "Billing v0.1" },
    title: { zh: "账单系统：通用出账标准接口 v0.1 对外开放", en: "Billing System: the Universal Billing Standard API v0.1 is open" },
    body: {
      zh: [
        "<strong class=\"log-lead\">通用出账标准接口 v0.1 对外开放</strong>客户同步、对象绑定、用量上传、折扣配置、账单查询与导出、归档推送、金额告警——整套出账能力收敛到一组 REST 接口，第三方平台按 <code>/api/v1/platform/{platformCode}</code> 接入即可跑完从用量到账单的全链路。",
        "<strong class=\"log-lead\">同时上线 5 项体验优化</strong>微软账单明细列表支持订阅 ID 查询、管理租户账单详情页新增归档标识、Usage 配置详情页返回逻辑优化、Usage 配置页面兼容历史还原数据、账单日消费检测告警新增产品维度成本汇总。"
      ],
      en: [
        "<strong class=\"log-lead\">The Billing System now opens the Universal Billing Standard API v0.1</strong>customer sync, resource binding, usage upload, discount configuration, bill query and PDF export, archive and push, amount alerts — the whole billing capability behind one set of REST endpoints, so a third-party platform integrates under <code>/api/v1/platform/{platformCode}</code> and runs the entire usage-to-invoice chain.",
        "Five experience improvements ship with it: bill lines searchable by subscription ID for Microsoft bills, an archived flag on the managed-tenant bill detail page, better back navigation from the Usage configuration detail, restored historical data supported on the Usage configuration page, and a product-level cost breakdown in daily-spend alert emails."
      ]
    },
    bullets: {
      zh: [
        "统一基路径 /api/v1/platform/{platformCode}，Bearer 认证；金额主单位、两位小数，默认 USD",
        "客户与用量对象两级：对象级折扣与告警必须同时带 customerId + resourceId，对象改绑不串客户",
        "用量文件按账期上传（数据文件 + 同名 .down 表示传完），同名重传覆盖不累加",
        "固定出账顺序：明细改价 → 产品折扣 → 统一折扣 → 税 → 应付金额，只影响未发布账单",
        "归档即锁定，推送独立：未配地址或推送失败停在已归档并可重试，状态为 UNPUBLISHED / ARCHIVED / PUBLISHED",
        "金额告警按应付金额触发，推送失败同样写入告警历史；操作记录保留 180 天",
        "同一批优化：账单明细支持订阅 ID 查询、账单详情页归档标识、Usage 配置页返回与历史数据兼容、消费告警新增产品维度成本汇总"
      ],
      en: [
        "One base path, /api/v1/platform/{platformCode}, with Bearer authentication; amounts in major units with two decimals, USD by default",
        "Two tiers — customer and usage resource: object-level discounts and alerts must carry both customerId and resourceId, and rebinding a resource never crosses customers",
        "Usage files upload per billcycle (the data file plus a same-named .down marker signals completion); re-uploading the same name overwrites rather than accumulates",
        "A fixed rating order: line adjustment → product discount → unified discount → tax → amount due, applied only to unpublished bills",
        "Archiving locks the bill while push stays independent — with no endpoint configured or a failed push the bill remains archived and retryable, with states UNPUBLISHED / ARCHIVED / PUBLISHED",
        "Amount alerts trigger on the amount due, and failed pushes are still written to alert history; operation records are retained for 180 days",
        "In the same batch: bill lines searchable by subscription ID, an archived flag on the bill detail page, back navigation and historical-data compatibility on the Usage configuration page, and a product-level cost breakdown in spend alerts"
      ]
    },
    link: null
  },
  {
    date: "2026-09-11",
    type: "LAUNCH",
    product: "RacoreClaw",
    short: { zh: "RacoreClaw", en: "RacoreClaw" },
    title: { zh: "RacoreClaw 桌面智能体客户端发布", en: "RacoreClaw, the agentic desktop client, is live" },
    body: {
      zh: [
        "<strong class=\"log-lead\">RacoreClaw 桌面智能体客户端</strong>把本地与远程的 MCP（Model Context Protocol）服务器统一纳管，用一个对话框完成 CDN、账单、邮件与飞书的日常操作。",
        "支持 stdio、Streamable HTTP 与 SSE 三种传输——导入 JSON 即可添加 MCP 服务，保存后热重载、无需重启；工具调用与结果全程可见。"
      ],
      en: [
        "<strong class=\"log-lead\">RacoreClaw is Racore's agentic desktop client</strong>local and remote MCP (Model Context Protocol) servers managed in one place, so CDN, billing, email and Lark work happens from a single dialogue.",
        "stdio, Streamable HTTP and SSE transports are all supported — import JSON to add a server, hot-reload on save, no restart; every tool call and result stays in plain sight."
      ]
    },
    bullets: {
      zh: [
        "MCP 一站式管理：安装列表、传输方式标注、连接状态与启停开关一目了然",
        "自然语言操作云端：查域名、创建加速域名、看流量带宽与账单，对话即操作",
        "内置 Racore 工具链：racore-cdn / racore-cli / racore-remote-mcp / racore-bill-remote-mcp",
        "工具生态可扩展：邮件、飞书（lark-mcp）、Authentik SSO 等 MCP 服务一键接入",
        "技能 + 定时任务：让智能体按你的工作流自动执行并汇报",
        "桌面端 v0.5.10，多模型接入，Auto 模式按任务智能路由"
      ],
      en: [
        "MCP in one place: installed list, transport badges, connection state and enable/disable toggles",
        "Operate your cloud in natural language — query domains, create acceleration, read traffic and billing",
        "Racore toolchain built in: racore-cdn / racore-cli / racore-remote-mcp / racore-bill-remote-mcp",
        "Extensible tool ecosystem: email, Lark (lark-mcp), Authentik SSO and more",
        "Skills + scheduled tasks let the agent run your workflow on autopilot and report back",
        "Desktop v0.5.10, multi-model, with Auto routing per task"
      ]
    },
    link: { href: "https://racoreclaw.verycloud.cn/download", zh: "获取 RacoreClaw", en: "Get RacoreClaw" }
  },
  {
    date: "2026-09",
    type: "LAUNCH",
    product: "Fusion CDN Platform",
    short: { zh: "融合 CDN 平台", en: "Fusion CDN Platform" },
    title: { zh: "融合 CDN 平台正式发布", en: "Fusion CDN Platform is live" },
    body: {
      zh: [
        "<strong class=\"log-lead\">Racore 融合 CDN 平台正式上线</strong>一站式全球融合内容分发网络管理系统。平台整合 AWS CloudFront、Cloudflare 等全球主流 CDN 厂商资源，结合自研智能调度引擎，为海外业务提供快速、稳定、安全的内容加速，帮助企业规避单一厂商锁定风险。",
        "双轨定价：按量付费 + 流量包（流量包最高可省 30%）。SLA 服务可用性承诺 99.9%，依托全球 3000+ 边缘节点、300+ 城市覆盖。"
      ],
      en: [
        "<strong class=\"log-lead\">Racore Fusion CDN Platform is live</strong>a one-stop global content delivery management system. It unifies resources from leading CDN providers such as AWS CloudFront and Cloudflare behind a proprietary intelligent scheduling engine, giving overseas businesses fast, stable and secure acceleration while removing single-vendor lock-in.",
        "Dual-track pricing: pay-as-you-go + traffic packages (save up to 30%). 99.9% availability SLA, backed by 3000+ edge nodes across 300+ cities worldwide."
      ]
    },
    bullets: {
      zh: [
        "双渠道全面接入：AWS CloudFront + Cloudflare，API 标准化封装，厂商接口异常自动重试并切换备用渠道",
        "自研智能调度：全球 IP 库覆盖率 95%+，支持加权轮询 / 最小延迟 / 最少连接数算法，故障节点秒级隔离切换",
        "全场景加速：通用 / 静态 / 大文件下载 / 视频点播 / 直播（WebRTC 端到端 < 1s）/ 动态加速",
        "统一控制台：域名、证书（支持批量绑定）、刷新预热、任务中心，90 天多维统计与 TOP 分析",
        "全链路账单体系：原始账单拉取、计费出账、告警校验到审核发布，成本透明可核对",
        "企业级安全：SSL/TLS + HSTS、Referer/IP/UA/区域访问控制、防盗链与 HLS/AES 加密"
      ],
      en: [
        "Dual-channel onboarding: AWS CloudFront + Cloudflare behind standardized APIs, with automatic retry and failover to backup channels when a provider degrades",
        "Proprietary intelligent scheduling: 95%+ global IP-geo coverage; weighted round-robin / least-latency / least-connections; sub-second node isolation and failover",
        "Full-scenario acceleration: general / static / large-file download / VOD / live streaming (WebRTC end-to-end < 1s) / dynamic acceleration",
        "One console: domains, certificates (batch binding), purge & prefetch, task center, plus 90-day analytics with TOP domain / URL / Referer / UA drill-downs",
        "End-to-end billing: raw-bill ingestion, rating, alert validation and bill review — fully transparent, verifiable costs",
        "Enterprise security: SSL/TLS + HSTS, Referer/IP/UA/geo access control, hotlink protection, HLS/AES encryption"
      ]
    },
    link: { href: "https://www.racorecloud.com/", zh: "进入平台", en: "Open the platform" }
  },
  {
    date: "2026-09",
    type: "LAUNCH",
    product: "Racore CDN CLI",
    short: { zh: "CDN CLI", en: "CDN CLI" },
    title: { zh: "Racore CDN CLI 发布", en: "Racore CDN CLI is live" },
    body: {
      zh: [
        "<strong class=\"log-lead\">Racore CDN CLI 正式上线</strong>Racore Cloud 官方命令行工具（<code>racore-cli</code>），让人类和 AI Agent 都能在终端里操作 CDN。覆盖域名、缓存、统计、证书、工单、日志六大命令组，提供 60+ 命令与 80+ AI Agent Skills。",
        "原生支持 MCP（Model Context Protocol，基于 JSON-RPC 2.0）：一条 <code>racore-cli serve</code> 即启动 stdio 模式的 MCP Server，可被 Kiro、Amazon Quick Desktop、Claude Desktop 等 AI Agent 直接调用。"
      ],
      en: [
        "<strong class=\"log-lead\">Racore CDN CLI (<code>racore-cli</code>) is live</strong>the official Racore Cloud command-line tool that lets both humans and AI agents run the CDN from a terminal. It spans six command groups (domain, cache, stats, cert, workorder, log) with 60+ commands and 80+ AI Agent Skills.",
        "MCP (Model Context Protocol, JSON-RPC 2.0) is native: a single <code>racore-cli serve</code> starts a stdio MCP server that AI agents such as Kiro, Amazon Quick Desktop and Claude Desktop can call directly."
      ]
    },
    bullets: {
      zh: [
        "完整覆盖 Racore Cloud CDN API：60+ 操作，6 大命令组 domain / cache / stats / cert / workorder / log",
        "MCP 原生：racore-cli serve 启动 stdio MCP Server，AI Agent 直接调用，附 80+ Agent Skills",
        "自动 Token 管理：401 自动重试、过期自动刷新；凭证安全存储于系统钥匙串 / Credential Manager",
        "跨平台：macOS / Linux / Windows 全支持，一条命令安装与更新（racore-cli update）",
        "创建域名自动匹配泛域 SSL 证书；缓存刷新预热、流量统计、TOP 分析、证书与工单一应俱全"
      ],
      en: [
        "Full Racore Cloud CDN API coverage: 60+ operations across six groups — domain / cache / stats / cert / workorder / log",
        "MCP-native: racore-cli serve starts a stdio MCP server AI agents call directly, with 80+ agent skills",
        "Automatic token handling: retry on 401, refresh on expiry; credentials stored in the system keychain / Credential Manager",
        "Cross-platform: macOS / Linux / Windows, install and update with one command (racore-cli update)",
        "Auto-matches wildcard SSL certs on domain creation; cache purge & prefetch, traffic stats, TOP analytics, certs and work orders included"
      ]
    },
    link: { href: "https://portal.racorecloud.com/login", zh: "获取 AccessKey", en: "Get your AccessKey" }
  },
  {
    date: "2026-08",
    type: "LAUNCH",
    product: "Racoder",
    short: { zh: "Racoder IDE", en: "Racoder IDE" },
    title: { zh: "Racoder 智能体 IDE 发布", en: "Racoder, the Agentic IDE, is live" },
    body: {
      zh: [
        "<strong class=\"log-lead\">Racoder 智能体开发工具正式上线</strong>把任务交给自主智能体——它们在你的整个代码库中规划、编写并审查代码，你只需专注于决策。",
        "基于开源 VS Code（vscode-oss）构建，并配套自研云平台统一管理用户、套餐、模型、用量与钱包——一份订阅即可使用多家前沿模型，免费版即可开始，超出套餐额度可按需付费继续使用。"
      ],
      en: [
        "<strong class=\"log-lead\">Racore's first agentic dev tool, Racoder, is live</strong>Delegate tasks to autonomous agents that plan, write, and review code across your whole stack — while you stay in charge of the decisions.",
        "Built on open-source VS Code (vscode-oss) and backed by Racore's own cloud platform that unifies users, plans, models, usage and wallet — one subscription covers frontier models from multiple providers, a free plan gets you started, and pay-as-you-go keeps you going beyond your quota."
      ]
    },
    bullets: {
      zh: [
        "智能体实时编写代码：编辑、重构与测试在同一流程中完成",
        "多智能体并行：同时启动多个任务，自主工作、按序汇报",
        "Agent 可选 Copilot 与 Claude；GPT、Claude、GLM 等多家前沿模型统一接入，Auto 模式智能路由",
        "基于开源 VS Code（vscode-oss）构建，兼容 open-vsx 插件生态",
        "配套云平台：套餐订阅、钱包充值与用量统计，超出额度可按需付费",
        "免费版每月含 200 credits"
      ],
      en: [
        "Agents write code live — edit, refactor and test in one flow",
        "Parallel agents: kick off multiple tasks that work autonomously and report back",
        "Choose Copilot or Claude as your agent; GPT, Claude, GLM and more behind one API, with Auto routing",
        "Built on open-source VS Code (vscode-oss), compatible with the open-vsx plugin ecosystem",
        "Companion cloud platform: plan subscriptions, wallet top-up and usage tracking, with pay-as-you-go beyond your quota",
        "Free plan includes 200 credits / month"
      ]
    },
    link: { href: "https://racoder.verycloud.cn/profile", zh: "进入 Racoder", en: "Open Racoder" }
  },
  {
    date: "TBD",
    type: "SOON",
    product: "",
    short: { zh: "更多产品", en: "Coming soon" },
    title: { zh: "下一个产品，研发中", en: "The next product, in the lab" },
    body: {
      zh: ["Racore 实验室的下一个产品，将在这里率先公布。关注本页，或告诉我们你期待什么。"],
      en: ["The next product from the Racore lab will be announced here first. Follow this page — or tell us what you'd like to see."]
    },
    bullets: null,
    link: null
  }
];

/* 最新的非 SOON 条目（驱动首页控制台、眉标日期与日志页 meta） */
function latestRelease(){
  return UPDATES.find(u => u.type !== "SOON") || UPDATES[0];
}
