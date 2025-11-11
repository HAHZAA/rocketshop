

import React, { useMemo, useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { useData } from '../context/DataContext';
import type { AnalyticsSession, AnalyticsEvent, AdminOrder } from '../types';
import * as Icons from './Icons';

type DateRange = '7d' | '30d' | '365d';

// --- Reusable Components ---

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode; }> = ({ title, value, icon }) => (
    <div className="bg-white dark:bg-gray-900 p-5 rounded-lg shadow-sm">
        <div className="flex items-start justify-between">
            <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
                <p className="text-2xl font-semibold font-poppins text-gray-800 dark:text-white mt-1">{value}</p>
            </div>
            <div className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-full p-2">
                {icon}
            </div>
        </div>
    </div>
);

const SalesChart: React.FC<{ orders: AdminOrder[] }> = ({ orders }) => {
    const { t, formatCurrency } = useAppContext();

    const salesData = useMemo(() => {
        if (orders.length === 0) return [];
        const salesByDay: { [key: string]: number } = {};
        orders.forEach(order => {
            const day = new Date(order.orderDate).toLocaleDateString();
            salesByDay[day] = (salesByDay[day] || 0) + order.price;
        });
        return Object.entries(salesByDay).map(([date, sales]) => ({ date, sales })).sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    }, [orders]);

    if (salesData.length < 2) {
        return (
            <div className="bg-white dark:bg-gray-900 p-5 rounded-lg shadow-sm min-h-[300px] flex flex-col">
                <h3 className="text-lg font-semibold font-poppins text-gray-800 dark:text-white mb-4">{t('salesOverTime')}</h3>
                <div className="flex-grow flex items-center justify-center text-gray-500 dark:text-gray-400">
                    Not enough data to display a chart.
                </div>
            </div>
        )
    }

    // Chart dimensions and scales
    const width = 500, height = 250, margin = { top: 20, right: 20, bottom: 30, left: 50 };
    const maxSales = Math.max(...salesData.map(d => d.sales));
    const xScale = (index: number) => margin.left + (index / (salesData.length - 1)) * (width - margin.left - margin.right);
    const yScale = (sales: number) => height - margin.bottom - (sales / maxSales) * (height - margin.top - margin.bottom);
    const linePath = salesData.map((d, i) => `${i === 0 ? 'M' : 'L'} ${xScale(i)} ${yScale(d.sales)}`).join(' ');

    return (
        <div className="bg-white dark:bg-gray-900 p-5 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold font-poppins text-gray-800 dark:text-white mb-4">{t('salesOverTime')}</h3>
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
                {/* Y-axis grid lines and labels */}
                {[0, 0.25, 0.5, 0.75, 1].map(tick => (
                    <g key={tick} transform={`translate(0, ${yScale(tick * maxSales)})`}>
                        <line x1={margin.left} x2={width - margin.right} stroke="currentColor" className="text-gray-200 dark:text-gray-700" strokeDasharray="2,3"/>
                        <text x={margin.left - 8} dy="0.32em" textAnchor="end" className="text-xs fill-current text-gray-400 dark:text-gray-500">
                            {formatCurrency(tick * maxSales).replace(/(\.00|,00)/, '')}
                        </text>
                    </g>
                ))}
                <path d={linePath} fill="none" stroke="#4f46e5" strokeWidth="2" />
            </svg>
        </div>
    );
};

const ConversionFunnel: React.FC<{ data: { visits: number, checkouts: number, purchases: number } }> = ({ data }) => {
    const { t } = useAppContext();
    const { visits, checkouts, purchases } = data;
    const checkoutRate = visits > 0 ? (checkouts / visits * 100).toFixed(1) : 0;
    const purchaseRate = checkouts > 0 ? (purchases / checkouts * 100).toFixed(1) : 0;

    const FunnelStep: React.FC<{icon: React.ReactNode, title: string, value: number, rate?: string | number, color: string}> = ({ icon, title, value, rate, color}) => (
        <div className="flex items-center gap-4">
            <div className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center ${color}`}>
                {icon}
            </div>
            <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
                <p className="text-xl font-bold text-gray-800 dark:text-white">{value.toLocaleString()}</p>
            </div>
            {rate && <p className="text-sm font-medium text-gray-500 dark:text-gray-400 ms-auto">{rate}% &rarr;</p>}
        </div>
    );

    return (
        <div className="bg-white dark:bg-gray-900 p-5 rounded-lg shadow-sm">
             <h3 className="text-lg font-semibold font-poppins text-gray-800 dark:text-white mb-6">{t('conversionFunnel')}</h3>
             <div className="space-y-6">
                <FunnelStep icon={<Icons.EyeIcon className="w-6 h-6 text-white"/>} title={t('funnelStepVisits')} value={visits} rate={checkoutRate} color="bg-blue-500"/>
                <FunnelStep icon={<Icons.ClipboardDocumentCheckIcon className="w-6 h-6 text-white"/>} title={t('funnelStepCheckout')} value={checkouts} rate={purchaseRate} color="bg-indigo-500"/>
                <FunnelStep icon={<Icons.CreditCardIcon className="w-6 h-6 text-white"/>} title={t('funnelStepPurchases')} value={purchases} color="bg-emerald-500"/>
             </div>
        </div>
    );
};

const TrafficSources: React.FC<{ sessions: AnalyticsSession[], orders: AdminOrder[] }> = ({ sessions, orders }) => {
    const { t, formatCurrency } = useAppContext();

    const sourceData = useMemo(() => {
        const sources: Record<string, { visits: number; revenue: number }> = {};
        sessions.forEach(session => {
            const source = session.attribution.source;
            if (!sources[source]) sources[source] = { visits: 0, revenue: 0 };
            sources[source].visits += 1;
        });

        orders.forEach(order => {
            const source = order.attribution?.source || 'Direct';
             if (!sources[source]) sources[source] = { visits: 0, revenue: 0 };
            sources[source].revenue += order.price;
        });

        return Object.entries(sources).sort(([,a], [,b]) => b.visits - a.visits);
    }, [sessions, orders]);
    
    return (
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold font-poppins text-gray-800 dark:text-white p-5">{t('trafficSources')}</h3>
            <div className="overflow-x-auto">
                 <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 dark:bg-gray-800 text-xs text-gray-700 dark:text-gray-400 uppercase">
                        <tr>
                            <th className="px-6 py-3">{t('platform')}</th>
                            <th className="px-6 py-3 text-right">{t('visits')}</th>
                            <th className="px-6 py-3 text-right">{t('revenue')}</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-600 dark:text-gray-400">
                        {sourceData.map(([source, data]) => (
                            <tr key={source} className="border-t dark:border-gray-800">
                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{source}</td>
                                <td className="px-6 py-4 text-right">{data.visits.toLocaleString()}</td>
                                <td className="px-6 py-4 text-right">{formatCurrency(data.revenue)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};


// --- Main Analytics Page Component ---

const AnalyticsPage: React.FC = () => {
    const { t, formatCurrency } = useAppContext();
    const { analyticsSessions, analyticsEvents, orders } = useData();
    const [dateRange, setDateRange] = useState<DateRange>('30d');
    const [platformFilter, setPlatformFilter] = useState('All');

    const filteredData = useMemo(() => {
        const now = new Date();
        const daysToSubtract = { '7d': 7, '30d': 30, '365d': 365 }[dateRange];
        const startDate = new Date(now.setDate(now.getDate() - daysToSubtract));

        const sessions = analyticsSessions.filter(s => 
            new Date(s.startTime) >= startDate &&
            (platformFilter === 'All' || s.attribution.source === platformFilter)
        );
        
        const sessionIds = new Set(sessions.map(s => s.id));
        
        const events = analyticsEvents.filter(e => sessionIds.has(e.sessionId));
        
        const filteredOrders = orders.filter(o => {
            const orderDate = new Date(o.orderDate);
            const sourceMatch = platformFilter === 'All' || o.attribution?.source === platformFilter;
            return orderDate >= startDate && sourceMatch;
        });

        return { sessions, events, orders: filteredOrders };
    }, [analyticsSessions, analyticsEvents, orders, dateRange, platformFilter]);

    const kpiData = useMemo(() => {
        const totalRevenue = filteredData.orders.reduce((sum, order) => sum + order.price, 0);
        const totalVisits = filteredData.sessions.length;
        const totalConversions = filteredData.events.filter(e => e.name === 'purchase').length;
        const conversionRate = totalVisits > 0 ? (totalConversions / totalVisits) * 100 : 0;
        return { totalRevenue, totalVisits, totalConversions, conversionRate };
    }, [filteredData]);

    const funnelData = useMemo(() => {
        return {
            visits: filteredData.sessions.length,
            checkouts: filteredData.events.filter(e => e.name === 'initiate_checkout').length,
            purchases: filteredData.events.filter(e => e.name === 'purchase').length
        }
    }, [filteredData]);

    const availablePlatforms = ['All', ...Array.from(new Set(analyticsSessions.map(s => s.attribution.source)))];

    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6">
            <div>
                <h1 className="text-2xl font-bold font-poppins text-gray-900 dark:text-white">{t('analytics')}</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t('analyticsSubtext')}</p>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
                {/* Date Range Filter */}
                <div>
                     <span className="text-sm font-medium text-gray-700 dark:text-gray-300 me-2">{t('dateRange')}:</span>
                    <div className="inline-flex rounded-md shadow-sm" role="group">
                        {(['7d', '30d', '365d'] as DateRange[]).map(range => (
                            <button key={range} onClick={() => setDateRange(range)} className={`px-4 py-2 text-sm font-medium border dark:border-gray-700 ${dateRange === range ? 'bg-blue-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700'} first:rounded-s-lg last:rounded-e-lg`}>
                                {t(range === '7d' ? 'last7days' : range === '30d' ? 'last30days' : 'thisYear')}
                            </button>
                        ))}
                    </div>
                </div>
                {/* Platform Filter */}
                <div>
                     <label htmlFor="platformFilter" className="text-sm font-medium text-gray-700 dark:text-gray-300 me-2">{t('platform')}:</label>
                     <select id="platformFilter" value={platformFilter} onChange={e => setPlatformFilter(e.target.value)} className="rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white py-2 px-3 text-sm focus:ring-blue-500 focus:border-blue-500">
                        {availablePlatforms.map(p => <option key={p} value={p}>{p === 'All' ? t('allPlatforms') : p}</option>)}
                     </select>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                 <StatCard title={t('totalRevenue')} value={formatCurrency(kpiData.totalRevenue)} icon={<Icons.DollarSignIcon className="w-5 h-5"/>}/>
                 <StatCard title={t('totalVisits')} value={kpiData.totalVisits.toLocaleString()} icon={<Icons.EyeIcon className="w-5 h-5"/>}/>
                 <StatCard title={t('conversions')} value={kpiData.totalConversions.toLocaleString()} icon={<Icons.ShoppingBagIcon className="w-5 h-5"/>}/>
                 <StatCard title={t('conversionRate')} value={`${kpiData.conversionRate.toFixed(2)}%`} icon={<Icons.ArrowTrendingUpIcon className="w-5 h-5"/>}/>
            </div>

            {/* Charts and Data */}
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <SalesChart orders={filteredData.orders} />
                </div>
                <div className="lg:col-span-1">
                     <ConversionFunnel data={funnelData} />
                </div>
                 <div className="lg:col-span-3">
                    <TrafficSources sessions={filteredData.sessions} orders={filteredData.orders} />
                </div>
            </div>
        </div>
    );
};

export default AnalyticsPage;
