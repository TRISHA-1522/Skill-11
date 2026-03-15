import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// create root element
const root = ReactDOM.createRoot(document.getElementById("root"));

// render App component
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);