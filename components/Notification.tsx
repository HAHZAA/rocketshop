import React from 'react';
import { useNotificationState } from '../context/NotificationContext';
import * as Icons from './Icons';
import type { Notification } from '../types';

const iconMap: { [key in Notification['type']]: React.ReactNode } = {
    success: <Icons.CheckCircleIcon className="w-6 h-6 text-green-500" />,
    error: <Icons.XCircleIcon className="w-6 h-6 text-red-500" />,
    info: <Icons.InformationCircleIcon className="w-6 h-6 text-blue-500" />,
};

const NotificationToast: React.FC<{ notification: Notification }> = ({ notification }) => {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg pointer-events-auto ring-1 ring-black ring-opacity-5 overflow-hidden w-full max-w-sm">
            <div className="p-4">
                <div className="flex items-start">
                    <div className="flex-shrink-0">
                        {iconMap[notification.type]}
                    </div>
                    <div className="ml-3 w-0 flex-1 pt-0.5">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{notification.message}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export const NotificationContainer: React.FC = () => {
    const notifications = useNotificationState();

    return (
        <div
            aria-live="assertive"
            className="fixed inset-0 flex items-end px-4 py-6 pointer-events-none sm:p-6 sm:items-start z-[100]"
        >
            <div className="w-full flex flex-col items-center space-y-4 sm:items-end">
                {/* We use a transition group or similar for animations in a real app, 
                    but for this purpose we'll just map them directly. */}
                {notifications.map((notification) => (
                    <NotificationToast key={notification.id} notification={notification} />
                ))}
            </div>
        </div>
    );
};
