import React from "react";
import FetchUsers from "./components/FetchUsers";
import AxiosUsers from "./components/AxiosUsers";

function App() {
  return (
    <div>
      <h1>React API Integration Example</h1>

      <FetchUsers />

      <hr />

      <AxiosUsers />

    </div>
  );
}

export default App;