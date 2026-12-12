import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

const TOKEN_KEY = "ucrm.accessToken";
const EXPIRES_AT_KEY = "ucrm.expiresAt";

type WebStorage = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
};

let accessToken: string | null = null;
let expiresAt: number | null = null;
let unauthorizedHandler: (() => void) | null = null;

const isWeb = Platform.OS === "web";

const webStorage = (): WebStorage | undefined =>
  (globalThis as { localStorage?: WebStorage }).localStorage;

async function readItem(key: string): Promise<string | null> {
  if (isWeb) return webStorage()?.getItem(key) ?? null;
  return SecureStore.getItemAsync(key);
}

async function writeItem(key: string, value: string): Promise<void> {
  if (isWeb) {
    webStorage()?.setItem(key, value);
    return;
  }
  await SecureStore.setItemAsync(key, value);
}

async function deleteItem(key: string): Promise<void> {
  if (isWeb) {
    webStorage()?.removeItem(key);
    return;
  }
  await SecureStore.deleteItemAsync(key);
}

export async function loadSession(): Promise<string | null> {
  accessToken = await readItem(TOKEN_KEY);

  const storedExpiry = await readItem(EXPIRES_AT_KEY);
  expiresAt = storedExpiry ? Number(storedExpiry) : null;

  if (
    expiresAt !== null &&
    Number.isFinite(expiresAt) &&
    expiresAt <= Date.now()
  ) {
    await clearSession();
  }

  return accessToken;
}

export async function saveSession(
  token: string,
  expiresInSeconds?: number,
): Promise<void> {
  accessToken = token;
  expiresAt = expiresInSeconds ? Date.now() + expiresInSeconds * 1000 : null;

  await writeItem(TOKEN_KEY, token);

  if (expiresAt !== null) {
    await writeItem(EXPIRES_AT_KEY, String(expiresAt));
  } else {
    await deleteItem(EXPIRES_AT_KEY);
  }
}

export async function clearSession(): Promise<void> {
  accessToken = null;
  expiresAt = null;
  await Promise.all([deleteItem(TOKEN_KEY), deleteItem(EXPIRES_AT_KEY)]);
}

export function getAccessToken(): string | null {
  return accessToken;
}

export function setUnauthorizedHandler(handler: (() => void) | null): void {
  unauthorizedHandler = handler;
}

export function notifyUnauthorized(): void {
  void clearSession();
  unauthorizedHandler?.();
}

export function markUnauthorized<T>(error: T): T {
  if (error && typeof error === "object") {
    (error as Record<string, unknown>).isUnauthorized = true;
  }
  return error;
}

export function isUnauthorized(error: unknown): boolean {
  return Boolean(
    error &&
    typeof error === "object" &&
    (error as Record<string, unknown>).isUnauthorized,
  );
}
