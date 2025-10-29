import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import App from "./App.jsx";
import { Component1 } from "./Components/Component1.jsx"; 
import { Component2 } from "./Components/Component2.jsx"; 
import { Component3 } from "./Components/Component3.jsx"; 
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <App /> */}
    <Component1 />
    <Component2 />
    <Component3 />
      </StrictMode>
);
