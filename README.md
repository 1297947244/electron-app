# electron-app

基于 Electron 的桌面应用。界面用 React 编写，主进程和渲染进程通过预加载脚本通信。

## 架构

应用分成三个进程，互不直接访问对方的全部能力：

```
主进程 src/main
  │  创建窗口、注册快捷键和菜单、处理 ipcMain
  │
  ▼
预加载 src/preload
  │  contextBridge 只暴露 versions 和 electronAPI
  │
  ▼
渲染进程 src/renderer
     React 页面。生产环境用 file:// 加载，路由使用 HashRouter
```

- 主进程拥有 Node.js 和系统能力。窗口在开发时加载 Vite 开发服务器（`ELECTRON_RENDERER_URL`），打包后加载 `out/renderer/index.html`。
- 预加载脚本运行在隔离上下文中，不把 `ipcRenderer` 整个交给页面。页面只能调用已经封装好的方法。
- 渲染进程默认开启上下文隔离、关闭 Node 集成。页面之间用 Hash 路由跳转，避免 `file://` 下 `BrowserRouter` 无法匹配路径。

进程通信目前有两条：

| 方向 | 通道 | 作用 |
| --- | --- | --- |
| 渲染 → 主进程 | `ping`（`ipcRenderer.invoke`） | 首页启动时调用，主进程返回 `pong` |
| 渲染 → 主进程 | `app:getInfo` | 「我的」页面读取应用名称、版本、平台、是否已打包、用户数据目录 |

## 技术栈

- Electron 45
- electron-vite 3、Vite 6
- React 19、React Router 7
- Sass，页面样式使用 CSS Modules（`*.module.scss`）
- electron-builder，用于打 macOS 安装包

Electron 45 要求 Node.js >= 22.12。

## 目录结构

```
electron-app
├── build/icon.icns                 打包使用的 macOS 图标
├── electron.vite.config.mjs        主进程、预加载、渲染进程的 Vite 配置
├── package.json                    脚本、依赖、electron-builder 配置
└── src
    ├── main/index.js               窗口、菜单、快捷键、ipcMain
    ├── preload/index.js            向页面暴露的 API
    └── renderer
        ├── index.html              页面入口，含生产环境 CSP
        └── src
            ├── main.jsx            React 挂载点
            ├── App.jsx             HashRouter 和路由表
            ├── pages
            │   ├── Home/           首页
            │   ├── Calendar/       月历
            │   └── My/             应用信息
            └── styles
                ├── global/         全局样式
                └── layout/         页面共用布局
```

每个页面目录里是 `index.jsx` 和同目录的 `index.module.scss`。`npm run build` 的产物在 `out/`，安装包在 `dist/`，这两项目录不提交。

## 现有功能

- 首页、月历、「我的」三个页面，首页导航可以进入后两个页面。
- 月历按当前月份展示日期，可以切换上一个月和下一个月，并标出今天。
- 「我的」页面展示主进程返回的应用信息。
- 开发者工具快捷键：`F12`，以及 macOS 的 `Command+Option+I` / `Command+Option+J`（Windows 和 Linux 为 `Ctrl+Shift+I` / `Ctrl+Shift+J`）。再按一次关闭。
- 应用菜单中的 View → Reload 重新加载页面。
- macOS 上关闭窗口不退出应用，Dock 中再次激活时如果没有窗口会重新创建。
- 打包后的 macOS 应用使用 `build/icon.icns`。

## 脚本

```bash
npm install
npm run dev          # 启动 Vite 和 Electron
npm run build        # 编译到 out/
npm run preview      # 预览编译结果
npm run build:mac    # 编译并打出 macOS 安装包
```
