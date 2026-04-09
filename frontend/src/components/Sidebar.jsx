import { NavLink } from 'react-router-dom';
import { FiLogOut, FiX } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { getInitials } from '../utils/taskHelpers';

const Sidebar = ({ isOpen, onClose, items, heading, subheading }) => {
  const { user, logout } = useAuth();

  return (
    <>
      {isOpen ? <div className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden" onClick={onClose} /> : null}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/50 bg-slate-950 text-white shadow-2xl transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="border-b border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(53,99,233,0.35),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(15,118,110,0.22),transparent_30%)] px-6 py-6">
          <div className="flex items-start justify-between">
          <div>
            <p className="font-display text-2xl font-bold text-white">{heading}</p>
            <p className="mt-1 text-sm text-slate-300">{subheading}</p>
          </div>
          <button type="button" onClick={onClose} className="btn-secondary lg:hidden">
            <FiX />
          </button>
          </div>

          <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-brand-200">Current account</p>
            <div className="mt-3 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-lg font-bold text-slate-900">
                {getInitials(user?.name)}
              </div>
              <div>
                <p className="font-semibold text-white">{user?.name}</p>
                <p className="text-sm text-slate-300">
                  {user?.role === 'admin' ? 'Administrator' : 'Task Manager User'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-6">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-lg shadow-black/10'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4">
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
          >
            <FiLogOut />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
