// Thin fetch wrapper. The session lives in an httpOnly cookie set by the Backend,
// so no token is ever stored in JavaScript. No secrets exist in this bundle.
// VITE_API_URL is only the Backend's address (e.g. https://pcd-backend.example.com).
// Empty = same origin as the page (local dev: the Vite proxy forwards /api to the Backend).
// The "/api" prefix is added here, so it never has to be written in the env file.
// If someone writes it anyway (https://host/api), it is removed so URLs never become /api/api.
const API_ORIGIN = (import.meta.env.VITE_API_URL || '')
  .trim()
  .replace(/\/+$/, '')
  .replace(/\/api$/i, '');
const BASE_URL = `${API_ORIGIN}/api`;

export class ApiError extends Error {
  constructor(status, message, data) {
    super(message);
    this.status = status;
    this.data = data; // full JSON body, e.g. a FAILED comparison run
  }
}

// Other parts of the app (AuthContext) subscribe to learn that the session ended.
const unauthorizedListeners = new Set();
export function onUnauthorized(fn) {
  unauthorizedListeners.add(fn);
  return () => unauthorizedListeners.delete(fn);
}

export async function request(path, { method = 'GET', body, params, form } = {}) {
  const url = new URL(BASE_URL + path, window.location.origin);
  Object.entries(params || {}).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, v);
  });

  const init = { method, credentials: 'include', headers: {} };
  if (form) {
    init.body = form; // browser sets multipart boundary
  } else if (body !== undefined) {
    init.headers['content-type'] = 'application/json';
    init.body = JSON.stringify(body);
  }

  let res;
  try {
    res = await fetch(url, init);
  } catch {
    throw new ApiError(0, 'Cannot reach the server. Check your connection and try again.');
  }

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    if (res.status === 401 && !path.startsWith('/auth/')) unauthorizedListeners.forEach((fn) => fn());
    const message = data?.error || `Request failed (${res.status})`;
    throw new ApiError(res.status, message, data);
  }
  return data;
}
