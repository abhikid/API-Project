import { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export interface Pizza {
  id: string | number;
  name: string;
  pizzeria: string;
  available: boolean;
  rating?: number;
  price?: string;
  image?: string;
  address?: string;
  phone?: string;
  url?: string;
}

type Props = {
  pizza: Pizza;
};

const BACKEND_BASE = 'http://localhost:4000';

const PizzaCard = ({ pizza }: Props) => {
  const [msg, setMsg] = useState<string | null>(null);

  const saveFavorite = async (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent Link navigation
    try {
      await axios.post(`${BACKEND_BASE}/api/favorites`, {
        pizzaId: pizza.id,
        name: pizza.name,
        pizzeria: pizza.pizzeria,
        available: pizza.available,
      });
      setMsg('Added! ❤️');
      setTimeout(() => setMsg(null), 2000);
    } catch (err: any) {
      if (err.response?.status === 409) {
        setMsg('Already saved');
      } else {
        setMsg('Error');
      }
      setTimeout(() => setMsg(null), 2000);
    }
  };

  return (
    <div className="border border-slate-800 rounded-xl p-4 bg-slate-900/70 flex flex-col gap-3 hover:border-slate-700 transition">
      {pizza.image && (
        <img
          src={pizza.image}
          alt={pizza.name}
          className="w-full h-40 object-cover rounded-lg"
        />
      )}
      
      <div className="flex justify-between items-start">
        <h3 className="text-lg font-semibold">{pizza.name}</h3>
        <span
          className={`text-xs px-2 py-1 rounded-full whitespace-nowrap ${
            pizza.available ? 'bg-green-700/40 text-green-200' : 'bg-red-700/40 text-red-200'
          }`}
        >
          {pizza.available ? 'Available' : 'Unavailable'}
        </span>
      </div>

      <div className="flex items-center gap-2 text-sm text-slate-300">
        {pizza.rating && <span>⭐ {pizza.rating}</span>}
        {pizza.price && <span>{pizza.price}</span>}
      </div>

      {pizza.address && (
        <p className="text-xs text-slate-400">📍 {pizza.address}</p>
      )}

      <div className="flex gap-2 mt-2">
        <Link
          to={`/pizza/${pizza.id}`}
          className="flex-1 text-center py-2 text-sm font-medium text-yellow-300 hover:text-yellow-200 border border-yellow-500/30 rounded-lg hover:bg-yellow-500/10 transition"
        >
          View details →
        </Link>
        <button
          onClick={saveFavorite}
          className="px-3 py-2 text-sm bg-slate-800 hover:bg-slate-700 rounded-lg transition"
          title="Add to favorites"
        >
          ❤️
        </button>
      </div>

      {msg && (
        <p className="text-xs text-center text-green-300">{msg}</p>
      )}
    </div>
  );
};

export default PizzaCard;