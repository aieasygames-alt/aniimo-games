# 项目检查点

更新时间：2026-11-27。87 条图鉴核验修正完成后，用户进一步明确授权“提交 部署”，覆盖此前“先不提交”的限制。

完整审计见 `DEEP_AUDIT_2026-11-27.md`，首批实施见 `IMPLEMENTATION_BATCH_1_2026-11-27.md`。本批 87 行逐项结果、来源、修改和验证见 `ANIIMO_87_AUDIT_2026-11-27.md`，原始证据和检查记录位于 `research/aniimo-2026-11-27/`。

当前目录包含上游 main ZIP 快照 bab72beedc93e4f3e677d3c9f5475c430fb6c0bf，已导入本地基线 8a17f4d。分支 codex/content-quality-foundation；本地历史不是上游历史，没有 remote、push 或部署。

首批修复：三条 Wiki 基础形态记录、双属性和多栖息地在工具中的传播、最新补丁/两篇公告及入口、daily/weekly 活动计算、三条详情 FAQ 与静态输出、新闻标题。详见实施记录。

本批结果：82 条精确匹配官方详情并修正，5 个旧名 Witchin、Cheekie、Wavwal、Malangel、Malevsera 未匹配，撤回旧断言并保留 noindex 说明页。加首批 3 条，共 85 条有来源、5 条未决。撤回缺乏依据的阶段／家族／进化推断；修正三组错误别名、区域局部编号、Somniwing Prismana 来源和双属性；地区、筛选、队伍、FAQ、预渲染及收录配置同步。

验证：14 项测试、完整 check:release 的 12 项检查和 check:low-value 全通过；305 个预渲染路由。后台预览核对详情、组合筛选、队伍汇总、Blitzwood／Mistwoods 地区名单及数据库来源范围。Node 24.18.0，本项目指定 Node 22 尚未验证。

Git 状态：分支 codex/content-quality-foundation，首批提交 c8f5d8e；本批已获本地提交和部署授权。没有 remote、push、PR、部署或索引提交。部署尝试受阻：Git 连接指向不可用的本机代理 127.0.0.1:7890；已登录 Chrome 的 GitHub 访问被自动审批拒绝，原因是 origin 级浏览器权限覆盖整个 GitHub，超出单仓库访问范围。等待用户明确批准该浏览器访问范围后继续，不能绕过审批或将本地提交当作上线完成。

剩余边界：未决 5 名、官方目录另 35 个未纳入站内名称、逐变体战斗数据、隐藏 Innate Skills、进化头像身份绑定、图片逐图鉴定和客户端捕获条件。旧攻略占位、语言、历史活动和全站按页日期仍需后续专项审计。不得称全部 90 条或所有字段已核实，不能用 Wiki 序号批量对应身份。

公开网页研究用后台 in-app browser。Git fetch 受本机代理阻断，不重复重试；ZIP 已取得。未访问签入 Chrome/GSC/Bing，未做游戏实测和全站性能测试。检查通过不等于可以声称这些任务已完成。
