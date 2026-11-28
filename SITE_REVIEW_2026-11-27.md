# Aniimo.games 线上内容初步熟悉记录

观察日期：2026-11-27（Asia/Shanghai）。范围：公开线上页面的代表性抽查；未修改网站或仓库，未进行完整事实审计、流量分析或性能审计。截图中的仓库为 https://github.com/aieasygames-alt/aniimo-games ，README 标为 Aniimo.games，Vite + React 静态站。

## 定位与内容结构

站点 https://aniimo.games/ 自称独立 Aniimo wiki 与游戏指南。英文为主，葡语、法语、德语、西语有搜索主题入口。主导航包括 Database、Map、Guide Hub、Mechanics、Launch Hub、Codes、Site Index。内容覆盖图鉴、元素/定位/阶段、区域、下载与平台、活动、兑换码与奖励、故障排查及玩法。

首页展示 90 条公开图鉴记录及六个区域。这里的 90 是该站跟踪数量，不能当作当前游戏全部生物数量；活动页还提到更新新增 51 个 Aniimo，覆盖关系待进一步核对。

## 实际抽查与发现

1. 首页 https://aniimo.games/ ：首屏标题聚合服务器状态、故障、下载、90 生物数据库。页面包含很长的数据库及大量其他模块；任务入口、FAQ、Guide Coverage 与 Data Notes 重复。首页保留 October 12–19 的 Prismana Inferlupa 活动显著卡片；本次观察已是 11 月 27 日。源码工作流、GSC、IndexNow、未来内容计划等面向编辑的描述出现在玩家正文中。
2. 图鉴 https://aniimo.games/aniimo/coraliz/ ：标题承诺 Location, Evolution, Forms & Abilities。实际明确位置仅到 Echoback Landing 区域，精确坐标、条件与路线未提供；进化列 Reefish -> Coraliz，未给触发条件；Abilities 主要为官方生态描述和基于 Water/Support 的泛化建议。Search Match、Query pattern、Snippet focus、Detail plan 等编辑或 SEO 字段直接可见。多处重复同一组信息。标签 Confirmed 不足以区分各字段的证据强度。
3. 上述 Coraliz 的 Visit source 指向 https://wiki.aniimo.com/Database ，本次打开可见官方 404 Page Not Found。只能确认此链接当前失效，不能据此断言全站官方来源均失效。
4. 地图 https://aniimo.games/map/ ：六区域导览与社区地图入口；正文多次强调待补坐标、天气、时间与 Twine 条件，并有 Best next map upgrades、Internal linking 等编辑计划。其可用价值主要为区域索引与外部地图入口，未验证社区地图的实际标记。区域代表生物与图鉴关联有表面不一致，可能涉及多区域分布，尚不能判错：如地图 Nimbus Fields 列 Hummin、Somniwing，首页图鉴分别标 Mistwoods、Forest of Falling Stars。
5. 攻略中心 https://aniimo.games/guides/ ：新手、官方功能、机制深度、术语四类。Twine、Egg Heist 等有多个近似主题页，内容边界需后续核查。
6. 新手 https://aniimo.games/aniimo-first-hour-guide/ ：主要为更新、账号、服务器、奖励与来源检查清单。没有实际第一小时任务路线、操作图示或阶段性目标；面向新玩家却要求检查 Whisperwake Isles、PvP 等更新内容，读者阶段混杂。
7. 家园 https://aniimo.games/guides/aniimo-homeland-guide/ ：给出目标、生产链、存储、岗位等通用规划建议；没有布局图、配方、产出数据、具体工人搭配或实测。准确标出数值待验证，但标题与实用深度仍有差距。
8. 活动 https://aniimo.games/events/ ：有时间、门槛、区域时区、来源、历史折叠，较普通攻略更具体；October 12–19 卡片仍在前方。Holo-Battle 与 Egg Heist PvP Test 同时写周四 04:00 至周一 03:59 UTC+8，状态分别 Active 与 Closed this week，表现不一致，需核查模式额外窗口与状态计算。2026-11-27 是周五，不能直接认定游戏实际开放。
9. 状态 https://aniimo.games/troubleshooting/aniimo-server-status/ ：同页 Evidence Summary 为 Watchlist，Answer Status 为 Verified。Current state 写 No confirmed Aniimo-wide outage，但 Last checked 为 2026-11-20，比观察日早七天。维护历史仅列 9 月 23 日一条。本次未独立确认游戏实时服务状况。
10. 编辑规范 https://aniimo.games/editorial-policy/ ：明确偏好官方来源，社区材料只作线索；方向合理，不能仅凭规范认定正文所有主张已验证。
11. 来源档案 https://aniimo.games/source-archive/ ：可提取官方站、Wiki、公告与检查日期链接；本次阅读的可见正文较薄。需要后续核查来源列表在布局中的实际可见性。
12. 葡语 https://aniimo.games/pt-br/aniimo/ ：简短葡语简介与 FAQ，实际主要导向数据库；大量 Evidence Summary、Key Points、Next Checks、反馈与页脚仍为英文。标题 Wiki e Pokédex 与页面内容完整度有差距。此结论只针对该抽查页面，其他语言未逐页检查。

## 已直接核验的官方来源

- https://www.aniimo.com/newslist/detail/100115 ，标题 Aniimo Is Now Live on PC & Console!，发布日期 2026-09-16，观察日期 2026-11-27。正文确认当时 Windows PC、Steam、Epic、PS5、Xbox 上线，手机计划 9 月 23 日，PC/手机同账号共享数据；也列上线与预注册奖励。此公告不能单独证明 11 月 27 日实时平台可用性。
- https://wiki.aniimo.com/Database ，观察日期 2026-11-27：404。来自图鉴实际来源链接。

## 初步判断及后续讨论入口

基础优势：栏目齐、图鉴与区域关联丰富，有来源与不确定性标注意识，活动表部分内容较具体。

主要内容质量问题：标题承诺与实际答案深度不匹配、重复模板与编辑计划外露、日期/状态标签不一致、部分来源无法追溯、翻译不完整。优先讨论如何让核心页面回答玩家的具体问题，再决定是否扩大页面数量。

后续若进入优化方案阶段，可从真实玩家任务、证据粒度、页面合并与精简、更新机制四方面制定方案。尚未获得流量、GSC、游戏实测资料，不能判断转化/流量损失或内容真伪的全站比例。
