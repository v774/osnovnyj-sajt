import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { applySiteTheme, siteContent } from "./data/admin-config";
import { getRouter } from "./router";
import "./styles.css";

applySiteTheme(siteContent.theme);

const router = getRouter();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
