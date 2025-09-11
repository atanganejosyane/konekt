import React, { useState } from "react";
import Navbar from "./components/navbar";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Companies from "./pages/Companies";
import Complaints from "./pages/Complaints";
import Assistant from "./pages/Assistant";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Company from "./pages/Company";

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const isAssistantrPath = useLocation().pathname.startsWith("/assistant");

  return (
    <div className="relative">
      {/* Overlay blur when login is open */}
      {showLogin && (
        <div className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm" />
      )}

      {/* Navbar */}
      {!isAssistantrPath && <Navbar setShowLogin={setShowLogin} />}

      {/* Main content */}
      <div className={`${showLogin ? "pointer-events-none" : ""}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Companies" element={<Companies />} />
          <Route path="/Complaints" element={<Complaints />} />
          <Route path="/company/:slug" element={<Company />} />
          <Route path="/Complaints/:id" element={<Complaints />} />
          <Route path="/Assistant" element={<Assistant />} />
        </Routes>
        {!isAssistantrPath && <Footer />}
      </div>

      {/* Login modal */}
      {showLogin && <Login setShowLogin={setShowLogin} />}
    </div>
  );
}

export default App;
