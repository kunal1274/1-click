import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("electronAPI", {
  // Local execution
  exec: (cmd: string) => ipcRenderer.invoke("exec-command", cmd),
  
  // SSH execution
  sshTest: (config: any) => ipcRenderer.invoke("ssh-test", config),
  sshExec: ({ config, cmd }: { config: any; cmd: string }) =>
    ipcRenderer.invoke("ssh-exec", { config, cmd }),

  // Docker orchestration
  dockerComposeGenerate: (dir: string, ports?: any) =>
    ipcRenderer.invoke("docker-compose-generate", dir, ports),
  dockerBuild: (dir: string) => ipcRenderer.invoke("docker-build", dir),
  dockerUp: (dir: string) => ipcRenderer.invoke("docker-up", dir),
  dockerHealth: (dir: string) => ipcRenderer.invoke("docker-health", dir),

  // One-click orchestration
  oneClickDeploy: (ctx: any) => ipcRenderer.invoke("one-click-deploy", ctx),
});
