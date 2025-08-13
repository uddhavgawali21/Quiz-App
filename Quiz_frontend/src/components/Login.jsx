// Login.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    axios
      .get(`http://localhost:8080/quiz/login`, {
        params: { email, password }
      })
      .then((response) => {
        setMsg(response.data);
        if (response.data === "Login Successful") {
          localStorage.setItem("isLoggedIn", "true");
        }
      })
      .catch(() => {
        setMsg("Error during login");
      });
  };

  return (
    <div className="card p-4 shadow">
      <h3>Login</h3>
      <form onSubmit={handleLogin}>
        <input type="email" placeholder="Email" className="form-control mb-2"
               value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" className="form-control mb-2"
               value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button className="btn btn-primary" type="submit">Login</button>
      </form>
      <p className="mt-2 text-success">{msg}</p>

      {/* Show "Start Quiz" button only if login is successful */}
      {msg === "Login Successful" && (
        <button
          className="btn btn-success mt-3"
          onClick={() => navigate("/quiz")}
        >
          Start Quiz
        </button>
      )}
    </div>
  );
}

export default Login;
