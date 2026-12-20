import auth from "../firebase/firebase.config";

const FALLBACK_URL = import.meta.env.DEV ? "http://localhost:5000" : "https://genlibrary-server.onrender.com";
const API_URL = (import.meta.env.VITE_API_URL || FALLBACK_URL).replace(/\/+$/, "");

// A sleeping Render free instance can take about a minute to answer.
const TIMEOUT_MS = 75000;
const RETRY_DELAYS_MS = [1500, 4000];

class ApiError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.status = status;
  }
}

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

async function send(path, { method, body, token }) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        ...(body && { "Content-Type": "application/json" }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body && JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    throw new ApiError("We couldn't reach the library server. Check your connection and try again.");
  }
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(data?.message || "The library server returned an error. Please try again.", response.status);
  }
  return data;
}

export async function api(path, { method = "GET", body } = {}) {
  const token = await auth?.currentUser?.getIdToken().catch(() => null);
  // Only reads are retried. Repeating a write could borrow or add a book twice.
  const delays = method === "GET" ? RETRY_DELAYS_MS : [];
  for (let attempt = 0; ; attempt += 1) {
    try {
      return await send(path, { method, body, token });
    } catch (error) {
      const temporary = [0, 502, 503, 504].includes(error.status);
      if (!temporary || attempt >= delays.length) throw error;
      await wait(delays[attempt]);
    }
  }
}
