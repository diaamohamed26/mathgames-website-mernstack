import React, { useEffect, useState } from "react";
import api from "../utils/api"; // Axios instance with baseURL
import { motion } from "framer-motion";
import { Trophy, RefreshCw } from "lucide-react";

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchLeaderboard = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get("/scores/top");
      if (Array.isArray(res.data)) {
        setLeaderboard(res.data);
      } else {
        setLeaderboard([]);
      }
    } catch (err) {
      console.error("Error fetching leaderboard:", err);
      setError("⚠️ Failed to load leaderboard. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  // -------------------------------
  // Loading State
  // -------------------------------
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <motion.h2
          className="text-2xl font-semibold text-gray-600 animate-pulse"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ repeat: Infinity, duration: 1 }}
        >
          Loading Leaderboard...
        </motion.h2>
      </div>
    );
  }

  // -------------------------------
  // Error State
  // -------------------------------
  if (error) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen bg-gray-50 gap-4">
        <h2 className="text-2xl font-semibold text-red-500">{error}</h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={fetchLeaderboard}
          className="flex items-center gap-2 bg-yellow-400 text-gray-900 px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-yellow-300 transition"
        >
          <RefreshCw size={20} /> Retry
        </motion.button>
      </div>
    );
  }

  // -------------------------------
  // Main Content
  // -------------------------------
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4 md:px-6">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <h1 className="text-4xl font-bold mb-2 text-gray-800 flex justify-center items-center gap-2">
          <Trophy className="text-yellow-500 animate-bounce" size={32} /> Leaderboard
        </h1>
        <p className="text-gray-600">Top players with the highest scores!</p>
      </motion.div>

      {/* Leaderboard Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden"
      >
        <table className="w-full text-left">
          <thead className="bg-gray-200 text-gray-700 uppercase text-sm">
            <tr>
              <th className="px-6 py-3">Rank</th>
              <th className="px-6 py-3">Player</th>
              <th className="px-6 py-3">Score</th>
              <th className="px-6 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {leaderboard.length > 0 ? (
              leaderboard.map((player, index) => {
                const date = player.date || player.createdAt;
                const formattedDate = date
                  ? new Date(date).toLocaleDateString()
                  : "-";

                return (
                  <motion.tr
                    key={player._id || index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`border-b border-gray-200 ${
                      index === 0
                        ? "bg-yellow-100 font-bold"
                        : index === 1
                        ? "bg-gray-100 font-semibold"
                        : index === 2
                        ? "bg-amber-100 font-medium"
                        : "bg-white"
                    }`}
                  >
                    <td className="px-6 py-3">#{index + 1}</td>
                    <td className="px-6 py-3 capitalize">{player.username || "Guest"}</td>
                    <td className="px-6 py-3 font-semibold text-gray-800">{player.score ?? 0}</td>
                    <td className="px-6 py-3 text-gray-500">{formattedDate}</td>
                  </motion.tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="4" className="text-center py-6 text-gray-500">
                  No scores yet — be the first to play!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </motion.div>

      {/* Back Button */}
      <div className="text-center mt-10">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-yellow-300 transition"
          onClick={() => (window.location.href = "/")}
        >
          ⬅️ Back to Games
        </motion.button>
      </div>
    </div>
  );
};

export default Leaderboard;
