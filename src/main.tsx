import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./app/App";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-600.css";
import "@fontsource/ibm-plex-mono/latin-700.css";
import "./styles/index.css";
import { themes } from "./data/content";

history.scrollRestoration = "manual";
try {
  const saved = localStorage.getItem("accent");
  if (saved && themes.some(([, color]) => color === saved)) {
    document.documentElement.style.setProperty("--saved", saved);
  }
} catch {
  /* Storage is optional. */
}

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
