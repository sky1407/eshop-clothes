import type { Storage } from "redux-persist";

const safely = <T>(action: (storage: globalThis.Storage) => T, fallback: T): T => {
  try {
    return typeof window === "undefined" ? fallback : action(window.localStorage);
  } catch {
    return fallback;
  }
};

export const localStorageAdapter: Storage = {
  getItem: (key: string) =>
    Promise.resolve(safely((storage) => storage.getItem(key), null)),
  setItem: (key: string, value: string) =>
    Promise.resolve(safely((storage) => storage.setItem(key, value), undefined)),
  removeItem: (key: string) =>
    Promise.resolve(safely((storage) => storage.removeItem(key), undefined)),
};
