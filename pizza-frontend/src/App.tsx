import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import PizzaDetailsPage from './pages/PizzaDetailsPage';
import FavoritesPage from './pages/FavoritesPage';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-neutral-900 text-neutral-100">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-6">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/pizza/:id" element={<PizzaDetailsPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
        </Routes>
      </main>
      <footer className="py-4 text-center text-sm text-slate-400">
        Pizza Finder 🍕 — Built with React + Tailwind + MongoDB
      </footer>
    </div>
  );
}

export default App;
