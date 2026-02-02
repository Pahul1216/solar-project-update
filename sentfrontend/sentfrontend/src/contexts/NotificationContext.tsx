import React, { createContext, useContext, useState, useEffect } from 'react';

export type NotificationSeverity = 'normal' | 'warning' | 'critical';

export interface Notification {
  id: string;
  title: string;
  message: string;
  severity: NotificationSeverity;
  timestamp: Date;
  read: boolean;
  persistent?: boolean;
  action?: {
    label: string;
    onClick: () => void;
  };
}

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  dismissNotification: (id: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      title: 'System Online',
      message: 'All solar panels are operating normally',
      severity: 'normal',
      timestamp: new Date(Date.now() - 30 * 60000),
      read: false,
    },
    {
      id: '2',
      title: 'Efficiency Alert',
      message: 'Panel B-3 showing 15% efficiency drop. Check for shading or debris.',
      severity: 'warning',
      timestamp: new Date(Date.now() - 2 * 3600000),
      read: false,
    },
  ]);

  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date(),
      read: false,
    };
    setNotifications((prev) => [newNotification, ...prev]);
  };

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })));
  };

  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Simulate real-time notifications
  useEffect(() => {
    const interval = setInterval(() => {
      const randomEvents = [
        { title: 'Peak Performance', message: 'System reached 95% efficiency', severity: 'normal' as NotificationSeverity },
        { title: 'Energy Shared', message: 'You shared 50 kWh with the community', severity: 'normal' as NotificationSeverity },
        { title: 'Maintenance Due', message: 'Panel A-5 scheduled for inspection', severity: 'warning' as NotificationSeverity },
      ];
      
      if (Math.random() > 0.7) {
        const event = randomEvents[Math.floor(Math.random() * randomEvents.length)];
        addNotification(event);
      }
    }, 60000); // Every minute

    return () => clearInterval(interval);
  }, []);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        addNotification,
        markAsRead,
        markAllAsRead,
        dismissNotification,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};
