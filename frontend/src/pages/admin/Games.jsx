import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import axios from "axios";
import { Gamepad, Star, DollarSign, Award, Edit, Trash2 } from "lucide-react";

const AdminGamesDashboard = () => {
  const { token } = useContext(AuthContext);

  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [gameForm, setGameForm] = useState({
    title: "",
    slug: "",
    description: "",
    category: "",
    difficulty: "easy",
    link: "",
    featured: false,
    topSeller: false,
    premium: false,
    price: 4.99,
    image: null,
  });

  const [editingGameId, setEditingGameId] = useState(null);

  // Fetch games
  useEffect(() => {
    const fetchGames = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/admingames", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.data.success) setGames(res.data.games);
      } catch (err) {
        setError("Failed to fetch games");
      } finally {
        setLoading(false);
      }
    };
    fetchGames();
  }, [token]);

  // Stats calculations
  const stats = {
    total: games.length,
    featured: games.filter((g) => g.featured).length,
    topSeller: games.filter((g) => g.topSeller).length,
    premium: games.filter((g) => g.premium).length,
  };

  // Handle form change
  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === "checkbox") setGameForm((prev) => ({ ...prev, [name]: checked }));
    else if (type === "file") setGameForm((prev) => ({ ...prev, image: files[0] }));
    else setGameForm((prev) => ({ ...prev, [name]: value }));
  };

  // Submit form (Add/Edit)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      Object.entries(gameForm).forEach(([key, value]) => {
        if (value !== null) formData.append(key, value);
      });

      let res;
      if (editingGameId) {
        res = await axios.put(
          `http://localhost:5000/api/admingames/${editingGameId}`,
          formData,
          { headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" } }
        );
      } else {
        res = await axios.post(
          "http://localhost:5000/api/admingames",
          formData,
          { headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" } }
        );
      }

      if (res.data.success) {
        if (editingGameId) {
          setGames((prev) => prev.map((g) => (g._id === editingGameId ? res.data.game : g)));
        } else {
          setGames((prev) => [res.data.game, ...prev]);
        }
        setGameForm({
          title: "",
          slug: "",
          description: "",
          category: "",
          difficulty: "easy",
          link: "",
          featured: false,
          topSeller: false,
          premium: false,
          price: 4.99,
          image: null,
        });
        setEditingGameId(null);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to save game");
    }
  };

  // Edit game
  const handleEdit = (game) => {
    setEditingGameId(game._id);
    setGameForm({
      title: game.title,
      slug: game.slug,
      description: game.description,
      category: game.category,
      difficulty: game.difficulty,
      link: game.link,
      featured: game.featured,
      topSeller: game.topSeller,
      premium: game.premium,
      price: game.price,
      image: null,
    });
  };

  // Delete game
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this game?")) return;
    try {
      const res = await axios.delete(`http://localhost:5000/api/admingames/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) setGames((prev) => prev.filter((g) => g._id !== id));
    } catch (err) {
      console.error(err);
      setError("Failed to delete game");
    }
  };

  if (loading) return <p className="text-center mt-20 text-gray-500">Loading games...</p>;
  if (error) return <p className="text-center mt-20 text-red-500">{error}</p>;

  const statItems = [
    { title: "Total Games", value: stats.total, color: "from-[#04aad2] to-[#f7cd18]", icon: <Gamepad size={30} /> },
    { title: "Featured", value: stats.featured, color: "from-[#04aad2] to-[#f7cd18]", icon: <Star size={30} /> },
    { title: "Top Sellers", value: stats.topSeller, color: "from-[#04aad2] to-[#f7cd18]", icon: <Award size={30} /> },
    { title: "Premium", value: stats.premium, color: "from-[#04aad2] to-[#f7cd18]", icon: <DollarSign size={30} /> },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {statItems.map((item) => (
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

      {/* Add/Edit Form */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-6 rounded-xl shadow-lg"
      >
        <input type="text" name="title" placeholder="Title" value={gameForm.title} onChange={handleChange} className="border p-2 rounded" required />
        <input type="text" name="slug" placeholder="Slug" value={gameForm.slug} onChange={handleChange} className="border p-2 rounded" required />
        <textarea name="description" placeholder="Description" value={gameForm.description} onChange={handleChange} className="border p-2 rounded" />
        <input type="text" name="category" placeholder="Category" value={gameForm.category} onChange={handleChange} className="border p-2 rounded" />
        <select name="difficulty" value={gameForm.difficulty} onChange={handleChange} className="border p-2 rounded">
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
        <input type="text" name="link" placeholder="Game Link" value={gameForm.link} onChange={handleChange} className="border p-2 rounded" />
        <input type="file" name="image" onChange={handleChange} className="border p-2 rounded" />
        <input type="number" name="price" placeholder="Price" value={gameForm.price} onChange={handleChange} step="0.01" className="border p-2 rounded" />
        <div className="flex items-center space-x-4">
          <label className="flex items-center space-x-2">
            Featured
            <input type="checkbox" name="featured" checked={gameForm.featured} onChange={handleChange} />
          </label>
          <label className="flex items-center space-x-2">
            Top Seller
            <input type="checkbox" name="topSeller" checked={gameForm.topSeller} onChange={handleChange} />
          </label>
          <label className="flex items-center space-x-2">
            Premium
            <input type="checkbox" name="premium" checked={gameForm.premium} onChange={handleChange} />
          </label>
        </div>
        <button type="submit" className="bg-[#04aad2] hover:bg-[#f7cd18] text-white p-2 rounded col-span-1 md:col-span-2 transition">
          {editingGameId ? "Update Game" : "Add Game"}
        </button>
      </form>

      {/* Games Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {games.map((game) => (
          <div
            key={game._id}
            className="bg-gradient-to-r from-[#04aad2] to-[#f7cd18] text-white rounded-xl shadow-lg p-4 flex flex-col justify-between hover:scale-105 transform transition-transform"
          >
            <img
              src={game.image ? `http://localhost:5000${game.image}` : "/placeholder.jpg"}
              alt={game.title}
              className="w-full h-32 object-cover rounded mb-2"
            />
            <h3 className="text-lg font-bold">{game.title}</h3>
            <p>{game.category}</p>
            <p>{game.difficulty}</p>
            <p>${game.price}</p>
            <div className="flex justify-end mt-2 space-x-2">
              <button onClick={() => handleEdit(game)} className="bg-[#f7cd18] text-[#04aad2] p-1 rounded hover:opacity-80 transition">
                <Edit size={18} />
              </button>
              <button onClick={() => handleDelete(game._id)} className="bg-red-500 p-1 rounded hover:bg-red-600 transition">
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminGamesDashboard;
