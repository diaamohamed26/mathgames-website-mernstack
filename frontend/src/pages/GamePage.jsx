import React, { useEffect, useState, useContext } from "react";
import { useParams, useLocation } from "react-router-dom";
import axios from "axios";
import MathRunner from "../components/MathRunner";
import { AuthContext } from "../context/AuthContext";

const GamePage = () => {
  const { id } = useParams();
  const location = useLocation();
  const { user, setUser } = useContext(AuthContext); // setUser to update purchased games
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hasAccess, setHasAccess] = useState(false);

  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const paymentSuccess = query.get("success") === "true";

    const fetchGame = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/games/${id}`);
        setGame(data);

        // Check access: purchased or free
        const access =
          !data.premium || user?.purchasedGames?.includes(data._id) || paymentSuccess;
        setHasAccess(access);

        // If payment just succeeded, update user purchasedGames
        if (paymentSuccess && user?._id) {
          await axios.post(`http://localhost:5000/api/users/purchase`, {
            userId: user._id,
            gameId: data._id,
          });

          // Update context to include purchased game
          setUser((prev) => ({
            ...prev,
            purchasedGames: [...(prev.purchasedGames || []), data._id],
          }));
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchGame();
  }, [id, location.search, user, setUser]);

  if (loading) return <p>Loading game...</p>;
  if (!game) return <p>Game not found</p>;

  return (
    <div className="p-5 text-center">
      <h1 className="text-3xl font-bold mb-3">{game.title}</h1>
      <p className="mb-5">{game.description}</p>

      {game.premium && !hasAccess ? (
        <div className="text-center p-10 border-2 border-yellow-500 rounded-xl bg-yellow-100">
          <h2 className="text-xl font-semibold mb-2">Premium Game</h2>
          <p>You must purchase this game to play.</p>
        </div>
      ) : (
        <MathRunner difficulty={game.difficulty || "easy"} />
      )}
    </div>
  );
};

export default GamePage;
