import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { useData } from '../context/DataContext';
import { useNotification } from '../context/NotificationContext';
import type { Customization, AdminOrder, Attribution } from '../types';
import { CloseIcon, CodIcon, VisaIcon, MastercardIcon, PaypalIcon, StripeIcon, EdahabiaIcon, ArrowLeftIcon, SpinnerIcon } from './Icons';
import { ALGERIAN_WILAYAS } from '../constants';
import { getSessionId } from '../services/analyticsService';

interface CustomerOrderFormProps {
    customization: Customization;
    designNotes?: string;
    onClose: () => void;
    onOrderSuccess: () => void;
    quantity: number;
}

const CustomerOrderForm: React.FC<CustomerOrderFormProps> = ({ customization, designNotes, onClose, onOrderSuccess, quantity }) => {
    const { t, formatCurrency } = useAppContext();
    const { addOrder, analyticsSessions, settings, logEvent } = useData();
    const { addNotification } = useNotification();

    const [formStep, setFormStep] = useState<'details' | 'payment'>('details');
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phoneNumber: '',
        state: ALGERIAN_WILAYAS[0] || '',
        address: ''
    });
    const [paymentMethod, setPaymentMethod] = useState<'COD' | 'Online'>('COD');

    const [cardData, setCardData] = useState({ name: '', number: '', expiry: '', cvv: '' });
    const [cardErrors, setCardErrors] = useState<{ [key: string]: string }>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let { name, value } = e.target;
        if (name === 'number') {
            value = value.replace(/\D/g, '').slice(0, 16);
        } else if (name === 'expiry') {
            value = value.replace(/\D/g, '').slice(0, 4);
            if (value.length > 2) {
                value = value.slice(0, 2) + '/' + value.slice(2);
            }
        } else if (name === 'cvv') {
            value = value.replace(/\D/g, '').slice(0, 4);
        }
        setCardData(prev => ({ ...prev, [name]: value }));
        if (cardErrors[name]) {
            setCardErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };
    
    const validateCardDetails = (): boolean => {
        const errors: { [key: string]: string } = {};
        if (!cardData.name.trim()) errors.name = "Cardholder name is required.";
        if (cardData.number.length !== 16) errors.number = "Card number must be 16 digits.";
        
        const expiryMatch = cardData.expiry.match(/^(0[1-9]|1[0-2])\/([0-9]{2})$/);
        if (!expiryMatch) {
            errors.expiry = "Invalid format. Use MM/YY.";
        } else {
            const [, month, year] = expiryMatch;
            const expiryDate = new Date(Number(`20${year}`), Number(month) -1);
            const now = new Date();
            now.setMonth(now.getMonth() -1); 
            if (expiryDate < now) {
                errors.expiry = "Card has expired.";
            }
        }

        if (cardData.cvv.length < 3 || cardData.cvv.length > 4) errors.cvv = "CVV must be 3 or 4 digits.";

        setCardErrors(errors);
        return Object.keys(errors).length === 0;
    };


    const saveOrder = (paymentStatus: 'Pending' | 'Awaiting Payment' | 'Paid', fulfillmentStatus: 'Pending' | 'Paid'): string | null => {
        const sessionId = getSessionId();
        const currentSession = analyticsSessions.find(s => s.id === sessionId);
        const attribution: Attribution | undefined = currentSession?.attribution;
        
        const newOrderData: Omit<AdminOrder, 'id' | 'orderNumber' | 'customerName'> = {
            ...formData,
            productName: customization.product.name,
            productId: customization.product.id,
            color: customization.color,
            size: customization.size,
            quantity: quantity,
            price: customization.product.price * quantity,
            status: fulfillmentStatus,
            orderDate: new Date().toISOString().split('T')[0],
            designElements: customization.elements,
            designNotes: designNotes,
            attribution,
            paymentDetails: {
                method: paymentMethod,
                status: paymentStatus,
                transactionId: paymentStatus === 'Paid' ? `test_txn_${Date.now()}` : undefined
            }
        };
        
        const newOrderId = addOrder(newOrderData);
        
        logEvent('purchase', {
            orderId: newOrderId,
            value: customization.product.price * quantity,
            productId: customization.product.id,
            source: attribution?.source
        });

        return newOrderId;
    }

    const handleDetailsSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (paymentMethod === 'COD') {
            const newOrderId = saveOrder('Pending', 'Pending');
            if (newOrderId) {
                addNotification(t('orderRegisteredSuccess'), 'success');
                onOrderSuccess();
            }
        } else { // Online Payment
            logEvent('initiate_checkout', {
                productId: customization.product.id,
                value: customization.product.price * quantity,
            });

            const { onlinePaymentEnabled, testModeEnabled } = settings.paymentSettings;
            
            if (onlinePaymentEnabled && testModeEnabled) {
                setFormStep('payment');
            } else {
                const newOrderId = saveOrder('Awaiting Payment', 'Pending');
                 if (newOrderId) {
                    addNotification('✅ تم حفظ طلبك بنجاح. سيتم توجيهك إلى بوابة الدفع عند تفعيل الخدمة.', 'info');
                    onOrderSuccess();
                }
            }
        }
    };

    const handlePaymentSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateCardDetails()) {
            addNotification('⚠️ يرجى التحقق من معلومات البطاقة.', 'error');
            return;
        }
        setIsLoading(true);
        setTimeout(() => { // Simulate API call
            const newOrderId = saveOrder('Paid', 'Paid');
            if(newOrderId) {
                addNotification('💳 تمت عملية الدفع التجريبية بنجاح.', 'success');
                onOrderSuccess();
            }
            setIsLoading(false);
        }, 1500);
    }
    
    const inputClasses = "mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900 sm:text-sm";
    const errorInputClasses = "border-red-500 focus:ring-red-500";


    const renderDetailsForm = () => (
        <form onSubmit={handleDetailsSubmit} className="p-6">
            <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-md mb-4 text-sm">
                <div className="flex justify-between font-semibold">
                    <span>{customization.product.name} (x{quantity})</span>
                    <span>{formatCurrency(customization.product.price * quantity)}</span>
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                    <span>Color: {customization.color}</span>, <span>Size: {customization.size}</span>
                </div>
            </div>

            <h3 className="text-lg font-semibold font-poppins text-gray-800 dark:text-gray-200 mb-4">{t('shippingInformation')}</h3>
            <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('firstName')}</label>
                        <input type="text" id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} required className={inputClasses} />
                    </div>
                    <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('lastName')}</label>
                        <input type="text" id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} required className={inputClasses} />
                    </div>
                </div>
                 <div className="grid grid-cols-2 gap-4">
                     <div>
                        <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('phoneNumber')}</label>
                        <input type="tel" id="phoneNumber" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} required className={inputClasses} />
                    </div>
                    <div>
                        <label htmlFor="state" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('stateProvince')}</label>
                        <select 
                            id="state" 
                            name="state" 
                            value={formData.state} 
                            onChange={handleChange} 
                            required 
                            className={inputClasses}
                        >
                            <option value="" disabled>Select a Wilaya</option>
                            {ALGERIAN_WILAYAS.map(wilaya => (
                                <option key={wilaya} value={wilaya}>{wilaya}</option>
                            ))}
                        </select>
                    </div>
                </div>
                <div>
                    <label htmlFor="address" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('address')} (Optional)</label>
                    <textarea id="address" name="address" value={formData.address} onChange={handleChange} rows={3} className={inputClasses} />
                </div>
            </div>

            <div className="pt-6 mt-6 border-t dark:border-gray-700">
                <h3 className="text-lg font-semibold font-poppins text-gray-800 dark:text-gray-200 mb-4">Payment Method</h3>
                <div className="space-y-3">
                    <div className={`p-3 border rounded-lg cursor-pointer ${paymentMethod === 'COD' ? 'border-blue-500 bg-blue-50 dark:bg-gray-800' : 'dark:border-gray-700'}`} onClick={() => setPaymentMethod('COD')}>
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input type="radio" name="paymentMethod" value="COD" checked={paymentMethod === 'COD'} onChange={() => setPaymentMethod('COD')} className="w-4 h-4 text-blue-600 focus:ring-blue-500" />
                            <CodIcon className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                            <span className="font-medium text-gray-800 dark:text-gray-200">Cash on Delivery</span>
                        </label>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 pl-12" dir="rtl">سيتم الدفع عند استلام الطلب من مندوب التوصيل.</p>
                    </div>
                    
                    <div className={`p-3 border rounded-lg cursor-pointer ${paymentMethod === 'Online' ? 'border-blue-500 bg-blue-50 dark:bg-gray-800' : 'dark:border-gray-700'}`} onClick={() => setPaymentMethod('Online')}>
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input type="radio" name="paymentMethod" value="Online" checked={paymentMethod === 'Online'} onChange={() => setPaymentMethod('Online')} className="w-4 h-4 text-blue-600 focus:ring-blue-500" />
                            <span className="font-medium text-gray-800 dark:text-gray-200">Online Payment</span>
                        </label>
                        <div className="pl-12 mt-2 flex items-center gap-2 flex-wrap">
                            <VisaIcon className="h-6 text-gray-500 dark:text-gray-400" />
                            <MastercardIcon className="h-6 text-gray-500 dark:text-gray-400" />
                            <PaypalIcon className="h-6 text-gray-500 dark:text-gray-400" />
                            <StripeIcon className="h-6 text-gray-500 dark:text-gray-400" />
                            <EdahabiaIcon className="h-6 text-gray-500 dark:text-gray-400" />
                        </div>
                    </div>
                </div>
            </div>

             <div className="pt-6 flex justify-end gap-3">
                <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white dark:bg-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-600">
                    {t('cancelled')}
                </button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700">
                    {paymentMethod === 'Online' ? 'Next: Payment' : t('confirm')}
                </button>
            </div>
        </form>
    );

    const renderPaymentForm = () => (
         <form onSubmit={handlePaymentSubmit} className="p-6">
            <button onClick={() => setFormStep('details')} className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white mb-4">
                <ArrowLeftIcon className="w-4 h-4" /> Back to details
            </button>
            <h3 className="text-lg font-semibold font-poppins text-gray-800 dark:text-gray-200 mb-4">Enter Card Details (Test Mode)</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Total amount to be charged: <span className="font-bold">{formatCurrency(customization.product.price * quantity)}</span></p>
            <div className="space-y-4">
                 <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Cardholder Name</label>
                    <input type="text" id="name" name="name" value={cardData.name} onChange={handleCardChange} required className={`${inputClasses} ${cardErrors.name ? errorInputClasses : ''}`} />
                    {cardErrors.name && <p className="text-xs text-red-500 mt-1">{cardErrors.name}</p>}
                </div>
                <div>
                    <label htmlFor="number" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Card Number</label>
                    <input type="text" inputMode="numeric" id="number" name="number" value={cardData.number} onChange={handleCardChange} required placeholder="0000 0000 0000 0000" className={`${inputClasses} ${cardErrors.number ? errorInputClasses : ''}`} />
                    {cardErrors.number && <p className="text-xs text-red-500 mt-1">{cardErrors.number}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="expiry" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Expiry Date</label>
                        <input type="text" id="expiry" name="expiry" value={cardData.expiry} onChange={handleCardChange} required placeholder="MM/YY" className={`${inputClasses} ${cardErrors.expiry ? errorInputClasses : ''}`} />
                        {cardErrors.expiry && <p className="text-xs text-red-500 mt-1">{cardErrors.expiry}</p>}
                    </div>
                    <div>
                        <label htmlFor="cvv" className="block text-sm font-medium text-gray-700 dark:text-gray-300">CVV</label>
                        <input type="text" inputMode="numeric" id="cvv" name="cvv" value={cardData.cvv} onChange={handleCardChange} required placeholder="123" className={`${inputClasses} ${cardErrors.cvv ? errorInputClasses : ''}`} />
                        {cardErrors.cvv && <p className="text-xs text-red-500 mt-1">{cardErrors.cvv}</p>}
                    </div>
                </div>
                <div className="flex items-center">
                    <input id="saveCard" name="saveCard" type="checkbox" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 rounded" />
                    <label htmlFor="saveCard" className="ml-2 block text-sm text-gray-900 dark:text-gray-300">Save this card for later</label>
                </div>
            </div>
             <div className="pt-6 flex justify-end">
                <button type="submit" disabled={isLoading} className="w-full px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center">
                    {isLoading ? <SpinnerIcon className="w-5 h-5"/> : 'Confirm Payment'}
                </button>
            </div>
        </form>
    );

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center"
            onClick={onClose}
        >
            <div 
                className="bg-white dark:bg-gray-900 rounded-lg shadow-xl w-full max-w-lg m-4 max-h-[90vh] flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center flex-shrink-0">
                    <h2 className="text-xl font-bold font-poppins text-gray-900 dark:text-white">
                        {t('completeYourOrder')}
                    </h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800 dark:hover:text-gray-200">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </div>
                <div className="overflow-y-auto">
                    {formStep === 'details' ? renderDetailsForm() : renderPaymentForm()}
                </div>
            </div>
        </div>
    );
};

export default CustomerOrderForm;