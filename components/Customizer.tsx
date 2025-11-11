import React, { useState, useRef, ChangeEvent, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, A11y } from 'swiper/modules';
import type { AdminProduct, DesignElement, Customization, ProductTypeOptions } from '../types';
import { useAppContext } from '../context/AppContext';
import { useData } from '../context/DataContext';
import { useNotification } from '../context/NotificationContext';
import { generateProductMockup } from '../services/geminiService';
import { CloseIcon, ArrowLeftIcon, StorefrontIcon, MinusIcon, PlusIcon, SparklesIcon, SpinnerIcon } from './Icons';
import CustomerOrderForm from './CustomerOrderForm';

const Customizer: React.FC = () => {
    const { t, formatCurrency } = useAppContext();
    const { customizationOptions, logEvent } = useData();
    const { addNotification } = useNotification();

    const [step, setStep] = useState(1); // 1: Select Type, 2: Customize
    const [selectedType, setSelectedType] = useState<ProductTypeOptions | null>(null);
    const [selectedColor, setSelectedColor] = useState<string | null>(null);
    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [quantity, setQuantity] = useState(1);
    const [designNotes, setDesignNotes] = useState('');
    const [sliderElement, setSliderElement] = useState<DesignElement | null>(null);
    const [isOrderFormOpen, setIsOrderFormOpen] = useState(false);
    const [currentCustomization, setCurrentCustomization] = useState<Customization | null>(null);
    const [isLoadingAI, setIsLoadingAI] = useState(false);
    const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);


    const fileInputRef = useRef<HTMLInputElement>(null);
    const canvasRef = useRef<HTMLDivElement>(null);

    const uploadedImages = useMemo(() => {
        if (!sliderElement?.content) return [];
        try {
            const images = JSON.parse(sliderElement.content);
            return Array.isArray(images) ? images : [];
        } catch (e) {
            return [];
        }
    }, [sliderElement]);

    const canConfirmOrder = selectedColor && selectedSize && uploadedImages.length > 0;

    const handleTypeSelect = (type: ProductTypeOptions) => {
        setSelectedType(type);
        setStep(2);
    };

    const resetCustomizer = () => {
        setStep(1);
        setSelectedType(null);
        setSelectedColor(null);
        setSelectedSize(null);
        setSliderElement(null);
        setDesignNotes('');
        setCurrentCustomization(null);
        setIsOrderFormOpen(false);
        setQuantity(1);
        setGeneratedImageUrl(null);
        setIsLoadingAI(false);
    };

    const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files) return;
        const files = Array.from(e.target.files);
        const currentImageCount = uploadedImages.length;
        const maxImages = 3;

        if (currentImageCount >= maxImages) {
            addNotification(`You can upload up to ${maxImages} images.`, 'error');
            e.target.value = '';
            return;
        }

        const filesToUpload = files.slice(0, maxImages - currentImageCount);

        filesToUpload.forEach((file: File) => {
            if (!['image/png', 'image/jpeg'].includes(file.type)) {
                addNotification('Please upload a PNG or JPG file.', 'error'); return;
            }
            const reader = new FileReader();
            reader.onload = (event) => {
                const imageUrl = event.target?.result as string;
                if (!imageUrl) return;

                const newImage = { id: `img-${Date.now()}-${Math.random()}`, url: imageUrl };
                setSliderElement(prev => {
                    if (prev) {
                        const existingImages = JSON.parse(prev.content || '[]');
                        return { ...prev, content: JSON.stringify([...existingImages, newImage]) };
                    } else {
                        if (!canvasRef.current) return null;
                        return {
                            id: `slider-${Date.now()}`, type: 'image',
                            content: JSON.stringify([newImage]),
                            x: 50, y: 50, width: 300, height: 300,
                        };
                    }
                });
            };
            reader.readAsDataURL(file);
        });
        e.target.value = '';
    };

    const removeImage = (idToRemove: string) => {
        if (!sliderElement) return;
        const updatedImages = uploadedImages.filter(img => img.id !== idToRemove);
        setSliderElement(prev => prev ? { ...prev, content: JSON.stringify(updatedImages) } : null);
        if (updatedImages.length === 0) setSliderElement(null);
    };

    const handlePlaceOrderClick = () => {
        if (!canConfirmOrder || !selectedType || !selectedColor || !selectedSize) return;

        logEvent('initiate_checkout', { productId: selectedType.id, productName: selectedType.name, value: selectedType.basePrice });

        const tempProduct: AdminProduct = {
            id: selectedType.id, name: selectedType.name, price: selectedType.basePrice, imageUrls: [],
            description: '', category: selectedType.name, stock: 999, status: 'Active',
            colors: selectedType.colors, sizes: selectedType.sizes,
        };
        const customization: Customization = {
            product: tempProduct, color: selectedColor, size: selectedSize, elements: sliderElement ? [sliderElement] : [],
        };
        setCurrentCustomization(customization);
        setIsOrderFormOpen(true);
    };
    
    const handleGenerateMockup = async () => {
        if (!selectedType?.mockupImageUrl || uploadedImages.length === 0 || !designNotes.trim()) {
            addNotification('Please select a product, upload a design, and provide placement notes.', 'error');
            return;
        }

        setIsLoadingAI(true);
        setGeneratedImageUrl(null);

        try {
            const baseProductImage = selectedType.mockupImageUrl;
            const designImage = uploadedImages[0].url; // Use the first uploaded design
            const prompt = `Combine these two images. The first image is a product mockup, and the second is a user's design. Place the user's design onto the product based on these instructions: "${designNotes}". The final result should be a high-quality, realistic product photo. IMPORTANT: If a person's face is visible in the generated image, it must be covered with a stylish mask (like an animal mask, a futuristic visor, or something creative). Do not show the person's real face.`;

            const generatedData = await generateProductMockup(baseProductImage, designImage, prompt);
            setGeneratedImageUrl(`data:image/png;base64,${generatedData}`);

        } catch (error: any) {
            addNotification(error.message || 'Failed to generate AI preview.', 'error');
        } finally {
            setIsLoadingAI(false);
        }
    };


    const renderStep1 = () => (
        <div>
            <div className="mb-6">
                <Link to="/" className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors group">
                    <ArrowLeftIcon className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
                    <span className="font-semibold">Back to Home</span>
                </Link>
            </div>
            <div className="text-center">
                <h1 className="text-3xl font-bold font-poppins mb-2 text-gray-900 dark:text-white">{t('chooseBase')}</h1>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">{t('chooseBaseDesc')}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {customizationOptions.map(type => (
                        <div key={type.id} onClick={() => handleTypeSelect(type)} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-105 hover:shadow-xl group">
                            <div className="aspect-square bg-gray-100 flex items-center justify-center">
                                 <img src={type.mockupImageUrl || `https://picsum.photos/seed/${type.name}/400/400`} alt={type.name} className="w-full h-full object-cover"/>
                            </div>
                            <div className="p-4">
                                <h3 className="text-xl font-bold font-poppins text-gray-900 dark:text-white group-hover:text-magenta transition-colors">{type.name}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
    
    const renderStep2 = () => {
        if (!selectedType) return null;
        
        if (isLoadingAI || generatedImageUrl) {
            return (
                 <div>
                     <div className="mb-4">
                        <button onClick={() => { setGeneratedImageUrl(null); setIsLoadingAI(false); }} className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors group">
                            <ArrowLeftIcon className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
                            <span className="font-semibold">Back to Editor</span>
                        </button>
                    </div>
                    <div className="bg-white dark:bg-gray-900 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800">
                        <h3 className="text-lg font-bold font-poppins text-gray-900 dark:text-white mb-4">AI Generated Preview</h3>
                        <div className="w-full max-w-[500px] mx-auto bg-gray-100 dark:bg-gray-800 rounded-lg relative aspect-square shadow-inner overflow-hidden flex items-center justify-center">
                            {isLoadingAI && <SpinnerIcon className="w-16 h-16 text-magenta" />}
                            {generatedImageUrl && <img src={generatedImageUrl} alt="AI Generated Mockup" className="max-w-full max-h-full object-contain" />}
                        </div>
                    </div>
                </div>
            )
        }

        return (
            <div>
                 <div className="mb-4">
                    <button onClick={resetCustomizer} className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors group">
                        <ArrowLeftIcon className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
                        <span className="font-semibold">Back to Product Types</span>
                    </button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left: Options */}
                    <div className="lg:col-span-3 bg-white dark:bg-gray-900 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 h-fit space-y-6">
                        <div>
                            <h3 className="text-lg font-bold font-poppins text-gray-900 dark:text-white">1. Select Options</h3>
                            <div className="mt-4 space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">{t('color')}</label>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedType.colors.map(c => (
                                            <button key={c} onClick={() => setSelectedColor(c)} className={`px-3 py-1 rounded-full border-2 text-sm ${selectedColor === c ? 'border-blue-600 bg-blue-600 text-white' : 'border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 hover:border-indigo dark:hover:border-blue-400'}`}>{c}</button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">{t('size')}</label>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedType.sizes.map(s => (
                                            <button key={s} onClick={() => setSelectedSize(s)} className={`px-3 py-1 rounded-full border-2 text-sm ${selectedSize === s ? 'border-blue-600 bg-blue-600 text-white' : 'border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 hover:border-indigo dark:hover:border-blue-400'}`}>{s}</button>
                                        ))}
                                    </div>
                                </div>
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
                         <div className="border-t dark:border-gray-700 pt-4">
                            <div className="text-2xl font-bold font-poppins text-magenta">{formatCurrency(selectedType.basePrice * quantity)}</div>
                        </div>
                    </div>

                    {/* Center: Canvas & Notes */}
                    <div className="lg:col-span-6 space-y-6">
                        <div className="bg-white dark:bg-gray-900 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800">
                             <h3 className="text-lg font-bold font-poppins text-gray-900 dark:text-white mb-2">2. {t('uploadImage')}</h3>
                             <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">You can upload up to 3 images. Swipe to preview your designs.</p>
                             <div ref={canvasRef} className="w-full max-w-[500px] mx-auto bg-gray-100 dark:bg-gray-800 rounded-lg relative aspect-square shadow-inner overflow-hidden bg-center bg-contain bg-no-repeat" style={{ backgroundImage: selectedType.mockupImageUrl ? `url(${selectedType.mockupImageUrl})` : 'none' }}>
                                {!sliderElement || uploadedImages.length === 0 ? (
                                    <div onClick={() => fileInputRef.current?.click()} className="absolute inset-0 flex items-center justify-center p-4 cursor-pointer bg-black/10 dark:bg-black/20">
                                        <div className="w-full h-full flex items-center justify-center border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg text-center text-gray-500 dark:text-gray-400 p-4">
                                            Click to upload your design
                                        </div>
                                    </div>
                                ) : (
                                    <div className="product-gallery w-full h-full">
                                        <Swiper modules={[Navigation, Pagination, A11y]} spaceBetween={0} slidesPerView={1} navigation={uploadedImages.length > 1} pagination={uploadedImages.length > 1 ? { clickable: true } : false} loop={uploadedImages.length > 1} className="w-full h-full">
                                            {uploadedImages.map(image => (
                                                <SwiperSlide key={image.id} className="relative bg-transparent">
                                                    <div className="w-full h-full flex items-center justify-center p-4">
                                                        <img src={image.url} alt="Custom design" className="max-w-full max-h-full object-contain pointer-events-none" />
                                                    </div>
                                                    <button onClick={() => removeImage(image.id)} className="absolute top-2 right-2 z-10 p-1 bg-black/40 text-white rounded-full hover:bg-black/60"><CloseIcon className="w-4 h-4" /></button>
                                                </SwiperSlide>
                                            ))}
                                        </Swiper>
                                    </div>
                                )}
                            </div>
                            <div className="text-center mt-2">
                                <button onClick={() => fileInputRef.current?.click()} className="text-sm font-medium text-blue-600 hover:underline">
                                    {uploadedImages.length > 0 ? 'Upload another image' : ''}
                                </button>
                                <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/png, image/jpeg" className="hidden" multiple />
                            </div>
                        </div>
                        <div className="bg-white dark:bg-gray-900 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800">
                            <h3 className="text-lg font-bold font-poppins text-gray-900 dark:text-white mb-2">3. Add Placement Notes</h3>
                            <textarea value={designNotes} onChange={e => setDesignNotes(e.target.value)} placeholder="Example: Place my design on the front center of the hoodie." className="w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 placeholder-gray-500 border border-gray-200 dark:border-gray-600 rounded-md p-3 text-sm resize-none focus:ring-2 focus:ring-magenta" rows={3}/>
                        </div>
                    </div>
                    
                    {/* Right: Summary & Action */}
                    <div className="lg:col-span-3 bg-white dark:bg-gray-900 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 h-fit">
                        <h3 className="text-lg font-bold font-poppins text-gray-900 dark:text-white mb-4">4. Confirm Your Order</h3>
                        <div className="space-y-2 text-sm text-gray-800 dark:text-gray-300">
                            <div className="flex justify-between"><span>Product Type:</span> <span className="font-semibold">{selectedType.name}</span></div>
                            <div className="flex justify-between"><span>Color:</span> <span className="font-semibold">{selectedColor || 'Not selected'}</span></div>
                            <div className="flex justify-between"><span>Size:</span> <span className="font-semibold">{selectedSize || 'Not selected'}</span></div>
                            <div className="flex justify-between"><span>Quantity:</span> <span className="font-semibold">{quantity}</span></div>
                            <div className="flex justify-between"><span>Designs:</span> <span className="font-semibold">{uploadedImages.length} uploaded</span></div>
                        </div>
                        
                        <div className="pt-4 mt-4 border-t border-gray-200 dark:border-gray-700">
                            <button
                                onClick={handleGenerateMockup}
                                disabled={!selectedType.mockupImageUrl || uploadedImages.length === 0 || !designNotes.trim()}
                                className="w-full bg-indigo text-white py-3 rounded-lg font-bold text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
                            >
                                <SparklesIcon className="w-6 h-6"/>
                                Generate AI Preview
                            </button>
                        </div>
                        
                        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 text-2xl font-bold font-poppins text-magenta text-right">
                            {formatCurrency(selectedType.basePrice * quantity)}
                        </div>

                        {canConfirmOrder && (
                            <button onClick={handlePlaceOrderClick} className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:opacity-90 transition-opacity">
                                {t('confirmOrder')}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    return (
        <>
            <div className="container mx-auto p-4 md:p-8">
                {step === 1 ? renderStep1() : renderStep2()}
            </div>
            {isOrderFormOpen && currentCustomization && (
                <CustomerOrderForm
                    customization={currentCustomization}
                    designNotes={designNotes}
                    quantity={quantity}
                    onClose={() => setIsOrderFormOpen(false)}
                    onOrderSuccess={() => {
                        setIsOrderFormOpen(false);
                        resetCustomizer();
                    }}
                />
            )}
        </>
    );
};

export default Customizer;