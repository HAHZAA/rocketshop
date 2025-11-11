
import React from 'react';
import { useAppContext } from '../context/AppContext';

const AutomationsSubPage: React.FC = () => {
    const { t } = useAppContext();

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold font-poppins text-gray-900 dark:text-white">{t('automations')}</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Set up automated marketing flows.</p>
            </div>
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm p-6">
                <div className="text-center text-gray-500 dark:text-gray-400 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg py-12">
                    <p>Automation management will appear here.</p>
                    <p className="text-xs">This is a placeholder for features like Abandoned Cart emails.</p>
                </div>
            </div>
        </div>
    );
};

export default AutomationsSubPage;
