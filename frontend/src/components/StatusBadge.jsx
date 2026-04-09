const statusClassMap = {
  Pending: 'bg-amber-100 text-amber-700',
  'In Progress': 'bg-sky-100 text-sky-700',
  Completed: 'bg-emerald-100 text-emerald-700',
};

const StatusBadge = ({ status }) => (
  <span
    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
      statusClassMap[status] || 'bg-slate-100 text-slate-600'
    }`}
  >
    {status}
  </span>
);

export default StatusBadge;
