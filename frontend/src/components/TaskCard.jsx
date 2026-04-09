import { Link } from 'react-router-dom';
import { FiCalendar, FiEdit2, FiEye, FiTrash2 } from 'react-icons/fi';
import PriorityBadge from './PriorityBadge';
import StatusBadge from './StatusBadge';
import { formatDate } from '../utils/formatDate';
import { isTaskOverdue } from '../utils/taskHelpers';

const TaskCard = ({ task, onDelete, onToggleComplete, showOwner = false }) => (
  <div className="card card-hover overflow-hidden p-5">
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-lg font-bold text-slate-900">{task.title}</h3>
          {isTaskOverdue(task) ? (
            <span className="rounded-full bg-rose-100 px-2.5 py-1 text-xs font-semibold text-rose-700">
              Overdue
            </span>
          ) : null}
        </div>
        <p className="mt-2 line-clamp-2 text-sm leading-7 text-slate-500">{task.description}</p>
      </div>
      <div className="flex gap-2">
        <PriorityBadge priority={task.priority} />
      </div>
    </div>

    <div className="mt-4 flex flex-wrap items-center gap-2">
      <StatusBadge status={task.status} />
      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
        {task.category}
      </span>
    </div>

    <div className="mt-5 flex items-center gap-2 text-sm text-slate-500">
      <FiCalendar className="text-brand-500" />
      <span>Due: {formatDate(task.dueDate)}</span>
    </div>

    {showOwner && task.user ? (
      <p className="mt-3 text-sm text-slate-500">
        Owner: <span className="font-semibold text-slate-700">{task.user.name}</span>
      </p>
    ) : null}

    {task.tags?.length ? (
      <div className="mt-4 flex flex-wrap gap-2">
        {task.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
            #{tag}
          </span>
        ))}
      </div>
    ) : null}

    <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
      <Link to={`/tasks/${task._id}`} className="btn-secondary">
        <FiEye />
        View
      </Link>
      {!showOwner ? (
        <>
          <Link to={`/tasks/${task._id}/edit`} className="btn-secondary">
            <FiEdit2 />
            Edit
          </Link>
          <button type="button" onClick={() => onToggleComplete?.(task)} className="btn-secondary">
            {task.status === 'Completed' ? 'Reopen' : 'Complete'}
          </button>
        </>
      ) : null}
      <button type="button" onClick={() => onDelete?.(task)} className="btn-danger">
        <FiTrash2 />
        Delete
      </button>
    </div>
  </div>
);

export default TaskCard;
