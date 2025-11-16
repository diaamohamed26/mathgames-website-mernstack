import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, UserCircle, LogOut, Home } from "lucide-react";
import { AuthContext } from "../../context/AuthContext";

const Topbar = ({ toggleSidebar }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const goToHomepage = () => {
    window.location.href = "/"; // Navigate to the public homepage
  };

  return (
    <header className="bg-white shadow-md py-4 px-6 flex justify-between items-center sticky top-0 z-50">
      {/* Left: Sidebar toggle + Logo */}
      <div className="flex items-center">
        <button
          onClick={toggleSidebar}
          className="mr-4 md:hidden p-2 rounded hover:bg-[#04aad2]/20 transition"
        >
          <Menu size={24} className="text-[#04aad2]" />
        </button>
        <span className="text-xl font-bold text-[#04aad2] tracking-wide">
          MathGames Admin
        </span>
      </div>

      {/* Right: Homepage link + User Info + Logout */}
      <div className="flex items-center space-x-4">
        {/* Homepage Link */}
        <button
          onClick={goToHomepage}
          className="flex items-center gap-1 bg-[#f7cd18] hover:bg-[#04aad2] text-black hover:text-white px-3 py-1 rounded-lg font-medium transition"
        >
          <Home size={18} />
          Home
        </button>

        {/* User Info */}
        <div className="flex items-center gap-2">
          <UserCircle size={28} className="text-[#04aad2]" />
          <span className="font-medium text-gray-700">{user?.username || "Admin"}</span>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-[#04aad2] hover:bg-[#f7cd18] text-white hover:text-black px-4 py-2 rounded-lg font-semibold transition"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </header>
  );
};

export default Topbar;
