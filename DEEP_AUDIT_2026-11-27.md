# Aniimo.games 深度审计

观察日期：2026-11-27，Asia/Shanghai。对象：https://aniimo.games/ ，公开仓库 https://github.com/aieasygames-alt/aniimo-games 。

本轮为只读内容与技术抽样审计，结合同日初步记录，覆盖二十余个站内页面、官方公告、官方 Wiki 详情和 GitHub 文件视图。未修改网站、提交代码或部署。报告中的优化方向与验收条件供下一步讨论，不代表已开始实施。

## 1. 结论

站点已有清晰的栏目骨架、图鉴入口、来源政策和基础工具，值得保留。但核心内容仍大量停留在上线前的规划和占位状态；部分标为 Confirmed 的基础字段与当前官方 Wiki 直接冲突。这比“文章更新不够频繁”更值得优先处理。

最优先的三件事是：核对图鉴的基础事实；恢复官方公告到相关页面的更新链路；让核心攻略真正回答玩家问题。扩大文章数量、翻译更多页面或继续堆搜索词，应排在这些工作之后。

也需要修正“很久完全没更新”的判断：公开 main 最近可见提交是 2026-11-21 08:36 GMT+8，`bab72beedc93e4f3e677d3c9f5475c430fb6c0bf`，标题为 `feat(seo): align GSC search priorities`。这说明最近有仓库维护，但不能据此证明线上数据与攻略已同步更新。线上新闻仍停留在 November 12，许多页脚与 sitemap 日期仍为 November 14。

## 2. 审计方法与边界

- 通过后台 in-app browser 阅读公开页面、DOM 元信息和结构化数据；通过已知官方入口核对公告和图鉴详情。
- `/site-index/`此前提取到223个去重链接；主 sitemap 列136个 URL，补充 sitemap 列123个，二者无重叠，合计259个。它们分别代表索引链接与声明的 URL 清单，不等于完整健康页面数或已收录页面数。
- 采用代表性抽样，不给出全站错误率、重复率或无依据的综合分数。
- 未访问签入的 GSC/Bing 后台，未取得本期流量、查询、索引或转化数据。不能判断已有多少流量损失，或是否发生关键词互抢。
- 未进行游戏客户端实测、全站链接爬取、移动端布局专项测试、HTTP 响应状态扫描、Core Web Vitals 或 Lighthouse 测试。
- 仓库下载未完成，源码只核查了公开文件视图中的部分入口和 `src/seo/runtime.js`；没有运行构建或测试。源码 main 与线上部署版本的对应关系尚未证明。
- 官网宣传页与官方 Wiki 也存在差异。来源冲突必须单独记录，不能把任何单一页面当成所有字段的自动覆盖依据。

## 3. 问题优先级总表

P0：先修复会直接误导玩家、影响核心信任的问题。P1：优先补齐主要任务答案与更新能力。P2：随后修正结构、语义和体验问题。此处 P0 为内容质量优先级，不表示安全事故。

| ID | 优先级 | 问题 | 证据强度 | 影响 |
|---|---|---|---|---|
| A01 | P0 | 图鉴编号、元素、定位及栖息地与官方详情冲突 | 高：直接对照 | 玩家查找、组队与关联导航受到影响 |
| A02 | P0 | Confirmed/Verified 与证据粒度、时间不匹配 | 高：页面可见 | 用户难以辨认事实、推断和过期状态 |
| A03 | P1 | 官方更新未进入新闻、活动及攻略 | 高：公告直接对照 | 错过当前版本信息与限时任务 |
| A04 | P1 | 核心攻略标题承诺超出实际答案 | 高：正文抽查 | 用户到站后仍不能完成任务 |
| A05 | P1 | 编辑计划和搜索词直接进入玩家正文 | 高：多模板可见 | 内容像工作底稿，阅读负担大 |
| A06 | P1 | 来源不可追溯，至少一条真实来源链接失效 | 高：实际访问 | 无法验证关键主张 |
| A07 | P1 | 活动、服务器状态缺少可靠时效边界 | 高：状态与日期可见；实际游戏开关未核实 | 可能引导无效行动 |
| A08 | P1 | FAQ 结构化数据与可见问题不匹配 | 高：DOM读取 | 机器可读内容与正文不一致 |
| A09 | P2 | 多语言正文不完整，法/德语言标注错误 | 高：DOM与源码 | 本地化体验与语言识别受损 |
| A10 | P2 | 同一任务分散到多个薄页面 | 中高：主题与正文对比 | 更新分散、入口选择困难 |
| A11 | P2 | 标题层级与更新时间模型不一致 | 高：DOM与日期 | 文档语义、维护与追踪能力不足 |
| A12 | P2 | 首页过长，当前任务与历史活动混排 | 高：初步浏览 | 玩家难以快速找到主要答案 |

## 4. 关键事实核查

### A01：图鉴基础字段存在实质冲突

| 对象 | 本站当前内容 | 当前官方 Wiki 详情 | 结论 |
|---|---|---|---|
| Celestis | No.005；Holy；Support；Forest of Falling Stars | No.005；Dark；DPS；栖息地包括 Nimbus Fields、The Argent Strait、Echoback Landing、Forest of Falling Stars | 元素、定位明确冲突；本站区域信息不完整 |
| Budclaw | No.024；Grass；DPS；Sea of Flowers | No.023；Rock + Grass；BREAK；列 Zephyrus Landbridge、Nimbus Fields、Berylline Vale、Beast Fang Ridge | 编号、元素、定位、栖息地列表均有差异 |
| Susuta | No.050；Water；Support；Forest of Falling Stars | No.049；Water；BREAK；Echoback Landing | 编号、定位、栖息地明确不同 |

本站详情：

- https://aniimo.games/aniimo/celestis/
- https://aniimo.games/aniimo/budclaw/
- https://aniimo.games/aniimo/susuta/

官方详情（均于2026-11-27观察，页面未见明确发布日期）：

- https://wiki.aniimo.com/item/005/basic-form
- https://wiki.aniimo.com/item/023/basic-form
- https://wiki.aniimo.com/item/049/basic-form

重要的来源冲突：官网宣传首页 https://www.aniimo.com/main 的轮播 DOM 又显示 Budclaw No.027 Earth + Grass、Susuta No.033，而官方 Wiki 分别是023 Rock + Grass、049。Celestis 在官网和 Wiki 都为 Dark。宣传页的 Earth 与 Wiki 的 Rock 也不应在没有说明时静默统一。

官方 Wiki 索引还出现不同区域的同编号记录，例如 Emberpup 与 Reefish 都为001，但详情路径不同；Reefish 路径含区域后缀 `/300301`。因此数据主键不能在未经核对时仅使用图鉴序号。本站将 Coraliz 排为085，与官方当前区域编号的关系也需要专项映射，不能简单理解为所有数字统一偏移。

影响已在工具中可见：Team Builder 可以将 Celestis 加入第一个槽位，但元素统计变成 Holy、角色统计变成 Support。工具交互可用并不意味着输出可靠，基础数据错误已经传播到工具展示。这里只验证单次选择与统计，没有完成六槽、分享与持久化全流程测试。

**验收条件**：建立物种、区域、形态与官方详情 URL 的稳定映射；逐字段记录来源、版本和核对日期；先核对这三个样本及其上下游，再对其余记录进行同规则检查。图鉴、区域、比较和组队结果应一致更新；保留官方来源间的冲突记录。不能仅修改文案标签掩盖错误。

### A02、A06：可信标签与来源链脱节

Celestis、Budclaw、Susuta 页都有 Confirmed 和 Last checked 2026-11-20，但部分关键字段与本次官方详情冲突。页面的“官方或游戏内验证”整体说明无法证明每个字段已验证。

Coraliz 页真实 Visit source 指向 https://wiki.aniimo.com/Database ，此前同日访问显示官方404页面。Budclaw/Susuta 的来源指向 Wiki 首页，虽可访问，仍需用户重新查找具体条目。不能据这一条坏链接断言所有来源失效。

更值得注意的是，当前官方 Wiki 已有 Celestis 的属性、具体技能、技能消耗和威力、特性及栖息地。本站 Abilities 仍主要是生态描述与按角色套用的通用建议。“等待官方或实测”的理由需要逐字段更新，不能覆盖已经存在的一手资料。

**验收条件**：Confirmed 对应明确字段与直达证据；编辑建议另标；未知项说明具体缺口。真实来源 URL 可打开并支持相关主张。核对日期代表真实检查，修改日期代表内容变更，两者分开维护。

### A03：更新缺口已经有可直接引用的官方证据

站点 https://aniimo.games/updates/official-news/ 最新仍为 November 12，主要引用100298。官方已发布：

| 一手来源 | 发布日期 | 已确认的信息 | 应关联的内容 |
|---|---|---|---|
| https://www.aniimo.com/newslist/detail/100312 | 2026-11-23 | November 26 更新公告 | 新闻、活动、地图、进度、家园、状态 |
| https://www.aniimo.com/newslist/detail/100342 | 2026-11-27 | Season 2 于12月10日开始；新版本预注册11/27至12/10 14:00 UTC+8 | 新闻、版本、奖励与预注册入口 |

11月26日公告中已经可用于补充的具体事实包括：

- Whisperwake Isles 主线门槛降为 Lv.50 + Wayfarer III，并要求完成 Breezy Plains 的 A New Journey。
- Tideblossom Coast 52–57、Crescent Bay 50–55、Rosy Mirelands 56–58、Wildwater Gorge 57–59、Cloudreach Falls 58–60。
- 家园最大 RV 模型 Lv.16 解锁；雨会自动浇水。
- Fantasy Resonance：更新后至12/17 03:59，各服务器对应时区，Student I。
- Annual Carnival：11/27 14:00至12/01 12:00，各服务器对应时区，Student I；公告列免费礼包领取入口 Shop > Pack。
- Return to Idyll：Student I、连续离线至少14天、距上次激活至少42天等条件。

这些是公告陈述，不是本次实测的游戏状态。公告含地区时间、等级、任务等前置条件，摘录时不能删掉必要边界。Starlight Echoes 是消费累计奖励，不能当免费兑换码；旧全球上线预注册与本次新版本预注册应明确区分。

**验收条件**：每条公告形成“发布时间→生效/截止时间→影响页面→修订状态”的记录；更新新闻的同时核查相关活动、地图与攻略。仅有新闻摘要更新不算完成。

## 5. 玩家任务与内容深度

### A04：页面更像待完成清单

| 页面 | 玩家期望 | 实际抽查内容 | 缺少的有效答案 |
|---|---|---|---|
| `/aniimo-first-hour-guide/` | 开局一小时怎么走 | 更新、账号、奖励、来源检查清单 | 阶段目标、操作步骤、任务顺序、关键截图 |
| `/guides/aniimo-homeland-guide/` | 家园如何安排 | 目标、生产链、存储与岗位的通用建议 | 解锁条件、具体布局、工人搭配、配方与产量证据 |
| `/aniimo-best-settings/` | 哪些设置该怎么调 | 要测试哪些项目的计划 | 指定设备/版本的设置值、性能与画质取舍 |
| `/aniimo-tier-list/` | 当前版本如何选 | 明确声明 pre-launch watchlist，列通用角色描述 | 当前版本分场景选择及证据 |
| 图鉴详情 | 去哪抓、怎么进化、有什么技能 | 大区、进化名字、通用角色建议反复出现 | 可执行路线、条件、具体技能与验证边界 |
| `/map/` | 定位目标并规划路线 | 六区导览、社区地图链接、待补内容 | 目标定位与链接有效性证明、版本覆盖说明 |

Tier list 的谨慎声明值得保留，不能要求没有实测就编造排名。但应调整标题、入口和索引策略，使页面实际交付与承诺一致。Best Settings 页面甚至插入“Useful Aniimo To Compare”，与设置任务关联很弱。

**验收条件**：每个核心页面先定义一个玩家任务；正文应提供完成任务所需的步骤、条件、结果和证据。缺失时诚实缩小承诺，不能用重复模块补长度。涉及强弱、效率、性能的结论须有版本与测试方法。

### A05、A12：编辑底稿进入正文，首页信息负担过重

图鉴出现 Query pattern、Snippet focus、Detail plan、confirmed search demand；新闻 tracker 出现 Next content action、Source policy；首页出现 GSC、IndexNow 与后续计划。它们属于维护资料，应与玩家答案区分。

首页同时承载完整数据库、支持问题、下载、FAQ和多个重复入口，且仍显著展示 October 12–19 的历史活动。即使历史内容准确，也不应占据与当前可执行任务同等的显著位置。

**验收条件**：玩家正文不含编辑任务、关键词计划和未完成工作项；首页优先展示当前版本、主要任务与近期有效信息；历史活动有明显结束标识并进入归档。内容简化后仍保留有用导航与证据链接。

## 6. 时效与状态

### A07：实时措辞缺少实时证据

https://aniimo.games/troubleshooting/aniimo-server-status/ 同页出现 Watchlist 与 Verified，Last checked 为11月20日，却用 Current state 描述没有确认全服故障。本次观察已晚七天。这只能作为上次检查记录，不足以证明11月27日实时状态。

https://aniimo.games/events/ 中 Holo-Battle 与 Egg Heist PvP Test 都写周四04:00到周一03:59 UTC+8，却分别显示 Active 与 Closed this week。观察日为周五。已确认的是页面状态呈现不一致，尚不能认定游戏里哪项实际开放，可能存在额外轮换条件。

`/codes/active/` 明确说“本站尚未确认公开兑换码”，这一限定合理；但正文大量混入旧预注册与里程碑奖励，没有同等清楚地交代本日领取资格。不能据本站没有记录而断言全网没有兑换码。

**验收条件**：活动以开始、结束、时区、资格、来源作为结构化字段；清楚区分公告、计算状态与客户端实测状态。服务器状态展示检查时间和来源，过期后自动转为未知/待核实。历史奖励和当前可领取奖励分开。

## 7. 技术、SEO 与本地化

### A08：FAQ JSON-LD 与正文脱节

`/codes/active/` 可见FAQ为“是否有官方兑换码”“预注册奖励是什么”。DOM中的 FAQPage 却列 What is Aniimo?、When does Aniimo launch?、What is Twine in Aniimo?。这属于已确认的不匹配，不需要流量数据即可修正。不能据此直接宣称已被搜索引擎处罚。

**验收条件**：结构化 FAQ 从本页可见问题和答案生成；没有对应正文时不输出。Article 的日期也需对应真实内容记录。

### A09：法语、德语页面被标为英语

| 页面 | html lang | hreflang 观察 | 正文观察 |
|---|---|---|---|
| `/fr/aniimo-date-de-sortie/` | en | en、重复en、x-default，均指自身；无fr | 部分法语，大量英文公共模块 |
| `/de/wann-kommt-aniimo/` | en | en、x-default指自身；无de | 部分德语，大量英文公共模块 |
| `/pt-br/aniimo/` | 本轮未重新提取属性 | 未据初步浏览判定标签 | 已确认大量英文模块残留 |

根因线索得到源码支持：https://github.com/aieasygames-alt/aniimo-games/blob/main/src/seo/runtime.js 中 `document.documentElement.lang` 只将 pt-BR 单独处理，其余写 en；hreflang 逻辑同样只专门支持 pt-BR。法语页重复 en 的具体来源仍需结合预渲染代码检查，不能仅凭此文件定因。

**验收条件**：按真实语言设置 lang；只给确有等价译文的页面设置正确、互相对应的 hreflang；翻译导航、证据、反馈和核心正文；服务端预渲染与客户端结果一致。

### A10：主题重复与内容边界不清

`/platforms/steam/` 与 `/download/steam/` 都服务Steam下载；前者已有部分要求与账号提示，后者仍主要是通用下载清单并展示所有平台。两者均 index,follow、各自canonical，不能仅靠canonical解决内容边界问题。指南中心也有多个 Twine/新手/进化入口，需按任务重新梳理。

**验收条件**：先列出每组页面的独立任务与独有信息；有独立价值则明确分工，否则在核对流量、链接和索引后决定合并/重定向。此次不预先批量删除或 noindex，也不把潜在主题重叠描述为已发生流量互抢。

### A11：语义与日期

本轮结构化元信息样本中，兑换码active、tier list、best settings、Steam下载、Steam平台、法语与德语日期页均无H1；Budclaw、Susuta和Team Builder有H1。此前新闻 tracker 的主标题为H2。缺H1是文档层级问题，不能夸大为收录失败的充分原因。

两份 sitemap 共259条记录，观察到的 lastmod 均为2026-11-14；页面却出现 Last checked 11/20、排名证据 Updated 11/18、页脚11/14等不同日期。差异本身不证明日期造假，但目前缺乏清楚的语义解释与逐页变更追踪。`runtime.js` 使用全站 `siteLastUpdated` 设置 dateModified，为统一日期机制提供源码线索。

**验收条件**：每页有明确主标题与合理层级；内容修改、证据核对、构建时间分别维护；sitemap lastmod 反映对应页面的实质变更，不用构建时间批量刷新假装更新。

### 已确认正常或尚不能下结论的部分

- robots.txt 可读，一般 User-agent 允许抓取，并声明两份 sitemap；有部分特定机器人被禁止。未发现据此阻止全部通用搜索抓取的证据。
- 上述10个不同URL的元信息样本都有对应自身的canonical、index,follow；观察当时未发现已加载图片自然宽度为0。此结果不是全站图片健康检查，也不评价懒加载和网络失败情况。
- Team Builder 基本选择与统计会响应；数据准确性另见A01。
- 未核验未知路径HTTP状态、静态HTML与水合后内容一致性、真实搜索收录、社区地图参数是否生效和移动布局。不要将这些未测项目写成已确认缺陷。

## 8. 下一步讨论的依据

建议按依赖顺序讨论范围，而不是立即全面改站：

1. **事实底座**：图鉴来源映射、三项样本及同源字段全量核对、可信标签与来源直链。没有这一步，组队、比较、区域和推荐都可能放大错误。
2. **当前版本与高时效页面**：公告、活动、状态、奖励及关联攻略，明确过期处理与更新责任。
3. **少量核心页面做深**：先选择真正服务玩家的图鉴路线、新手或家园样板，再据验收标准决定推广；需要实测的内容单独列采证需求。
4. **共用模板修正**：清理编辑字段、FAQ JSON-LD、语言标签、标题与日期机制。
5. **结构和增长**：结合最新GSC/Bing数据决定页面合并、首页调整与多语言投入，不以页面数量作为质量目标。

开始实施前真正需要决定的，是优先服务什么玩家任务、可否获得客户端实测素材、谁维护时效信息，以及第一批修复页面的范围。本次审计已能支持这些讨论，无需先扩建更多栏目。

## 9. 抽样与证据目录

以下站内URL均以 https://aniimo.games 为前缀；详细初步观察另见同目录 `SITE_REVIEW_2026-11-27.md`。

| 样本 | 检查重点 |
|---|---|
| `/` | 首页结构、历史活动、编辑字段 |
| `/aniimo/coraliz/` | 标题兑现、来源链接、重复内容 |
| `/aniimo/celestis/` | 元素定位、技能与证据 |
| `/aniimo/budclaw/` | 编号、元素、定位、栖息地、元信息 |
| `/aniimo/susuta/` | 编号、定位、栖息地、元信息 |
| `/map/` | 地图定位能力与区域覆盖 |
| `/guides/` | 指南栏目与近似任务入口 |
| `/aniimo-first-hour-guide/` | 新手流程可执行性 |
| `/guides/aniimo-homeland-guide/` | 家园具体信息 |
| `/events/` | 时间、资格、状态与归档 |
| `/troubleshooting/aniimo-server-status/` | 实时措辞、核对日期与标签 |
| `/editorial-policy/` | 声明的采证标准 |
| `/source-archive/` | 来源追溯；未完成视觉专项验证 |
| `/pt-br/aniimo/` | 翻译完整度 |
| `/site-index/` | 栏目与链接盘点 |
| `/updates/official-news/` | 官方更新覆盖与编辑工作流 |
| `/codes/active/` | 兑换码与奖励边界、FAQ JSON-LD |
| `/aniimo-tier-list/` | 上线前占位、版本与排名证据 |
| `/aniimo-best-settings/` | 是否提供设置答案 |
| `/download/steam/` | 下载入口与通用模板 |
| `/platforms/steam/` | 主题分工与来源 |
| `/fr/aniimo-date-de-sortie/` | 正文语言、lang、hreflang |
| `/de/wann-kommt-aniimo/` | 正文语言、lang、hreflang |
| `/team-builder/` | 单次选择、覆盖统计与基础数据传播 |
| `/robots.txt`、`/sitemap.xml`、`/sitemap-supplemental.xml` | 抓取声明与URL清单 |

其他一手来源：

- https://www.aniimo.com/newslist/detail/100115 ，2026-09-16发布，同日初步核验；确认历史上线公告，不代表当前实时平台状态。
- https://www.aniimo.com/newslist/detail/100312 ，2026-11-23发布，2026-11-27观察。
- https://www.aniimo.com/newslist/detail/100342 ，2026-11-27发布及观察。
- https://www.aniimo.com/main ，2026-11-27观察；宣传轮播与新闻列表。
- https://wiki.aniimo.com/ ，2026-11-27观察；当前索引、区域与形态入口。
- https://wiki.aniimo.com/item/005/basic-form 、https://wiki.aniimo.com/item/023/basic-form 、https://wiki.aniimo.com/item/049/basic-form ，2026-11-27观察；物种详情，无明确发布日期。
- https://github.com/aieasygames-alt/aniimo-games ，2026-11-27观察；main最近可见提交与文件日期，仅证明仓库视图。
- https://github.com/aieasygames-alt/aniimo-games/blob/main/src/seo/runtime.js ，2026-11-27观察；语言、hreflang与全站更新时间实现。
