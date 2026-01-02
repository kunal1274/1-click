import { runFlow } from "./flowOrchestrator";
import { executeCommand } from "../engine/executeCommand";

export type OneClickContext = {
  ssh: any;
  projectDir: string;
  ports: {
    frontend: number;
    backend: number;
    database: number;
  };
  repo: {
    name: string;
    private?: boolean;
  };
};

export async function oneClickDeploy(ctx: OneClickContext) {
  const composeCmd = `cat > docker-compose.yml <<'EOF'
version: '3.9'
services:
  frontend:
    build: ./frontend
    ports:
      - '${ctx.ports.frontend}:80'
    depends_on:
      - backend
  backend:
    build: ./backend
    ports:
      - '${ctx.ports.backend}:4000'
    depends_on:
      - db
  db:
    image: postgres:15
    environment:
      POSTGRES_DB: app
      POSTGRES_USER: admin
      POSTGRES_PASSWORD: admin
    ports:
      - '${ctx.ports.database}:5432'
EOF`;

  await runFlow([
    {
      id: "UBUNTU_UFW",
      flowPath: "SSH_UBUNTU",
      run: () =>
        executeCommand(
          "ufw allow OpenSSH && ufw allow 80 && ufw allow 443 && ufw --force enable",
          undefined,
          "UBUNTU_UFW",
          "ufw"
        ),
    },
    {
      id: "UBUNTU_SSH_HARDEN",
      flowPath: "SSH_UBUNTU",
      run: () =>
        executeCommand(
          "sed -i 's/#PasswordAuthentication yes/PasswordAuthentication no/' /etc/ssh/sshd_config && sed -i 's/#PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config && systemctl restart ssh",
          undefined,
          "UBUNTU_SSH_HARDEN",
          "ssh-harden"
        ),
    },
    {
      id: "GITHUB_CREATE_REPO",
      flowPath: "LOCAL_ELECTRON",
      run: () => executeCommand(`: \"${ctx.repo.name}\"`, undefined, "GITHUB_CREATE_REPO", "github-create"),
    },
    {
      id: "GITHUB_PUSH_CODE",
      flowPath: "LOCAL_ELECTRON",
      run: () => executeCommand(`git add . && git commit -m 'Auto commit' || true && git push -u origin main || git push -u origin master`, undefined, "GITHUB_PUSH_CODE", "github-push"),
    },
    {
      id: "DOCKER_COMPOSE_GENERATE",
      flowPath: "SSH_UBUNTU",
      run: () => executeCommand(composeCmd, undefined, "DOCKER_COMPOSE_GENERATE", "compose-gen"),
    },
    {
      id: "DOCKER_BUILD",
      flowPath: "SSH_UBUNTU",
      run: () => executeCommand("docker compose build", undefined, "DOCKER_BUILD", "docker-build"),
    },
    {
      id: "DOCKER_UP",
      flowPath: "SSH_UBUNTU",
      run: () => executeCommand("docker compose up -d", undefined, "DOCKER_UP", "docker-up"),
    },
    {
      id: "DOCKER_HEALTH",
      flowPath: "SSH_UBUNTU",
      run: () => executeCommand("docker ps", undefined, "DOCKER_HEALTH", "docker-health"),
    },
  ]);
}
