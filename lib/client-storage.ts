const CLIENT_ID_KEY = "aurelia_client_id";

export function getStoredClientId(): number | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(CLIENT_ID_KEY);
  if (!raw) return null;
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
}

export function setStoredClientId(id: number) {
  localStorage.setItem(CLIENT_ID_KEY, String(id));
}

export function clearStoredClientId() {
  localStorage.removeItem(CLIENT_ID_KEY);
}
