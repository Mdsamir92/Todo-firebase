import React, { useContext } from "react";
import { Routes, Route } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import { ContextApi } from "./context/ContextApi";
import "./App.css";
import Header from "./components/Header";
import Home from "./pages/Home";

function App() {

  const { theme} = useContext(ContextApi);
 
  return (
    <div className={theme === "light" ? "App-light" : "App-dark"}>
    
    <Header/>
      <Routes>
     
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}

export default App;
