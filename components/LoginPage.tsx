import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useNotification } from '../context/NotificationContext';
import { RocketIcon, SpinnerIcon } from './Icons';
import ForgotPasswordModal from './ForgotPasswordModal';
import Logo from './Logo';

const LoginPage: React.FC = () => {
    const [email, setEmail] = useState('admin@rocketshop.com');
    const [password, setPassword] = useState('admin123');
    const [isLoading, setIsLoading] = useState(false);
    const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
    const { login } = useAuth();
    const { settings } = useData();
    const { addNotification } = useNotification();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await login(email, password);
            // Navigation is handled inside the login function upon success
        } catch (error: any) {
            addNotification(error.message || "Login failed. Please try again.", 'error');
            setIsLoading(false);
        }
    };

    const handleForgotPasswordClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        setIsForgotModalOpen(true);
    };
    
    return (
        <>
            <div className="min-h-screen bg-gray-50 dark:bg-black flex flex-col">
                {/* Top decorative section */}
                <div className="flex-grow flex flex-col justify-center items-center px-4 sm:px-10 py-12">
                    <div className="text-center">
                         <Logo className="w-[150px] md:w-[200px] text-5xl" />
                        <h2 className="mt-4 text-2xl font-bold text-gray-600 dark:text-gray-400">
                            Sign in to your account
                        </h2>
                    </div>
                </div>

                {/* Bottom Form Section */}
                <div className="bg-slate-900 py-8 px-4 sm:px-10 rounded-t-3xl sm:rounded-none">
                    <form className="space-y-6 max-w-md mx-auto" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-300">
                                Email address
                            </label>
                            <div className="mt-1">
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="appearance-none block w-full px-4 py-3 border border-slate-700 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-blue-500 sm:text-sm bg-slate-800 text-white"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-300">
                                Password
                            </label>
                            <div className="mt-1">
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="appearance-none block w-full px-4 py-3 border border-slate-700 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-blue-500 sm:text-sm bg-slate-800 text-white"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="text-sm">
                                <button type="button" onClick={handleForgotPasswordClick} className="font-medium text-blue-400 hover:text-blue-300">
                                    Forgot your password?
                                </button>
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-blue-500 disabled:opacity-50"
                            >
                                {isLoading ? <SpinnerIcon className="w-5 h-5"/> : 'Sign in'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
            {isForgotModalOpen && <ForgotPasswordModal onClose={() => setIsForgotModalOpen(false)} />}
        </>
    );
};

export default LoginPage;