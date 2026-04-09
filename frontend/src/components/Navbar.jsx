import { Link, NavLink } from 'react-router-dom';
import { FiArrowRight, FiGrid } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const navLinkClass = ({ isActive }) =>
  `text-sm font-semibold transition ${isActive ? 'text-brand-600' : 'text-slate-600 hover:text-brand-600'}`;

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-slate-50/80 backdrop-blur">
      <div className="container-page flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="rounded-2xl bg-brand-600 p-2.5 text-white shadow-lg shadow-brand-500/30">
            <FiGrid className="text-lg" />
          </div>
          <div>
            <p className="font-display text-xl font-bold">TaskFlow</p>
            <p className="text-xs text-slate-500">MERN Task Manager</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link to="/#features" className="text-sm font-semibold text-slate-600 hover:text-brand-600">
            Features
          </Link>
          <Link to="/#how-it-works" className="text-sm font-semibold text-slate-600 hover:text-brand-600">
            How it Works
          </Link>
          {user ? (
            <NavLink to="/dashboard" className={navLinkClass}>
              Dashboard
            </NavLink>
          ) : null}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link to="/dashboard" className="btn-secondary hidden sm:inline-flex">
                Open App
              </Link>
              <button type="button" onClick={logout} className="btn-primary">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary hidden sm:inline-flex">
                Login
              </Link>
              <Link to="/register" className="btn-primary">
                Get Started
                <FiArrowRight />
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
