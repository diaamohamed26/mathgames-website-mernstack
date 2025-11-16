import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import GameCard from "./GameCard";

const TopSellersSection = () => {
  const [topSellers, setTopSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTopSellers = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/games/top-sellers");

        if (!Array.isArray(res.data)) {
          throw new Error("Invalid response format");
        }

        setTopSellers(res.data);
      } catch (err) {
        console.error("Error fetching top sellers:", err);
        setError("Failed to load top sellers.");
      } finally {
        setLoading(false);
      }
    };

    fetchTopSellers();
  }, []);

  if (loading)
    return <p className="text-center mt-10 text-lg font-medium">Loading top sellers...</p>;

  if (error)
    return <p className="text-center mt-10 text-red-600 font-semibold">{error}</p>;

  if (topSellers.length === 0)
    return <p className="text-center mt-10 text-gray-600">No top sellers found.</p>;

  return (
    <section className="relative bg-gradient-to-b from-white to-[#e6f9fc] py-20 px-6 md:px-12 overflow-hidden">
      <motion.h2
        className="text-4xl font-extrabold text-center text-[#04aad2] mb-12"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Top <span className="text-[#f7cd18]">Sellers</span>
      </motion.h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {topSellers.map((game, index) => (
          <motion.div
            key={game._id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            viewport={{ once: true }}
          >
            <GameCard game={game} />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TopSellersSection;
