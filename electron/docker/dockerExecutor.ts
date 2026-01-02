import { exec } from "child_process";

function run(cmd: string, cwd?: string): Promise<string> {
  return new Promise((resolve, reject) => {
    exec(cmd, { cwd }, (err, stdout, stderr) => {
      if (err) {
        reject(stderr || err.message);
      } else {
        resolve(stdout);
      }
    });
  });
}

export async function dockerBuild(cwd?: string) {
  return run("docker compose build", cwd);
}

export async function dockerUp(cwd?: string) {
  return run("docker compose up -d", cwd);
}

export async function dockerPs(cwd?: string) {
  return run("docker ps", cwd);
}
