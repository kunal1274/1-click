import { app, BrowserWindow, ipcMain } from "electron";
import path from "path";
import { executeShellCommand } from "./exec";
import { testSSHConnection, executeSSHCommand } from "./sshExec";
import { generateCompose } from "./docker/composeGenerator";
import { dockerBuild, dockerUp, dockerPs } from "./docker/dockerExecutor";
import { oneClickDeploy } from "../src/orchestrator/oneClickDeploy";

const createWindow = () => {
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 900,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });

  if (process.env.NODE_ENV === "development") {
    mainWindow.loadURL("http://localhost:5174");
  } else {
    mainWindow.loadFile(path.join(__dirname, "../dist/index.html"));
  }
};

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

// Local execution
ipcMain.handle("exec-command", async (_, cmd: string) => {
  return await executeShellCommand(cmd);
});

// SSH execution
ipcMain.handle("ssh-test", async (_, config) => {
  return await testSSHConnection(config);
});

ipcMain.handle("ssh-exec", async (_, payload: { config: any; cmd: string }) => {
  return await executeSSHCommand(payload.config, payload.cmd);
});

// Docker orchestration
ipcMain.handle("docker-compose-generate", async (_, dir: string, ports?: any) => {
  return generateCompose(dir, ports);
});

ipcMain.handle("docker-build", async (_, dir: string) => {
  return dockerBuild(dir);
});

ipcMain.handle("docker-up", async (_, dir: string) => {
  return dockerUp(dir);
});

ipcMain.handle("docker-health", async (_, dir: string) => {
  return dockerPs(dir);
});

// One-click orchestration
ipcMain.handle("one-click-deploy", async (_, ctx: any) => {
  return oneClickDeploy(ctx);
});
