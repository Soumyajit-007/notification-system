import type{ NotificationType } from '../types/notification.types.ts';

export interface Notification {
  id: string;
  message: string;
  type: NotificationType;
  duration?: number;
}