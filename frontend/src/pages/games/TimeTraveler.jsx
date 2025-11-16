import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";

const TimeTraveler = () => {
  const [hour, setHour] = useState(0);
  const [minute, setMinute] = useState(0);
  const [addMinutes, setAddMinutes] = useState(0);
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [username, setUsername] = useState("");
  const [gameOver, setGameOver] = useState(false);

  const generateProblem = () => {
    const h = Math.floor(Math.random() * 12) + 1; // 1–12 hours
    const m = Math.floor(Math.random() / 60 * 60); // 0–59 minutes
    const add = Math.floor(Math.random() * 120) + 1; // 1–120 minutes
    setHour(h);
    setMinute(m);
    setAddMinutes(add);
  };

  useEffect(() => { generateProblem(); }, []);

  useEffect(() => {
    if (timeLeft > 0 && !gameOver) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) setGameOver(true);
  }, [timeLeft, gameOver]);

  const checkAnswer = () => {
    const totalMinutes = (hour % 12) * 60 + minute + addMinutes;
    const correctHour = Math.floor(totalMinutes / 60) % 12 || 12;
    const correctMinute = totalMinutes % 60;
    const formattedAnswer = `${correctHour}:${correctMinute.toString().padStart(2, "0")}`;

    if (answer === formattedAnswer) setScore((s) => s + 1);
    setAnswer("");
    generateProblem();
  };

  const handleSaveScore = async () => {
    if (!username) return alert("Enter your name!");
    try {
      await axios.post("http://localhost:5000/api/scores", { username, score });
      alert("🎉 Score saved!");
    } catch {
      alert("Error saving score.");
    }
  };

  const restartGame = () => {
    setScore(0);
    setTimeLeft(60);
    setGameOver(false);
    generateProblem();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 text-white">
      <motion.h1 initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-5xl font-extrabold mb-6">
        ⏳ Time Traveler
      </motion.h1>

      {!gameOver ? (
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white/20 p-8 rounded-2xl shadow-lg text-center w-96">
          <h2 className="text-3xl font-bold mb-4">
            If it is {hour}:{minute.toString().padStart(2, "0")}, <br />
            what time will it be in {addMinutes} minutes?
          </h2>
          <input
            type="text"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && checkAnswer()}
            className="text-center w-full p-2 rounded-lg text-black text-xl mb-4 outline-none focus:ring-2 focus:ring-pink-400"
            placeholder="Format HH:MM"
          />
          <button onClick={checkAnswer} className="bg-gradient-to-r from-green-400 to-green-600 hover:scale-105 transition-transform px-6 py-2 rounded-full font-semibold">
            Submit ✅
          </button>

          <div className="mt-6 text-lg space-y-1">
            <p>⏳ Time Left: <span className="font-bold">{timeLeft}s</span></p>
            <p>🏆 Score: <span className="font-bold">{score}</span></p>
          </div>
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/20 p-8 rounded-2xl shadow-lg text-center w-96">
          <h2 className="text-3xl font-bold mb-3">Game Over 🎮</h2>
          <p className="text-xl mb-4">Your Score: {score}</p>

          <input type="text" placeholder="Enter your name" className="text-center w-full p-2 rounded-lg text-black mb-4 outline-none focus:ring-2 focus:ring-pink-400" value={username} onChange={(e) => setUsername(e.target.value)} />

          <button onClick={handleSaveScore} className="bg-gradient-to-r from-pink-400 to-pink-600 hover:scale-105 transition-transform px-6 py-2 rounded-full font-semibold text-white">
            Save Score 💾
          </button>

          <button onClick={restartGame} className="bg-gradient-to-r from-blue-400 to-blue-600 hover:scale-105 transition-transform px-6 py-2 rounded-full font-semibold text-white mt-4">
            Play Again 🔁
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default TimeTraveler;
