import { NodeSSH } from "node-ssh";
import type { SSHConfig } from "../src/store/sshStore";

export async function testSSHConnection(config: Partial<SSHConfig>): Promise<boolean> {
  const ssh = new NodeSSH();
  try {
    await ssh.connect({
      host: config.host!,
      port: config.port || 22,
      username: config.user!,
      privateKey: config.privateKey,
      passphrase: config.passphrase,
    });
    ssh.dispose();
    return true;
  } catch {
    return false;
  }
}

export async function executeSSHCommand(config: Partial<SSHConfig>, cmd: string): Promise<string> {
  const ssh = new NodeSSH();
  try {
    await ssh.connect({
      host: config.host!,
      port: config.port || 22,
      username: config.user!,
      privateKey: config.privateKey,
      passphrase: config.passphrase,
    });
    const result = await ssh.execCommand(cmd);
    ssh.dispose();
    return result.stdout + (result.stderr ? "\nSTDERR:\n" + result.stderr : "");
  } catch (err: any) {
    ssh.dispose();
    throw err;
  }
}
