## Contributing to Xiaozhitiao · 小纸条开发指南

## Build and test

Use Node.js 22 or later. No dependency installation is required.

```sh
node --test tests/ob*.test.js
node scripts/build-obsidian.mjs
```

The installable files are in `.build/xiaozhitiao/`. This repository contains the plugin and the shared rendering sources it needs from [Xiaozhitiao](https://github.com/yuanfoudev/xiaozhitiao). The build extracts controls and styles from the shared HTML and CSS. Report bugs in [Issues](https://github.com/yuanfoudev/obsidian-xiaozhitiao/issues) with a minimal, non-sensitive example.

Code is licensed under [MIT](https://github.com/yuanfoudev/obsidian-xiaozhitiao/blob/main/LICENSE). Bundled Noto Serif SC font subsets are distributed under the [SIL Open Font License](https://github.com/yuanfoudev/obsidian-xiaozhitiao/blob/main/src/assets/fonts/OFL.json).

## 构建与测试

使用 Node.js 22 或更高版本，无需安装依赖。

```sh
node --test tests/ob*.test.js
node scripts/build-obsidian.mjs
```

安装文件位于 `.build/xiaozhitiao/`。本仓库包含插件及其所需的[小纸条主项目](https://github.com/yuanfoudev/xiaozhitiao)共享渲染源码。构建时从共用 HTML 和 CSS 提取控件和样式。请在 [Issues](https://github.com/yuanfoudev/obsidian-xiaozhitiao/issues) 中附上不含敏感信息的最小复现示例。

代码采用 [MIT](https://github.com/yuanfoudev/obsidian-xiaozhitiao/blob/main/LICENSE) 许可。随附的 Noto Serif SC 字体子集采用 [SIL Open Font License](https://github.com/yuanfoudev/obsidian-xiaozhitiao/blob/main/src/assets/fonts/OFL.json)。
