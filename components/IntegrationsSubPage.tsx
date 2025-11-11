
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useNotification } from '../context/NotificationContext';
import type { MarketingIntegrationSettings, PlatformIntegration, TrackingSettings } from '../types';
import * as Icons from './Icons';
import * as MarketingAPIs from '../services/marketingApis';

type Platform = keyof Omit<MarketingIntegrationSettings, 'whatsApp'>;

const IntegrationCard: React.FC<{
    platform: Platform,
    name: string,
    icon: React.ReactNode,
}> = ({ platform, name, icon }) => {
    const { t } = useAppContext();
    const { marketingIntegrations, updateMarketingIntegration } = useData();
    const { addNotification } = useNotification();
    const [isLoading, setIsLoading] = useState(false);
    const [settings, setSettings] = useState<PlatformIntegration>(marketingIntegrations[platform]);
    const [isExpanded, setIsExpanded] = useState(false);

    useEffect(() => {
        setSettings(marketingIntegrations[platform]);
    }, [marketingIntegrations, platform]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSettings(prev => ({...prev, [e.target.name]: e.target.value }));
    };

    const handleSave = () => {
        updateMarketingIntegration(platform, settings);
        addNotification(`${name} settings saved.`, 'success');
    };

    const handleToggleConnection = async () => {
        setIsLoading(true);
        const newStatus = !settings.connected;
        // Simulate API call
        const apiResult = await MarketingAPIs.simulateApiCall(true);
        if (apiResult) {
            updateMarketingIntegration(platform, { connected: newStatus });
            addNotification(`${name} ${newStatus ? 'connected' : 'disconnected'}.`, 'success');
        } else {
            addNotification(`Failed to connect to ${name}.`, 'error');
        }
        setIsLoading(false);
    }
    
    return (
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm">
             <div className="p-5 flex justify-between items-center cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
                <div className="flex items-center gap-4">
                    {icon}
                    <div>
                        <h3 className="text-lg font-semibold font-poppins text-gray-800 dark:text-white">{name}</h3>
                        <span className={`text-xs font-medium ${settings.connected ? 'text-green-600' : 'text-gray-500'}`}>
                            {settings.connected ? t('connected') : t('notConnected')}
                        </span>
                    </div>
                </div>
                <Icons.ChevronDownIcon className={`w-5 h-5 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
            </div>
            {isExpanded && (
                <div className="p-5 border-t border-gray-200 dark:border-gray-800 space-y-4">
                    <h4 className="font-semibold text-gray-700 dark:text-gray-300">{t('credentials')}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <InputField label={t('appId')} name="appId" value={settings.appId || ''} onChange={handleInputChange} />
                        <InputField label={t('pixelId')} name="pixelId" value={settings.pixelId || ''} onChange={handleInputChange} />
                        <InputField label={t('catalogId')} name="catalogId" value={settings.catalogId || ''} onChange={handleInputChange} />
                        <InputField label={t('accessToken')} name="accessToken" value={settings.accessToken || ''} onChange={handleInputChange} type="password"/>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                        <button onClick={handleSave} className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">{t('saveChanges')}</button>
                        <button onClick={handleToggleConnection} disabled={isLoading} className={`w-full sm:w-auto px-4 py-2 text-sm font-medium rounded-md ${settings.connected ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'} text-white disabled:opacity-50`}>
                            {isLoading ? '...' : (settings.connected ? t('disconnect') : t('connect'))}
                        </button>
                        <button disabled={!settings.connected} className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 dark:bg-gray-700 dark:text-gray-200 rounded-md hover:bg-gray-300 disabled:opacity-50">{t('testConnection')}</button>
                    </div>
                </div>
            )}
        </div>
    );
};

const InputField: React.FC<{label: string, name: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, type?: string, placeholder?: string}> = 
({ label, name, value, onChange, type = 'text', placeholder }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
        <input type={type} id={name} name={name} value={value} onChange={onChange} placeholder={placeholder}
            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 sm:text-sm" />
    </div>
);

const TrackingPixelsCard: React.FC = () => {
    const { t } = useAppContext();
    const { trackingSettings, updateTrackingSettings } = useData();
    const { addNotification } = useNotification();
    const [settings, setSettings] = useState(trackingSettings);

    useEffect(() => {
        setSettings(trackingSettings);
    }, [trackingSettings]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSettings(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };
    
    const handleSave = () => {
        updateTrackingSettings(settings);
        addNotification('Tracking settings saved.', 'success');
    };

    return (
         <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm p-5 space-y-4">
            <h3 className="text-lg font-semibold font-poppins text-gray-800 dark:text-white">{t('trackingPixels')}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Add your tracking IDs here. They will be injected into your store's header after user consent.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField label={`Meta ${t('pixelId')}`} name="metaPixelId" value={settings.metaPixelId || ''} onChange={handleChange} placeholder="e.g., 123456789012345"/>
                <InputField label={`TikTok ${t('pixelId')}`} name="tiktokPixelId" value={settings.tiktokPixelId || ''} onChange={handleChange} placeholder="e.g., C1A2B3D4E5F6G7H8"/>
                <InputField label={t('gtmId')} name="gtmId" value={settings.gtmId || ''} onChange={handleChange} placeholder="e.g., GTM-XXXXXXX"/>
            </div>
             <div className="pt-2">
                <button onClick={handleSave} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">{t('saveChanges')}</button>
            </div>
        </div>
    )
}

const IntegrationsSubPage: React.FC = () => {
    const { t } = useAppContext();
    const { role } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (role !== 'Admin' && role !== 'Manager') {
            navigate('/admin');
        }
    }, [role, navigate]);
    
    const platforms: { platform: Platform, name: string; icon: React.ReactNode; }[] = [
        { platform: 'meta', name: t('meta'), icon: <Icons.FacebookIcon className="w-8 h-8 text-[#1877F2]" /> },
        { platform: 'tiktok', name: t('tiktok'), icon: <Icons.TikTokIcon className="w-8 h-8 text-gray-800 dark:text-white" /> },
        { platform: 'googleAds', name: t('googleAds'), icon: <Icons.GlobeIcon className="w-8 h-8 text-blue-500" /> },
    ];
    
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold font-poppins text-gray-900 dark:text-white">{t('integrations')}</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t('marketingIntegrationsSubtext')}</p>
            </div>
            
            <div className="space-y-4">
                {platforms.map(p => <IntegrationCard key={p.platform} {...p} />)}
            </div>
            
            <TrackingPixelsCard />
        </div>
    );
};

export default IntegrationsSubPage;