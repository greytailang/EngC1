# 提取学习材料：完整提示词与格式说明

网站的「剧集学习 → 导入剧集 → 生成提示词与格式」现在提供可填写剧名、自由季集范围、学习目标和学习侧重的页面，并可直接复制提示词。也可以复制下文，并同时提供 `templates/episode-pack.json`。模板里的 Example Show 是演示，不是真实剧本。

## 可直接复制的提示词

请为 English in Focus 英语学习网站整理【剧名】【第几季第几集】的学习材料。学习者目标为 B2→C1，重视精准表达、理解真实语流，以及把表达用于自己的观点。请阅读我提供的 JSON 模板，输出一个合法的 UTF-8 JSON 文件，不要输出 JavaScript、注释或 Markdown 围栏。

1. 先核对剧名、年份、季、集编号和集标题。寻找合法可访问的剧本或字幕；检查正文确实包含该集对话，不把导航页当成剧本。记录来源 HTTPS URL。找不到或不能核实时明确说明，不编造剧中台词，不把推测写成已核实事实。
2. 严格按学习者目标选词：B2→C1 时，B1 或 B2 初级常见词不作为独立 word；若简单词在本集有重要用法，以具体的多词搭配、短语或句型收录并解释价值。只有具有 C1 左右迁移价值的词才单独收录。提取约 8–12 项高价值本集表达，不为凑数量加入基础词。优先短语动词、固定搭配、习语、委婉表达、讽刺或潜台词。难度和 priority 是编辑判断，不冒充标准化测评。
3. 每项填写 en、IPA 音标 ipa、符合此处语境的中文释义 zh、常用搭配 collocations、用法 note、场景 scene、词条类型 kind（word/phrase/pattern）、origin（episode/topic）、来源 source、主题 category。note 解释语气、适用关系、可分短语动词的代词位置、重要易错点；不为所有表达机械补同样内容。
4. example 与 translation 必须是原创迁移例句及中文翻译，不冒充剧中原句。若能准确核验原句，可另加 originalQuote、originalTranslation、speaker、sourceUrl、verification:"verified"；这些字段成套提供。无法核实则省略整套引用字段，只保留检索锚点 searchAnchor。原句保持简短必要，不输出整集剧本。不填视频时间戳，除非明确匹配用户片源。
5. 补充 2–4 项围绕该集观点主题的高迁移表达，origin:"topic"。这类表达须明确是原创拓展，不声称剧中出现。
6. 写一个开放式观点题 question 及 questionZh，允许不同立场，适合用 3–5 句表达。guide 提示如何给理由、具体例子、条件和例外，不给唯一标准观点。挑选内容时考虑它能否帮助讨论该问题。
7. 填写 listeningCues，恰好三项，role 分别为 sound、meaning、output。每项 expressionId 关联本文件中不同的 origin:"episode" 表达 ID，scene 说明实际定位，task 是针对该场景的听力任务。sound 关注真实语流边界、重音、连弱读；meaning 关注上下文、语气和潜台词；output 关注这句话的交际作用与迁移。未经音频核实，不断言某处一定发生某种弱读。
8. id 使用稳定、小写英文数字连字符，例如 modern-family-s01e02、modern-family-s01e02-01。更新已有词条时沿用原 ID，不能因排序改变 ID；不要更改已有表达所指的内容。相同表达出现在不同集，可有各集 occurrence ID，网站会按标准化英文连接学习记录；明显不同义项应写清限定。
9. 不包含任何用户状态、due、attempts、完成标记、个人草稿、初始熟悉程度或登录信息。不要写 HTML。所有链接必须是 HTTPS；不知道观看链接时用空字符串。
10. 按模板顶层输出 schemaVersion:1、id、title、vocabulary:[]、episodes:[...]。单独补充词汇时放 vocabulary，episodes 留空；剧集的词汇放其 expressions，不重复复制进 vocabulary。每集至少 3 项本集表达、最多 100 项表达；通常本集 8–12 项加拓展 2–4 项。若未找到足够可靠内容，应说明缺失，不硬凑。
11. 最后自查 ID 唯一、JSON 语法、所有必填字段齐全、season/number/code 一致、原句出处及译文匹配、例句自然、IPA 合理、观点题与选词相关。如果无法满足真实来源要求，先报告缺口，不生成虚假的完整数据。
12. 单文件最多 450 KB、100 集，每集最多 100 项表达。建议每批只生成 1–3 集；如果请求整季或跨季范围，分成多个文件，每个文件独立完整，使用不同 pack id，同一集只出现一次。个人材料及学习记录合计还需控制在约 480 KB 内。上传会先检查季、集、表达和重复内容，再由用户确认保存。

## 数据格式

- `schemaVersion`：固定为 `1`；`id`：材料包稳定 ID；`title`：材料包标题。
- `vocabulary`：独立词汇数组；`episodes`：剧集数组。两者都要有，无内容用 `[]`。
- 每集必填：`id, show, season, number, code, title, summary, theme, question, questionZh, guide, expressions`。`url` 为剧本，`watchUrl` 为观看页，未知可空。
- 每个新词条必填：`id, en, ipa, zh, collocations, example, translation, kind, origin, source, note, scene`。建议加 `category`、`level`（B1/B2/C1/C2）、`priority`（1–5，5 最高）。`legacy:true` 仅用于既有数据兼容，新内容不要使用。
- 引用字段与精听字段见上面的第 4、7 条；完整结构以模板为准。
- 内容与学习记录分离。原 ID 修改释义可保留学习记录；改 ID 等于新条目。

## 在 GitHub 增加或更新内容

1. 打开仓库 `data/episodes/`。按剧名/季分目录；例如 `data/episodes/modern-family/season-01/s01e02.json`。独立词库放 `data/vocabulary/`。
2. 更新已有集：打开对应文件，点铅笔，替换 JSON，保留材料包、剧集与词条 ID，提交更改。
3. 新增集：用 **Add file → Create new file**，填写上面的路径并粘贴 JSON，提交更改。
4. 打开 `data/catalog.json`，把新文件的完整仓库相对路径加到 `packs` 数组。更新已有文件不需要重复加目录项。注意逗号，不允许重复路径。
5. 到 Actions 查看 **Validate and publish**。检查通过后才发布，失败时打开日志按字段路径修正。仓库只提交 JSON 也会自动重新构建，无需手改 dist。
6. 刷新网站。新剧的 `show` 会自动进入右上角切换器，季/集自动归类。GitHub 内容更新会同时供 ChatGPT 站点读取；网络失败时使用备用版本，稍后刷新重试。
7. 个人使用、先行试验：页面底部“我的学习材料”上传或粘贴同格式 JSON，检查通过后保存。仅进入自己的存档，不会自动提交 GitHub。登录后与自己的其他设备同步。

## 数据如何影响学习

候选按个人新词/待复习、语块价值、编辑 priority 排序，已掌握和基础表达降权；最多十项本集表达优先展示，其余保留。精听三个角色分别选不同表达；优先使用已填写的场景任务。观点提示优先使用明确的主题拓展、句型和可用于本题的例句。复习以原有 canonical ID、due 和 attempts 为准，加载或更新内容不重置进度。自动筛选是启发式，不能替代原句与语用的人工核验。
