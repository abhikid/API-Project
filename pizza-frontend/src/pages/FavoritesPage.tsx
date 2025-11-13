import { useEffect, useState } from 'react';
import axios from 'axios';

const BACKEND_BASE = 'http://localhost:4000';

type Favorite = {
  _id: string;
  pizzaId: number;
  name: string;
  pizzeria: string;
  available: boolean;
};

const FavoritesPage = () => {
  const [favorites, setFavorites] = useState<Favorite[]>([]);

  const loadFavorites = async () => {
    const res = await axios.get(`${BACKEND_BASE}/api/favorites`);
    setFavorites(res.data);
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  const removeFavorite = async (id: string) => {
    await axios.delete(`${BACKEND_BASE}/api/favorites/${id}`);
    loadFavorites();
  };

  return (
    <section>
      <h1 className="text-2xl font-bold mb-4">Your Favorites ❤️</h1>

      {favorites.length === 0 && <p>No favorites added yet.</p>}

      <div className="space-y-4">
        {favorites.map((fav) => (
          <div
            key={fav._id}
            className="border border-slate-800 bg-slate-900 p-4 rounded-xl flex justify-between"
          >
            <div>
              <h2 className="font-semibold">{fav.name}</h2>
              <p className="text-sm text-slate-300">{fav.pizzeria}</p>
            </div>
            <button
              onClick={() => removeFavorite(fav._id)}
              className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-400"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FavoritesPage;
