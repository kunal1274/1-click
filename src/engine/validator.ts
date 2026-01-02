import { NODE_DEFAULTS } from './defaults';

export interface NodeCommand {
  cmd: string;
  critical?: boolean;
}

export interface NodeVerify {
  cmd?: string;
  successRegex?: string;
}

export interface NodeRollback {
  supported?: boolean;
  commands?: NodeCommand[];
}

export interface NodeUI {
  selectable?: boolean;
  autoRunOnSelect?: boolean;
  blocking?: boolean;
}

export interface NodeExecution {
  mode?: "LOCAL" | "SSH";
  shell?: string;
  runAs?: "user" | "root";
}

export interface NodeCapabilities {
  capabilities: string[];
}

export interface Node {
  id: string;
  label: string;
  description?: string;
  category?: "SYSTEM" | "APP" | "DOCKER" | "DEPLOY" | "VERIFY" | "GENERAL";
  icon?: string;
  execution?: NodeExecution;
  requirements?: NodeCapabilities;
  provides?: NodeCapabilities;
  commands?: NodeCommand[];
  verify?: NodeVerify;
  rollback?: NodeRollback;
  ui?: NodeUI;
}

export function validateNode(node: any): Node {
  return {
    ...NODE_DEFAULTS,
    ...node,
    execution: {
      ...NODE_DEFAULTS.execution,
      ...node.execution,
    },
    requirements: {
      ...NODE_DEFAULTS.requirements,
      ...node.requirements,
    },
    provides: {
      ...NODE_DEFAULTS.provides,
      ...node.provides,
    },
    verify: {
      ...NODE_DEFAULTS.verify,
      ...node.verify,
    },
    rollback: {
      ...NODE_DEFAULTS.rollback,
      ...node.rollback,
    },
    ui: {
      ...NODE_DEFAULTS.ui,
      ...node.ui,
    },
  };
}
