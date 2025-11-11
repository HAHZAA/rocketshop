import React from 'react';
import type { AdminOrder } from '../types';
import * as Icons from './Icons';

interface OrderDescriptionModalProps {
    order: AdminOrder;
    onClose: () => void;
}

const OrderDescriptionModal: React.FC<OrderDescriptionModalProps> = ({ order, onClose }) => {

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center"
            onClick={onClose}
        >
            <div 
                className="bg-white dark:bg-gray-900 rounded-lg shadow-xl w-full max-w-lg m-4 max-h-[80vh] flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                <div className="p-5 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center flex-shrink-0">
                    <h2 className="text-lg font-bold font-poppins text-gray-900 dark:text-white">
                        Design Instructions for Order: {order.id}
                    </h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800 dark:hover:text-gray-200">
                        <Icons.CloseIcon className="w-6 h-6" />
                    </button>
                </div>
                <div className="p-6 space-y-4 overflow-y-auto">
                     {order.designNotes && order.designNotes.trim() !== '' ? (
                        <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                            <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{order.designNotes}</p>
                        </div>
                    ) : (
                        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                            No instructions were provided for this order.
                        </div>
                    )}
                </div>
                 <div className="p-4 border-t border-gray-200 dark:border-gray-800 flex justify-end flex-shrink-0">
                    <button 
                        type="button" 
                        onClick={onClose} 
                        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white dark:bg-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-600"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OrderDescriptionModal;