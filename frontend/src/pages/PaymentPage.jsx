import React, { useContext, useState } from "react";
import { motion } from "framer-motion";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";

const PaymentPage = () => {
  const { cart, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);

  // Only premium games require payment
  const premiumGames = cart.filter((g) => g.premium);
  const total = premiumGames.reduce((sum, g) => sum + (g.price || 0), 0);

  const handleCheckout = async () => {
    if (!user?._id) return alert("Please login to proceed with payment.");
    if (premiumGames.length === 0) return alert("No premium games to checkout.");

    setLoading(true);
    try {
      const payload = {
        userId: user._id,
        games: premiumGames.map((g) => ({
          gameId: g._id,
          title: g.title,
          price: g.price || 5,
        })),
      };

      const { data } = await axios.post(
        "http://localhost:5000/api/payments/create-cart-checkout-session",
        payload,
        { headers: { "Content-Type": "application/json" } }
      );

      if (data?.url) {
        window.location.href = data.url; // Redirect to Stripe
      } else {
        alert("Failed to start checkout session.");
      }
    } catch (error) {
      console.error("Checkout error:", error);
      alert(error.response?.data?.message || "Checkout failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-16 px-6 md:px-12 my-10 bg-gradient-to-b from-white to-[#e6f9fc] min-h-screen">
      <motion.h2
        className="text-4xl font-extrabold text-center text-[#04aad2] mb-12"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Payment <span className="text-[#f7cd18]">Checkout</span>
      </motion.h2>

      {premiumGames.length === 0 ? (
        <motion.p
          className="max-w-3xl mx-auto text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          No premium games in your cart.
        </motion.p>
      ) : (
        <>
          {/* Premium Games List */}
          <motion.div
            className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {premiumGames.map((game, index) => {
              const imageUrl = game.image?.startsWith("http")
                ? game.image
                : `http://localhost:5000${game.image}`;

              return (
                <motion.div
                  key={game._id}
                  className="bg-white p-5 rounded-2xl shadow-lg flex items-center gap-4 hover:shadow-2xl transition"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <img
                    src={imageUrl}
                    alt={game.title}
                    className="w-24 h-24 rounded-lg object-cover"
                    onError={(e) => (e.target.src = "/fallback-game.jpg")}
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-800 truncate">{game.title}</h3>
                    <p className="text-gray-600 mt-1">{game.category}</p>
                  </div>
                  <p className="text-xl font-bold text-[#04aad2]">${game.price || 5}</p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Total & Checkout */}
          <motion.div
            className="max-w-4xl mx-auto bg-white p-6 rounded-2xl shadow-lg flex justify-between items-center hover:shadow-2xl transition-all"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-xl font-bold text-gray-700">Total:</p>
            <div className="flex gap-4 items-center">
              <p className="text-2xl font-extrabold text-[#04aad2]">${total}</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-[#04aad2] to-[#0395b8] text-white font-bold rounded-full shadow-md hover:from-[#0395b8] hover:to-[#0285a1] transition"
                onClick={handleCheckout}
                disabled={loading}
              >
                {loading ? "Processing..." : "Checkout"}
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </section>
  );
};

export default PaymentPage;
