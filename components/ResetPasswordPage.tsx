import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useNotification } from '../context/NotificationContext';
import { RocketIcon, SpinnerIcon, EyeIcon, EyeSlashIcon, ShieldCheckIcon, XCircleIcon } from './Icons';

const CREDENTIALS_STORAGE_KEY = 'rocketshop_admin_credentials';
const RESET_TOKEN_STORAGE_KEY = 'rocketshop_reset_token';

const ResetPasswordPage: React.FC = () => {
    const { token } = useParams<{ token: string }>();
    const navigate = useNavigate();
    const { addNotification } = useNotification();

    const [validationState, setValidationState] = useState<'validating' | 'valid' | 'invalid'>('validating');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    useEffect(() => {
        const validateToken = () => {
            const tokenDataJson = localStorage.getItem(RESET_TOKEN_STORAGE_KEY);
            if (!tokenDataJson || !token) {
                setValidationState('invalid');
                return;
            }

            try {
                const tokenData = JSON.parse(tokenDataJson);
                if (tokenData.token !== token || Date.now() > tokenData.expiry) {
                    setValidationState('invalid');
                    localStorage.removeItem(RESET_TOKEN_STORAGE_KEY); // Clean up invalid/expired token
                } else {
                    setValidationState('valid');
                }
            } catch (error) {
                console.error("Error parsing token data:", error);
                setValidationState('invalid');
            }
        };

        // Simulate a brief loading period for token validation
        const timer = setTimeout(validateToken, 500);
        return () => clearTimeout(timer);
    }, [token]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (password.length < 6) {
            addNotification('Password must be at least 6 characters long.', 'error');
            return;
        }

        if (password !== confirmPassword) {
            addNotification('Passwords do not match. Please try again.', 'error');
            return;
        }

        setIsLoading(true);

        const savedCredsJson = localStorage.getItem(CREDENTIALS_STORAGE_KEY);
        // Use existing credentials as a base, or create a default if none exists
        const savedCreds = savedCredsJson ? JSON.parse(savedCredsJson) : { email: 'admin@rocketshop.com' };

        const newCredentials = { ...savedCreds, password: password };
        localStorage.setItem(CREDENTIALS_STORAGE_KEY, JSON.stringify(newCredentials));
        
        localStorage.removeItem(RESET_TOKEN_STORAGE_KEY); // Invalidate token immediately

        addNotification('Password has been reset successfully!', 'success');
        setIsLoading(false);
        setIsSuccess(true);

        setTimeout(() => {
            navigate('/login');
        }, 3000);
    };

    const renderContent = () => {
        if (validationState === 'validating') {
            return <SpinnerIcon className="w-12 h-12 text-blue-600" />;
        }

        if (validationState === 'invalid') {
            return (
                <div className="text-center">
                    <XCircleIcon className="w-12 h-12 text-red-500 mx-auto" />
                    <h2 className="mt-4 text-2xl font-bold text-gray-900 dark:text-gray-100">Invalid Link</h2>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">This password reset link is either invalid or has expired.</p>
                    <Link to="/login" className="mt-6 inline-block text-blue-600 hover:underline">Return to Login</Link>
                </div>
            );
        }
        
        if (isSuccess) {
             return (
                <div className="text-center">
                    <ShieldCheckIcon className="w-12 h-12 text-green-500 mx-auto" />
                    <h2 className="mt-4 text-2xl font-bold text-gray-900 dark:text-gray-100">Success!</h2>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">Your password has been updated. Redirecting to login...</p>
                </div>
            );
        }

        return (
            <>
                <h2 className="text-center text-2xl font-bold text-gray-900 dark:text-gray-100">
                    Set a new password
                </h2>
                <div className="mt-8 bg-white dark:bg-gray-900 py-8 px-4 shadow-lg sm:rounded-lg sm:px-10">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                New Password
                            </label>
                             <div className="mt-1 relative">
                                <input id="password" name="password" type={showPassword ? 'text' : 'password'} required value={password} onChange={(e) => setPassword(e.target.value)}
                                    className="appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 sm:text-sm dark:bg-gray-800 dark:text-white" />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500">
                                    {showPassword ? <EyeSlashIcon className="h-5 w-5"/> : <EyeIcon className="h-5 w-5"/>}
                                </button>
                            </div>
                        </div>
                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Confirm New Password
                            </label>
                            <div className="mt-1 relative">
                                <input id="confirmPassword" name="confirmPassword" type={showConfirmPassword ? 'text' : 'password'} required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 sm:text-sm dark:bg-gray-800 dark:text-white" />
                                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500">
                                    {showConfirmPassword ? <EyeSlashIcon className="h-5 w-5"/> : <EyeIcon className="h-5 w-5"/>}
                                </button>
                            </div>
                        </div>
                        <div>
                            <button type="submit" disabled={isLoading} className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50">
                                {isLoading ? <SpinnerIcon className="w-5 h-5"/> : 'Reset Password'}
                            </button>
                        </div>
                    </form>
                </div>
            </>
        );
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                 <Link to="/" className="flex justify-center items-center gap-2 text-4xl font-bold font-poppins text-gray-800 dark:text-white">
                    <RocketIcon className="w-10 h-10 text-magenta" />
                    <h1>RocketShop</h1>
                </Link>
                <div className="mt-8">
                     {renderContent()}
                </div>
            </div>
        </div>
    );
};

export default ResetPasswordPage;