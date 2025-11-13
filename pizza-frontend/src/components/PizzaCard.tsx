import { Link } from 'react-router-dom';

export type Pizza = {
  id: number;
  name: string;
  pizzeria: string;
  available: boolean;
};

type Props = {
  pizza: Pizza;
};

const PizzaCard = ({ pizza }: Props) => {
  return (
    <div className="border border-slate-800 rounded-xl p-4 bg-slate-900/70 flex flex-col gap-2">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">{pizza.name}</h3>
        <span
          className={`text-xs px-2 py-1 rounded-full ${
            pizza.available ? 'bg-green-700/40 text-green-200' : 'bg-red-700/40 text-red-200'
          }`}
        >
          {pizza.available ? 'Available' : 'Unavailable'}
        </span>
      </div>
      <p className="text-sm text-slate-300">Pizzeria: {pizza.pizzeria}</p>
      <Link
        to={`/pizza/${pizza.id}`}
        className="mt-2 inline-flex justify-center text-sm font-medium text-yellow-300 hover:text-yellow-200"
      >
        View details →
      </Link>
    </div>
  );
};

export default PizzaCard;
