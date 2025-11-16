import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import axios from "axios";
import GameCard from "./GameCard";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const FeaturedGamesSection = ({ onCheckout }) => {
  const [featuredGames, setFeaturedGames] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedGames = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/games/featured");
        setFeaturedGames(res.data);
      } catch (err) {
        console.error("Error fetching featured games:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeaturedGames();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading featured games...</p>;

  return (
    <section className="relative bg-gradient-to-b from-[#e6f9fc] to-white py-20 px-6 md:px-12 overflow-hidden">
      <motion.h2
        className="text-4xl font-extrabold text-center text-[#04aad2] mb-12"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Featured <span className="text-[#f7cd18]">Games</span>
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
        {featuredGames.map((game) => (
          <SwiperSlide key={game._id}>
            <GameCard game={game} onCheckout={onCheckout} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default FeaturedGamesSection;
