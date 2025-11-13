import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import type { Pizza } from '../components/PizzaCard';

const BACKEND_BASE = 'http://localhost:4000';

const PizzaDetailsPage = () => {
  const { id } = useParams();
  const [pizza, setPizza] = useState<Pizza | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPizza = async () => {
      try {
        // Fetch all pizzas and find the one with matching ID
        const res = await axios.get(`${BACKEND_BASE}/pizzas`);
        const found = res.data.pizzas.find((p: Pizza) => String(p.id) === id);
        setPizza(found || null);
      } catch (err) {
        console.error('Error fetching pizza:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPizza();
  }, [id]);

  const saveFavorite = async () => {
    if (!pizza) return;
    try {
      await axios.post(`${BACKEND_BASE}/api/favorites`, {
        pizzaId: pizza.id,
        name: pizza.name,
        pizzeria: pizza.pizzeria,
        available: pizza.available,
      });
      setMsg('Added to favorites! ❤️');
      setTimeout(() => setMsg(null), 3000);
    } catch (err: any) {
      if (err.response?.status === 409) {
        setMsg('Already in favorites');
      } else {
        setMsg('Error saving favorite');
      }
      setTimeout(() => setMsg(null), 3000);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!pizza) return <p>Pizza not found 😢</p>;

  return (
    <section className="space-y-6">
      <Link to="/" className="text-yellow-400 hover:text-yellow-300 text-sm">
        ← Back to Browse
      </Link>

      {pizza.image && (
        <img
          src={pizza.image}
          alt={pizza.name}
          className="w-full h-64 object-cover rounded-xl"
        />
      )}

      <div className="space-y-4">
        <h1 className="text-3xl font-bold">{pizza.name}</h1>
        
        <div className="flex items-center gap-3">
          <span
            className={`text-xs px-3 py-1 rounded-full ${
              pizza.available ? 'bg-green-700/40 text-green-200' : 'bg-red-700/40 text-red-200'
            }`}
          >
            {pizza.available ? 'Open' : 'Closed'}
          </span>
          {pizza.rating && (
            <span className="text-yellow-400">⭐ {pizza.rating}</span>
          )}
          {pizza.price && (
            <span className="text-slate-300">{pizza.price}</span>
          )}
        </div>

        {pizza.address && (
          <p className="text-slate-300">
            📍 {pizza.address}
          </p>
        )}

        {pizza.phone && (
          <p className="text-slate-300">
            📞 {pizza.phone}
          </p>
        )}

        <div className="flex gap-3">
          <button
            onClick={saveFavorite}
            className="px-6 py-3 bg-yellow-400 text-slate-900 rounded-lg font-semibold hover:bg-yellow-300 transition"
          >
            Add to Favorites ❤️
          </button>

          {pizza.url && (
            <a
              href={pizza.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-slate-800 text-slate-100 rounded-lg font-semibold hover:bg-slate-700 transition"
            >
              View on Yelp →
            </a>
          )}
        </div>

        {msg && (
          <div className="px-4 py-3 bg-slate-800 rounded-lg border border-slate-700">
            <p className="text-sm text-slate-200">{msg}</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default PizzaDetailsPage;