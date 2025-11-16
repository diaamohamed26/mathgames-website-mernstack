import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";

// -------------------- Shared Components --------------------
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PrivateRoute from "./components/PrivateRoute";

// -------------------- Public & Player Pages --------------------
import Home from "./pages/Home";
import Games from "./pages/Games";
import Leaderboard from "./pages/Leaderboard"; // ✅ Leaderboard page
import Premium from "./pages/Premium";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";

// -------------------- Game Pages --------------------
import MathRunner from "./pages/games/MathRunner"; // ✅ Example game
import FractionFrenzy from "./pages/games/FractionFrenzy"; // ✅ Fraction Frenzy game
import NumberNinja from "./pages/games/NumberNinja"; // ✅ Number Ninja game
import DivisionDash from "./pages/games/DivisionDash";
import PercentagePro from "./pages/games/PercentagePro";
import MoneyMaster from "./pages/games/MoneyMaster";
import TimeTraveler from "./pages/games/TimeTraveler";
import ShapeSmashers from "./pages/games/ShapeSmashers";
import EquationQuest from "./pages/games/EquationQuest";

// -------------------- Admin Pages --------------------
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import Categories from "./pages/admin/Categories";
import Gamesadmin from "./pages/admin/Games";
import Scores from "./pages/admin/Scores";
import Users from "./pages/admin/Users";


// -------------------- 404 Page --------------------
const NotFound = () => (
  <div className="flex items-center justify-center h-screen">
    <h1 className="text-3xl font-bold text-red-600">404 - Page Not Found</h1>
  </div>
);

export default function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div className="relative flex flex-col min-h-screen bg-gray-50 overflow-hidden">
      {/* Navbar for public & player pages */}
      {!isAdminRoute && <Navbar />}

      {/* Main Content */}
      <main className="flex-1">
        <Routes>
          {/* -------------------- Public Routes -------------------- */}
          <Route path="/" element={<Home />} />
          <Route path="/games" element={<Games />} />
          <Route path="/leaderboard" element={<Leaderboard />} /> {/* ✅ Leaderboard */}
          <Route path="/premium" element={<Premium />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* -------------------- Game Routes -------------------- */}
          <Route path="/games/math-runner" element={<MathRunner />} />
          <Route path="/games/fraction-frenzy" element={<FractionFrenzy />} />
          <Route path="/games/number-ninja" element={<NumberNinja />} /> {/* ✅ Number Ninja */}
          <Route path="/games/division-dash" element={<DivisionDash />} />
          <Route path="/games/percentage-pro" element={<PercentagePro />} />
          <Route path="/games/money-master" element={<MoneyMaster />} />
          <Route path="/games/time-traveler" element={<TimeTraveler />} />
          <Route path="/games/shape-smashers" element={<ShapeSmashers />} />
          <Route path="/games/equation-quest" element={<EquationQuest />} />
          {/* -------------------- Protected Player Routes -------------------- */}
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            }
          />

          {/* -------------------- Admin Routes -------------------- */}
          <Route
            path="/admin/dashboard/*"
            element={
              <PrivateRoute adminOnly>
                <AdminLayout />
              </PrivateRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="categories" element={<Categories />} />
            <Route path="games" element={<Gamesadmin />} />
            <Route path="scores" element={<Scores />} />
            <Route path="users" element={<Users />} />
          </Route>

          {/* -------------------- 404 Not Found -------------------- */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Footer for public & player pages */}
      {!isAdminRoute && <Footer />}
    </div>
  );
}
