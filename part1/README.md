# Part 1 · React 基础

以下是 AI 辅助编写的三个练习最终版本，供对照学习。进入 part1 目录，使用 Node.js 24 运行 `npm ci` 安装依赖。每次选择一条命令，打开终端显示的本地地址。

| 题目 | 启动命令 | 动手验证 |
|---|---|---|
| [1.1–1.5 课程信息](courseinfo/src/App.jsx) | `npm run dev -w courseinfo` | 把第一项练习数从 10 改成 12，观察总数从 31 变为 33。 |
| [1.6–1.11 餐厅反馈](unicafe/src/App.jsx) | `npm run dev -w unicafe` | 点击两次 good、一次 neutral、一次 bad，平均分应为 0.25，好评率为 50%。 |
| [1.12–1.14 语录投票](anecdotes/src/App.jsx) | `npm run dev -w anecdotes` | 给第一条投一票，切换后投两票，观察最高票语录更新。 |

课程信息通过 props 把课程数据传给子组件。反馈和投票用 useState 保存会变化的计数，平均分和最高票项都由当前计数直接计算。刷新页面会重置数据。

在 part1 运行 `npm run build` 可构建全部应用。

[官方教材](https://fullstackopen.com/en/part1/)
