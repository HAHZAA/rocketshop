import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import type { Notification, NotificationContextType } from '../types';

// The full context type includes the notifications array for the container to read
interface FullNotificationContextType extends NotificationContextType {
    notifications: Notification[];
}

const NotificationContext = createContext<FullNotificationContextType | undefined>(undefined);

// Hook for components to *trigger* notifications
export const useNotification = (): NotificationContextType => {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error('useNotification must be used within a NotificationProvider');
    }
    return { addNotification: context.addNotification };
};

// Hook for the NotificationContainer to *read* the notification state
export const useNotificationState = (): Notification[] => {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error('useNotificationState must be used within a NotificationProvider');
    }
    return context.notifications;
};

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [notifications, setNotifications] = useState<Notification[]>([]);

    const addNotification = useCallback((message: string, type: Notification['type'] = 'success') => {
        const id = Date.now();
        // Add new notification and remove the oldest if there are more than 5
        setNotifications(prev => [...prev, { id, message, type }].slice(-5));
        
        // Set a timeout to remove this specific notification
        setTimeout(() => {
            setNotifications(prev => prev.filter(n => n.id !== id));
        }, 3000); // Notification disappears after 3 seconds
    }, []);

    const value = { notifications, addNotification };

    return (
        <NotificationContext.Provider value={value}>
            {children}
        </NotificationContext.Provider>
    );
};
