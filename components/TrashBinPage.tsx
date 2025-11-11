import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { useData } from '../context/DataContext';
import type { TrashedItem } from '../types';
import * as Icons from './Icons';
import ConfirmationModal from './ConfirmationModal';

const TrashBinPage: React.FC = () => {
    const { t } = useAppContext();
    const { trash, restoreItem, deletePermanently } = useData();
    const [confirmingDelete, setConfirmingDelete] = useState<string | null>(null);

    const handlePermanentDelete = () => {
        if (confirmingDelete) {
            // FIX: Find the item in the trash array to get its type before deleting.
            const itemToDelete = trash.find(item => item.item.id === confirmingDelete);
            if (itemToDelete) {
                deletePermanently(itemToDelete.item.id, itemToDelete.itemType);
            }
        }
        setConfirmingDelete(null);
    };

    const getItemName = (item: TrashedItem): string => {
        if ('name' in item.item && item.item.name) return item.item.name;
        if ('id' in item.item) return item.item.id;
        return 'Unknown Item';
    };

    return (
        <>
            <div className="p-4 sm:p-6 lg:p-8 space-y-6">
                <div>
                    <h1 className="text-2xl font-bold font-poppins text-gray-900 dark:text-white">Trash Bin</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Here you can restore or permanently delete items.
                    </p>
                </div>

                <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-gray-600 dark:text-gray-400">
                            <thead className="bg-gray-50 dark:bg-gray-800 text-xs text-gray-700 dark:text-gray-400 uppercase">
                                <tr>
                                    <th scope="col" className="px-6 py-3">Item Name</th>
                                    <th scope="col" className="px-6 py-3">Item Type</th>
                                    <th scope="col" className="px-6 py-3">Date Deleted</th>
                                    <th scope="col" className="px-6 py-3 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {trash.length > 0 ? trash.map((trashedItem) => (
                                    <tr key={trashedItem.item.id} className="bg-white dark:bg-gray-900 border-b dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                        <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                                            {getItemName(trashedItem)}
                                        </td>
                                        <td className="px-6 py-4 capitalize">{trashedItem.itemType.replace('customizationOption', 'Product Type')}</td>
                                        <td className="px-6 py-4">{new Date(trashedItem.deletedAt).toLocaleDateString()}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex justify-end items-center gap-3">
                                                <button
                                                    onClick={() => restoreItem(trashedItem.item, trashedItem.itemType)}
                                                    className="p-1 text-gray-500 hover:text-green-600 dark:hover:text-green-400"
                                                    title="Restore"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" /></svg>
                                                </button>
                                                <button
                                                    onClick={() => setConfirmingDelete(trashedItem.item.id)}
                                                    className="p-1 text-gray-500 hover:text-red-600 dark:hover:text-red-500"
                                                    title="Delete Permanently"
                                                >
                                                    <Icons.TrashIcon className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan={4} className="text-center py-12 text-gray-500 dark:text-gray-400">
                                            The trash bin is empty.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <ConfirmationModal
                isOpen={!!confirmingDelete}
                onClose={() => setConfirmingDelete(null)}
                onConfirm={handlePermanentDelete}
                title="Delete Permanently"
                message="⚠️ Are you sure? This action is irreversible and the item cannot be recovered."
            />
        </>
    );
};

export default TrashBinPage;