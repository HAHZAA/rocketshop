import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { useData } from '../context/DataContext';
import { useNotification } from '../context/NotificationContext';
import type { ProductTypeOptions } from '../types';
import { CloseIcon } from './Icons';

interface CategoryFormProps {
    category: ProductTypeOptions | null;
    onClose: () => void;
}

const CategoryForm: React.FC<CategoryFormProps> = ({ category, onClose }) => {
    const { t } = useAppContext();
    const { addCustomizationOption, updateCustomizationOption, customizationOptions } = useData();
    const { addNotification } = useNotification();

    const getInitialFormData = (p: ProductTypeOptions | null) => ({
        name: p?.name || '',
        description: p?.description || '',
    });
    
    const [formData, setFormData] = useState(getInitialFormData(category));

    useEffect(() => {
        setFormData(getInitialFormData(category));
    }, [category]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name.trim()) {
            addNotification('Category name cannot be empty.', 'error');
            return;
        }

        const isDuplicate = customizationOptions.some(
            opt => opt.name.toLowerCase() === formData.name.trim().toLowerCase() && opt.id !== category?.id
        );

        if (isDuplicate) {
            addNotification('A category with this name already exists.', 'error');
            return;
        }

        if (category) { // Editing
            updateCustomizationOption({ ...category, ...formData });
        } else { // Adding
            const newCategory: Omit<ProductTypeOptions, 'id'> = {
                ...formData,
                basePrice: 0,
                colors: [],
                sizes: []
            };
            addCustomizationOption(newCategory);
        }
        onClose();
    };

    const isEditing = category !== null;
    const inputClasses = "mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900 sm:text-sm";

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center"
            onClick={onClose}
        >
            <div 
                className="bg-white dark:bg-gray-900 rounded-lg shadow-xl w-full max-w-lg m-4"
                onClick={e => e.stopPropagation()}
            >
                <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
                    <h2 className="text-xl font-bold font-poppins text-gray-900 dark:text-white">
                        {isEditing ? 'Edit Category' : 'Add New Category'}
                    </h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800 dark:hover:text-gray-200">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Category Name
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
                           Description (Optional)
                        </label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={3}
                            className={inputClasses}
                        />
                    </div>
                     <div className="pt-4 flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white dark:bg-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-600">
                            {t('cancelled')}
                        </button>
                        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700">
                            {t('saveChanges')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CategoryForm;