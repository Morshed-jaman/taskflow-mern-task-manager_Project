import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FiArrowRight,
  FiBarChart2,
  FiCheckSquare,
  FiClock,
  FiLock,
  FiUsers,
} from 'react-icons/fi';

const featureCards = [
  {
    title: 'Manage tasks easily',
    description: 'Create, update, organize, and complete tasks with clear priority and category tracking.',
    icon: <FiCheckSquare />,
  },
  {
    title: 'Track deadlines',
    description: 'Spot overdue items quickly and keep upcoming work visible with due dates and task status.',
    icon: <FiClock />,
  },
  {
    title: 'Visualize productivity',
    description: 'Use dashboard cards and charts to understand progress, workload, and completion trends.',
    icon: <FiBarChart2 />,
  },
  {
    title: 'Secure authentication',
    description: 'JWT-based auth with role protection keeps personal and admin experiences separated.',
    icon: <FiLock />,
  },
];

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) {
      return;
    }

    const element = document.querySelector(location.hash);

    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [location.hash]);

  return (
  <div>
    <section className="relative overflow-hidden border-b border-slate-200/70">
      <div className="absolute inset-0 bg-hero-grid" />
      <div className="container-page relative grid gap-12 py-20 lg:grid-cols-[1.1fr,0.9fr] lg:items-center lg:py-28">
        <div>
          <span className="inline-flex rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">
            CV-ready full-stack MERN project
          </span>
          <h1 className="mt-6 max-w-3xl text-5xl font-bold leading-tight sm:text-6xl">
            Organize your work, study, and personal life in one place.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            TaskFlow combines secure authentication, task CRUD, smart filters, analytics, and admin controls in a clean dashboard built for real portfolio value.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/register" className="btn-primary">
              Start Free
              <FiArrowRight />
            </Link>
            <Link to="/login" className="btn-secondary">
              Login
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-500">
            <div>
              <p className="text-2xl font-bold text-slate-900">JWT</p>
              <p>Secure authentication</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">CRUD</p>
              <p>Full task management</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">Admin</p>
              <p>Users and system controls</p>
            </div>
          </div>
        </div>

        <div className="card relative overflow-hidden p-6 sm:p-8">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-50 via-white to-emerald-50" />
          <div className="relative space-y-5">
            <div className="rounded-3xl bg-slate-900 p-5 text-white">
              <p className="text-sm text-slate-300">Today&apos;s focus</p>
              <h3 className="mt-2 text-2xl font-bold">Design dashboard widgets</h3>
              <div className="mt-5 flex items-center gap-3">
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-200">
                  In Progress
                </span>
                <span className="rounded-full bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-200">
                  High Priority
                </span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-white p-5 shadow-soft">
                <p className="text-sm font-semibold text-slate-500">Completion Rate</p>
                <p className="mt-3 text-3xl font-bold text-brand-600">78%</p>
                <p className="mt-2 text-sm text-slate-500">Great momentum this week.</p>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-soft">
                <p className="text-sm font-semibold text-slate-500">Overdue Tasks</p>
                <p className="mt-3 text-3xl font-bold text-rose-600">2</p>
                <p className="mt-2 text-sm text-slate-500">Clear them to stay on track.</p>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-5 shadow-soft">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-500">Team-friendly UX</p>
                  <p className="mt-1 text-lg font-bold text-slate-900">Built for interviews and demos</p>
                </div>
                <div className="rounded-2xl bg-brand-50 p-3 text-brand-600">
                  <FiUsers className="text-xl" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="features" className="container-page py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-600">Core Features</p>
        <h2 className="section-title mt-4">A clean dashboard experience with practical full-stack depth</h2>
        <p className="mt-4 text-slate-500">
          TaskFlow covers the areas recruiters usually look for in a MERN portfolio project: auth, protected routes, CRUD, charts, filters, and role-based admin control.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {featureCards.map((feature) => (
          <div key={feature.title} className="card p-6">
            <div className="inline-flex rounded-2xl bg-brand-50 p-3 text-2xl text-brand-600">
              {feature.icon}
            </div>
            <h3 className="mt-5 text-xl font-bold">{feature.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-500">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>

    <section id="how-it-works" className="container-page pb-20">
      <div className="card grid gap-8 p-8 lg:grid-cols-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent-500">How it works</p>
          <h2 className="mt-4 text-3xl font-bold">Simple enough for daily use, strong enough for a portfolio</h2>
        </div>
        <div className="space-y-6 lg:col-span-2">
          <div>
            <p className="text-lg font-bold text-slate-900">1. Create your account</p>
            <p className="mt-2 text-slate-500">Register, log in, and stay signed in with token-based authentication.</p>
          </div>
          <div>
            <p className="text-lg font-bold text-slate-900">2. Organize your tasks</p>
            <p className="mt-2 text-slate-500">Add status, priority, category, due date, and tags to keep your workflow structured.</p>
          </div>
          <div>
            <p className="text-lg font-bold text-slate-900">3. Monitor progress</p>
            <p className="mt-2 text-slate-500">Use charts and summary cards to understand what is completed, pending, or overdue.</p>
          </div>
        </div>
      </div>
    </section>
  </div>
  );
};

export default Home;
