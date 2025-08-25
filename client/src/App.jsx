import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import StyleGuide from "./pages/StyleGuide";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Home from "./pages/Home";
import NavBar from "./components/home/NavBar";

function App() {
  return (
    <>
      <Router>
        <NavBar />
        <Routes>
          <Route exact path="/" Component={Home} />
          <Route exact path="/styleguide" Component={StyleGuide} />
          {/* <Route exact path="/update/:id" Component={Update} /> */}
        </Routes>
      </Router>
    </>
  );
}

export default App;
