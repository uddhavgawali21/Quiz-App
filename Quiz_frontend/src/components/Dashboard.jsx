import React from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="container d-flex flex-column justify-content-center align-items-center vh-100">
      <div className="card p-5 text-center shadow-lg">
        <h2>Welcome to the Quiz App 🎉</h2>
        <p className="text-muted">Click below to start your quiz.</p>
        <button className="btn btn-lg btn-success mt-3"
          onClick={() => navigate("/quiz")}>
          <i className="bi bi-play-circle"></i> Start Quiz
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
