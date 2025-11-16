import React, { useContext, useState } from "react";
import { motion } from "framer-motion";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const { cart, removeFromCart, clearCart, getTotalPrice } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleCheckoutAll = async () => {
    if (!user?._id) return alert("Please login to proceed.");
    if (cart.length === 0) return alert("Your cart is empty.");

    setLoading(true);

    try {
      const payload = {
        userId: user._id,
        games: cart.map((g) => ({
          _id: g._id,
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
        window.location.href = data.url; // redirect to Stripe
      } else {
        alert("Failed to start checkout session.");
      }
    } catch (err) {
      console.error("Stripe checkout error:", err);
      alert(err.response?.data?.message || "Checkout failed.");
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
        Your <span className="text-[#f7cd18]">Cart</span>
      </motion.h2>

      {cart.length === 0 ? (
        <motion.p className="max-w-3xl mx-auto text-center text-gray-700 text-xl">
          Your cart is empty.
        </motion.p>
      ) : (
        <>
          {/* Cart Items */}
          <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {cart.map((game) => {
              const imageUrl = game.image?.startsWith("http")
                ? game.image
                : `http://localhost:5000${game.image}`;

              return (
                <motion.div
                  key={game._id}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all relative"
                >
                  <img
                    src={imageUrl}
                    alt={game.title}
                    className="w-full h-52 object-cover"
                    onError={(e) => (e.target.src = "/fallback-game.jpg")}
                  />
                  <div className="p-5 text-center">
                    <h3 className="text-xl font-bold text-gray-800 truncate">{game.title}</h3>
                    <p className="text-gray-500 mt-1">{game.category}</p>
                    <p className={`mt-2 font-semibold text-lg ${game.premium ? "text-gray-700" : "text-green-600"}`}>
                      {game.premium ? `$${game.price || 5}` : "Free"}
                    </p>
                    <div className="flex justify-center gap-3 mt-5 flex-wrap">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-5 py-2 bg-red-500 text-white rounded-full shadow-md hover:bg-red-600 transition"
                        onClick={() => removeFromCart(game._id)}
                      >
                        Remove
                      </motion.button>

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`px-5 py-2 rounded-full shadow-md font-semibold text-white ${
                          game.premium ? "bg-gray-400 cursor-not-allowed" : "bg-green-500 hover:bg-green-600"
                        }`}
                        onClick={() => !game.premium && navigate(`/games/${game._id}`)}
                        disabled={game.premium}
                      >
                        {game.premium ? "Premium" : "Play Now"}
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Checkout All Section */}
          <motion.div className="max-w-6xl mx-auto mt-10 bg-white p-6 rounded-2xl shadow-lg flex justify-between items-center hover:shadow-2xl transition-all">
            <p className="text-xl font-bold text-gray-700">Total:</p>
            <div className="flex gap-4 items-center">
              <p className="text-2xl font-extrabold text-[#04aad2]">${getTotalPrice()}</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-[#04aad2] to-[#0395b8] text-white font-bold rounded-full shadow-md hover:from-[#0395b8] hover:to-[#0285a1] transition"
                onClick={handleCheckoutAll}
                disabled={loading}
              >
                {loading ? "Processing..." : "Checkout All"}
              </motion.button>
            </div>
          </motion.div>

          {/* Clear Cart */}
          <div className="max-w-6xl mx-auto mt-6 text-center">
            <button onClick={clearCart} className="text-red-500 font-semibold hover:underline">
              Clear Cart
            </button>
          </div>
        </>
      )}
    </section>
  );
};

export default CartPage;
