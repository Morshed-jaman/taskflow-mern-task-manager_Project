const DashboardCard = ({ title, value, helperText, icon, tone = 'brand' }) => {
  const toneStyles = {
    brand: 'bg-brand-50 text-brand-600',
    success: 'bg-emerald-50 text-emerald-600',
    warning: 'bg-amber-50 text-amber-600',
    danger: 'bg-rose-50 text-rose-600',
    neutral: 'bg-slate-100 text-slate-700',
  };

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-slate-500">{title}</p>
          <h3 className="mt-3 text-3xl font-bold text-slate-900">{value}</h3>
          {helperText ? <p className="mt-2 text-sm text-slate-500">{helperText}</p> : null}
        </div>
        <div className={`rounded-2xl p-3 ${toneStyles[tone] || toneStyles.brand}`}>{icon}</div>
      </div>
    </div>
  );
};

export default DashboardCard;
