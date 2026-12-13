# Aniimo.games SEO 流量止跌与 AdSense 过审 4 步总方案

制定日期：2026-12-13（Asia/Shanghai）  
目标：扭转 Google 自然搜索点击下滑（28 天从 53 → 36 → 16 点击、平均排名 20.4 → 54.3、`Crawled - currently not indexed` 增至 71 条），建立原创实机内容护城河，达到可持续获量与 AdSense 审核标准。

---

## 核心诊断结论

1. **竞争与体验断层**：竞品（`aniimotools.dev`、`aniimoguide.com`、Pro Game Guides、PocketGamer）提供实机截图、可用兑换码、分级 Tier List 与家园蓝图码区分；本站此前 142/318 页含 ≥5 处否定式免责套话、71/120 图鉴缺图，导致玩家跳出率偏高。
2. **索引膨胀（Index Bloat）**：低权重阶段放出 318 个可索引页，含 33 个半英文多语言页、8 个单术语薄页、2 个重复分类页（`/stages/unverified/`、`/status/confirmed/`）及 41 个无图无攻略纯搬运图鉴页。
3. **首页意图失焦与互抢**：首页 `<title>` 与 `<h1>` 同时塞入 Server Status / Known Issues / Download / Database，导致 1,077 次展示卡在 66.2 名，与排障/下载内页互抢。
4. **短 Meta 与高频震荡**：47 页 `meta description < 120` 字符（对应 Bing 26 页警告）；两周 20+ 次连续改版造成持续重评估抖动。

---

## 四步执行路线图

### 第一步：整站瘦身、首页聚焦、去免责腔与短 Meta 修复（已完成 · 提交 `4540cf9`）
- **索引收敛**：将 84 个低价值/重复/未索引噪音页移出双 Sitemap（可索引页 `318 → 234`，主 Sitemap `139 → 127`）并统一加 `meta robots=noindex,follow` + `X-Robots-Tag: noindex, follow`（仍保留 HTTP 200 供站内 Dex/工具正常访问）：
  - 2 个重复分类页：`/stages/unverified/`、`/status/confirmed/`
  - 8 个单术语 `/glossary/*` 薄页（保留 `/glossary/` 总表）
  - 6 个过时/非核心水词页：`/topics/aniimo-beta/`、`/launch/aniimo-launch-countdown/`、`/compare/aniimo-developer/`、`/compare/aniimo-price/`、`/media/aniimo-trailer-breakdown/`、`/media/aniimo-wallpaper/`
  - 29 个次级多语言页（保留 4 个 V6 语种主入口，其余 `pt-br`/`fr`/`de`/`es` 及 7 个葡语图鉴移出索引）
  - 41 个无图、无深度攻略的纯 Wiki 搬运图鉴页（保留 79 个有图/有深度攻略/高信号图鉴独立收录）
- **首页定位聚焦**：`<title>` 与 `<h1>` 聚焦 `Season 2 Guide, Codes & Creature Database`，Hero 主按钮改为 `Active Redeem Codes / Browse Aniimo Dex / Builds & Tier Guide / Map & Regions`（不再在首屏标题与 `/troubleshooting/aniimo-server-status/` 互抢）。
- **竞品级 `/codes/` 升级**：补齐 12 月报道兑换码（`aniimoseason2`、`ANIIMOGIFT`、`Aniimo2026`、`aniimofreetoplay`、`aniimowelcome`）、*Chasing the Clouds* 兑换步骤，并借鉴 `aniimotools.dev` / `aniimoguide.com` 增加 **Gift Codes vs. Homeland Blueprint & Combo Codes** 区分模块。
- **全站短 Meta 修复**：全部可发现路由 `meta description` 补齐至 `≥ 120` 字符（短描述页 `47 → 0`），消除 Bing 26 页短描述警告。
- **清理免责模板堆砌**：精简 `reviewed-aniimo.js` 重复的未核实免责措辞（含 ≥5 处否定表述页面 `142 → 75`），保留页底单一清晰来源范围说明。

### 第二步：免试玩版原创交互工具 + 原创 SVG 信息图 + Season 2 多源交叉深化（已完成 · 严守 21 天结构稳定纪律）
- **严格遵守 21 天稳定纪律**：**0 新增/修改 URL、0 核心页 Title/H1 改动、0 Sitemap 变动（保持 127 主 Sitemap / 234 可索引页）**，全部升级原地落在 6 个高意图主页面中，且所有工具与 SVG 图表均通过 React SSR 完整预渲染进静态 HTML：
  1. **`/team-builder/` & `/aniimo-elements/`**：上线原创 **9 属性克制计算器与 9×9 可视化矩阵**（支持单/双属性 `2.56×` / `1.6×` / `1.0×` / `0.625×` / `0.39×` 与 Dark 对 Dark `1.0×` 规则，可直接按站内图鉴宠物测试）；`/team-builder/` 同步升级 **实时阵容攻防雷达（Team Synergy Panel）**、一键 Season 2 预设阵容与智能补盲推荐。
  2. **`/evolution/` & `/guides/aniimo-season-2/`**：嵌入原创 **Season 2 Malangel → Frostwingel / Malevsera 分支进化 + Tempestra（12 月 18 日活动）解锁路径 SVG 流程图**，清晰区分 Frostwingel（Lv.62 + Freeze Stone + Frostwingel Soul）与 Malevsera（546 BST / 106 Break）培养决策。
  3. **`/guides/aniimo-homeland-guide/`**：嵌入原创 **RV Lv.23–25 升级路线 SVG 时间轴**（48/49/50 工人上限、关键设施解锁、RV 25 成本与高收益产线）+ 本地保存的 **Season 2 家园交互式进度清单**。
  4. **`/aniimo-tier-list/`**：在保留原有官方证据排序的前提下，新增独立标注来源的 **Season 2 社区强度共识快照（Dec 2026）**（Stellarys、Fenmane、Frostwingel、Malevsera、Tromber、Luminelle & Piopiota），直连图鉴与 Team Builder。

### 第三步：结构稳定养权 21 天（2026-12-13 起至 2027-01-03）+ 社区干货获取自然外链
- 核心 URL、标题、Sitemap 范围与 `noindex` 规则保持稳定至少 21 天，不频繁全站刷 IndexNow。
- 在 `r/Aniimo` 与官方 Discord 分享本站原创 **Team Builder / 9-Element Counter Calculator**、**RV 23–25 Checklist** 与 **Malangel Evolution Flowchart**，换取真实玩家回访与自然外链。
- 2–3 周后从 GSC 复核 `Crawled - currently not indexed`（当前 71）回落趋势与首页排名恢复情况。

### 第四步：AdSense 复审触发门槛
1. GSC `Crawled - currently not indexed` 明显回落，索引结构干净；
2. 互动工具、SVG 信息图与 Season 2 深度页面获得稳定抓取与用户停留；
3. Google + Bing 日均自然访问止跌企稳（目标 50–100+ UV/日）；
4. AdSense 后台已启用 Google 认证 CMP，且确认域名/衍生创作授权与素材版权预案。
