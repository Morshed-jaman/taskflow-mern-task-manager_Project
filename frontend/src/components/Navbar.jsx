import { Link, NavLink } from 'react-router-dom';
import { FiArrowRight, FiGrid } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const navLinkClass = ({ isActive }) =>
  `text-sm font-semibold transition ${isActive ? 'text-brand-600' : 'text-slate-600 hover:text-brand-600'}`;

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 bg-slate-50/70 py-4 backdrop-blur">
      <div className="container-page">
        <div className="card flex h-20 items-center justify-between rounded-[30px] px-5 sm:px-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 p-2.5 text-white shadow-lg shadow-brand-500/30">
            <FiGrid className="text-lg" />
          </div>
          <div>
            <p className="font-display text-xl font-bold">TaskFlow</p>
            <p className="text-xs text-slate-500">Organized productivity, beautifully structured</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 rounded-full border border-slate-200/70 bg-slate-50 px-2 py-2 md:flex">
          <Link
            to="/#features"
            className="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-white hover:text-brand-600"
          >
            Features
          </Link>
          <Link
            to="/#how-it-works"
            className="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-white hover:text-brand-600"
          >
            How it Works
          </Link>
          {user ? (
            <NavLink to="/dashboard" className={({ isActive }) => `${navLinkClass({ isActive })} rounded-full px-4 py-2 ${isActive ? 'bg-white shadow-sm' : ''}`}>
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
      </div>
    </header>
  );
};

export default Navbar;
