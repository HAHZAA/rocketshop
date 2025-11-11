import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { useData } from '../context/DataContext';
import { useNotification } from '../context/NotificationContext';
import { generateMarketingCopy } from '../services/geminiService';
import type { AdminProduct } from '../types';
import { SparklesIcon } from './Icons';

const AIAssistSubPage: React.FC = () => {
    const { t } = useAppContext();
    const { products } = useData();
    const { addNotification } = useNotification();

    const activeProducts = products.filter(p => p.status === 'Active');

    const [selectedProductId, setSelectedProductId] = useState<string>(activeProducts[0]?.id || '');
    const [copyType, setCopyType] = useState('Product Description');
    const [tone, setTone] = useState('Witty and fun');
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState('');
    const [copied, setCopied] = useState(false);

    const handleGenerate = async () => {
        if (!selectedProductId) {
            addNotification('Please select a product first.', 'error');
            return;
        }

        setIsLoading(true);
        setResult('');

        const selectedProduct = products.find(p => p.id === selectedProductId);
        if (selectedProduct) {
            const generatedCopy = await generateMarketingCopy(selectedProduct, copyType, tone);
            setResult(generatedCopy);
        } else {
            addNotification('Selected product not found.', 'error');
        }
        
        setIsLoading(false);
    };
    
    const handleCopy = () => {
        if (!result) return;
        navigator.clipboard.writeText(result);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const inputClasses = "block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900 sm:text-sm";

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold font-poppins text-gray-900 dark:text-white">{t('aiMarketingAssistant')}</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t('aiAssistSubtext')}</p>
            </div>
            
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm">
                <div className="p-6 space-y-4">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="product" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('selectProduct')}</label>
                            <select id="product" value={selectedProductId} onChange={e => setSelectedProductId(e.target.value)} className={`mt-1 ${inputClasses}`}>
                                <option value="" disabled>-- Choose a product --</option>
                                {activeProducts.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="copyType" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('copyType')}</label>
                            <select id="copyType" value={copyType} onChange={e => setCopyType(e.target.value)} className={`mt-1 ${inputClasses}`}>
                                <option value="Product Description">{t('productDescription')}</option>
                                <option value="Facebook Ad Post">{t('facebookAd')}</option>
                                <option value="Instagram Caption">{t('instagramCaption')}</option>
                            </select>
                        </div>
                    </div>
                     <div>
                        <label htmlFor="tone" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('toneOfVoice')}</label>
                        <input type="text" id="tone" value={tone} onChange={e => setTone(e.target.value)} className={`mt-1 ${inputClasses}`} />
                    </div>
                    <div>
                         <button onClick={handleGenerate} disabled={isLoading || !selectedProductId} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-md font-semibold text-sm hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed">
                            <SparklesIcon className="w-5 h-5" />
                            {isLoading ? t('generating') : t('generateCopy')}
                        </button>
                    </div>
                </div>
                
                <div className="p-6 border-t border-gray-200 dark:border-gray-700">
                    <div className="relative">
                        <pre className="bg-gray-50 dark:bg-gray-800/50 rounded-md p-4 whitespace-pre-wrap font-sans text-sm text-gray-700 dark:text-gray-300 min-h-[150px] flex items-center justify-center">
                            {isLoading ? (
                                <span className="animate-pulse">{t('generating')}</span>
                            ) : result ? (
                                result
                            ) : (
                                <span className="text-gray-400">{t('yourCopyWillAppearHere')}</span>
                            )}
                        </pre>
                        {result && !isLoading && (
                            <button onClick={handleCopy} className="absolute top-2 right-2 px-3 py-1 text-xs font-medium bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 border dark:border-gray-600 rounded-md hover:bg-gray-100 dark:hover:bg-gray-600">
                                {copied ? t('copied') : t('copyToClipboard')}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AIAssistSubPage;