import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FiActivity,
  FiArrowRight,
  FiBarChart2,
  FiCheckSquare,
  FiClock,
  FiLock,
  FiShield,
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

const highlights = [
  { label: 'Responsive dashboards', value: 'Mobile to desktop' },
  { label: 'Secure access', value: 'JWT auth + roles' },
  { label: 'Portfolio-ready structure', value: 'Clean MERN architecture' },
];

const workflowSteps = [
  {
    title: 'Create and categorize work',
    description: 'Capture tasks with status, priority, category, due date, and tags in one well-structured form.',
  },
  {
    title: 'Track progress visually',
    description: 'Use summary cards, progress indicators, and charts to understand what needs attention next.',
  },
  {
    title: 'Manage users and oversight',
    description: 'Switch to the admin space for system-wide visibility over users, tasks, and platform activity.',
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
    <div className="pb-16">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(53,99,233,0.18),transparent_32%),radial-gradient(circle_at_80%_10%,rgba(15,118,110,0.14),transparent_18%)]" />
        <div className="container-page relative grid gap-10 py-14 lg:grid-cols-[1.05fr,0.95fr] lg:items-center lg:py-20">
          <div className="space-y-8">
            <div className="space-y-5">
              <span className="stat-chip">
                <FiShield className="text-brand-600" />
                CV-ready full-stack MERN project
              </span>
              <div>
                <p className="section-kicker">Organized productivity</p>
                <h1 className="mt-4 max-w-4xl text-5xl font-bold leading-tight sm:text-6xl xl:text-7xl">
                  Organize your work, study, and personal life in one polished workspace.
                </h1>
              </div>
              <p className="max-w-2xl text-lg leading-8 text-slate-600">
                TaskFlow combines secure authentication, task CRUD, dashboard analytics, filtering, and admin visibility in a clean interface built to stand out in a portfolio.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link to="/register" className="btn-primary">
                Launch Your Workspace
                <FiArrowRight />
              </Link>
              <Link to="/login" className="btn-secondary">
                Explore the App
              </Link>
            </div>

            <div className="flex flex-wrap gap-3">
              {highlights.map((item) => (
                <span key={item.label} className="stat-chip">
                  <span className="font-bold text-slate-900">{item.value}</span>
                  <span className="text-slate-500">{item.label}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="panel relative overflow-hidden p-6 sm:p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(53,99,233,0.16),transparent_35%),linear-gradient(180deg,rgba(255,255,255,0.96),rgba(255,255,255,0.82))]" />
            <div className="relative space-y-5">
              <div className="rounded-[28px] bg-slate-950 p-6 text-white shadow-2xl shadow-slate-900/20">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-slate-300">Today&apos;s focus</p>
                    <h3 className="mt-2 text-2xl font-bold">Design dashboard widgets</h3>
                    <p className="mt-3 max-w-sm text-sm leading-7 text-slate-300">
                      Build a workspace that makes priorities, deadlines, and progress instantly clear.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-3 text-brand-200">
                    <FiActivity className="text-2xl" />
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-200">
                    In Progress
                  </span>
                  <span className="rounded-full bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-200">
                    High Priority
                  </span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-[26px] bg-white p-5 shadow-soft">
                  <p className="text-sm font-semibold text-slate-500">Completion Rate</p>
                  <p className="mt-3 text-3xl font-bold text-brand-600">78%</p>
                  <p className="mt-2 text-sm text-slate-500">Great momentum this week.</p>
                </div>
                <div className="rounded-[26px] bg-white p-5 shadow-soft">
                  <p className="text-sm font-semibold text-slate-500">Overdue Tasks</p>
                  <p className="mt-3 text-3xl font-bold text-rose-600">2</p>
                  <p className="mt-2 text-sm text-slate-500">Clear them to stay on track.</p>
                </div>
                <div className="rounded-[26px] bg-white p-5 shadow-soft">
                  <p className="text-sm font-semibold text-slate-500">Admin Controls</p>
                  <p className="mt-3 text-3xl font-bold text-accent-500">Yes</p>
                  <p className="mt-2 text-sm text-slate-500">Users, stats, and tasks overview.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="container-page py-16">
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="section-kicker">Core Features</p>
            <h2 className="mt-3 section-title">A dashboard experience that looks polished and explains itself clearly</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-500">
            TaskFlow covers the practical features interviewers expect in a MERN project while keeping the UX clean, readable, and easy to present.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featureCards.map((feature) => (
            <div key={feature.title} className="card card-hover p-6">
              <div className="inline-flex rounded-2xl bg-gradient-to-br from-brand-50 to-emerald-50 p-3 text-2xl text-brand-600">
                {feature.icon}
              </div>
              <h3 className="mt-5 text-xl font-bold">{feature.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-500">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="container-page py-4">
        <div className="panel grid gap-8 p-8 lg:grid-cols-[0.85fr,1.15fr]">
          <div>
            <p className="section-kicker text-accent-500">How it works</p>
            <h2 className="mt-4 text-3xl font-bold">Simple enough for everyday use, strong enough for a portfolio</h2>
            <p className="mt-4 text-sm leading-7 text-slate-500">
              The app flows naturally from signup to task management to analytics, which makes it easy to demo and explain in interviews.
            </p>
          </div>
          <div className="grid gap-4">
            {workflowSteps.map((step, index) => (
              <div key={step.title} className="rounded-[26px] border border-slate-200/70 bg-white/80 p-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-sm font-bold text-white">
                    0{index + 1}
                  </div>
                  <div>
                    <p className="text-lg font-bold text-slate-900">{step.title}</p>
                    <p className="mt-2 text-sm leading-7 text-slate-500">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page pt-12">
        <div className="panel overflow-hidden rounded-[36px] bg-slate-950 p-8 text-white">
          <div className="grid gap-8 lg:grid-cols-[1fr,auto] lg:items-center">
            <div>
              <p className="section-kicker text-brand-200">Start building</p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Ready to manage tasks with a stronger interface?</h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
                Sign in, create your first task, and explore a frontend designed to feel organized from the first click.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/register" className="btn bg-white text-slate-900 hover:-translate-y-0.5 hover:bg-slate-100">
                Create Account
              </Link>
              <Link to="/login" className="btn border border-white/15 bg-white/5 text-white hover:bg-white/10">
                Login
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
