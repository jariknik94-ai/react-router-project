import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import RedirectPage from "./pages/RedirectPage";
import OpenClosePage from "./pages/OpenClosePage";

import "./App.css";

const App = () => {
  return (
    <Router>

      <div className="app">

        {/* НАВИГАЦИЯ */}
        <nav className="navbar">

          <Link to="/" className="nav-link">🏠 Главная</Link>
          <Link to="/redirect" className="nav-link">🔁 Redirect</Link>
          <Link to="/open-close" className="nav-link">🌐 Open/Close</Link>

        </nav>

        {/* КАРТОЧКА КОНТЕНТА */}
        <div className="content-card">

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/redirect" element={<RedirectPage />} />
            <Route path="/open-close" element={<OpenClosePage />} />
          </Routes>

        </div>

      </div>

    </Router>
  );
};

export default App;