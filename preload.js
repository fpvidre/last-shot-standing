const { contextBridge, ipcRenderer, webUtils } = require('electron');

contextBridge.exposeInMainWorld('lss', {
  desktop: true,
  platform: process.platform,
  pathFor: (file) => { try { return webUtils.getPathForFile(file) || ''; } catch { return ''; } },
  sort: (job) => ipcRenderer.invoke('lss:sort', job),
  unsort: (moves) => ipcRenderer.invoke('lss:unsort', moves),
  reveal: (p) => ipcRenderer.invoke('lss:reveal', p),
  remember: (root) => ipcRenderer.invoke('lss:remember', root),
  lastShoot: () => ipcRenderer.invoke('lss:last-shoot'),
  version: (() => { try { return ipcRenderer.sendSync('lss:version'); } catch { return ''; } })(),
  projects: () => ipcRenderer.invoke('lss:projects'),
  projectSave: (info) => ipcRenderer.invoke('lss:project-save', info),
  projectArchive: (root, archived) => ipcRenderer.invoke('lss:project-archive', { root, archived }),
  projectForget: (root) => ipcRenderer.invoke('lss:project-forget', root),
  openShoot: (root) => ipcRenderer.invoke('lss:open-shoot', root),
  loadSave: (root) => ipcRenderer.invoke('lss:load-save', root),
  save: (root, data) => ipcRenderer.invoke('lss:save', { root, data }),
  saveSync: (root, data) => ipcRenderer.sendSync('lss:save-sync', { root, data }),
  onUpdate: (cb) => ipcRenderer.on('lss:update', (_e, info) => cb(info)),
  openDownload: (url) => ipcRenderer.invoke('lss:open-download', url),
  installUpdate: () => ipcRenderer.invoke('lss:update-install'),
});
