# 小纸条 · Xiaozhitiao

[English](./README.md) · 简体中文

把选中的 Markdown 复制为图片，或把整篇笔记导出为 PNG、JPG 长图或一组分页图卡。仅支持 Obsidian 桌面版。排版在本地完成，无需上传笔记。

https://github.com/user-attachments/assets/262bce3a-3b74-4ac4-97c7-cca67fbac28e

## 使用方法

- 在编辑器中选中文字，右键选择「导出选中内容为图片」，然后到其他应用粘贴。复制的是位图，不会保存文件。选区需要检查或超出单张画布容量时，会先打开预览。
- 点击侧栏纸鹤、使用编辑器菜单，或在命令面板搜索 Xiaozhitiao，选择「导出为图片…」。即便选中了文字，这个命令也会打开整篇笔记。

### Mac 上把不连续的几段话拼成一张图

比如一篇会议记录，只想把开头的问题和最后的结论发到群里。

1. 在编辑模式下，用鼠标拖选开头的问题。
2. 滚动到末尾，按住 Option（⌥）拖选结论。同一篇笔记里还想多选几段，重复这个动作即可。
3. 选错了，按住 Option 在那段高亮文字里单击一下，其他选区会保留。
4. 在高亮文字上右键，选择「导出选中内容为图片」，再到聊天窗口粘贴。

小纸条按原文顺序拼接选中的内容，段落之间空一行，跳过中间没选的文字。不按 Option 直接单击会清空选区。

## 高亮和加粗

在同一行写 `==重点==`、`**加粗**` 或 `==**重要结论**==`。五种风格各有高亮底色。正文、标题、列表、引用和表格都支持，自动换行或分页后样式会延续。导出选区时请连同两端标记一起选中。需要原样显示语法时，用反引号包住它。

## 风格与自定义

选择五种预设风格之一，或调整自定义样式。预览默认显示长图，切换分页后可选 3:4、1:1 或 9:16。可以复制当前页，也可以保存整组图片。

![含引用和 Markdown 表格的英文笔记预览](./preview.png)

## 从 GitHub 安装

1. 从[最新版本](https://github.com/yuanfoudev/obsidian-xiaozhitiao/releases/latest)下载 `main.js`、`manifest.json` 和 `styles.css`。
2. 将三个文件放入 `<仓库>/.obsidian/plugins/xiaozhitiao/`。升级时保留已有的 `data.json`。
3. 重新加载 Obsidian，在「设置 → 第三方插件」中启用 Xiaozhitiao。

## 设置与限制

- 图片宽度可设为 320 至 4096 像素。插件按 1080 像素宽排版，再缩放到输出宽度，换行位置不变。自定义样式会保存颜色、字体、字号、行高和边距。
- 默认导出到 `~/Downloads/小纸条/`，每批一个子目录。指定目录后，文件直接保存在该目录下。路径只存于当前设备。选择仓库外的目录时，插件会向仓库外写入文件。
- 可选的作者资料和文字水印随插件设置保存在仓库中。头像会缩小保存，可能随仓库同步。分享敏感内容前请检查预览。
- 支持正文、标题、列表、引用和 Markdown 表格。选取表格时请包含表头和分隔行。过宽的行可能按字段展示。库内 PNG、JPEG、静态 WebP 可用 `![[图片.png]]` 或 `![说明](images/photo.jpg)` 插入，建议独占一行。图片按版心等比缩放，分页时整张放置，不沿用笔记内的显示宽度。网络图、表格内图片及其他不支持的嵌入内容显示占位符。公式、HTML 和复杂格式可能与阅读视图不同。请检查导出预览，勿依赖过滤功能脱敏。
- 长图超过画布或内存限制时，请改用分页或缩小选区。界面跟随 Obsidian 的语言设置，支持中文和英文。

## 构建与测试

使用 Node.js 22 或更高版本，无需安装依赖。

```sh
node --test tests/ob*.test.js
node scripts/build-obsidian.mjs
```

安装文件位于 `.build/xiaozhitiao/`。本仓库包含插件及其所需的[小纸条主项目](https://github.com/yuanfoudev/xiaozhitiao)共享渲染源码。构建时从共用 HTML 和 CSS 提取控件和样式。请在 [Issues](https://github.com/yuanfoudev/obsidian-xiaozhitiao/issues) 中附上不含敏感信息的最小复现示例。

代码采用 [MIT](https://github.com/yuanfoudev/obsidian-xiaozhitiao/blob/main/LICENSE) 许可。随附的 Noto Serif SC 字体子集采用 [SIL Open Font License](https://github.com/yuanfoudev/obsidian-xiaozhitiao/blob/main/src/assets/fonts/OFL.json)。

## 支持项目

如果小纸条帮你省下了排版的时间，欢迎给项目点个 Star。我也会继续开源自己在工作和生活中用得上的小工具。

[给项目点个 Star](https://github.com/yuanfoudev/obsidian-xiaozhitiao) · [关注作者](https://github.com/yuanfoudev)
