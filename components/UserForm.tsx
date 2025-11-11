

import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { useData } from '../context/DataContext';
import type { AdminUser, UserRole } from '../types';
import { CloseIcon } from './Icons';

interface UserFormProps {
    user: AdminUser | null;
    onClose: () => void;
}

const UserForm: React.FC<UserFormProps> = ({ user, onClose }) => {
    const { t } = useAppContext();
    const { addUser, updateUser } = useData();
    const [formData, setFormData] = useState<Omit<AdminUser, 'id'>>({
        name: '',
        email: '',
        role: 'Staff',
        avatarUrl: `https://picsum.photos/seed/${Date.now()}/100/100`,
    });

    useEffect(() => {
        if (user) {
            setFormData(user);
        } else {
             setFormData({
                name: '',
                email: '',
                role: 'Staff',
                avatarUrl: `https://picsum.photos/seed/${Date.now()}/100/100`,
            });
        }
    }, [user]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (user) {
            updateUser({ ...formData, id: user.id });
        } else {
            addUser(formData);
        }
        onClose();
    };

    const isEditing = user !== null;
    const roles: UserRole[] = ['Admin', 'Manager', 'Staff', 'Customer'];
    const inputClasses = "mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900 sm:text-sm";


    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 z-40 flex justify-center items-center"
            onClick={onClose}
        >
            <div 
                className="bg-white dark:bg-gray-900 rounded-lg shadow-xl w-full max-w-lg m-4"
                onClick={e => e.stopPropagation()}
            >
                <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
                    <h2 className="text-xl font-bold font-poppins text-gray-900 dark:text-white">
                        {isEditing ? t('editUser') : t('inviteUser')}
                    </h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800 dark:hover:text-gray-200">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                        <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className={inputClasses} />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('email')}</label>
                        <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className={inputClasses} />
                    </div>
                     <div>
                        <label htmlFor="role" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('role')}</label>
                        <select id="role" name="role" value={formData.role} onChange={handleChange} className={inputClasses}>
                           {roles.map(role => (
                               <option key={role} value={role}>{t(role.toLowerCase() === 'customer' ? 'customerRole' : role.toLowerCase() as keyof typeof import('../constants').TRANSLATIONS)}</option>
                           ))}
                        </select>
                    </div>
                     <div className="pt-4 flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white dark:bg-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-600">
                            {t('cancelled')}
                        </button>
                        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700">
                            {t('saveChanges')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UserForm;