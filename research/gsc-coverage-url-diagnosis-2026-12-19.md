# GSC 索引覆盖 URL 诊断（12/19 补录）

日期：2026-12-19（Asia/Shanghai）
用途：补齐 12/13 诊断与 `research/gsc-search-analysis-2026-12-19.md` 留下的两项缺口——**96 条 Page with redirect、141 条 Not found (404) 的逐 URL 分类**，以及**首页 URL Inspection**。本轮只读核验，未改动任何路由、页面或 sitemap。

## 数据来源与边界

- 用户从 GSC 后台按原因导出两份 drilldown（2026-12-19）：
  - `aniimo.games-Coverage-Drilldown-2026-12-19.xlsx` → `Page with redirect`，96 URL
  - `aniimo.games-Coverage-Drilldown-2026-12-19 (1).xlsx` → `Not found (404)`，141 URL
- 每个 URL 于 2026-12-19 用 `curl -sL` 实测线上状态（跟随重定向、读 HTTP 码、最终 URL、canonical）。逐条原始数据见 `gsc-coverage-url-diagnosis-2026-12-19.csv`。
- 首页 URL Inspection 由用户在已登录 GSC 后台截图提供：显示 **"URL is on Google" / "Page is indexed"**，并已触发 Request Indexing（"Indexing requested"）。
- 边界：GSC 的 "Last crawled" 是 Google 上次抓取时的归类，可能早于当前线上状态；本诊断以**实测当前线上状态**为准，不把历史归类当作现状。

## 核验结果汇总（237 条 URL 明细）

| 来源类别 | 明细条数 | 现返回 200 | 现返回 404 | 结论 |
| --- | --- | --- | --- | --- |
| Page with redirect | 96 | 96 | 0 | 全部归一到非 www 规范域，301 已生效 |
| Not found (404) | 141 | 125 | 16 | 88% 历史 404 已修复；残留 16 条均为预期 404 |
| 合计 | 237 | 221 | 16 | — |

## 分类与处置建议

### A. 96 条 redirect — 全部是预期 301 归一，已生效

- 58 条为 `www.` 变体、2 条为 `http://`，其余为旧路径。
- 实测 **96/96 现返回 200**，最终 URL 全部落在 `https://aniimo.games/`（非 www），canonical 均正确指向最终页。
- 典型：`https://www.aniimo.games/aniimo/leafy/` → `https://aniimo.games/aniimo/leafy/`；`http://aniimo.games/` → `https://aniimo.games/`。
- 处置：**无需改动**。GSC 仍把它们归于 "Page with redirect" 是因抓取时点记录，属预期 canonical 归一，不是缺陷。不要把 234 类 canonical 替代或这批 redirect 当错误修复。

### B. 141 条 404 中已修复的 125 条

- 主体是 `pt-br/aniimo/<slug>/` 与 `aniimo/<slug>/` 生物详情页（44 条 pt-br 路径在内），以及 `pt/aniimo-*` 多语言页、`elements/electric`、`launch-tracker` 等。
- 实测均返回 200、归一到非 www、canonical 正确。
- 处置：**无需改动**，与 12/13 诊断结论一致——站长日历持续补页已消化绝大部分历史 404。

### C. 仍返回真实 404 的 16 条 — 全部预期，保持现状

| 类别 | 条数 | 具体路径 | 判定依据 |
| --- | --- | --- | --- |
| 无等价内容占位 | 6 | `elements/unknown/`、`stages/official-index/`、`roles/watchlist/`（各 www/非 www） | 站点从未发布对应正文，12/13 已确认保持真实 404 |
| 元素/阶段占位 | 4 | `elements/holy/`（www/非 www）、`stages/gamma-stage/`、`stages/lumin-stage/` | 源码与 sitemap 均无对应内容 |
| 内部运营页（noindex） | 6 | `growth/gsc-refresh-plan/`、`growth/query-refresh-watchlist/`、`launch-verification/`（各 www/非 www） | 属 `maintenanceNoindexRoutes`，注释明确"非玩家搜索目的地、不得进入发现入口"，不在 sitemap |

处置：**全部保持真实 404**。不为消除 404 做虚假重定向或新建薄页；内部运营页本就不应对外索引。

## 首页 URL Inspection

- 用户截图（12/19）：`https://aniimo.games/` → **URL is on Google / Page is indexed**，并已 Request Indexing。
- 结论：首页索引状态正常，可出现在搜索结果中。12/12 计划 P0-11 的历史疑问（1,077 展示/位置 66.2）已由本轮索引确认 + 12/19 GSC 7 天首页 31 展示/位置 55.06 收敛，**无需再为首页单独做技术排查**。Request Indexing 后 Google 会重新抓取，但提交多次不会改变排名优先级，不重复提交。

## 结论

1. **12/13 遗留的两项缺口本轮全部补齐**：96 条 redirect 与 141 条 404 已逐条分类，首页 URL Inspection 已确认。
2. **237 条明细中无一条需要新增 301 或删除内容**：redirect 是已生效的规范归一，125 条历史 404 已自然修复，16 条残留 404 是刻意保持的真实 404。
3. 路由层无待修技术缺陷；不做批量重定向、不建薄页、不改 correct canonical / intentional noindex。
4. 本诊断未声称任何排名/CTR 提升，未改动生产内容。

## 附：可复现命令与数据

- 逐条 HTTP 核验结果：`research/gsc-coverage-url-diagnosis-2026-12-19.csv`（237 行，含 http_status / final_url / canonical / classification / action）
- 原始导出：`/Volumes/Work/Downloads/aniimo.games-Coverage-Drilldown-2026-12-19.xlsx`、`aniimo.games-Coverage-Drilldown-2026-12-19 (1).xlsx`
- 首页 URL Inspection：用户截图（12/19，GSC 已登录后台）
- 相关：12/13 诊断 `research/gsc-coverage-url-diagnosis-2026-12-13.md`；分析 `research/gsc-search-analysis-2026-12-19.md`
