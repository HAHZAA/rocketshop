

import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { useData } from '../context/DataContext';
import type { MarketingCampaign } from '../types';
import * as Icons from './Icons';
import CampaignForm from './CampaignForm';
import ConfirmationModal from './ConfirmationModal';

const CampaignsSubPage: React.FC = () => {
    const { t, formatCurrency } = useAppContext();
    const { campaigns, trashCampaign } = useData();
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCampaign, setEditingCampaign] = useState<MarketingCampaign | null>(null);
    const [urlBuilderCampaign, setUrlBuilderCampaign] = useState<MarketingCampaign | null>(null);
    const [confirmingDelete, setConfirmingDelete] = useState<string | null>(null);

    const filteredCampaigns = useMemo(() => {
        return campaigns.filter(campaign => {
            const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesStatus = statusFilter === 'All' || campaign.status === statusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [campaigns, searchTerm, statusFilter]);

    const statuses = ['All', 'Active', 'Paused', 'Completed'];
    
    const handleAddCampaign = () => {
        setEditingCampaign(null);
        setIsModalOpen(true);
    };

    const handleEditCampaign = (campaign: MarketingCampaign) => {
        setEditingCampaign(campaign);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingCampaign(null);
    };

    const handleDeleteConfirm = () => {
        if (confirmingDelete) {
            trashCampaign(confirmingDelete);
        }
        setConfirmingDelete(null);
    };


    const StatusBadge: React.FC<{ status: MarketingCampaign['status'] }> = ({ status }) => {
        const colorMap: { [key in MarketingCampaign['status']]: string } = {
            Active: 'bg-[#16A34A] text-white dark:bg-[#22C55E]',
            Paused: 'bg-[#EAB308] text-black dark:bg-[#FACC15] dark:text-black',
            Completed: 'bg-[#6B7280] text-white dark:bg-[#9CA3AF] dark:text-black',
        };
        return (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${colorMap[status]}`}>
                {t(status.toLowerCase() as keyof typeof import('../constants').TRANSLATIONS)}
            </span>
        );
    };

    const UrlBuilderModal: React.FC<{ campaign: MarketingCampaign, onClose: () => void }> = ({ campaign, onClose }) => {
        const [copied, setCopied] = useState(false);
        const baseUrl = `${window.location.origin}${window.location.pathname}#/shop`;
        
        const utmParams = new URLSearchParams({
            utm_source: campaign.source,
            utm_medium: campaign.medium,
            utm_campaign: campaign.name.replace(/\s+/g, '-').toLowerCase(),
        });

        if (campaign.content) utmParams.set('utm_content', campaign.content);
        if (campaign.term) utmParams.set('utm_term', campaign.term);
        
        const finalUrl = `${baseUrl}?${utmParams.toString()}`;

        const handleCopy = () => {
            navigator.clipboard.writeText(finalUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        };

        return (
             <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center" onClick={onClose}>
                <div className="bg-white dark:bg-gray-900 rounded-lg shadow-xl w-full max-w-xl m-4" onClick={e => e.stopPropagation()}>
                    <div className="p-5 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
                        <h3 className="text-lg font-semibold font-poppins text-gray-800 dark:text-white">{t('generateUrl')}</h3>
                        <button onClick={onClose}><Icons.CloseIcon className="w-6 h-6"/></button>
                    </div>
                    <div className="p-6 space-y-4">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Use this URL in your ads to track performance for the "{campaign.name}" campaign.</p>
                        <div className="flex rounded-md shadow-sm">
                            <input type="text" readOnly value={finalUrl} className="block w-full rounded-none rounded-l-md border-gray-300 bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 sm:text-sm focus:ring-0 focus:outline-none"/>
                            <button onClick={handleCopy} className="relative -ml-px inline-flex items-center space-x-2 rounded-r-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-700/50 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">
                                <span>{copied ? t('urlCopied') : t('copyUrl')}</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        )
    };

    return (
        <>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                    <div>
                        <h1 className="text-2xl font-bold font-poppins text-gray-900 dark:text-white">{t('allCampaigns')}</h1>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t('marketingSubtext')}</p>
                    </div>
                    <button 
                        onClick={handleAddCampaign}
                        className="w-full sm:w-auto bg-blue-600 text-white px-4 py-2.5 rounded-md font-semibold text-sm hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                    >
                        <Icons.PlusIcon className="w-4 h-4" />
                        {t('addCampaign')}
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
                                    placeholder={t('searchCampaigns')}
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
                                    <th scope="col" className="px-6 py-3">{t('campaignName')}</th>
                                    <th scope="col" className="px-6 py-3">{t('status')}</th>
                                    <th scope="col" className="px-6 py-3">{t('cta')}</th>
                                    <th scope="col" className="px-6 py-3">{t('cpm')}</th>
                                    <th scope="col" className="px-6 py-3">{t('budget')}</th>
                                    <th scope="col" className="px-6 py-3">{t('spend')}</th>
                                    <th scope="col" className="px-6 py-3 text-right">{t('actions')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredCampaigns.map((campaign) => (
                                    <tr key={campaign.id} className="bg-white dark:bg-gray-900 border-b dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                        <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{campaign.name}</td>
                                        <td className="px-6 py-4"><StatusBadge status={campaign.status} /></td>
                                        <td className="px-6 py-4">
                                            {campaign.cta && <span className="px-2 py-1 text-xs bg-indigo-100 text-indigo-800 dark:bg-indigo-600 dark:text-white rounded">{campaign.cta}</span>}
                                        </td>
                                        <td className="px-6 py-4">{formatCurrency(campaign.cpm ?? 0)}</td>
                                        <td className="px-6 py-4">{formatCurrency(campaign.budget)}</td>
                                        <td className="px-6 py-4">{formatCurrency(campaign.spend)}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex justify-end items-center gap-3">
                                                <button onClick={() => setUrlBuilderCampaign(campaign)} className="p-1 text-gray-500 hover:text-green-600 dark:hover:text-green-400" title={t('generateUrl')}>
                                                    <Icons.MegaphoneIcon className="w-5 h-5"/>
                                                </button>
                                                <button onClick={() => handleEditCampaign(campaign)} className="p-1 text-gray-500 hover:text-blue-600 dark:hover:text-blue-400" title={t('editCampaign')}>
                                                    <Icons.PencilIcon className="w-5 h-5"/>
                                                </button>
                                                <button onClick={() => setConfirmingDelete(campaign.id)} className="p-1 text-gray-500 hover:text-red-600 dark:hover:text-red-500" title={t('deleteCampaign')}>
                                                    <Icons.TrashIcon className="w-5 h-5"/>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {filteredCampaigns.length === 0 && (
                        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                            No campaigns found.
                        </div>
                    )}
                </div>
            </div>
            {isModalOpen && (
                <CampaignForm campaign={editingCampaign} onClose={handleCloseModal} />
            )}
            {urlBuilderCampaign && (
                <UrlBuilderModal campaign={urlBuilderCampaign} onClose={() => setUrlBuilderCampaign(null)} />
            )}
             <ConfirmationModal
                isOpen={!!confirmingDelete}
                onClose={() => setConfirmingDelete(null)}
                onConfirm={handleDeleteConfirm}
                title="Move Campaign to Trash"
                message="⚠️ Are you sure you want to move this campaign to the trash bin?"
            />
        </>
    );
};

export default CampaignsSubPage;