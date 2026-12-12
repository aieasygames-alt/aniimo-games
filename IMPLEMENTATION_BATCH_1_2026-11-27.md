# 第一批内容质量修复（本地待审阅）

日期：2026-11-27。用户授权按照审计后的下一步思路开始实施。

## 来源与版本

源代码来自官方 GitHub 仓库 main 的 ZIP 快照：`bab72beedc93e4f3e677d3c9f5475c430fb6c0bf`。本地导入基线提交为 `8a17f4d`，并非上游 Git 历史。工作分支 `codex/content-quality-foundation`；没有远程推送或部署。

核对日期均为 2026-11-27。Wiki 未提供可确认的页面更新时间，因此记录观察日期。

- https://wiki.aniimo.com/item/005/basic-form — Celestis：Dark、DPS，四处栖息地，Grand Sorcerer、两项技能、Climb/Fly。
- https://wiki.aniimo.com/item/023/basic-form — Budclaw：Rock / Grass、BREAK，四处栖息地、四类形态标签、Stealth、三项技能、Tunnel。
- https://wiki.aniimo.com/item/049/basic-form — Susuta：Water、BREAK，Echoback Landing，Basic/Nighttime、Appeal、两项技能、Swim。
- https://www.aniimo.com/newslist/detail/100312 — 11 月 23 日发布的 11 月 26 日更新安排。本轮再次读取正文核对等级、称号、活动时间、回归条件和家园改动。
- https://www.aniimo.com/newslist/detail/100342 — 11 月 27 日发布的第二赛季公告，宣布 12 月 10 日开启；预约资料沿用审计阶段已核对的官方图文信息。

Wiki 编号与宣传页编号不同；按固定 slug 和精确形态 URL 绑定来源，不使用编号作唯一主键。

## 已完成

1. 新增独立 reviewed-aniimo 数据层，只覆盖三条已有证据的字段。保留观察日期、核对范围和未核实项，明确技能数值为 Wiki 值。撤回三条记录未经核对的进化阶段和家族推断；形态标签不再显示为进化箭头。Susuta 的旧预约奖励不再被写成当前获取保证。
2. 双属性拆为可筛选的属性数组；图鉴、属性分类、队伍覆盖、相关条目和预渲染保持一致。区域筛选和关联生物支持多栖息地；修正相关区域名单中的 Susuta、Celestis、Budclaw。
3. 三条详情显示真实技能、移动能力和精确来源，隐藏 Search Match 等编辑字段。可见 FAQ、静态 FAQ 和路由答案共用数据；沿用不向生物详情输出 FAQPage 的既有规则。来源面板优先显示条目核对日期。
4. 当前补丁和公告追踪更新至 11 月 26 日通知，新增两篇可访问的新闻页，并从更新页链接。区分公告发布日期、计划更新日期、核对日期和实机可用性。预约活动、免费礼物、消费奖励与兑换码分开说明。
5. 新增 Annual Carnival、Fantasy Resonance 的服务器时间说明；没有选定服务器时不会断言全球 Active。Egg Heist 的 daily recurrence 与 Holo 的 weekly recurrence 分开计算和展示，使用半开周期边界。
6. 新闻页和更新页使用 H1；新新闻页不再注入无关的首页 FAQ。新增公告和图鉴信息也进入无 JavaScript 的预渲染页面。
7. 站点修改日期更新至 11 月 27 日，未把旧的全站来源核对日和 GSC 观察日冒充本轮核对。

## 验证

- `npm test`：11 项通过，包括新增三项回归测试（官方字段/来源及未知边界、连续多日与午夜窗口、服务器时区不确定性）。
- `npm run check:release`：构建、构建产物、内容、内容扩展、SEO、框架、内部链接、资源、体积、核验、GSC watchlist、launch readiness 全部通过。此检查不等于全部内容属实，也没有读取最新 GSC 后台。
- 后台本机预览：Budclaw 详情技能及来源；Budclaw + Susuta 队伍显示 Rock/Grass/Water 各 1、BREAK 2；图鉴 Rock + Nimbus Fields 筛选包含 Budclaw；新公告页标题、日期和官方链接；Nimbus Fields 关联页；活动页 daily 时间和服务器时间说明。
- 实际运行环境 Node 24.18.0，仓库要求 Node 22.12–22.x。依赖与所有检查在本机通过，但尚未验证指定 Node 22 环境。

## 剩余边界与下一批

本批不是全站审计问题的全部修复。其余 87 条记录没有因此获得重新核验；旧数据仍有自动 Confirmed、家族推断、图文来源和占位文案问题。现有发布/索引规则保留，未把大量已有页面突然移出索引。下一批应拆分“是否发布”与“哪些字段已核验”，再逐条迁移，避免通过填满字段自动确认。

法/德语言标注、全站 FAQ 一致性、旧攻略中的编辑计划、历史活动无限 Active、服务器选择、进化系统、全站按页面 lastmod 模型，仍需后续专项处理。旧活动所用 UTC+8 是历史记录口径，不能当成三服统一时间。部分相关条目和区域文字仍保留旧内容。

未做游戏客户端实测、移动视觉/性能专项、生产 HTTP 爬取、最新流量分析或生产部署。未执行 IndexNow/GSC 提交、账户操作或网站后台修改。
