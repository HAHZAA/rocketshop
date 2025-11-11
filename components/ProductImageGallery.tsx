import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, A11y } from 'swiper/modules';
import { StorefrontIcon } from './Icons';

interface ProductImageGalleryProps {
  imageUrls: string[];
  productName: string;
  imageFit?: 'contain' | 'cover';
  onSwiper?: (swiper: any) => void;
}

const ProductImageGallery: React.FC<ProductImageGalleryProps> = ({ imageUrls, productName, imageFit = 'contain', onSwiper }) => {
  const imageClasses = `w-full h-full object-${imageFit}`;
  
  if (!imageUrls || imageUrls.length === 0) {
    return (
      <div className="aspect-square bg-gray-100 dark:bg-gray-800 flex items-center justify-center rounded-lg">
        <StorefrontIcon className="w-24 h-24 text-gray-300 dark:text-gray-600" />
      </div>
    );
  }

  if (imageUrls.length === 1) {
    return (
      <div className="w-full h-full overflow-hidden">
        <img src={imageUrls[0]} alt={productName} className={imageClasses} />
      </div>
    );
  }

  return (
    <div className="product-gallery relative w-full h-full">
      <Swiper
        modules={[Navigation, Pagination, A11y]}
        spaceBetween={10}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        loop={true}
        onSwiper={onSwiper}
        className="w-full h-full"
        aria-label={`${productName} image gallery`}
      >
        {imageUrls.map((url, index) => (
          <SwiperSlide key={index}>
            <img 
                src={url} 
                alt={`${productName} - image ${index + 1}`} 
                className={imageClasses} 
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ProductImageGallery;