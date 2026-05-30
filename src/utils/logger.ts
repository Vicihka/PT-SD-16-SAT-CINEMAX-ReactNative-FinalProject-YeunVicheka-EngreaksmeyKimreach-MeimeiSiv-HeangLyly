import AsyncStorage from "@react-native-async-storage/async-storage";

const LOG_STORAGE_KEY = "app_logs";
const MAX_LOGS = 200;

type LogLevel = "info" | "warn" | "error";

export type AppLog = {
  time: string;
  level: LogLevel;
  scope: string;
  message: string;
  data?: unknown;
};

const safeStringify = (value: unknown) => {
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
};

export const addLog = async (
  level: LogLevel,
  scope: string,
  message: string,
  data?: unknown,
) => {
  const log: AppLog = {
    time: new Date().toISOString(),
    level,
    scope,
    message,
    data,
  };

  try {
    const previousLogs = await AsyncStorage.getItem(LOG_STORAGE_KEY);
    const logs: AppLog[] = previousLogs ? JSON.parse(previousLogs) : [];
    logs.push(log);
    await AsyncStorage.setItem(
      LOG_STORAGE_KEY,
      safeStringify(logs.slice(-MAX_LOGS)),
    );
  } catch {
  }
};

export const logInfo = (scope: string, message: string, data?: unknown) =>
  addLog("info", scope, message, data);

export const logWarn = (scope: string, message: string, data?: unknown) =>
  addLog("warn", scope, message, data);

export const logError = (scope: string, message: string, data?: unknown) =>
  addLog("error", scope, message, data);
