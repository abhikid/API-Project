import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const STATUS_PIZZA_BASE = 'https://api.status.pizza';
const BACKEND_BASE = 'http://localhost:4000';

type PizzaDetails = {
  id: number;
  name: string;
  pizzeria: string;
  available: boolean;
};

const PizzaDetailsPage = () => {
  const { id } = useParams();
  const [pizza, setPizza] = useState<PizzaDetails | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    const fetchPizza = async () => {
      const res = await axios.get(`${STATUS_PIZZA_BASE}/pizzas/${id}`);
      setPizza(res.data);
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
      setMsg('Added to favorites!');
    } catch (err: any) {
      if (err.response?.status === 409) {
        setMsg('Already in favorites');
      } else {
        setMsg('Error saving favorite');
      }
    }
  };

  if (!pizza) return <p>Loading...</p>;

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">{pizza.name}</h1>
      <p className="text-slate-300">Pizzeria: {pizza.pizzeria}</p>
      <p className="text-sm">
        Status:{' '}
        {pizza.available ? (
          <span className="text-green-300">Available</span>
        ) : (
          <span className="text-red-300">Unavailable</span>
        )}
      </p>

      <button
        onClick={saveFavorite}
        className="px-4 py-2 bg-yellow-400 text-slate-900 rounded-lg hover:bg-yellow-300"
      >
        Add to Favorites
      </button>

      {msg && <p className="text-sm text-slate-200">{msg}</p>}
    </section>
  );
};

export default PizzaDetailsPage;
