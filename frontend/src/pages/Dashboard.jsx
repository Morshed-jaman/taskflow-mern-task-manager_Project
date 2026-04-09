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
import { FiAlertCircle, FiArrowRight, FiCheckCircle, FiClock, FiList, FiTarget, FiTrendingUp } from 'react-icons/fi';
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
    <div className="content-shell">
      <PageHeader
        title={`Welcome back, ${user?.name?.split(' ')[0] || 'User'}`}
        subtitle="Here is a snapshot of your productivity and current task progress."
        eyebrow="Personal Dashboard"
        action={
          <Link to="/tasks/create" className="btn-primary">
            Create Task
          </Link>
        }
      />

      <div className="panel overflow-hidden">
        <div className="grid gap-8 xl:grid-cols-[1.15fr,0.85fr]">
          <div>
            <div className="flex flex-wrap gap-2">
              <span className="stat-chip">Completion {stats.completionPercentage}%</span>
              <span className="stat-chip">Overdue {stats.overdueTasks}</span>
              <span className="stat-chip">Active {stats.inProgressTasks}</span>
            </div>
            <h2 className="mt-5 text-3xl font-bold text-slate-900 sm:text-4xl">
              Keep momentum strong and make the next task obvious.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500">
              Your workspace is organized around what matters most: total workload, active progress, and what needs attention before it slips overdue.
            </p>

            <div className="mt-8">
              <div className="mb-3 flex items-center justify-between text-sm font-semibold text-slate-700">
                <span>Overall progress</span>
                <span>{stats.completionPercentage}% complete</span>
              </div>
              <div className="h-4 rounded-full bg-slate-100">
                <div
                  className="h-4 rounded-full bg-gradient-to-r from-brand-500 via-brand-600 to-accent-500"
                  style={{ width: `${stats.completionPercentage}%` }}
                />
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 xl:grid-cols-1">
            <div className="rounded-[28px] bg-slate-950 p-5 text-white">
              <p className="text-sm text-slate-300">Current focus</p>
              <p className="mt-3 text-3xl font-bold">{stats.inProgressTasks}</p>
              <p className="mt-2 text-sm text-slate-300">Tasks actively moving right now</p>
            </div>
            <div className="rounded-[28px] bg-brand-50 p-5">
              <p className="text-sm font-semibold text-brand-700">Completed work</p>
              <p className="mt-3 text-3xl font-bold text-brand-700">{stats.completedTasks}</p>
              <p className="mt-2 text-sm text-brand-700">Finished tasks in your workspace</p>
            </div>
            <div className="rounded-[28px] bg-rose-50 p-5">
              <p className="text-sm font-semibold text-rose-700">Attention needed</p>
              <p className="mt-3 text-3xl font-bold text-rose-800">{stats.overdueTasks}</p>
              <p className="mt-2 text-sm text-rose-700">Tasks waiting past deadline</p>
            </div>
          </div>
        </div>
      </div>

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
            <Link to="/tasks" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600">
              View all
              <FiArrowRight />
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
                  className="block rounded-3xl border border-slate-100 bg-slate-50/90 p-4 transition hover:-translate-y-0.5 hover:border-brand-100 hover:bg-brand-50/40"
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
                <p className="mt-2 text-2xl font-bold text-brand-700">{stats.inProgressTasks}</p>
                <p className="mt-1 text-sm text-brand-700">Tasks currently active</p>
              </div>
              <div className="rounded-3xl bg-rose-50 p-4">
                <p className="text-sm font-semibold text-rose-700">Needs attention</p>
                <p className="mt-2 text-2xl font-bold text-rose-800">{stats.overdueTasks}</p>
                <p className="mt-1 text-sm text-rose-700">Overdue tasks pending</p>
              </div>
            </div>

            <div className="subtle-divider" />

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Total</p>
                <p className="mt-2 text-2xl font-bold text-slate-900">{stats.totalTasks}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Pending</p>
                <p className="mt-2 text-2xl font-bold text-slate-900">{stats.pendingTasks}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Rate</p>
                <p className="mt-2 text-2xl font-bold text-slate-900">{stats.completionPercentage}%</p>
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

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="card p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-brand-50 p-3 text-brand-600">
              <FiTarget className="text-xl" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Productivity Tips</h2>
              <p className="text-sm text-slate-500">Small signals to help you act faster.</p>
            </div>
          </div>
          <div className="mt-5 grid gap-3">
            <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
              Prioritize your overdue tasks first to protect your completion rate.
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
              Use tags and categories together so large task lists stay easy to scan later.
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
              Move tasks into In Progress only when you are actively working on them.
            </div>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-bold">Quick Actions</h2>
          <p className="mt-1 text-sm text-slate-500">Jump straight into the most common flows.</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Link to="/tasks/create" className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-brand-200 hover:bg-brand-50/30">
              <p className="font-semibold text-slate-900">Create a task</p>
              <p className="mt-1 text-sm text-slate-500">Capture a new work item with full details.</p>
            </Link>
            <Link to="/tasks" className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-brand-200 hover:bg-brand-50/30">
              <p className="font-semibold text-slate-900">Review tasks</p>
              <p className="mt-1 text-sm text-slate-500">Search, sort, and manage your task list.</p>
            </Link>
            <Link to="/profile" className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-brand-200 hover:bg-brand-50/30">
              <p className="font-semibold text-slate-900">Update profile</p>
              <p className="mt-1 text-sm text-slate-500">Edit your details or change your password.</p>
            </Link>
            <Link to="/tasks" className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-brand-200 hover:bg-brand-50/30">
              <p className="font-semibold text-slate-900">Focus pending work</p>
              <p className="mt-1 text-sm text-slate-500">Check what still needs to be started.</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
