import type { Notification } from '../interfaces/notification.interface.ts';

interface Props {
  item: Notification;
  onClose: (id: string) => void;
}

export default function NotificationCard({ item, onClose }: Props) {
  const styles = {
    success: {
      container: 'border-emerald-200 bg-emerald-50 text-emerald-950',
      badge: 'bg-emerald-500 text-white',
      icon: 'OK'
    },
    error: {
      container: 'border-rose-200 bg-rose-50 text-rose-950',
      badge: 'bg-rose-500 text-white',
      icon: 'ER'
    },
    info: {
      container: 'border-sky-200 bg-sky-50 text-sky-950',
      badge: 'bg-sky-500 text-white',
      icon: 'IN'
    },
    warning: {
      container: 'border-amber-200 bg-amber-50 text-amber-950',
      badge: 'bg-amber-400 text-slate-950',
      icon: 'WR'
    }
  };

  return (
    <div className={`flex gap-4 rounded-3xl border p-4 shadow-[0_20px_45px_-30px_rgba(15,23,42,0.45)] backdrop-blur ${styles[item.type].container}`}>
      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-xs font-bold tracking-[0.14em] ${styles[item.type].badge}`}>
        {styles[item.type].icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold capitalize">{item.type}</p>
        <p className="mt-1 text-sm leading-6 text-slate-700">{item.message}</p>
      </div>
      <button
        className="self-start rounded-full p-2 text-slate-500 transition hover:bg-white/70 hover:text-slate-900"
        onClick={() => onClose(item.id)}
        aria-label="Close notification"
      >
        x
      </button>
    </div>
  );
}
