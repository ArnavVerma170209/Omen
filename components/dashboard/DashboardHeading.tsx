
const DashboardHeading = () => {
  return (
    <header className="border-b border-white/10 pb-6 pt-2">
      <div className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-300">
        Workspace
      </div>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
        Your forms
      </h1>
      <p className="mt-2 max-w-xl text-sm leading-6 text-mist-200/65">
        Manage your forms, review responses, and keep your projects moving.
      </p>
    </header>
  );
};

export default DashboardHeading;
