import React, { createContext, useState, useContext, ReactNode, useMemo, useCallback, useEffect } from 'react';
import type { 
    AdminProduct, AdminCustomer, MarketingCampaign, StoreSettings, AdminUser, DataContextType, 
    AdminOrder, MarketingIntegrationSettings, AnalyticsSession, AnalyticsEvent, TrackingSettings, 
    AutomationSettings, PlatformIntegration, AdminNotification, CustomizationOptions, 
    TrashedItem, DeletableItem, ItemType, ProductTypeOptions, CartItem, Attribution
} from '../types';
import { useNotification } from './NotificationContext';
import { getSessionId } from '../services/analyticsService';
import { INITIAL_PRODUCTS } from '../constants';


const DataContext = createContext<DataContextType | undefined>(undefined);

// --- LocalStorage Hook for all data ---
const useLocalStorage = <T,>(key: string, initialValue: T): [T, React.Dispatch<React.SetStateAction<T>>] => {
    const [storedValue, setStoredValue] = useState<T>(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.warn(`Error reading localStorage key “${key}”:`, error);
            return initialValue;
        }
    });

    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(storedValue));
        } catch (error) {
            console.warn(`Error setting localStorage key “${key}”:`, error);
        }
    }, [key, storedValue]);

    return [storedValue, setStoredValue];
};

const SESSION_STORAGE_KEY = 'rocketshop_analytics_session_id';
const generateId = (prefix: string) => `${prefix}_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

// Default settings object, matching the one in SettingsPage to avoid inconsistencies
const defaultSettings: StoreSettings = {
    storeName: 'RocketShop',
    storeLogoUrl: null,
    faviconUrl: null,
    showLogoInsteadOfName: false,
    logoTextColor: '#2C3E50',
    logoWidth: 150,
    logoHeight: 40,
    contactEmail: 'support@rocketshop.com',
    address: '123 Creativity Lane, Design City, 45678',
    currency: 'USD',
    defaultCountryCode: '213',
    socialLinks: {
        facebook: 'https://facebook.com',
        instagram: 'https://instagram.com',
        tiktok: 'https://tiktok.com',
    },
    paymentSettings: { onlinePaymentEnabled: false, testModeEnabled: true, gateway: 'Stripe', gatewaySettings: {} },
    marketingIntegrations: {
        meta: { connected: false },
        tiktok: { connected: false },
        googleAds: { connected: false },
        whatsApp: { connected: false },
    },
    trackingSettings: {
        consentGiven: null,
    },
    automationSettings: {
        abandonedCart: { enabled: false, template: '' },
        postPurchase: { enabled: false, template: '' }
    }
};

const initialMarketingIntegrations: MarketingIntegrationSettings = {
    meta: { connected: false },
    tiktok: { connected: false },
    googleAds: { connected: false },
    whatsApp: { connected: false }
};

const initialAutomationSettings: AutomationSettings = {
    abandonedCart: { enabled: false, template: '' },
    postPurchase: { enabled: false, template: '' }
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { addNotification } = useNotification();

    const [products, setProducts] = useLocalStorage<AdminProduct[]>('rocketshop_products', INITIAL_PRODUCTS);
    const [orders, setOrders] = useLocalStorage<AdminOrder[]>('rocketshop_orders', []);
    const [customers, setCustomers] = useLocalStorage<AdminCustomer[]>('rocketshop_customers', []);
    const [campaigns, setCampaigns] = useLocalStorage<MarketingCampaign[]>('rocketshop_campaigns', []);
    const [settings, setSettings] = useLocalStorage<StoreSettings>('rocketshop_settings', defaultSettings);
    const [users, setUsers] = useLocalStorage<AdminUser[]>('rocketshop_users', []);
    const [customizationOptions, setCustomizationOptions] = useLocalStorage<CustomizationOptions>('rocketshop_customization_options', []);
    const [trash, setTrash] = useLocalStorage<TrashedItem[]>('rocketshop_trash', []);
    const [notifications, setNotifications] = useLocalStorage<AdminNotification[]>('rocketshop_notifications', []);
    const [cart, setCart] = useLocalStorage<CartItem[]>('rocketshop_cart', []);
    const [analyticsSessions, setAnalyticsSessions] = useLocalStorage<AnalyticsSession[]>('rocketshop_analytics_sessions', []);
    const [analyticsEvents, setAnalyticsEvents] = useLocalStorage<AnalyticsEvent[]>('rocketshop_analytics_events', []);
    const [marketingIntegrations, setMarketingIntegrations] = useLocalStorage<MarketingIntegrationSettings>('rocketshop_marketing_integrations', initialMarketingIntegrations);
    const [trackingSettings, setTrackingSettings] = useLocalStorage<TrackingSettings>('rocketshop_tracking_settings', { consentGiven: null });
    const [automationSettings, setAutomationSettings] = useLocalStorage<AutomationSettings>('rocketshop_automation_settings', initialAutomationSettings);

    const addAdminNotification = useCallback((notification: Omit<AdminNotification, 'id' | 'userId'>) => {
        const adminUser = users.find(u => u.role === 'Admin');
        const adminId = adminUser ? adminUser.id : 'user_admin'; 
        const newNotification = { ...notification, userId: adminId, id: generateId('noti') };
        setNotifications(prev => [newNotification, ...prev]);
    }, [users, setNotifications]);
    
    // --- Data Manipulation Functions (Synchronous) ---
    
    const addCustomer = useCallback((customer: Omit<AdminCustomer, 'id'>) => {
        const newCustomer: AdminCustomer = { ...customer, id: generateId('cust') };
        setCustomers(prev => [newCustomer, ...prev]);
        addNotification('Customer added.', 'success');
        addAdminNotification({
            type: 'customer',
            message: `New customer created manually: ${newCustomer.name}`,
            timestamp: new Date().toISOString(),
            isRead: false,
            link: '/admin/customers'
        });
        return newCustomer;
    }, [setCustomers, addNotification, addAdminNotification]);

    const updateCustomer = useCallback((customer: AdminCustomer) => { 
        setCustomers(prev => prev.map(c => c.id === customer.id ? customer : c));
    }, [setCustomers]);

    const addOrder = useCallback((order: Omit<AdminOrder, 'id' | 'orderNumber' | 'customerName'>): string => {
        const customerName = `${order.firstName} ${order.lastName}`.trim();
        let existingCustomer = customers.find(c => c.phoneNumber === order.phoneNumber);

        if (!existingCustomer) {
            addCustomer({
                name: customerName,
                email: '',
                phoneNumber: order.phoneNumber,
                totalSpent: order.price,
                joinDate: new Date().toISOString().split('T')[0],
                avatarUrl: `https://picsum.photos/seed/${order.phoneNumber}/100/100`,
                attribution: order.attribution,
            });
        } else {
            updateCustomer({
                ...existingCustomer,
                totalSpent: existingCustomer.totalSpent + order.price
            });
        }

        const maxOrderNum = orders.reduce((max, o) => Math.max(max, parseInt(o.orderNumber, 10) || 0), 0);
        const newOrderNumber = (maxOrderNum + 1).toString().padStart(4, '0');

        const newOrder: AdminOrder = {
            ...order,
            id: generateId('ord'),
            orderNumber: newOrderNumber,
            customerName,
        };

        setOrders(prev => [newOrder, ...prev]);
        
        addAdminNotification({
            type: 'order',
            message: `New order #${newOrder.orderNumber} received from ${customerName}.`,
            timestamp: new Date().toISOString(),
            isRead: false,
            link: '/admin/orders'
        });
        
        return newOrder.id;
    }, [customers, orders, addCustomer, updateCustomer, setOrders, addAdminNotification]);

    const genericAdd = <T extends { id: string }>(setter: React.Dispatch<React.SetStateAction<T[]>>, prefix: string) => (item: Omit<T, 'id'>) => {
        const newItem = { ...item, id: generateId(prefix) } as T;
        setter(prev => [newItem, ...prev]);
    };

    const genericUpdate = <T extends { id: string }>(setter: React.Dispatch<React.SetStateAction<T[]>>) => (item: T) => {
        setter(prev => prev.map(i => i.id === item.id ? item : i));
    };

    // FIX: Constrain generic type T to DeletableItem to ensure type safety.
    const genericTrash = <T extends DeletableItem>(
        items: T[],
        setter: React.Dispatch<React.SetStateAction<T[]>>,
        setTrashFn: React.Dispatch<React.SetStateAction<TrashedItem[]>>,
        itemType: ItemType
    ) => (id: string) => {
        const itemToTrash = items.find(item => item.id === id);
        if (itemToTrash) {
            setTrashFn(prev => [{ item: itemToTrash, itemType, deletedAt: new Date().toISOString() }, ...prev]);
            setter(prev => prev.filter(item => item.id !== id));
            addNotification(`${itemType.charAt(0).toUpperCase() + itemType.slice(1)} moved to trash.`, 'info');
        }
    };

    const restoreItem = useCallback((item: DeletableItem, itemType: ItemType) => {
        const itemRestorers: { [key in ItemType]: (item: DeletableItem) => void } = {
            product: (i) => setProducts(prev => [i as AdminProduct, ...prev]),
            order: (i) => setOrders(prev => [i as AdminOrder, ...prev]),
            customer: (i) => setCustomers(prev => [i as AdminCustomer, ...prev]),
            campaign: (i) => setCampaigns(prev => [i as MarketingCampaign, ...prev]),
            user: (i) => setUsers(prev => [i as AdminUser, ...prev]),
            customizationOption: (i) => setCustomizationOptions(prev => [i as ProductTypeOptions, ...prev]),
        };
        itemRestorers[itemType](item);
        setTrash(prev => prev.filter(t => t.item.id !== item.id));
        addNotification('Item restored.', 'success');
    }, [setProducts, setOrders, setCustomers, setCampaigns, setUsers, setCustomizationOptions, setTrash, addNotification]);

    const deletePermanently = useCallback((itemId: string, itemType: ItemType) => {
        setTrash(prev => prev.filter(t => t.item.id !== itemId));
        addNotification('Item permanently deleted.', 'success');
    }, [setTrash, addNotification]);

    // Cart (Client-Side)
    const addToCart = useCallback((item: Omit<CartItem, 'id'>) => {
        setCart(prevCart => {
            const cartItemId = `${item.productId}-${item.color}-${item.size}`;
            const existingItem = prevCart.find(i => i.id === cartItemId);
            if (existingItem) {
                return prevCart.map(i => i.id === cartItemId ? { ...i, quantity: i.quantity + item.quantity } : i);
            }
            return [...prevCart, { ...item, id: cartItemId }];
        });
        addNotification(`${item.name} added to cart!`, 'success');
    }, [setCart, addNotification]);
    const updateCartItemQuantity = useCallback((itemId: string, quantity: number) => {
        setCart(prevCart => quantity > 0 ? prevCart.map(item => item.id === itemId ? { ...item, quantity } : item) : prevCart.filter(item => item.id !== itemId));
    }, [setCart]);
    const removeFromCart = useCallback((itemId: string) => setCart(prevCart => prevCart.filter(item => item.id !== itemId)), [setCart]);
    const clearCart = useCallback(() => setCart([]), [setCart]);
    
    // Analytics (Client-Side)
    const addAnalyticsSession = useCallback((session: AnalyticsSession) => setAnalyticsSessions(prev => [...prev, session]), [setAnalyticsSessions]);
    const addAnalyticsEvent = useCallback((event: Omit<AnalyticsEvent, 'id'>) => setAnalyticsEvents(prev => [...prev, { ...event, id: `evt_${Date.now()}`}]), [setAnalyticsEvents]);
    const updateSessionActivity = useCallback((sessionId: string) => {
        setAnalyticsSessions(prev => prev.map(s => s.id === sessionId ? {...s, lastActivity: new Date().toISOString()} : s));
    }, [setAnalyticsSessions]);
    
    const startSession = useCallback(() => {
        let sessionId = getSessionId();
        if (sessionId) return;
        sessionId = generateId('sess');
        sessionStorage.setItem(SESSION_STORAGE_KEY, sessionId);
        const urlParams = new URLSearchParams(window.location.hash.split('?')[1] || '');
        const attribution: Attribution = {
            source: urlParams.get('utm_source') || 'Direct',
            medium: urlParams.get('utm_medium') || undefined,
            campaign: urlParams.get('utm_campaign') || undefined,
            content: urlParams.get('utm_content') || undefined,
            term: urlParams.get('utm_term') || undefined,
        };
        addAnalyticsSession({ id: sessionId, attribution, startTime: new Date().toISOString(), lastActivity: new Date().toISOString() });
    }, [addAnalyticsSession]);
    
    const logEvent = useCallback((name: 'page_view' | 'initiate_checkout' | 'purchase', payload?: Record<string, any>) => {
        let sessionId = getSessionId();
        if (!sessionId) {
            startSession();
            sessionId = getSessionId();
            if (!sessionId) return;
        }
        addAnalyticsEvent({ sessionId, name, timestamp: new Date().toISOString(), payload });
        updateSessionActivity(sessionId);
    }, [startSession, addAnalyticsEvent, updateSessionActivity]);

    const value: DataContextType = useMemo(() => ({
        orders,
        addOrder,
        updateOrder: genericUpdate(setOrders),
        trashOrder: genericTrash(orders, setOrders, setTrash, 'order'),
        
        products,
        addProduct: genericAdd(setProducts, 'prod'),
        updateProduct: genericUpdate(setProducts),
        trashProduct: genericTrash(products, setProducts, setTrash, 'product'),
        
        customers,
        addCustomer,
        updateCustomer,
        trashCustomer: genericTrash(customers, setCustomers, setTrash, 'customer'),

        campaigns,
        addCampaign: genericAdd(setCampaigns, 'camp'),
        updateCampaign: genericUpdate(setCampaigns),
        trashCampaign: genericTrash(campaigns, setCampaigns, setTrash, 'campaign'),
        
        users,
        addUser: genericAdd(setUsers, 'user'),
        updateUser: genericUpdate(setUsers),
        trashUser: genericTrash(users, setUsers, setTrash, 'user'),

        customizationOptions,
        addCustomizationOption: (option: Omit<ProductTypeOptions, 'id'>) => {
             const newOption: ProductTypeOptions = { ...option, id: generateId('type')};
             setCustomizationOptions(prev => [...prev, newOption]);
        },
        updateCustomizationOption: genericUpdate(setCustomizationOptions),
        updateCustomizationOptions: setCustomizationOptions,
        trashCustomizationOption: genericTrash(customizationOptions, setCustomizationOptions, setTrash, 'customizationOption'),
        
        settings,
        updateSettings: setSettings,
        
        marketingIntegrations,
        updateMarketingIntegration: (platform, settingsUpdate) => setMarketingIntegrations(prev => ({ ...prev, [platform]: { ...prev[platform], ...settingsUpdate }})),
        
        trackingSettings,
        updateTrackingSettings: (settingsUpdate) => setTrackingSettings(prev => ({...prev, ...settingsUpdate})),
        
        automationSettings,
        updateAutomationSettings: (settingsUpdate) => setAutomationSettings(prev => ({...prev, ...settingsUpdate})),
        
        trash,
        restoreItem,
        deletePermanently,
        
        notifications,
        addAdminNotification,
        markNotificationAsRead: (id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n)),
        markAllNotificationsAsRead: (userId) => setNotifications(prev => prev.map(n => n.userId === userId ? { ...n, isRead: true } : n)),

        cart,
        addToCart,
        updateCartItemQuantity,
        removeFromCart,
        clearCart,

        analyticsSessions,
        analyticsEvents,
        addAnalyticsSession,
        addAnalyticsEvent,
        updateSessionActivity,
        startSession,
        logEvent,
    }), [
        orders, products, customers, campaigns, settings, users, customizationOptions, trash, cart, notifications, analyticsSessions, analyticsEvents, marketingIntegrations, trackingSettings, automationSettings,
        addOrder, setOrders, setProducts, addCustomer, updateCustomer, setCustomers, setCampaigns, setUsers, setCustomizationOptions, setTrash,
        setSettings, setMarketingIntegrations, setTrackingSettings, setAutomationSettings, restoreItem, deletePermanently,
        addAdminNotification, setNotifications, addToCart, updateCartItemQuantity, removeFromCart, clearCart,
        addAnalyticsSession, addAnalyticsEvent, updateSessionActivity, startSession, logEvent
    ]);
    
    return (
        <DataContext.Provider value={value}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = (): DataContextType => {
    const context = useContext(DataContext);
    if (context === undefined) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
};