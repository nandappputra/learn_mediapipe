import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import CameraApp from "./CameraApp.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CameraApp />
  </StrictMode>,
);
