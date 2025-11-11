import React, { useState, useRef, useEffect } from 'react';
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useAdminUI } from '../context/AdminUIContext';
import type { Language, AdminNotification } from '../types';
import * as Icons from './Icons';
import Logo from './Logo';

// --- Reusable NavItem Component ---
interface NavItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  onLinkClick?: () => void;
}
const NavItem: React.FC<NavItemProps> = ({ to, icon, label, onLinkClick }) => (
  <li onClick={onLinkClick}>
    <NavLink
      to={to}
      end={to === '/admin'}
      className={({ isActive }) =>
        `flex items-center px-3 py-2.5 text-[15px] font-medium rounded-md transition-colors ${
          isActive
            ? 'bg-gray-200 text-gray-900 dark:bg-gray-800 dark:text-white'
            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white'
        }`
      }
    >
      <span className="w-5 h-5 me-4">{icon}</span>
      <span>{label}</span>
    </NavLink>
  </li>
);

// --- Sidebar Component ---
const Sidebar: React.FC<{ onLinkClick?: () => void }> = ({ onLinkClick }) => {
    const { t } = useAppContext();
    const { role } = useAuth();
    const { settings } = useData();
    const { theme } = useAdminUI();

    const isAdminOrManager = role === 'Admin' || role === 'Manager';
    const isStaff = role === 'Staff';
    const isCustomer = role === 'Customer';

    return (
        <aside className="w-60 flex-shrink-0 bg-white dark:bg-gray-900 border-e border-gray-200 dark:border-gray-800 flex flex-col h-screen">
            <div className="h-16 flex items-center px-4 border-b border-gray-200 dark:border-gray-800">
                <Link to="/" className="flex items-center">
                    <Logo className="w-[90px] md:w-[120px] text-xl" />
                </Link>
            </div>
            <nav className="flex-1 p-3 space-y-1.5 overflow-y-auto">
                {(isAdminOrManager || isStaff) && (
                    <NavItem to="/admin" icon={<Icons.HomeIcon />} label={t('dashboard')} onLinkClick={onLinkClick} />
                )}

                {(isAdminOrManager || isStaff) && (
                    <NavItem to="/admin/orders" icon={<Icons.OrdersIcon />} label={t('orders')} onLinkClick={onLinkClick} />
                )}
                
                {(isAdminOrManager || isStaff) && (
                     <NavItem to="/admin/products" icon={<Icons.ProductsIcon />} label={t('products')} onLinkClick={onLinkClick} />
                )}
                
                {(isAdminOrManager || isStaff) && (
                    <NavItem to="/admin/customers" icon={<Icons.CustomersIcon />} label={t('customers')} onLinkClick={onLinkClick} />
                )}

                {isAdminOrManager && (
                    <>
                        <NavItem to="/admin/analytics" icon={<Icons.AnalyticsIcon />} label={t('analytics')} onLinkClick={onLinkClick} />
                        <NavItem to="/admin/marketing" icon={<Icons.MarketingIcon />} label={t('marketing')} onLinkClick={onLinkClick} />
                        <NavItem to="/admin/customize-control" icon={<Icons.PencilIcon />} label={t('customizeControl')} onLinkClick={onLinkClick} />
                    </>
                )}

                {isCustomer && (
                    <>
                        <NavItem to="/admin/my-orders" icon={<Icons.OrdersIcon />} label={t('myOrders')} onLinkClick={onLinkClick} />
                        <NavItem to="/admin/profile" icon={<Icons.CustomersIcon />} label={t('myProfile')} onLinkClick={onLinkClick} />
                    </>
                )}
                
                {isAdminOrManager && (
                    <div className="pt-4 mt-4 border-t border-gray-200 dark:border-gray-700">
                         <NavItem to="/admin/trash" icon={<Icons.TrashIcon />} label="Trash Bin" onLinkClick={onLinkClick} />
                         <NavItem to="/admin/settings" icon={<Icons.SettingsIcon />} label={t('settings')} onLinkClick={onLinkClick} />
                    </div>
                )}
            </nav>
        </aside>
    );
};

// --- Header Component ---
const Header: React.FC<{ onMenuClick: () => void }> = ({ onMenuClick }) => {
    const { t, dir } = useAppContext();
    const { user: currentUser, role, logout } = useAuth();
    const { notifications } = useData();

    const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
    const profileMenuRef = useRef<HTMLDivElement>(null);
    
    const unreadCount = currentUser ? notifications.filter(n => n.userId === currentUser.id && !n.isRead).length : 0;

    // --- Local components for the dropdown menu ---
    const MenuItem: React.FC<{ to: string, icon: React.ReactNode, label: string, onClick?: () => void }> = ({ to, icon, label, onClick }) => (
        <li>
            <Link to={to} onClick={onClick} className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors rounded-md">
                <span className="text-gray-500 dark:text-gray-400">{icon}</span>
                <span>{label}</span>
            </Link>
        </li>
    );

    // --- End Local components ---

    // Effect to handle closing menus when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
                setIsProfileMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [profileMenuRef]);

    const handleLogout = () => {
        closeProfileMenu();
        logout();
    };

    const closeProfileMenu = () => setIsProfileMenuOpen(false);

    return (
        <header className="h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-20">
            <div className="flex items-center gap-4">
                <button onClick={onMenuClick} className="lg:hidden text-gray-600 dark:text-gray-400">
                    <Icons.MenuIcon className="w-6 h-6" />
                </button>
                <Link
                    to="/"
                    aria-label="Back to Store"
                    title={t('viewStore')}
                    className="text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors"
                >
                    <Icons.ArrowLeftIcon className="w-6 h-6" />
                </Link>
                <div className="relative hidden sm:block">
                    <Icons.SearchIcon className="absolute top-1/2 left-3 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder={t('search')}
                        className="w-full max-w-xs pl-10 pr-4 py-2 bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
            </div>
            <div className="flex items-center gap-4">
                {(role === 'Admin' || role === 'Manager') && (
                    <Link
                        to="/"
                        className="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-semibold text-white bg-gray-700 hover:bg-gray-800 dark:bg-gray-600 dark:hover:bg-gray-700 transition-colors"
                    >
                        <Icons.StorefrontIcon className="w-4 h-4" />
                        <span className="hidden sm:inline">Switch to Store</span>
                    </Link>
                )}

                <Link
                    to="/admin/profile?tab=notifications"
                    className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white relative"
                    aria-label={`${unreadCount} unread notifications`}
                    title={t('notifications')}
                >
                    <Icons.BellIcon className="w-6 h-6" />
                    {unreadCount > 0 && (
                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center">
                            {unreadCount}
                        </span>
                    )}
                </Link>

                <div className="relative" ref={profileMenuRef}>
                    <button onClick={() => setIsProfileMenuOpen(prev => !prev)} className="focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded-full">
                        <img src={currentUser?.avatarUrl || "https://picsum.photos/seed/avatar/40/40"} alt="User Avatar" className="w-9 h-9 rounded-full" />
                    </button>
                    {isProfileMenuOpen && (
                        <div 
                            className={`absolute top-full mt-3 ${dir === 'ltr' ? 'right-0' : 'left-0'} bg-white dark:bg-gray-900 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 w-64 z-20 text-sm text-gray-700 dark:text-gray-300`}
                        >
                            {/* Header */}
                            <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-800 flex items-center gap-3">
                                <img src={currentUser?.avatarUrl || "https://picsum.photos/seed/avatar/40/40"} alt="User Avatar" className="w-10 h-10 rounded-full" />
                                <div>
                                    <p className="font-semibold text-gray-800 dark:text-white">{currentUser?.name || 'User'}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{t((role || 'customer').toLowerCase() === 'customer' ? 'customerRole' : ((role || 'staff').toLowerCase() as keyof typeof import('../constants').TRANSLATIONS))}</p>
                                </div>
                            </div>

                            <div className="p-2">
                                <ul className="space-y-1">
                                    <MenuItem to="/admin/profile?tab=view" icon={<Icons.UserCircleIcon className="w-5 h-5" />} label="View Profile" onClick={closeProfileMenu} />
                                    <MenuItem to="/admin/profile?tab=edit" icon={<Icons.PencilIcon className="w-5 h-5" />} label="Edit Profile" onClick={closeProfileMenu} />
                                </ul>
                            </div>
                            
                            <div className="border-t border-gray-200 dark:border-gray-800 mx-2"></div>

                            <div className="p-2">
                                <ul className="space-y-1">
                                    <MenuItem to="/admin/profile?tab=notifications" icon={<Icons.BellIcon className="w-5 h-5" />} label="Notifications Settings" onClick={closeProfileMenu} />
                                    <MenuItem to="#" icon={<Icons.ClockIcon className="w-5 h-5" />} label="Activity Log" onClick={closeProfileMenu} />
                                </ul>
                            </div>

                            <div className="border-t border-gray-200 dark:border-gray-800"></div>
                            
                            <div className="p-2">
                                <button onClick={handleLogout} className="w-full text-start flex items-center gap-3 px-3 py-2 rounded-md text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                                    <Icons.LogoutIcon className="w-5 h-5" />
                                    <span>{t('logout')}</span>
                                </button>
                            </div>

                            <div className="px-4 py-2 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 rounded-b-lg text-center">
                                <p className="text-xs text-gray-400 dark:text-gray-500">Version 1.2.0</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    )
};

const AdminLayoutContent: React.FC = () => {
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
    const { dir } = useAppContext();

    return (
        <div className="admin-root min-h-screen flex" dir={dir}>
            {/* Mobile Sidebar Overlay */}
            <div
                aria-hidden="true"
                className={`lg:hidden fixed inset-0 bg-black z-40 transition-opacity duration-300 ease-in-out ${
                    isSidebarOpen ? 'bg-opacity-60' : 'bg-opacity-0 pointer-events-none'
                }`}
                onClick={() => setIsSidebarOpen(false)}
            />
            
            {/* Mobile Sidebar (Drawer) */}
            <div
                className={`lg:hidden fixed top-0 ${dir === 'ltr' ? 'left-0' : 'right-0'} bottom-0 z-50 transition-transform duration-300 ease-in-out ${
                    isSidebarOpen ? 'translate-x-0' : (dir === 'ltr' ? '-translate-x-full' : 'translate-x-full')
                }`}
            >
                <div onClick={e => e.stopPropagation()}>
                     <Sidebar onLinkClick={() => setIsSidebarOpen(false)} />
                </div>
            </div>

            {/* Desktop Sidebar */}
            <div className="hidden lg:flex sticky top-0 h-screen">
                <Sidebar />
            </div>

            <div className="flex-1 flex flex-col max-w-full overflow-hidden">
                <Header onMenuClick={() => setIsSidebarOpen(true)} />
                <main className="flex-1 bg-gray-50 dark:bg-gray-950 overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

const AdminLayout: React.FC = () => {
  return (
      <AdminLayoutContent />
  );
};

export default AdminLayout;
