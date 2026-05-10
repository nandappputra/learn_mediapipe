import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import CameraApp from "./CameraApp.tsx";
import ObjectDetectionApp from "./assets/ObjectDetectionApp.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ObjectDetectionApp />
  </StrictMode>,
);
