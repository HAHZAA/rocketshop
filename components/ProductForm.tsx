import React, { useState, useEffect, ChangeEvent, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { useData } from '../context/DataContext';
import { useNotification } from '../context/NotificationContext';
import type { AdminProduct } from '../types';
import { CloseIcon, TrashIcon } from './Icons';

interface ProductFormProps {
    product: AdminProduct | null;
    onClose: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ product, onClose }) => {
    const { t } = useAppContext();
    const { addProduct, updateProduct, customizationOptions } = useData();
    const { addNotification } = useNotification();

    const getInitialFormData = (p: AdminProduct | null) => ({
        name: p?.name || '',
        description: p?.description || '',
        category: p?.category || (customizationOptions.length > 0 ? customizationOptions[0].name : ''),
        price: p?.price || 0,
        stock: p?.stock || 0,
        status: p?.status || 'Active',
        colors: p?.colors || [],
        sizes: p?.sizes || []
    });
    
    const [formData, setFormData] = useState(getInitialFormData(product));
    const [imageUrls, setImageUrls] = useState<string[]>(product?.imageUrls || []);

    const availableOptions = useMemo(() => {
        return customizationOptions.find(opt => opt.name === formData.category);
    }, [formData.category, customizationOptions]);

    useEffect(() => {
        setFormData(getInitialFormData(product));
        setImageUrls(product?.imageUrls || []);
    }, [product]);

    // Effect to clean up selected colors/sizes if the category changes
    useEffect(() => {
        if (product && formData.category === product.category) return; // Don't run on initial load for editing

        if (availableOptions) {
            setFormData(prev => ({
                ...prev,
                colors: prev.colors.filter(c => availableOptions.colors.includes(c)),
                sizes: prev.sizes.filter(s => availableOptions.sizes.includes(s)),
            }));
        }
    }, [formData.category, availableOptions, product]);


    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleCheckboxChange = (e: ChangeEvent<HTMLInputElement>, field: 'colors' | 'sizes') => {
        const { value, checked } = e.target;
        setFormData(prev => {
            const currentValues = prev[field];
            if (checked) {
                return { ...prev, [field]: [...currentValues, value] };
            } else {
                return { ...prev, [field]: currentValues.filter(item => item !== value) };
            }
        });
    };

    const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files) return;

        if (imageUrls.length + files.length > 10) {
            addNotification('You can upload a maximum of 10 images.', 'error');
            return;
        }

        for (const file of files) {
            if (!['image/png', 'image/jpeg'].includes(file.type)) {
                addNotification(`File ${file.name} is not a valid type (PNG/JPG).`, 'error');
                continue;
            }
            const reader = new FileReader();
            reader.onload = (event) => {
                if(event.target?.result) {
                    setImageUrls(prev => [...prev, event.target!.result as string]);
                }
            };
            reader.readAsDataURL(file);
        }
    }

    const removeImage = (index: number) => {
        setImageUrls(prev => prev.filter((_, i) => i !== index));
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (imageUrls.length === 0) {
            addNotification('Product must have at least one image.', 'error');
            return;
        }

        const productData: Omit<AdminProduct, 'id'> = {
            ...formData,
            price: Number(formData.price),
            stock: Number(formData.stock),
            imageUrls: imageUrls,
        };

        if (product) {
            updateProduct({ ...productData, id: product.id });
        } else {
            addProduct(productData);
        }
        onClose();
    };

    const isEditing = product !== null;
    const inputClasses = "mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900 sm:text-sm";


    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 z-40 flex justify-center items-center"
            onClick={onClose}
        >
            <div 
                className="bg-white dark:bg-gray-900 rounded-lg shadow-xl w-full max-w-2xl m-4 max-h-[90vh] flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center sticky top-0 bg-white dark:bg-gray-900 z-10 flex-shrink-0">
                    <h2 className="text-xl font-bold font-poppins text-gray-900 dark:text-white">
                        {isEditing ? t('editProduct') : t('addProduct')}
                    </h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800 dark:hover:text-gray-200">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </div>
                <form id="product-form" onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            {t('productName')}
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className={inputClasses}
                        />
                    </div>
                     <div>
                        <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                           {t('productDescription')}
                        </label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={3}
                            required
                            className={inputClasses}
                        />
                    </div>
                     <div>
                        <label htmlFor="images" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Product Images</label>
                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-md">
                            <div className="space-y-1 text-center">
                                <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                                <div className="flex text-sm text-gray-600 dark:text-gray-400"><label htmlFor="file-upload" className="relative cursor-pointer bg-white dark:bg-gray-900 rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500"><span>Upload files</span><input id="file-upload" name="file-upload" type="file" className="sr-only" multiple accept="image/png, image/jpeg" onChange={handleImageUpload} /></label><p className="pl-1">or drag and drop</p></div>
                                <p className="text-xs text-gray-500 dark:text-gray-500">PNG, JPG up to 10 images</p>
                            </div>
                        </div>
                        {imageUrls.length > 0 && (
                            <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
                                {imageUrls.map((url, index) => (
                                    <div key={index} className="relative group aspect-square">
                                        <img src={url} alt={`Product preview ${index + 1}`} className="w-full h-full object-cover rounded-md" />
                                        <button type="button" onClick={() => removeImage(index)} className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"><TrashIcon className="w-4 h-4" /></button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('category')}</label>
                            <select id="category" name="category" value={formData.category} onChange={handleChange} className={inputClasses}>
                                {customizationOptions.map(type => (
                                    <option key={type.id} value={type.name}>{type.name}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="price" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('price')}</label>
                            <input type="number" id="price" name="price" value={formData.price} onChange={handleChange} required min="0" step="0.01" className={inputClasses} />
                        </div>
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Available Colors</label>
                        <div className="mt-2 grid grid-cols-3 sm:grid-cols-4 gap-2 border border-gray-300 dark:border-gray-700 rounded-md p-3">
                            {availableOptions?.colors.map(color => (
                                <label key={color} className="flex items-center gap-2 text-sm text-gray-800 dark:text-gray-200">
                                    <input
                                        type="checkbox"
                                        value={color}
                                        checked={formData.colors.includes(color)}
                                        onChange={(e) => handleCheckboxChange(e, 'colors')}
                                        className="rounded text-blue-600 focus:ring-blue-500"
                                    />
                                    {color}
                                </label>
                            )) || <p className="text-xs text-gray-500 col-span-full">Select a category to see color options.</p>}
                        </div>
                    </div>
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="stock" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('stock')}</label>
                            <input type="number" id="stock" name="stock" value={formData.stock} onChange={handleChange} required min="0" className={inputClasses} />
                        </div>
                        <div>
                            <label htmlFor="status" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('status')}</label>
                            <select id="status" name="status" value={formData.status} onChange={handleChange} className={inputClasses}>
                                <option value="Active">{t('active')}</option>
                                <option value="Archived">{t('archived')}</option>
                            </select>
                        </div>
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('sizes')}</label>
                        <div className="mt-2 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2 border border-gray-300 dark:border-gray-700 rounded-md p-3">
                             {availableOptions?.sizes.map(size => (
                                <label key={size} className="flex items-center gap-2 text-sm text-gray-800 dark:text-gray-200">
                                    <input
                                        type="checkbox"
                                        value={size}
                                        checked={formData.sizes.includes(size)}
                                        onChange={(e) => handleCheckboxChange(e, 'sizes')}
                                        className="rounded text-blue-600 focus:ring-blue-500"
                                    />
                                    {size}
                                </label>
                            )) || <p className="text-xs text-gray-500 col-span-full">Select a category to see size options.</p>}
                        </div>
                    </div>
                </form>
                <div className="p-6 border-t border-gray-200 dark:border-gray-800 flex-shrink-0">
                     <div className="flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white dark:bg-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-600">
                            {t('cancelled')}
                        </button>
                        <button type="submit" form="product-form" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700">
                            {t('saveChanges')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductForm;