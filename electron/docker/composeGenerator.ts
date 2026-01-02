import fs from "fs";
import path from "path";

export type ComposePorts = {
  frontend: number;
  backend: number;
  database: number;
};

const defaultPorts: ComposePorts = {
  frontend: 8080,
  backend: 4000,
  database: 5432,
};

export function generateCompose(targetDir: string, ports?: Partial<ComposePorts>) {
  const p = { ...defaultPorts, ...ports };

  const compose = `
version: "3.9"

services:
  frontend:
    build: ./frontend
    ports:
      - "${p.frontend}:80"
    depends_on:
      - backend

  backend:
    build: ./backend
    ports:
      - "${p.backend}:4000"
    depends_on:
      - db

  db:
    image: postgres:15
    environment:
      POSTGRES_DB: app
      POSTGRES_USER: admin
      POSTGRES_PASSWORD: admin
    ports:
      - "${p.database}:5432"
`;

  const file = path.join(targetDir, "docker-compose.yml");
  fs.writeFileSync(file, compose, "utf8");
  return file;
}
