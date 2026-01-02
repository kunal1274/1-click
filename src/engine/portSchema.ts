export type PortKey =
  | "frontend"
  | "backend"
  | "database"
  | "tunnel";

export type PortConfig = Record<PortKey, number>;

export const DEFAULT_PORTS: PortConfig = {
  frontend: 14000,
  backend: 14100,
  database: 14200,
  tunnel: 14300,
};
