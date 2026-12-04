import { app, BrowserWindow, globalShortcut, Menu, ipcMain, net } from 'electron'
import path from 'node:path'

console.log('helloworld');

const createWindow = () => {
  const win = new BrowserWindow({
    height: 800,
    width: 1000,
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js')
    }
  });

  // 开发模式加载 Vite dev server，打包后加载构建产物
  console.log(16, process.env.ELECTRON_RENDERER_URL)
  if (process.env.ELECTRON_RENDERER_URL) {
    win.loadURL(process.env.ELECTRON_RENDERER_URL);
    // win.loadURL('https://math.xueqiulearning.com/mx_course_h5/');
  } else {
    win.loadFile(path.join(__dirname, '../renderer/index.html'));
  }

  // 注册多种快捷键打开/关闭开发者工具
  const shortcuts = [
    'F12',
    process.platform === 'darwin' ? 'Command+Option+I' : 'Ctrl+Shift+I',
    process.platform === 'darwin' ? 'Command+Option+J' : 'Ctrl+Shift+J',
  ];

  shortcuts.forEach((shortcut) => {
    globalShortcut.register(shortcut, () => {
      if (win.webContents.isDevToolsOpened()) {
        win.webContents.closeDevTools();
      } else {
        win.webContents.openDevTools();
      }
    });
  });

  const template = [
    {
      label: 'View',
      submenu: [
        {
          label: 'Reload',
          accelerator: process.platform === 'darwin' ? 'Cmd+R' : 'Ctrl+R',
          click: () => {
            win.reload();
          }
        }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

app.whenReady().then(() => {
  ipcMain.handle('ping', () => 'pong');
  // 渲染进程 -> 主进程：返回只有主进程能拿到的应用信息
  ipcMain.handle('app:getInfo', () => ({
    name: app.getName(),
    version: app.getVersion(),
    platform: process.platform,
    packaged: app.isPackaged,
    userData: app.getPath('userData')
  }));
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// 应用退出时注销所有快捷键
app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});
