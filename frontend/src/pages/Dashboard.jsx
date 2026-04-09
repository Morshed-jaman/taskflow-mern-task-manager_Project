import { useEffect, useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { FiAlertCircle, FiCheckCircle, FiClock, FiList, FiTrendingUp } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import DashboardCard from '../components/DashboardCard';
import EmptyState from '../components/EmptyState';
import Loader from '../components/Loader';
import PageHeader from '../components/PageHeader';
import PriorityBadge from '../components/PriorityBadge';
import StatusBadge from '../components/StatusBadge';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';
import { formatDate } from '../utils/formatDate';
import {
  getErrorMessage,
  getPriorityChartData,
  getStatusChartData,
  getTaskStats,
  isTaskOverdue,
  sortTasksByRecent,
} from '../utils/taskHelpers';

const statusColors = ['#f59e0b', '#0ea5e9', '#10b981'];

const Dashboard = () => {
  const { user } = useAuth();
  const { tasks, fetchTasks, taskLoading } = useTasks();
  const [pageLoading, setPageLoading] = useState(true);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        setPageLoading(true);
        await fetchTasks();
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setPageLoading(false);
      }
    };

    loadTasks();
  }, [fetchTasks]);

  const stats = useMemo(() => getTaskStats(tasks), [tasks]);
  const recentTasks = useMemo(() => sortTasksByRecent(tasks).slice(0, 5), [tasks]);
  const statusData = useMemo(() => getStatusChartData(tasks), [tasks]);
  const priorityData = useMemo(() => getPriorityChartData(tasks), [tasks]);

  if (pageLoading || taskLoading) {
    return <Loader text="Loading dashboard..." />;
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Welcome back, ${user?.name?.split(' ')[0] || 'User'}`}
        subtitle="Here is a snapshot of your productivity and current task progress."
        action={
          <Link to="/tasks/create" className="btn-primary">
            Create Task
          </Link>
        }
      />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <DashboardCard title="Total Tasks" value={stats.totalTasks} icon={<FiList className="text-xl" />} />
        <DashboardCard
          title="Completed"
          value={stats.completedTasks}
          icon={<FiCheckCircle className="text-xl" />}
          tone="success"
        />
        <DashboardCard
          title="Pending"
          value={stats.pendingTasks}
          icon={<FiClock className="text-xl" />}
          tone="warning"
        />
        <DashboardCard
          title="In Progress"
          value={stats.inProgressTasks}
          icon={<FiTrendingUp className="text-xl" />}
        />
        <DashboardCard
          title="Overdue"
          value={stats.overdueTasks}
          icon={<FiAlertCircle className="text-xl" />}
          tone="danger"
        />
        <DashboardCard
          title="Completion Rate"
          value={`${stats.completionPercentage}%`}
          helperText="Based on all your tasks"
          icon={<FiCheckCircle className="text-xl" />}
          tone="neutral"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr,0.8fr]">
        <div className="card p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">Recent Tasks</h2>
              <p className="mt-1 text-sm text-slate-500">The latest items added to your workspace.</p>
            </div>
            <Link to="/tasks" className="text-sm font-semibold text-brand-600">
              View all
            </Link>
          </div>

          {recentTasks.length === 0 ? (
            <EmptyState
              title="No tasks yet"
              description="Create your first task to start building your dashboard analytics."
              actionLabel="Create Task"
              actionTo="/tasks/create"
            />
          ) : (
            <div className="space-y-4">
              {recentTasks.map((task) => (
                <Link
                  key={task._id}
                  to={`/tasks/${task._id}`}
                  className="block rounded-3xl border border-slate-100 bg-slate-50/90 p-4 transition hover:border-brand-100 hover:bg-brand-50/40"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-slate-900">{task.title}</h3>
                        {isTaskOverdue(task) ? (
                          <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-semibold text-rose-700">
                            Overdue
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 text-sm text-slate-500">Due {formatDate(task.dueDate)}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <StatusBadge status={task.status} />
                      <PriorityBadge priority={task.priority} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-bold">Progress Summary</h2>
          <p className="mt-1 text-sm text-slate-500">A quick overview of how your work is moving.</p>

          <div className="mt-6 space-y-4">
            <div>
              <div className="mb-2 flex items-center justify-between text-sm font-semibold">
                <span>Task completion</span>
                <span>{stats.completionPercentage}%</span>
              </div>
              <div className="h-3 rounded-full bg-slate-100">
                <div
                  className="h-3 rounded-full bg-gradient-to-r from-brand-500 to-accent-500"
                  style={{ width: `${stats.completionPercentage}%` }}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-brand-50 p-4">
                <p className="text-sm font-semibold text-brand-700">Focus now</p>
                <p className="mt-2 text-2xl font-bold text-brand-800">{stats.inProgressTasks}</p>
                <p className="mt-1 text-sm text-brand-700">Tasks currently active</p>
              </div>
              <div className="rounded-3xl bg-rose-50 p-4">
                <p className="text-sm font-semibold text-rose-700">Needs attention</p>
                <p className="mt-2 text-2xl font-bold text-rose-800">{stats.overdueTasks}</p>
                <p className="mt-1 text-sm text-rose-700">Overdue tasks pending</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="card p-6">
          <h2 className="text-xl font-bold">Task Status Distribution</h2>
          <p className="mt-1 text-sm text-slate-500">See how tasks are spread across each stage.</p>

          <div className="mt-6 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={statusData} dataKey="value" nameKey="name" outerRadius={110} innerRadius={65}>
                  {statusData.map((entry, index) => (
                    <Cell key={entry.name} fill={statusColors[index % statusColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-bold">Priority Breakdown</h2>
          <p className="mt-1 text-sm text-slate-500">Understand where your highest attention is required.</p>

          <div className="mt-6 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={priorityData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis allowDecimals={false} stroke="#64748b" />
                <Tooltip />
                <Bar dataKey="value" radius={[12, 12, 0, 0]} fill="#3563e9" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
