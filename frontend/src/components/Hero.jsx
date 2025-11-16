import React from "react";
import { motion } from "framer-motion";
import heroImg from "../assets/photos/hero.png"; // 🖼️ replace with your hero image

const HeroSection = () => {
  return (
    <section className="relative  bg-gradient-to-b from-[#04aad2] to-[#0390b8] text-white pt-24 md:pt-32 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        
        {/* 🔹 Left Content */}
        <motion.div
          className="text-center md:text-left space-y-6 md:w-1/2"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-[#f7cd18] to-white bg-clip-text text-transparent">
              Level Up Your Math Skills
            </span>
            <br />
            with Fun Learning Games 🎮
          </h1>

          <p className="text-lg text-white/90 max-w-md mx-auto md:mx-0">
            Challenge yourself with interactive math games designed to boost your brain power and make learning exciting!
          </p>

          <div className="flex justify-center md:justify-start gap-4 pt-2">
            <motion.a
              href="#games"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#f7cd18] text-[#0b1c2a] font-semibold px-6 py-3 rounded-full hover:bg-yellow-400 transition"
            >
              Play Now
            </motion.a>
            <motion.a
              href="#learn-more"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-[#f7cd18] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#f7cd18] hover:text-[#0b1c2a] transition"
            >
              Learn More
            </motion.a>
          </div>
        </motion.div>

        {/* 🔹 Right Image */}
        <motion.div
          className="mt-10 md:mt-0 md:w-1/2 flex justify-center relative"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.img
            src={heroImg}
            alt="Hero Illustration"
            className="w-80 sm:w-96 md:w-[420px] lg:w-[480px]"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Floating yellow circle accent */}
          <motion.div
            className="absolute -top-10 -right-10 w-28 h-28 bg-[#f7cd18]/30 rounded-full blur-2xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
        </motion.div>
      </div>

      {/* 🔹 Decorative Background Elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[120%] h-[200px] bg-[#f7cd18]/10 rounded-t-[100%]"
          animate={{ scaleX: [1, 1.05, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </section>
  );
};

export default HeroSection;
