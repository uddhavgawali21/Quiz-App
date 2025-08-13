import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const [formData, setFormData] = useState({
    fName: "",
    lName: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      const res = await axios.post("http://localhost:8080/quiz/Register", formData);
      alert(res.data);
      if (res.data === "Registered Successfully") {
        navigate("/");
      }
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow-lg" style={{ width: "500px" }}>
        <h3 className="text-center mb-4">Register</h3>
        <input
          className="form-control mb-2"
          placeholder="First Name"
          onChange={(e) => setFormData({ ...formData, fName: e.target.value })}
        />
        <input
          className="form-control mb-2"
          placeholder="Last Name"
          onChange={(e) => setFormData({ ...formData, lName: e.target.value })}
        />
        <input
          type="email"
          className="form-control mb-2"
          placeholder="Email"
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        />
        <button className="btn btn-success w-100" onClick={handleRegister}>
          Register
        </button>
      </div>
    </div>
  );
}

export default Register;
