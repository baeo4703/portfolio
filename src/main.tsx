import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { profile } from "./data";
import "./index.css";

document.title = `${profile.name} | ${profile.role} 포트폴리오`;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
