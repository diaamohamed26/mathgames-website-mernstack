import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";

const shapes = ["Circle", "Square", "Triangle"];

const ShapeSmashers = ({ user }) => {
  const [shape, setShape] = useState("Circle");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [health, setHealth] = useState(3);
  const [timeLeft, setTimeLeft] = useState(60);
  const [gameOver, setGameOver] = useState(false);

  const generateProblem = () => {
    const s = shapes[Math.floor(Math.random() * shapes.length)];
    setShape(s);

    let a = Math.floor(Math.random() * 10) + 1;
    let b = Math.floor(Math.random() * 10) + 1;

    let q = "";
    switch (s) {
      case "Circle":
        q = `Area of circle with radius ${a}? (π≈3.14)`;
        setQuestion(q);
        setAnswer((Math.round(3.14 * a * a * 100) / 100).toString());
        break;
      case "Square":
        q = `Perimeter of square with side ${a}?`;
        setQuestion(q);
        setAnswer((4 * a).toString());
        break;
      case "Triangle":
        q = `Perimeter of triangle sides ${a}, ${b}, ${a}?`;
        setQuestion(q);
        setAnswer((a + b + a).toString());
        break;
      default:
        break;
    }
  };

  useEffect(() => { generateProblem(); }, []);

  useEffect(() => {
    if (timeLeft > 0 && !gameOver) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) setGameOver(true);
  }, [timeLeft, gameOver]);

  const checkAnswer = () => {
    if (answer === questionAnswer) {
      setScore((s) => s + 1);
    } else {
      setHealth((h) => h - 1);
      if (health - 1 <= 0) setGameOver(true);
    }
    generateProblem();
  };

  const handleSaveScore = async () => {
    if (!user || !user.premium) return alert("Premium access required");
    try {
      await axios.post("http://localhost:5000/api/scores", { username: user.username, score });
      alert("🎉 Score saved!");
    } catch {
      alert("Error saving score");
    }
  };

  const restartGame = () => {
    setScore(0);
    setHealth(3);
    setTimeLeft(60);
    setGameOver(false);
    generateProblem();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-700 via-purple-700 to-pink-700 text-white">
      <motion.h1 initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-5xl font-extrabold mb-6">
        🔨 Shape Smashers
      </motion.h1>

      {!gameOver ? (
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white/20 p-8 rounded-2xl shadow-lg text-center w-96">
          <h2 className="text-3xl font-bold mb-4">{question}</h2>
          <input
            type="text"
            onChange={(e) => setAnswer(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && checkAnswer()}
            className="text-center w-full p-2 rounded-lg text-black text-xl mb-4 outline-none focus:ring-2 focus:ring-yellow-400"
            placeholder="Type your answer..."
          />
          <button onClick={checkAnswer} className="bg-gradient-to-r from-green-400 to-green-600 hover:scale-105 transition-transform px-6 py-2 rounded-full font-semibold">
            Smash! 💥
          </button>

          <div className="mt-6 text-lg space-y-1">
            <p>⏳ Time Left: <span className="font-bold">{timeLeft}s</span></p>
            <p>❤️ Health: <span className="font-bold">{health}</span></p>
            <p>🏆 Score: <span className="font-bold">{score}</span></p>
          </div>
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/20 p-8 rounded-2xl shadow-lg text-center w-96">
          <h2 className="text-3xl font-bold mb-3">Game Over 🎮</h2>
          <p className="text-xl mb-4">Your Score: {score}</p>

          <button onClick={handleSaveScore} className="bg-gradient-to-r from-pink-400 to-pink-600 hover:scale-105 transition-transform px-6 py-2 rounded-full font-semibold text-white mb-3">
            Save Score 💾
          </button>

          <button onClick={restartGame} className="bg-gradient-to-r from-blue-400 to-blue-600 hover:scale-105 transition-transform px-6 py-2 rounded-full font-semibold text-white">
            Play Again 🔁
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default ShapeSmashers;
