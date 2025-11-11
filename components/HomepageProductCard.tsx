import React from 'react';
import { Link } from 'react-router-dom';
import { AdminProduct } from '../types';
import { useAppContext } from '../context/AppContext';
import ProductImageGallery from './ProductImageGallery';

interface HomepageProductCardProps {
    product: AdminProduct;
}

const HomepageProductCard: React.FC<HomepageProductCardProps> = ({ product }) => {
    const { t, formatCurrency } = useAppContext();

    return (
        <div className="w-[260px] flex-shrink-0 bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden flex flex-col transition-shadow duration-300 hover:shadow-lg group">
            <Link to={`/shop?pid=${product.id}`} className="block overflow-hidden">
                <div className="relative aspect-[4/5] bg-gray-100 dark:bg-gray-800 transition-transform duration-200 ease-in-out group-hover:scale-[1.03]">
                    <ProductImageGallery imageUrls={product.imageUrls} productName={product.name} imageFit="cover" />
                </div>
            </Link>
            
            <div className="p-4 flex-grow flex flex-col">
                <h3 className="text-lg font-bold font-poppins text-gray-900 dark:text-white truncate" title={product.name}>
                    <Link to={`/shop?pid=${product.id}`} className="hover:text-magenta transition-colors">
                        {product.name}
                    </Link>
                </h3>
                <p className="text-xl font-semibold text-magenta mt-1">{formatCurrency(product.price)}</p>
                
                <div className="mt-4">
                    <Link 
                        to={`/shop?pid=${product.id}`}
                        className="w-full block text-center bg-blue-600 text-white py-2 px-4 rounded-lg font-bold text-base hover:bg-blue-700 transition-colors"
                    >
                        {t('moreDetails')}
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default HomepageProductCard;