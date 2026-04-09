import { useMemo, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { FiCheckSquare, FiGrid, FiMenu, FiPlusCircle, FiShield, FiUser } from 'react-icons/fi';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();
  const location = useLocation();

  const navItems = useMemo(() => {
    const items = [
      { to: '/dashboard', label: 'Dashboard', icon: <FiGrid /> },
      { to: '/tasks', label: 'My Tasks', icon: <FiCheckSquare /> },
      { to: '/tasks/create', label: 'Create Task', icon: <FiPlusCircle /> },
      { to: '/profile', label: 'Profile', icon: <FiUser /> },
    ];

    if (user?.role === 'admin') {
      items.push({ to: '/admin/dashboard', label: 'Admin Panel', icon: <FiShield /> });
    }

    return items;
  }, [user]);

  return (
    <div className="min-h-screen bg-slate-100/80">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        items={navItems}
        heading="TaskFlow"
        subheading="Personal workspace"
      />

      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-white/60 bg-slate-50/80 backdrop-blur">
          <div className="container-page flex h-20 items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="btn-secondary lg:hidden"
              >
                <FiMenu />
              </button>
              <div>
                <p className="text-sm font-semibold text-brand-600">Workspace</p>
                <h1 className="text-lg font-bold text-slate-900">
                  {location.pathname.startsWith('/tasks') ? 'Task Management' : 'TaskFlow Dashboard'}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-slate-900">{user?.name}</p>
                <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
              </div>
              <Link to="/tasks/create" className="btn-primary hidden sm:inline-flex">
                <FiPlusCircle />
                New Task
              </Link>
            </div>
          </div>
        </header>

        <main className="container-page py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
