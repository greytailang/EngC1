# English in Focus

B2–C1 英语学习：真人听力、阅读、精准表达、跟剧学习和个人词汇复习。

## 使用

Google 登录后自动同步进度。首次从原 ChatGPT 站点迁移：在原站导出 JSON，在新站登录同一 Google 账号后导入。两边登录同一账号后使用同一英语存档；未登录时各自在本机保存。请先保存原导出文件作为备份。

## 补充学习内容

- [完整生成提示词、数据格式和 GitHub 操作步骤](CONTENT_PROMPT.md)
- [可直接交给其他工具的 JSON 模板](templates/episode-pack.json)
- `data/vocabulary/`：独立词库。
- `data/episodes/<show>/season-XX/`：每集一个 JSON 文件。
- `data/catalog.json`：材料文件清单，新增文件后在这里登记。
- `data/practice/precision.json`：精准表达题库。
- 页面底部“我的学习材料”：上传/粘贴同格式 JSON，私有保存、校验和编辑。

修改已有内容请保留 ID。个人状态、到期时间、回忆次数、草稿和原站私人词库存于用户自己的存档，不写入公共内容文件。原站导出文件会携带私人词库，导入后恢复。

两站均优先读取本仓库 Actions 校验、构建并发布的 content.json；失败时使用随站备用内容。网页上传不会自动提交仓库。仓库数据通过 Actions 校验后才更新线上内容包，新增内容无需逐文件网络请求。

## 开发与部署

无需安装依赖：Node.js 22+，`npm test`、`npm run build`。`dist/` 是生成物，不手工编辑、不提交。GitHub Pages 的 Source 设置为 GitHub Actions，main 更新后自动验证并发布。样式与功能代码在 `src/`，两站通过同一次构建更新功能；仅修改 data 后无需重新发布 ChatGPT 站点。

Firebase 项目：`tool-1c6dc`，Web 应用 English in Focus。存档为 `englishProgress/{uid}`，仅本人 Google 身份可读写。公共 Firebase 配置不是管理员密钥。联合规则保留另外两个应用的存档访问；部署前核对线上规则，不要用单应用规则覆盖全项目。

引用的影视原句与外部音频属于各自权利人；原创迁移例句单独标明。没有为本仓库添加通用开源许可证。
