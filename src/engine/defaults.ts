export const NODE_DEFAULTS = {
  description: "",
  category: "GENERAL",
  icon: "default",

  execution: {
    mode: "LOCAL",
    shell: "bash",
    runAs: "user",
  },

  requirements: {
    capabilities: [],
  },

  provides: {
    capabilities: [],
  },

  commands: [],

  verify: {
    cmd: "",
    successRegex: "",
  },

  rollback: {
    supported: false,
    commands: [],
  },

  ui: {
    selectable: true,
    autoRunOnSelect: false,
    blocking: false,
  },
};
