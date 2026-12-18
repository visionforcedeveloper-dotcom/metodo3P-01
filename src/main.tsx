import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { captureTrafficParams, initPixel } from "./lib/tracking";
import "./index.css";

captureTrafficParams();
initPixel();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
