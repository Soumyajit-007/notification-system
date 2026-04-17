import Navbar from './components/Navbar.tsx';
import Sidebar from './components/Sidebar.tsx';
import NotificationContainer from './components/NotificationContainer.tsx';
import { useAppDispatch } from './hooks/useAppDispatch.ts';
import { addNotification, clearNotifications } from './features/notifications/notificationSlice.ts';
import type { NotificationType } from './types/notification.types.ts';

export default function App() {
  const dispatch = useAppDispatch();

  const trigger = (type: NotificationType) => {
    dispatch(addNotification({
      id: crypto.randomUUID(),
      message: `${type[0].toUpperCase()}${type.slice(1)} notification triggered`,
      type,
      duration: 4000
    }));
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.16),_transparent_35%),linear-gradient(180deg,_#f8fafc_0%,_#eef4ff_46%,_#f8fafc_100%)] text-slate-900">
      <Navbar />
      <div className="mx-auto flex w-full max-w-7xl gap-6 px-4 pb-10 pt-6 sm:px-6 lg:px-8">
        <Sidebar />
        <main className="flex-1">
          <section className="overflow-hidden rounded-[28px] border border-white/70 bg-white/75 shadow-[0_24px_80px_-32px_rgba(15,23,42,0.35)] backdrop-blur">
            <div className="grid gap-10 px-6 py-8 sm:px-8 lg:grid-cols-[1.5fr_0.9fr] lg:px-10 lg:py-10">
              <div className="space-y-8">
                <div className="space-y-4">
                  <span className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
                    Notifications Control Center
                  </span>
                  <div className="space-y-3">
                    <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                      Deliver product updates with confidence and clarity.
                    </h1>
                    <p className="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                      Trigger polished success, error, info, and warning alerts from one clean dashboard.
                      The interface is designed to feel calm, reliable, and production-ready.
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
                  <button className="rounded-2xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:-translate-y-0.5 hover:bg-emerald-600" onClick={() => trigger('success')}>Success</button>
                  <button className="rounded-2xl bg-rose-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-500/25 transition hover:-translate-y-0.5 hover:bg-rose-600" onClick={() => trigger('error')}>Error</button>
                  <button className="rounded-2xl bg-sky-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:-translate-y-0.5 hover:bg-sky-600" onClick={() => trigger('info')}>Info</button>
                  <button className="rounded-2xl bg-amber-400 px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-400/25 transition hover:-translate-y-0.5 hover:bg-amber-300" onClick={() => trigger('warning')}>Warning</button>
                  <button className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50" onClick={() => dispatch(clearNotifications())}>Clear All</button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                <div className="rounded-3xl border border-emerald-100 bg-emerald-50/80 p-5">
                  <p className="text-sm font-medium text-emerald-700">Success Rate</p>
                  <p className="mt-3 text-3xl font-semibold text-emerald-950">99.2%</p>
                  <p className="mt-2 text-sm leading-6 text-emerald-800/80">Confirmation alerts stay positive, quick, and easy to scan.</p>
                </div>
                <div className="rounded-3xl border border-sky-100 bg-sky-50/80 p-5">
                  <p className="text-sm font-medium text-sky-700">Delivery Speed</p>
                  <p className="mt-3 text-3xl font-semibold text-sky-950">400ms</p>
                  <p className="mt-2 text-sm leading-6 text-sky-800/80">Designed for short, non-blocking notifications that still feel premium.</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-5">
                  <p className="text-sm font-medium text-slate-600">State Model</p>
                  <p className="mt-3 text-3xl font-semibold text-slate-950">Redux</p>
                  <p className="mt-2 text-sm leading-6 text-slate-700/80">A simple centralized queue keeps toast behavior predictable as the app grows.</p>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
      <NotificationContainer />
    </div>
  );
}
