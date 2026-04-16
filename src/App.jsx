import { useState, useEffect } from "react";

const questions = [
  {
    question: "What is 2 + 2?",
    options: ["3", "4", "5", "6"],
    answer: "4",
  },
  {
    question: "Capital of Bangladesh?",
    options: ["Dhaka", "Chittagong", "Khulna", "Rajshahi"],
    answer: "Dhaka",
  },
  {
    question: "React is a?",
    options: ["Library", "Language", "Database", "Server"],
    answer: "Library",
  },
];

export default function App() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(10);
  const [finished, setFinished] = useState(false);

  const current = questions[index];

  // Timer Logic
  useEffect(() => {
    if (finished) return;

    if (time === 0) {
      handleNext();
      return;
    }

    const timer = setInterval(() => {
      setTime((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [time]);

  // Answer Click
  const handleAnswer = (option) => {
    if (option === current.answer) {
      setScore(score + 1);
    }
    handleNext();
  };

  // Next Question
  const handleNext = () => {
    if (index + 1 < questions.length) {
      setIndex(index + 1);
      setTime(10);
    } else {
      setFinished(true);
    }
  };

  // Result Screen
  if (finished) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center">
          <h1 className="text-2xl font-bold mb-4">Quiz Finished 🎉</h1>
          <p className="text-lg">Score: {score} / {questions.length}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">
          {current.question}
        </h2>

        <div className="space-y-3">
          {current.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(opt)}
              className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
            >
              {opt}
            </button>
          ))}
        </div>

        <div className="mt-6 flex justify-between text-sm text-gray-600">
          <span>Question {index + 1}</span>
          <span>⏱ {time}s</span>
        </div>
      </div>
    </div>
  );
}