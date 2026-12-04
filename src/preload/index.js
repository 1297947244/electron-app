import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('versions', {
  node: () => process.versions.node,
  chrome: () => process.versions.chrome,
  electron: () => process.versions.electron,
  ping: () => ipcRenderer.invoke('ping')
})

// 只暴露具体功能，不把 ipcRenderer 整个交给页面
contextBridge.exposeInMainWorld('electronAPI', {
  // 渲染 -> 主进程：请求并等待结果
  getAppInfo: () => ipcRenderer.invoke('app:getInfo')
})
