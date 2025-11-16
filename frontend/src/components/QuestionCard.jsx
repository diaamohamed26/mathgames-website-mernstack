import React, { useState } from "react";

const QuestionCard = ({ question, onAnswer }) => {
  const [selected, setSelected] = useState("");

  const handleClick = (option) => {
    setSelected(option);
    onAnswer(option === question.correctOption);
  };

  return (
    <div className="bg-white p-6 rounded shadow-lg w-full max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">{question.question}</h2>
      <div className="grid grid-cols-2 gap-4">
        {question.options.map((opt) => (
          <button
            key={opt}
            onClick={() => handleClick(opt)}
            className={`p-2 border rounded hover:bg-blue-200 ${
              selected === opt ? "bg-blue-300" : ""
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;
