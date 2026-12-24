import { useEffect, useState } from 'react';

const STORAGE_PREFIX = 'peekin:v1:';

export const STORAGE_KEYS = {
  profile: `${STORAGE_PREFIX}profile`,
  settings: `${STORAGE_PREFIX}settings`,
} as const;

function getStorage(): Storage | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    return window.localStorage;
  } catch {
    // Accessing localStorage can throw (e.g. blocked third-party storage).
    return null;
  }
}

export function readStorage(key: string): unknown {
  const storage = getStorage();
  if (!storage) return undefined;
  try {
    const raw = storage.getItem(key);
    return raw === null ? undefined : JSON.parse(raw);
  } catch {
    return undefined;
  }
}

export function writeStorage(key: string, value: unknown): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // Quota exceeded or storage disabled; keep running with in-memory state.
  }
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Merges saved data over defaults, keeping only known keys whose saved value
 * has the same runtime type as the default. Unknown, missing, or malformed
 * fields fall back to the default value.
 */
export function mergeWithDefaults<T extends object>(defaults: T, saved: unknown): T {
  if (!isPlainObject(saved)) return defaults;
  const result = { ...defaults };
  for (const key of Object.keys(defaults) as (keyof T)[]) {
    const fallback = defaults[key];
    const value = saved[key as string];
    if (value === undefined) continue;
    if (Array.isArray(fallback)) {
      const itemType = fallback.length > 0 ? typeof fallback[0] : null;
      if (Array.isArray(value) && (itemType === null || value.every((v) => typeof v === itemType))) {
        result[key] = value as T[keyof T];
      }
    } else if (typeof value === typeof fallback && !(typeof value === 'number' && !Number.isFinite(value))) {
      result[key] = value as T[keyof T];
    }
  }
  return result;
}

export function usePersistentState<T extends object>(key: string, defaults: T) {
  const [state, setState] = useState<T>(() => mergeWithDefaults(defaults, readStorage(key)));

  useEffect(() => {
    writeStorage(key, state);
  }, [key, state]);

  return [state, setState] as const;
}
