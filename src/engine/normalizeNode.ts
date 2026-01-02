import { NODE_DEFAULTS } from "./defaults";

export function normalizeNode(raw: any) {
  return {
    ...NODE_DEFAULTS,
    ...raw,
    execution: {
      ...NODE_DEFAULTS.execution,
      ...(raw.execution || {}),
    },
    requirements: {
      ...NODE_DEFAULTS.requirements,
      ...(raw.requirements || {}),
    },
    provides: {
      ...NODE_DEFAULTS.provides,
      ...(raw.provides || {}),
    },
    rollback: {
      ...NODE_DEFAULTS.rollback,
      ...(raw.rollback || {}),
    },
    ui: {
      ...NODE_DEFAULTS.ui,
      ...(raw.ui || {}),
    },
  };
}
