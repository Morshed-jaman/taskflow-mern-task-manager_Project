const PageHeader = ({ title, subtitle, action, eyebrow = 'Workspace' }) => (
  <div className="panel mb-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
    <div className="max-w-2xl">
      <p className="section-kicker">{eyebrow}</p>
      <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{title}</h1>
      {subtitle ? <p className="mt-3 text-sm leading-7 text-slate-500 sm:text-[15px]">{subtitle}</p> : null}
    </div>
    {action ? <div className="shrink-0">{action}</div> : null}
  </div>
);

export default PageHeader;
