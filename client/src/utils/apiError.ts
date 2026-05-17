import axios from "axios";

export function getApiErrorMessage(err: unknown, fallback = "Something went wrong."): string {
  if (axios.isAxiosError(err)) {
    if (err.code === "ERR_NETWORK" || !err.response) {
      return "Cannot reach the server. Open a terminal, run: cd server → npm start (port 5000).";
    }
    const msg = err.response.data?.message;
    if (typeof msg === "string" && msg.length > 0) return msg;
    if (err.response.status === 401) return "Session expired. Please log in again.";
    if (err.response.status === 404) return "API route not found. Restart the server after pulling latest code.";
  }
  if (err instanceof Error && err.message) return err.message;
  return fallback;
}
