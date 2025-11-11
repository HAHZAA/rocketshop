import React, { useEffect, useMemo, useState } from 'react';
import { HashRouter, Routes, Route, NavLink, Link, Outlet, useLocation, useParams, useSearchParams, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider, useData } from './context/DataContext';
import { NotificationProvider } from './context/NotificationContext';
import { AdminUIProvider, useAdminUI } from './context/AdminUIContext';
import { NotificationContainer } from './components/Notification';
import type { Language, AdminProduct } from './types';
import Customizer from './components/Customizer';
import AdminLayout from './components/AdminLayout';
import Dashboard from './components/Dashboard';
import OrdersPage from './components/OrdersPage';
import ProductsPage from './components/ProductsPage';
import CustomersPage from './components/CustomersPage';
import MyOrdersPage from './components/MyOrdersPage';
import ProfilePage from './components/ProfilePage';
import AnalyticsPage from './components/AnalyticsPage';
import MarketingPage from './components/MarketingPage';
import SettingsPage from './components/SettingsPage';
import CampaignsSubPage from './components/CampaignsSubPage';
import IntegrationsSubPage from './components/IntegrationsSubPage';
import AutomationsSubPage from './components/AutomationsSubPage';
import AIAssistSubPage from './components/AIAssistSubPage';
import ConsentBanner from './components/ConsentBanner';
import TrackingScripts from './components/TrackingScripts';
import ProductDetailPage from './components/ProductDetailPage';
import ShopPage from './components/ShopPage';
import LoginPage from './components/LoginPage';
import ResetPasswordPage from './components/ResetPasswordPage';
import CustomizeControlPage from './components/CustomizeControlPage';
import TrashBinPage from './components/TrashBinPage';
import * as Icons from './components/Icons';
import HomepageProductCard from './components/HomepageProductCard';
import Footer from './components/Footer';
import PolicyPage from './components/PolicyPage';
import CartModal from './components/CartModal';
import Logo from './components/Logo';


// --- Analytics Tracker Component ---
const AnalyticsTracker: React.FC = () => {
    const location = useLocation();
    const { startSession, logEvent } = useData();

    // Start a session on initial load
    useEffect(() => {
        startSession();
    }, [startSession]);

    // Log a page_view event on every route change
    useEffect(() => {
        logEvent('page_view', { path: location.pathname });
    }, [location, logEvent]);

    return null; // This component does not render anything
};


// --- Layout Components ---

const Header: React.FC<{ onCartClick: () => void }> = ({ onCartClick }) => {
    const { t } = useAppContext();
    const { isAuthenticated, role } = useAuth();
    const { cart, settings } = useData();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
    
    const isHomePage = location.pathname === '/';

    const totalCartItems = useMemo(() => {
        return cart.reduce((total, item) => total + item.quantity, 0);
    }, [cart]);

    const navLinkClasses = "text-lg font-semibold text-gray-900 dark:text-gray-200 hover:text-magenta transition-colors";
    const activeNavLinkClasses = "text-magenta";

    const navLinks = (
        <>
            <NavLink to="/shop" className={({isActive}) => `${navLinkClasses} ${isActive ? activeNavLinkClasses : ''}`}>{t('shop')}</NavLink>
            <NavLink to="/customize" className="px-6 py-2 rounded-full bg-magenta text-white font-bold hover:opacity-90 transition-opacity">{t('customize')}</NavLink>
            {!isAuthenticated ? (
                 <NavLink to="/login" className={navLinkClasses}>Login</NavLink>
            ) : (
                (role === 'Admin' || role === 'Manager') && (
                    <Link to="/admin" className="flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-gray-700 text-white font-bold hover:bg-gray-800 transition-colors">
                        <Icons.SettingsIcon className="w-5 h-5" />
                        <span>Admin Panel</span>
                    </Link>
                )
            )}
        </>
    );
    
    const mobileNavLinks = (
        <>
            <NavLink to="/shop" className="px-6 py-2 rounded-full bg-magenta text-white font-bold hover:opacity-90 transition-opacity text-center">{t('shop')}</NavLink>
            <NavLink to="/customize" className="px-6 py-2 rounded-full bg-magenta text-white font-bold hover:opacity-90 transition-opacity text-center">{t('customize')}</NavLink>
            {!isAuthenticated ? (
                <NavLink to="/login" className="px-6 py-2 rounded-full bg-gray-700 text-white font-bold hover:bg-gray-800 transition-opacity text-center">Login</NavLink>
            ) : (
                (role === 'Admin' || role === 'Manager') && (
                    <Link to="/admin" className="flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-gray-700 text-white font-bold hover:bg-gray-800 transition-colors">
                        <Icons.SettingsIcon className="w-5 h-5" />
                        <span>Admin Panel</span>
                    </Link>
                )
            )}
        </>
    );

    return (
        <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <Link to="/" className="flex items-center">
                    <Logo className="w-[90px] md:w-[120px] text-3xl" />
                </Link>
                <nav className="hidden lg:flex items-center gap-8">
                    {navLinks}
                </nav>
                <div className="flex items-center gap-4">
                     <button onClick={onCartClick} className="relative text-gray-900 dark:text-gray-200 hover:text-magenta transition-colors" aria-label="View shopping cart">
                        <Icons.CartIcon className="w-7 h-7" />
                        {totalCartItems > 0 && (
                            <span className="absolute -top-2 -right-2 bg-magenta text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                                {totalCartItems}
                            </span>
                        )}
                    </button>
                    <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden text-gray-900 dark:text-gray-200">
                        <Icons.MenuIcon className="w-7 h-7" />
                    </button>
                </div>
            </div>
             {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setIsMobileMenuOpen(false)}>
                    <div className={`fixed top-0 right-0 bottom-0 w-4/5 max-w-sm bg-[#2C3E50] bg-opacity-100 shadow-lg z-50 p-6 flex flex-col`} onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between items-center mb-8">
                            <span className="flex items-center gap-2 text-2xl font-bold font-poppins text-white">
                                <Icons.RocketIcon className="w-7 h-7 text-magenta"/>
                                {settings.storeName}
                            </span>
                            <button onClick={() => setIsMobileMenuOpen(false)}><Icons.CloseIcon className="w-7 h-7 text-white" /></button>
                        </div>
                        <nav className="flex flex-col gap-6 text-xl" onClick={() => setIsMobileMenuOpen(false)}>
                            {mobileNavLinks}
                        </nav>
                    </div>
                </div>
            )}
        </header>
    );
};

const StoreLayout = () => {
    const [isCartOpen, setIsCartOpen] = useState(false);
    const { settings } = useData();

    // Effect to update the favicon dynamically
    useEffect(() => {
        const favicon = document.getElementById('favicon') as HTMLLinkElement | null;
        if (favicon && settings.faviconUrl) {
            favicon.href = settings.faviconUrl;
        }
    }, [settings.faviconUrl]);

    return (
        <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-200">
            <TrackingScripts />
            <Header onCartClick={() => setIsCartOpen(true)} />
            <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
            <main className="flex-grow">
                <Outlet />
            </main>
            <Footer />
            <ConsentBanner />
        </div>
    );
};


// --- Page Components ---

const HomePage: React.FC = () => {
    const { t } = useAppContext();
    const { products, customizationOptions } = useData();

    const productsByCategory = useMemo(() => {
        return products
            .filter(p => p.status === 'Active')
            .reduce((acc, product) => {
                const category = product.category || 'Uncategorized';
                if (!acc[category]) {
                    acc[category] = [];
                }
                acc[category].push(product);
                return acc;
            }, {} as Record<string, AdminProduct[]>);
    }, [products]);

    const sortedCategories = useMemo(() => {
        return [...customizationOptions].sort((a, b) => {
            const order: { [key: string]: number } = { 'Hoodie': 1, 'T-Shirt': 2 };
            const aOrder = order[a.name] || 99;
            const bOrder = order[b.name] || 99;

            if (aOrder !== bOrder) {
                return aOrder - bOrder;
            }
            return a.name.localeCompare(b.name);
        });
    }, [customizationOptions]);


    return (
        <div className="bg-gray-50 dark:bg-gray-950">
            {/* Hero Section */}
            <section className="bg-[#2C3E50] text-white text-center py-20 lg:py-32">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-6xl font-bold font-poppins mb-4">{t('tagline')}</h1>
                    <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-gray-300">Launch your style into the stratosphere.</p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link to="/customize" className="inline-block bg-magenta text-white px-10 py-4 rounded-full font-bold text-lg hover:opacity-90 transition-transform hover:scale-105">
                            {t('startDesigning')}
                        </Link>
                    </div>
                </div>
            </section>

            {/* Products by Category Section */}
            {sortedCategories.length > 0 && (
                <section className="py-16 lg:py-24">
                    <div className="container mx-auto px-4">
                        <div className="space-y-4">
                            {sortedCategories.map(category => {
                                const categoryProducts = productsByCategory[category.name] || [];
                                // If a category has no products, don't render it at all.
                                if (categoryProducts.length === 0) {
                                    return null;
                                }
                                return (
                                <div key={category.id}>
                                    <h3 className="text-2xl lg:text-3xl font-bold font-poppins mb-3 text-gray-900 dark:text-white">{category.name}</h3>
                                     <div className="flex overflow-x-auto space-x-2.5 pb-4 hide-scrollbar">
                                        {categoryProducts.map(product => (
                                            <HomepageProductCard key={product.id} product={product} />
                                        ))}
                                    </div>
                                </div>
                            )})}
                        </div>
                    </div>
                </section>
            )}

            {/* How It Works */}
            <section className="py-16 lg:py-24">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl lg:text-4xl font-bold font-poppins text-center mb-12 text-gray-900 dark:text-white">{t('howItWorks')}</h2>
                    <div className="grid md:grid-cols-3 gap-8 text-center">
                        <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800">
                            <h3 className="text-2xl font-bold font-poppins mb-2 text-gray-900 dark:text-white">{t('chooseBase')}</h3>
                            <p className="text-gray-600 dark:text-gray-300">{t('chooseBaseDesc')}</p>
                        </div>
                        <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800">
                            <h3 className="text-2xl font-bold font-poppins mb-2 text-gray-900 dark:text-white">{t('unleashCreativity')}</h3>
                            <p className="text-gray-600 dark:text-gray-300">{t('unleashCreativityDesc')}</p>
                        </div>
                        <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800">
                            <h3 className="text-2xl font-bold font-poppins mb-2 text-gray-900 dark:text-white">{t('wearYourMission')}</h3>
                            <p className="text-gray-600 dark:text-gray-300">{t('wearYourStoryDesc')}</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { isAuthenticated } = useAuth();
    const location = useLocation();

    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }
    return <>{children}</>;
};

const MarketingRoutes: React.FC = () => (
    <Routes>
        <Route index element={<CampaignsSubPage />} />
        <Route path="campaigns" element={<CampaignsSubPage />} />
        <Route path="integrations" element={<IntegrationsSubPage />} />
        <Route path="automations" element={<AutomationsSubPage />} />
        <Route path="ai-assist" element={<AIAssistSubPage />} />
    </Routes>
);


const App: React.FC = () => {
  return (
    <NotificationProvider>
        <HashRouter>
            <DataProvider>
                <AppProvider>
                    <AuthProvider>
                        <AdminUIProvider>
                            <AnalyticsTracker />
                            <NotificationContainer />
                            <Routes>
                                <Route path="/" element={<StoreLayout />}>
                                    <Route index element={<HomePage />} />
                                    <Route path="shop" element={<ShopPage />} />
                                    <Route path="customize" element={<Customizer />} />
                                    <Route path="product/:productId" element={<ProductDetailPage />} />
                                    <Route path="login" element={<LoginPage />} />
                                    <Route path="reset-password/:token" element={<ResetPasswordPage />} />
                                    <Route path="/policy/:policyName" element={<PolicyPage />} />

                                </Route>
                                <Route 
                                    path="/admin/*" 
                                    element={
                                        <ProtectedRoute>
                                            <AdminLayout />
                                        </ProtectedRoute>
                                    }
                                >
                                    <Route index element={<Dashboard />} />
                                    <Route path="orders" element={<OrdersPage />} />
                                    <Route path="products" element={<ProductsPage />} />
                                    <Route path="customers" element={<CustomersPage />} />
                                    <Route path="analytics" element={<AnalyticsPage />} />
                                    <Route path="marketing/*" element={<MarketingPage />}>
                                         <Route index element={<CampaignsSubPage />} />
                                         <Route path="campaigns" element={<CampaignsSubPage />} />
                                         <Route path="integrations" element={<IntegrationsSubPage />} />
                                         <Route path="automations" element={<AutomationsSubPage />} />
                                         <Route path="ai-assist" element={<AIAssistSubPage />} />
                                    </Route>
                                    <Route path="customize-control" element={<CustomizeControlPage />} />
                                    <Route path="settings" element={<SettingsPage />} />
                                    <Route path="my-orders" element={<MyOrdersPage />} />
                                    <Route path="profile" element={<ProfilePage />} />
                                    <Route path="trash" element={<TrashBinPage />} />
                                </Route>
                            </Routes>
                        </AdminUIProvider>
                    </AuthProvider>
                </AppProvider>
            </DataProvider>
        </HashRouter>
    </NotificationProvider>
  );
};

export default App;