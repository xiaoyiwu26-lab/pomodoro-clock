/**
 * preload.js - 预加载脚本
 *
 * 作用：在渲染进程和主进程之间建立安全的通信桥梁
 *
 * Electron 的安全机制：
 * - 默认情况下，渲染进程无法直接访问 Node.js API 和原生资源
 * - contextIsolation = true 时，每个页面有独立的 JavaScript 上下文
 * - preload 脚本在页面加载前执行，可以安全地暴露特定 API 给渲染进程
 *
 * 通信流程：
 *   渲染进程 (index.html)  -->  preload.js  -->  主进程 (main.js)
 *                     contextBridge              ipcRenderer.send()
 *                     exposeInMainWorld()         ipcMain.on()
 */

const { contextBridge, ipcRenderer } = require('electron');

/**
 * contextBridge.exposeInMainWorld()
 * - 将 API 注入到渲染进程的 window 对象上
 * - 渲染进程通过 window.electronAPI.xxx 来调用
 *
 * 这里暴露了 3 个 API：
 */
contextBridge.exposeInMainWorld('electronAPI', {
  /**
   * minimizeWindow - 最小化窗口到系统托盘
   * 调用流程：window.electronAPI.minimizeWindow() -> ipcRenderer.send('minimize-window') -> main.js ipcMain.on('minimize-window')
   */
  minimizeWindow: () => ipcRenderer.send('minimize-window'),

  /**
   * closeWindow - 关闭应用
   * 调用流程：window.electronAPI.closeWindow() -> ipcRenderer.send('close-window') -> main.js ipcMain.on('close-window')
   */
  closeWindow: () => ipcRenderer.send('close-window'),

  /**
   * sendNotification - 发送系统通知
   * @param {string} title - 通知标题
   * @param {string} body - 通知内容
   * 调用流程：window.electronAPI.sendNotification(title, body) -> ipcRenderer.send('send-notification', title, body) -> main.js ipcMain.on('send-notification')
   */
  sendNotification: (title, body) => ipcRenderer.send('send-notification', title, body)
});
