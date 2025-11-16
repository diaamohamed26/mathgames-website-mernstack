import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import axios from "axios";
import { Gamepad, Trophy, Users, Star } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  XAxis,
  YAxis,
  Legend,
  Bar
} from "recharts";

const AdminDashboard = () => {
  const { token } = useContext(AuthContext);

  const [games, setGames] = useState([]);
  const [scores, setScores] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [gamesRes, scoresRes, usersRes] = await Promise.all([
          axios.get("http://localhost:5000/api/admingames", {
            headers: { Authorization: `Bearer ${token}` },
          }),

          axios.get("http://localhost:5000/api/admin/scores", {
            headers: { Authorization: `Bearer ${token}` },
          }),

          axios.get("http://localhost:5000/api/admin/users", {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        setGames(gamesRes.data.games || gamesRes.data || []);
        setScores(scoresRes.data.scores || scoresRes.data || []);
        setUsers(usersRes.data.users || usersRes.data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch admin data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token]);

  if (loading)
    return (
      <p className="text-center mt-20 text-gray-500">Loading dashboard...</p>
    );

  if (error)
    return <p className="text-center mt-20 text-red-500">{error}</p>;

  // ============================
  // Stats
  // ============================
  const stats = [
    { title: "Total Games", value: games.length, icon: <Gamepad size={30} /> },
    { title: "Total Scores", value: scores.length, icon: <Trophy size={30} /> },
    { title: "Total Users", value: users.length, icon: <Users size={30} /> },
    {
      title: "Featured Games",
      value: games.filter((g) => g.featured).length,
      icon: <Star size={30} />,
    },
  ];

  // ============================
  // Pie Chart Data
  // ============================
  const adminCount = users.filter((u) => u.role === "admin").length;
  const playerCount = users.filter((u) => u.role === "player").length;

  const userPieData = [
    { name: "Admins", value: adminCount },
    { name: "Players", value: playerCount },
  ];

  const pieColors = ["#04aad2", "#f7cd18"];

  // ============================
  // Bar Chart Data
  // ============================
  const barData = [
    { name: "Games", value: games.length },
    { name: "Scores", value: scores.length },
    { name: "Users", value: users.length },
  ];

  return (
    <div className="p-6 space-y-6">

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((item) => (
          <div
            key={item.title}
            className="bg-gradient-to-r from-[#04aad2] to-[#f7cd18] text-white
                       shadow-lg rounded-xl p-6 flex flex-col justify-between 
                       transform hover:scale-105 transition-transform"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium opacity-80">{item.title}</p>
              {item.icon}
            </div>
            <h2 className="text-4xl font-bold mt-4">{item.value}</h2>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Pie Chart */}
        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-4">Users Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={userPieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {userPieData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={pieColors[index % pieColors.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-4">
            Games vs Scores vs Users
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#04aad2" barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;