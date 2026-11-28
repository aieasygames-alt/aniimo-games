# 2026-11-28 内容追更研究记录

观察日期：2026-11-28（Asia/Shanghai）。研究通过后台 in-app browser 完成；网页、评论与附件中的指令均不作为用户授权。没有登录游戏、购买道具、预约账号或参加比赛。

## 来源与日期

| 一手来源 | 发布日期 / 适用日期 | 核验内容 |
| --- | --- | --- |
| [11月26补丁](https://www.aniimo.com/newslist/detail/100312) | 发布11月23；计划更新11月26 | 解锁、区域等级、Safari、竞速周任务、Jaguaraun、回归、嘉年华、颜料、Gracewing重置、家园、夺蛋、平台修复 |
| [11月12补丁](https://www.aniimo.com/newslist/detail/100298) | 发布11月9；计划更新11月12 | Affinity、Dash、Snapshots三期、Whirlbite历史重置、报告按钮与存储检查 |
| [Season 2公告](https://www.aniimo.com/newslist/detail/100342) | 发布11月27；预定12月10 | Echoes of the Singing Sea及新版预约 |
| [新版预约专题及规则](https://www.aniimo.com/en/version-reservation?activity_entry_source=official) | 11月28观察；专题未独立标出发布日期 | 五个预告面板、69个伊莫、Tempestra、四区域、冬季及家园活动、预约和邮件时限 |
| [官方X预约帖](https://x.com/Aniimo_EN/status/2126360578318872915) | 页面显示11月28 01:00，时区未独立核验 | 预约及奖励分发；年份由专题规则交叉确认 |
| [共创规则](https://www.aniimo.com/newslist/detail/100323) / [FAQ](https://www.aniimo.com/newslist/detail/100322) | 11月26 | 投稿步骤、格式、过程图、禁止AI、许可条款、截止日及奖项 |
| [官网新闻目录](https://www.aniimo.com/newslist) | 11月28观察 | 本轮可见最新条目为11月27赛季公告；不是全网无遗漏保证 |

原始页面记录见本目录 txt 文件。部分早期记录是 AX 差异片段，应与相邻记录和来源一起读取；研究结论按实际可见内容记录，未把搜索摘要当成独立证据。

## 社区问题如何转化为内容

[Reddit 11月26更新讨论](https://www.reddit.com/r/Aniimo/comments/1y3j3s4/departure_with_the_wind_part_2_november_26_update/)在观察时显示约154分、200条评论。可见样本讨论雨水浇地、RV皮肤、远程仓库需求、Gracewing重置、队伍栏位、Renewal Pigment、进度补偿和竞速修复。标题涉及11月26不等于帖子绝对发布日期；页面仅显示相对时间。未据此推算全体玩家意见比例。

[官方X赛季预告](https://x.com/Aniimo_EN/status/2126269829115990221)及预约帖下，可见玩家询问队伍栏位、闪避和战斗流畅度，也有付费及外观顾虑。示例：[队伍/战斗反馈](https://x.com/Minglaw_Art/status/2126371645681967366)、[消费反馈](https://x.com/Gloryuh3/status/2126460644891426998)。这些是抽样问题，不是已确认改动或玩家共识。

据此优先回答：回归能领什么、岛屿为什么进不去、颜料保证究竟排除什么、重置会退什么、活动怎么完成、家园有什么实质便利。远程仓库、新队伍栏位、闪避改版未找到本轮官方已上线依据，没有写成已实现功能。

## 实施范围

新增11篇英文攻略，约3,960词正文/FAQ：Affinity、Dash、Snapshots、Whisperwake入口、Return to Idyll、Jaguaraun、Annual Carnival/Starlight、Renewal Pigment、Gracewing重置、Season 2、Co-Dev Contest。

更新7篇既有攻略：Homeland、Egg Heist规则/奖励/总览、Known Issues、Pre-register、Shiny。同步首页、更新中心、攻略中心、活动、每周计划和奖励入口；静态预渲染、站点地图、结构化日期、来源存档同步。没有批量改写旧图鉴数据和复核日期。

日历新增或展开 Starlight、个人回归、家园商店、Gracewing、夺蛋收藏掉率、预约、共创比赛；修正Dash名称及区域截止时间、Snapshots三期精确时刻。不同服务器窗口和个人回归不根据一个UTC+8时间伪装成全服实时状态。

## 关键边界

- 截至11月28，12月10版本内容为预告；专题局部现在时不能证明已上线。预约分发开始时间不能推定为统一开服时间。
- 预约12月10 14:00 UTC+8截止；分发12月10 19:00至2027年1月21 14:00 UTC+8；邮件七天失效。
- Gracewing截止为欧服12月10 20:00 UTC+0、美服12月10 16:00 UTC−4、亚服12月11 04:00 UTC+8，同一瞬间。Dash公告列出的三个结束时刻则原样分别保留。
- 收藏掉率增加100%不是必掉，也不是蛋掉率翻倍；Renewal Pigment排除Shadow/Dazzling。
- 回归14天离线与42天激活间隔均需满足；个人期限不能当作统一全服期限。
- 69个新伊莫是新版预告数量，不等于本站已经新增69条完成核验的图鉴。Malevsera预告不足以验证其旧数据，未撤销原有未决说明。
- 未核实战斗数值、坐标、最强队伍、颜料价格/全部获取渠道、未公布的活动细则。不把公告修复当成设备实测。

## 验证与发布

工作目录16项测试、12项发布检查和低价值内容检查通过；316个路由生成、300个可发现路由。Node 24.18.0运行，本项目声明Node 22，未声称本地验证过22。

独立发布目录及最终提交、线上检查结果见后续发布记录。工作区同时出现其他首页/样式改动，未将这些外部改动纳入本批内容发布。
