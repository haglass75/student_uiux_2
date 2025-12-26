import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import Name from "./Name";
import Check from "./Check";
import Form from "./Form";
import DropDown from "./DropDown";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <>
    <App />
    <Name />
    <Check />
    <Form />
    <DropDown />
  </>
);

