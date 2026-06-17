import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { setBaseUrl } from "@workspace/api-client-react";

// In production, point API calls at the separately-deployed API server.
// Set VITE_API_URL (e.g. https://your-api.onrender.com) in Netlify env vars.
if (import.meta.env.VITE_API_URL) {
  setBaseUrl(import.meta.env.VITE_API_URL as string);
}

createRoot(document.getElementById("root")!).render(<App />);
