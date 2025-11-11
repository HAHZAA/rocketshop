



import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { useData } from '../context/DataContext';
import { useNotification } from '../context/NotificationContext';
import type { ProductTypeOptions, CustomizationOptions } from '../types';
import * as Icons from './Icons';
import ConfirmationModal from './ConfirmationModal';

// --- Helper Functions & Components ---

// Generates a predictable hex color from a string for swatch previews
const colorNameToHex = (colorName: string): string => {
    const name = colorName.toLowerCase();
    const colorMap: { [key: string]: string } = {
        'black': '#000000', 'white': '#FFFFFF', 'grey': '#808080', 'gray': '#808080',
        'red': '#FF0000', 'blue': '#0000FF', 'green': '#008000', 'yellow': '#FFFF00',
        'navy blue': '#000080', 'beige': '#F5F5DC', 'indigo': '#4B0082', 'mint': '#98FF98'
    };
    if (colorMap[name]) return colorMap[name];

    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    let color = '#';
    for (let i = 0; i < 3; i++) {
        const value = (hash >> (i * 8)) & 0xFF;
        color += ('00' + value.toString(16)).substr(-2);
    }
    return color;
};

const ColorSwatch: React.FC<{ color: string }> = ({ color }) => {
    const hex = colorNameToHex(color);
    const isDark = hex === '#000000';
    return (
        <span
            className="w-5 h-5 rounded-full inline-block flex-shrink-0"
            style={{ backgroundColor: hex, border: `1px solid ${isDark ? '#555' : '#ccc'}` }}
        />
    );
};

interface OptionModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (value: string) => void;
    initialValue?: string;
    title: string;
}

const OptionModal: React.FC<OptionModalProps> = ({ isOpen, onClose, onSave, initialValue = '', title }) => {
    const [value, setValue] = useState(initialValue);
    useEffect(() => { setValue(initialValue); }, [initialValue, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (value.trim()) onSave(value.trim());
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center" onClick={onClose}>
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-xl w-full max-w-md m-4" onClick={e => e.stopPropagation()}>
                <form onSubmit={handleSubmit}>
                    <div className="p-6"><h3 className="text-lg font-semibold font-poppins text-gray-900 dark:text-white">{title}</h3>
                        <div className="mt-4">
                            <input type="text" value={value} onChange={e => setValue(e.target.value)} placeholder="Enter name..." autoFocus className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                    </div>
                    <div className="px-6 py-3 bg-gray-50 dark:bg-gray-800 flex justify-end gap-3 rounded-b-lg">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white dark:bg-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-600">Cancel</button>
                        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">Save</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// --- Main Components ---

interface OptionListProps {
    title: 'Colors' | 'Sizes';
    items: string[];
    onUpdate: (newItems: string[]) => void;
}

const OptionList: React.FC<OptionListProps> = ({ title, items, onUpdate }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editing, setEditing] = useState<{ index: number, value: string } | null>(null);

    const handleSave = (value: string) => {
        let newItems;
        if (editing !== null) { // Editing existing
            newItems = [...items];
            newItems[editing.index] = value;
        } else { // Adding new
            if (items.map(i => i.toLowerCase()).includes(value.toLowerCase())) {
                alert(`${title.slice(0, -1)} already exists.`); return;
            }
            newItems = [...items, value];
        }
        onUpdate(newItems);
        setIsModalOpen(false);
        setEditing(null);
    };

    const handleDelete = (index: number) => {
        onUpdate(items.filter((_, i) => i !== index));
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-2">
                <h4 className="font-semibold text-gray-700 dark:text-gray-300">{title}</h4>
                <button onClick={() => { setEditing(null); setIsModalOpen(true); }} className="text-sm font-medium text-blue-600 hover:text-blue-800">Add</button>
            </div>
            <ul className="space-y-2 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-md min-h-[4rem]">
                {items.map((item, index) => (
                    <li key={index} className="flex justify-between items-center p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700/50">
                        <span className="flex items-center gap-3 text-gray-800 dark:text-gray-200">
                            {title === 'Colors' && <ColorSwatch color={item} />}
                            {item}
                        </span>
                        <div className="flex items-center gap-2">
                            <button onClick={() => { setEditing({ index, value: item }); setIsModalOpen(true); }} className="p-1 text-gray-500 hover:text-blue-600"><Icons.PencilIcon className="w-4 h-4" /></button>
                            <button onClick={() => handleDelete(index)} className="p-1 text-gray-500 hover:text-red-600"><Icons.TrashIcon className="w-4 h-4" /></button>
                        </div>
                    </li>
                ))}
            </ul>
            <OptionModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSave}
                initialValue={editing?.value || ''}
                title={`${editing ? 'Edit' : 'Add'} ${title.slice(0, -1)}`}
            />
        </div>
    );
};

interface ProductTypeCardProps {
    productType: ProductTypeOptions;
    onUpdate: (updatedType: ProductTypeOptions) => void;
    onDelete: () => void;
}

const ProductTypeCard: React.FC<ProductTypeCardProps> = ({ productType, onUpdate, onDelete }) => {
    const [isCollapsed, setIsCollapsed] = useState(true);

    const handleMockupUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onload = (event) => {
                if (event.target?.result) {
                    onUpdate({ ...productType, mockupImageUrl: event.target.result as string });
                }
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm">
            <header className="p-5 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
                <h2 className="text-xl font-semibold font-poppins text-gray-900 dark:text-white">{productType.name}</h2>
                <div className="flex items-center gap-2">
                    <button onClick={onDelete} className="p-1.5 text-gray-500 hover:text-red-600"><Icons.TrashIcon className="w-5 h-5" /></button>
                    <button onClick={() => setIsCollapsed(!isCollapsed)} className="p-1.5 text-gray-500 hover:text-blue-600">
                        <Icons.ChevronDownIcon className={`w-6 h-6 transition-transform ${!isCollapsed ? 'rotate-180' : ''}`} />
                    </button>
                </div>
            </header>
            {!isCollapsed && (
                <div className="p-5 space-y-4">
                     <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Product Mockup Image</label>
                        <div className="mt-1 flex items-center gap-4">
                            {productType.mockupImageUrl ? (
                                <img src={productType.mockupImageUrl} alt="Mockup" className="w-20 h-20 object-cover rounded-md bg-gray-100" />
                            ) : (
                                <div className="w-20 h-20 rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400">
                                    <Icons.StorefrontIcon className="w-8 h-8" />
                                </div>
                            )}
                            <input type="file" id={`mockup-upload-${productType.id}`} className="hidden" onChange={handleMockupUpload} accept="image/png, image/jpeg" />
                            <button type="button" onClick={() => document.getElementById(`mockup-upload-${productType.id}`)?.click()} className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-white dark:bg-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-600">
                                {productType.mockupImageUrl ? 'Change' : 'Upload'}
                            </button>
                        </div>
                    </div>
                    <div>
                        <label htmlFor={`basePrice-${productType.id}`} className="block text-sm font-medium text-gray-700 dark:text-gray-300">Base Price</label>
                        <input
                            type="number"
                            id={`basePrice-${productType.id}`}
                            value={productType.basePrice}
                            onChange={e => onUpdate({ ...productType, basePrice: Number(e.target.value) || 0 })}
                            min="0"
                            step="0.01"
                            className="mt-1 block w-full max-w-xs px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm"
                        />
                    </div>
                    <OptionList title="Colors" items={productType.colors} onUpdate={newColors => onUpdate({ ...productType, colors: newColors })} />
                    <OptionList title="Sizes" items={productType.sizes} onUpdate={newSizes => onUpdate({ ...productType, sizes: newSizes })} />
                </div>
            )}
        </div>
    );
};

const CustomizeControlPage: React.FC = () => {
    const { t } = useAppContext();
    const { customizationOptions, updateCustomizationOptions, trashCustomizationOption } = useData();
    const { addNotification } = useNotification();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [confirmingDelete, setConfirmingDelete] = useState<string | null>(null);

    const handleAddProductType = (name: string) => {
        if (customizationOptions.some(opt => opt.name.toLowerCase() === name.toLowerCase())) {
            addNotification('A product type with this name already exists.', 'error');
            return;
        }
        const newProductType: ProductTypeOptions = {
            id: `type_${Date.now()}`,
            name,
            basePrice: 0,
            colors: [],
            sizes: []
        };
        updateCustomizationOptions([...customizationOptions, newProductType]);
        setIsModalOpen(false);
    };

    const handleUpdateProductType = (updatedType: ProductTypeOptions) => {
        const newOptions = customizationOptions.map(opt => opt.id === updatedType.id ? updatedType : opt);
        updateCustomizationOptions(newOptions);
    };

    const handleDeleteConfirm = () => {
        if (confirmingDelete) {
            trashCustomizationOption(confirmingDelete);
        }
        setConfirmingDelete(null);
    };

    return (
        <>
            <div className="p-4 sm:p-6 lg:p-8 space-y-6">
                <div>
                    <h1 className="text-2xl font-bold font-poppins text-gray-900 dark:text-white">{t('customizeControl')}</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage customization options for each product type.</p>
                </div>

                <div className="space-y-6">
                    {customizationOptions.map(productType => (
                        <ProductTypeCard 
                            key={productType.id} 
                            productType={productType}
                            onUpdate={handleUpdateProductType}
                            onDelete={() => setConfirmingDelete(productType.id)}
                        />
                    ))}
                </div>

                <div className="mt-6">
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                    >
                        <Icons.PlusIcon className="w-5 h-5" />
                        <span className="font-semibold">Add New Product Type</span>
                    </button>
                </div>
            </div>
            <OptionModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleAddProductType}
                title="Add New Product Type"
            />
            <ConfirmationModal
                isOpen={!!confirmingDelete}
                onClose={() => setConfirmingDelete(null)}
                onConfirm={handleDeleteConfirm}
                title="Move Product Type to Trash"
                message="⚠️ Are you sure? This will move the product type and its options to the trash bin."
            />
        </>
    );
};

export default CustomizeControlPage;