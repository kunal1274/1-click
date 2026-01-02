import { usePersistentLogStore } from "./persistentLogStore";

export const useLogStore = usePersistentLogStore;
export { type LogEntry, type LogLevel } from "./persistentLogStore";

const { getState } = useLogStore;

export const logInfo = (nodeId: string, message: string, details?: string, eta?: string) => {
  getState().addLog({ level: "info", nodeId, message, details, eta });
};
export const logWarn = (nodeId: string, message: string, details?: string, eta?: string) => {
  getState().addLog({ level: "warn", nodeId, message, details, eta });
};
export const logError = (nodeId: string, message: string, details?: string, eta?: string) => {
  getState().addLog({ level: "error", nodeId, message, details, eta });
};
