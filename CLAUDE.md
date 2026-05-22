# CLAUDE.md

本项目为番茄钟桌面应用，基于 Electron 构建。

## 项目结构

```
cc_first/
├── main.js          # Electron 主进程
├── index.html       # 渲染进程（前端界面）
├── package.json     # 项目配置
├── SPEC.md          # 功能规范文档
└── CLAUDE.md        # 本文件
```

## 常用命令

```bash
# 安装依赖
npm install

# 启动应用
npm start

# 打包应用 (需先安装 electron-builder)
npm run build
```

## 技术栈

- Electron 33.x
- 原生 HTML/CSS/JavaScript（无框架）

## 功能说明

- 番茄工作法计时器（25分钟专注 + 5分钟短休息）
- 每4个番茄后进入15分钟长休息
- 系统托盘支持
- 计时结束系统通知
