import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Frontpage from "./Frontpage";
import Secondpage from "./Secondpage";
import Runningpage from "./Runningpage";
import "./App.css";
// import Videoplayer from "./Videoplayer";


function App() {
  return (

    <Router>
      <Routes>
        <Route path="/" element={<Frontpage />} />
        <Route path="/login" element={<Secondpage />} />
        <Route path="/runningpage/*" element={<Runningpage />} />
      </Routes>
    </Router>

  );
 }     

export default App;

