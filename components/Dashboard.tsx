

import React, { useState, useMemo, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { useData } from '../context/DataContext';
import { useNotification } from '../context/NotificationContext';
import type { AdminOrder, SalesDataPoint } from '../types';
import * as Icons from './Icons';
import { Link } from 'react-router-dom';
import ConfirmationModal from './ConfirmationModal';

interface StatCardProps {
    icon: React.ReactNode;
    title: string;
    value: string;
    change?: string;
    changeType?: 'increase' | 'decrease';
}

const StatCard: React.FC<StatCardProps> = ({ icon, title, value, change, changeType }) => (
    <div className="bg-white dark:bg-gray-900 p-5 rounded-lg shadow-sm flex items-start justify-between">
        <div>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
            <p className="text-2xl font-semibold font-poppins text-gray-800 dark:text-white mt-1">{value}</p>
            {change && (
                <p className={`text-xs mt-2 ${changeType === 'increase' ? 'text-green-600' : 'text-red-600'}`}>
                    {change}
                </p>
            )}
        </div>
        <div className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-full p-2">
            {icon}
        </div>
    </div>
);

const SalesChart: React.FC = () => {
    const { t, formatCurrency } = useAppContext();
    const { orders } = useData();
    const [tooltip, setTooltip] = useState<{ x: number; y: number; data: SalesDataPoint } | null>(null);

    const salesData = useMemo(() => {
        if (orders.length === 0) return [];
        
        const monthlySales = orders.reduce((acc, order) => {
            const month = new Date(order.orderDate).toLocaleString('default', { month: 'short', year: 'numeric' });
            acc[month] = (acc[month] || 0) + order.price;
            return acc;
        }, {} as Record<string, number>);

        const sortedMonths = Object.keys(monthlySales).sort((a,b) => new Date(a).getTime() - new Date(b).getTime());

        return sortedMonths.map(month => ({
            month: month.split(' ')[0], // just get month name
            sales: monthlySales[month]
        }));
    }, [orders]);


    if (salesData.length === 0) {
        return (
             <div className="bg-white dark:bg-gray-900 p-5 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold font-poppins text-gray-800 dark:text-white mb-4">{t('salesOverview')}</h3>
                <div className="h-[250px] flex items-center justify-center text-gray-500 dark:text-gray-400">
                    No sales data yet.
                </div>
            </div>
        )
    }

    const width = 500;
    const height = 250;
    const margin = { top: 20, right: 20, bottom: 30, left: 50 };

    const maxSales = Math.max(...salesData.map(d => d.sales), 0);
    const xScale = (index: number) => margin.left + (index / (salesData.length - 1)) * (width - margin.left - margin.right);
    const yScale = (sales: number) => height - margin.bottom - (sales / maxSales) * (height - margin.top - margin.bottom);

    const linePath = salesData
        .map((d, i) => `${i === 0 ? 'M' : 'L'} ${xScale(i)} ${yScale(d.sales)}`)
        .join(' ');

    return (
        <div className="bg-white dark:bg-gray-900 p-5 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold font-poppins text-gray-800 dark:text-white mb-4">{t('salesOverview')}</h3>
            <div className="relative">
                <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
                    <g className="text-xs text-gray-400 dark:text-gray-500">
                        {[0, 0.25, 0.5, 0.75, 1].map(tick => {
                            const y = yScale(tick * maxSales);
                            const value = tick * maxSales;
                            return (
                                <g key={tick} transform={`translate(0, ${y})`}>
                                    <line x1={margin.left} x2={width - margin.right} stroke="currentColor" strokeDasharray="2,3" className="text-gray-200 dark:text-gray-700" />
                                    <text x={margin.left - 8} dy="0.32em" textAnchor="end" className="fill-current">
                                        {value > 1000 ? `${(value/1000).toFixed(0)}k` : value.toFixed(0)}
                                    </text>
                                </g>
                            );
                        })}
                    </g>
                    <g className="text-xs text-gray-500 dark:text-gray-400">
                        {salesData.map((d, i) => (
                            <text key={d.month} x={xScale(i)} y={height - margin.bottom + 15} textAnchor="middle" className="fill-current">
                                {d.month}
                            </text>
                        ))}
                    </g>
                    <path d={linePath} fill="none" stroke="#4f46e5" strokeWidth="2" />
                    {salesData.map((d, i) => (
                        <circle
                            key={d.month}
                            cx={xScale(i)}
                            cy={yScale(d.sales)}
                            r="4"
                            fill="#4f46e5"
                            className="cursor-pointer"
                            onMouseOver={() => setTooltip({ x: xScale(i), y: yScale(d.sales), data: d })}
                            onMouseOut={() => setTooltip(null)}
                        />
                    ))}
                </svg>
                {tooltip && (
                    <div
                        className="absolute bg-gray-800 text-white text-xs rounded py-1 px-2 pointer-events-none"
                        style={{ left: tooltip.x, top: tooltip.y - 40, transform: 'translateX(-50%)' }}
                    >
                        <p>{tooltip.data.month}</p>
                        <p className="font-bold">{formatCurrency(tooltip.data.sales)}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

const LowStockProducts: React.FC = () => {
    const { t } = useAppContext();
    const { products } = useData();

    const lowStockProducts = useMemo(() => 
        products.filter(p => p.stock > 0 && p.stock < 10)
        .sort((a, b) => a.stock - b.stock)
        .slice(0, 5), 
    [products]);

    if (lowStockProducts.length === 0) {
        return (
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm h-full flex flex-col">
                <div className="p-5 border-b border-gray-200 dark:border-gray-800">
                    <h3 className="text-lg font-semibold font-poppins text-gray-800 dark:text-white">{t('lowStockProducts')}</h3>
                </div>
                <div className="flex-grow flex items-center justify-center">
                    <p className="text-sm text-gray-500 dark:text-gray-400">All products are well-stocked!</p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm flex flex-col h-full">
            <div className="p-5 border-b border-gray-200 dark:border-gray-800">
                <h3 className="text-lg font-semibold font-poppins text-gray-800 dark:text-white">{t('lowStockProducts')}</h3>
            </div>
            <ul className="divide-y divide-gray-200 dark:divide-gray-800 flex-grow overflow-y-auto">
                {lowStockProducts.map(product => (
                    <li key={product.id} className="p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800/50">
                        <div className="flex items-center gap-4 overflow-hidden">
                            <div className="w-10 h-10 rounded-md flex-shrink-0 bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                                {product.imageUrls && product.imageUrls.length > 0 ? (
                                    <img src={product.imageUrls[0]} alt={product.name} className="w-full h-full object-cover rounded-md" />
                                ) : (
                                    <Icons.StorefrontIcon className="w-5 h-5 text-gray-300 dark:text-gray-600" />
                                )}
                            </div>
                            <div className="flex-grow overflow-hidden">
                                <p className="font-medium text-sm text-gray-900 dark:text-white truncate">{product.name}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{product.category}</p>
                            </div>
                        </div>
                        <div className="text-right flex-shrink-0 ml-4">
                           <p className="font-semibold text-amber-600 dark:text-amber-400">{product.stock}</p>
                           <p className="text-xs text-gray-500 dark:text-gray-400">{t('inStock')}</p>
                        </div>
                    </li>
                ))}
            </ul>
             <div className="p-4 border-t border-gray-200 dark:border-gray-800 text-center">
                 <Link to="/admin/products?stock_status=low" className="text-sm font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                    {t('viewAll')}
                </Link>
             </div>
        </div>
    );
};


const RecentOrdersTable: React.FC = () => {
    const { t, formatCurrency } = useAppContext();
    const { orders, trashOrder } = useData();
    const [confirmingDelete, setConfirmingDelete] = useState<string | null>(null);

    const handleDeleteConfirm = () => {
        if (confirmingDelete) {
            trashOrder(confirmingDelete);
        }
        setConfirmingDelete(null);
    };

    const statusColorMap: { [key in AdminOrder['status']]: string } = {
        Paid: 'bg-[#16A34A] text-white dark:bg-[#22C55E]',
        Pending: 'bg-[#EAB308] text-black dark:bg-[#FACC15] dark:text-black',
        Shipped: 'bg-blue-600 text-white dark:bg-blue-500',
        Cancelled: 'bg-[#DC2626] text-white dark:bg-[#EF4444]',
    };

    return (
        <>
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-200 dark:border-gray-800">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                     <h3 className="text-lg font-semibold font-poppins text-gray-800 dark:text-white">{t('recentOrders')}</h3>
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-600 dark:text-gray-400">
                    <thead className="bg-gray-50 dark:bg-gray-800 text-xs text-gray-700 dark:text-gray-400 uppercase">
                        <tr>
                            <th scope="col" className="px-6 py-3">Order #</th>
                            <th scope="col" className="px-6 py-3">{t('customer')}</th>
                            <th scope="col" className="px-6 py-3">{t('price')}</th>
                            <th scope="col" className="px-6 py-3">{t('status')}</th>
                            <th scope="col" className="px-6 py-3">{t('orderDate')}</th>
                            <th scope="col" className="px-6 py-3 text-center">{t('actions')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.length > 0 ? orders.slice(0, 5).map((order) => (
                            <tr key={order.id} className="bg-white dark:bg-gray-900 border-b dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">#{order.orderNumber}</td>
                                <td className="px-6 py-4">{order.customerName}</td>
                                <td className="px-6 py-4">{formatCurrency(order.price)}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColorMap[order.status]}`}>
                                        {t(order.status.toLowerCase() as keyof typeof import('../constants').TRANSLATIONS)}
                                    </span>
                                </td>
                                <td className="px-6 py-4">{order.orderDate}</td>
                                <td className="px-6 py-4 text-center">
                                    <button onClick={() => setConfirmingDelete(order.id)} className="p-1 text-gray-500 hover:text-red-600 dark:hover:text-red-500">
                                        <Icons.TrashIcon className="w-5 h-5"/>
                                    </button>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan={6} className="text-center py-10 text-gray-500 dark:text-gray-400">
                                    No recent orders.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
             <div className="p-4 border-t border-gray-200 dark:border-gray-800 text-center">
                 <Link to="/admin/orders" className="text-sm font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                    {t('viewAll')} {t('orders')}
                </Link>
             </div>
        </div>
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

const Dashboard: React.FC = () => {
    const { t, formatCurrency } = useAppContext();
    const { orders, customers, products } = useData();
    const { addNotification } = useNotification();

    const lowStockCount = useMemo(() => products.filter(p => p.stock > 0 && p.stock < 10).length, [products]);

    useEffect(() => {
        if (lowStockCount > 0) {
            addNotification(`${lowStockCount} ${t('lowStockAlert')}`, 'info');
        }
    }, [lowStockCount, addNotification, t]);


    const stats = useMemo(() => {
        const today = new Date().toDateString();
        const thisMonth = new Date().getMonth();
        const thisYear = new Date().getFullYear();

        const dailyRevenue = orders
            .filter(o => new Date(o.orderDate).toDateString() === today)
            .reduce((sum, o) => sum + o.price, 0);

        const monthlyRevenue = orders
            .filter(o => {
                const orderDate = new Date(o.orderDate);
                return orderDate.getMonth() === thisMonth && orderDate.getFullYear() === thisYear;
            })
            .reduce((sum, o) => sum + o.price, 0);

        const totalOrders = orders.length;
        const totalCustomers = customers.length;

        return { dailyRevenue, monthlyRevenue, totalOrders, totalCustomers };
    }, [orders, customers]);

    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold font-poppins text-gray-900 dark:text-white">{t('welcomeBack')} Admin!</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t('dashboardSubtext')}</p>
                </div>
                <Link to="/admin/products" className="w-full sm:w-auto bg-blue-600 text-white px-4 py-2.5 rounded-md font-semibold text-sm hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                    <Icons.PlusIcon className="w-4 h-4" />
                    {t('addProduct')}
                </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <StatCard 
                    icon={<Icons.DollarSignIcon className="w-5 h-5"/>} 
                    title={t('dailyRevenue')} 
                    value={formatCurrency(stats.dailyRevenue)}
                />
                <StatCard 
                    icon={<Icons.ShoppingBagIcon className="w-5 h-5"/>} 
                    title={t('totalOrders')} 
                    value={stats.totalOrders.toLocaleString()}
                />
                <StatCard 
                    icon={<Icons.CustomersIcon className="w-5 h-5"/>} 
                    title={t('newCustomers')} 
                    value={stats.totalCustomers.toLocaleString()}
                />
                <StatCard 
                    icon={<Icons.DollarSignIcon className="w-5 h-5"/>} 
                    title={t('monthlyRevenue')} 
                    value={formatCurrency(stats.monthlyRevenue)}
                />
            </div>
            
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2">
                    <SalesChart />
                </div>
                <div className="xl:col-span-1">
                    <LowStockProducts />
                </div>
                <div className="xl:col-span-3">
                    <RecentOrdersTable />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
