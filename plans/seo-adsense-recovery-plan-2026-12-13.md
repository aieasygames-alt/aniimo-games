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

### 第一步：整站瘦身、首页聚焦、去免责腔与短 Meta 修复（本轮执行）
- **索引收敛**：将 87 个低价值/重复/未索引噪音页移出双 Sitemap 并统一加 `meta robots=noindex,follow` + `X-Robots-Tag: noindex, follow`（仍保留 HTTP 200 供站内 Dex/工具正常访问）：
  - 2 个重复分类页：`/stages/unverified/`、`/status/confirmed/`
  - 8 个单术语 `/glossary/*` 薄页（保留 `/glossary/` 总表）
  - 6 个过时/非核心水词页：`/topics/aniimo-beta/`、`/launch/aniimo-launch-countdown/`、`/compare/aniimo-developer/`、`/compare/aniimo-price/`、`/media/aniimo-trailer-breakdown/`、`/media/aniimo-wallpaper/`
  - 29 个次级多语言页（保留 4 个 V6 语种主入口，其余 `pt-br`/`fr`/`de`/`es` 及 7 个葡语图鉴移出索引）
  - 41 个无图、无深度攻略的纯 Wiki 搬运图鉴页（保留 79 个有图/有深度攻略/高信号图鉴独立收录）
- **首页定位聚焦**：`<title>` 与 `<h1>` 聚焦 `Season 2 Guide, Codes & Creature Database`，Hero 主按钮改为 `Active Redeem Codes / Browse Aniimo Dex / Builds & Tier Guide / Map & Regions`（不再在首屏标题与 `/troubleshooting/aniimo-server-status/` 互抢）。
- **竞品级 `/codes/` 升级**：补齐 12 月报道兑换码（`aniimoseason2`、`ANIIMOGIFT`、`Aniimo2026`、`aniimofreetoplay`、`aniimowelcome`）、*Chasing the Clouds* 兑换步骤，并借鉴 `aniimotools.dev` / `aniimoguide.com` 增加 **Gift Codes vs. Homeland Blueprint & Combo Codes** 区分模块。
- **全站短 Meta 修复**：全部可发现路由 `meta description` 补齐至 `≥ 120` 字符，消除 Bing 26 页短描述警告。
- **清理免责模板堆砌**：精简 `reviewed-aniimo.js` 重复的未核实免责措辞，保留页底单一清晰来源范围说明。

### 第二步：10–15 篇实机原创深度图文攻略（需玩家实机截图与实测）
1. 实测版 `/codes/`（附带时间戳的游戏内兑换成功截图，标注 `Tested Working`）
2. Tempestra 传说获取全流程图文（Tempestra Aniipod 合成、Rift Realm 机制与打法）
3. Malangel → Frostwingel / Malevsera 分支进化图文（Lv.62 + Freeze Stone + Frostwingel Soul）
4. Season 2 新区 4 图实拍路线（Sunset Shoals、Tidehaze Isle、Icewind Coast、Frostbound Reaches）
5. Season 2 低维护家园 RV Lv.23–25 实拍布局（回应 Reddit RV 微操痛点）
6. 基于实测的 Season 2 角色强度榜（Tier List）与 Egg Heist 实战配队

### 第三步：静默养权 21 天 + 社区干货获取自然外链
- 第一步上线后保持核心 URL、标题与结构稳定至少 21 天，不频繁全站刷 IndexNow（仅推实质更新页）。
- 在 `r/Aniimo` 与官方 Discord 分享原创实测图文/家园布局/装备计算工具，换取首批真实访问与自然外链。
- 从 GSC 后台补导最新 79 条 redirect 明细与首页 URL Inspection 核查。

### 第四步：AdSense 复审触发门槛
1. GSC `Crawled - currently not indexed` 明显回落，索引结构干净；
2. 至少 15–20 篇带原创实机截图与明确结论的深度攻略上线；
3. Google + Bing 日均自然访问止跌企稳（目标 50–100+ UV/日）；
4. AdSense 后台已启用 Google 认证 CMP，且确认域名/衍生创作授权与素材版权预案。
