


import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { useData } from '../context/DataContext';
import type { AdminCustomer } from '../types';
import * as Icons from './Icons';
import CustomerForm from './CustomerForm';
import ConfirmationModal from './ConfirmationModal';

const CustomersPage: React.FC = () => {
    const { t, formatCurrency } = useAppContext();
    const { customers, trashCustomer } = useData();
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCustomer, setEditingCustomer] = useState<AdminCustomer | null>(null);
    const [confirmingDelete, setConfirmingDelete] = useState<string | null>(null);

    const filteredCustomers = useMemo(() => {
        return customers.filter(customer =>
            customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            customer.email.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [customers, searchTerm]);

    const handleAddCustomer = () => {
        setEditingCustomer(null);
        setIsModalOpen(true);
    };

    const handleEditCustomer = (customer: AdminCustomer) => {
        setEditingCustomer(customer);
        setIsModalOpen(true);
    };
    
    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingCustomer(null);
    };

    const handleDeleteConfirm = () => {
        if (confirmingDelete) {
            trashCustomer(confirmingDelete);
        }
        setConfirmingDelete(null);
    };

    return (
        <>
            <div className="p-4 sm:p-6 lg:p-8 space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                    <div>
                        <h1 className="text-2xl font-bold font-poppins text-gray-900 dark:text-white">{t('allCustomers')}</h1>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t('customersSubtext')}</p>
                    </div>
                    <button 
                        onClick={handleAddCustomer}
                        className="w-full sm:w-auto bg-blue-600 text-white px-4 py-2.5 rounded-md font-semibold text-sm hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                    >
                        <Icons.PlusIcon className="w-4 h-4" />
                        {t('addCustomer')}
                    </button>
                </div>

                {/* Filters and Table */}
                <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm overflow-hidden">
                    <div className="p-5 border-b border-gray-200 dark:border-gray-800">
                        <div className="relative w-full sm:max-w-xs">
                            <Icons.SearchIcon className="absolute top-1/2 left-3 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder={t('searchCustomers')}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-9 pr-3 py-2 w-full bg-gray-100 dark:bg-gray-800 text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-gray-600 dark:text-gray-400">
                            <thead className="bg-gray-50 dark:bg-gray-800 text-xs text-gray-700 dark:text-gray-400 uppercase">
                                <tr>
                                    <th scope="col" className="px-6 py-3">{t('customer')}</th>
                                    <th scope="col" className="px-6 py-3">{t('totalSpent')}</th>
                                    <th scope="col" className="px-6 py-3">{t('joinDate')}</th>
                                    <th scope="col" className="px-6 py-3 text-right">{t('actions')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredCustomers.map((customer) => (
                                    <tr key={customer.id} className="bg-white dark:bg-gray-900 border-b dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <img src={customer.avatarUrl} alt={customer.name} className="w-10 h-10 rounded-full object-cover" />
                                                <div>
                                                    <p className="font-medium text-gray-900 dark:text-white">{customer.name}</p>
                                                    <p className="text-xs text-gray-500 dark:text-gray-400">{customer.email}</p>
                                                    <p className="text-xs text-gray-500 dark:text-gray-400">{customer.phoneNumber}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 font-medium text-gray-800 dark:text-gray-200">
                                            {formatCurrency(customer.totalSpent)}
                                        </td>
                                        <td className="px-6 py-4">{customer.joinDate}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex justify-end items-center gap-3">
                                                <button onClick={() => alert('Viewing orders for ' + customer.name)} className="p-1 text-gray-500 hover:text-blue-600 dark:hover:text-blue-400" title={t('viewCustomerOrders')}>
                                                    <Icons.OrdersIcon className="w-5 h-5"/>
                                                </button>
                                                <a href={`https://wa.me/${customer.phoneNumber.replace(/\\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="p-1 text-gray-500 hover:text-green-600 dark:hover:text-green-400" title="Contact on WhatsApp">
                                                    <Icons.WhatsAppIcon className="w-5 h-5"/>
                                                </a>
                                                 <button onClick={() => handleEditCustomer(customer)} className="p-1 text-gray-500 hover:text-blue-600 dark:hover:text-blue-400" title={t('editCustomer')}>
                                                    <Icons.PencilIcon className="w-5 h-5"/>
                                                </button>
                                                <button onClick={() => setConfirmingDelete(customer.id)} className="p-1 text-gray-500 hover:text-red-600 dark:hover:text-red-500" title={t('deleteCustomer')}>
                                                    <Icons.TrashIcon className="w-5 h-5"/>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {filteredCustomers.length === 0 && (
                        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                            No customers found.
                        </div>
                    )}
                </div>
            </div>
            {isModalOpen && (
                <CustomerForm customer={editingCustomer} onClose={handleCloseModal} />
            )}
            <ConfirmationModal
                isOpen={!!confirmingDelete}
                onClose={() => setConfirmingDelete(null)}
                onConfirm={handleDeleteConfirm}
                title="Move Customer to Trash"
                message="⚠️ Are you sure you want to move this customer to the trash bin?"
            />
        </>
    );
};

export default CustomersPage;