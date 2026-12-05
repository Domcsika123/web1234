import React from "react";
import ReactDOM from "react-dom/client";
import "@/index.css";
import App from "@/App";
import { startAnalytics } from "@/consent/analytics";

// Prerendered pages (scripts/prerender.mjs) ship static <title>/<meta> tags so
// crawlers see them without JS. React renders its own copies from <Seo>, so
// drop the static ones first to avoid duplicates (e.g. after a language switch).
document.querySelectorAll("[data-prerender]").forEach((node) => node.remove());

// PostHog loads only after analytics consent (see src/consent/analytics.js)
startAnalytics();

// createRoot replaces the prerendered markup inside #root with the live app.
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
