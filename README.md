<p align="center"><img src="jano-192.png" width="76" alt=""></p>
<h1 align="center">Jano's Transfer</h1>
<p align="center"><strong>简体中文</strong>　·　<a href="./README.en.md">English</a></p>
<p align="center">粘贴 AI 回答或 Markdown，复制排好版的文字，或下载带公式和表格的 Word 与 PDF。<br>无需注册，文档在浏览器本地转换。</p>
<p align="center"><a href="https://3496467457-code.github.io/Jano-s-Transfer/?lang=zh"><strong>打开网页版</strong></a>　·　<a href="https://3496467457-code.github.io/Jano-s-Transfer/?lang=zh#demo">试做实验报告</a>　·　<a href="https://3496467457-code.github.io/Jano-s-Transfer/?lang=zh#install">安装与离线</a>　·　<a href="./CHANGELOG.md">v2.3.1 更新记录</a></p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="preview-dark.png">
  <img src="preview-desktop.png" alt="左侧输入 Markdown，右侧预览蜡笔谜题的分式、加粗文字和概率表格">
</picture>
<p align="center"><sub>图中为双人主题。首次打开时，简洁默认界面会留出空白编辑区。</sub></p>

## 从一段回答开始

**切换语言**　点顶部的 **EN** 或 **中文**。浏览器允许存储时会记住你的选择。指定语言的分享链接仅对本次访问生效。首次访问默认跟随浏览器里优先的中文或英文，若都没有则使用中文。切换只影响界面和未编辑的示例，已输入的正文、自定义文件名和草稿均会保留。

1. **粘贴原文。** 复制 AI 回答，点「粘贴」或按 Ctrl+V / ⌘V。如果正在查看未编辑的示例，粘贴会直接替换示例。也可以拖入 `.md`、`.txt` 文件或本机图片。
2. **整理内容。** 点「清洗」，对照「原文」和「清洗后」，确认要去掉的客套话、引用标记和多余空行，再点「应用清洗」。想合并几轮回答，先在「粘贴」旁的箭头里选「追加到末尾」。
3. **选择去向。** 底部按钮处理全文。只要一段话、一张表或一条公式时，在预览中点选或框选，再用浮动菜单复制或导出。

| 想得到什么 | 在页面上怎么做 |
| --- | --- |
| 发到聊天框或便签的文字 | 切到「纯文本」再复制，或从复制菜单选「下载 TXT」 |
| 放进已有 Word 文档的内容 | 点「复制富文本」，再粘贴到目标文档。能保留的格式取决于目标应用 |
| 可以继续编辑的公式 | 打开「工具 → 公式检查」，再点「下载 Word」。检查会区分可编辑公式、图片和原式 |
| 可以直接打印的 A4 文档 | 打开「PDF」逐页检查，点「下载 PDF」。未修改文档时下载的就是预览文件 |
| 单独一张表或一段文字 | 点选表格或框选文字，点浮动菜单的「导出」，选择 Word、PDF 或 TXT |
| 一条公式的 LaTeX 源码 | 点预览中的公式，再点「LaTeX」。复制结果不含两侧的分隔符 |
| 换台设备继续编辑的原稿 | 点复制按钮旁的箭头，选「保存原文 .md」。本机图片会嵌入文件，换设备后重新导入 |

## 选择主题和示例

点顶栏的调色盘选主题，再选「暖色」或「冷色」。月亮按钮单独控制深色模式。浏览器会记住上次的选择。切换主题时，已编辑的正文、文件名和排版设置都会保留。页头图片不会随文档复制或导出。

| 主题 | 冷色 | 暖色 | 专属示例 |
| --- | --- | --- | --- |
| 简洁默认 | 纯白背景（浅色模式） | 暖色纸面 | 编辑区留空 |
| 双人主题 | 放大镜与小星星 | 放大镜与小星星 | 小新的蜡笔谜题 |
| 柯南主题 | 怪盗基德与柯南 | 小兰与柯南在麦田 | 柯南的案件档案 |
| 小新主题 | 雪夜遛小白 | 父子钓鱼 | 小新的创作清单 |

所有主题的「示例」菜单都提供**数学公式与表格、单摆实验报告、笔记与任务清单、代码与引用**。三个角色主题各有一个专属示例，排在菜单第一项。想在保留当前正文的同时看看排版效果，可以打开[使用演示](https://3496467457-code.github.io/Jano-s-Transfer/?lang=zh#demo)。

若看不到页头，可在「工具」中检查「专注模式」和「简约主题」是否开启。

### 试试同一条公式的三种用法

复制下面的内容到[编辑器](https://3496467457-code.github.io/Jano-s-Transfer/?lang=zh)，在「富文本」和「纯文本」之间切换。

```markdown
## 正方形的面积

边长为 $x$ 时，**面积**为 $x^2$。

| 边长 | 面积 |
| --- | --- |
| 3 cm | 9 cm² |
| 5 cm | 25 cm² |
```

「纯文本」会把 `$x^2$` 写成 x²。点公式再点「LaTeX」可得到 `x^2`。下载 Word 后，可以在公式编辑器里修改指数。[实验报告演示](https://3496467457-code.github.io/Jano-s-Transfer/?lang=zh#demo)还展示了分式、章节编号和三线表，演示不会改动当前文档。

## 网页、表格与长文排版

- **网页选区**　直接框选网页上的回答，复制到输入区。浏览器提供富文本时，Jano 会尝试还原标题、列表、代码、表格和带数学标注的公式。识别有误时点「用原文」，也可以在粘贴菜单关闭「识别网页和表格」。
- **电子表格**　从表格软件复制至少两行两列，第一行用作表头。合并单元格会展开成普通网格，原有内容放在左上角。
- **排版**　点「排版」选择课程论文、实验报告或英文论文等模板。可以调整字体、行距、页边距、表格样式，开启目录、页眉、页码和公式编号，再存为自己的模板。
- **公式**　支持行内 `$…$`、`\(…\)` 和独立公式 `$$…$$`、`\[…\]`。复制富文本时会带上 LaTeX 信息，剪贴板保留这些信息时，粘回 Jano 还能继续排版。公式检查只判断格式兼容性，计算结果需自行核实。

<details>
<summary>查看实验报告的排版设置和 A4 预览</summary>

![实验报告模板中可调整行距、页边距、章节编号、公式编号与三线表](preview-lab.png)

</details>

## 手机上使用

<p align="center">
  <img src="preview-mobile.png" width="30%" alt="手机上用柯南暖色主题预览案件档案">
  <img src="preview-demo.png" width="30%" alt="手机实验报告演示">
  <img src="preview-mobile-dark.png" width="30%" alt="深色模式下用小新冷色主题预览创作清单">
</p>

<p align="center"><a href="https://3496467457-code.github.io/Jano-s-Transfer/?lang=zh"><img src="preview-phone-qr.png" width="164" alt="扫码打开 Jano's Transfer 网页版"></a><br><a href="https://3496467457-code.github.io/Jano-s-Transfer/?lang=zh">手机扫码或点这里打开</a></p>

轻点「输入」「富文本」「纯文本」「PDF」切换视图。右上角的滑杆图标打开「工具」，旁边的调色盘切换主题。在「工具」中点带有求和符号和对勾的「公式检查」，可查看每条公式在 Word 中的兼容性。要发给别人，选「工具 → 分享文档」，准备好文件后点「系统分享」。如果浏览器不支持分享，可以先下载。

- **iPhone / iPad**　用 Safari 打开网站，点「分享 → 添加到主屏幕」。如有「作为网页 App 打开」，请开启后添加。
- **安卓**　用 Chrome 打开网站，在菜单选择「安装应用」或「添加到主屏幕」。
- **电脑**　Chrome 或 Edge 地址栏出现安装图标时可直接安装，也可以收藏网址。

安装后，从图标打开一次，进入[安装与离线](https://3496467457-code.github.io/Jano-s-Transfer/?lang=zh#install)。显示「基础离线功能就绪」后，可断网编辑、复制和下载 Word。要离线使用 PDF，请点「下载 PDF 字体」下载两套字体，合计约 14.8 MB，等到显示「已可完全离线使用」。

## 保存与隐私

- 文档转换、公式排版和导出都在当前设备上完成。网页按需从同一站点加载 PDF 字体。远程图片仅保留说明，Jano 不会自动请求图片链接。
- 「自动保存」和「下载时保留一份记录」默认关闭。前者保留最近一份本机草稿，后者最多保留 12 个版本。关闭自动保存会删除已存草稿，历史记录需单独清除。
- 下载节选时，文件只包含选中的内容，不带全文页眉和目录，也不会因此创建全文历史。已开启的自动保存仍会保存全文草稿。
- 浏览器数据不会自动跨设备同步。清理网站数据、退出无痕模式或存储空间不足都可能导致内容丢失，重要文档请另存备份。

## 常见问题

<details>
<summary>粘贴按钮没反应，或公式只剩一张图？</summary>

直接点输入框，按 Ctrl+V / ⌘V 或长按粘贴。剪贴板经过其他应用时，公式标注可能丢失。可以从原网页复制 Markdown 或 LaTeX 再试。截图可以作为图片插入，Jano 无法从截图中识别公式。

</details>

<details>
<summary>为什么 Word 和 PDF 的分页不同？</summary>

Word 使用设备上安装的字体，PDF 使用内嵌字体。需要固定分页时，请按 PDF 预览检查后下载。需要在 Word 里继续排版时，可在 Word 中更新目录字段。

</details>

<details>
<summary>草稿图片待恢复，或打开后还是旧版？</summary>

图片待恢复时，先检查浏览器是否允许本站存储，点「本机草稿 → 重新读取图片」。看到「未保存」时请保持窗口打开。暂时无法读取的图片不会出现在导出文件中。

更新前请先保存文档。点「工具 → 安装与离线 → 检查更新」，新版就绪后，关闭所有 Jano 标签页和应用窗口，再重新打开。无需清除网站数据。

</details>

## 反馈与致谢

欢迎在 [GitHub Issues](https://github.com/3496467457-code/Jano-s-Transfer/issues) 反馈问题。请写明设备、浏览器、版本、操作步骤和预期结果，附一小段能复现问题的脱敏示例。公开反馈前请移除姓名、账号和私人文档内容。

本仓库存放 GitHub Pages 的静态发布文件。文档转换使用 [markdown-it](https://github.com/markdown-it/markdown-it)、[MathJax](https://github.com/mathjax/MathJax)、[math-omml](https://www.npmjs.com/package/@quirekit/math-omml)、[PDFKit](https://github.com/foliojs/pdfkit)、[PDF.js](https://github.com/mozilla/pdf.js) 和 [fflate](https://github.com/101arrowz/fflate)。PDF 使用 Noto Sans SC 和 Noto Serif SC。站点入口文件包含第三方组件及字体的许可声明。

双人主题的页头是用 ImageGen 绘制的非官方同人插画，人物造型参考[读卖电视台的江户川柯南介绍](https://www.ytv.co.jp/conan/character/conan/)和[《蜡笔小新》角色页](https://www.shinchan-app.jp/about/index2.php)。柯南和小新主题使用另行提供的四张场景图。所有页头图片只用于界面。
