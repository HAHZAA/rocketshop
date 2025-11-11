import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { useAppContext } from '../context/AppContext';
import { useNotification } from '../context/NotificationContext';
import ProductImageGallery from './ProductImageGallery';
import { ArrowLeftIcon, MinusIcon, PlusIcon } from './Icons';
import CustomerOrderForm from './CustomerOrderForm';
import type { Customization } from '../types';
import ConfirmationModal from './ConfirmationModal';

const ProductDetailPage: React.FC = () => {
    const { productId } = useParams<{ productId: string }>();
    const { products, addToCart } = useData();
    const { t, formatCurrency } = useAppContext();
    const { addNotification } = useNotification();

    const product = products.find(p => p.id === productId);

    const [selectedColor, setSelectedColor] = useState<string | null>(null);
    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [quantity, setQuantity] = useState(1);
    const [swiper, setSwiper] = useState<any>(null); // To hold swiper instance
    const [isDirectCheckoutOpen, setIsDirectCheckoutOpen] = useState(false);
    const [directCheckoutItem, setDirectCheckoutItem] = useState<Customization | null>(null);
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

    useEffect(() => {
        if (product) {
            // Pre-select if only one option is available, otherwise require user selection.
            setSelectedColor(product.colors.length === 1 ? product.colors[0] : null);
            setSelectedSize(product.sizes.length === 1 ? product.sizes[0] : null);
            setQuantity(1); // Reset quantity on product change
        }
    }, [product]);
    
    // This effect controls the image gallery based on color selection.
    // It assumes imageUrls[0] is default, imageUrls[1] corresponds to colors[0], etc.
    useEffect(() => {
        if (!swiper || !product) return;
        const colorIndex = selectedColor ? product.colors.indexOf(selectedColor) : -1;
        const imageIndex = colorIndex !== -1 ? colorIndex + 1 : 0; // Fallback to the first image
        
        if (product.imageUrls[imageIndex]) {
            swiper.slideToLoop(imageIndex);
        } else {
            swiper.slideToLoop(0);
        }
    }, [selectedColor, product, swiper]);


    if (!product) {
        return (
            <div className="container mx-auto p-8 text-center min-h-[60vh] flex flex-col justify-center items-center">
                <h1 className="text-3xl font-bold font-poppins mb-4">Product Not Found</h1>
                <Link to="/shop" className="inline-flex items-center gap-2 text-lg text-blue-600 hover:underline">
                    <ArrowLeftIcon className="w-5 h-5" />
                    Back to Shop
                </Link>
            </div>
        );
    }

    const validateOptions = (action: 'addToCart' | 'confirmOrder'): boolean => {
        const errorMessage = action === 'confirmOrder' 
            ? 'Please select all required options before confirming.' 
            : 'Please select product options first.';

        if (product.colors.length > 0 && !selectedColor) {
            addNotification(errorMessage, 'error');
            return false;
        }
        if (product.sizes.length > 0 && !selectedSize) {
            addNotification(errorMessage, 'error');
            return false;
        }
        if (product.stock < quantity) {
            addNotification(`Only ${product.stock} items in stock.`, 'error');
            return false;
        }
        return true;
    };

    const handleAddToCart = () => {
        if (!validateOptions('addToCart')) return;

        addToCart({
            productId: product.id,
            name: product.name,
            price: product.price,
            imageUrl: product.imageUrls[0],
            color: selectedColor || 'N/A',
            size: selectedSize || 'N/A',
            quantity: quantity,
        });
    };
    
    const handleConfirmOrder = () => {
        if (!validateOptions('confirmOrder')) return;
        setIsConfirmModalOpen(true);
    };

    const proceedToDirectCheckout = () => {
        const customizationForItem: Customization = {
            product: product,
            color: selectedColor || 'N/A',
            size: selectedSize || 'N/A',
            elements: [], // No custom design elements for direct purchase
        };
        
        setDirectCheckoutItem(customizationForItem);
        setIsDirectCheckoutOpen(true);
        setIsConfirmModalOpen(false);
    };

    return (
        <>
            <div className="bg-white dark:bg-gray-950">
                <div className="container mx-auto px-4 py-8 md:py-12">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
                        <div className="lg:col-span-2">
                            <ProductImageGallery imageUrls={product.imageUrls} productName={product.name} onSwiper={setSwiper} />
                        </div>
                        
                        <div className="lg:col-span-1 flex flex-col">
                            <h1 className="text-3xl md:text-4xl font-bold font-poppins text-gray-900 dark:text-white">{product.name}</h1>
                            <p className="text-gray-500 dark:text-gray-400 text-lg mt-2">{product.category}</p>
                            
                            <p className="text-4xl font-semibold text-magenta my-6">{formatCurrency(product.price)}</p>
                            
                            <div className="prose dark:prose-invert text-gray-600 dark:text-gray-300">
                               <p>{product.description}</p>
                            </div>

                            <div className="mt-8 space-y-4">
                                {/* Color Selector */}
                                {product.colors.length > 0 && (
                                    <div>
                                        <h3 className="text-sm font-medium text-gray-900 dark:text-white">Color: <span className="font-semibold">{selectedColor || "Please select"}</span></h3>
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            {product.colors.map(color => (
                                                <button key={color} onClick={() => setSelectedColor(color)} className={`px-3 py-1 rounded-full border-2 text-sm ${selectedColor === color ? 'border-blue-600 bg-blue-600 text-white' : 'border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 hover:border-indigo dark:hover:border-blue-400'}`}>{color}</button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                {/* Size Selector */}
                                {product.sizes.length > 0 && (
                                    <div>
                                        <h3 className="text-sm font-medium text-gray-900 dark:text-white">Size: <span className="font-semibold">{selectedSize || "Please select"}</span></h3>
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            {product.sizes.map(size => (
                                                <button key={size} onClick={() => setSelectedSize(size)} className={`px-3 py-1 rounded-full border-2 text-sm ${selectedSize === size ? 'border-blue-600 bg-blue-600 text-white' : 'border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 hover:border-indigo dark:hover:border-blue-400'}`}>{size}</button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                {/* Quantity Selector */}
                                <div>
                                    <h3 className="text-sm font-medium text-gray-900 dark:text-white">Quantity</h3>
                                    <div className="flex items-center gap-2 mt-2">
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
                             
                            <div className="mt-8 flex flex-col sm:flex-row gap-4">
                                <button onClick={handleAddToCart} disabled={product.stock === 0} className="flex-1 text-center bg-indigo text-white py-3 px-8 rounded-lg font-bold text-lg hover:opacity-90 transition-opacity disabled:bg-gray-400 dark:disabled:bg-gray-700 disabled:cursor-not-allowed">
                                    {product.stock > 0 ? t('addToCart') : 'Out of Stock'}
                                </button>
                                <button onClick={handleConfirmOrder} disabled={product.stock === 0} className="flex-1 text-center bg-indigo text-white py-3 px-8 rounded-lg font-bold text-lg hover:opacity-90 transition-opacity disabled:bg-gray-400 dark:disabled:bg-gray-700 disabled:cursor-not-allowed">
                                    {product.stock > 0 ? t('confirmOrder') : 'Out of Stock'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {isDirectCheckoutOpen && directCheckoutItem && (
                <CustomerOrderForm
                    customization={directCheckoutItem}
                    designNotes=""
                    quantity={quantity}
                    onClose={() => setIsDirectCheckoutOpen(false)}
                    onOrderSuccess={() => {
                        setIsDirectCheckoutOpen(false);
                        setQuantity(1);
                    }}
                />
            )}
            <ConfirmationModal
                isOpen={isConfirmModalOpen}
                onClose={() => setIsConfirmModalOpen(false)}
                onConfirm={proceedToDirectCheckout}
                title="Confirm Order"
                message="Are you sure you want to confirm this order?"
                confirmButtonClass="bg-blue-600 hover:bg-blue-700"
            />
        </>
    )
}

export default ProductDetailPage;