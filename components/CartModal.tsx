import React, { useState, useMemo } from 'react';
import { useData } from '../context/DataContext';
import { useAppContext } from '../context/AppContext';
import { useNotification } from '../context/NotificationContext';
import * as Icons from './Icons';
import type { AdminOrder, Attribution } from '../types';
import { getSessionId } from '../services/analyticsService';
import { ALGERIAN_WILAYAS } from '../constants';

interface CartModalProps {
    isOpen: boolean;
    onClose: () => void;
}

type CartStep = 'review' | 'checkout' | 'cod_form' | 'online_message' | 'success';

const CartModal: React.FC<CartModalProps> = ({ isOpen, onClose }) => {
    const { cart, updateCartItemQuantity, removeFromCart, clearCart, addOrder, products, analyticsSessions, settings, logEvent } = useData();
    const { t, formatCurrency } = useAppContext();
    const { addNotification } = useNotification();
    const [step, setStep] = useState<CartStep>('review');
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '', lastName: '', phoneNumber: '', state: ALGERIAN_WILAYAS[0] || '', address: ''
    });

    const total = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);

    const handleClose = () => {
        onClose();
        // Reset to initial state after a short delay to allow for closing animation
        setTimeout(() => setStep('review'), 300);
    };
    
    const handleCheckout = () => {
        logEvent('initiate_checkout', { value: total, itemCount: cart.length });
        setStep('checkout');
    };
    
     const handleCodSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        const sessionId = getSessionId();
        const currentSession = analyticsSessions.find(s => s.id === sessionId);
        const attribution: Attribution | undefined = currentSession?.attribution;

        // Create a separate order for each item in the cart
        const orderCreationPromises = cart.map(item => {
            const product = products.find(p => p.id === item.productId);
            if (!product) return null;
            
            const newOrder: Omit<AdminOrder, 'id' | 'orderNumber' | 'customerName'> = {
                ...formData,
                productName: item.name,
                productId: item.productId,
                color: item.color,
                size: item.size,
                quantity: item.quantity,
                price: item.price * item.quantity,
                status: 'Pending',
                orderDate: new Date().toISOString().split('T')[0],
                designElements: [], // Cart orders don't have custom designs
                attribution,
                paymentDetails: { method: 'COD', status: 'Pending' }
            };
            
            const newOrderId = addOrder(newOrder);
            
            // Log purchase event for analytics
            logEvent('purchase', {
                orderId: newOrderId,
                value: newOrder.price,
                productId: item.productId,
                source: attribution?.source
            });
            return newOrderId;
        });

        // This is now synchronous, but we keep the structure
        const results = orderCreationPromises.filter(Boolean);
        
        if (results.length === cart.length) {
            addNotification("Your order has been saved. We will contact you soon.", 'success');
            clearCart();
            setStep('success');
        } else {
            addNotification("There was an issue creating some orders from your cart.", 'error');
        }

        setIsLoading(false);
    };


    if (!isOpen) return null;

    const renderEmptyCart = () => (
        <div className="text-center p-8">
            <Icons.ShoppingBagIcon className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600" />
            <h3 className="mt-4 text-xl font-semibold text-gray-800 dark:text-gray-200">{t('shoppingCart')}</h3>
            <p className="mt-2 text-gray-500 dark:text-gray-400">{t('emptyCart')}</p>
        </div>
    );
    
     const renderCartReview = () => (
        <>
            <div className="p-6 flex-grow overflow-y-auto">
                 {cart.map(item => (
                    <div key={item.id} className="flex items-start gap-4 py-4 border-b dark:border-gray-700 last:border-b-0">
                        <img src={item.imageUrl} alt={item.name} className="w-20 h-20 rounded-md object-cover bg-gray-100" />
                        <div className="flex-grow">
                            <p className="font-semibold text-gray-800 dark:text-white">{item.name}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{item.color} / {item.size}</p>
                            <p className="text-sm font-medium text-magenta mt-1">{formatCurrency(item.price)}</p>
                            <div className="flex items-center gap-2 mt-2">
                                <button onClick={() => updateCartItemQuantity(item.id, item.quantity - 1)} className="p-1 rounded-md border dark:border-gray-600"><Icons.MinusIcon className="w-4 h-4" /></button>
                                <span className="w-6 text-center font-semibold">{item.quantity}</span>
                                <button onClick={() => updateCartItemQuantity(item.id, item.quantity + 1)} className="p-1 rounded-md border dark:border-gray-600"><Icons.PlusIcon className="w-4 h-4" /></button>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="font-bold text-gray-900 dark:text-white">{formatCurrency(item.price * item.quantity)}</p>
                            <button onClick={() => removeFromCart(item.id)} className="text-xs text-red-500 hover:underline mt-2">Remove</button>
                        </div>
                    </div>
                 ))}
            </div>
             <div className="p-6 border-t dark:border-gray-700 space-y-4 flex-shrink-0">
                <div className="flex justify-between font-bold text-lg">
                    <span>{t('subtotal')}</span>
                    <span>{formatCurrency(total)}</span>
                </div>
                <button onClick={handleCheckout} className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition-opacity">
                    {t('checkout')}
                </button>
                <button onClick={clearCart} className="w-full text-center text-sm text-gray-500 dark:text-gray-400 hover:underline">
                    Clear Cart
                </button>
            </div>
        </>
    );
    
    const renderCheckoutChoice = () => (
        <div className="p-6 space-y-4">
             <button onClick={() => setStep('review')} className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800"><Icons.ArrowLeftIcon className="w-4 h-4"/> Back to Cart</button>
            <h3 className="text-lg font-semibold font-poppins text-gray-800 dark:text-gray-200">Choose Payment Method</h3>
             <button onClick={() => setStep('cod_form')} className="w-full flex items-center gap-4 p-4 border dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">
                <Icons.CodIcon className="w-8 h-8 text-gray-600 dark:text-gray-400" />
                <div>
                    <p className="font-semibold text-left">Cash on Delivery</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 text-left">Pay when you receive your order.</p>
                </div>
            </button>
             <button onClick={() => setStep('online_message')} className="w-full flex items-center gap-4 p-4 border dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">
                <Icons.CreditCardIcon className="w-8 h-8 text-gray-600 dark:text-gray-400" />
                <div>
                    <p className="font-semibold text-left">Online Payment</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 text-left">Pay with card (simulation).</p>
                </div>
            </button>
        </div>
    );
    
    const renderOnlineMessage = () => (
        <div className="p-6 text-center">
            <Icons.InformationCircleIcon className="w-12 h-12 mx-auto text-blue-500"/>
            <p className="mt-4 text-gray-700 dark:text-gray-300">Online payment simulation is not available yet. Please select Cash on Delivery to proceed.</p>
            <button onClick={() => setStep('checkout')} className="mt-6 w-full bg-blue-600 text-white py-2 rounded-lg font-bold hover:bg-blue-700">Back</button>
        </div>
    );

    const renderCodForm = () => {
        const inputClasses = "block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900 sm:text-sm";
        return (
            <form onSubmit={handleCodSubmit} className="p-6 space-y-4">
                 <button onClick={() => setStep('checkout')} className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800"><Icons.ArrowLeftIcon className="w-4 h-4"/> Back to Payment</button>
                <h3 className="text-lg font-semibold font-poppins text-gray-800 dark:text-gray-200">{t('shippingInformation')}</h3>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="cod-firstName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('firstName')}</label>
                        <input id="cod-firstName" name="firstName" required onChange={e => setFormData({...formData, firstName: e.target.value})} className={`mt-1 ${inputClasses}`} />
                    </div>
                    <div>
                        <label htmlFor="cod-lastName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('lastName')}</label>
                        <input id="cod-lastName" name="lastName" required onChange={e => setFormData({...formData, lastName: e.target.value})} className={`mt-1 ${inputClasses}`} />
                    </div>
                </div>
                 <div className="grid grid-cols-2 gap-4">
                     <div>
                        <label htmlFor="cod-phoneNumber" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('phoneNumber')}</label>
                        <input id="cod-phoneNumber" name="phoneNumber" type="tel" required onChange={e => setFormData({...formData, phoneNumber: e.target.value})} className={`mt-1 ${inputClasses}`}/>
                    </div>
                    <div>
                        <label htmlFor="cod-state" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('stateProvince')}</label>
                        <select id="cod-state" name="state" required onChange={e => setFormData({...formData, state: e.target.value})} defaultValue={ALGERIAN_WILAYAS[0] || ''} className={`mt-1 ${inputClasses}`}>
                            {ALGERIAN_WILAYAS.map(w => <option key={w} value={w}>{w}</option>)}
                        </select>
                    </div>
                </div>
                <div>
                    <label htmlFor="cod-address" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Address (Optional)</label>
                    <textarea id="cod-address" name="address" onChange={e => setFormData({...formData, address: e.target.value})} className={`mt-1 ${inputClasses}`} />
                </div>
                <button type="submit" disabled={isLoading} className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 disabled:opacity-50 flex justify-center">
                    {isLoading ? <Icons.SpinnerIcon className="w-6 h-6"/> : 'Place Order'}
                </button>
            </form>
        );
    }

    const renderSuccess = () => (
        <div className="p-8 text-center">
            <Icons.CheckCircleIcon className="w-16 h-16 mx-auto text-green-500"/>
            <h3 className="mt-4 text-xl font-semibold text-gray-800 dark:text-gray-200">Order Placed!</h3>
            <p className="mt-2 text-gray-500 dark:text-gray-400">Your order has been saved. We will contact you soon for confirmation.</p>
            <button onClick={handleClose} className="mt-6 w-full bg-blue-600 text-white py-2 rounded-lg font-bold hover:bg-blue-700">Continue Shopping</button>
        </div>
    );

    const renderStep = () => {
        switch (step) {
            case 'checkout': return renderCheckoutChoice();
            case 'cod_form': return renderCodForm();
            case 'online_message': return renderOnlineMessage();
            case 'success': return renderSuccess();
            case 'review':
            default: return cart.length > 0 ? renderCartReview() : renderEmptyCart();
        }
    }


    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-[99] flex justify-center items-center" onClick={handleClose}>
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-xl w-full max-w-md m-4 max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                <div className="p-4 border-b dark:border-gray-800 flex justify-between items-center flex-shrink-0">
                    <h2 className="text-xl font-bold font-poppins text-gray-900 dark:text-white">{t('shoppingCart')}</h2>
                    <button onClick={handleClose} className="text-gray-500 hover:text-gray-800 dark:hover:text-gray-200"><Icons.CloseIcon className="w-6 h-6" /></button>
                </div>
                {renderStep()}
            </div>
        </div>
    );
};

export default CartModal;