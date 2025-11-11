import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { useData } from '../context/DataContext';
import { useNotification } from '../context/NotificationContext';
import { useAdminUI } from '../context/AdminUIContext';
import type { StoreSettings, AdminUser, PaymentGateway, PaymentSettings } from '../types';
import * as Icons from './Icons';
import UserForm from './UserForm';
import ConfirmationModal from './ConfirmationModal';


// --- Accordion Component ---
const AccordionSection: React.FC<{ title: string, icon: React.ReactNode, children: React.ReactNode, startOpen?: boolean }> = ({ title, icon, children, startOpen = false }) => {
    const [isOpen, setIsOpen] = useState(startOpen);

    return (
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm overflow-hidden transition-all duration-300 ease">
            {/* Header */}
            <button
                className="w-full flex justify-between items-center p-4 bg-gray-100/50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors focus:outline-none"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-controls={`sect-${title.replace(/\s+/g, '-')}`}
            >
                <div className="flex items-center gap-3">
                    <span className="text-gray-500 dark:text-gray-400">{icon}</span>
                    <h2 className="text-lg font-semibold font-poppins text-gray-800 dark:text-white">{title}</h2>
                </div>
                <Icons.ChevronDownIcon className={`w-5 h-5 text-gray-500 dark:text-gray-400 transform transition-transform duration-300 ease ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {/* Content */}
            <div
                id={`sect-${title.replace(/\s+/g, '-')}`}
                className={`grid overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
            >
                <div className="overflow-hidden">
                    <div className="p-6 border-t border-gray-200 dark:border-gray-800">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
};


// --- Section Components ---

const BrandIdentitySection: React.FC<{
    formData: StoreSettings,
    onFormChange: (field: keyof StoreSettings, value: any) => void;
    onReset: () => void;
}> = ({ formData, onFormChange, onReset }) => {
    const { addNotification } = useNotification();
    const [previewBg, setPreviewBg] = useState('#FFFFFF');
    const inputClasses = "mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900 sm:text-sm";
    
    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'storeLogoUrl' | 'faviconUrl') => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            if (!['image/png', 'image/jpeg', 'image/gif', 'image/svg+xml', 'image/x-icon'].includes(file.type)) {
                addNotification('Please upload a valid image file (PNG, JPG, GIF, SVG, ICO).', 'error');
                return;
            }
            const reader = new FileReader();
            reader.onload = (event) => {
                if (event.target?.result) {
                    onFormChange(field, event.target.result as string);
                }
            };
            reader.readAsDataURL(file);
        }
    };
    
    const LivePreview: React.FC = () => (
        <div className="space-y-4">
            <h3 className="text-md font-semibold text-gray-800 dark:text-white">Live Preview</h3>
            <div className="border border-dashed dark:border-gray-700 rounded-lg p-2 space-y-2">
                {/* Header Preview */}
                <div 
                    className="p-4 rounded-md flex items-center justify-between transition-colors"
                    style={{ backgroundColor: previewBg }}
                >
                    <div className="flex items-center gap-2">
                         {formData.showLogoInsteadOfName && formData.storeLogoUrl ? (
                            <img 
                                src={formData.storeLogoUrl} 
                                alt={formData.storeName} 
                                style={{ 
                                    height: `${formData.logoHeight || 40}px`, 
                                    width: `${formData.logoWidth || 150}px`, 
                                    objectFit: 'contain'
                                }} 
                            />
                        ) : (
                            <span className="font-poppins font-bold text-xl" style={{ color: previewBg === '#FFFFFF' ? formData.logoTextColor : '#FFFFFF' }}>
                                {formData.storeName}
                            </span>
                        )}
                    </div>
                     <div className="flex items-center gap-4">
                        <div className="w-16 h-2 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
                        <div className="w-12 h-2 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
                        <div className="w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
                    </div>
                </div>
                 <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Preview Background</label>
                     <div className="flex items-center gap-2 mt-1">
                        <input type="color" value={previewBg} onChange={e => setPreviewBg(e.target.value)} className="h-6 w-6 p-0 border-none cursor-pointer rounded" />
                        {['#FFFFFF', '#F3F4F6', '#111827', '#2C3E50'].map(c => (
                            <button key={c} type="button" onClick={() => setPreviewBg(c)} style={{backgroundColor: c}} className="w-5 h-5 rounded-full border border-gray-300 dark:border-gray-600" />
                        ))}
                    </div>
                 </div>
            </div>
             <button type="button" onClick={onReset} className="w-full text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-500 py-2 rounded-lg border border-transparent hover:border-gray-300 dark:hover:border-gray-600">
                Reset to Default
            </button>
        </div>
    );
    
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
                 <div>
                    <label htmlFor="storeName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Store Name</label>
                    <input type="text" id="storeName" name="storeName" value={formData.storeName} onChange={e => onFormChange('storeName', e.target.value)} className={inputClasses} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                     <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Store Logo</label>
                        <div className="mt-2 flex items-center gap-4">
                            <input type="file" id="logo-upload" className="hidden" onChange={e => onFileChange(e, 'storeLogoUrl')} accept="image/*" />
                            <button type="button" onClick={() => document.getElementById('logo-upload')?.click()} className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-white dark:bg-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-600">
                                {formData.storeLogoUrl ? 'Change Logo' : 'Upload Logo'}
                            </button>
                            {formData.storeLogoUrl && <button type="button" onClick={() => onFormChange('storeLogoUrl', null)} className="text-sm text-red-600 hover:underline">Remove</button>}
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Favicon</label>
                        <div className="mt-2 flex items-center gap-4">
                            <input type="file" id="favicon-upload" className="hidden" onChange={e => onFileChange(e, 'faviconUrl')} accept="image/*" />
                             {formData.faviconUrl && <img src={formData.faviconUrl} alt="Favicon Preview" className="w-6 h-6 rounded" />}
                            <button type="button" onClick={() => document.getElementById('favicon-upload')?.click()} className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-white dark:bg-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-600">
                                {formData.faviconUrl ? 'Change' : 'Upload'}
                            </button>
                            {formData.faviconUrl && <button type="button" onClick={() => onFormChange('faviconUrl', null)} className="text-sm text-red-600 hover:underline">Remove</button>}
                        </div>
                    </div>
                </div>

                <div className={`flex justify-between items-center p-3 border dark:border-gray-700 rounded-lg ${!formData.storeLogoUrl ? 'opacity-50' : ''}`}>
                    <div>
                        <h4 className="font-medium text-gray-800 dark:text-gray-200">Use Logo Instead of Name</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Replaces text name in headers and login page.</p>
                    </div>
                    <button type="button" disabled={!formData.storeLogoUrl} onClick={() => onFormChange('showLogoInsteadOfName', !formData.showLogoInsteadOfName)} className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors disabled:cursor-not-allowed ${formData.showLogoInsteadOfName ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-600'}`}>
                        <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${formData.showLogoInsteadOfName ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                </div>

                 <div>
                    <label htmlFor="logoTextColor" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Text Logo Color</label>
                     <div className="relative mt-1">
                        <input type="text" id="logoTextColor" name="logoTextColor" value={formData.logoTextColor} onChange={e => onFormChange('logoTextColor', e.target.value)} className={inputClasses + ' pl-10'} />
                        <input type="color" value={formData.logoTextColor} onChange={e => onFormChange('logoTextColor', e.target.value)} className="absolute left-2 top-1/2 -translate-y-1/2 h-6 w-6 p-0 border-none cursor-pointer rounded-sm" />
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="logoWidth" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Logo Width (px)</label>
                        <input type="number" id="logoWidth" name="logoWidth" value={formData.logoWidth} onChange={e => onFormChange('logoWidth', Number(e.target.value))} className={inputClasses} />
                    </div>
                     <div>
                        <label htmlFor="logoHeight" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Logo Height (px)</label>
                        <input type="number" id="logoHeight" name="logoHeight" value={formData.logoHeight} onChange={e => onFormChange('logoHeight', Number(e.target.value))} className={inputClasses} />
                    </div>
                </div>
            </div>
            <LivePreview />
        </div>
    );
};

const GeneralSettingsFields: React.FC<{ formData: StoreSettings, handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void }> = ({ formData, handleInputChange }) => {
    const { t } = useAppContext();
    const inputClasses = "mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900 sm:text-sm";
    
    return (
        <div className="space-y-4">
             <div>
                <label htmlFor="contactEmail" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('contactEmail')}</label>
                <input type="email" id="contactEmail" name="contactEmail" value={formData.contactEmail} onChange={handleInputChange} className={inputClasses} />
            </div>
            <div>
                <label htmlFor="address" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('address')}</label>
                <textarea id="address" name="address" rows={3} value={formData.address} onChange={handleInputChange} className={inputClasses} />
            </div>
             <div>
                <label htmlFor="currency" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('currency')}</label>
                <select id="currency" name="currency" value={formData.currency} onChange={handleInputChange} className={inputClasses}>
                    <option value="USD">USD - US Dollar</option>
                    <option value="EUR">EUR - Euro</option>
                    <option value="DZD">DZD - Algerian Dinar</option>
                </select>
            </div>
            <div>
                <label htmlFor="defaultCountryCode" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Default Country Code</label>
                <input type="text" id="defaultCountryCode" name="defaultCountryCode" value={formData.defaultCountryCode || ''} onChange={handleInputChange} className={inputClasses} placeholder="e.g., 213 for Algeria"/>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Used for auto-formatting local phone numbers (without the '+').</p>
            </div>
        </div>
    );
};

const SocialLinksSection: React.FC<{ formData: StoreSettings, handleSocialChange: (e: React.ChangeEvent<HTMLInputElement>) => void }> = ({ formData, handleSocialChange }) => {
    const inputClasses = "mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900 sm:text-sm";
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
                <label htmlFor="facebook" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Facebook URL</label>
                <input type="url" id="facebook" name="facebook" value={formData.socialLinks?.facebook || ''} onChange={handleSocialChange} className={inputClasses} placeholder="https://facebook.com/yourpage" />
            </div>
            <div>
                <label htmlFor="instagram" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Instagram URL</label>
                <input type="url" id="instagram" name="instagram" value={formData.socialLinks?.instagram || ''} onChange={handleSocialChange} className={inputClasses} placeholder="https://instagram.com/yourhandle" />
            </div>
            <div>
                <label htmlFor="tiktok" className="block text-sm font-medium text-gray-700 dark:text-gray-300">TikTok URL</label>
                <input type="url" id="tiktok" name="tiktok" value={formData.socialLinks?.tiktok || ''} onChange={handleSocialChange} className={inputClasses} placeholder="https://tiktok.com/@yourhandle" />
            </div>
            <div>
                <label htmlFor="youtube" className="block text-sm font-medium text-gray-700 dark:text-gray-300">YouTube URL</label>
                <input type="url" id="youtube" name="youtube" value={formData.socialLinks?.youtube || ''} onChange={handleSocialChange} className={inputClasses} placeholder="https://youtube.com/yourchannel" />
            </div>
            <div>
                <label htmlFor="telegram" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Telegram URL</label>
                <input type="url" id="telegram" name="telegram" value={formData.socialLinks?.telegram || ''} onChange={handleSocialChange} className={inputClasses} placeholder="https://t.me/yourchannel" />
            </div>
            <div>
                <label htmlFor="whatsapp" className="block text-sm font-medium text-gray-700 dark:text-gray-300">WhatsApp Number</label>
                <input type="tel" id="whatsapp" name="whatsapp" value={formData.socialLinks?.whatsapp || ''} onChange={handleSocialChange} className={inputClasses} placeholder="213612345678" />
            </div>
        </div>
    );
};

const AppearanceSettingsSection: React.FC = () => {
    const { theme, toggleTheme } = useAdminUI();

    return (
        <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Choose how RocketShop looks to you. Select a single theme, or sync with your system.</p>
            <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center gap-3">
                    {theme === 'light' ? <Icons.SunIcon className="w-6 h-6 text-yellow-500" /> : <Icons.MoonIcon className="w-6 h-6 text-blue-400" />}
                    <div>
                        <h4 className="font-medium text-gray-800 dark:text-gray-200">Theme</h4>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Current theme: <span className="font-semibold capitalize">{theme}</span></p>
                    </div>
                </div>
                <button
                    type="button"
                    onClick={toggleTheme}
                    className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${theme === 'dark' ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-600'}`}
                    aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                >
                    <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${theme === 'dark' ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
            </div>
        </div>
    );
};

const PaymentOptionsSection: React.FC = () => {
    const { t } = useAppContext();
    const { settings, updateSettings } = useData();
    const [formData, setFormData] = useState<PaymentSettings>(settings.paymentSettings);
    const [hasChanged, setHasChanged] = useState(false);

    const gateways: PaymentGateway[] = ['Stripe', 'PayPal', 'CIB E-Pay', 'Edahabia', 'Custom'];
    const inputClasses = "mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900 sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed";

    const handleToggle = (field: 'onlinePaymentEnabled' | 'testModeEnabled') => {
        setFormData(prev => ({...prev, [field]: !prev[field]}));
        setHasChanged(true);
    }
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({...prev, [name]: value}));
        setHasChanged(true);
    };

    const handleGatewaySettingsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            gatewaySettings: {
                ...prev.gatewaySettings,
                [name]: value
            }
        }));
        setHasChanged(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateSettings({ ...settings, paymentSettings: formData });
        setHasChanged(false);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
                <div className="flex justify-between items-center p-3 border dark:border-gray-700 rounded-lg">
                    <div>
                        <h4 className="font-medium text-gray-800 dark:text-gray-200">Enable Online Payments</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Allow customers to pay with credit cards.</p>
                    </div>
                    <button type="button" onClick={() => handleToggle('onlinePaymentEnabled')} className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${formData.onlinePaymentEnabled ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-600'}`}>
                        <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${formData.onlinePaymentEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                </div>
                 <div className="flex justify-between items-center p-3 border dark:border-gray-700 rounded-lg">
                    <div>
                        <h4 className="font-medium text-gray-800 dark:text-gray-200">Enable Test Mode</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Simulate processing without real charges.</p>
                    </div>
                    <button type="button" onClick={() => handleToggle('testModeEnabled')} className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${formData.testModeEnabled ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-600'}`}>
                        <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${formData.testModeEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                </div>
            </div>

            <fieldset disabled={!formData.onlinePaymentEnabled} className="space-y-4 pt-4 border-t dark:border-gray-700">
                <legend className="text-md font-semibold text-gray-800 dark:text-gray-200">Gateway Configuration</legend>
                <div>
                    <label htmlFor="gateway" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Payment Gateway</label>
                    <select id="gateway" name="gateway" value={formData.gateway} onChange={handleChange} className={inputClasses}>
                        {gateways.map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                </div>

                <div className="space-y-4">
                    <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">API Keys</h4>
                     <input type="text" name="publicKey" placeholder="Public Key" value={formData.gatewaySettings.publicKey || ''} onChange={handleGatewaySettingsChange} className={inputClasses} />
                     <input type="password" name="secretKey" placeholder="Secret Key" value={formData.gatewaySettings.secretKey || ''} onChange={handleGatewaySettingsChange} className={inputClasses} />
                     <input type="text" name="merchantId" placeholder="Merchant ID (optional)" value={formData.gatewaySettings.merchantId || ''} onChange={handleGatewaySettingsChange} className={inputClasses} />
                </div>
                
                 <div className="space-y-4">
                    <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Callback URLs</h4>
                     <input type="url" name="successUrl" placeholder="Success URL" value={formData.successUrl || ''} onChange={handleChange} className={inputClasses} />
                     <input type="url" name="failedUrl" placeholder="Failed URL" value={formData.failedUrl || ''} onChange={handleChange} className={inputClasses} />
                     <input type="url" name="webhookUrl" placeholder="Webhook URL" value={formData.webhookUrl || ''} onChange={handleChange} className={inputClasses} />
                </div>
            </fieldset>

            <div className="text-right pt-2">
                <button type="submit" disabled={!hasChanged} className="bg-blue-600 text-white px-4 py-2 rounded-md font-semibold text-sm hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed">
                    {t('saveChanges')}
                </button>
            </div>
        </form>
    );
};

const UserManagementSection: React.FC = () => {
    const { t } = useAppContext();
    const { users, trashUser } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<AdminUser | null>(null);
    const [confirmingDelete, setConfirmingDelete] = useState<string | null>(null);

    const handleAddUser = () => { setEditingUser(null); setIsModalOpen(true); };
    const handleEditUser = (user: AdminUser) => { setEditingUser(user); setIsModalOpen(true); };
    const handleCloseModal = () => { setIsModalOpen(false); setEditingUser(null); };
    const handleDeleteConfirm = () => { if (confirmingDelete) trashUser(confirmingDelete); setConfirmingDelete(null); };

    return (
        <>
            <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4 mb-6">
                <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t('userManagementSubtext')}</p>
                </div>
                <button onClick={handleAddUser} className="w-full sm:w-auto bg-blue-600 text-white px-4 py-2.5 rounded-md font-semibold text-sm hover:bg-blue-700 transition-colors whitespace-nowrap flex items-center justify-center gap-2">
                    <Icons.PlusIcon className="w-4 h-4" />
                    {t('inviteUser')}
                </button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-600 dark:text-gray-400">
                    <thead className="bg-gray-50 dark:bg-gray-800 text-xs text-gray-700 dark:text-gray-400 uppercase">
                        <tr>
                            <th scope="col" className="px-6 py-3">{t('user')}</th>
                            <th scope="col" className="px-6 py-3">{t('role')}</th>
                            <th scope="col" className="px-6 py-3 text-right">{t('actions')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id} className="bg-white dark:bg-gray-900 border-b dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
                                        <div>
                                            <p className="font-medium text-gray-900 dark:text-white">{user.name}</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">{user.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">{t(user.role.toLowerCase() === 'customer' ? 'customerRole' : user.role.toLowerCase() as keyof typeof import('../constants').TRANSLATIONS)}</td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end items-center gap-3">
                                        <button onClick={() => handleEditUser(user)} className="p-1 text-gray-500 hover:text-blue-600 dark:hover:text-blue-400" title={t('editUser')}><Icons.PencilIcon className="w-5 h-5"/></button>
                                        <button onClick={() => setConfirmingDelete(user.id)} className="p-1 text-gray-500 hover:text-red-600 dark:hover:text-red-500" title={t('deleteUser')}><Icons.TrashIcon className="w-5 h-5"/></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {isModalOpen && <UserForm user={editingUser} onClose={handleCloseModal} />}
            <ConfirmationModal isOpen={!!confirmingDelete} onClose={() => setConfirmingDelete(null)} onConfirm={handleDeleteConfirm} title="Move User to Trash" message="⚠️ Are you sure you want to move this user to the trash bin?" />
        </>
    );
};

const NotificationSettingsSection: React.FC = () => {
    const [settings, setSettings] = useState({ newOrders: true, lowStock: true, newCustomers: false });
    const handleToggle = (key: keyof typeof settings) => { setSettings(prev => ({ ...prev, [key]: !prev[key] })); };
    const ToggleRow = ({ label, description, isEnabled, onToggle }: { label: string, description: string, isEnabled: boolean, onToggle: () => void }) => (
        <div className="flex justify-between items-center p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
            <div>
                <h4 className="font-medium text-gray-800 dark:text-gray-200">{label}</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">{description}</p>
            </div>
            <button type="button" onClick={onToggle} className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${isEnabled ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-600'}`}>
                <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${isEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
        </div>
    );
    return (
        <div className="space-y-4">
            <ToggleRow label="New Orders" description="Receive a notification for every new order placed." isEnabled={settings.newOrders} onToggle={() => handleToggle('newOrders')} />
            <ToggleRow label="Low Stock Alerts" description="Get notified when a product's stock falls below 10 units." isEnabled={settings.lowStock} onToggle={() => handleToggle('lowStock')} />
            <ToggleRow label="New Customer Sign-ups" description="Receive a notification when a new customer registers." isEnabled={settings.newCustomers} onToggle={() => handleToggle('newCustomers')} />
        </div>
    );
};


// --- Main Settings Page ---

const SettingsPage: React.FC = () => {
    const { t } = useAppContext();
    const { settings, updateSettings } = useData();
    const [formData, setFormData] = useState<StoreSettings>(settings);
    const [hasChanged, setHasChanged] = useState(false);
    
    // FIX: Add missing properties to StoreSettings
    const defaultSettings: StoreSettings = {
        storeName: 'RocketShop',
        storeLogoUrl: null,
        faviconUrl: null,
        showLogoInsteadOfName: false,
        logoTextColor: '#2C3E50',
        logoWidth: 150,
        logoHeight: 40,
        contactEmail: 'support@rocketshop.com',
        address: '123 Creativity Lane, Design City, 45678',
        currency: 'USD',
        defaultCountryCode: '213',
        socialLinks: {
            facebook: 'https://facebook.com',
            instagram: 'https://instagram.com',
            tiktok: 'https://tiktok.com',
        },
        paymentSettings: { onlinePaymentEnabled: false, testModeEnabled: true, gateway: 'Stripe', gatewaySettings: {} },
        marketingIntegrations: {
            meta: { connected: false },
            tiktok: { connected: false },
            googleAds: { connected: false },
            whatsApp: { connected: false },
        },
        trackingSettings: {
            consentGiven: null,
        },
        automationSettings: {
            abandonedCart: { enabled: false, template: '' },
            postPurchase: { enabled: false, template: '' }
        }
    };

    useEffect(() => {
        if (!hasChanged) {
            setFormData(settings);
        }
    }, [settings, hasChanged]);
    
    useEffect(() => {
        setHasChanged(JSON.stringify(settings) !== JSON.stringify(formData));
    }, [formData, settings]);

    const handleFormChange = (field: keyof StoreSettings, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };
    
    const handleResetBrand = () => {
        setFormData(prev => ({
            ...prev,
            storeName: defaultSettings.storeName,
            storeLogoUrl: defaultSettings.storeLogoUrl,
            faviconUrl: defaultSettings.faviconUrl,
            showLogoInsteadOfName: defaultSettings.showLogoInsteadOfName,
            logoTextColor: defaultSettings.logoTextColor,
            logoWidth: defaultSettings.logoWidth,
            logoHeight: defaultSettings.logoHeight,
        }));
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        handleFormChange(name as keyof StoreSettings, type === 'number' ? Number(value) : value);
    };

    const handleSocialChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, socialLinks: { ...(prev.socialLinks || {}), [name]: value } }));
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateSettings(formData);
    };

    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6">
            <div>
                <h1 className="text-2xl font-bold font-poppins text-gray-900 dark:text-white">{t('settings')}</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t('settingsSubtext')}</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
                <AccordionSection title="Brand Identity" icon={<Icons.SparklesIcon className="w-5 h-5" />} startOpen={true}>
                    <BrandIdentitySection
                        formData={formData}
                        onFormChange={handleFormChange}
                        onReset={handleResetBrand}
                    />
                </AccordionSection>

                <AccordionSection title="General Settings" icon={<Icons.SettingsIcon className="w-5 h-5" />}>
                    <GeneralSettingsFields formData={formData} handleInputChange={handleInputChange} />
                </AccordionSection>

                <AccordionSection title="Social Media" icon={<Icons.MegaphoneIcon className="w-5 h-5" />}>
                    <SocialLinksSection formData={formData} handleSocialChange={handleSocialChange} />
                </AccordionSection>
            </form>

            <AccordionSection title="Appearance Settings" icon={<Icons.SparklesIcon className="w-5 h-5" />}>
                <AppearanceSettingsSection />
            </AccordionSection>
            
            <AccordionSection title="Payment Options" icon={<Icons.CreditCardIcon className="w-5 h-5" />}>
                <PaymentOptionsSection />
            </AccordionSection>
            
            <AccordionSection title="User Management" icon={<Icons.UserGroupIcon className="w-5 h-5" />}>
                <UserManagementSection />
            </AccordionSection>

            <AccordionSection title="Notifications" icon={<Icons.BellIcon className="w-5 h-5" />}>
                <NotificationSettingsSection />
            </AccordionSection>

            {hasChanged && (
                <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-t border-gray-200 dark:border-gray-700 flex justify-center z-30">
                    <div className="container mx-auto flex justify-end">
                         <button type="button" onClick={handleSubmit} className="bg-blue-600 text-white px-6 py-2 rounded-md font-semibold text-sm hover:bg-blue-700 transition-colors shadow-lg">
                            {t('saveChanges')}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SettingsPage;