import { useEffect, useState } from 'react';
import axios from 'axios';
import PizzaCard from '../components/PizzaCard';
import type { Pizza } from '../components/PizzaCard';


const STATUS_PIZZA_BASE = 'https://api.status.pizza';

const HomePage = () => {
  const [pizzas, setPizzas] = useState<Pizza[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  // Load all pizzas on page load
  useEffect(() => {
    fetchPizzas();
  }, []);

  const fetchPizzas = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${STATUS_PIZZA_BASE}/pizzas`);
      setPizzas(res.data.pizzas || res.data);
    } catch (err) {
      console.error('Error fetching pizzas:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      if (!query.trim()) {
        fetchPizzas();
        return;
      }
      const res = await axios.get(`${STATUS_PIZZA_BASE}/pizzas/search`, {
        params: { query },
      });
      setPizzas(res.data.pizzas || res.data);
    } catch (err) {
      console.error('Search failed:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <h1 className="text-2xl font-bold mb-4">Find Your Next Slice 🍕</h1>
      <form onSubmit={handleSearch} className="flex gap-2 mb-4">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a pizza..."
          className="flex-1 px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-sm focus:ring-2 focus:ring-yellow-400"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-yellow-400 text-slate-900 font-semibold hover:bg-yellow-300"
        >
          Search
        </button>
      </form>

      {loading && <p>Loading...</p>}

      <div className="grid gap-4 md:grid-cols-2">
        {pizzas.map((pizza) => (
          <PizzaCard key={pizza.id} pizza={pizza} />
        ))}
      </div>
    </section>
  );
};

export default HomePage;
