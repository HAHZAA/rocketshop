import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { useData } from '../context/DataContext';
import { useNotification } from '../context/NotificationContext';

import type { AdminProduct, Customization } from '../types';
import { StorefrontIcon, ArrowLeftIcon, PlusIcon, MinusIcon } from './Icons';
import CustomerOrderForm from './CustomerOrderForm';

// --- Product Card Component ---
const ProductCard: React.FC<{ product: AdminProduct; onConfirmOrder: (details: { customization: Customization; quantity: number }) => void; }> = ({ product, onConfirmOrder }) => {
    const { t, formatCurrency } = useAppContext();
    const { addToCart } = useData();
    const { addNotification } = useNotification();

    const [selectedColor, setSelectedColor] = useState(product.colors.length === 1 ? product.colors[0] : product.colors[0] || 'Default');
    const [selectedSize, setSelectedSize] = useState(product.sizes.length === 1 ? product.sizes[0] : product.sizes[0] || 'M');
    const [quantity, setQuantity] = useState(1);
    const [activeImageUrl, setActiveImageUrl] = useState(product.imageUrls[0] || '');

    // This effect updates the displayed image when a color is selected.
    // It assumes a convention: imageUrls[0] is default, imageUrls[1] corresponds to colors[0], etc.
    useEffect(() => {
        const colorIndex = product.colors.indexOf(selectedColor);
        const imageIndex = colorIndex !== -1 ? colorIndex + 1 : 0;
        
        if (product.imageUrls[imageIndex]) {
            setActiveImageUrl(product.imageUrls[imageIndex]);
        } else {
            setActiveImageUrl(product.imageUrls[0] || '');
        }
    }, [selectedColor, product.colors, product.imageUrls]);


    const handleAddToCart = () => {
        if (product.stock < quantity) {
            addNotification(`Only ${product.stock} items left in stock.`, 'error');
            return;
        }

        addToCart({
            productId: product.id,
            name: product.name,
            price: product.price,
            imageUrl: product.imageUrls[0], // Always use the primary image for the cart icon
            color: selectedColor,
            size: selectedSize,
            quantity: quantity,
        });
    };
    
    const handleConfirmOrderClick = () => {
        if (product.stock < quantity) {
            addNotification(`Only ${product.stock} items left in stock.`, 'error');
            return;
        }

        const customizationDetails: Customization = {
            product: product,
            color: selectedColor,
            size: selectedSize,
            elements: [], // No custom design elements for direct purchase
        };

        onConfirmOrder({ customization: customizationDetails, quantity });
    };

    return (
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden flex flex-col">
            <div className="relative aspect-square bg-gray-100 dark:bg-gray-800">
                 {product.imageUrls && product.imageUrls.length > 0 ? (
                    <img src={activeImageUrl} alt={`${product.name} - ${selectedColor}`} className="w-full h-full object-contain transition-opacity duration-300" />
                ) : (
                    <StorefrontIcon className="w-24 h-24 text-gray-300 dark:text-gray-600" />
                )}
            </div>
            
            <div className="p-4 md:p-6 flex-grow flex flex-col">
                <Link to={`/product/${product.id}`}>
                    <h2 className="text-xl font-bold font-poppins text-gray-900 dark:text-white hover:text-magenta transition-colors">{product.name}</h2>
                </Link>
                <p className="text-xl font-semibold text-magenta mt-2">{formatCurrency(product.price)}</p>
                
                <div className="flex-grow mt-3">
                    <div className="space-y-4">
                        {product.colors.length > 0 && (
                            <div>
                                <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">{t('color')}</label>
                                <div className="flex flex-wrap gap-2">
                                    {product.colors.map(colorName => (
                                        <button
                                            key={colorName}
                                            onClick={() => setSelectedColor(colorName)}
                                            className={`px-3 py-1 rounded-full border-2 transition-all duration-200 text-sm ${
                                                selectedColor === colorName
                                                ? 'border-blue-600 bg-blue-600 text-white'
                                                : 'border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 hover:border-indigo dark:hover:border-blue-400'
                                            }`}
                                        >
                                            {colorName}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                        {product.sizes.length > 0 && (
                            <div>
                                <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">{t('size')}</label>
                                <div className="flex flex-wrap gap-2">
                                    {product.sizes.map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`px-3 py-1 rounded-full border-2 transition-all duration-200 text-sm ${
                                                selectedSize === size
                                                ? 'border-blue-600 bg-blue-600 text-white'
                                                : 'border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 hover:border-indigo dark:hover:border-blue-400'
                                            }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                        <div>
                            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">Quantity</label>
                            <div className="flex items-center gap-2">
                                <button type="button" onClick={() => setQuantity(q => Math.max(1, q - 1))} disabled={quantity <= 1} className="p-2 rounded-md border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 transition-colors">
                                    <MinusIcon className="w-5 h-5" />
                                </button>
                                <span className="text-lg font-bold w-10 text-center">{quantity}</span>
                                <button type="button" onClick={() => setQuantity(q => q + 1)} className="p-2 rounded-md border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                                    <PlusIcon className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-4 mt-auto">
                    <div className="flex flex-col gap-2">
                        <button
                            onClick={handleAddToCart}
                            disabled={product.stock === 0}
                            className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition-opacity disabled:bg-gray-400 dark:disabled:bg-gray-700 disabled:cursor-not-allowed"
                        >
                            {product.stock > 0 ? t('addToCart') : 'Out of Stock'}
                        </button>
                        <button
                            onClick={handleConfirmOrderClick}
                            disabled={product.stock === 0}
                            className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition-opacity disabled:bg-gray-400 dark:disabled:bg-gray-700 disabled:cursor-not-allowed"
                        >
                            {product.stock > 0 ? t('confirmOrder') : 'Out of Stock'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};


// --- Main Shop Page Component ---
const ShopPage: React.FC = () => {
    const { t } = useAppContext();
    const { products } = useData();
    const [searchParams] = useSearchParams();
    const productId = searchParams.get('pid');
    
    const [isDirectCheckoutOpen, setIsDirectCheckoutOpen] = useState(false);
    const [directCheckoutItem, setDirectCheckoutItem] = useState<{ customization: Customization; quantity: number } | null>(null);

    const activeProducts = useMemo(() => {
        const allActive = products.filter(p => p.status === 'Active');
        if (productId) {
            return allActive.filter(p => p.id === productId);
        }
        return allActive;
    }, [products, productId]);

    const handleOpenDirectCheckout = (details: { customization: Customization; quantity: number }) => {
        setDirectCheckoutItem(details);
        setIsDirectCheckoutOpen(true);
    };

    const isPreviewing = productId && activeProducts.length > 0;
    const isPreviewNotFound = productId && activeProducts.length === 0;

    return (
        <>
            <div className="bg-gray-50 dark:bg-gray-950">
                <div className="container mx-auto p-4 md:p-8 min-h-[70vh]">
                     <div className="mb-4">
                        <Link to="/" className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors group">
                            <ArrowLeftIcon className="w-5 h-5 transition-transform group-hover:-translate-x-1 rtl:rotate-180 rtl:group-hover:translate-x-1" />
                            <span className="font-semibold">{t('back')}</span>
                        </Link>
                    </div>
                    <h1 className="text-4xl font-bold font-poppins mb-2 text-center text-gray-900 dark:text-white">{t('shop')}</h1>
                    {isPreviewing ? (
                        <p className="text-center text-lg text-gray-600 dark:text-gray-300">Showing a preview of: <strong>{activeProducts[0].name}</strong>. <Link to="/shop" className="text-blue-600 hover:underline">View all products</Link>.</p>
                    ) : isPreviewNotFound ? (
                        <p className="text-center text-lg text-red-600 dark:text-red-400">The product you're trying to preview could not be found. <Link to="/shop" className="text-blue-600 hover:underline">View all products</Link>.</p>
                    ) : (
                        <p className="text-center text-lg text-gray-600 dark:text-gray-300 mb-8">Explore our collection of high-quality apparel, ready for your next mission.</p>
                    )}
                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                        {activeProducts.length > 0 ? activeProducts.map(p => (
                            <ProductCard 
                                key={p.id} 
                                product={p}
                                onConfirmOrder={handleOpenDirectCheckout}
                             />
                        )) : (
                            !isPreviewNotFound && (
                                <div className="md:col-span-2 lg:col-span-3 text-center py-16">
                                    <StorefrontIcon className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600" />
                                    <p className="mt-4 text-gray-500 dark:text-gray-400">No products available at the moment. Check back soon!</p>
                                </div>
                            )
                        )}
                    </div>
                </div>
            </div>
             {isDirectCheckoutOpen && directCheckoutItem && (
                <CustomerOrderForm
                    customization={directCheckoutItem.customization}
                    quantity={directCheckoutItem.quantity}
                    onClose={() => setIsDirectCheckoutOpen(false)}
                    onOrderSuccess={() => {
                        setIsDirectCheckoutOpen(false);
                    }}
                />
            )}
        </>
    );
};

export default ShopPage;