import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiCheckCircle, FiClock, FiList, FiShield, FiUsers } from 'react-icons/fi';
import DashboardCard from '../components/DashboardCard';
import Loader from '../components/Loader';
import PageHeader from '../components/PageHeader';
import { getAdminStats } from '../services/adminService';
import { getErrorMessage } from '../utils/taskHelpers';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        setLoading(true);
        const response = await getAdminStats();
        setStats(response.stats);
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  if (loading) {
    return <Loader text="Loading admin insights..." />;
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Admin Dashboard"
        subtitle="Monitor system-wide users, tasks, and overall platform activity."
      />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <DashboardCard title="Total Users" value={stats?.totalUsers || 0} icon={<FiUsers className="text-xl" />} />
        <DashboardCard
          title="Admins"
          value={stats?.totalAdmins || 0}
          icon={<FiShield className="text-xl" />}
          tone="danger"
        />
        <DashboardCard
          title="Total Tasks"
          value={stats?.totalTasks || 0}
          icon={<FiList className="text-xl" />}
        />
        <DashboardCard
          title="Completed Tasks"
          value={stats?.completedTasks || 0}
          icon={<FiCheckCircle className="text-xl" />}
          tone="success"
        />
        <DashboardCard
          title="Pending Tasks"
          value={stats?.pendingTasks || 0}
          icon={<FiClock className="text-xl" />}
          tone="warning"
        />
        <DashboardCard
          title="Overdue Tasks"
          value={stats?.overdueTasks || 0}
          icon={<FiClock className="text-xl" />}
          tone="danger"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="text-xl font-bold">System Overview</h2>
          <p className="mt-2 text-sm leading-7 text-slate-500">
            TaskFlow currently has <span className="font-semibold text-slate-700">{stats?.totalRegularUsers || 0}</span>{' '}
            regular users, <span className="font-semibold text-slate-700">{stats?.totalAdmins || 0}</span> admins, and{' '}
            <span className="font-semibold text-slate-700">{stats?.inProgressTasks || 0}</span> tasks in progress.
          </p>
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-bold">Quick Actions</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to="/admin/users" className="btn-primary">
              Manage Users
            </Link>
            <Link to="/admin/tasks" className="btn-secondary">
              Manage Tasks
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
