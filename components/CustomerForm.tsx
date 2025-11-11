





import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { useData } from '../context/DataContext';
import { useNotification } from '../context/NotificationContext';
import type { AdminCustomer } from '../types';
import { CloseIcon } from './Icons';
import { formatPhoneNumber } from '../services/phoneUtils';

interface CustomerFormProps {
    customer: AdminCustomer | null;
    onClose: () => void;
}

const CustomerForm: React.FC<CustomerFormProps> = ({ customer, onClose }) => {
    const { t } = useAppContext();
    const { addCustomer, updateCustomer, settings } = useData();
    const { addNotification } = useNotification();

    const [formData, setFormData] = useState<Omit<AdminCustomer, 'id'>>({
        name: '',
        email: '',
        phoneNumber: '',
        totalSpent: 0,
        joinDate: new Date().toISOString().split('T')[0],
        avatarUrl: `https://picsum.photos/seed/${Date.now()}/100/100`
    });

    useEffect(() => {
        if (customer) {
            setFormData(customer);
        } else {
            setFormData({
                name: '',
                email: '',
                phoneNumber: '',
                totalSpent: 0,
                joinDate: new Date().toISOString().split('T')[0],
                avatarUrl: `https://picsum.photos/seed/${Date.now()}/100/100`
            });
        }
    }, [customer]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'totalSpent' ? Number(value) : value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        const formattedPhoneNumber = formatPhoneNumber(formData.phoneNumber, settings.defaultCountryCode || '213');

        if (!formattedPhoneNumber) {
            addNotification('Invalid phone number. Please check the format.', 'error');
            return;
        }

        const customerData = { ...formData, phoneNumber: formattedPhoneNumber };

        if (customer) {
            updateCustomer({ ...customerData, id: customer.id });
        } else {
            addCustomer(customerData);
        }
        onClose();
    };

    const isEditing = customer !== null;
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
                        {isEditing ? t('editCustomer') : t('addCustomer')}
                    </h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800 dark:hover:text-gray-200">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('customer')} Name</label>
                        <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className={inputClasses} />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('email')}</label>
                        <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className={inputClasses} />
                    </div>
                     <div>
                        <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('phoneNumber')}</label>
                        <input type="tel" id="phoneNumber" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} required className={inputClasses} />
                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Local numbers (e.g., 06...) will be auto-formatted to international (e.g., 2136...).</p>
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

export default CustomerForm;