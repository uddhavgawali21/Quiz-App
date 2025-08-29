function Result({ score, total, onRestart }) {
  const percentage = Math.round((score / total) * 100);

  return (
    <div className="container text-center mt-5">
      <div className="card p-4 shadow">
        <h2>Your Score: {score}/{total}</h2>
        <div className="progress my-3">
          <div
            className="progress-bar"
            role="progressbar"
            style={{ width: `${percentage}%` }}
          >
            {percentage}%
          </div>
        </div>
        <h4>{percentage >= 60 ? "🎉 Well Done!" : "😢 Try Again!"}</h4>
        <button className="btn btn-primary mt-3" onClick={(onRestart)}>
          Play Again
        </button>
      </div>
    </div>
  );
}
export default Result;
