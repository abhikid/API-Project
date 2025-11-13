import { NavLink, Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-slate-900 border-b border-slate-800">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-semibold text-yellow-400">
          Pizza Finder
        </Link>
        <div className="flex gap-4 text-sm">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `hover:text-yellow-300 ${
                isActive ? 'text-yellow-300' : 'text-slate-200'
              }`
            }
          >
            Browse
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              `hover:text-yellow-300 ${
                isActive ? 'text-yellow-300' : 'text-slate-200'
              }`
            }
          >
            Favorites
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
