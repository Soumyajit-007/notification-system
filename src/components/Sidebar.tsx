export default function Sidebar() {
  return (
    <aside className="hidden w-72 shrink-0 lg:block">
      <div className="sticky top-6 space-y-6 rounded-[28px] border border-white/70 bg-slate-950 px-6 py-7 text-white shadow-[0_24px_60px_-30px_rgba(15,23,42,0.7)]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-300">Overview</p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight">Message flows</h3>
        </div>

        <div className="space-y-4 text-sm text-slate-300">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="font-medium text-white">Trigger</p>
            <p className="mt-1 leading-6">Buttons dispatch toast events into the notification slice.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="font-medium text-white">Queue</p>
            <p className="mt-1 leading-6">Redux keeps notifications centralized and easy to extend.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="font-medium text-white">Display</p>
            <p className="mt-1 leading-6">Framer Motion animates each toast with a clean, modern entrance.</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
