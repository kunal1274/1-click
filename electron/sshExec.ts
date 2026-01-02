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
      readyTimeout: 10000,
    });
    ssh.dispose();
    return true;
  } catch (error) {
    console.error("SSH connection failed:", error);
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
      readyTimeout: 10000,
    });
    
    const result = await ssh.execCommand(cmd, { execOptions: { pty: true } });
    ssh.dispose();
    
    if (result.exitCode !== 0) {
      throw new Error(`Command failed with exit code ${result.exitCode}: ${result.stderr}`);
    }
    
    return result.stdout;
  } catch (error) {
    ssh.dispose();
    throw error;
  }
}
