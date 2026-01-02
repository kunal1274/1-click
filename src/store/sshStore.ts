import { create } from "zustand";
import { saveToDisk, loadFromDisk } from "../engine/persistence";

const STORAGE_KEY = "ssh-config";

export interface SSHConfig {
  host: string;
  port: number;
  user: string;
  privateKey: string;
  passphrase?: string;
}

type SSHState = {
  enabled: boolean;
  config: Partial<SSHConfig>;
  setConfig: (config: Partial<SSHConfig>) => void;
  toggleEnabled: () => void;
  testConnection: () => Promise<boolean>;
};

export const useSSHStore = create<SSHState>((set, get) => ({
  enabled: false,
  config: loadFromDisk<Partial<SSHConfig>>(STORAGE_KEY, {}),

  setConfig: (newConfig) => {
    const updated = { ...get().config, ...newConfig };
    saveToDisk(STORAGE_KEY, updated);
    set({ config: updated });
  },

  toggleEnabled: () => set((s) => ({ enabled: !s.enabled })),

  testConnection: async () => {
    const { config } = get();
    if (!config.host || !config.user || !config.port) return false;
    
    // Simulate connection test; real implementation would try SSH
    try {
      if ((window as any).electronAPI?.sshTest) {
        return await (window as any).electronAPI.sshTest(config);
      }
      // Browser simulation
      return true;
    } catch {
      return false;
    }
  },
}));
