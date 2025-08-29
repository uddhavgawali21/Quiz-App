import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Quiz = () => {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [score, setScore] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:8080/quiz/question")
      .then(res => {
        console.log("Fetched Questions:", res.data);
        setQuestions(res.data);
      })
      .catch(err => console.error(err));
  }, []);

  const handleAnswer = () => {
    const currentQ = questions[currentIndex];
    if (selectedOption === currentQ.answer) {
      setScore(score + 1);
    }
    setSelectedOption("");

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      navigate("/result", { state: { score, total: questions.length } });
    }
  };

  if (questions.length === 0) return <p>Loading quiz...</p>;

  const q = questions[currentIndex];

  return (
    <div className="container mt-5">
      <h3>Question {currentIndex + 1} of {questions.length}</h3>
      <p className="mt-3">{q.question}</p>

      <div className="mt-3">
        {q.option && q.option.length > 0 ? (
          q.option.map((opt, i) => (
            <div key={i} className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="option"
                id={`option-${i}`}
                value={opt}
                checked={selectedOption === opt}
                onChange={() => setSelectedOption(opt)}
              />
              <label className="form-check-label" htmlFor={`option-${i}`}>
                {opt}
              </label>
            </div>
          ))
        ) : (
          <p className="text-danger">⚠️ No option found for this question</p>
        )}
      </div>

      <button
        className="btn btn-primary mt-3"
        disabled={!selectedOption}
        onClick={handleAnswer}
      >
        {currentIndex + 1 === questions.length ? "Finish" : "Next"}
      </button>
    </div>
  );
};

export default Quiz;
