


import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { useData } from '../context/DataContext';
import type { MarketingCampaign } from '../types';
import { CloseIcon } from './Icons';

interface CampaignFormProps {
    campaign: MarketingCampaign | null;
    onClose: () => void;
}

const CampaignForm: React.FC<CampaignFormProps> = ({ campaign, onClose }) => {
    const { t, formatCurrency } = useAppContext();
    const { addCampaign, updateCampaign } = useData();
    
    const getInitialState = () => ({
        name: '',
        status: 'Active' as const,
        budget: 1000,
        spend: 0,
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        source: 'facebook',
        medium: 'cpc',
        content: '',
        term: '',
        cta: 'Shop Now',
        cpm: 10,
        reach: 100000,
    });

    const [formData, setFormData] = useState<Omit<MarketingCampaign, 'id'>>(getInitialState());
    const [customCta, setCustomCta] = useState('');
    const [lastEdited, setLastEdited] = useState<'cpm' | 'reach' | null>('cpm');
    
    const ctaPresets = [t('shopNow'), t('learnMore'), t('contactUs'), t('getOffer'), t('orderOnWhatsApp')];

    useEffect(() => {
        if (campaign) {
            const isCustom = campaign.cta && !ctaPresets.includes(campaign.cta);
            setFormData({
                ...getInitialState(), // ensures all fields are present
                ...campaign,
                cta: isCustom ? 'Custom' : campaign.cta || t('shopNow'),
            });
            if (isCustom) {
                setCustomCta(campaign.cta!);
            }
        } else {
            setFormData(getInitialState());
        }
    }, [campaign, t]);
    
    // Auto-calculate Reach from CPM
    useEffect(() => {
        if (lastEdited !== 'reach' && formData.budget > 0 && formData.cpm > 0) {
            const newReach = (formData.budget / formData.cpm) * 1000;
            setFormData(prev => ({ ...prev, reach: Math.round(newReach) }));
        } else if (formData.cpm === 0) {
            setFormData(prev => ({ ...prev, reach: 0 }));
        }
    }, [formData.budget, formData.cpm, lastEdited]);

    // Auto-calculate CPM from Reach
    useEffect(() => {
        if (lastEdited === 'reach' && formData.budget > 0 && formData.reach > 0) {
            const newCpm = (formData.budget / formData.reach) * 1000;
            setFormData(prev => ({ ...prev, cpm: parseFloat(newCpm.toFixed(2)) }));
        } else if (lastEdited === 'reach' && formData.reach === 0) {
            setFormData(prev => ({ ...prev, cpm: 0 }));
        }
    }, [formData.budget, formData.reach, lastEdited]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        if (name === 'cpm' || name === 'reach') {
            setLastEdited(name);
        }
        setFormData(prev => ({ ...prev, [name]: (name === 'budget' || name === 'spend' || name === 'cpm' || name === 'reach') ? Number(value) : value }));
    };

    const handleCtaChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value;
        setFormData(prev => ({ ...prev, cta: value }));
        if (value !== 'Custom') {
            setCustomCta('');
        }
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const finalCta = formData.cta === 'Custom' ? customCta : formData.cta;

        const campaignData = {
            ...formData,
            cta: finalCta,
        };

        if (campaign) {
            updateCampaign({ ...campaignData, id: campaign.id });
        } else {
            addCampaign(campaignData);
        }
        onClose();
    };

    const isEditing = campaign !== null;
    const inputClasses = "mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900 sm:text-sm";


    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 z-40 flex justify-center items-center"
            onClick={onClose}
        >
            <div 
                className="bg-white dark:bg-gray-900 rounded-lg shadow-xl w-full max-w-2xl m-4 max-h-[90vh] flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center sticky top-0 bg-white dark:bg-gray-900 z-10 flex-shrink-0">
                    <h2 className="text-xl font-bold font-poppins text-gray-900 dark:text-white">
                        {isEditing ? t('editCampaign') : t('addCampaign')}
                    </h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800 dark:hover:text-gray-200">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('campaignName')}</label>
                        <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className={inputClasses} />
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                         <div>
                            <label htmlFor="budget" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('budget')}</label>
                            <input type="number" id="budget" name="budget" value={formData.budget} onChange={handleChange} required min="0" className={inputClasses} />
                        </div>
                        <div>
                            <label htmlFor="spend" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('spend')}</label>
                            <input type="number" id="spend" name="spend" value={formData.spend} onChange={handleChange} required min="0" className={inputClasses} />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                         <div>
                            <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('startDate')}</label>
                            <input type="date" id="startDate" name="startDate" value={formData.startDate} onChange={handleChange} required className={inputClasses} />
                        </div>
                        <div>
                            <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('endDate')}</label>
                            <input type="date" id="endDate" name="endDate" value={formData.endDate} onChange={handleChange} required className={inputClasses} />
                        </div>
                    </div>
                    
                    <div>
                        <label htmlFor="cta" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('cta')}</label>
                        <div className="flex gap-2 mt-1">
                             <select id="cta" name="cta" value={formData.cta} onChange={handleCtaChange} className={`${inputClasses} mt-0`}>
                                {ctaPresets.map(preset => <option key={preset} value={preset}>{preset}</option>)}
                                <option value="Custom">{t('custom')}</option>
                            </select>
                            {formData.cta === 'Custom' && (
                                <input type="text" value={customCta} onChange={e => setCustomCta(e.target.value)} placeholder="Enter custom CTA" required className={`${inputClasses} mt-0`} />
                            )}
                        </div>
                    </div>
                    
                    <div className="pt-4 border-t dark:border-gray-700">
                         <h3 className="text-md font-semibold text-gray-800 dark:text-gray-200">Performance Metrics</h3>
                        <div className="mt-2 bg-gray-50 dark:bg-gray-800/50 p-3 rounded-lg flex justify-around text-center">
                            <div><div className="text-xs text-gray-500 dark:text-gray-400">{t('budget')}</div><div className="font-semibold text-gray-800 dark:text-gray-200">{formatCurrency(formData.budget)}</div></div>
                            <div><div className="text-xs text-gray-500 dark:text-gray-400">{t('cpm')}</div><div className="font-semibold text-gray-800 dark:text-gray-200">{formatCurrency(formData.cpm)}</div></div>
                            <div><div className="text-xs text-gray-500 dark:text-gray-400">{t('estimatedReach')}</div><div className="font-semibold text-gray-800 dark:text-gray-200">{Math.round(formData.reach || 0).toLocaleString()}</div></div>
                        </div>
                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
                             <div>
                                <label htmlFor="cpm" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('cpm')}</label>
                                <input type="number" id="cpm" name="cpm" value={formData.cpm} onChange={handleChange} required min="0" step="0.01" className={inputClasses} />
                            </div>
                            <div>
                                <label htmlFor="reach" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('reach')}</label>
                                <input type="number" id="reach" name="reach" value={formData.reach} onChange={handleChange} required min="0" className={inputClasses} />
                            </div>
                        </div>
                    </div>

                    <div className="pt-4 border-t dark:border-gray-700">
                        <h3 className="text-md font-semibold text-gray-800 dark:text-gray-200">UTM Parameters</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                             <div>
                                <label htmlFor="source" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('utmSource')}</label>
                                <input type="text" id="source" name="source" value={formData.source} onChange={handleChange} required className={inputClasses} placeholder="e.g., facebook"/>
                            </div>
                            <div>
                                <label htmlFor="medium" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('utmMedium')}</label>
                                <input type="text" id="medium" name="medium" value={formData.medium} onChange={handleChange} required className={inputClasses} placeholder="e.g., cpc"/>
                            </div>
                            <div>
                                <label htmlFor="content" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('utmContent')}</label>
                                <input type="text" id="content" name="content" value={formData.content} onChange={handleChange} className={inputClasses} placeholder="e.g., video-ad-1"/>
                            </div>
                             <div>
                                <label htmlFor="term" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('utmTerm')}</label>
                                <input type="text" id="term" name="term" value={formData.term} onChange={handleChange} className={inputClasses} placeholder="e.g., custom-t-shirts"/>
                            </div>
                        </div>
                    </div>

                     <div>
                        <label htmlFor="status" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('status')}</label>
                        <select id="status" name="status" value={formData.status} onChange={handleChange} className={inputClasses}>
                            <option value="Active">{t('active')}</option>
                            <option value="Paused">{t('paused')}</option>
                            <option value="Completed">{t('completed')}</option>
                        </select>
                    </div>
                </form>
                <div className="p-6 border-t border-gray-200 dark:border-gray-800 flex justify-end gap-3 flex-shrink-0">
                    <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white dark:bg-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-600">
                        {t('cancelled')}
                    </button>
                    <button type="submit" onClick={handleSubmit} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700">
                        {t('saveChanges')}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CampaignForm;
