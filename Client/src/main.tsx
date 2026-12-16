import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./globals.css";
import AppProviders from "./providers/AppProviders";
import AppRoutes from "./routes/AppRoutes";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppProviders>
      <AppRoutes />
    </AppProviders>
  </StrictMode>
);