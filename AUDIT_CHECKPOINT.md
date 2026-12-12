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

## 2026-11-28 发布完成

用户已明确授权使用已登录 Chrome 访问整个 GitHub 并提交部署。浏览器连接超时后，Git 以单次配置覆盖失效的 GitHub 专用代理，读取上游成功；未修改全局代理设置。

上游 main 仍为 bab72be。为保留真实上游历史，在 /private/tmp/aniimo-deploy-20261128 创建分支 codex/deploy-content-audit-20261128，应用首批及 87 条核验的完整修改，生成 43ae7b0c98d4ab0530d44d5c1cf4c79128455a1c，普通快进推送至 https://github.com/aieasygames-alt/aniimo-games.git 的 main 成功。原工作分支本地提交 89c6b2f 保留，两个历史不可混用或强制推送。后续开发应以线上 43ae7b0 及最新上游历史为基准。

生产验证：后台浏览器确认 https://aniimo.games/aniimo/ 已显示新范围说明；Somniwing 为 Prismana Wind / Grass、REGEN；Reefish 为区域局部号 001、Rock / Water、REGEN，精确来源含 /300301；Witchin 为待核验说明且 meta robots=noindex,follow。已确认线上内容生效，未读取 Cloudflare 私有构建日志。证据在 research/deploy-2026-11-28/（本地发布记录，未包含在上述发布提交）。此前无部署／访问受阻的段落是历史状态，已被本节更新。

## 2026-11-28 内容追更进行中

用户要求结合 Reddit、X 热点及官方更新补齐至今日。官方 newslist、11月12/26补丁、11月27赛季公告、Season 2预约五个预告面板及规则、11月26共创规则/FAQ、官方X和Reddit讨论已取证，见 research/content-refresh-2026-11-28/。11篇攻略初稿在 data/content/november-refresh.js，尚在接入与验证。12月10内容为预告；预约奖励分发开始不等于开服时间；社区样本不代表全体玩家。未实测游戏。原有部署记录及他人改动保留。

### 本轮内容实施及发布准备

已新增11篇攻略（约3960英文词正文/FAQ）、更新7篇现有攻略及入口/日历。16项测试、12项check:release和低价值检查在独立发布目录再次全部通过；316预渲染路由、300可发现路由。已抽查Season 2、回归、颜料、共创、日历页面，来源/日期/预告边界及交叉链接正确。研究及实施说明：research/content-refresh-2026-11-28/README.md。运行Node24.18.0，未声称验证过指定Node22。

本轮进行期间检测到并行的首页布局、数据库摘要、src/main.jsx及CSS修改。保留原目录所有改动，发布目录仅应用本轮内容差异；未把其他工作打包发布，也未重置或暂存其他人的改动。待发布分支为既有codex/deploy-content-audit-20261128，基于真实main 43ae7b0，不推送原ZIP导入历史。

## 2026-11-30 AdSense 低价值内容整改

用户授权批量修复、提交部署；不代提交 AdSense 复审。工作基于真实上游 b89fc9a，在 /private/tmp/aniimo-deploy-20261128 实施；原存档保留其他修改，禁止推送其快照历史。

本批：17个重复下载／兑换码／奖励入口合并及301规则；32个核心页初始HTML改用共享React正文；11篇法德语文章重写；兑换码、奖励资格、平台账号／服务器、地区和Steam Deck文案纠错；隐私fallback准确披露；移除图库原图分发入口但不宣称版权溯源完成；Nimbi/Helion/Lunara/Prismana Irisalis加入条件技能分析；FAQ结构化数据不再向无关政策页套首页问答。静态未发布／跳转文档不加载广告，未宣称SPA广告或地区CMP已经全面验证。

验证：50/50测试、14项check:release、check:low-value、git diff --check通过；357预渲染路由、141主sitemap URL、324可发现路由、120已核实图鉴；441来源内链。Node24.18.0，指定Node22未实跑。移动端390px抽样无横向溢出；旧地址兼容跳转保留query/hash；隐私入口fallback、SPA前后退核验。没有游戏实测。官方支持证据：2026-09-14 FAQ https://aniimo.com/newslist/detail/100089，观察2026-11-30；研究记录保存在原存档research/adsense-remediation-2026-11-30。

剩余：AdSense后台认证CMP及地区实际同意行为需验证；存档图片逐图来源／许可仍未闭环。测试通过不等于广告审核通过，不能以更新3天或固定等待天数推断可批准。发布状态以本地研究报告后续线上验收记录为准。

## 2026-11-30 葡语／西语内容及品牌整改

基于真实上游2e87493，重写10篇葡语和4篇西语页面：每篇5个问题处理部分、匹配FAQ、明确语言的后续链接及原始来源。保留正常收录，不按字数noindex。葡西语导航与页脚翻译并标明英文目的页；页头移除官方Logo品牌图，改独立指南文字标识，Organization schema不再用官方Logo；页脚添加官方版权署名。Logo指南同步解释域名和商业变现条款。

53测试、14项check:release、check:low-value通过；补充check:publication确认14篇初始HTML真实正文和FAQ，32核心正文校验仍通过。357预渲染路由、324可发现路由；本地14页逐一浏览，均单H1；390px移动端下载／控制器／西语代码页无整页横向溢出，同语种链接及后退通过。Node24.18.0，Node22未实跑。

重要复审核查：官方 https://www.aniimo.com/aniimo-derivative-works-guidelines 于2026-11-30重新读取，网页未显示独立发布日期。第2条含Aniimo域名／官方Logo作品牌要求书面许可，第5条其他变现另需许可；第4条版权署名，第9条保留法定例外。不能把移除Logo或署名解释为已有域名／网站广告授权，未作法律裁定。已询问用户是否持有覆盖这些用途的书面许可，待答。

AdSense已登录Chrome只读后台核查被自动审批拒绝：缺少对Google AdSense账户的明确访问授权；已解释并单独询问只读许可。没有绕过拒绝，没有修改后台或提交复审。此项不得标记已通过。123个生产图片文件及上下文来源已整理本地溯源队列；上下文Wiki链接并非图片原始URL或许可证明。证据在原存档research/iberian-remediation-2026-11-30/。发布提交及生产验收见该报告后续记录。

## 2026-11-30 玩家工具可用性整改

基于真实main 1bede57：图鉴搜索补齐编号、角色、形态、技能及组合词；修复初始筛选URL被覆盖、同路径导航及前进后退不恢复筛选；工具页在站内导航时重新读取目标参数。Aniimo locations快捷入口改为攻略链接，移除Character Search中策划措辞。收藏状态清理旧none/未知值，取消记录不再虚增进度；数据库不覆盖Captured/Verified状态，未核实名字不提供空队伍入口。统一存储异常提示；JSON导入校验及128KB限制，清空／导入支持撤销。Team Builder明确须复制链接保存，不暗示已自动保存。

57/57测试、14项发布检查通过；本地浏览器实测组合搜索、同地址导航／后退、收藏取消与清空撤销、无效JSON备份拒绝且原记录保留。Node24.18.0，Node22未实跑。此批不新增游戏事实，不访问AdSense后台。域名／网站广告许可、CMP、图片溯源仍沿用上一轮未核实状态。部署和生产验收见原存档research/player-tools-2026-11-30/README.md。

后续值得核查：Somniwing主体mobility仍写未显示，但已核实的playerGuide/FAQ写Fly Lv.2，需按原始Wiki逐字段解决冲突；地图及比较／队伍等复制操作缺少失败反馈，队伍当前可在剪贴板写入失败时显示Copied；区域／工具首屏操作顺序仍有精简空间。以上为待查项，未冒充修复完成。

## 2026-12-01 玩家工具反馈与操作顺序

基于真实上游2f4646e。地图、比较器、队伍和纠错报告共用复制组件：等待clipboard.writeText完成后才提示成功，API缺失或拒绝时显示可选取的只读文本，移除队伍假成功。图鉴与地图将筛选及匹配卡片前移，保留原有来源和指南说明；地图加入结果数量与空结果提示、搜索无障碍标签。

重新读取官方 https://wiki.aniimo.com/item/030/prismana-form （观察日期2026-12-01，页面未显示独立发布日期）：Somniwing Prismana显示Pathfinding Fly Lv.2，页面可读技能部分未显示独立Mobility技能。因此上轮疑似冲突不能判作事实错误；详情和比较器补充两种字段的区别，不把缺失Mobility解释为不会飞。不声称本轮逐一重新审查120个原始页面。

59项测试通过，新增复制等待确认、拒绝、同步异常与缺失API测试。发布检查与部署结果见research/player-tools-2026-12-01/README.md。Node24.18.0，Node22未实跑。浏览器已验证地图Celestis返回3/6且分享链接保留参数；移动端图鉴Somniwing返回1/125，单H1且无整页横向溢出。本轮不访问AdSense后台、不提交复审；域名及网站广告许可、CMP、图片溯源仍未核实。

## 2026-12-01 搜索表现驱动的 8 页优化

基于真实上游 e11840a。读取 GSC 28 天（11/02–11/29）40 点击、1,348 曝光、CTR 3%、平均排名27.8，以及 Bing 7 天（11/24–11/30，All 汇总）14 点击、623 曝光；Bing 页面/关键词表仅 Web。不混用旧 research 文件中3个月数据作为7天数据。GSC单页过滤确认 Bubbeep 位置查询和 Genshin 对比查询；其余选择依据单页曝光及全站查询线索，不声称逐一核实所有查询归属。

优化 Bubbeep、Coraliz、Geoclaw、Somniwing 四篇图鉴：专属 title/description/H1、首屏答案、旅行/养成检查单和相关比较链接；合并重复的地点、索引、获取及用途模板。保留技能原文、形态、原始来源和FAQ，不编造 Alpha 坐标或 Prismana 解锁条件。重写 reroll 与 Reddit 页，去掉等待上线与编辑策划文案；前者按12/01重读的9/14官方FAQ解释分服独立、主机首次绑定及Steam beta例外，后者提供实际观察到的社区与置顶入口，区分RV Park分享码与道具兑换码。Genshin对比补充具体选择步骤和示例；服务器状态摘要明确非实时监控、历史维护不代表今天停服，补充账号/分服排查和快捷入口。

8页内容修订日期12/01；保留未重新读取的游戏来源原观察日期。没有运行游戏或实时探测服务器。59项测试、14项发布检查通过；8页初始HTML单H1及自引用canonical，移动端抽验7页无整页横向溢出，桌面Bubbeep检查通过。Node24.18.0，Node22未实跑。完整基线、截图及部署验收保存在本地存档research/ranking-sprint-2026-12-01/；数据样本小，不能保证排名或CTR提升。部署后建议第7天看抓取/索引，第14/28天按相同查询、国家、设备和搜索类型比较，不为凑曝光新增重复页。

## 2026-12-01 — second CTR sprint, six existing support/platform pages
- Based on archived Bing Web Nov24–30 data observed Dec1: known issues 48 impressions/1 click, requirements31/0, Switch16/0, Discord8/0, PS4 8/0, controller6/0. Reused the saved baseline; no new performance result inferred.
- Rewrote six existing English guides: PC/iOS/Android requirements, controller compatibility, official Discord, PS4, Switch/Switch2, known issues. Direct answers, practical checks, sources/FAQ/related paths and targeted metadata. No new indexable routes.
- Official homepage Recommended specs image (footnote September14, observed Dec1) supports mobile hardware and exact controller restrictions. Follow Us directly links discord.gg/aniimo. PC controller compatibility does not confirm PS4/Switch game versions. Steam page navigation timed out; no current Steam disclosure claim made.
- Kept November fix-source review dates rather than refreshing patch evidence. Party-disappearance reports have no verified cause/fix here; differentiated party slots from account/server character mismatch.
- Removed redundant hardcoded platform/community panels for these reviewed workflows; per-page revisions/sitemaps change only these six routes.
- Final npm test:59/59. check:release:all14 passed;357 prerendered routes. Targeted one-H1/schema and source/guide destination checks passed. Local desktop and390px mobile inspection passed (no document overflow); Discord→Codes SPA navigation verified. Node24.18.0; declared Node22 not exercised.
- Research/evidence/logs: user archive research/ranking-sprint-2-2026-12-01/. No gameplay benchmarks, current outage measurement or CTR uplift claimed. Review equivalent query/device/country/search-type cohorts after14/28 days.

## 2026-12-01 — autonomous growth batch: six creature guides and Nimbus Fields
- Based on real upstream 82748be. Re-read signed-in Chrome GSC28d Nov2–29:40 clicks,1,348 impressions,3%CTR,27.8 position; Bing7d Nov24–30 All:14/623/2.25%. Same-day baseline unchanged; no uplift inferred. GSC selected pages: Nimbus54/0 clicks, Leafy18/0, Gracewing16/0, Glacy8/0, Glameep18/1, Eklue16/1, Piopiota18/3. These are page metrics, not attributed exact-query cohorts.
- Read six exact official Basic-form Wiki pages on Dec1 (no publication date displayed). Added focused answers, title/meta, conditional skill interpretations, related comparison links and FAQs. Newly surfaced Pathfinding: Leafy/Glacy/Glameep SwimLv2, Eklue FlyLv2, Gracewing FlyLv1, Piopiota SwimLv3. Kept original full-record audit dates separate from supplement review; no variant battle stats or capture coordinates invented. Cheekie stays unmatched/noindex despite clicks.
- Nimbus Fields keeps 12 existing source-linked habitat associations; new target-first steps and map entry, removes duplicate name/location panels. Existing habitat check dateNov27 retained; no new spawn survey or community pin verification claimed.
- 60 tests passed; all14 release checks passed; low-value audit passed120 verified detail pages/324 discoverable routes.357 prerender routes. Seven initial HTML H1/canonical/title checks passed. Desktop Leafy and390px mobile six pages inspected; mobile pages singleH1/no document overflow. Nimbus→Chirpi→back navigation passed. Node24.18.0, Node22 not run.
- Content chunk495.74kB: under500 but next content expansion should move creature supplement bodies out of the eager shared chunk. Research, primary snapshots, page metrics, screenshots and release notes saved only in user archive research/growth-long-task-2026-12-01/ (no browser/private config committed). Deployment result recorded there after publication.
- Next priority: inspect Map14 Bing impressions/0click and electric collection11 GSC/0click; cross-save/mobile store intent; AI guide only after current primary disclosure verification. Avoid same-day title churn. Compare14/28-day matching query/device/country/search-type cohorts before claiming CTR improvement.


## 2026-12-01 — twenty-page CTR intent pass
- Based on real upstream a27386b. Reused same-day GSC28d Nov2–29 (40/1348,3%,27.8) and Bing7d Nov24–30 All (14/623,2.25%); page/query tables Web only. Small page-level samples guide selection, not proof of query attribution or uplift.
- Optimized20 existing English pages: Bolty,Blazen,Bouldus,Flameruff,Tubster,Grizbo,Celestis,Budclaw; cross-save,official website,Twine,evolution,shiny,solo; Lightning,Water,DPS,BREAK; Map and Beginner. Specific title/meta/answers, conditional skill and progression decisions, relevant comparisons and dated sources. No capture coordinates, tested build rankings, hue odds or unverified variant stats invented.
- Re-read eight exact Basic-form official Wiki pages, September14 account FAQ, October27 systems notice and official main page onDec1. Full source snapshots/review scope saved locally in research/ctr-20-pages-2026-12-01/. Preserve earlier full-record audits and original publication dates. Expired November30 photo phases not promoted as live.
- Fixed empty legacy Electric classification with slash/no-slash301 to populated Lightning; compatibility navigation preserves query/hash. Map name search uses reviewed creature habitats even outside six modeled regional tools. Beginner has singleH1 both SSR and client.
- Deferred21 creature supplement bodies, alongside144 topic bodies, with deep source/build comparisons and loader lifecycle regression. content chunk484.87kB, no500kB warning. Total eagerJSgzip251785bytes; no claim of overall first-load decrease. Fixed Article null-image URLs using existing share-image fallback, and synchronized Article description with page metadata.
- Final64 tests, all14 release checks and low-value audit passed.358 prerender HTML (extra Electric compatibility route),141 primarysitemap URLs,120 verified details/324 discoverable pages,442 source links.20 initialHTML H1/canonical checks;20 mobile renders checked, Beginner client heading fixed; map→Grizbo→back and Electric redirect verified. Node24.18.0; declaredNode22 not exercised.
- Research/logs/browser checks and deployment results in user archive research/ctr-20-pages-2026-12-01/. Compare matching query/device/country/search-type cohorts at14/28days; no same-day uplift or ranking guarantee. Publication follows true upstream history; never push snapshot archive branch.

## 2026-12-01 20个既有页面任务深化

用户授权按执行方案完成20页，延续提交部署授权。基于真实上游80f015c，在独立发布目录实施，不推送原本地快照历史。

本批：Bubbeep、Glameep、Leafy、Eklue、Piopiota、Coraliz、Geoclaw、Somniwing八页新增有来源的技能／形态／触发条件决策表；另核Glameep Tempest与Piopiota Nighttime。已知问题、跨端存档、配置、手柄、第二赛季、夺蛋攻略／规则／奖励、Sparkling九页加入专属排障与流程矩阵，明确旧测试、各服时区和预约分发窗口；Nimbus Fields加入四种工作用途入口；地图修复空词仅区域搜索及完整图鉴跳转丢区域；新手页加入新账号／回归／赛季准备分流。共20个唯一既有URL，无新增索引页；不编坐标、捕获步骤、概率、兼容实测或开服小时。

最终静态验收发现旧预渲染摘要漏掉新增决策表，改为这些页面复用真实React正文，并修复SSR向详情和区域组件传递实体参数；check:publication新增20页真实正文及决策表断言，防止客户端可见而初始HTML缺失。决策表正文继续按路由懒加载。

验证：66/66测试、14项check:release、check:low-value、git diff --check通过；358预渲染路由、141主sitemap、442来源链接。20页初始HTML单H1、自引用canonical、JSON-LD可解析、实质修改dateModified为12月1日；20页桌面1280px与手机390px无整页横向溢出。Nimbus空搜索12匹配／6预览→图鉴保留区域12条；空白包围Grizbo查到Rosetower Woods，SPA往返正文正常。Node24.18.0，指定Node22未实跑。

证据：官方9月14账号FAQ、10月27规则、11月23发布的26日补丁、11月27赛季公告及预约弹窗、主站配置图片实际视觉核对、各精确Wiki形态，均观察12月1日；旧字段核验日期保留。原存档research/ranking-20-delivery-2026-12-01记录逐页交付和QA。本批未完成全部20页查询过滤、SERP和索引诊断，不把内容交付称为所有研究闭环；同日连续发布不能归因CTR／排名改善。未操作AdSense、未实测游戏。提交和生产验收以该本地报告后续记录为准。


## 2026-12-01: Second batch, 20 existing pages

Base: upstream main 02466f1d40848a9b64bc7b2b03ab3ab0f564f0d2. No new indexed URLs and no overlap with the previous 20-page batch.

- Five regions: source-matched targets, purposes and route steps; Echoback separates permanent habitat from server-specific limited events.
- Twelve task topics: eligibility, entry, manual rewards, equipment and troubleshooting decision tables. Persistent 94-percent download stall now follows official Quick Repair and restart instructions.
- Heal, REGEN and Support: candidate effects, recipients and trigger limitations. Locations maps 120 matched entries to 18 habitat directories with full filtered-result links.
- All 20 pages: real prerendered body, single H1, canonical and sitemap lastmod verified. Article dates verified for 17 article pages; 3 role collections correctly have no Article schema. Desktop and 390px mobile: 20/20 without document horizontal overflow. Habitat-directory to region-filter interaction passed.
- Tests: 69/69. Release: 14 checks passed. Low-value audit: 120 verified / 324 discoverable. 358 prerendered routes. Content chunk: 499.38kB, gzip 128.56kB, no Vite over-500kB warning. Node24.18 verified; Node22 not exercised.
- Browser sources rechecked December 1: official November26, November12 and October27 updates, support FAQ, Skippy/Flutternym/Dewy/Eko Wiki. Existing record verification dates preserved. No invented coordinates, drop rates, performance benchmarks or optimal-team claims.
- No fresh GSC/Bing or per-page SERP review this batch. Priorities come from content gaps; publication is not evidence of increased rankings or CTR. Evaluate over a subsequent full observation window.
- Evidence and all 20 paths: original archive research/broader-update-delivery-2026-12-01/. Browser state and private dashboard data excluded from Git.

Publication: local implementation and checks complete; commit and production results recorded in delivery report.


## 2026-12-02: Ten existing discovery and task pages

Base: true upstream main 4f2cc07cc69fea3ffac94a2180aa5a1fe0dec946, clean independent clone /private/tmp/aniimo-deploy-20261202. The archive’s snapshot history must never be pushed.

- Six creature guides: Hummin (Basic/Mountain habitat distinction and mineral-red wording), Tuckin (summon timing and restricted recovery), Fentuft (Thunderbond versus Thunder Field), Tromber (flight tradeoff and Waltz), Chirpi (family EP/March/control choices), Emberpup (dodge outcomes and stamina).
- Four existing task pages: creature-name lookup, swimming/flight comparison, five role choices, and costly beginner mistakes. Ten distinct existing English URLs, no new indexable routes; demand-backed discovery entries supported by related task guides, not ten independently demonstrated query opportunities.
- Primary public sources re-read December 2: exact Basic Wiki pages 020/022/059/008/007/001, Hummin Mountain, October27 rules. Other swimming examples retain prior dated form reviews. No capture coordinates, transformation recipes, measured speed ranks or gameplay tests claimed. Basic Hummin habitats remain unchanged; Mountain evidence stays in a separately labeled supplement.
- Topic intro text now travels with the already-deferred topic body. Complete source/build equality checked; metadata remains eager. content chunk 473.86kB (gzip122.49kB), eager JS gzip252658bytes. No over500kB warning. This is a loading improvement, not evidence of ranking or field-performance improvement.
- QA:71/71 tests;14 release checks; low-value audit120 verified /324 discoverable;358 prerendered routes. Ten full initial React bodies, decision tables, single H1 and canonical checked. Desktop1280px and mobile390px all10 without document overflow. Character lookup→Tromber→back preserved complete body and intro. Node24.18.0 verified; Node22 untested.
- Search baseline read-only: GSC28d Nov2–29 remains40clicks/1348impressions/3%CTR/27.8position, with no post-Dec1 evidence. Bing7d Nov25–Dec1 All:16clicks/673impressions/2.38%CTR; Web tables and small samples are not directly comparable to All totals or proof of uplift. Bubbeep indexed, canonical matches inspected URL, last crawlNov25 (before Dec1 changes). No bulk index requests submitted.
- Raw signed-in dashboard captures are excluded from files and Git. Only necessary aggregate conclusions recorded. Prior40-page publication cohorts retain Dec1 dates. Check crawl state aroundDec8 and direction/full-window outcomes Dec15/29; no automatic monitoring configured and no ranking guarantee.
- Local delivery details and publication verification will be recorded in archive research/search-growth-2026-12-02/README.md. Commit/deploy status must be verified separately from passing local checks.

## 2026-12-02: Six additional exact-form combat guides

- Base upstream 23f59c8. Six existing URLs: Scorchhowl, Inferlupa, Stellarys, Cornet, Iris and Irisal. Content-gap selection, no fresh independent query-demand or uplift claim. Exact official Basic Wiki pages 003/004/006/009/011/012 read in browser December 2; publication dates not displayed. Google query used for discovery only, no secondary evolution claims adopted.
- Added specific skill/resource decision tables, FAQs, metadata and comparisons. Scorchhowl max-charge EP, Inferlupa next-skill classification and clone differences, Stellarys clone limits/glide effects, Cornet flying Crit Rate versus incoming-damage risk, Iris/Irisal Dance Power/Turf and beam distinction. Added newly observed Stellarys Fly1 and Cornet Fly2 in focused supplements; retained original full-record review dates. No capture recipe, precise coordinates or tested optimal build claimed.
- 73 tests, 14 release checks, low-value audit and diff whitespace passed. All six initial full React bodies/table/H1/canonical verified; desktop1280 and mobile390 all six single H1/no document overflow. 358 prerendered routes, unchanged discoverable URL count; content478.88kB/gzip123.31kB. Node24.18 verified, Node22 not exercised.
- Publication follows true upstream history. Delivery report: research/combat-choice-2026-12-02/README.md; deployment verification recorded after push.


## 2026-12-02: Image identity corrections and duplicate location consolidation

- Base true upstream c82d161. Compared 11 exact Basic-form official Wiki illustrations in the background browser. Six legacy portraits demonstrably disagree: Emberpup, Stellarys, Iris, Irisal, Hummin, Tuckin. Stop assigning these assets globally, retaining accessible initial fallback. Five other priority identities visually consistent; no original-file or reuse-permission assertion. Existing gameplay review dates unchanged; remaining asset inventory not fully audited.
- Six /locations/{id}/ pages repeat the same habitat, checklist and map intent already covered more fully by /regions/{id}/. Added slash/no-slash single-hop301, static compatibility and canonical internal links. Query/hash preservation verified. No target data removed; old URLs excluded from both sitemaps. 358 prerendered routes,318 discoverable,135 primary sitemap URLs.
- QA:74/74 tests,14 release checks,low-value audit passed. All12 affected destinations checked at desktop/default and390px: singleH1/no horizontal overflow. Built publication audit checks all discoverable HTML for rejected portrait leakage and accessible detail fallback. content480.06kB/gzip123.59kB;Node24.18 tested,Node22 not exercised.
- Evidence: archive research/image-location-audit-2026-12-02/README.md and image-review.json; exact page and loaded original illustration URLs, observation date and old asset hashes. Identity does not establish rights. No fresh GSC/Bing or measured ranking/CTR result.
- Commit and production verification to be recorded after publication.

- Production follow-up: image fallbacks and sitemap removals verified live after87935a9; old location pages still returned200 with static compatibility. Existing /elements/electric/ similarly returned200, while early download/Portuguese rules returned301. Cloudflare documentation read in browser December2 (page updatedNov28): https://developers.cloudflare.com/pages/configuration/redirects/ requires static rules before dynamic rules (2000static/100dynamic). Reordered exact paths before wildcard entries and added regression for ordering/limits. All75tests and14release checks passed. Follow-up deployment to be verified separately; first successful build was not accepted as proof of HTTP301.

- Final production verified after9db772f: Cloudflare Pages success;12/12 slash/no-slash location requests return301 directly to matching regions with query retained; existingElectric redirect also301. Six region destinations200/singleH1/self-canonical/maplinks retained. Six rejected portraits absent from live detail HTML;bothsitemaps exclude retired locations. Final75tests/14releasechecks passed. Production screenshot and HTTP results saved in archive research/image-location-audit-2026-12-02/. Implementation committed and deployed; this final production note is retained locally after publication. Archive retains its own snapshot history.


## 2026-12-02: Additional portrait review and complete creature initial HTML

- Base true upstream9db772f. Twelve exact selected-form Wiki illustrations visually compared in background browser: ten additional wrong assignments (Celestis, Skippy, Pranky, Glacy, Leafy, Budclaw, Geoclaw, Flutternym, Gracewing, Somniwing) removed globally with existing accessible initial fallback; Flameruff and Shrubclaw identity consistent. Somniwing uses explicit Prismana form. Observation dates and official original URLs/old hashes recorded; identity is not original-file provenance or permission evidence.
- Extended built publication audit from a copied six-ID list to the complete rejection registry (16 identities). It checks all318 discoverable HTML documents for wrong-image leakage across cards/body/social metadata/schema and accessible detail placeholders.
- The new audit exposed abbreviated initial HTML on some additional creature pages. All120 published English creature detail routes now render the actual React body before JavaScript, with source scope, FAQs and singleH1 verified against the real component. Existing client content and gameplay review/revision dates retained; no mass freshness change. Five unverified noindex entries retain their previous boundary.
- QA:75tests,14release checks and low-value audit passed;120 complete initial bodies;358 prerendered/318discoverable routes. Celestis defaultdesktop and390pxmobile singleH1/no overflow/accessible fallback. content482.20kB/gzip124.04kB,no>500kB warning. Node24.18 verified;Node22 untested.
- Evidence and publication verification: archive research/image-identity-batch2-2026-12-02/. No new GSC/Bing data or measured uplift claimed. Remaining image inventory requires further checks.

- Production verified after86abc61: Cloudflare Pages completed successfully;10/10 corrected detail URLs return200 with selfcanonical,singleH1,accessible placeholder and complete initial main identical to built React body. No rejected batch portraits found on these pages. Live Celestis browser render also verified and screenshot saved. Implementation committed/pushed/deployed; final verification note retained locally after publication.


## 2026-12-02: Third portrait identity review

- Base true upstream86abc61. Twelve exact Basic Wiki portraits inspected: Tubster, Sparki, Flamerion, Eko and Eklue assignments disagree with official illustrations and are suppressed globally using accessible initials. Budsquire, Thornblade, Melloblum, Pomegg, Pomawk, Dewy and Fragrancier identities consistent. Exact sources, original illustration URLs, old hashes and observation date retained in archive research/image-identity-batch3-2026-12-02/.
- Cumulative35 assignments reviewed,21 rejected/14 identity consistent; remaining inventory not fully verified. No original-file permission claim, replacement artwork copied, gameplay changes, mass revision-date refresh, or fresh search-performance claim. Registry-driven regression and built all-discoverable-route publication checks cover new entries.
- QA:75/75 tests,14 release checks,low-value audit and diff whitespace passed. All318 discoverable initial HTML checked for21 rejected assignments;120 complete initial bodies remain verified. Five corrected detail pages checked at desktop/default and390px: singleH1,accessible fallback,no document overflow.358 prerendered routes,content483.34kB/gzip124.27kB,no>500kB warning. Node24.18 verified;Node22 untested. Publication pending.

- Production verified afterefe381c: Cloudflare Pages success;5/5 corrected URLs200,selfcanonical,singleH1,accessible placeholder,complete initial main matches build and rejected batch portraits absent. Live Tubster browser render confirmed; production screenshot and HTTP evidence saved in archive research/image-identity-batch3-2026-12-02/. Implementation committed/pushed/deployed; this final verification note retained locally.


## 2026-12-02: Complete active portrait identity inventory

- Base true upstream efe381c. Finished all47 remaining active portrait assignments:12 wrong (Popota, Piopiota, Panpanta, Shelly, Sheldon, Sherro, Baleetle, Waleetle, Bouldus, Cubbo, Grizbo, Pebbling) suppressed globally through existing accessible initials;35 visually consistent with exact selected-form official Wiki illustrations.
- Cumulative82 comparisons:33 rejected/49 consistent. All125 records accounted for:49 retained,33 rejected,43 already without assigned portrait. Every active portrait now reviewed. Local evidence: research/image-identity-completion-2026-12-02/ with47 source/illustration URLs,observation dates,asset hashes and125-record ledger. Identity consistency does not establish original-file provenance/permission; no artwork copied/hotlinked or gameplay/revision dates refreshed.
- Added retained-image-identities.json and active-inventory fingerprint/source regression guard so unreviewed/replaced portraits cannot silently return. Existing publication audit checks every discoverable HTML for complete rejection registry leakage and120 full English initial bodies.
- QA: 76/76 tests, 14 release checks, low-value audit and diff whitespace passed. All318 discoverable HTML checked against33 rejected portraits;120 complete creature initial bodies. Twelve corrected detail pages verified at desktop and390px: singleH1, accessible fallback, no rejected portrait or horizontal overflow. 358 prerendered routes; Node24.18 tested, Node22 untested. Publication pending.


- Production verified after a6c4a41: Cloudflare Pages completed successfully;12/12 corrected detail URLs return200 with selfcanonical,singleH1,accessible placeholder and full initial main identical to local build. All rejected batch portraits absent. Live Popota browser verified and screenshot saved. All active assigned creature portraits now identity-reviewed;125-record ledger retained locally. Implementation committed/pushed/deployed; final production verification note retained locally. Content485.75kB/gzip124.70kB, no>500kB warning.

## 2026-12-03: Season settlement and dated December fixes

- Base true upstream a6c4a41. Browser-verified official Season 1 wrap-up (100359, published December 2) and refreshed Known Issues & Fixes (100275, header December 2 with December 1 / November 27 sections). Observation December 3; full visible source text retained in archive research/december-rollover-2026-12-03/. No independent gameplay testing or fresh search-performance outcome claimed.
- Substantively updated ten existing guides: Season 2, Egg Heist guide/rules/rewards, Homeland, Holo-Battle, Prismatic Energy, known issues, Return to Idyll and multiplayer. Added regional season/earlier Egg Heist deadlines, rank/Talent resets, box-versus-egg pools, Irisalis continuation, stamp conversions, retained assets and manual Sim-versus-mailed Interlink reward distinction. Corrected expired Home exchange wording and removed superseded claims; no invented maintenance completion hour, conversion rate or PvP return date.
- Updates, events and weekly-plan hubs expose settlement actions; beginner guide cross-reference updated. Season settlement overrides older calendar placeholders. Deadline-only events keep unknown starts and cautious availability rather than fabricated timestamps. Fixed weekly-plan client H1; complete initial React body for multiplayer, with publication regression covering all ten revised guides. Topic bodies stay deferred.
- QA:79/79 tests,14 release checks,low-value audit and diff whitespace passed;358 prerendered routes/318 discoverable pages,120 complete creature bodies and10 complete season guide bodies. All13 principal revised URLs checked at desktop and390px with singleH1/no document overflow. Content489.17kB/gzip125.81kB, no>500kB warning. Node24.18 tested;Node22 untested. No measured ranking/CTR improvement asserted. Production publication pending.

- Production verified after ea95c97: main pushed and Cloudflare Pages completed successfully. All13 principal updated URLs return200 with singleH1,selfcanonical,December3 revision and full initial main identical to the local checked build. Live Season2 page browser-confirmed; screenshot and HTTP evidence saved in archive research/december-rollover-2026-12-03/. Archive source files synchronized; archive snapshot history not pushed. Final production note retained locally after publication.

## 2026-12-03: Five search-intent community and mode updates

- Base upstream ea95c97. Read signed-in GSC/Bing through Chrome: GSC still November2–29 40clicks/1348impressions/3%/27.8, no post-update outcome evidence. Bing7d November25–December1 now16clicks/773impressions/2.07%; same-period revised total supersedes earlier673, not new-period growth. Web query opportunities: Reddit48impressions/0clicks/9.02, server status17/0/4.29, maintenance11/3/1.64, schedule7/0/7, Companion Mode unavailable4/0/6.75; Discord2/0/8. No private dashboard/session/account data saved.
- Five existing URLs: Reddit, Discord, server status, PvP, co-op. Reverified homepage invite and December2 wrap-up plus October27 mode rules; read Reddit’s new December Q&A/recruitment and sidebar. Added current destinations, task tables, activity-versus-server clocks, mode-specific closure and invitation diagnosis. No fabricated live status, maintenance completion hour, PvP return date or universal error fix. Community rules interpreted only for navigation; no gameplay claims sourced to replies. Only five page revision dates changed.
- Kept topic prose deferred; decisions trigger complete initial React HTML, now publication-guarded for all five. 80/80tests,14releasechecks,low-value audit passed;120complete creature bodies/318discoverable routes/358prerendered. Five pages at1280px and390px singleH1/no document overflow. content489.42kB/gzip125.87kB; Node24.18 verified, declared22 not exercised.
- Evidence: archive research/search-support-2026-12-03/README.md, public sources and browser QA. Content-gap corrections supplement observed demand; not five proven high-volume queries. Production verification pending; no measured ranking or CTR uplift.


- Production verified after a88014c: pushed main, Cloudflare Pages completed successfully. All five public URLs return200/singleH1/selfcanonical/December3revision; four initial main bodies exactly match build, server status matches after decoding the single Cloudflare email-protection href rewrite. Live browser confirms the support href resolves back to mailto:support_en@aniimo.com, updated heading/intro present. No content discrepancy remains. Screenshot and HTTP results in research/search-support-2026-12-03/. Final verification note retained locally after publication.


## 2026-12-03: Full discoverable publication and remaining access-intent updates

- Base true upstream a88014c. Audited318 discoverable routes;16 substantive URL updates (13 topics plus home/events/download). Browser verified live Steam, US Xbox and September14 official FAQ; corrected beta/client, launch-clock, Game Pass cloud-plan, capture and store/account guidance without invented Deck performance or capture probabilities. Old wishlist is already a301; its useful instructions are on download instead. Only substantively revised dates refreshed.
- All318 discoverable pages now publish actual complete React initial bodies, singleH1 guarded. Fixed database prerender props. Portuguese related links, language switching and hreflang only advertise actual published detail translations; other creature links use exact English destinations. Added published-locale and access-guide regression checks; removed obsolete overrides masking new topic originals.
- QA:83/83tests,14releasechecks,low-valueaudit and diffwhitespace passed.358prerender routes/318discoverable/120verified creatures.20 representative URLs desktop1280px/mobile390px singleH1/no horizontal overflow. Node24.18 tested, declared22 untested. Public evidence/routeledger/browserQA in archive research/full-site-search-2026-12-03/. Not all318 gameplay facts re-tested.
- Fresh GSC November4–December1:36clicks/1280impressions/2.8%CTR/29.2position; different window from prior40/1348. No December2–3 ranking uplift measurable yet. Track same queries/pages at7/14/28days after recrawl. Production verification pending.

- Production verified after8ef9130: main pushed; Cloudflare Pages completed successfully.318/318 discoverable URLs return200,selfcanonical,singleH1 and initial main text matching local build (Cloudflare email protection normalized). Live GamePass guide confirmed in browser; screenshot, deployment and full HTTP evidence in archive research/full-site-search-2026-12-03/. All19 changed files safely synchronized to archive without conflicts; snapshot history not pushed. Final verification note retained locally after publication.


## 2026-12-03: Five-track preview, acquisition, variants and mobile update

- Base true upstream 8ef9130. Browser-read December3 Season2 preview100372, refreshed settlement100359, September14 platform FAQ100089 and exact Scorchhowl Basic/Thunderstorm/Prismana plus Nimbi Basic/Rainfall Wiki pages. Public evidence and20-route ledger saved in archive research/five-track-update-2026-12-03/. No independent gameplay test or fresh ranking uplift claimed.
- Substantively revised20 canonical pages: five season/mechanics guides, catch and Aniipod guides, location/evolution indexes, three mobile platform guides, four creature details and four localized release/tracker entries. Added per-reward acquisition dates, dated Vein Abundance calendar, Home event sequence and Egg Heist additions. Removed superseded preview paragraphs rather than retaining contradictory unknown-date statements.
- Sparkelf Basic continuation requires existing Flame Cookie Formula; Prismana is a chance through RV dispatches, separate from unavailable cosmetics. Irisalis Petals/named unused pods/unlocked uncaught Rift retain distinct continuation steps. Variant comparison preserves identical displayed stats/skills and different elements without invented unlock recipes. Mobile/iOS/Android canonical routes now load their distinct guide and matching FAQ schema; same account AND server, no PC Quick Repair applied to phones. Removed stale preregistration screenshots; fixed platform grid/title clipping.
- QA:87/87 tests,14 release checks,low-value audit and diff whitespace passed;358 prerendered/318 discoverable/120 verified creature bodies. All20 changed initial HTML have selfcanonical,singleH1,December3 dateModified and full React main; desktop1280px/mobile390px checked for all20 plus all7 platform routes after grid repair. content497.12kB/gzip127.74kB,no>500kB warning. Node24.18 tested,declared22 untested. Production publication pending.

- Production verified after afd7b6e: main pushed; Cloudflare Pages completed successfully.20/20 changed canonical URLs return200,selfcanonical,singleH1,December3revision and complete initial main matching the checked build. Live Season2 browser confirmed; production screenshot/deploy/HTTP evidence retained in research/five-track-update-2026-12-03/.21 changed source/test/style/sitemap files safely synchronized to archive without conflicts, checkpoint appended. Snapshot history not pushed. Final verification note retained locally after publication.

## 2026-12-04: Season calendar, Scrubbit forms and search discovery

- Base true upstream afd7b6e. Browser verified December3 preview100372 and exact Scrubbit Basic/Rainfall Wiki pages. Seven existing canonical pages revised: Scrubbit, Prismatic Energy, Season2, events, weekly-plan, map and characters. Public source notes/route ledger/QA in archive research/season-calendar-2026-12-04/. No speculative Jartillary/Stashix/Stromp detail records: their dated acquisition sections belong to the existing phase guide until form-specific records are available.
- Added paired phase dates/areas, Field Research start with unknown end/reset, and A Legendary Reunion distinct from Tempestra. Compared Scrubbit Basic/Rainfall displayed stats/skills while keeping future Prismana combat unknown. Map and creature-name metadata now describe actual lookup answers; no new measured CTR uplift claimed. Search dashboard dates still precede recent releases, so historical windows are opportunity signals only.
- Fixed open-ended date-only event validation without invented end dates or Active status; filtered ended repeatable activities from weekly plan. Event registry uses a separate static chunk (not reduced total first-load JS). Only seven substantive revision dates refreshed. Preserved older exact-form review dates and clarified selected variant review scope.
- QA:90/90 tests,14 release checks,low-value audit,diff whitespace and7/7 initial HTML checks passed. All seven routes desktop/default and390px: singleH1/no document overflow.358 prerendered/318 discoverable/120 verified creature bodies; content461.60kB/gzip116.88kB and event-calendar39.09kB/gzip13.14kB; no>500kB warning. Node24.18 tested,declared22 untested. Production publication pending.

## 2026-12-05: Four deadline and reward action updates

- Base true upstream 3ea597a. Background browser re-read official October27/November12/November26 notices and December3 settlement, plus visible news directory. Sources and observation dates retained in archive research/closing-actions-2026-12-05/. No newly published December5 update or fresh search-performance result claimed.
- Four existing canonical URLs: Gracewing reset, Aniimo Dash, Glameep and Gracewing. Added refund-versus-progression table, four weekly quest/mode matrix, optional rebuild and eligibility checks, final Prismana return regions/StudentII/server-specific deadlines, direct links and FAQs. Gracewing shared reset instant is distinct from Glameep regional clocks. Older Dash track cutoff is59min later than newer season end; planning advice uses earlier deadline without inventing a revised Dash shutdown or currency/mail guarantee.
- Only four substantive page revisions advanced toDecember5; exact-form combat review dates remainDecember1. Deferred topic/creature bodies preserved. QA:92/92 tests,14 release checks,low-value audit and diffwhitespace passed;358 prerendered/318 discoverable/120 complete creature bodies. Four URLs desktop1280px/mobile390px singleH1/no document overflow. content467.22kB/gzip118.51kB,no>500kB warning. Node24.18 tested;declared22 untested. Commit/deployment verification pending.
