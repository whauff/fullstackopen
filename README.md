# Full Stack Open 学习记录

赫尔辛基大学 · [中文教材](https://fullstackopen.com/zh/) · [英文原题](https://fullstackopen.com/en/part0/fundamentals_of_web_apps/) · [作业登记](https://studies.cs.helsinki.fi/stats/courses/fullstackopen/submissions)

## Part 0 · Web 应用基础

- [ ] 0.1 阅读 HTML，找出表单、输入框和提交按钮。
- [ ] 0.2 阅读 CSS，在开发者工具中切换一条样式，观察页面变化。
- [ ] 0.3 阅读 HTML 表单，解释 action、method 和 name 各自决定什么。
- [x] [0.4 普通页面新增笔记](part0/0.4.md)
- [x] [0.5 首次打开单页应用](part0/0.5.md)
- [x] [0.6 单页应用新增笔记](part0/0.6.md)

### 0.1–0.3 速读

- HTML 定义结构。示例中的 form 把文本框和 Save 按钮放在一起，div#notes 是脚本填入列表的位置。
- CSS 决定外观。示例中的 .notes { color: blue; } 让笔记文字变蓝，移除规则只会改变显示效果。
- 表单的 action 指定提交地址，method 指定请求方法，输入框的 name 指定字段名。在普通版输入 hello 后点击 Save，浏览器会向 /exampleapp/new_note 发送 POST，请求体为 note=hello。

### 0.4–0.6 自查

三张图按首次加载或禁用缓存的情形绘制，由 AI 根据课程教材和示例脚本整理。勾选表示图稿已完成，课程登记以个人后台为准。

普通版通过 302 重定向重新加载页面。单页版先更新列表，再发送 JSON。打开 Chrome 开发者工具（⌥⌘I），在 Network 勾选 Preserve log 和 Disable cache，对照两种流程，观察保存后是否重新请求 data.json。

## 后续进度

- [ ] [Part 1 · React 基础](part1/)（示例已通过构建和交互检查，待自主练习）
- [ ] Part 2 · 与服务器通信
- [ ] Part 3 · Node.js 与 Express
- [ ] Part 4 · 后端测试与用户管理
- [ ] Part 5 · React 测试与路由
