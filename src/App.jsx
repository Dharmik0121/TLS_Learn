import React from "react";
import ApiCall from "./components/API/ApiCall";
import { ToastContainer } from "react-toastify";

function App() {

  return (
    <>
      <ApiCall />
      <ToastContainer />
    </>
  );
}

export default App;