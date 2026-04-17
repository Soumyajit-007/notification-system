import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { useAppSelector } from '../hooks/useAppSelector';
import { removeNotification } from '../features/notifications/notificationSlice';
import NotificationCard from './NotificationCard';

export default function NotificationContainer() {
  const items = useAppSelector((state) => state.notifications.items);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const timers = items.map((item) => setTimeout(() => {
      dispatch(removeNotification(item.id));
    }, item.duration || 3000));

    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, [items, dispatch]);

  return (
    <div className="fixed right-4 top-4 z-50 w-[calc(100vw-2rem)] max-w-sm space-y-3 sm:right-6 sm:top-6">
      <AnimatePresence>
        {items.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: 80, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 80, scale: 0.96 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <NotificationCard item={item} onClose={(id) => dispatch(removeNotification(id))} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
