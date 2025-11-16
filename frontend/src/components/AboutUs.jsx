import React from "react";
import { motion } from "framer-motion";
import { Gamepad2, Brain, Users } from "lucide-react";
import aboutImg from "../assets/photos/about.png"; // 🖼️ replace with your image

const AboutSection = () => {
  return (
    <section
      id="about"
      className="relative bg-white py-20 px-6 md:px-12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* 🔹 Left Image */}
        <motion.div
          className="md:w-1/2 flex justify-center"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <img
            src={aboutImg}
            alt="About MathGames"
            className="w-80 sm:w-96 md:w-[420px] lg:w-[480px] drop-shadow-2xl"
          />
        </motion.div>

        {/* 🔹 Right Content */}
        <motion.div
          className="md:w-1/2 space-y-6"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-extrabold text-[#04aad2]">
            About <span className="text-[#f7cd18]">MathGames</span>
          </h2>

          <p className="text-gray-700 leading-relaxed">
            MathGames is an interactive learning platform that makes mathematics
            fun and engaging for kids. Through exciting challenges, puzzles, and
            mini-games, we help children strengthen their problem-solving skills
            and build confidence — one level at a time!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-[#04aad2]/10 p-4 rounded-2xl text-center shadow-md hover:shadow-lg transition"
            >
              <Gamepad2 size={36} className="mx-auto text-[#04aad2]" />
              <h3 className="font-semibold mt-2">Interactive Games</h3>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-[#f7cd18]/10 p-4 rounded-2xl text-center shadow-md hover:shadow-lg transition"
            >
              <Brain size={36} className="mx-auto text-[#f7cd18]" />
              <h3 className="font-semibold mt-2">Boost Brain Power</h3>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-[#04aad2]/10 p-4 rounded-2xl text-center shadow-md hover:shadow-lg transition"
            >
              <Users size={36} className="mx-auto text-[#04aad2]" />
              <h3 className="font-semibold mt-2">Fun for Everyone</h3>
            </motion.div>
          </div>

          <motion.a
            href="#games"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-[#04aad2] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#0390b8] transition"
          >
            Explore Games
          </motion.a>
        </motion.div>
      </div>

      {/* 🔹 Decorative Background */}
      <motion.div
        className="absolute top-0 left-0 w-48 h-48 bg-[#04aad2]/10 rounded-full blur-3xl -z-10"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-64 h-64 bg-[#f7cd18]/10 rounded-full blur-3xl -z-10"
        animate={{ scale: [1.1, 1.3, 1.1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
    </section>
  );
};

export default AboutSection;
