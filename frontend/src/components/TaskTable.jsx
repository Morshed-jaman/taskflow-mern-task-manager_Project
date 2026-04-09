import { Link } from 'react-router-dom';
import { FiEdit2, FiEye, FiTrash2 } from 'react-icons/fi';
import PriorityBadge from './PriorityBadge';
import StatusBadge from './StatusBadge';
import { formatDate } from '../utils/formatDate';
import { isTaskOverdue } from '../utils/taskHelpers';

const TaskTable = ({ tasks, onDelete, onToggleComplete, showOwner = false }) => (
  <div className="card hidden overflow-hidden lg:block">
    <div className="overflow-x-auto">
    <table className="min-w-full text-left text-sm">
      <thead className="border-b border-slate-100 bg-slate-50/90 text-slate-500">
        <tr>
          <th className="px-6 py-4 font-semibold">Task</th>
          <th className="px-6 py-4 font-semibold">Status</th>
          <th className="px-6 py-4 font-semibold">Priority</th>
          <th className="px-6 py-4 font-semibold">Category</th>
          <th className="px-6 py-4 font-semibold">Due Date</th>
          {showOwner ? <th className="px-6 py-4 font-semibold">Owner</th> : null}
          <th className="px-6 py-4 font-semibold">Actions</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((task) => (
          <tr key={task._id} className="border-b border-slate-100 transition hover:bg-slate-50/60 last:border-none">
            <td className="px-6 py-4">
              <div className="max-w-sm">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-slate-900">{task.title}</p>
                  {isTaskOverdue(task) ? (
                    <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-semibold text-rose-700">
                      Overdue
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 line-clamp-2 text-slate-500">{task.description}</p>
              </div>
            </td>
            <td className="px-6 py-4">
              <StatusBadge status={task.status} />
            </td>
            <td className="px-6 py-4">
              <PriorityBadge priority={task.priority} />
            </td>
            <td className="px-6 py-4 text-slate-600">{task.category}</td>
            <td className="px-6 py-4 text-slate-600">{formatDate(task.dueDate)}</td>
            {showOwner ? (
              <td className="px-6 py-4 text-slate-600">
                {task.user?.name || 'Unknown'}
              </td>
            ) : null}
            <td className="px-6 py-4">
              <div className="flex flex-wrap gap-2">
                <Link to={`/tasks/${task._id}`} className="btn-secondary">
                  <FiEye />
                </Link>
                {!showOwner ? (
                  <>
                    <Link to={`/tasks/${task._id}/edit`} className="btn-secondary">
                      <FiEdit2 />
                    </Link>
                    <button
                      type="button"
                      onClick={() => onToggleComplete?.(task)}
                      className="btn-secondary"
                    >
                      {task.status === 'Completed' ? 'Reopen' : 'Complete'}
                    </button>
                  </>
                ) : null}
                <button type="button" onClick={() => onDelete?.(task)} className="btn-danger">
                  <FiTrash2 />
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  </div>
);

export default TaskTable;
