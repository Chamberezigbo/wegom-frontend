const KEY = "waggom_admin_token";

/** Reads the `exp` claim of a JWT without verifying it (the backend verifies). */
function isExpired(token: string): boolean {
  try {
    const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    return typeof payload.exp === "number" && payload.exp * 1000 < Date.now();
  } catch {
    return true;
  }
}

export function getAdminToken(): string | null {
  const token = localStorage.getItem(KEY);
  if (!token) return null;
  if (isExpired(token)) {
    localStorage.removeItem(KEY);
    return null;
  }
  return token;
}

export function setAdminToken(token: string) {
  localStorage.setItem(KEY, token);
}

export function clearAdminToken() {
  localStorage.removeItem(KEY);
}
