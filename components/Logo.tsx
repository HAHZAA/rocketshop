import React from 'react';
import { useData } from '../context/DataContext';
import { useAdminUI } from '../context/AdminUIContext';

interface LogoProps {
    className?: string;
}

const Logo: React.FC<LogoProps> = ({ className }) => {
    const { settings } = useData();
    const { theme } = useAdminUI();

    if (settings.showLogoInsteadOfName && settings.storeLogoUrl) {
        return (
            <img
                src={settings.storeLogoUrl}
                alt={settings.storeName}
                className={`h-auto object-contain ${className}`}
            />
        );
    }

    return (
        <span
            className={`font-poppins font-bold ${className}`}
            style={{ color: theme === 'dark' ? '#FFFFFF' : settings.logoTextColor }}
        >
            {settings.storeName}
        </span>
    );
};

export default Logo;
