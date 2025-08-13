import React, { useEffect, useState } from "react";
import axios from "axios";

function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    axios.get("http://localhost:8080/quiz/question")
      .then((res) => setQuestions(res.data))
      .catch(() => alert("Error fetching questions"));
  }, []);

  const handleOptionChange = (qId, selectedOption) => {
    setAnswers({ ...answers, [qId]: selectedOption });
  };

  const handleSubmit = () => {
    let correct = 0;

    questions.forEach((q) => {
      if (answers[q.id] === q.answer) {
        correct += 1;
      }
    });

    setScore(correct);
    setSubmitted(true);
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">🧠 Take Your Quiz</h2>

      {questions.map((q, idx) => (
        <div key={q.id} className="card mb-3 shadow-sm">
          <div className="card-body">
            <h5 className="card-title">
              {idx + 1}. {q.question}
            </h5>
            {q.option.map((opt, i) => (
              <div className="form-check" key={i}>
                <input
                  className="form-check-input"
                  type="radio"
                  name={`question-${q.id}`}
                  value={opt}
                  onChange={() => handleOptionChange(q.id, opt)}
                  disabled={submitted}
                  checked={answers[q.id] === opt}
                />
                <label className="form-check-label">{opt}</label>
              </div>
            ))}
            {submitted && (
              <p className={`mt-2 fw-bold ${answers[q.id] === q.answer ? "text-success" : "text-danger"}`}>
                {answers[q.id] === q.answer ? "✅ Correct" : `❌ Wrong (Correct: ${q.answer})`}
              </p>
            )}
          </div>
        </div>
      ))}

      {!submitted && questions.length > 0 && (
        <button className="btn btn-primary w-100" onClick={handleSubmit}>
          🚀 Submit Quiz
        </button>
      )}

      {submitted && (
        <div className="alert alert-info mt-4 text-center">
          <h4>🎯 Your Score: {score} / {questions.length}</h4>
        </div>
      )}
    </div>
  );
}

export default Quiz;
