
import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const MarketingPage: React.FC = () => {
    const { t } = useAppContext();
    const location = useLocation();

    // Default to campaigns if the base /marketing route is hit
    const isBaseRoute = location.pathname === '/admin/marketing' || location.pathname === '/admin/marketing/';

    const navItems = [
        { to: 'campaigns', label: t('campaigns') },
        { to: 'integrations', label: t('integrations') },
        { to: 'automations', label: t('automations') },
        { to: 'ai-assist', label: t('aiAssist') },
    ];

    const navLinkClasses = "px-3 py-2 text-sm font-medium rounded-md transition-colors";
    const activeNavLinkClasses = "bg-gray-200 text-gray-900 dark:bg-gray-800 dark:text-white";
    const inactiveNavLinkClasses = "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800/50";
    
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <div className="mb-6">
                 <div className="border-b border-gray-200 dark:border-gray-700">
                    <nav className="-mb-px flex space-x-4" aria-label="Tabs">
                         {navItems.map(item => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                className={({ isActive }) => 
                                    `whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                                    (isActive || (item.to === 'campaigns' && isBaseRoute))
                                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:border-gray-600'
                                }`
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>
                </div>
            </div>
            
            <div className="mt-6">
                <Outlet />
            </div>
        </div>
    );
};

export default MarketingPage;
