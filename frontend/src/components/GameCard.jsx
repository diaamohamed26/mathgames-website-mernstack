import React, { useContext, useState } from "react";
import { motion } from "framer-motion";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const GameCard = ({ game }) => {
  const { user } = useContext(AuthContext);
  const { addToCart, cart } = useContext(CartContext);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const isInCart = cart.some((g) => g._id === game._id);
  const hasPurchased = user?.purchasedGames?.includes(game._id);

  const handlePlayNow = () => {
    if (!user?._id) return alert("Please log in to play this game.");
    navigate(game.link); // ✅ Redirect to the game's link
  };

  const handlePayNow = async () => {
    if (!user?._id) return alert("You must be logged in to buy premium games.");
    setLoading(true);

    try {
      const payload = {
        userId: user._id,
        gameId: game._id,
        amount: game.price || 5,
        gameTitle: game.title,
      };

      const { data } = await axios.post(
        "http://localhost:5000/api/payments/create-checkout-session",
        payload
      );

      if (data?.url) window.location.href = data.url;
      else alert("Failed to start checkout session.");
    } catch (error) {
      console.error("Checkout error:", error);
      alert(error.response?.data?.message || "Checkout failed.");
    } finally {
      setLoading(false);
    }
  };

  const imageUrl = game.image?.startsWith("http")
    ? game.image
    : `http://localhost:5000${game.image || "/images/default-game.jpg"}`;

  return (
    <motion.div
      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2 relative"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      {game.premium && (
        <div className="absolute top-3 left-3 bg-yellow-400 text-black font-bold px-3 py-1 rounded-full shadow-md z-10">
          Premium
        </div>
      )}

      <img
        src={imageUrl}
        alt={game.title}
        className="w-full h-60 object-cover rounded-t-2xl"
        onError={(e) => (e.target.src = "/fallback-game.jpg")}
      />

      <div className="p-5 text-center">
        <h3 className="text-xl font-bold text-gray-800 truncate">{game.title}</h3>
        <p className="text-gray-500 text-sm mt-1 capitalize">{game.category || "Math Game"}</p>
        <p className={`mt-2 font-semibold text-lg ${game.premium ? "text-gray-700" : "text-green-600"}`}>
          {game.premium ? `$${game.price || 5}` : "Free"}
        </p>

        <div className="flex flex-col gap-3 mt-5">
          {!game.premium || hasPurchased ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 rounded-full font-semibold text-white bg-[#04aad2] hover:bg-[#0395b8] shadow-md transition"
              onClick={handlePlayNow}
            >
              Play Now
            </motion.button>
          ) : (
            <>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-2 rounded-full font-semibold text-white shadow-md transition ${
                  loading ? "bg-gray-400 cursor-not-allowed" : "bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700"
                }`}
                onClick={handlePayNow}
                disabled={loading}
              >
                {loading ? "Processing..." : "Pay Now"}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-2 rounded-full font-semibold text-white shadow-md transition ${
                  isInCart ? "bg-gray-400 cursor-not-allowed" : "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                }`}
                onClick={() => addToCart(game)}
                disabled={isInCart}
              >
                {isInCart ? "In Cart" : "Add to Cart"}
              </motion.button>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default GameCard;
