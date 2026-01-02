import { type PortConfig } from "./portSchema";

const RESERVED_PORTS = [22, 80, 443];

export function validatePorts(ports: PortConfig) {
  const values = Object.values(ports);

  for (const port of values) {
    if (port < 1024 || port > 65535) {
      return `Port ${port} is out of valid range (1024–65535)`;
    }

    if (RESERVED_PORTS.includes(port)) {
      return `Port ${port} is reserved and cannot be used`;
    }
  }

  const duplicates = values.filter(
    (p, i) => values.indexOf(p) !== i
  );

  if (duplicates.length > 0) {
    return `Duplicate port detected: ${duplicates[0]}`;
  }

  return null; // valid
}
