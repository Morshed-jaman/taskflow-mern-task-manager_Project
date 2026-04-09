const priorityClassMap = {
  Low: 'bg-slate-100 text-slate-700',
  Medium: 'bg-orange-100 text-orange-700',
  High: 'bg-rose-100 text-rose-700',
};

const PriorityBadge = ({ priority }) => (
  <span
    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
      priorityClassMap[priority] || 'bg-slate-100 text-slate-600'
    }`}
  >
    {priority}
  </span>
);

export default PriorityBadge;
