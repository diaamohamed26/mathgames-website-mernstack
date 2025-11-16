import React, { useEffect, useState, useContext } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import axios from "axios";
import GameCard from "../components/GameCard";
import { AuthContext } from "../context/AuthContext";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const PremiumGames = () => {
  const { user } = useContext(AuthContext);
  const [premiumGames, setPremiumGames] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPremiumGames = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/games/premium");
        // mark all premium games explicitly
        const updatedGames = data.map(game => ({ ...game, premium: true }));
        setPremiumGames(updatedGames);
      } catch (err) {
        console.error("Error fetching premium games:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPremiumGames();
  }, []);

  const handlePlayPremium = async (game) => {
    if (!user) {
      alert("You need to be logged in to purchase premium games.");
      return;
    }

    try {
      const payload = {
        userId: user._id,
        amount: game.price || 5,
        planName: game.title,
      };

      const { data } = await axios.post(
        "http://localhost:5000/api/payments/create-checkout-session",
        payload
      );

      if (data.url) window.location.href = data.url;
      else alert("Failed to start checkout session.");
    } catch (err) {
      console.error("Error starting checkout session:", err);
      alert("Failed to start checkout session.");
    }
  };

  if (loading) return <p className="text-center mt-10">Loading premium games...</p>;

  return (
    <section className="relative bg-gradient-to-b from-[#f9f3e6] to-white py-20 px-6 md:px-12 overflow-hidden">
      <motion.h2
        className="text-4xl font-extrabold text-center text-[#f04c4c] mb-12"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Premium <span className="text-[#f7cd18]">Games</span>
      </motion.h2>

      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
        className="max-w-7xl mx-auto"
      >
        {premiumGames.map((game) => (
          <SwiperSlide key={game._id}>
            <GameCard game={game} onPlayPremium={handlePlayPremium} />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Decorative floating elements */}
      <motion.div
        className="absolute top-10 left-10 w-56 h-56 bg-[#f04c4c]/10 rounded-full blur-3xl -z-10"
        animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-64 h-64 bg-[#f7cd18]/10 rounded-full blur-3xl -z-10"
        animate={{ scale: [1.2, 1.4, 1.2], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 7, repeat: Infinity }}
      />
    </section>
  );
};

export default PremiumGames;
