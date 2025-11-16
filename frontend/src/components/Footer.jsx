import React from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import logo from "../assets/photos/logo.png";

const Footer = () => {
  return (
    <footer className="relative bg-[#04aad2] text-white py-12 px-6 md:px-16 overflow-hidden">
      {/* 🔹 Floating Background Effects */}
      <motion.div
        className="absolute top-0 left-0 w-64 h-64 bg-[#f7cd18]/20 rounded-full blur-3xl -z-10"
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-72 h-72 bg-[#f7cd18]/10 rounded-full blur-3xl -z-10"
        animate={{ scale: [1.1, 1.4, 1.1], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 9, repeat: Infinity }}
      />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
        {/* 🔹 Logo & About */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center md:justify-start space-x-2 mb-4">
            <img src={logo} alt="Logo" className="w-10 h-10 object-contain" />
            <h2 className="text-2xl font-bold text-white">MathGames</h2>
          </div>
          <p className="text-white/80 max-w-sm mx-auto md:mx-0">
            Fun and interactive math learning games for all ages. Boost your
            brain power while having fun!
          </p>
        </motion.div>

        {/* 🔹 Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-lg font-semibold mb-4 text-[#f7cd18]">
            Quick Links
          </h3>
          <ul className="space-y-2 text-white/80">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `transition-colors hover:text-[#f7cd18] ${
                    isActive ? "text-[#f7cd18]" : ""
                  }`
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/games"
                className={({ isActive }) =>
                  `transition-colors hover:text-[#f7cd18] ${
                    isActive ? "text-[#f7cd18]" : ""
                  }`
                }
              >
                Games
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `transition-colors hover:text-[#f7cd18] ${
                    isActive ? "text-[#f7cd18]" : ""
                  }`
                }
              >
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `transition-colors hover:text-[#f7cd18] ${
                    isActive ? "text-[#f7cd18]" : ""
                  }`
                }
              >
                Contact
              </NavLink>
            </li>
          </ul>
        </motion.div>

        {/* 🔹 Social Media */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-lg font-semibold mb-4 text-[#f7cd18]">
            Follow Us
          </h3>
          <div className="flex justify-center md:justify-start space-x-5">
            <motion.a
              whileHover={{ scale: 1.2 }}
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f7cd18]"
            >
              <Facebook size={22} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2 }}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f7cd18]"
            >
              <Instagram size={22} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2 }}
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f7cd18]"
            >
              <Twitter size={22} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2 }}
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f7cd18]"
            >
              <Youtube size={22} />
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* 🔹 Copyright */}
      <div className="mt-10 border-t border-white/20 pt-6 text-center text-white/70 text-sm">
        © {new Date().getFullYear()} MathGames. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
