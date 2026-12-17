# Xiaozhitiao · 小纸条

Copy selected Markdown as an image, or turn a whole note into a long PNG, a JPG, or a series of cards. **Desktop only.** Rendering runs locally, without uploading your notes.

![A note with a quote and a Markdown table in the Xiaozhitiao preview](./preview.png)

## Use it

- **Copy selection as image** — select text in the editor, right-click and choose this command, then paste in another app. It copies a bitmap without saving a file. If a selection needs review or cannot fit on one canvas, the preview opens instead.
- **Export note as image…** — click the paper crane in the ribbon, use the editor menu or search for Xiaozhitiao in the command palette. This opens the full note even with text selected.
- Choose one of five styles or adjust **Custom**. Each preview starts with a long image. Switch to pages for 3:4, 1:1 or 9:16 cards. Copy the current page or save the entire set.

## Install from GitHub

1. Download `main.js`, `manifest.json` and `styles.css` from the [latest release](https://github.com/yuanfoudev/obsidian-xiaozhitiao/releases/latest).
2. Put all three files in `<vault>/.obsidian/plugins/xiaozhitiao/`. Keep your existing `data.json` when updating.
3. Reload Obsidian, then enable **Xiaozhitiao** in **Settings → Community plugins**.

## Settings and limits

- Set the image width from 320 to 4096 px. The 1080 px layout scales to the output width without changing line breaks. The custom style saves your colors, font, text size, line height and margins.
- The default export folder is `~/Downloads/小纸条/`, with one subfolder per batch. A custom folder receives files directly. The folder path stays local to this device. The plugin writes outside your vault if you choose an external folder.
- An optional author profile and text watermark are stored with plugin preferences in the vault. An avatar is stored as a resized image and may sync with the vault. Check the preview before sharing sensitive material.
- Designed for text, headings, lists, quotes and Markdown tables. Include the header and separator when selecting a table. Wide rows may be shown as labeled fields. Embeds use placeholders. Equations, HTML and complex formatting may differ from reading view. Preview exports before sharing; filtering is not a redaction tool.
- If a long image exceeds the canvas or memory budget, use pages or select less text. The interface follows Obsidian’s language, with Chinese and English available.

## 中文使用说明

在 Obsidian 桌面版中，将选中的文字复制成图片，或把整篇笔记排成长图和分页图卡。排版在本机完成。

- **安装**　从 [GitHub 最新版本](https://github.com/yuanfoudev/obsidian-xiaozhitiao/releases/latest) 下载上面的三个文件，放入库内的 `.obsidian/plugins/xiaozhitiao/`，重载后到「设置 → 第三方插件」启用。升级时保留原有的 `data.json`。
- **导出选中内容为图片**　在编辑器里选中文字后右键操作，再到其他应用粘贴。内容需要检查或长图过高时先进入预览。
- **导出为图片…**　从纸鹤、右键或命令面板打开整篇预览。设置页的「编辑自定义样式」用示例文章展示相同的排版、复制和保存操作。
- **保存图片**　默认按批次存到下载目录的「小纸条」文件夹。也可指定本机目录，图片直接平铺保存。选用同步目录时，请留意同步范围。
- **排版范围**　支持标题、列表、引用、表格。选中表格时请包含表头和分隔行。过宽的表格按字段展示，嵌入内容以占位符显示。公式和复杂格式可能有差异，分享前请检查预览。

## Build and test

Use Node.js 22 or later. No dependency installation is required.

```sh
node --test tests/ob*.test.js
node scripts/build-obsidian.mjs
```

The installable files are in `.build/xiaozhitiao/`. This repository contains the plugin and the shared rendering sources it needs from [Xiaozhitiao](https://github.com/yuanfoudev/xiaozhitiao). The build extracts controls and styles from the shared HTML and CSS. Report bugs in [Issues](https://github.com/yuanfoudev/obsidian-xiaozhitiao/issues) with a minimal, non-sensitive example.

Code is licensed under [MIT](https://github.com/yuanfoudev/obsidian-xiaozhitiao/blob/main/LICENSE). Bundled Noto Serif SC font subsets are distributed under the [SIL Open Font License](https://github.com/yuanfoudev/obsidian-xiaozhitiao/blob/main/src/assets/fonts/OFL.json).

## Support this project · 支持项目

If Xiaozhitiao saves you time, consider starring the project. I share tools I use at work and at home.

如果小纸条帮你省下了排版的时间，欢迎给项目点个 Star。我也会继续开源自己在工作和生活中用得上的小工具。

[⭐ Star on GitHub · 给项目点个 Star](https://github.com/yuanfoudev/obsidian-xiaozhitiao) · [Follow @yuanfoudev · 关注作者](https://github.com/yuanfoudev)
