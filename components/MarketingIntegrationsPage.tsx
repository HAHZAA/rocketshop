import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useNotification } from '../context/NotificationContext';
import type { MarketingIntegrationSettings, PlatformIntegration } from '../types';
import * as Icons from './Icons';
import * as MarketingAPIs from '../services/marketingApis';

type Platform = keyof MarketingIntegrationSettings;

interface ToggleSwitchProps {
  isOn: boolean;
  onToggle: () => void;
  disabled: boolean;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ isOn, onToggle, disabled }) => (
  <button
    type="button"
    onClick={onToggle}
    disabled={disabled}
    className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900 ${
      isOn ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-700'
    } ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
  >
    <span
      className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform duration-200 ease-in-out ${
        isOn ? 'translate-x-6' : 'translate-x-1'
      }`}
    />
  </button>
);

interface IntegrationCardProps {
    platform: Platform;
    name: string;
    icon: React.ReactNode;
    utmSource: string;
    isConnected: boolean;
    onToggle: (platform: Platform, status: boolean) => Promise<void>;
}

const IntegrationCard: React.FC<IntegrationCardProps> = ({ platform, name, icon, utmSource, isConnected, onToggle }) => {
    const { t } = useAppContext();
    const [isLoading, setIsLoading] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleToggle = async () => {
        setIsLoading(true);
        await onToggle(platform, !isConnected);
        setIsLoading(false);
    };
    
    const campaignUrl = `${window.location.origin}${window.location.pathname}#/shop?utm_source=${utmSource}`;

    const handleCopy = () => {
        navigator.clipboard.writeText(campaignUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm">
            <div className="p-5 border-b border-gray-200 dark:border-gray-800 flex justify-between items-start">
                <div>
                    <div className="flex items-center gap-3">
                        <span className="text-gray-800 dark:text-gray-200">{icon}</span>
                        <h3 className="text-lg font-semibold font-poppins text-gray-800 dark:text-white">{name}</h3>
                    </div>
                     <div className={`mt-2 px-2 py-0.5 rounded-full text-xs font-medium inline-block ${isConnected ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'}`}>
                        {isConnected ? t('connected') : t('notConnected')}
                    </div>
                </div>
                <ToggleSwitch isOn={isConnected} onToggle={handleToggle} disabled={isLoading} />
            </div>
            {isConnected && (
                 <div className="p-5 bg-gray-50 dark:bg-gray-900/50 rounded-b-lg">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{t('campaignUrl')}</label>
                    <div className="mt-1 flex rounded-md shadow-sm">
                        <input
                            type="text"
                            readOnly
                            value={campaignUrl}
                            className="block w-full rounded-none rounded-l-md border-gray-300 bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 sm:text-sm focus:ring-0 focus:outline-none"
                        />
                        <button
                            onClick={handleCopy}
                            className="relative -ml-px inline-flex items-center space-x-2 rounded-r-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-700/50 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                        >
                            <span>{copied ? t('urlCopied') : t('copyUrl')}</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

const MarketingIntegrationsPage: React.FC = () => {
    const { t } = useAppContext();
    const { role } = useAuth();
    const navigate = useNavigate();
    const { addNotification } = useNotification();
    const { marketingIntegrations, updateMarketingIntegration } = useData();

    // --- Role-based Access Control ---
    useEffect(() => {
        if (role !== 'Admin' && role !== 'Manager') {
            addNotification('Access denied.', 'error');
            navigate('/admin');
        }
    }, [role, navigate, addNotification]);

    const handleToggleIntegration = async (platform: Platform, newStatus: boolean) => {
        let apiResult = false;
        try {
            if (newStatus) { // Connecting
                switch (platform) {
                    case 'meta':
                        apiResult = await MarketingAPIs.connectToMetaApi();
                        break;
                    case 'tiktok':
                        apiResult = await MarketingAPIs.connectToTikTokApi();
                        break;
                    case 'whatsApp':
                        apiResult = await MarketingAPIs.validateWhatsAppBusiness();
                        break;
                    case 'googleAds':
                        apiResult = await MarketingAPIs.simulateApiCall();
                        break;
                }
            } else { // Disconnecting
                 switch (platform) {
                    case 'meta':
                        apiResult = await MarketingAPIs.disconnectFromMetaApi();
                        break;
                    case 'tiktok':
                        apiResult = await MarketingAPIs.disconnectFromTikTokApi();
                        break;
                    case 'whatsApp':
                        apiResult = true; // No real disconnect for WhatsApp link
                        break;
                    case 'googleAds':
                        apiResult = await MarketingAPIs.simulateApiCall();
                        break;
                }
            }
            
            if (apiResult) {
                updateMarketingIntegration(platform, { connected: newStatus });
                addNotification(newStatus ? t('integrationConnectSuccess') : t('integrationDisconnectSuccess'), 'success');
            } else {
                throw new Error('API request failed');
            }
        } catch (error) {
            console.error(`Failed to toggle integration for ${platform}:`, error);
            addNotification(t('integrationError'), 'error');
        }
    };
    
    const platforms: { platform: Platform, name: string; icon: React.ReactNode; utm: string }[] = [
        { platform: 'meta', name: t('meta'), icon: <div className="flex items-center gap-1"><Icons.FacebookIcon className="w-6 h-6 text-[#1877F2]" /><Icons.InstagramIcon className="w-6 h-6 text-[#E4405F]" /></div>, utm: 'meta' },
        { platform: 'googleAds', name: t('googleAds'), icon: <Icons.GlobeIcon className="w-6 h-6 text-blue-500"/>, utm: 'google' },
        { platform: 'whatsApp', name: t('whatsApp'), icon: <Icons.WhatsAppIcon className="w-6 h-6 text-[#25D366]" />, utm: 'wa' },
        { platform: 'tiktok', name: t('tiktok'), icon: <Icons.TikTokIcon className="w-6 h-6 text-gray-800 dark:text-white" />, utm: 'tt' },
    ];

    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6">
            <div>
                <h1 className="text-2xl font-bold font-poppins text-gray-900 dark:text-white">{t('marketingIntegrations')}</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t('marketingIntegrationsSubtext')}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {platforms.map(p => (
                    <IntegrationCard 
                        key={p.platform}
                        platform={p.platform}
                        name={p.name}
                        icon={p.icon}
                        utmSource={p.utm}
                        isConnected={marketingIntegrations[p.platform].connected}
                        onToggle={handleToggleIntegration}
                    />
                ))}
            </div>
        </div>
    );
};

export default MarketingIntegrationsPage;
