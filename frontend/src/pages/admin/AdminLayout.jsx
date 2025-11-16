import React, { useContext, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Folder,
  Gamepad,
  Users,
  BarChart2,
  LogOut,
  Menu,
} from "lucide-react";
import Topbar from "./Topbar";
import { AuthContext } from "../../context/AuthContext";

const AdminLayout = () => {
  const { logout } = useContext(AuthContext);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: <LayoutDashboard size={20} /> },
    { name: "Games", path: "/admin/dashboard/games", icon: <Gamepad size={20} /> },
    { name: "Scores", path: "/admin/dashboard/scores", icon: <BarChart2 size={20} /> },
    { name: "Users", path: "/admin/dashboard/users", icon: <Users size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`bg-gradient-to-b from-[#04aad2] via-[#04aad2]/80 to-[#f7cd18] text-white shadow-lg transition-all duration-300 ${
          sidebarOpen ? "w-64" : "w-20"
        } flex flex-col`}
      >
        {/* Logo & Toggle */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-white/20">
          {sidebarOpen && <span className="text-xl font-bold tracking-widest">MathGames</span>}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1 rounded hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Toggle Sidebar"
          >
            <Menu size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-2 py-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.name === "Dashboard"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? "bg-[#f7cd18] text-black font-semibold"
                    : "hover:bg-[#04aad2]/80 font-medium"
                }`
              }
            >
              {item.icon}
              {sidebarOpen && <span>{item.name}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Logout Button */}
        <button
          onClick={logout}
          className="flex items-center gap-2 px-4 py-3 mx-2 mb-4 mt-auto rounded-lg bg-[#f7cd18] text-black hover:bg-[#04aad2] transition font-semibold"
          aria-label="Logout"
        >
          <LogOut size={20} />
          {sidebarOpen && <span>Logout</span>}
        </button>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <Topbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        <main className="p-6 flex-1 overflow-auto bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
