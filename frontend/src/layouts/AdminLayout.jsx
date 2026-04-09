import { useMemo, useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { FiGrid, FiHome, FiList, FiMenu, FiShield, FiUsers } from 'react-icons/fi';
import Sidebar from '../components/Sidebar';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = useMemo(
    () => [
      { to: '/admin/dashboard', label: 'Admin Dashboard', icon: <FiGrid /> },
      { to: '/admin/users', label: 'Manage Users', icon: <FiUsers /> },
      { to: '/admin/tasks', label: 'Manage Tasks', icon: <FiList /> },
      { to: '/dashboard', label: 'User Dashboard', icon: <FiHome /> },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-slate-100/80">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        items={navItems}
        heading="Admin Hub"
        subheading="System management"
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
                <p className="text-sm font-semibold text-rose-600">Admin Only</p>
                <h1 className="text-lg font-bold text-slate-900">TaskFlow Control Center</h1>
              </div>
            </div>

            <Link to="/dashboard" className="btn-secondary">
              <FiShield />
              Back to App
            </Link>
          </div>
        </header>

        <main className="container-page py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
