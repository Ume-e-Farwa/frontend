import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Component/Home";

function App() {
  return (
    <Router>
      <Routes>
        {/* Correct usage */}
        <Route path="/" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;
