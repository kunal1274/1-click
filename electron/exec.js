import { exec } from "child_process";

export function executeShellCommand(cmd) {
  return new Promise((resolve, reject) => {
    exec(cmd, { shell: "/bin/bash" }, (error, stdout, stderr) => {
      if (error) {
        reject(stderr || error.message);
      } else {
        resolve(stdout);
      }
    });
  });
}
