
import React from 'react';
import { useAppContext } from '../context/AppContext';

const MyOrdersPage: React.FC = () => {
    const { t } = useAppContext();
    return (
        <div className="p-6 sm:p-8">
            <h1 className="text-2xl font-bold font-poppins text-gray-800 dark:text-gray-200">{t('myOrders')}</h1>
            <p className="mt-2 text-gray-600 dark:text-gray-400">Here you can see the history of your past orders.</p>
        </div>
    );
};

export default MyOrdersPage;
