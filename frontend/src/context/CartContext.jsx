import React, { createContext, useState, useContext } from "react";
import { AuthContext } from "./AuthContext";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const { user } = useContext(AuthContext);

  // Add game to cart
  const addToCart = (game) => {
    if (!game) return;

    // Prevent adding already purchased premium games
    if (game.premium && user?.purchasedGames?.includes(game._id)) {
      alert("You already own this game!");
      return;
    }

    // Prevent duplicates
    setCart((prev) => {
      if (prev.some((g) => g._id === game._id)) return prev;
      return [...prev, game];
    });
  };

  // Remove game from cart
  const removeFromCart = (gameId) => {
    setCart((prev) => prev.filter((g) => g._id !== gameId));
  };

  // Clear the entire cart
  const clearCart = () => setCart([]);

  // Calculate total price of all games in cart
  const getTotalPrice = () => {
    return cart.reduce((sum, g) => sum + (g.price || 0), 0);
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart, getTotalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
};
