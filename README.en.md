<p align="center"><img src="jano-192.png" width="76" alt=""></p>
<h1 align="center">Jano's Transfer</h1>
<p align="center"><a href="./README.md">简体中文</a>　·　<strong>English</strong></p>
<p align="center">Paste an AI answer or Markdown. Copy formatted text or download a Word document or PDF with equations and tables.<br>No account required. Your browser converts the document on your device.</p>
<p align="center"><a href="https://3496467457-code.github.io/Jano-s-Transfer/"><strong>Open the app</strong></a>　·　<a href="https://3496467457-code.github.io/Jano-s-Transfer/#demo">Try the lab report demo</a>　·　<a href="https://3496467457-code.github.io/Jano-s-Transfer/#install">Install and use offline</a>　·　<a href="./CHANGELOG.en.md">What’s new in v2.1.1</a></p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="preview-dark.png">
  <img src="preview-desktop.png" alt="Markdown for a probability puzzle on the left and a formatted fraction, bold text and a results table on the right">
</picture>

## Start with an AI answer

The interface is in Chinese. The Chinese labels below match the controls in the app.

1. **Paste your text.** Click **粘贴** (Paste) or press Ctrl+V / ⌘V. Your first paste replaces the sample. You can also drop in a `.md` or `.txt` file or a local image.
2. **Clean it up.** Open **清洗** (Clean up), compare **原文** (Original) with **清洗后** (Cleaned), and choose which greetings, citation markers and extra blank lines to remove. Click **应用清洗** (Apply). To combine several answers, open the arrow beside **粘贴** and choose **追加到末尾** (Append).
3. **Choose what to keep.** The buttons at the bottom act on the entire document. For just one paragraph, table or equation, click it in the preview or select text, then use the floating menu.

| What you need | What to do |
| --- | --- |
| Plain text for a message or note | Switch to **纯文本** (Plain text) and copy, or choose **下载 TXT** from the copy menu |
| Formatted text for an existing document | Click **复制富文本** (Copy rich text) and paste into Word. The receiving app determines which formatting survives |
| Editable Word equations | Open **工具 → 公式检查** (Tools → Equation check), then **下载 Word**. The check shows which equations will be editable, images or source text |
| A print-ready A4 document | Check each page in **PDF**, then click **下载 PDF**. If the document hasn’t changed, you get the file you previewed |
| One table or passage | Click a table or select text, then use **导出** (Export) in the floating menu for Word, PDF or TXT |
| The LaTeX for one equation | Click the equation, then **LaTeX**. The result omits the surrounding delimiters |
| A document you can edit on another device | Open the arrow beside Copy and select **保存原文 .md** (Save Markdown). Local images are embedded in the file. Import it on the other device |

### Try one equation three ways

Copy this example into the [editor](https://3496467457-code.github.io/Jano-s-Transfer/). Switch between **富文本** (Rich text) and **纯文本** (Plain text).

```markdown
## Area of a square

For a side of length $x$, the **area** is $x^2$.

| Side length | Area |
| --- | --- |
| 3 cm | 9 cm² |
| 5 cm | 25 cm² |
```

Plain text turns `$x^2$` into x². Clicking the equation and choosing **LaTeX** copies `x^2`. In the downloaded Word document, you can change the exponent in the equation editor. The [lab report demo](https://3496467457-code.github.io/Jano-s-Transfer/#demo) also shows a fraction, numbered sections and a table with three horizontal rules. It leaves your current document untouched.

## Web pages, spreadsheets and document layout

- **Web selections.** Copy a rendered answer directly from a web page. When the clipboard provides rich text, Jano tries to recover headings, lists, code, tables and equations with math annotations. If the result looks wrong, select **用原文** (Use original) or turn off **识别网页和表格** (Detect web content and tables) in the paste menu.
- **Spreadsheets.** Copy a range of at least two rows and two columns. The first row becomes the header. Merged cells expand into a regular grid with their content in the top-left cell.
- **Layout.** Click **排版** (Layout) for term papers, lab reports and other templates. Adjust fonts, line spacing, margins and table styles. You can add a table of contents, headers, page numbers and equation numbers, then save your own template.
- **Equations.** Use `$…$` or `\(…\)` inline and `$$…$$` or `\[…\]` for display math. In v2.1.1, rich copies include LaTeX data. If the clipboard preserves that data, pasting back into Jano restores the math. Equation check tests format compatibility only. Verify the calculations yourself.

<details>
<summary>See the lab report settings and A4 preview</summary>

![Lab report settings for spacing, margins, numbered sections and equations, and a table with three horizontal rules](preview-lab.png)

</details>

## On your phone

<p align="center">
  <img src="preview-mobile.png" width="30%" alt="Rich text on a phone">
  <img src="preview-demo.png" width="30%" alt="Lab report demo on a phone">
  <img src="preview-mobile-dark.png" width="30%" alt="Mobile dark mode">
</p>

<p align="center"><a href="https://3496467457-code.github.io/Jano-s-Transfer/"><img src="preview-phone-qr.png" width="164" alt="QR code for the Jano's Transfer web app"></a><br><a href="https://3496467457-code.github.io/Jano-s-Transfer/">Scan the code or tap here to open the app</a></p>

Tap **输入** (Input), **富文本** (Rich text), **纯文本** (Plain text) or **PDF** to change views. The four-square icon at the top right opens **工具** (Tools). Choose **分享文档** (Share document), prepare the file and select **系统分享** (System share). If sharing is unavailable, download the file first.

- **iPhone / iPad**　In Safari, choose Share → Add to Home Screen. Enable Open as Web App if available.
- **Android**　In Chrome, open the menu and select Install app or Add to Home screen.
- **Desktop**　Use the install icon in Chrome or Edge when available, or bookmark the site.

After installation, open Jano from its icon and go to [安装与离线 (Install and offline)](https://3496467457-code.github.io/Jano-s-Transfer/#install). When you see **基础离线功能就绪**, editing, copying and Word export work offline. For offline PDFs, choose **下载 PDF 字体** (Download PDF fonts). The two fonts total about 14.8 MB. Wait for **已可完全离线使用** (Fully available offline).

## Saving and privacy

- Conversion, math typesetting and export run on your device. The browser loads PDF fonts from the same site as needed. Jano keeps descriptions of remote images without automatically fetching their URLs.
- **自动保存** (Autosave) and **下载时保留一份记录** (Keep a copy on download) are off by default. Autosave keeps one local draft. History keeps up to 12 versions. Turning off autosave deletes the saved draft. Clear history separately.
- A selection export contains only the selected content. It omits the full document’s header and table of contents and does not create a full-document history entry. If enabled, autosave still saves the entire draft.
- Drafts and history do not sync across devices. Clearing site data, closing a private session or running out of storage can cause data loss. Save a separate copy of important documents.

## Troubleshooting

<details>
<summary>Paste is blocked or an equation appears as an image</summary>

Click in the editor and press Ctrl+V / ⌘V, or touch and hold to paste. Other apps may strip math annotations. Try copying the original Markdown or LaTeX from the source page. Screenshots can be inserted as images, but Jano cannot extract equations from them.

</details>

<details>
<summary>Word and PDF have different page breaks</summary>

Word uses fonts installed on your device. The PDF embeds its own fonts. For fixed pagination, check and download the PDF. After editing in Word, you can update the table of contents field there.

</details>

<details>
<summary>Draft images are missing or an older version is still open</summary>

If images are pending, check site storage permissions and choose **本机草稿 → 重新读取图片** (Local draft → Retry loading images). Keep the window open while **未保存** (Unsaved) is visible. An export cannot include images the browser cannot read.

Save your work before updating. Open **工具 → 安装与离线 → 检查更新** (Tools → Install and offline → Check for updates). When the update is ready, close every Jano tab and app window, then reopen it. You can leave site data intact.

</details>

## Feedback and credits

Report issues on [GitHub Issues](https://github.com/3496467457-code/Jano-s-Transfer/issues). Include your device, browser, app version, steps and expected result. Please use a small, anonymized example. Remove names, account details and private documents before posting publicly.

This repository contains the static files served by GitHub Pages. Jano uses [markdown-it](https://github.com/markdown-it/markdown-it), [MathJax](https://github.com/mathjax/MathJax), [math-omml](https://www.npmjs.com/package/@quirekit/math-omml), [PDFKit](https://github.com/foliojs/pdfkit), [PDF.js](https://github.com/mozilla/pdf.js) and [fflate](https://github.com/101arrowz/fflate). PDFs use Noto Sans SC and Noto Serif SC. The site’s `index.html` includes third-party library and font notices.
