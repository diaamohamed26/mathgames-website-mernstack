import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";
import { Users, UserCheck, Shield, Trash2 } from "lucide-react";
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
  Bar,
} from "recharts";

const UsersAdminDashboard = () => {
  const { token } = useContext(AuthContext);

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ---------------- FETCH USERS ----------------
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/admin/users", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (Array.isArray(res.data.users)) setUsers(res.data.users);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch users");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [token]);

  if (loading)
    return <p className="text-center mt-20 text-gray-500">Loading users...</p>;

  if (error)
    return <p className="text-center mt-20 text-red-500">{error}</p>;

  // ---------------- STATS ----------------
  const totalUsers = users.length;
  const admins = users.filter((u) => u.role === "admin").length;
  const players = users.filter((u) => u.role === "player").length;

  const statCards = [
    { title: "Total Users", value: totalUsers, icon: <Users size={32} /> },
    { title: "Admins", value: admins, icon: <Shield size={32} /> },
    { title: "Players", value: players, icon: <UserCheck size={32} /> },
  ];

  // ---------------- PIE CHART ----------------
  const pieData = [
    { name: "Admins", value: admins },
    { name: "Players", value: players },
  ];
  const pieColors = ["#04aad2", "#f7cd18"];

  // ---------------- BAR CHART (recent users demo) ----------------
  const barData = users
    .filter((u) => u.name) // only users with a name
    .slice(0, 6)
    .map((u, idx) => ({
      name: u.name.split(" ")[0] || `User ${idx + 1}`,
      role: u.role === "admin" ? 20 : 10,
    }));

  // ---------------- DELETE USER ----------------
  const deleteUser = async (id) => {
    if (!id) return alert("Invalid user ID");
    if (!window.confirm("Delete this user?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/admin/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers((prev) => prev.filter((u) => u._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete user");
    }
  };

  // ---------------- CHANGE ROLE ----------------
  const changeRole = async (id, role) => {
    if (!id) return alert("Invalid user ID");
    try {
      const res = await axios.put(
        `http://localhost:5000/api/admin/users/${id}/role`,
        { role },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setUsers((prev) =>
        prev.map((u) => (u._id === id ? { ...u, role: res.data.role } : u))
      );
    } catch (err) {
      console.error(err);
      alert("Failed to update role");
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* ---------------- STATS CARDS ---------------- */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {statCards.map((card, idx) => (
          <div
            key={idx}
            className="bg-gradient-to-r from-[#04aad2] to-[#f7cd18] p-6 rounded-xl shadow text-white flex flex-col justify-between hover:scale-105 transition"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm opacity-80">{card.title}</p>
              {card.icon}
            </div>
            <h2 className="text-4xl font-bold mt-4">{card.value}</h2>
          </div>
        ))}
      </div>

      {/* ---------------- CHARTS ---------------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* PIE CHART */}
        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-4">User Roles Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {pieData.map((entry, index) => (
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

        {/* BAR CHART */}
        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-4">Recent User Activity</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="role" fill="#04aad2" barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ---------------- USERS TABLE ---------------- */}
      <div className="bg-white shadow rounded-xl p-6">
        <h3 className="text-lg font-semibold mb-4">Users List</h3>
        <table className="w-full text-left">
          <thead className="bg-gray-200 text-gray-700 uppercase text-sm">
            <tr>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Role</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, idx) => (
              <tr key={u._id || idx} className="border-b">
                <td className="px-6 py-3">{u.name || "Unknown"}</td>
                <td className="px-6 py-3">{u.email || "N/A"}</td>
                <td className="px-6 py-3">
                  <select
                    value={u.role || "player"}
                    className="border rounded px-2 py-1"
                    onChange={(e) =>
                      u._id && changeRole(u._id, e.target.value)
                    }
                  >
                    <option value="player">Player</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td className="px-6 py-3 flex space-x-2">
                  <button
                    onClick={() => u._id && deleteUser(u._id)}
                    className="bg-red-500 p-2 rounded hover:bg-red-600 text-white"
                  >
                    <Trash2 size={18} />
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

export default UsersAdminDashboard;
