# Superlight Markdown Editor

用于网页和 WebView 的 Markdown 编辑器库，基于 CodeMirror 6 和 Lezer。编辑器接收并返回 Markdown 字符串，由宿主决定文件从哪里读、保存到哪里。[极轻笔记](https://github.com/DYD-Tech/superlight-note)展示了如何在编辑器上接入文件列表、笔记会话和存储。

## 构建与试用

```sh
npm ci
npm test
npm run build
```

从仓库根目录启动静态服务后访问 `examples/basic.html`。示例展示编辑器和随编辑更新的 Markdown 源文。

| 入口 | 使用方式 |
| --- | --- |
| `dist/md-editor.js` | 浏览器 ESM。JavaScript 项目也可运行 `npm pack`，安装生成的本地包后导入 `superlight-markdown-editor` |
| `dist/md-editor.min.js` | 单文件脚本。WebView 或静态网页可直接用 `<script>` 加载，通过 `window.SuperlightNote.createEditor` 调用 |
| `dist/VERSION` | 单文件脚本的校验标记，随脚本一起复制 |

```js
import { createEditor } from "superlight-markdown-editor";

const editor = createEditor(document.querySelector("#editor"), {
  doc: "# 第一篇笔记\n\n从这里开始。",
  onChange(markdown) {
    // 把 Markdown 交给宿主的文件保存逻辑。
  },
});

// 获取当前 Markdown，或换入另一篇文档。
const markdown = editor.getDoc();
editor.setDoc(markdown);

// 页面或组件卸载时释放编辑器。
editor.destroy();
```

[架构与 API](doc/README.md)
