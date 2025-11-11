

import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { useAdminUI } from '../context/AdminUIContext';
import type { AdminUser, AdminNotification, Language } from '../types';
import * as Icons from './Icons';

type ProfileTab = 'view' | 'edit' | 'notifications';

const ProfilePage: React.FC = () => {
    const { t, language, setLanguage, dir } = useAppContext();
    const { user: currentUser } = useAuth();
    const { theme, toggleTheme } = useAdminUI();
    const [searchParams, setSearchParams] = useSearchParams();

    const [activeTab, setActiveTab] = useState<ProfileTab>(() => {
        const tab = searchParams.get('tab');
        return tab === 'edit' || tab === 'notifications' ? tab : 'view';
    });
    
    const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
    const langMenuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
                setIsLangMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [langMenuRef]);

    const handleLangChange = (lang: Language) => {
        setLanguage(lang);
        setIsLangMenuOpen(false);
    };

    useEffect(() => {
        const tab = searchParams.get('tab');
        if (tab === 'view' || tab === 'edit' || tab === 'notifications') {
            setActiveTab(tab);
        } else {
            setActiveTab('view');
        }
    }, [searchParams]);

    if (!currentUser) {
        return <div className="p-8">Error: Current user not found.</div>;
    }

    const handleTabChange = (tab: ProfileTab) => {
        setActiveTab(tab);
        setSearchParams({ tab });
    };

    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <img src={currentUser.avatarUrl} alt="User Avatar" className="w-20 h-20 rounded-full" />
                    <div>
                        <h1 className="text-2xl font-bold font-poppins text-gray-900 dark:text-white">{currentUser.name}</h1>
                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-full inline-block mt-1">
                            {t(currentUser.role.toLowerCase() === 'customer' ? 'customerRole' : currentUser.role.toLowerCase() as keyof typeof import('../constants').TRANSLATIONS)}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-4 self-start sm:self-center">
                    <button
                        type="button"
                        onClick={toggleTheme}
                        className="p-1.5 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                        aria-label="Toggle theme"
                    >
                        {theme === 'light' ? <Icons.MoonIcon className="w-6 h-6" /> : <Icons.SunIcon className="w-6 h-6" />}
                    </button>
    
                    <div className="relative" ref={langMenuRef}>
                        <button onClick={() => setIsLangMenuOpen(!isLangMenuOpen)} className="flex items-center gap-1 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                            <Icons.GlobeIcon className="w-6 h-6" />
                            <span className="font-semibold uppercase">{language}</span>
                            <Icons.ChevronDownIcon className={`w-4 h-4 transition-transform ${isLangMenuOpen ? 'rotate-180' : ''}`} />
                        </button>
                        {isLangMenuOpen && (
                            <div className={`absolute top-full mt-2 ${dir === 'ltr' ? 'right-0' : 'left-0'} bg-white dark:bg-gray-800 rounded-md shadow-lg border border-gray-200 dark:border-gray-700 w-24 z-20`}>
                                <button onClick={() => handleLangChange('en')} className="block w-full text-start px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">EN</button>
                                <button onClick={() => handleLangChange('fr')} className="block w-full text-start px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">FR</button>
                                <button onClick={() => handleLangChange('ar')} className="block w-full text-start px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">AR</button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div>
                <div className="border-b border-gray-200 dark:border-gray-700">
                    <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                        <TabButton name="view" label="Profile" isActive={activeTab === 'view'} onClick={handleTabChange} />
                        <TabButton name="edit" label="Edit Profile" isActive={activeTab === 'edit'} onClick={handleTabChange} />
                        <TabButton name="notifications" label="Notifications" isActive={activeTab === 'notifications'} onClick={handleTabChange} />
                    </nav>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-sm">
                {activeTab === 'view' && <ViewProfileTab user={currentUser} onSwitchToEdit={() => handleTabChange('edit')} />}
                {activeTab === 'edit' && <EditProfileTab user={currentUser} onSave={() => handleTabChange('view')} />}
                {activeTab === 'notifications' && <NotificationsTab userId={currentUser.id} />}
            </div>
        </div>
    );
};

const TabButton: React.FC<{ name: ProfileTab, label: string, isActive: boolean, onClick: (tab: ProfileTab) => void }> = ({ name, label, isActive, onClick }) => (
    <button
        onClick={() => onClick(name)}
        className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
            isActive
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:border-gray-600'
        }`}
    >
        {label}
    </button>
);

// --- View Profile Tab ---
const ViewProfileTab: React.FC<{ user: AdminUser, onSwitchToEdit: () => void }> = ({ user, onSwitchToEdit }) => (
    <div>
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold font-poppins text-gray-900 dark:text-white">Personal Information</h2>
            <button onClick={onSwitchToEdit} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">Edit Profile</button>
        </div>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-6">
            <InfoItem label="Full Name" value={user.name} />
            <InfoItem label="Email Address" value={user.email} />
            <InfoItem label="Phone Number" value={user.phoneNumber || 'Not provided'} />
            <InfoItem label="Role" value={user.role} />
        </dl>
    </div>
);

const InfoItem: React.FC<{ label: string, value: string }> = ({ label, value }) => (
    <div>
        <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</dt>
        <dd className="mt-1 text-sm text-gray-900 dark:text-white">{value}</dd>
    </div>
);

// --- Edit Profile Tab ---
const EditProfileTab: React.FC<{ user: AdminUser, onSave: () => void }> = ({ user, onSave }) => {
    const { updateUser } = useData();
    const { addNotification } = useNotification();
    const [formData, setFormData] = useState({
        name: user.name,
        email: user.email,
        phoneNumber: user.phoneNumber || '',
        avatarUrl: user.avatarUrl,
        password: '',
        confirmPassword: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    
    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            if (!['image/png', 'image/jpeg', 'image/gif'].includes(file.type)) {
                addNotification('Please upload a valid image file (PNG, JPG, GIF).', 'error');
                return;
            }
            const reader = new FileReader();
            reader.onload = (event) => {
                if (event.target?.result) {
                    setFormData(prev => ({ ...prev, avatarUrl: event.target.result as string }));
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Password validation
        if (formData.password && formData.password !== formData.confirmPassword) {
            addNotification("Passwords do not match.", 'error');
            return;
        }
        
        // Update the general user profile data in DataContext
        updateUser({
            ...user,
            name: formData.name,
            email: formData.email,
            phoneNumber: formData.phoneNumber,
            avatarUrl: formData.avatarUrl,
        });

        // Specifically handle updating the persistent admin login credentials
        if (user.role === 'Admin') {
            const CREDENTIALS_STORAGE_KEY = 'rocketshop_admin_credentials';
            const savedCredsJson = localStorage.getItem(CREDENTIALS_STORAGE_KEY);
            const currentCreds = savedCredsJson 
                ? JSON.parse(savedCredsJson) 
                : { email: 'admin@rocketshop.com', password: 'admin123' };

            const emailChanged = formData.email !== currentCreds.email;
            const passwordChanged = formData.password.length > 0;

            if (emailChanged || passwordChanged) {
                const newCredentials = {
                    email: formData.email,
                    password: passwordChanged ? formData.password : currentCreds.password,
                };
                localStorage.setItem(CREDENTIALS_STORAGE_KEY, JSON.stringify(newCredentials));
                addNotification("Admin login credentials updated.", 'success');
            }
        }
        
        addNotification("Profile updated successfully!", "success");
        onSave();
    };

    const inputClasses = "mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900 sm:text-sm";

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
             <h2 className="text-lg font-semibold font-poppins text-gray-900 dark:text-white">Edit Information</h2>

            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Profile Photo</label>
                <div className="mt-2">
                    <div className="relative group w-24 h-24">
                        <img src={formData.avatarUrl} alt="Avatar" className="w-24 h-24 rounded-full object-cover" />
                        <label 
                            htmlFor="avatar-upload" 
                            className="absolute inset-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 text-white rounded-full cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                            <Icons.PencilIcon className="w-8 h-8"/>
                            <span className="sr-only">Change profile photo</span>
                        </label>
                    </div>
                    <input
                        id="avatar-upload"
                        type="file"
                        onChange={handleAvatarChange}
                        className="hidden"
                        accept="image/png, image/jpeg, image/gif"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className={inputClasses} />
                </div>
                 <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email Address</label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className={inputClasses} />
                </div>
                 <div>
                    <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Phone Number</label>
                    <input type="tel" id="phoneNumber" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} className={inputClasses} />
                </div>
                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">New Password</label>
                    <div className="relative">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className={inputClasses}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 dark:text-gray-400"
                            aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                            {showPassword ? <Icons.EyeSlashIcon className="h-5 w-5"/> : <Icons.EyeIcon className="h-5 w-5"/>}
                        </button>
                    </div>
                </div>
                <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Confirm New Password</label>
                     <div className="relative">
                        <input
                            type={showConfirmPassword ? 'text' : 'password'}
                            id="confirmPassword"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            className={inputClasses}
                        />
                         <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 dark:text-gray-400"
                            aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                        >
                            {showConfirmPassword ? <Icons.EyeSlashIcon className="h-5 w-5"/> : <Icons.EyeIcon className="h-5 w-5"/>}
                        </button>
                    </div>
                </div>
            </div>
            <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={onSave} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white dark:bg-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-600">Cancel</button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">Save Changes</button>
            </div>
        </form>
    );
};

// --- Notifications Tab ---
const NotificationsTab: React.FC<{ userId: string }> = ({ userId }) => {
    const { notifications, markAllNotificationsAsRead } = useData();
    const navigate = useNavigate();
    const userNotifications = notifications.filter(n => n.userId === userId).sort((a,b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    const iconMap: { [key in AdminNotification['type']]: React.ReactNode } = {
        order: <Icons.ShoppingBagIcon className="w-6 h-6 text-blue-500" />,
        customer: <Icons.UserGroupIcon className="w-6 h-6 text-green-500" />,
        security: <Icons.ShieldCheckIcon className="w-6 h-6 text-red-500" />,
        info: <Icons.InformationCircleIcon className="w-6 h-6 text-yellow-500" />,
        payment: <Icons.CreditCardIcon className="w-6 h-6 text-purple-500" />,
    };

    const handleNotificationClick = (notification: AdminNotification) => {
        if(notification.link) {
            navigate(notification.link);
        }
    }
    
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                 <h2 className="text-lg font-semibold font-poppins text-gray-900 dark:text-white">Your Notifications</h2>
                 <button onClick={() => markAllNotificationsAsRead(userId)} className="px-4 py-2 text-sm font-medium text-blue-600 dark:text-blue-400 rounded-md hover:bg-blue-50 dark:hover:bg-blue-900/50">Mark all as read</button>
            </div>
            <ul className="divide-y divide-gray-200 dark:divide-gray-800">
                {userNotifications.length > 0 ? userNotifications.map(noti => (
                    <li key={noti.id} onClick={() => handleNotificationClick(noti)} className={`p-4 flex items-start gap-4 transition-colors ${noti.link ? 'cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50' : ''}`}>
                        <div className="flex-shrink-0 mt-0.5">{iconMap[noti.type]}</div>
                        <div className="flex-grow">
                            <p className="text-sm text-gray-800 dark:text-gray-200">{noti.message}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{new Date(noti.timestamp).toLocaleString()}</p>
                        </div>
                        {!noti.isRead && <div className="w-2.5 h-2.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0" aria-label="Unread"></div>}
                    </li>
                )) : (
                    <li className="text-center py-10 text-gray-500 dark:text-gray-400">You have no notifications.</li>
                )}
            </ul>
        </div>
    );
}

export default ProfilePage;
