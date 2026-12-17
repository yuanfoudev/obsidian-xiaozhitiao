# Xiaozhitiao · 小纸条

English · [简体中文](./README.zh-CN.md)

Copy selected Markdown as an image, or turn a whole note into a long PNG, a JPG, or a series of cards. **Desktop only.** Rendering runs locally, without uploading your notes.

https://github.com/user-attachments/assets/262bce3a-3b74-4ac4-97c7-cca67fbac28e

## Use it

- **Copy selection as image** — select text in the editor, right-click and choose this command, then paste in another app. It copies a bitmap without saving a file. If a selection needs review or cannot fit on one canvas, the preview opens instead.
- **Export note as image…** — click the paper crane in the ribbon, use the editor menu or search for Xiaozhitiao in the command palette. This opens the full note even with text selected.

### Combine separate passages on Mac

To share just the opening question and the final decision from a meeting note:

1. In editing view, drag to select the question.
2. Scroll to the decision. Hold Option (⌥) while dragging to select it. Repeat to add more passages in the same note.
3. To remove one passage, hold Option and click once inside its highlight. The other selections stay in place.
4. Right-click inside a selection and choose Copy selection as image. Paste the result into your chat.

Xiaozhitiao joins the passages in document order, with a blank line between them. It skips everything in between. A plain click clears the selections.

## Highlights and bold text

Use `==highlight==`, `**bold**` or `==**both**==` on one source line. Each of the five styles has its own highlight color. Formatting works in paragraphs, headings, lists, quotes and tables, and carries across automatic line and page breaks. When copying a selection, include both delimiters. Wrap literal examples in backticks.

## Styles and customization

Choose one of five styles or adjust **Custom**. Each preview starts with a long image. Switch to pages for 3:4, 1:1 or 9:16 cards. Copy the current page or save the entire set.

![A note with a quote and a Markdown table in the Xiaozhitiao preview](./preview.png)

## Install from GitHub

1. Download `main.js`, `manifest.json` and `styles.css` from the [latest release](https://github.com/yuanfoudev/obsidian-xiaozhitiao/releases/latest).
2. Put all three files in `<vault>/.obsidian/plugins/xiaozhitiao/`. Keep your existing `data.json` when updating.
3. Reload Obsidian, then enable **Xiaozhitiao** in **Settings → Community plugins**.

## Settings and limits

- Set the image width from 320 to 4096 px. The 1080 px layout scales to the output width without changing line breaks. The custom style saves your colors, font, text size, line height and margins.
- The default export folder is `~/Downloads/小纸条/`, with one subfolder per batch. A custom folder receives files directly. The folder path stays local to this device. The plugin writes outside your vault if you choose an external folder.
- An optional author profile and text watermark are stored with plugin preferences in the vault. An avatar is stored as a resized image and may sync with the vault. Check the preview before sharing sensitive material.
- Designed for text, headings, lists, quotes and Markdown tables. Include the header and separator when selecting a table. Wide rows may be shown as labeled fields. Embed vault-local PNG, JPEG or static WebP files with `![[image.png]]` or `![caption](images/photo.jpg)`, preferably on separate lines. Images fit the layout without splitting across pages. Inline width hints are ignored. Remote images, images in tables and unsupported embeds use placeholders. Equations, HTML and complex formatting may differ from reading view. Preview exports before sharing; filtering is not a redaction tool.
- If a long image exceeds the canvas or memory budget, use pages or select less text. The interface follows Obsidian’s language, with Chinese and English available.

## Build and test

Use Node.js 22 or later. No dependency installation is required.

```sh
node --test tests/ob*.test.js
node scripts/build-obsidian.mjs
```

The installable files are in `.build/xiaozhitiao/`. This repository contains the plugin and the shared rendering sources it needs from [Xiaozhitiao](https://github.com/yuanfoudev/xiaozhitiao). The build extracts controls and styles from the shared HTML and CSS. Report bugs in [Issues](https://github.com/yuanfoudev/obsidian-xiaozhitiao/issues) with a minimal, non-sensitive example.

Code is licensed under [MIT](https://github.com/yuanfoudev/obsidian-xiaozhitiao/blob/main/LICENSE). Bundled Noto Serif SC font subsets are distributed under the [SIL Open Font License](https://github.com/yuanfoudev/obsidian-xiaozhitiao/blob/main/src/assets/fonts/OFL.json).

## Support this project

If Xiaozhitiao saves you time, consider starring the project. I share tools I use at work and at home.

[Star on GitHub](https://github.com/yuanfoudev/obsidian-xiaozhitiao) · [Follow @yuanfoudev](https://github.com/yuanfoudev)
