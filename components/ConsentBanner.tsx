
import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { useAppContext } from '../context/AppContext';

const ConsentBanner: React.FC = () => {
    const { trackingSettings, updateTrackingSettings } = useData();
    const { t } = useAppContext();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Show banner only if consent has not been given or denied yet
        if (trackingSettings.consentGiven === null) {
            setIsVisible(true);
        }
    }, [trackingSettings.consentGiven]);

    const handleAccept = () => {
        updateTrackingSettings({ consentGiven: true });
        setIsVisible(false);
    };

    if (!isVisible) {
        return null;
    }

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-gray-800 dark:bg-black text-white p-4 z-[100] transition-transform duration-300 transform translate-y-0">
            <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-center sm:text-left">{t('consentMessage')}</p>
                <button 
                    onClick={handleAccept}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md text-sm whitespace-nowrap"
                >
                    {t('accept')}
                </button>
            </div>
        </div>
    );
};

export default ConsentBanner;