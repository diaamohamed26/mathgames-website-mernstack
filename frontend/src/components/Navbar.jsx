import React, { useState, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Search,
  User,
  Menu,
  X,
  ShoppingCart,
  LogOut,
  LayoutDashboard,
  Trophy,
} from "lucide-react";
import logo from "../assets/photos/logo.png";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const cartCount = cart.length;

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Games", path: "/games" },
    { name: "Leaderboard", path: "/leaderboard" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const linkClasses = (isActive) =>
    `transition-colors ${isActive ? "text-[#f7cd18]" : "hover:text-[#f7cd18]"}`;

  const handleProfileClick = () => {
    if (user?.role === "admin") navigate("/admin/dashboard");
    else navigate("/profile");
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#04aad2] text-white shadow-lg z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <motion.div
          className="flex items-center space-x-2 cursor-pointer"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          onClick={() => navigate("/")}
        >
          <img src={logo} alt="Logo" className="w-10 h-10 object-contain" />
          <span className="text-xl font-bold">MathGames</span>
        </motion.div>

        {/* Desktop Nav Links */}
        <motion.ul className="hidden md:flex items-center space-x-6 font-semibold">
          {navLinks.map((item) => (
            <motion.li key={item.name} whileHover={{ scale: 1.1, color: "#f7cd18" }}>
              <NavLink to={item.path} className={({ isActive }) => linkClasses(isActive)}>
                {item.name === "Leaderboard" ? (
                  <span className="flex items-center space-x-1">
                    <Trophy size={18} />
                    <span>{item.name}</span>
                  </span>
                ) : (
                  item.name
                )}
              </NavLink>
            </motion.li>
          ))}

          {/* Cart */}
          <motion.li whileHover={{ scale: 1.1, color: "#f7cd18" }}>
            <NavLink to="/cart" className={({ isActive }) => linkClasses(isActive)}>
              <ShoppingCart size={18} className="inline mr-1" />
              Cart
              {cartCount > 0 && (
                <span className="ml-1 bg-[#f7cd18] text-[#0b1c2a] text-xs font-bold rounded-full px-2">
                  {cartCount}
                </span>
              )}
            </NavLink>
          </motion.li>

          {/* Admin Dashboard */}
          {user?.role === "admin" && (
            <motion.li whileHover={{ scale: 1.1, color: "#f7cd18" }}>
              <NavLink to="/admin/dashboard" className={({ isActive }) => linkClasses(isActive)}>
                <LayoutDashboard size={18} className="inline mr-1" />
                Admin Dashboard
              </NavLink>
            </motion.li>
          )}
        </motion.ul>

        {/* Desktop Controls */}
        <div className="hidden md:flex items-center space-x-4">
          <button
            onClick={() => setShowSearch(!showSearch)}
            className="p-2 rounded-full hover:bg-[#038fb3]/30 transition"
          >
            <Search size={22} />
          </button>

          {!user ? (
            <>
              <NavLink
                to="/login"
                className="flex items-center space-x-1 bg-[#f7cd18] text-[#0b1c2a] px-4 py-2 rounded-full font-semibold hover:bg-yellow-400 transition"
              >
                <User size={18} />
                <span>Login</span>
              </NavLink>
              <NavLink
                to="/register"
                className="flex items-center space-x-1 border border-white/50 px-4 py-2 rounded-full font-semibold hover:bg-white/20 transition"
              >
                <span>Register</span>
              </NavLink>
            </>
          ) : (
            <>
              <button
                onClick={handleProfileClick}
                className="flex items-center space-x-1 border border-white/50 px-4 py-2 rounded-full font-semibold hover:bg-white/20 transition"
              >
                <User size={18} />
                <span>{user.name}</span>
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-1 bg-red-500 px-4 py-2 rounded-full font-semibold hover:bg-red-600 transition"
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded-full hover:bg-[#038fb3]/30 transition"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Search Bar */}
      <AnimatePresence>
        {showSearch && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-[#f7cd18]/20 backdrop-blur-sm py-3"
          >
            <div className="max-w-3xl mx-auto px-6">
              <input
                type="text"
                placeholder="Search for games..."
                className="w-full border border-white/30 bg-white/20 placeholder-white text-white rounded-full px-5 py-2 focus:outline-none focus:ring-2 focus:ring-[#f7cd18] transition"
                autoFocus
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#04aad2] text-white shadow-inner overflow-hidden"
          >
            <ul className="flex flex-col items-center space-y-4 py-4 font-semibold">
              {navLinks.map((item) => (
                <motion.li
                  key={item.name}
                  whileHover={{ scale: 1.1, color: "#f7cd18" }}
                  onClick={() => setMenuOpen(false)}
                >
                  <NavLink to={item.path} className={({ isActive }) => linkClasses(isActive)}>
                    {item.name === "Leaderboard" ? (
                      <span className="flex items-center justify-center space-x-1">
                        <Trophy size={18} />
                        <span>{item.name}</span>
                      </span>
                    ) : (
                      item.name
                    )}
                  </NavLink>
                </motion.li>
              ))}

              {/* Cart */}
              <motion.li whileHover={{ scale: 1.1, color: "#f7cd18" }}>
                <NavLink
                  to="/cart"
                  className={({ isActive }) => linkClasses(isActive)}
                  onClick={() => setMenuOpen(false)}
                >
                  <ShoppingCart size={18} className="inline mr-1" />
                  Cart
                  {cartCount > 0 && (
                    <span className="ml-1 bg-[#f7cd18] text-[#0b1c2a] text-xs font-bold rounded-full px-2">
                      {cartCount}
                    </span>
                  )}
                </NavLink>
              </motion.li>

              {/* Admin Dashboard */}
              {user?.role === "admin" && (
                <motion.li whileHover={{ scale: 1.1, color: "#f7cd18" }}>
                  <NavLink
                    to="/admin/dashboard"
                    className={({ isActive }) => linkClasses(isActive)}
                    onClick={() => setMenuOpen(false)}
                  >
                    <LayoutDashboard size={18} className="inline mr-1" />
                    Admin Dashboard
                  </NavLink>
                </motion.li>
              )}

              {!user ? (
                <>
                  <NavLink
                    to="/login"
                    className="bg-[#f7cd18] text-[#0b1c2a] px-4 py-2 rounded-full font-semibold hover:bg-yellow-400 transition w-full text-center"
                    onClick={() => setMenuOpen(false)}
                  >
                    Login
                  </NavLink>
                  <NavLink
                    to="/register"
                    className="border border-white/50 px-4 py-2 rounded-full font-semibold hover:bg-white/20 transition w-full text-center"
                    onClick={() => setMenuOpen(false)}
                  >
                    Register
                  </NavLink>
                </>
              ) : (
                <>
                  <button
                    onClick={() => {
                      handleProfileClick();
                      setMenuOpen(false);
                    }}
                    className="border border-white/50 px-4 py-2 rounded-full font-semibold hover:bg-white/20 transition w-full"
                  >
                    {user.name}
                  </button>
                  <button
                    onClick={() => {
                      handleLogout();
                      setMenuOpen(false);
                    }}
                    className="bg-red-500 px-4 py-2 rounded-full font-semibold hover:bg-red-600 transition w-full"
                  >
                    Logout
                  </button>
                </>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
