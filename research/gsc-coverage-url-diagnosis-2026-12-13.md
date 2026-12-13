# GSC 索引覆盖 URL 诊断

日期：2026-12-13（Asia/Shanghai）
用途：响应 `plans/site-update-plan-2026-12-12.md` P0 工程门槛第 10 项——对 GSC 索引异常 URL 逐条映射路由、分类，决定是否重定向/删除。**本诊断只读核验，未改动任何路由、页面或 sitemap。**

## 数据来源与边界（重要）

- 站点当前没有 GSC API token（`.gsc/token.json` 缺失），`gsc-api.mjs` 的 Search Analytics API 不提供索引覆盖的 URL 明细；`gsc-report.mjs` 只读搜索性能 CSV。两者都无法导出 404/crawled-not-indexed URL。
- 因此 URL 明细取自 `~/Downloads` 中最近一次**用户手动导出的 GSC Coverage drilldown**：
  - 404：`aniimo.games-Coverage-Drilldown-2026-11-10.xlsx`（150 URL）
  - Crawled-not-indexed：`...-2026-11-20.xlsx`（14 URL）
  - Discovered-not-indexed：`...-2026-11-20 (1).xlsx`（13 URL）
  - Soft 404：`...-2026-11-20 (2).xlsx`（2 URL）
- **时点差**：导出日为 11/10、11/20，早于计划引用的 12/12 计数（138 404 / 71 crawled / 7 discovered / 79 redirect）。期间站点经历 11/20–12/13 多轮发布，故本明细**不能等同当前 GSC 后台的实时异常清单**。
- 12/12 提到的 79 个 redirect 类别**无对应 drilldown 导出**，本诊断未覆盖；需要用户从 GSC 后台补导 "Page with redirect" 明细才能逐条分类。
- 每个 URL 于 2026-12-13 用 `curl -sL` 实测线上状态（跟随重定向、读 HTTP 码、canonical、title/h1）。逐条原始数据见 `gsc-coverage-url-diagnosis-2026-12-13.csv`。

## 核验结果汇总（179 条 URL 明细）

| 来源类别 | 明细条数 | 现返回 200 | 现返回 404 | 结论 |
| --- | --- | --- | --- | --- |
| Not found (404)，11/10 | 150 | 144 | 6 | 96% 的历史 404 已被后续发布修复 |
| Crawled-not-indexed，11/20 | 14 | 14 | 0 | 页面均有效 |
| Discovered-not-indexed，11/20 | 13 | 13 | 0 | 页面均有效 |
| Soft 404，11/20 | 2 | 2 | 0 | 已返回真实有效页 |
| 合计 | 179 | 173 | 6 | — |

## 分类与处置建议

### A. 仍返回真实 404 的 6 条（3 个唯一路径 × www/非 www）

- `https://aniimo.games/elements/unknown/`
- `https://aniimo.games/stages/official-index/`
- `https://aniimo.games/roles/watchlist/`
- （以上各有一条 `www.` 变体）

性质：无等价内容的聚合/占位路径（"未知元素""官方索引""关注列表"），站点从未发布对应正文。按计划要求 "对无替代的内容返回真实 404"，**当前行为正确，保持现状即可，不要为了消除 404 而虚假重定向或新建薄页**。GSC 会继续把它们列为 404，属预期且无需处理项。

### B. 已恢复的 144 条历史 404

- 主体是 `pt-br/aniimo/<slug>/` 与 `aniimo/<slug>/` 的生物详情页（如 Fragrancier、Bonesky、Infergon、Luminelle、Glynsera、Helmwhelp、Fenrier 等）。
- 实测：绝大多数已 200、self-canonical、有正常 title/H1；其中 `pt-br/aniimo/<slug>/` 与 `www.` 变体多数经 301 归一到 `https://aniimo.games/aniimo/<slug>/`，行为符合预期。
- 处置：**无需改动**。这批是站长日历持续补页后自然消化的历史 404。

### C. Crawled-not-indexed 14 条 / Discovered-not-indexed 13 条 / Soft-404 2 条

- 涉及多语言下载页（es/de/fr `aniimo-descargar` / `aniimo-telecharger` / `aniimo-spiel` 等）、`/compare/`、`/glossary/`、`/terms/`、`/weekly-plan/`、`/pt-br/*` 系列、`/sitemap.xml`、以及旧的 `updates/official-news-tracker/`。
- 实测均返回 200；抽查（`de/aniimo-spiel`、pt-br 详情页、旧 news-tracker）均有正确 canonical/H1，`sitemap.xml` 无 HTML canonical 属正常。
- 这些类别由 Google 抓取预算/质量系统判断，**不是路由错误**。处置：保持页面可达、确认已列入 sitemap、加强内链即可；不建议删除或改写路由来"迎合"该状态。

## 结论

1. P0-10 的核心目标（逐条映射、只做精准处理）已达成：179 条明细中 **无一条需要新增 301 或删除内容**；6 条残留 404 是刻意保持的真实 404。
2. 站点在这一年的持续发布中已自然消化了绝大部分历史索引异常，路由层无待修的技术缺陷。
3. 遗留缺口（需用户补充，无法由本仓库完成）：
   - 从 GSC 后台导出 **12/12 之后的当前 Coverage 明细** 与 **79 条 "Page with redirect" 明细**，复核是否有新出现的异常。
   - 首页 1,077 展示/平均位置 66.2 的单独 URL Inspection（P0-11），同样需要登录 GSC 后台，本环境无 token 无法执行。
4. 本诊断未声称任何排名/CTR 提升，也未改动生产内容。

## 附：可复现命令

```sh
# 明细 Excel 位于 ~/Downloads/aniimo.games-Coverage-*.xlsx（用户手动导出）
# 逐条 HTTP 核验脚本与结果：research/gsc-coverage-url-diagnosis-2026-12-13.csv
# 线上审计（已通过）：npm run check:live
```
