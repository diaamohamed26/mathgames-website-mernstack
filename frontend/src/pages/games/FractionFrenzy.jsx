import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { Timer, Trophy, RotateCcw } from "lucide-react";

const FractionGame = () => {
  const [num1, setNum1] = useState(1);
  const [den1, setDen1] = useState(2);
  const [num2, setNum2] = useState(1);
  const [den2, setDen2] = useState(3);
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [username, setUsername] = useState("");
  const [gameOver, setGameOver] = useState(false);
  const [timer, setTimer] = useState(30);
  const [correctCount, setCorrectCount] = useState(0);

  // 🧠 Timer logic
  useEffect(() => {
    if (timer > 0 && !gameOver) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    } else if (timer === 0) {
      setGameOver(true);
    }
  }, [timer, gameOver]);

  // 🎲 Generate random fractions
  const generateFractions = () => {
    setNum1(Math.ceil(Math.random() * 9));
    setDen1(Math.ceil(Math.random() * 9));
    setNum2(Math.ceil(Math.random() * 9));
    setDen2(Math.ceil(Math.random() * 9));
  };

  // ✅ Check if answer is correct
  const checkAnswer = () => {
    const correct = num1 / den1 + num2 / den2;
    if (Math.abs(parseFloat(answer) - correct) < 0.01) {
      setScore((prev) => prev + 10);
      setCorrectCount((prev) => prev + 1);
    }
    setAnswer("");
    generateFractions();
  };

  // 💾 Save score to backend
  const saveScore = async () => {
    if (!username.trim()) {
      alert("Please enter a username before saving!");
      return;
    }
    try {
      await axios.post("http://localhost:5000/api/scores", { username, score });
      alert("🎉 Score saved successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to save score.");
    }
  };

  // 🔁 Restart Game
  const restartGame = () => {
    setScore(0);
    setTimer(30);
    setGameOver(false);
    setCorrectCount(0);
    generateFractions();
  };

  useEffect(() => {
    generateFractions();
  }, []);

  // -----------------------
  // 🖼️ UI
  // -----------------------
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white px-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white text-gray-900 rounded-2xl shadow-xl p-8 w-full max-w-md text-center"
      >
        <h1 className="text-3xl font-bold mb-4 flex items-center justify-center gap-2">
          🧮 Fraction Frenzy
        </h1>

        {/* Timer */}
        {!gameOver && (
          <div className="mb-4">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Timer className="text-blue-600" />
              <p className="text-lg font-semibold text-gray-700">{timer}s left</p>
            </div>
            <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 transition-all duration-1000"
                style={{ width: `${(timer / 30) * 100}%` }}
              ></div>
            </div>
          </div>
        )}

        <AnimatePresence>
          {!gameOver ? (
            <motion.div
              key="game"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-2xl font-semibold mt-4 mb-4">
                {num1}/{den1} + {num2}/{den2}
              </h2>

              <div className="flex justify-center items-center gap-2">
                <input
                  type="number"
                  step="0.01"
                  className="border border-gray-300 rounded-lg px-3 py-2 w-32 text-center focus:ring-2 focus:ring-blue-400 outline-none"
                  placeholder="Your answer"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                />
                <button
                  onClick={checkAnswer}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Submit
                </button>
              </div>

              <div className="mt-6">
                <p className="text-lg font-medium">Score: <span className="text-blue-600 font-bold">{score}</span></p>
                <p className="text-sm text-gray-500">{correctCount} correct answers</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="gameOver"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <h2 className="text-3xl font-bold mb-4 text-green-600 flex justify-center items-center gap-2">
                <Trophy className="text-yellow-400" /> Game Over!
              </h2>
              <p className="text-lg mb-4">
                Final Score: <span className="font-bold text-blue-600">{score}</span>
              </p>

              <input
                type="text"
                placeholder="Enter your name"
                className="border border-gray-300 rounded-lg px-3 py-2 w-full text-center focus:ring-2 focus:ring-green-400 outline-none mb-3"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />

              <div className="flex justify-center gap-3">
                <button
                  onClick={saveScore}
                  className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg font-semibold shadow-md transition"
                >
                  Save Score
                </button>
                <button
                  onClick={restartGame}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-900 px-5 py-2 rounded-lg font-semibold shadow-md transition flex items-center gap-2"
                >
                  <RotateCcw size={18} /> Restart
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default FractionGame;
