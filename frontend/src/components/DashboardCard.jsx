const DashboardCard = ({ title, value, helperText, icon, tone = 'brand' }) => {
  const toneStyles = {
    brand: 'from-brand-500/15 to-brand-50 text-brand-700',
    success: 'from-emerald-500/15 to-emerald-50 text-emerald-700',
    warning: 'from-amber-500/15 to-amber-50 text-amber-700',
    danger: 'from-rose-500/15 to-rose-50 text-rose-700',
    neutral: 'from-slate-300/25 to-slate-50 text-slate-700',
  };

  return (
    <div className="card card-hover relative overflow-hidden p-5">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-white/0 via-brand-400/70 to-white/0" />
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">{title}</p>
          <h3 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">{value}</h3>
          {helperText ? <p className="mt-2 text-sm leading-6 text-slate-500">{helperText}</p> : null}
        </div>
        <div className={`rounded-2xl bg-gradient-to-br p-3 ${toneStyles[tone] || toneStyles.brand}`}>{icon}</div>
      </div>
    </div>
  );
};

export default DashboardCard;
