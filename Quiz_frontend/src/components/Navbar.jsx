import React from "react";
import { Link } from "react-router-dom";

const Navbar = ({ onLogout, isLoggedIn }) => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" to="/">Quiz App</Link>
        <div className="d-flex">
          {isLoggedIn ? (
            <button className="btn btn-danger btn-sm" onClick={onLogout}>
              <i className="bi bi-box-arrow-right"></i> Logout
            </button>
          ) : (
            <>
              <Link className="btn btn-light btn-sm mx-2" to="/login">Login</Link>
              <Link className="btn btn-success btn-sm" to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
