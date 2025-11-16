// seeder/gamesSeeder.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import slugify from "slugify";
import Game from "../models/Game.js";

dotenv.config();

// ------------------ Connect to MongoDB ------------------
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connected for seeding...");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  }
};

// ------------------ Game data ------------------
const games = [
  {
    title: "Math Runner",
    description: "Run and solve quick math problems to keep moving forward!",
    image: "/assets/games/math-runner.jpg",
    category: "Arithmetic",
    difficulty: "medium",
    link: "/games/math-runner",
    featured: true,
    topSeller: true,
    premium: true,
    players: 12000,
  },
  {
    title: "Number Ninja",
    description: "Slice the correct answers before time runs out.",
    image: "/assets/games/number-ninja.jpg",
    category: "Numbers",
    difficulty: "hard",
    link: "/games/number-ninja",
    featured: true,
    topSeller: true,
    premium: true,
    players: 10000,
  },
  {
    title: "Equation Quest",
    description: "Solve equations to unlock new levels and power-ups.",
    image: "/assets/games/equation-quest.jpg",
    category: "Algebra",
    difficulty: "medium",
    link: "/games/equation-quest",
    featured: true,
    topSeller: true,
    premium: true,
    players: 9000,
  },
  {
    title: "Shape Smashers",
    description: "Identify and smash shapes while learning geometry!",
    image: "/assets/games/shape-smashers.jpg",
    category: "Geometry",
    difficulty: "easy",
    link: "/games/shape-smashers",
    featured: true,
    topSeller: true,
    premium: true,
    players: 8000,
  },
  {
    title: "Brain Battle",
    description: "Compete against AI in fast-paced mental math challenges.",
    image: "/assets/games/brain-battle.jpg",
    category: "Logic",
    difficulty: "hard",
    link: "/games/brain-battle",
    featured: true,
    topSeller: false,
    premium: true,
    players: 7000,
  },
  {
    title: "Fraction Frenzy",
    description: "Match equivalent fractions and race against the clock.",
    image: "/assets/games/fraction-frenzy.jpg",
    category: "Fractions",
    difficulty: "medium",
    link: "/games/fraction-frenzy",
    featured: false,
    topSeller: false,
    premium: false,
    players: 6000,
  },
  {
    title: "Time Traveler",
    description: "Test your ability to read and set clocks in this fun time adventure.",
    image: "/assets/games/time-traveler.jpg",
    category: "Time",
    difficulty: "easy",
    link: "/games/time-traveler",
    featured: false,
    topSeller: true,
    premium: false,
    players: 5000,
  },
  {
    title: "Money Master",
    description: "Learn to count coins and bills to become a money master.",
    image: "/assets/games/money-master.jpg",
    category: "Money",
    difficulty: "easy",
    link: "/games/money-master",
    featured: false,
    topSeller: true,
    premium: false,
    players: 4000,
  },
  {
    title: "Division Dash",
    description: "Divide your way through the finish line in this fast-paced race!",
    image: "/assets/games/division-dash.jpg",
    category: "Division",
    difficulty: "medium",
    link: "/games/division-dash",
    featured: false,
    topSeller: true,
    premium: false,
    players: 3000,
  },
  {
    title: "Percentage Pro",
    description: "Solve tricky percentage problems before time runs out.",
    image: "/assets/games/percentage-pro.jpg",
    category: "Percentages",
    difficulty: "hard",
    link: "/games/percentage-pro",
    featured: false,
    topSeller: true,
    premium: false,
    players: 2000,
  },
];

// ------------------ Seed function ------------------
const seedGames = async () => {
  try {
    await Game.deleteMany(); // Remove existing games

    // Add slugs dynamically
    const gamesWithSlugs = games.map((game) => ({
      ...game,
      slug: slugify(game.title, { lower: true, strict: true }),
    }));

    await Game.insertMany(gamesWithSlugs); // Insert new games
    console.log("✅ Games seeded successfully!");
    process.exit();
  } catch (err) {
    console.error("❌ Seeding error:", err);
    process.exit(1);
  }
};

// ------------------ Run seeder ------------------
const runSeeder = async () => {
  await connectDB();
  await seedGames();
};

runSeeder();
