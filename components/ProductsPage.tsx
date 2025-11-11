

import React, { useState, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { useData } from '../context/DataContext';
import { useNotification } from '../context/NotificationContext';
import type { AdminProduct, ProductTypeOptions } from '../types';
import * as Icons from './Icons';
import ProductForm from './ProductForm';
import ConfirmationModal from './ConfirmationModal';
import CategoryForm from './CategoryForm';

// --- Categories Manager Component ---
const CategoriesManager: React.FC = () => {
    const { t } = useAppContext();
    const { customizationOptions, trashCustomizationOption } = useData();
    const [isCollapsed, setIsCollapsed] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState<ProductTypeOptions | null>(null);
    const [confirmingDelete, setConfirmingDelete] = useState<string | null>(null);

    const handleAddCategory = () => {
        setEditingCategory(null);
        setIsModalOpen(true);
    };

    const handleEditCategory = (category: ProductTypeOptions) => {
        setEditingCategory(category);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingCategory(null);
    };
    
    const handleDeleteConfirm = () => {
        if (confirmingDelete) {
            trashCustomizationOption(confirmingDelete);
        }
        setConfirmingDelete(null);
    };

    return (
        <>
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm overflow-hidden">
                <div className="p-5 border-b border-gray-200 dark:border-gray-800 cursor-pointer" onClick={() => setIsCollapsed(!isCollapsed)}>
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                        <div className="flex items-center gap-2">
                             <h2 className="text-lg font-semibold font-poppins text-gray-800 dark:text-white">Product Categories</h2>
                             <Icons.ChevronDownIcon className={`w-5 h-5 text-gray-400 transition-transform ${!isCollapsed ? 'rotate-180' : ''}`} />
                        </div>
                        {!isCollapsed && (
                             <button 
                                onClick={(e) => { e.stopPropagation(); handleAddCategory(); }}
                                className="w-full sm:w-auto bg-blue-600 text-white px-4 py-2 rounded-md font-semibold text-sm hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                            >
                                <Icons.PlusIcon className="w-4 h-4" />
                                Add Category
                            </button>
                        )}
                    </div>
                </div>
                {!isCollapsed && (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-gray-600 dark:text-gray-400">
                            <thead className="bg-gray-50 dark:bg-gray-800 text-xs text-gray-700 dark:text-gray-400 uppercase">
                                <tr>
                                    <th scope="col" className="px-6 py-3">Category Name</th>
                                    <th scope="col" className="px-6 py-3">Description</th>
                                    <th scope="col" className="px-6 py-3 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {customizationOptions.map((category) => (
                                    <tr key={category.id} className="bg-white dark:bg-gray-900 border-b dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                        <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{category.name}</td>
                                        <td className="px-6 py-4 text-gray-500 dark:text-gray-400 max-w-xs truncate">{category.description || '-'}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex justify-end items-center gap-3">
                                                <button 
                                                    onClick={() => handleEditCategory(category)} 
                                                    className="p-1 text-gray-500 hover:text-blue-600 dark:hover:text-blue-400" 
                                                    title="Edit Category">
                                                    <Icons.PencilIcon className="w-5 h-5"/>
                                                </button>
                                                <button 
                                                    onClick={() => setConfirmingDelete(category.id)} 
                                                    className="p-1 text-gray-500 hover:text-red-600 dark:hover:text-red-500" 
                                                    title="Delete Category">
                                                    <Icons.TrashIcon className="w-5 h-5"/>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {customizationOptions.length === 0 && (
                            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                                No categories created yet.
                            </div>
                        )}
                    </div>
                )}
            </div>
             {isModalOpen && (
                <CategoryForm category={editingCategory} onClose={handleCloseModal} />
            )}
            <ConfirmationModal
                isOpen={!!confirmingDelete}
                onClose={() => setConfirmingDelete(null)}
                onConfirm={handleDeleteConfirm}
                title="Move Category to Trash"
                message="Are you sure you want to move this category to the trash bin?"
            />
        </>
    );
};


// --- Main Products Page Component ---
const ProductsPage: React.FC = () => {
    const { t, formatCurrency } = useAppContext();
    const { products, trashProduct, customizationOptions } = useData();
    const location = useLocation();
    const navigate = useNavigate();

    const searchParams = useMemo(() => new URLSearchParams(location.search), [location.search]);
    const initialStockStatus = searchParams.get('stock_status') || 'All';

    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('All');
    const [stockFilter, setStockFilter] = useState(initialStockStatus);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null);
    const [confirmingDelete, setConfirmingDelete] = useState<string | null>(null);

    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = categoryFilter === 'All' || product.category === categoryFilter;
            
            const matchesStock = () => {
                switch (stockFilter) {
                    case 'low': return product.stock > 0 && product.stock < 10;
                    case 'out': return product.stock === 0;
                    case 'in': return product.stock >= 10;
                    default: return true; // 'All'
                }
            };

            return matchesSearch && matchesCategory && matchesStock();
        });
    }, [products, searchTerm, categoryFilter, stockFilter]);

    const categories = useMemo(() => ['All', ...customizationOptions.map(opt => opt.name)], [customizationOptions]);

    const handleAddProduct = () => {
        setEditingProduct(null);
        setIsModalOpen(true);
    };

    const handleEditProduct = (product: AdminProduct) => {
        setEditingProduct(product);
        setIsModalOpen(true);
    };
    
    const handlePreviewProduct = (productId: string) => {
        navigate(`/shop?pid=${productId}`);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingProduct(null);
    };

    const handleDeleteConfirm = () => {
        if (confirmingDelete) {
            trashProduct(confirmingDelete);
        }
        setConfirmingDelete(null);
    };

    const stockStatus = (stock: number) => {
        if (stock === 0) return { text: t('outOfStock'), color: 'text-white', bg: 'bg-[#DC2626] dark:bg-[#EF4444]' };
        if (stock < 10) return { text: t('lowStock'), color: 'text-black', bg: 'bg-[#EAB308] dark:bg-[#FACC15]' };
        return { text: t('inStock'), color: 'text-white', bg: 'bg-[#16A34A] dark:bg-[#22C55E]' };
    };

    return (
        <>
            <div className="p-4 sm:p-6 lg:p-8 space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                    <div>
                        <h1 className="text-2xl font-bold font-poppins text-gray-900 dark:text-white">{t('allProducts')}</h1>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t('productsSubtext')}</p>
                    </div>
                    <button 
                        onClick={handleAddProduct}
                        className="w-full sm:w-auto bg-blue-600 text-white px-4 py-2.5 rounded-md font-semibold text-sm hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                    >
                        <Icons.PlusIcon className="w-4 h-4" />
                        {t('addProduct')}
                    </button>
                </div>

                {/* Categories Manager */}
                <CategoriesManager />

                {/* Filters and Table */}
                <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm overflow-hidden">
                    <div className="p-5 border-b border-gray-200 dark:border-gray-800">
                        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                            <div className="relative w-full sm:max-w-xs">
                                <Icons.SearchIcon className="absolute top-1/2 left-3 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder={t('searchProducts')}
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-9 pr-3 py-2 w-full bg-gray-100 dark:bg-gray-800 text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div className="flex flex-col sm:flex-row items-center gap-2 w-full sm:w-auto">
                                <select
                                    value={categoryFilter}
                                    onChange={(e) => setCategoryFilter(e.target.value)}
                                    className="w-full sm:w-auto px-3 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    {categories.map(c => (
                                        <option key={c} value={c}>
                                            {c === 'All' ? t('allCategories') : c}
                                        </option>
                                    ))}
                                </select>
                                <select
                                    value={stockFilter}
                                    onChange={(e) => setStockFilter(e.target.value)}
                                    className="w-full sm:w-auto px-3 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="All">{t('allStock')}</option>
                                    <option value="in">{t('inStockFilter')}</option>
                                    <option value="low">{t('lowStockFilter')}</option>
                                    <option value="out">{t('outOfStockFilter')}</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-gray-600 dark:text-gray-400">
                            <thead className="bg-gray-50 dark:bg-gray-800 text-xs text-gray-700 dark:text-gray-400 uppercase">
                                <tr>
                                    <th scope="col" className="px-6 py-3">{t('product')}</th>
                                    <th scope="col" className="px-6 py-3">{t('category')}</th>
                                    <th scope="col" className="px-6 py-3">{t('stock')}</th>
                                    <th scope="col" className="px-6 py-3">{t('price')}</th>
                                    <th scope="col" className="px-6 py-3">{t('status')}</th>
                                    <th scope="col" className="px-6 py-3 text-right">{t('actions')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredProducts.map((product) => (
                                    <tr key={product.id} className="bg-white dark:bg-gray-900 border-b dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-12 h-12 rounded-md flex-shrink-0 bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                                                    {product.imageUrls && product.imageUrls.length > 0 ? (
                                                        <img src={product.imageUrls[0]} alt={product.name} className="w-full h-full object-cover rounded-md" />
                                                    ) : (
                                                        <Icons.StorefrontIcon className="w-6 h-6 text-gray-300 dark:text-gray-600" />
                                                    )}
                                                </div>
                                                <p className="font-medium text-gray-900 dark:text-white">{product.name}</p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">{product.category}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${stockStatus(product.stock).bg} ${stockStatus(product.stock).color}`}>
                                                    {stockStatus(product.stock).text}
                                                </span>
                                                <span>({product.stock})</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 font-medium text-gray-800 dark:text-gray-200">{formatCurrency(product.price)}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${product.status === 'Active' ? 'bg-[#16A34A] text-white dark:bg-[#22C55E]' : 'bg-[#6B7280] text-white dark:bg-[#9CA3AF] dark:text-black'}`}>
                                                {t(product.status.toLowerCase() as keyof typeof import('../constants').TRANSLATIONS)}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex justify-end items-center gap-3">
                                                <button 
                                                    onClick={() => handlePreviewProduct(product.id)}
                                                    className="p-1 text-gray-500 hover:text-blue-600 dark:hover:text-blue-400" 
                                                    title="Preview Product">
                                                    <Icons.EyeIcon className="w-5 h-5"/>
                                                </button>
                                                <button 
                                                    onClick={() => handleEditProduct(product)} 
                                                    className="p-1 text-gray-500 hover:text-blue-600 dark:hover:text-blue-400" 
                                                    title={t('editProduct')}>
                                                    <Icons.PencilIcon className="w-5 h-5"/>
                                                </button>
                                                <button 
                                                    onClick={() => setConfirmingDelete(product.id)} 
                                                    className="p-1 text-gray-500 hover:text-red-600 dark:hover:text-red-500" 
                                                    title={t('deleteProduct')}>
                                                    <Icons.TrashIcon className="w-5 h-5"/>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                     {filteredProducts.length === 0 && (
                        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                            No products found.
                        </div>
                    )}
                </div>
            </div>
            {isModalOpen && (
                <ProductForm product={editingProduct} onClose={handleCloseModal} />
            )}
            <ConfirmationModal
                isOpen={!!confirmingDelete}
                onClose={() => setConfirmingDelete(null)}
                onConfirm={handleDeleteConfirm}
                title="Move Product to Trash"
                message="⚠️ Are you sure you want to move this product to the trash bin?"
            />
        </>
    );
};

export default ProductsPage;