import { Link } from 'react-router-dom';

const EmptyState = ({
  title = 'Nothing here yet',
  description = 'Create something new to get started.',
  actionLabel,
  actionTo,
}) => (
  <div className="card flex flex-col items-center justify-center px-6 py-14 text-center">
    <div className="mb-4 rounded-full bg-brand-50 p-4 text-brand-600">
      <span className="text-3xl">+</span>
    </div>
    <h3 className="text-xl font-bold text-slate-900">{title}</h3>
    <p className="mt-2 max-w-md text-sm text-slate-500">{description}</p>
    {actionLabel && actionTo ? (
      <Link to={actionTo} className="btn-primary mt-6">
        {actionLabel}
      </Link>
    ) : null}
  </div>
);

export default EmptyState;
