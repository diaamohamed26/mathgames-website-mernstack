import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import GameCard from "../components/GameCard";
import { CartContext } from "../context/CartContext";
import { motion } from "framer-motion";

const Games = () => {
  const { addToCart } = useContext(CartContext);
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchGames = async () => {
      setLoading(true);
      try {
        // Replace with backend API if needed
        const res = await axios.get("http://localhost:5000/api/games", {
          params: { category, difficulty, search },
        });
        setGames(res.data);
      } catch (err) {
        console.error("Error fetching games:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchGames();
  }, [category, difficulty, search]);

  return (
    <section className="py-16 px-6 md:px-12 my-10 bg-gradient-to-b from-white to-[#e6f9fc] min-h-screen">
      <motion.h2
        className="text-4xl font-extrabold text-center text-[#04aad2] mb-12"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        All <span className="text-[#f7cd18]">Games</span>
      </motion.h2>

      {/* Filters */}
      <motion.div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
        <input
          type="text"
          placeholder="Search by title..."
          className="px-4 py-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#04aad2] w-full sm:w-auto"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="Arithmetic">Arithmetic</option>
          <option value="Numbers">Numbers</option>
          <option value="Algebra">Algebra</option>
          <option value="Geometry">Geometry</option>
          <option value="Logic">Logic</option>
          <option value="Fractions">Fractions</option>
          <option value="Time">Time</option>
          <option value="Money">Money</option>
          <option value="Division">Division</option>
          <option value="Percentages">Percentages</option>
        </select>
        <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
          <option value="">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </motion.div>

      {/* Games Grid */}
      {loading ? (
        <p className="text-center text-gray-500 mt-10">Loading games...</p>
      ) : games.length === 0 ? (
        <p className="text-center text-gray-500 mt-10">No games found.</p>
      ) : (
        <motion.div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {games.map((game, index) => (
            <GameCard key={game.title} game={game} />
          ))}
        </motion.div>
      )}
    </section>
  );
};

export default Games;
