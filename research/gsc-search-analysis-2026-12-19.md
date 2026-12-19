# GSC / Bing 搜索数据补录分析（12/12 之后）

日期：2026-12-19（Asia/Shanghai）
用途：补齐 `plans/site-update-plan-2026-12-12.md` 与 `research/gsc-coverage-url-diagnosis-2026-12-13.md` 留下的「12/12 之后数据」缺口。本轮**只读分析 + 归档数据，不改路由、不新建页面、不宣称排名提升**。

## 数据来源与口径（重要）

用户于 12/19 提供 7 份后台导出，分属两个引擎，**周期与维度不同，不作引擎间同口径比较**：

| 引擎 | 文件 | 窗口 | 口径 |
| --- | --- | --- | --- |
| Google Search Console | `aniimo.games-Performance-on-Search-2026-12-19.xlsx` | 12/11–12/17（7 天，Filters: Web text-based / Last 7 days） | 搜索效果：点击、展示、CTR、平均位置 |
| Google Search Console | `aniimo.games-Coverage-2026-12-19.xlsx` | Chart 更新至 12/14 | 索引覆盖：**按原因聚合**，无逐 URL 明细 |
| Bing Webmaster | `aniimo.games_SearchPerformanceOverview_All_2026_12_19.csv` | 12/12–12/17（6 天） | 搜索效果总览 |
| Bing Webmaster | `aniimo.games_KeywordReport_2026_12_19.csv` | 同上 | 查询词 |
| Bing Webmaster | `aniimo.games_PageTrafficReport_2026_12_19.csv` | 同上 | 页面 |
| Bing Webmaster | `aniimo.games_CountryReport_2026_12_19.csv` | 同上 | 国家/地区 |
| Bing Webmaster | `aniimo.games_DeviceReport_2026_12_19.csv` | 同上 | 设备 |

- 中文表头 CSV 为 Bing Webmaster 导出，英文 xlsx 为 GSC 导出；两者 CTR/位置口径不同，分别核算。
- 12/12 基线窗口是 GSC 28 天（11/13–12/10）、Bing 30 天（11/12–12/11）与 Bing 7 天（12/5–12/11），**与本轮 7 天 / 6 天窗口不同**，只能看方向与页面/查询结构，不能做 clicks、impressions  totals 的同比。

## 一、Google Search Console（12/11–12/17，7 天）

### 总量

| 指标 | 本轮 7 天 | 说明 |
| --- | --- | --- |
| 点击 | 1 | 唯一点击来自 `tidehaze isle aniimo location`（位置 10） |
| 展示 | 122 | 日均约 17.4 |
| CTR | 0.82% | 12/12 基线 28 天为 1.0%（UI 取整），窗口不同不可直接比 |
| 平均位置 | 26.5（展示加权） | 12/12 基线 28 天为 54.3；样本小，仅作方向参考 |

逐日：12/11 `0/21`、12/12 `0/13`、12/13 `1/19`、12/14 `0/16`、12/15 `0/23`、12/16 `0/12`、12/17 `0/18`（点击/展示）。

### 查询与页面信号

- **新区域词开始出现**：`tidehaze isle aniimo location` 拿到本窗口唯一点击（位置 10）；`echoback landing aniimo locations`、`aniimo echoes of the sea location`、`blitzwood aniimo locations` 各 1 展示但位置 10 / 14 / 10——Season 2 新区域词刚起步，均属低展示高位置，站点 `/map/` 与四区域页是自然承接点。
- **物种位置词稳定**：`aniimo bubbeep location` 5 展示/位置 5.2、`bubbeep aniimo location` 3/5.67，Bing 侧 `aniimo bubbeep location` 也有 3 展示/5.2；`/aniimo/bubbeep/` GSC 11 展示/位置 7.09。物种详情页已是有效高位入口。
- **低 CTR 页面**：`/topics/aniimo-reddit/` 6 展示/0 点击（位置 21.67）延续 12/12 的 Reddit 低 CTR 观察；首页 31 展示/0 点击/位置 55.06，比 12/12 的 1,077 展示/66.2 已大幅收敛，首页稀释问题不再是主要矛盾。
- **机制页高位**：`/mechanics/twine-abilities/` 8 展示/位置 1.75、`/guides/aniimo-twine-guide/` 7/3.14、`/aniimo/hummin/` 4/1、`/aniimo/glameep/` 2/1.5——Twine 与物种页在高位，无需改动。
- **风险/信任类词**：`aniimo malware`、`aniimo god mode`（7 展示/位置 38.14）需继续由官方来源与独立站身份边界承接，不写未经证实的功能承诺。

## 二、Google 索引覆盖（Coverage，更新至 12/14）

本次导出是**按原因聚合**，没有 12/13 诊断所用的逐 URL drilldown。聚合值如下：

| 类别 | 12/12 基线 | 12/19 导出 | 变化 |
| --- | --- | --- | --- |
| Indexed | 241 | 222 | −19 |
| Not indexed | 583 | 663 | +80 |
| Alternative page with proper canonical | 234 | 212 | −22 |
| Not found (404) | 138 | 141 | +3 |
| Page with redirect | 79 | 96 | +17 |
| Excluded by noindex | 54 | 64 | +10 |
| Crawled – currently not indexed | 71 | 85 | +14 |
| Discovered – currently not indexed | 7 | 65 | +58 |
| Soft 404 | 0 | 0（Passed） | — |

**变化解读（方向性，非逐条结论）**

- Chart 显示 12/8 出现一次跳变（`583/241 → 650/232`），12/12 再跳到 `663/222`，与 12/8 赛季公告、12/12 前后新页面发布时点吻合。**Discovered-not-indexed +58 是最大增量**，符合"新页面已被发现、尚未抓取"的正常延迟，不是路由缺陷。
- 404 仅 +3（138→141），说明 12/13 诊断的结论仍成立：历史 404 已被后续发布消化，残留真实 404（3 个无等价内容的聚合路径 × www/非 www）应保持，**不为消除 404 而虚假重定向或建薄页**。
- canonical 替代 −22、noindex +10、redirect +17 属索引归类波动；correct canonical 与 intentional noindex 不是错误，不做批量"修复"。

**无法补齐的缺口（必须如实标注）**

1. 本次 Coverage 无逐 URL 明细，**96 条 redirect 与 141 条 404 仍无法逐条分类**——12/13 诊断留下的这一缺口未能用本次导出补上。
2. 首页 URL Inspection（12/12 计划 P0-11，1,077 展示/66.2）仍需登录 GSC 后台，本环境无 token 无法执行；本轮首页 7 天仅 31 展示，该历史数字已不代表当前主要矛盾。

## 三、Bing Webmaster（12/12–12/17，6 天）

### 总量

| 指标 | 本轮 6 天 | 12/12 基线（7 天 12/5–11） | 说明 |
| --- | --- | --- | --- |
| 点击 | 24（日均 4.0） | 34（日均 4.86） | 窗口不同，日均略降 |
| 展示 | 972（日均 162） | 约 1.2K（日均 171） | 基本持平 |
| CTR | 2.47% | 2.72% | 略降，同量级 |

设备：Mobile 5 点击/144 展示/3.47%/位置 5.27；Desktop 19/828/2.29%/6.09。移动端 CTR 更高但展示量小，桌面仍是主要展示来源。
国家：US 12 点击/408 展示，ww（未归类）4/287，FR 4/39（10.26% CTR，小样本），BR 1/58。葡语/法语入口维持低量观察。

### 页面（Top 40 合计 599 展示 / 22 点击）

| 页面 | 展示 | 点击 | CTR | 位置 | 判读 |
| --- | --- | --- | --- | --- | --- |
| `/topics/aniimo-reddit/` | 134 | 0 | 0% | 5.57 | 最大展示、零点击，低 CTR 问题持续 |
| `/mechanics/egg-heist-rewards/` | 109 | 10 | 9.17% | 5.41 | 全站最高点击页，收益指引价值确认 |
| `/troubleshooting/aniimo-known-issues/` | 49 | 5 | 10.2% | 6.37 | 高 CTR 故障入口 |
| `/topics/aniimo-system-requirements/` | 49 | 0 | 0% | 5.82 | 高展示零点击，可优化首屏答案 |
| `/troubleshooting/aniimo-server-status/` | 39 | 0 | 0% | 6.15 | 高展示零点击 |
| `/compare/is-aniimo-on-switch/` | 34 | 1 | 2.94% | 6.5 | 平台疑问承接 |

### 查询

- **Egg Heist S2 收藏词群最强**：18 个相关查询合计 24 展示 / 10 点击，多个词位置 1–6（`aniimo egg heist collectibles season 2` 6/2/位置 2；`season 2 egg heist collectibles` 1/2；`aniimo season 2 egg heist collectibles` 位置 1）。这与本轮刚部署的 Egg Heist S2 新地图机制页、AMA 回应页方向一致，**应优先把这两页的内链与首屏答案接到该词群**。（注：个别词 CTR 显示 200% 为 GSC/Bing 展示取整所致，不解读为真实比率。）
- **Reddit 指引词**：`aniimo reddit` 91 展示/0 点击（位置 4.95）、`r aniimo` 21/0、`r/aniimo community` 2/0——展示集中但零点击，与页面侧 `/topics/aniimo-reddit/` 134/0 互为印证，是**本轮最明确的低 CTR 优化目标**。
- **下载/官网/平台疑问**：`aniimo official site` 37/0、`aniimo website` 5/0、`aniimo switch 2` 7/1（14.29%）、`aniimo xbox store` 2/1、`where do i find the link to the aniimo website` 2/1——意图明确、CTR 分化，适合首屏直给官方入口。
- **故障/验证码/信任**：`aniimo server status` 4/0、`aniimo down` 3/0、`aniimo bug report` 3/0（位置 2.33）、`aniimo verification code` 2/1、`aniimo malware` 2/0、`is aniimo ai` 4/0——量小但意图敏感，继续由 Known Issues / Server Status / AI 说明页按来源边界承接。

## 四、结论与下一步

1. **12/12 之后的数据缺口已补齐**：GSC 7 天性能、GSC 聚合覆盖、Bing 6 天四类报告均已归档到本文件，并已同步到站点 `gscLatestObservations`（`verification.js`）与 `gscObservationDate`。
2. **路由层无新缺陷**：404 仅 +3、Soft 404 为 0、discovered-not-indexed +58 属发布后正常延迟；不新增 301、不建薄页、不改 correct canonical / intentional noindex。
3. **明确的可执行目标（按证据强度排序）**：
   - Egg Heist S2 收藏词群（Bing 24 展示/10 点击）——把新地图机制页与 AMA 回应页接入 rewards 页内链与首屏答案。
   - Reddit 低 CTR（`aniimo reddit` 91/0；页面 134/0）——优化 `/topics/aniimo-reddit/` 的 title、meta description 与首屏社区入口，不放长篇流程文字。
   - 高展示零点击页面：`/topics/aniimo-system-requirements/`、`/troubleshooting/aniimo-server-status/`——首屏直给答案 + 来源/核验时间。
   - 新区域词：`tidehaze isle` 等——在 `/map/` 与四区域页承接，坐标仍按证据门槛留白。
4. **逐 URL 缺口已补齐**：96 条 redirect 与 141 条 404 的 drilldown、首页 URL Inspection 均已于 12/19 补录并逐条核验，见 `research/gsc-coverage-url-diagnosis-2026-12-19.md`（237 条：redirect 96/96 归一生效、404 125 已修复、16 条为预期真实 404）。所有缺口现已关闭。
5. 本分析未声称任何排名/CTR 提升，未改动生产页面内容。

## 附：可复现数据

- 原始导出：`/Volumes/Work/Downloads/aniimo.games_*_2026_12_19.csv`、`aniimo.games-Coverage-2026-12-19.xlsx`、`aniimo.games-Performance-on-Search-2026-12-19.xlsx`
- 逐行提取：本轮由表格通道只读提取，未换算原始数值；CTR 原值为小数（如 `0.0526`）。
- 站点展示同步：`data/content/verification.js` 的 `gscLatestObservations`、`data/content/site-meta.js` 的 `gscObservationDate`。
