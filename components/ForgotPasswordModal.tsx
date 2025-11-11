import React, { useState } from 'react';
import { useNotification } from '../context/NotificationContext';
import { CloseIcon, SpinnerIcon } from './Icons';

// --- TypeScript declaration for the EmailJS global object ---
declare global {
    interface Window {
        emailjs: {
            send: (serviceId: string, templateId: string, templateParams: object, publicKey: string) => Promise<any>;
        };
    }
}


// --- Storage Keys ---
const CREDENTIALS_STORAGE_KEY = 'rocketshop_admin_credentials';
const RESET_TOKEN_STORAGE_KEY = 'rocketshop_reset_token';

// --- EmailJS Configuration ---
// IMPORTANT: Replace these placeholders with your actual EmailJS credentials.
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'; // The template must accept {{to_email}} and {{reset_link}} variables.
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';


interface ForgotPasswordModalProps {
    onClose: () => void;
}

const ForgotPasswordModal: React.FC<ForgotPasswordModalProps> = ({ onClose }) => {
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { addNotification } = useNotification();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        
        if (!EMAILJS_SERVICE_ID || EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID') {
            addNotification('EmailJS is not configured. Please add your credentials.', 'error');
            setIsLoading(false);
            return;
        }

        // 1. Validate if the email exists
        const savedCredsJson = localStorage.getItem(CREDENTIALS_STORAGE_KEY);
        const savedCreds = savedCredsJson ? JSON.parse(savedCredsJson) : { email: 'admin@rocketshop.com' };

        if (email.toLowerCase() !== savedCreds.email.toLowerCase()) {
            addNotification('This email is not registered. Please try again.', 'error');
            setIsLoading(false);
            return;
        }

        // 2. Generate a secure, one-time-use reset token
        const token = `rst-${Date.now()}-${Math.random().toString(36).substring(2, 10)}`;
        const expiry = Date.now() + 15 * 60 * 1000; // 15-minute expiry
        const tokenData = { token, expiry };
        localStorage.setItem(RESET_TOKEN_STORAGE_KEY, JSON.stringify(tokenData));
        const resetLink = `${window.location.origin}${window.location.pathname}#/reset-password/${token}`;
        
        // 3. Prepare email template parameters
        const templateParams = {
            to_email: email,
            reset_link: resetLink,
        };

        // 4. Send the email using EmailJS
        try {
            await window.emailjs.send(
                EMAILJS_SERVICE_ID, 
                EMAILJS_TEMPLATE_ID, 
                templateParams, 
                EMAILJS_PUBLIC_KEY
            );
            addNotification('Password reset email sent successfully!', 'success');
            onClose();
        } catch (error) {
            console.error('EmailJS Error:', error);
            addNotification('Failed to send email. Please check your configuration and try again.', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center"
            onClick={onClose}
        >
            <div 
                className="bg-white dark:bg-gray-900 rounded-lg shadow-xl w-full max-w-md m-4"
                onClick={e => e.stopPropagation()}
            >
                <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
                    <h2 className="text-xl font-bold font-poppins text-gray-900 dark:text-white">
                        Reset Your Password
                    </h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800 dark:hover:text-gray-200">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Enter your registered email address below. We'll send you a link to reset your password.
                    </p>
                    <div>
                        <label htmlFor="reset-email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Email address
                        </label>
                        <input
                            id="reset-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="mt-1 appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-gray-800 dark:text-white"
                        />
                    </div>
                     <div className="pt-2">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                        >
                            {isLoading ? <SpinnerIcon className="w-5 h-5"/> : 'Send Reset Link'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ForgotPasswordModal;