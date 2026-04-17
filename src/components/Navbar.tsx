export default function Navbar() {
  return (
    <header className="border-b border-slate-200/70 bg-white/70 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">Workspace</p>
          <h2 className="text-xl font-semibold tracking-tight text-slate-950">Notification System</h2>
        </div>
        <div className="hidden items-center gap-3 sm:flex">
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
            Live Preview
          </span>
          <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-600">
            React + Redux Toolkit
          </div>
        </div>
      </div>
    </header>
  );
}
