# Aniimo 近期情报汇总与站点版本规划

研究日期：2026-12-19（Asia/Shanghai）
窗口：2026-12-10 至 2026-12-19（Season 2 上线后）；与上一份情报报告（2026-10-15）相隔约 9 周，故本报告以 S2 上线后的增量为主。
用途：内容规划与版本范围决策，不代表已实施开发或部署。
站点定位：Aniimo.games 是独立资料/攻略站，不是游戏官网；把官方事实与社区反馈转化为可引用、可核验的攻略内容。

---

## 1. 决策摘要（先看结论）

1. **P0-1｜建 Egg Heist AMA 回应页。** 官方 12/18 发布《Aniimo AMA: Egg Heist Review》（一手、可追溯 Reddit 原帖），逐条回应了社区最大的争议（新地图、刷怪、掉率、保底、掉线损失）。这是本期**证据最强、需求最集中**的增量，应做成"玩家反馈 → 官方回应 → 已确认/计划中"分层页，并明确区分官方承诺与已上线内容。
2. **P0-2｜补齐 Known Issues 到 12/18。** 本地补丁/已知问题记录停在 12/10；官方 12/18 的 Known Issues 页包含 12/11、12/14、12/15、12/16、12/18 的逐日修复与 5 项仍未解决的问题。站点的 `/troubleshooting/aniimo-known-issues/` 与服务器状态页是 GSC 高流量入口，时效缺口直接影响可信度。
3. **P1｜补 S2 当期两大活动的详情页。** Tempestra（鸣海螺，12/18–2027/3/4）与星霜节 Starfrost Wishes（12/18–1/21）本地只有预告，没有机制详情；社区已有获取/坐标/保底需求。
4. **P1｜做 Egg Heist S2 新地图机制页。** 晶矿洞退潮机制是社区分歧最大的话题；用"当前机制 + 官方计划改进（AMA）"分层，不把计划写成已上线。
5. **P2｜承接搜索意图与社区痛点 FAQ。** 首页/Dex 的 title 与首屏答案优化（download / roadmap / patch notes / server status 等导航与时效需求）；掉率/保底/仓检、重置成本、家园负担做"玩家反馈 + 官方回应"结构。**注意：GSC 12/12 后数据用户尚未提供，本轮不凭旧数据大改。**
6. **暂缓**：69 只新 Aniimo 完整导入、精确坐标/掉率数值、roadmap 具体日期承诺——均卡在一手证据门槛，强行补等于编造。

---

## 2. 项目现状与本地数据覆盖

| 项 | 现状 |
| --- | --- |
| 当前补丁口径 | 本地 `currentPatch` = Season 2: Echoes of the Singing Sea, Part I（12/10） |
| 站点更新日期 | `siteLastUpdated = 2026-12-13`；`sourceLastChecked = 2026-11-20`；`gscObservationDate = 2026-12-12` |
| 已覆盖 | S2 上线（12/10）、Tempestra 与星霜节预告（12/18）、Egg Heist S2 规则、装备核心属性、晶片三分法、天赋树、Aniipod Ultra 保底改双 7 点（`season-two.js`、`freshness.js`） |
| **缺口** | 12/11–12/18 逐日补丁细节、12/15 奖章改名、12/18 AMA 回应、5 项未解决已知问题、Tempestra/星霜节机制详情 |
| 上一份情报 | `research/weekly-game-intelligence-2026-10-15.md`（S1 时期），其建议多已落地或过期 |

> 说明：本地数据"已覆盖预告"不等于"覆盖最新状态"。公告页会滚动更新，报告只引用带日期的一手条目，不把旧标签贴到新内容上。

---

## 3. 第一路｜游戏近期更新（官方一手）

### 3.1 时间线

| 日期 | 一手来源 | 已核验内容 | 规划意义 |
| --- | --- | --- | --- |
| 12/10 | [S2 更新公告 100386](https://www.aniimo.com/newslist/detail/100386) | 69 只新 Aniimo、4 个潮音群岛新区域（Sunset Shoals / Tidehaze Isle / Icewind Coast / Frostbound Reaches）、3 章主线、Egg Heist S2、装备核心属性、晶片三类（技能/输出/生存）、天赋树、Aniipod Ultra 保底改"推荐属性先天≥7 点"、500 Glimmer 维护补偿 | 本地已覆盖；无需重做 |
| 12/11–12/18 | [Known Issues & Fixes 100275](https://www.aniimo.com/newslist/detail/100275) | 逐日修复（12/11 二十项、12/14 四项、12/15 五项、12/16 十项、12/18 两项）+ 5 项当前已知问题 | **本地缺口**：需补入状态页 |
| 12/15 | 第三方站 aniimo.kr 摘要 | Songkeeper Stamp → Azure Stamp 改名 | 中等证据（第三方转述），落地前需官网原文核对 |
| 12/18 | [传说伊莫 Tempestra](https://www.aniimo.com/newslist/detail/100386) | 12/18 10:00 开启至 2027/3/4；需 Student I；集 99 个 Echoes of the Sea 造传说立方·Tempestra，再花 49 个/个造必捕立方（保底闪耀+完美先天+赛季效果），上限 10 个 | 本地仅预告，需详情 |
| 12/18 | [星霜节 Starfrost Wishes](https://www.aniimo.com/newslist/detail/100385) | 12/18–1/21（APAC 至 1/21 07:59）；每日轮换寻礼地点、星霜见闻、庆典值、9 关邀约、答题；12/24 起开放邀约与答题 | 本地仅预告，需详情 |
| 12/18 | [Aniimo AMA: Egg Heist Review 100407](https://www.aniimo.com/newslist/detail/100407) | 详见 3.2 | **本期最高价值增量** |

### 3.2 12/18 AMA 逐条承诺（一手，附 Reddit 原帖）

官方就 r/Aniimo 社区 AMA 的高关注问题给出回应，并附 [Reddit 原帖](https://www.reddit.com/r/Aniimo/comments/1yl60un/aniimo_ama_egg_heist/)：

- **高价值掉落共享**：Boss 掉落与未来稀有宝箱将全队共享（回应"合作模式却不能共享 Conch"）。
- **地图优化**：移除阻挡的晶墙、增加宝箱数量以追平 S1 搜刮节奏；赛季后半段新增更小的 Sanctum。
- **掉率保底**：强化 bad-luck protection，但拒绝"固定小时数必出"；星霜节起推出指定藏品活动，并开放往季藏品补缺渠道。
- **降低损失焦虑**：Weekly Rescue（每周一次找回整局损失）、Teammate Rescue（队友拾回你的物品且不能据为己有）、Quick Appeals（bug 导致失败一键申诉）。
- **信息透明**：Talents 页将显示 Luck 对掉率的具体提升；地图 overlay、回船快捷键、新手标识均在考虑/计划中。
- **明确拒绝**：单人自我复活（solo self-revive）不做。
- **模型/地形**：修复 Frostwingel 核心技能入地问题，缩小大型 Aniimo 碰撞体积（12/14 已实施）。

> 全部为**计划/承诺**，官方未给具体上线日期（唯一时间口径是"下一个小版本调整平衡"）。页面须标注"计划中"，不得写成已上线。

---

## 4. 第二路｜用户最近反馈比较的问题

来源：Steam 讨论区/公告评论（可点开原文）、TapTap 伊莫论坛（中文主战场，互动数可见）、巴哈姆特（繁中）、官方 12/18 AMA。以下为定性归纳，非全平台统计。

| 问题 | 可见证据 | 官方是否已回应 |
| --- | --- | --- |
| S2 上线卡顿/崩溃/启动锁死 | Steam 公告评论 12/11–12/17（"stuttering""game won't play anymore"）；TapTap 红米 K70 雪山任务卡死 1 星评价 | 12/11–12/18 多轮修复；仍有 Android Dimensity 7025-Ultra 卡加载未解决 |
| Egg Heist S2 新地图争议（退潮机制、绕路、刷怪刷脸、卡位） | Steam 长帖《Feels like the new Egg Heist maps were designed to nerf Irisalis》（多页）；TapTap"地图又小全是拐角打着打着就卡住" | 12/18 AMA 正面回应（移除晶墙、加宝箱、缩小后续地图） |
| 掉率/保底/"仓检"抱怨 | TapTap 高频："1069 星还没粉蛋""22 次滋养吃保底""从没见过钻石蛋和蔷薇剑" | AMA：强化保底 + 指定藏品活动 + 往季补缺 |
| 掉落被队友抢 / 野排不救人 | TapTap《摸蛋我有一不救》16 赞 109 回复；批评帖 19–21 赞 33–36 回复 | AMA：掉落共享 + 队友救援 + 每周找回 |
| 重置成本高、平衡性 | TapTap "重置要 46 张券""伊莫多但毫无平衡性" | 12/4 Dev Feedback 已将重置费 50 万→20 万信用币 |
| 家园活动换皮/负担 | Steam "are they seriously recycling the exact same event a 3rd time"；TapTap"家园越来越恶心了" | 未见针对性回应 |
| 闪耀色重 roll / 退坑情绪 | Steam 长帖"community has rallied countless times to demand the sparkling hue roll system be changed"；TapTap S2 退坑纪念贴 | 未见针对性回应（AMA 明确 Dazzling/Shadow 无保底变更） |

> 证据边界：均为玩家指控或体感，不代表官方立场或全体共识；"仓检/暗改"无第三方证据支持，页面须并列官方回应，不站队、不放大。

---

## 5. 第三路｜搜索引擎联想词

### 5.1 实见词（有来源，非推测）

| 引擎/来源 | 实见词 | 证据等级 |
| --- | --- | --- |
| Google 相关搜索（10/15 报告实见，本次复核仍为同类需求） | `aniimo update roadmap`、`aniimo roadmap`、`aniimo 1.1 update when`、`aniimo patch notes`、`aniimo next update`、`aniimo maintenance update`、`aniimo server status` | 中（上次快照，非本周新词） |
| 百度/中文搜索结果页（本次） | `伊莫游戏怎么下载`、`伊莫官网`、`伊莫手游和伊莫网页版区别`、`伊莫PC版steam叫什么`、`伊莫英文名` | 中（导航/平台辨识需求，多个结果页复现） |
| 本次 Google 直接抓取 | 被 cookie 同意页拦截，**未取得新联想词** | 无 |

搜索量、周环比、KD、CPC 均 **N/A**：未取得 Google Trends、百度指数或付费词库的时间序列，不填推测数字。**GSC 12/12 后数据用户尚未提供**，本轮不引用旧 GSC 冒充近期。

### 5.2 关键词簇与承接（扩展词为候选，不冒充引擎实见）

| 优先级 | 关键词簇 | 意图 | 承接页面 |
| --- | --- | --- | --- |
| P0 | 扩展：`aniimo egg heist ama`、`egg heist loot rescue`、`egg heist next minor update` | 官方回应、损失找回 | 新增 AMA 回应页 |
| P0 | 实见：`aniimo patch notes`、`aniimo server status`、`aniimo maintenance update` | 排障、版本变化、时效 | Known Issues / Server Status 状态页（补到 12/18） |
| P1 | 扩展：`aniimo tempestra`、`tempestra echoes of the sea`、`鸣海螺 鸣海之音` | 获取方法、保底 | 新增 Tempestra 详情页 |
| P1 | 扩展：`aniimo starfrost festival`、`伊莫 星霜节`、`星霜花` | 活动玩法、奖励 | 新增星霜节活动页 |
| P1 | 实见：`aniimo roadmap`、`aniimo next update`、`aniimo 1.1 update when` | 时间与可信信息 | 更新入口做"已上线/官方计划/未证实"标签，不写无来源日期 |
| P2 | 实见：`伊莫游戏怎么下载`、`伊莫官网`、`伊莫PC版steam叫什么` | 导航、平台辨识 | 复用下载/平台页，明确独立站身份与官方入口 |

GEO / 可引用答案结构：每页首屏先给 2–3 句直接答案，再列日期、区服/平台适用范围、来源与核验日期；"官方事实"与"未来计划"分块，不混写。

---

## 6. 第四路｜社区和社媒热门讨论话题

| 平台 | 代表话题 | 可见热度（客观度量） | 证据等级 |
| --- | --- | --- | --- |
| Reddit r/Aniimo | Egg Heist AMA（12/16，官方 12/18 总结回应）；20 问（AniimoSync 汇集） | 本次仅见二手转述与原帖链接，未取到投票数 | 中（AMA 内容）/ 弱（热度） |
| Steam 社区 | S2 bug/卡顿/崩溃；新地图削弱 Irisalis；家园换皮；闪耀色重 roll；PvP 不平衡 | 官方公告评论数十条按小时排列；单个讨论帖多页（ctp=3） | 强 |
| TapTap 伊莫论坛 | bug 反馈、摸蛋阵容、仓检掉率、S2 退坑、家园负担 | 单帖最高 16 赞/109 回复；批评帖 19–21 赞/33–36 回复 | 强 |
| 巴哈姆特 | S2 更新公告串（含 40+ 修复）、抢蛋 PVE 优缺点整理 | GP 6k（公告串）、GP 4（整理帖） | 强 |
| YouTube | Tempestra 攻略/首发体验、退坑视频 | 仅见发布日期，未取到播放量/评论数 | 弱 |
| B站/微博 | 官方号 S2 首发与实机；官方超话输出 | 微博官方帖多为 0 转发/0–1 评论；无播放量数据 | 弱 |

**检索缺口（如实说明）**：官方 Discord 私域无公开可读数据；贴吧本次未召回（不代表无讨论）；X/Twitter 玩家讨论未取到可核验内容；Reddit 具体线程投票数未取到。本节不是"各平台全量热榜"。

---

## 7. 建议下个站点版本范围

### P0｜先解决时效与可信度

1. **Egg Heist AMA 回应页（新页）**
   - 结构：玩家反馈 → 官方回应 → 已确认/计划中；逐条对应 AMA 的掉落共享、地图优化、保底、损失找回、信息透明。
   - 每条标注来源（[100407](https://www.aniimo.com/newslist/detail/100407) + Reddit 原帖）与核验日期；明确"计划中，无上线日期"。
   - 内链：从 Egg Heist 规则/奖励页、Known Issues 页、Dex 详情页 Next steps 导入。

2. **Known Issues / Server Status 补到 12/18**
   - 补入 12/11、12/14、12/15、12/16、12/18 逐日修复摘要（不逐条照搬 60+ 项，按主题聚合）。
   - 当前 5 项已知问题单列：Prawn Punch Hat 未解锁、任务追踪条卡住/消失、Egg Heist 段位回放显示错误、Companion Mode 脚滑、Android Dimensity 7025-Ultra 卡加载。
   - 更新 `sourceLastChecked` 与页面核验日期，不全局刷 `siteLastUpdated`。

### P1｜补 S2 当期内容与争议机制

3. **Tempestra（鸣海螺）详情页**：99 鸣海之音造立方、49 个/个必捕立方、保底闪耀+完美先天、10 个上限、12/18–3/4 窗口、Student I 门槛；不确定项（每周上限具体数值、特效强度）显式留白。
4. **星霜节 Starfrost Wishes 活动页**：每日轮换地点、星霜见闻、庆典值、9 关邀约、答题、12/24 起开放、三区服结束时间；与"家园赛季 Starfrost Ode"区分，避免混页。
5. **Egg Heist S2 新地图机制页**：晶矿洞退潮机制、Tidal Pearl 祭坛、守卫、新天赋/晶片；配"官方计划改进（AMA）"分块，不写计划为现状。

### P2｜搜索意图与痛点承接（低风险、纯内容）

6. 首页/Dex title 与首屏答案围绕 download / roadmap / patch notes / server status 微调，等 GSC 12/12 后数据到位再定最终措辞。
7. 社区痛点 FAQ（掉率/保底/仓检、重置成本、家园负担）：采用"玩家反馈 + 官方回应"中立结构，不站队、不放大未证实指控。

### 暂缓（证据门槛）

- 69 只新 Aniimo 完整导入：多数无 source-matched 记录，官方公告只给区域级信息。
- 精确捕捉坐标、掉率百分比、数值化最佳配装/收益：官方未发布，需游戏实测或 Wiki 逐形态页。
- Roadmap 具体日期承诺：官方 AMA 只给"下一个小版本"口径，不自行补日期。

### 验收标准

- 时效性：Known Issues 页面内容与 12/18 官方页一致；不再显示 12/10 旧状态为最新。
- 事实边界：AMA 页每条承诺标注"计划中/已确认"；不把计划写成已上线，不把玩家指控写成事实。
- 来源可追溯：新增内容逐条带一手链接与核验日期；区分官方公告、第三方转述、玩家体感。
- 内链与索引：新页进 sitemap 与 Dex/攻略内链；不新建同义薄页、不恢复旧 noindex 页。
- 发布门禁：build、内容核验、内链、SEO、低价值内容检查全绿；`check:live` 通过。

---

## 8. 接下来 7 天的编辑安排（建议，非已创建自动化）

| 时间 | 编辑动作 | 证据门槛 |
| --- | --- | --- |
| 12/19–20 | 建 AMA 回应页；Known Issues 补到 12/18 | 引用 100407 + Reddit 原帖、100275；每条标注核验日期 |
| 12/21–22 | Tempestra 与星霜节详情页 | 官方公告 100386/100385 + 区服窗口；未公布数值留白 |
| 12/23 | Egg Heist S2 新地图机制页 | 官方规则 + AMA 计划分块；不写计划为现状 |
| 12/24 | 复核星霜节邀约/答题开放与后续补丁 | 只接受一手公告；12/24 为官方开放节点 |
| 12/25–26 | 等 GSC 12/12 后数据，定 P2 措辞 | 无数据不凭旧样本大改 title |

---

## 9. 方法与限制

- 官方事实：直接阅读 aniimo.com 公告正文（100386/100385/100407/100275）与 Steam 公告；社媒：直接帖子/视频页为主，搜索摘要与推荐列表为弱证据。
- 搜索覆盖以 Google/Bing 相关搜索线索、百度/中文结果页为主；本次 Google 直接抓取被 cookie 页拦截，未取得新联想词；未取得 Google Trends/百度指数/付费词库时间序列。
- 不采信 Google AI 摘要作为官方公告；网页新发布日期不等于补丁新发布日期；多个第三方转载不等于多条独立一手证据。
- 社区热度多为定性判断（基于可见互动数与出现频次），非精确排名；无播放量/投票数处不填数字。
- 未修改站点实现、未提交/推送、未触发部署；本文件仅为下一轮版本规划的输入。
