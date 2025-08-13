import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar({ darkMode, setDarkMode }) {
  const navigate = useNavigate();

  // Navbar.js
const handleLogout = () => {
  localStorage.removeItem("isLoggedIn");
  alert("Logged out successfully");
  navigate("/");
};


  return (
    <nav className={`navbar navbar-expand-lg ${darkMode ? 'navbar-dark bg-dark' : 'navbar-light bg-light'}`}>
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">Quiz App</Link>
        <div className="d-flex gap-2">
          <Link className="btn btn-outline-primary" to="/">Login</Link>
          <Link className="btn btn-outline-success" to="/register">Register</Link>
          <Link className="btn btn-outline-warning" to="/quiz">Quiz</Link>
          <button className="btn btn-outline-danger" onClick={handleLogout}>Logout</button>
          <button className="btn btn-outline-secondary" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀ Light" : "🌙 Dark"}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
