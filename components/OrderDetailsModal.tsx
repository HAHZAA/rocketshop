

import React, { useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { useData } from '../context/DataContext';
import { useNotification } from '../context/NotificationContext';
import type { AdminOrder } from '../types';
import * as Icons from './Icons';

interface OrderDetailsModalProps {
    order: AdminOrder;
    onClose: () => void;
}

const OrderDetailsModal: React.FC<OrderDetailsModalProps> = ({ order, onClose }) => {
    const { t, formatCurrency } = useAppContext();
    const { updateOrder } = useData();
    const { addNotification } = useNotification();

    // Correctly parse all images from all image-type design elements
    const allUploadedImages = useMemo(() => {
        const images: { id: string, url: string, description?: string }[] = [];
        order.designElements
            .filter(el => el.type === 'image' && el.content)
            .forEach(el => {
                try {
                    const parsedImages = JSON.parse(el.content);
                    if (Array.isArray(parsedImages)) {
                        images.push(...parsedImages);
                    }
                } catch (e) {
                    console.error("Failed to parse design element content:", e);
                }
            });
        return images;
    }, [order.designElements]);


    const handleDownload = (base64: string, index: number) => {
        const link = document.createElement('a');
        link.href = base64;
        link.download = `order_${order.id}_design_${index + 1}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };
    
    const handleDeleteImage = (imageIdToRemove: string) => {
        let elementUpdated = false;
        // Map over elements to find and update the one containing the image
        const updatedElementsWithContent = order.designElements.map(el => {
            if (el.type === 'image' && el.content) {
                try {
                    let images = JSON.parse(el.content);
                    if (Array.isArray(images)) {
                        const initialLength = images.length;
                        const filteredImages = images.filter(img => img.id !== imageIdToRemove);
                        if (filteredImages.length < initialLength) {
                            elementUpdated = true;
                            return { ...el, content: JSON.stringify(filteredImages) };
                        }
                    }
                } catch (e) {
                    console.error("Error parsing/updating design element content", e);
                }
            }
            return el; // Return unmodified element
        });

        // Filter out any image elements that are now empty
        const finalUpdatedDesignElements = updatedElementsWithContent.filter(el => {
            if (el.type === 'image' && el.content) {
                try {
                    return JSON.parse(el.content).length > 0;
                } catch(e) { return false; }
            }
            return true;
        });

        if (elementUpdated) {
            updateOrder({ ...order, designElements: finalUpdatedDesignElements });
            addNotification('✅ تم حذف العنصر بنجاح!', 'success');
        }
    };


    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 z-40 flex justify-center items-center"
            onClick={onClose}
        >
            <div 
                className="bg-white dark:bg-gray-900 rounded-lg shadow-xl w-full max-w-2xl m-4 max-h-[90vh] flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center flex-shrink-0">
                    <h2 className="text-xl font-bold font-poppins text-gray-900 dark:text-white">
                        Order #{order.orderNumber}
                    </h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800 dark:hover:text-gray-200">
                        <Icons.CloseIcon className="w-6 h-6" />
                    </button>
                </div>
                <div className="p-6 space-y-6 overflow-y-auto">
                    {/* Customer & Shipping Details */}
                    <div>
                        <h3 className="text-lg font-semibold font-poppins text-gray-800 dark:text-white mb-3">Customer Details</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                            <div><strong className="text-gray-600 dark:text-gray-400">Name:</strong> <span className="text-gray-800 dark:text-gray-200">{order.customerName}</span></div>
                            <div><strong className="text-gray-600 dark:text-gray-400">Phone:</strong> <span className="text-gray-800 dark:text-gray-200">{order.phoneNumber}</span></div>
                            <div><strong className="text-gray-600 dark:text-gray-400">Wilaya:</strong> <span className="text-gray-800 dark:text-gray-200">{order.state}</span></div>
                            {order.address && <div><strong className="text-gray-600 dark:text-gray-400">Address:</strong> <span className="text-gray-800 dark:text-gray-200">{order.address}</span></div>}
                        </div>
                    </div>
                    {/* Order Details */}
                    <div>
                        <h3 className="text-lg font-semibold font-poppins text-gray-800 dark:text-white mb-3">Order Information</h3>
                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                            <div><strong className="text-gray-600 dark:text-gray-400">Product:</strong> <span className="text-gray-800 dark:text-gray-200">{order.productName}</span></div>
                            <div><strong className="text-gray-600 dark:text-gray-400">Price:</strong> <span className="text-gray-800 dark:text-gray-200">{formatCurrency(order.price)}</span></div>
                            {order.color && <div><strong className="text-gray-600 dark:text-gray-400">Color:</strong> <span className="text-gray-800 dark:text-gray-200">{order.color}</span></div>}
                            {order.size && <div><strong className="text-gray-600 dark:text-gray-400">Size:</strong> <span className="text-gray-800 dark:text-gray-200">{order.size}</span></div>}
                            <div><strong className="text-gray-600 dark:text-gray-400">Date:</strong> <span className="text-gray-800 dark:text-gray-200">{order.orderDate}</span></div>
                            <div><strong className="text-gray-600 dark:text-gray-400">Fulfillment:</strong> <span className="text-gray-800 dark:text-gray-200">{order.status}</span></div>
                        </div>
                    </div>
                     {/* Payment Details */}
                    <div>
                        <h3 className="text-lg font-semibold font-poppins text-gray-800 dark:text-white mb-3">Payment Details</h3>
                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                            <div><strong className="text-gray-600 dark:text-gray-400">Method:</strong> <span className="text-gray-800 dark:text-gray-200">{order.paymentDetails.method}</span></div>
                            <div><strong className="text-gray-600 dark:text-gray-400">Status:</strong> <span className="text-gray-800 dark:text-gray-200">{order.paymentDetails.status}</span></div>
                            {order.paymentDetails.transactionId && <div><strong className="text-gray-600 dark:text-gray-400">Transaction ID:</strong> <span className="text-gray-800 dark:text-gray-200">{order.paymentDetails.transactionId}</span></div>}
                        </div>
                    </div>

                    {/* Design Elements */}
                    <div>
                        <h3 className="text-lg font-semibold font-poppins text-gray-800 dark:text-white mb-3">Customer Uploaded Images</h3>
                        {allUploadedImages.length > 0 ? (
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                {allUploadedImages.map((image, index) => (
                                    <div key={image.id} className="border dark:border-gray-700 rounded-lg p-2 space-y-2 group relative">
                                        <div className="aspect-square bg-gray-100 dark:bg-gray-800 rounded flex items-center justify-center">
                                            <img src={image.url} alt={`Design ${index + 1}`} className="max-w-full max-h-full object-contain"/>
                                        </div>
                                        <div className="flex justify-center items-center gap-2">
                                            <a href={image.url} target="_blank" rel="noopener noreferrer" className="p-1.5 text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400" title="Preview">
                                                <Icons.EyeIcon className="w-5 h-5" />
                                            </a>
                                            <button onClick={() => handleDownload(image.url, index)} className="p-1.5 text-gray-500 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400" title="Download">
                                                <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" /></svg>
                                            </button>
                                            <button onClick={() => handleDeleteImage(image.id)} className="p-1.5 text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-500" title="Delete Image">
                                                <Icons.TrashIcon className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                             <div className="text-center py-8 text-gray-500 dark:text-gray-400 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg">
                                No images were uploaded for this order.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderDetailsModal;