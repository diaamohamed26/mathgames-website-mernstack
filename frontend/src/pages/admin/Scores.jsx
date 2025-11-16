import React, { useEffect, useState } from "react";
import axios from "axios";
import { Trophy, Users, Star, Trash2 } from "lucide-react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, XAxis, YAxis, Legend, Bar } from "recharts";

const AdminScoresDashboard = () => {
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch scores
  useEffect(() => {
    const fetchScores = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/scores");
        setScores(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch scores");
      } finally {
        setLoading(false);
      }
    };
    fetchScores();
  }, []);

  if (loading) return <p className="text-center mt-20 text-gray-500">Loading Scores...</p>;
  if (error) return <p className="text-center mt-20 text-red-500">{error}</p>;

  // Stats
  const totalScores = scores.length;
  const highestScore = scores.length ? Math.max(...scores.map(s => s.score)) : 0;
  const averageScore = scores.length ? (scores.reduce((a, b) => a + b.score, 0) / scores.length).toFixed(2) : 0;
  const totalPlayers = scores.filter(s => s.user).length;

  const statItems = [
    { title: "Total Scores", value: totalScores, color: "from-[#04aad2] to-[#f7cd18]", icon: <Trophy size={30}/> },
    { title: "Highest Score", value: highestScore, color: "from-[#04aad2] to-[#f7cd18]", icon: <Star size={30}/> },
    { title: "Average Score", value: averageScore, color: "from-[#04aad2] to-[#f7cd18]", icon: <Star size={30}/> },
    { title: "Total Players", value: totalPlayers, color: "from-[#04aad2] to-[#f7cd18]", icon: <Users size={30}/> },
  ];

  // Top 10 scores
  const topScores = [...scores].sort((a,b) => b.score - a.score).slice(0,10);

  // Pie chart data
  const pieData = [
    { name: "Registered Players", value: totalPlayers },
    { name: "Guests", value: totalScores - totalPlayers },
  ];
  const pieColors = ["#04aad2", "#f7cd18"];

  // Bar chart data for top 10
  const barData = topScores.map(s => ({ name: s.user?.name || "Guest", score: s.score }));

  // Delete score
  const handleDelete = async (id) => {
    if(!window.confirm("Delete this score?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/admin/scores/${id}`);
      setScores(prev => prev.filter(s => s._id !== id));
    } catch(err) {
      console.error(err);
      alert("Failed to delete score");
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {statItems.map(item => (
          <div
            key={item.title}
            className={`bg-gradient-to-r ${item.color} text-white shadow-lg rounded-xl p-6 flex flex-col justify-between transform hover:scale-105 transition-transform`}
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
        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-4">Players vs Guests</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                {pieData.map((entry,index) => <Cell key={index} fill={pieColors[index % pieColors.length]}/>)}
              </Pie>
              <Tooltip/>
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-4">Top 10 Scores</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}>
              <XAxis dataKey="name"/>
              <YAxis/>
              <Tooltip/>
              <Legend/>
              <Bar dataKey="score" fill="#04aad2" barSize={40}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Scores Table */}
      <div className="bg-white shadow rounded-xl p-6">
        <h3 className="text-lg font-semibold mb-4">Top 10 Scores</h3>
        <table className="w-full text-left">
          <thead className="bg-gray-200 text-gray-700 uppercase text-sm">
            <tr>
              <th className="px-6 py-3">#</th>
              <th className="px-6 py-3">Player</th>
              <th className="px-6 py-3">Score</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {topScores.map((s,index) => (
              <tr key={s._id} className="border-b border-gray-200">
                <td className="px-6 py-3">{index+1}</td>
                <td className="px-6 py-3">{s.user?.name || "Guest"}</td>
                <td className="px-6 py-3">{s.score}</td>
                <td className="px-6 py-3">{new Date(s.createdAt).toLocaleDateString()}</td>
                <td className="px-6 py-3 flex space-x-2">
                  <button
                    onClick={()=>handleDelete(s._id)}
                    className="bg-red-500 p-1 rounded hover:bg-red-600 transition"
                  >
                    <Trash2 size={18}/>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminScoresDashboard;
