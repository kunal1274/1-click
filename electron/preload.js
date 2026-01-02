import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("electronAPI", {
  exec: (cmd) => ipcRenderer.invoke("exec-command", cmd),
});
