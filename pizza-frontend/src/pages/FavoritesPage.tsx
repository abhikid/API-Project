import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const BACKEND_BASE = 'http://localhost:4000';

type Favorite = {
  _id: string;
  pizzaId: number | string;
  name: string;
  pizzeria: string;
  available: boolean;
};

const FavoritesPage = () => {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);

  const loadFavorites = async () => {
    try {
      const res = await axios.get(`${BACKEND_BASE}/api/favorites`);
      setFavorites(res.data);
    } catch (err) {
      console.error('Error loading favorites:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  const removeFavorite = async (id: string) => {
    try {
      await axios.delete(`${BACKEND_BASE}/api/favorites/${id}`);
      loadFavorites();
    } catch (err) {
      console.error('Error removing favorite:', err);
    }
  };

  if (loading) return <p>Loading favorites...</p>;

  return (
    <section>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Your Favorites ❤️</h1>
        <Link to="/" className="text-yellow-400 hover:text-yellow-300 text-sm">
          ← Back to Browse
        </Link>
      </div>

      {favorites.length === 0 && (
        <div className="text-center py-12">
          <p className="text-slate-400 mb-4">No favorites added yet.</p>
          <Link
            to="/"
            className="px-4 py-2 bg-yellow-400 text-slate-900 rounded-lg hover:bg-yellow-300 inline-block"
          >
            Find some pizzas!
          </Link>
        </div>
      )}

      <div className="space-y-4">
        {favorites.map((fav) => (
          <div
            key={fav._id}
            className="border border-slate-800 bg-slate-900 p-4 rounded-xl flex justify-between items-center hover:border-slate-700 transition"
          >
            <div>
              <h2 className="font-semibold text-lg">{fav.name}</h2>
              <p className="text-sm text-slate-400">
                {fav.available ? '✅ Open' : '❌ Closed'}
              </p>
            </div>
            <button
              onClick={() => removeFavorite(fav._id)}
              className="px-4 py-2 bg-red-500/20 text-red-300 rounded-lg hover:bg-red-500/30 transition"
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