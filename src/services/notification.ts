import { Notification } from '../types';

let notifications: Notification[] = [];

export const enableNotification = (notification: Notification) => {
  notifications.push(notification);
};

export const disableNotification = (id: string) => {
  notifications = notifications.filter(notification => notification.id !== id);
};

export const getNotifications = () => {
  return notifications;
};