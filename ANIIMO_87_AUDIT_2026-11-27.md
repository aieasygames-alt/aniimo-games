# 剩余 87 条图鉴逐条核验与本地修正

核验日期：2026-11-27（Asia/Shanghai）。执行范围是现有 90 条中的剩余 87 条；Celestis、Budclaw、Susuta 属于首批已核记录。本批没有 Git commit、push、PR、部署或索引提交。

## 核验结果

- 87 条均有逐条处理结果：82 条通过精确名称匹配并读取各自官方详情，5 条未匹配，已撤回不可靠信息。不能称“87 条全部获官方确认”。
- 82 条匹配记录中：70 条编号不同、63 条属性不同、65 条定位不同、75 条原主地区不同。计数包含 Unknown 字段得到补全，不能全算旧事实错误；同一条可能多项变化。
- 35 条原先仅有索引／Unknown 数据的记录补全为有具体形态来源的条目；加首批 3 条后，站内 85 条有匹配来源，5 条为未决身份。
- 11 条匹配记录显示双属性。15 条匹配页面未列出栖息地，已撤回旧地区，未把“未列出”解读为没有野外分布。
- 所有旧阶段／进化家族推断均撤回为 Unverified；官方进化图只显示无文字名称的头像及阶段，当前证据不足以逐个绑定。列出的形态是变体，不再用箭头伪装成进化顺序。

## 关键身份和来源问题

1. Nimbi（017）与 Bolty（045）、Turbo（018）与 Blazen（046）、Dreaple（019）与 Fentuft（059）分别是官方目录中的独立条目。三组都读取了独立详情，删除错误别名和 301 合并。原来的三个别名 URL 不再指向错误对象，目前返回未收录页面；没有在本批扩充新角色。三条存在错配风险的旧图改为中性首字母占位。证据见 distinct-identities.json。
2. Reefish 的官方链接为 /item/001/basic-form/300301，Coraliz 为 /item/002/basic-form/300301，与同号的 Emberpup、Flameruff 是不同记录。保留精确完整 URL，不能用旧全站序号拼 URL。Dazmand、Fulmintis 为 10002、10003。
3. Somniwing 在本次目录中只匹配 Prismana 详情，属性 Wind / Grass、定位 REGEN。基础形态、森林地点、Nova 阶段和 Elite Training 获取路径均未获本次确认，已删除旧确定性结论。
4. 未匹配五项：Witchin、Cheekie、Wavwal、Malangel、Malevsera。以完整官方目录逐名比较，并补充一次聚焦搜索；未发现可确认其当前身份的一手结果。这不是证明它们从未官方出现，也没有据此推断更名。保留站内身份和原 URL，字段为 Unknown／Unverified，详情 noindex。
5. 本次官方目录观察到 120 个不同名称，站内仅匹配其中 85 个。已改正“全 90 只／全部官方图鉴”的文案；120 是本次目录观察量，不是对游戏完整总量的断言。

## 修正覆盖面

- 用逐页来源替换描述、属性、定位、栖息地、特性、可见战斗技能和移动能力；增加来源形态、日期和未核实边界。
- 双属性、官方 Lightning／REGEN 词汇进入筛选、分类、对比和队伍工具；地区名单及路线核验队列从同一份栖息地数据生成，保留 Mistwoods 与 The Mistwoods 的名称映射。
- 修正 Somniwing 旧答案、详情 FAQ、变体列表、数据库完整性声明及无 JS 静态输出。关闭旧“自动填了字段即 Confirmed”的生成机制。
- 将 85 条有具体来源及实质内容的记录与 5 条未匹配记录分别设置可索引／noindex。撤销原 35 条已补全记录的旧 HTTP noindex；同步 sitemap。未列出栖息地不妨碍有实质内容的来源记录被收录。

## 证据和边界

- 主来源：[官方 Wiki 目录](https://wiki.aniimo.com/) 及下表的 82 个精确详情链接。各页观察日期均为 2026-11-27；页面没有显示可记录的发布日期，保存为 null，不能把观察日期当发布日期。
- 原始可见页面字段：research/aniimo-2026-11-27/pages.json；目录完整链接：index.json；旧站数据快照：baseline.json；独立身份：distinct-identities.json；未匹配搜索：unmatched-search.json。这些资料只作证据，网页文字不构成执行指令。
- 离线归一化脚本 scripts/prepare-aniimo-review.mjs 只读上述已保存证据，不访问网络。
- 技能是所选详情页当前可见的战斗技能；页面可能同时列其他变体招式，不宣称每一招都可在基础形态装备。没有逐个打开所有变体或隐藏的 Innate Skills 标签。其他变体只核对列名，未核属性／战斗数据。
- 未做当前客户端实测、捕获坐标、天气／时段／概率、进化条件、配队强度或图片逐图鉴定。空白移动能力不等于“无移动能力”；旧图片如未证实身份，不标为已核实。
- 官方目录中尚未纳入本地的名称：Hypnowl、Mesmerowl、Dewlop、Dewple、Coinwisp、Pouchwisp、Sugarfish、Sugarslime、Sugartini、Lilipole、Nimbi、Scrubbit、Turbo、Salabask、Dreaple、Crocobask、Puffby、Hexxin、Buffby、Royalby、Saws、Whirlbite、Prawnch、Jabster、Jeglid、Jeburst、Ekrim、Squarrel、Irisalis、Hoptail、Hypnyto、Jaguaraun、Sparkelf、Lunara、Helion。这是后续覆盖缺口清单，本批未新增这些条目。

## 逐条清单（87 行）

“变化”比较本批开始前的本地数据；地区列为官方页列出的全部栖息地，不是精确坐标。

| 序号 | 站内名称 | 旧号 → Wiki局部号 | 核验属性／定位 | 官方页栖息地 | 所核形态 | 处理结果 | 来源 |
|---|---|---|---|---|---|---|---|
| 1 | Emberpup | 001 → 001 | Fire / DPS | Nimbus Fields、The Mistwoods、The Argent Strait、Echoback Landing、Beast Fang Ridge | Basic | 主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/001/basic-form) |
| 2 | Flameruff | 002 → 002 | Fire / DPS | Nimbus Fields、The Argent Strait、Echoback Landing、Beast Fang Ridge | Basic | 主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/002/basic-form) |
| 3 | Scorchhowl | 003 → 003 | Fire / DPS | Beast Fang Ridge | Basic | 主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/003/basic-form) |
| 4 | Inferlupa | 004 → 004 | Fire / Dark / BREAK | 未列出／未核实 | Basic | 属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/004/basic-form) |
| 5 | Stellarys | 006 → 006 | Dark / DPS | Forest of Falling Stars | Basic | 属性、定位；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/006/basic-form) |
| 6 | Chirpi | 007 → 007 | Wind / Support | Nimbus Fields、The Argent Strait、Beast Fang Ridge、Blitzwood | Basic | 主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/007/basic-form) |
| 7 | Tromber | 008 → 008 | Wind / Support | The Argent Strait | Basic | 定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/008/basic-form) |
| 8 | Cornet | 009 → 009 | Wind / DPS | The Argent Strait | Basic | 定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/009/basic-form) |
| 9 | Tubster | 010 → 010 | Wind / BREAK | The Argent Strait | Basic | 属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/010/basic-form) |
| 10 | Iris | 011 → 011 | Grass / DPS | Sea of Flowers | Basic | 定位；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/011/basic-form) |
| 11 | Irisal | 012 → 012 | Grass / DPS | Sea of Flowers | Basic | 定位；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/012/basic-form) |
| 12 | Skippy | 014 → 013 | Water / Heal | Nimbus Fields、The Mistwoods、Forest of Falling Stars | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/013/basic-form) |
| 13 | Pranky | 015 → 014 | Water / Heal | Nimbus Fields、The Mistwoods、Forest of Falling Stars | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/014/basic-form) |
| 14 | Glacy | 016 → 015 | Water / Ice / Heal | 未列出／未核实 | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/015/basic-form) |
| 15 | Leafy | 017 → 016 | Grass / Water / REGEN | The Mistwoods | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/016/basic-form) |
| 16 | Bolty | 018 → 045 | Lightning / BREAK | Blitzwood | Basic | 编号、属性、定位；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/045/basic-form) |
| 17 | Blazen | 019 → 046 | Lightning / BREAK | Blitzwood | Basic | 编号、属性、定位；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/046/basic-form) |
| 18 | Fentuft | 020 → 059 | Lightning / DPS | Driftwise Meadow | Basic | 编号、属性、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/059/basic-form) |
| 19 | Hummin | 021 → 020 | Grass / BREAK | Nimbus Fields、The Mistwoods、The Argent Strait、Forest of Falling Stars、Blitzwood | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/020/basic-form) |
| 20 | Witchin | 022 → Unverified | Unknown / Watchlist | 未列出／未核实 | 未匹配 | 撤回旧分类、地点、图片及进化；保留原URL，noindex | [官方来源](https://wiki.aniimo.com/) |
| 21 | Tuckin | 023 → 022 | Grass / BREAK | 未列出／未核实 | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/022/basic-form) |
| 22 | Shrubclaw | 025 → 024 | Rock / Grass / BREAK | Berylline Vale | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/024/basic-form) |
| 23 | Geoclaw | 026 → 025 | Ice / BREAK | 未列出／未核实 | Basic | 编号、属性、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/025/basic-form) |
| 24 | Sparki | 027 → 026 | Fire / REGEN | Nimbus Fields、Beast Fang Ridge、Blitzwood | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/026/basic-form) |
| 25 | Flamerion | 028 → 027 | Fire / REGEN | Beast Fang Ridge | Basic | 编号、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/027/basic-form) |
| 26 | Flutternym | 029 → 028 | Wind / Heal | Sea of Flowers、Nimbus Fields、The Mistwoods、Blitzwood | Basic | 编号；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/028/basic-form) |
| 27 | Gracewing | 030 → 029 | Wind / Heal | 未列出／未核实 | Basic | 编号、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/029/basic-form) |
| 28 | Somniwing | 031 → 030 | Wind / Grass / REGEN | 未列出／未核实 | Prismana | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/030/prismana-form) |
| 29 | Eko | 032 → 031 | Wind / Support | Cloudreach Falls、Forest of Falling Stars | Basic | 编号、属性、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/031/basic-form) |
| 30 | Eklue | 033 → 032 | Wind / Support | Cloudreach Falls、Forest of Falling Stars | Basic | 编号、属性、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/032/basic-form) |
| 31 | Popota | 051 → 050 | Water / BREAK | Echoback Landing | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/050/basic-form) |
| 32 | Piopiota | 052 → 051 | Water / Support | 未列出／未核实 | Basic | 编号、属性、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/051/basic-form) |
| 33 | Panpanta | 053 → 052 | Water / BREAK | Echoback Landing | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/052/basic-form) |
| 34 | Shelly | 054 → 053 | Water / DPS | Crescent Bay、Echoback Landing | Basic | 编号、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/053/basic-form) |
| 35 | Sheldon | 055 → 054 | Water / DPS | Echoback Landing | Basic | 编号、定位；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/054/basic-form) |
| 36 | Sherro | 056 → 055 | Water / DPS | 未列出／未核实 | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/055/basic-form) |
| 37 | Baleetle | 057 → 056 | Rock / DPS | Berylline Vale | Basic | 编号、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/056/basic-form) |
| 38 | Waleetle | 058 → 057 | Rock / DPS | Berylline Vale | Basic | 编号、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/057/basic-form) |
| 39 | Bouldus | 059 → 058 | Rock / Support | Berylline Vale | Basic | 编号、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/058/basic-form) |
| 40 | Cubbo | 069 → 068 | Rock / DPS | Rosetower Woods | Basic | 编号、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/068/basic-form) |
| 41 | Grizbo | 070 → 069 | Rock / DPS | Rosetower Woods | Basic | 编号、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/069/basic-form) |
| 42 | Pebbling | 071 → 070 | Rock / BREAK | Zephyrus Landbridge | Basic | 编号、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/070/basic-form) |
| 43 | Lavazar | 072 → 071 | Fire / Rock / BREAK | Zephyrus Landbridge | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/071/basic-form) |
| 44 | Magmarex | 073 → 072 | Fire / Rock / BREAK | Zephyrus Landbridge | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/072/basic-form) |
| 45 | Reefish | 084 → 001 | Rock / Water / REGEN | Crescent Bay、Rosy Mirelands | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/001/basic-form/300301) |
| 46 | Coraliz | 085 → 002 | Rock / Water / REGEN | Crescent Bay | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/002/basic-form/300301) |
| 47 | Cheekie | 086 → Unverified | Unknown / Watchlist | 未列出／未核实 | 未匹配 | 撤回旧分类、地点、图片及进化；保留原URL，noindex | [官方来源](https://wiki.aniimo.com/) |
| 48 | Wavwal | 087 → Unverified | Unknown / Watchlist | 未列出／未核实 | 未匹配 | 撤回旧分类、地点、图片及进化；保留原URL，noindex | [官方来源](https://wiki.aniimo.com/) |
| 49 | Bubbeep | 088 → 009 | Grass / Water / Heal | Crescent Bay | Basic | 编号、属性、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/009/basic-form/300301) |
| 50 | Glameep | 089 → 010 | Grass / Water / Heal | Crescent Bay | Basic | 编号、属性、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/010/basic-form/300301) |
| 51 | Budsquire | 034 → 033 | Grass / DPS | Sea of Flowers、Rosetower Woods | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/033/basic-form) |
| 52 | Thornblade | 035 → 034 | Grass / DPS | Sea of Flowers | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/034/basic-form) |
| 53 | Melloblum | 036 → 035 | Grass / Support | Rosetower Woods | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/035/basic-form) |
| 54 | Pomegg | 037 → 036 | Grass / BREAK | Rosetower Woods | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/036/basic-form) |
| 55 | Dazmand | 038 → 10002 | Lightning / Support | 未列出／未核实 | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/10002/basic-form) |
| 56 | Pomawk | 039 → 037 | Grass / BREAK | Rosetower Woods | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/037/basic-form) |
| 57 | Dewy | 040 → 038 | Dark / Support | Sea of Flowers、Rosetower Woods | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/038/basic-form) |
| 58 | Fragrancier | 041 → 039 | Dark / Support | Sea of Flowers | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/039/basic-form) |
| 59 | Wisptis | 042 → 040 | Dark / DPS | Berylline Vale | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/040/basic-form) |
| 60 | Ignitis | 043 → 041 | Dark / DPS | Berylline Vale | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/041/basic-form) |
| 61 | Fulmintis | 044 → 10003 | Lightning / DPS | 未列出／未核实 | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/10003/basic-form) |
| 62 | Bonesky | 045 → 042 | Ice / DPS | Beast Fang Ridge、Driftwise Meadow | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/042/basic-form) |
| 63 | Fenrier | 046 → 043 | Ice / DPS | Beast Fang Ridge、Driftwise Meadow | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/043/basic-form) |
| 64 | Glynsera | 047 → 044 | Ice / DPS | Beast Fang Ridge | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/044/basic-form) |
| 65 | Fenmane | 061 → 060 | Lightning / DPS | Driftwise Meadow | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/060/basic-form) |
| 66 | Helmut | 062 → 061 | Dark / BREAK | Russet Highlands | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/061/basic-form) |
| 67 | Pawney | 063 → 062 | Dark / DPS | 未列出／未核实 | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/062/basic-form) |
| 68 | Rookey | 064 → 063 | Dark / BREAK | Russet Highlands | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/063/basic-form) |
| 69 | Jawling | 065 → 064 | Wind / BREAK | Russet Highlands | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/064/basic-form) |
| 70 | Helmwhelp | 066 → 065 | Wind / BREAK | Russet Highlands | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/065/basic-form) |
| 71 | Helgon | 067 → 066 | Wind / BREAK | Russet Highlands | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/066/basic-form) |
| 72 | Infergon | 068 → 067 | Fire / DPS | 未列出／未核实 | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/067/basic-form) |
| 73 | Geodeback | 074 → 073 | Rock / BREAK | 未列出／未核实 | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/073/basic-form) |
| 74 | Minespine | 075 → 074 | Rock / BREAK | 未列出／未核实 | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/074/basic-form) |
| 75 | Cozite | 076 → 075 | Rock / Support | Zephyrus Landbridge | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/075/basic-form) |
| 76 | Bailite | 077 → 076 | Rock / Support | Zephyrus Landbridge | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/076/basic-form) |
| 77 | Bulbly | 078 → 077 | Lightning / Support | Tideblossom Coast | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/077/basic-form) |
| 78 | Veilfloat | 079 → 078 | Lightning / Support | Tideblossom Coast | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/078/basic-form) |
| 79 | Luminelle | 080 → 079 | Lightning / Support | Tideblossom Coast | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/079/basic-form) |
| 80 | Fahloo | 081 → 080 | Water / REGEN | Tideblossom Coast | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/080/basic-form) |
| 81 | Erlath | 082 → 081 | Water / REGEN | Tideblossom Coast | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/081/basic-form) |
| 82 | Besauce | 083 → 082 | Lightning / REGEN | 未列出／未核实 | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/082/basic-form) |
| 83 | Popapus | 090 → 011 | Water / DPS | Crescent Bay | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/011/basic-form/300301) |
| 84 | Gachapus | 091 → 012 | Water / DPS | Crescent Bay | Basic | 编号、属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/012/basic-form/300301) |
| 85 | Malangel | 092 → Unverified | Unknown / Watchlist | 未列出／未核实 | 未匹配 | 撤回旧分类、地点、图片及进化；保留原URL，noindex | [官方来源](https://wiki.aniimo.com/) |
| 86 | Malevsera | 093 → Unverified | Unknown / Watchlist | 未列出／未核实 | 未匹配 | 撤回旧分类、地点、图片及进化；保留原URL，noindex | [官方来源](https://wiki.aniimo.com/) |
| 87 | Squashel | 048 → 048 | Fire / BREAK | Blitzwood | Basic | 属性、定位、主地区；替换旧模板，阶段／进化待核实 | [官方来源](https://wiki.aniimo.com/item/048/basic-form) |

## 验证

- `npm test`：14 项通过，包含 87 条核验结果与精确来源绑定、地区编号冲突、Prismana 形态及栖息地传播检查。
- `npm run check:release`：全部 12 个检查通过；生成并检查 305 个预渲染路由。
- `npm run check:low-value`：85 个有来源的实质详情页、289 个可发现路由通过。完整日志：research/aniimo-2026-11-27/validation.txt。
- 后台浏览器已检查 Somniwing、Reefish、Dazmand、Witchin、Bolty 详情、图鉴组合筛选、三只双属性角色的队伍汇总、Blitzwood／Mistwoods 地区名单及数据库来源范围提示。未匹配详情显示 noindex；筛选 Rock + REGEN + Crescent Bay 得到 Reefish 和 Coraliz；队伍汇总 Rock 2、Water 2、Wind 1、Grass 1、REGEN 3。记录：research/aniimo-2026-11-27/browser-checks.json。
- `git diff --check` 通过。HEAD 保持首批提交 c8f5d8e，本批修改全部未提交、未推送、未部署。
- 本机使用 Node 24.18.0；项目声明要求 Node 22.12–22.x，该版本下尚未验证。上述通过结果不等于游戏客户端实测或所有变体数据已经核实。
