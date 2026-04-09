import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="container-page flex min-h-[70vh] items-center justify-center py-12">
    <div className="card max-w-xl p-10 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-600">404 Error</p>
      <h1 className="mt-4 text-4xl font-bold">Page not found</h1>
      <p className="mt-4 leading-8 text-slate-500">
        The page you are looking for does not exist or may have been moved.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link to="/" className="btn-secondary">
          Go Home
        </Link>
        <Link to="/dashboard" className="btn-primary">
          Open Dashboard
        </Link>
      </div>
    </div>
  </div>
);

export default NotFound;
