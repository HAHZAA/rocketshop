

import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { useData } from '../context/DataContext';
import type { AdminOrder, PaymentDetails } from '../types';
import * as Icons from './Icons';
import OrderForm from './OrderForm'; 
import OrderDetailsModal from './OrderDetailsModal';
import OrderDescriptionModal from './OrderDescriptionModal';
import ConfirmationModal from './ConfirmationModal';

const OrdersPage: React.FC = () => {
    const { t, formatCurrency } = useAppContext();
    const { orders, trashOrder } = useData();
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
    const [editingOrder, setEditingOrder] = useState<AdminOrder | null>(null);
    const [viewingOrder, setViewingOrder] = useState<AdminOrder | null>(null);
    const [viewingDescriptionOrder, setViewingDescriptionOrder] = useState<AdminOrder | null>(null);
    const [confirmingDelete, setConfirmingDelete] = useState<string | null>(null);

    const filteredOrders = useMemo(() => {
        return orders.filter(order => {
            const lowerSearchTerm = searchTerm.toLowerCase();
            const matchesSearch = (order.orderNumber && order.orderNumber.includes(lowerSearchTerm)) ||
                                  order.customerName.toLowerCase().includes(lowerSearchTerm) ||
                                  order.productName.toLowerCase().includes(lowerSearchTerm);
            const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
            return matchesSearch && matchesStatus;
        }).sort((a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime());
    }, [orders, searchTerm, statusFilter]);
    
    const statuses = ['All', 'Paid', 'Pending', 'Shipped', 'Cancelled'];

    const handleAddOrder = () => {
        setEditingOrder(null);
        setIsOrderModalOpen(true);
    };

    const handleEditOrder = (order: AdminOrder) => {
        setEditingOrder(order);
        setIsOrderModalOpen(true);
    };

    const handleCloseModal = (newOrderId?: string) => {
        // Notification logic is now centralized in addOrder
        setIsOrderModalOpen(false);
        setEditingOrder(null);
    };

    const handleDeleteConfirm = () => {
        if (confirmingDelete) {
            trashOrder(confirmingDelete);
        }
        setConfirmingDelete(null);
    };

    const fulfillmentStatusColorMap: { [key in AdminOrder['status']]: string } = {
        Paid: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
        Pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
        Shipped: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
        Cancelled: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
    };

    const paymentStatusColorMap: { [key in PaymentDetails['status']]: string } = {
        Paid: 'bg-[#16A34A] text-white dark:bg-[#22C55E]',
        Pending: 'bg-[#EAB308] text-black dark:bg-[#FACC15] dark:text-black',
        'Awaiting Payment': 'bg-gray-400 text-white dark:bg-gray-600',
        Failed: 'bg-[#DC2626] text-white dark:bg-[#EF4444]',
    };

    return (
        <>
            <div className="p-4 sm:p-6 lg:p-8 space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                    <div>
                        <h1 className="text-2xl font-bold font-poppins text-gray-900 dark:text-white">{t('allOrders')}</h1>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t('ordersSubtext')}</p>
                    </div>
                    <button 
                        onClick={handleAddOrder}
                        className="w-full sm:w-auto bg-blue-600 text-white px-4 py-2.5 rounded-md font-semibold text-sm hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                    >
                        <Icons.PlusIcon className="w-4 h-4" />
                        {t('addOrder')}
                    </button>
                </div>

                {/* Filters and Table */}
                <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm overflow-hidden">
                    <div className="p-5 border-b border-gray-200 dark:border-gray-800">
                        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                            <div className="relative w-full sm:max-w-xs">
                                <Icons.SearchIcon className="absolute top-1/2 left-3 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder={t('searchOrders')}
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-9 pr-3 py-2 w-full bg-gray-100 dark:bg-gray-800 text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div className="flex items-center gap-2 w-full sm:w-auto">
                                <select
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                    className="w-full sm:w-auto px-3 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    {statuses.map(s => (
                                        <option key={s} value={s}>
                                            {s === 'All' ? t('allStatuses') : t(s.toLowerCase() as keyof typeof import('../constants').TRANSLATIONS)}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-gray-600 dark:text-gray-400">
                            <thead className="bg-gray-50 dark:bg-gray-800 text-xs text-gray-700 dark:text-gray-400 uppercase">
                                <tr>
                                    <th scope="col" className="px-6 py-3">Order #</th>
                                    <th scope="col" className="px-6 py-3">{t('customer')}</th>
                                    <th scope="col" className="px-6 py-3">Payment Method</th>
                                    <th scope="col" className="px-6 py-3">Payment Status</th>
                                    <th scope="col" className="px-6 py-3">Fulfillment Status</th>
                                    <th scope="col" className="px-6 py-3">{t('price')}</th>
                                    <th scope="col" className="px-6 py-3">{t('orderDate')}</th>
                                    <th scope="col" className="px-6 py-3 text-right">{t('actions')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredOrders.map((order, index) => {
                                    const hasDescriptions = !!order.designNotes && order.designNotes.trim() !== '';

                                    return (
                                    <tr key={order.id} className="bg-white dark:bg-gray-900 border-b dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                        <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">#{order.orderNumber}</td>
                                        <td className="px-6 py-4">{order.customerName}</td>
                                        <td className="px-6 py-4">{order.paymentDetails.method}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${paymentStatusColorMap[order.paymentDetails.status]}`}>
                                                {order.paymentDetails.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${fulfillmentStatusColorMap[order.status]}`}>
                                                {t(order.status.toLowerCase() as keyof typeof import('../constants').TRANSLATIONS)}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">{formatCurrency(order.price)}</td>
                                        <td className="px-6 py-4">{order.orderDate}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex justify-end items-center gap-3">
                                                <button 
                                                    onClick={() => setViewingDescriptionOrder(order)} 
                                                    className="p-1 text-gray-500 hover:text-purple-600 dark:hover:text-purple-400 disabled:opacity-50 disabled:cursor-not-allowed" 
                                                    title="View Design Instructions"
                                                    disabled={!hasDescriptions}
                                                >
                                                    <Icons.ChatBubbleIcon className="w-5 h-5"/>
                                                </button>
                                                <button onClick={() => setViewingOrder(order)} className="p-1 text-gray-500 hover:text-blue-600 dark:hover:text-blue-400" title={t('viewDetails')}>
                                                    <Icons.EyeIcon className="w-5 h-5"/>
                                                </button>
                                                <button onClick={() => handleEditOrder(order)} className="p-1 text-gray-500 hover:text-blue-600 dark:hover:text-blue-400" title={t('editOrder')}>
                                                    <Icons.PencilIcon className="w-5 h-5"/>
                                                </button>
                                                <button onClick={() => setConfirmingDelete(order.id)} className="p-1 text-gray-500 hover:text-red-600 dark:hover:text-red-500" title={t('deleteOrder')}>
                                                    <Icons.TrashIcon className="w-5 h-5"/>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )})}
                            </tbody>
                        </table>
                    </div>
                     {filteredOrders.length === 0 && (
                        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                            No orders found.
                        </div>
                    )}
                </div>
            </div>
            {isOrderModalOpen && (
                <OrderForm order={editingOrder} onClose={handleCloseModal} />
            )}
            {viewingOrder && (
                <OrderDetailsModal order={viewingOrder} onClose={() => setViewingOrder(null)} />
            )}
            {viewingDescriptionOrder && (
                <OrderDescriptionModal order={viewingDescriptionOrder} onClose={() => setViewingDescriptionOrder(null)} />
            )}
            <ConfirmationModal
                isOpen={!!confirmingDelete}
                onClose={() => setConfirmingDelete(null)}
                onConfirm={handleDeleteConfirm}
                title="Move Order to Trash"
                message="⚠️ Are you sure you want to move this order to the trash bin?"
            />
        </>
    );
};

export default OrdersPage;
