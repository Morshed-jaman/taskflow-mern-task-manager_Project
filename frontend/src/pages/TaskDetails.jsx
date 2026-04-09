import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiArrowLeft, FiCalendar, FiEdit2, FiTrash2 } from 'react-icons/fi';
import ConfirmModal from '../components/ConfirmModal';
import Loader from '../components/Loader';
import PageHeader from '../components/PageHeader';
import PriorityBadge from '../components/PriorityBadge';
import StatusBadge from '../components/StatusBadge';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';
import { formatDate, formatDateTime } from '../utils/formatDate';
import { getErrorMessage, isTaskOverdue } from '../utils/taskHelpers';

const getTaskOwnerId = (task) => {
  if (!task?.user) {
    return null;
  }

  return typeof task.user === 'object' ? task.user._id : task.user;
};

const TaskDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { fetchTaskById, deleteTask } = useTasks();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const loadTask = async () => {
      try {
        setLoading(true);
        const currentTask = await fetchTaskById(id);
        setTask(currentTask);
      } catch (error) {
        toast.error(getErrorMessage(error));
        navigate('/tasks');
      } finally {
        setLoading(false);
      }
    };

    loadTask();
  }, [fetchTaskById, id, navigate]);

  const canManageTask = useMemo(() => {
    if (!task || !user) {
      return false;
    }

    return user.role === 'admin' || getTaskOwnerId(task) === user._id;
  }, [task, user]);

  const handleDeleteTask = async () => {
    try {
      setIsDeleting(true);
      await deleteTask(task._id);
      toast.success('Task deleted successfully');
      navigate(user?.role === 'admin' ? '/admin/tasks' : '/tasks');
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsDeleting(false);
      setConfirmOpen(false);
    }
  };

  if (loading) {
    return <Loader text="Loading task details..." />;
  }

  if (!task) {
    return null;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={task.title}
        subtitle="Review the complete task information, status, and timeline."
        action={
          <button type="button" onClick={() => navigate(-1)} className="btn-secondary">
            <FiArrowLeft />
            Back
          </button>
        }
      />

      <div className="card p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={task.status} />
              <PriorityBadge priority={task.priority} />
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                {task.category}
              </span>
              {isTaskOverdue(task) ? (
                <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">
                  Overdue
                </span>
              ) : null}
            </div>
            <p className="mt-4 max-w-3xl leading-8 text-slate-600">{task.description}</p>
          </div>

          {canManageTask ? (
            <div className="flex flex-wrap gap-3">
              <Link to={`/tasks/${task._id}/edit`} className="btn-secondary">
                <FiEdit2 />
                Edit
              </Link>
              <button type="button" onClick={() => setConfirmOpen(true)} className="btn-danger">
                <FiTrash2 />
                Delete
              </button>
            </div>
          ) : null}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-3xl bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-500">Due Date</p>
            <p className="mt-2 text-lg font-bold text-slate-900">{formatDate(task.dueDate)}</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-500">Created</p>
            <p className="mt-2 text-lg font-bold text-slate-900">{formatDateTime(task.createdAt)}</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-500">Updated</p>
            <p className="mt-2 text-lg font-bold text-slate-900">{formatDateTime(task.updatedAt)}</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-500">Task ID</p>
            <p className="mt-2 break-all text-sm font-semibold text-slate-700">{task._id}</p>
          </div>
        </div>

        {task.tags?.length ? (
          <div className="mt-8">
            <p className="text-sm font-semibold text-slate-500">Tags</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {task.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-8 flex items-center gap-2 text-sm text-slate-500">
          <FiCalendar className="text-brand-600" />
          <span>Keep this task updated as progress changes.</span>
        </div>
      </div>

      <ConfirmModal
        isOpen={confirmOpen}
        title="Delete Task"
        message="This task will be permanently removed."
        confirmText="Delete"
        onConfirm={handleDeleteTask}
        onClose={() => setConfirmOpen(false)}
        isLoading={isDeleting}
      />
    </div>
  );
};

export default TaskDetails;
