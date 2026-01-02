import { create } from "zustand";
import { DEFAULT_PORTS, type PortConfig } from "../engine/portSchema";
import { validatePorts } from "../engine/portValidator";

type PortState = {
  ports: PortConfig;
  error: string | null;
  setPort: (key: keyof PortConfig, value: number) => void;
};

export const usePortStore = create<PortState>((set, get) => ({
  ports: DEFAULT_PORTS,
  error: null,

  setPort: (key, value) => {
    const updated = { ...get().ports, [key]: value };
    const error = validatePorts(updated);
    set({ ports: updated, error });
  },
}));
