// routes/paymentRoutes.js
import express from "express";
import Stripe from "stripe";
import dotenv from "dotenv";
import Game from "../models/Game.js";

dotenv.config();

const router = express.Router();

// -------------------- Stripe Initialization --------------------
if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error(
    "⚠️ STRIPE_SECRET_KEY is missing in your .env file. Add your Stripe secret key!"
  );
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2022-11-15",
});

// -------------------- CLIENT_URL Validation --------------------
const clientUrl = process.env.CLIENT_URL;
if (!clientUrl || !/^https?:\/\//.test(clientUrl)) {
  throw new Error(
    "⚠️ CLIENT_URL is missing or invalid in your .env file. Must include http:// or https://"
  );
}

// -------------------- Single Game Checkout --------------------
router.post("/create-checkout-session", async (req, res) => {
  try {
    const { userId, gameId, gameTitle, amount } = req.body;

    if (!userId || !gameId || !gameTitle) {
      return res
        .status(400)
        .json({ message: "Missing required fields: userId, gameId, or gameTitle" });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: { name: gameTitle },
            unit_amount: Math.round((amount || 5) * 100), // default $5
          },
          quantity: 1,
        },
      ],
      success_url: `${clientUrl}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${clientUrl}/games`,
      metadata: {
        userId,
        gameId,
      },
    });

    res.status(200).json({ url: session.url });
  } catch (error) {
    console.error("Single game checkout error:", error);
    res.status(500).json({ message: "Failed to create checkout session" });
  }
});

// -------------------- Cart Checkout (Multiple Games) --------------------
router.post("/create-cart-checkout-session", async (req, res) => {
  try {
    const { userId, games } = req.body; // games: [{ gameId, title, price }]

    if (!userId || !Array.isArray(games) || games.length === 0) {
      return res
        .status(400)
        .json({ message: "Invalid request: userId or games missing" });
    }

    const line_items = games.map((game) => ({
      price_data: {
        currency: "usd",
        product_data: { name: game.title },
        unit_amount: Math.round((game.price || 5) * 100),
      },
      quantity: 1,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items,
      success_url: `${clientUrl}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${clientUrl}/cart`,
      metadata: {
        userId,
        gameIds: games.map((g) => g.gameId).join(","), // store purchased game IDs
      },
    });

    res.status(200).json({ url: session.url });
  } catch (error) {
    console.error("Cart checkout error:", error);
    res.status(500).json({ message: "Failed to create cart checkout session" });
  }
});

export default router;
