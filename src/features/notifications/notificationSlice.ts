import { createSlice } from '@reduxjs/toolkit';
import type{PayloadAction} from '@reduxjs/toolkit';
import type{ Notification } from '../../interfaces/notification.interface';

interface NotificationState {
  items: Notification[];
}

const initialState: NotificationState = { items: [] };

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addNotification: (state, action: PayloadAction<Notification>) => {
      state.items.push(action.payload);
    },
    removeNotification: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(n => n.id !== action.payload);
    },
    clearNotifications: state => {
      state.items = [];
    }
  }
});

export const { addNotification, removeNotification, clearNotifications } = notificationSlice.actions;
export default notificationSlice.reducer;