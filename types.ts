

export type Language = 'en' | 'ar' | 'fr';

export interface Translations {
  [key: string]: {
    [lang in Language]: string;
  };
}

export interface DesignElement {
  id: string;
  type: 'text' | 'image';
  content: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color?: string;
  fontSize?: number;
  fontFamily?: string;
}

export interface Attribution {
    source: string | 'Direct';
    medium?: string;
    campaign?: string;
    content?: string;
    term?: string;
}

export interface AnalyticsSession {
    id: string;
    attribution: Attribution;
    startTime: string; // ISO String
    lastActivity: string; // ISO String
}

export interface AnalyticsEvent {
    id: string;
    sessionId: string;
    name: 'page_view' | 'initiate_checkout' | 'purchase';
    timestamp: string; // ISO String
    payload?: Record<string, any>;
}

export interface ProductTypeOptions {
  id: string;
  name: string;
  description?: string;
  basePrice: number;
  colors: string[];
  sizes: string[];
  mockupImageUrl?: string;
}

export type CustomizationOptions = ProductTypeOptions[];


export interface AdminProduct {
    id: string;
    imageUrls: string[];
    name: string;
    description: string;
    category: string;
    price: number;
    stock: number;
    status: 'Active' | 'Archived';
    colors: string[];
    sizes: string[];
}

export interface Customization {
  product: AdminProduct;
  color: string;
  size: string;
  elements: DesignElement[];
}

export interface PaymentDetails {
    method: 'COD' | 'Online';
    status: 'Pending' | 'Awaiting Payment' | 'Paid' | 'Failed';
    transactionId?: string;
}

export interface AdminOrder {
  id:string; 
  orderNumber: string;
  customerName: string; // Kept for simplicity in tables, generated from firstName + lastName
  firstName: string;
  lastName: string;
  phoneNumber: string;
  state: string;
  address?: string;
  designElements: DesignElement[];
  designNotes?: string;
  productName: string; 
  productId?: string;
  color?: string;
  size?: string;
  quantity: number;
  price: number;
  status: 'Paid' | 'Pending' | 'Shipped' | 'Cancelled';
  orderDate: string;
  attribution?: Attribution;
  paymentDetails: PaymentDetails;
}

export interface AdminCustomer {
    id: string;
    avatarUrl: string;
    name: string;
    email: string;
    phoneNumber: string;
    totalSpent: number;
    joinDate: string;
    attribution?: Attribution;
}

export interface SalesDataPoint {
  month: string;
  sales: number;
}

export type UserRole = 'Admin' | 'Manager' | 'Staff' | 'Customer';

export interface AnalyticsMetric {
    titleKey: keyof Translations;
    value: string;
    change: string;
    changeType: 'increase' | 'decrease';
}

export interface TopProductAnalytic {
    id: string;
    name: string;
    imageUrl: string | null;
    sales: number;
}

export interface MarketingCampaign {
    id: string;
    name: string;
    status: 'Active' | 'Paused' | 'Completed';
    budget: number;
    spend: number;
    startDate: string;
    endDate: string;
    // UTM Parameters
    source: string;
    medium: string;
    content?: string;
    term?: string;
    // New Marketing Fields
    cta?: string;
    cpm?: number;
    reach?: number;
}

export type Currency = 'USD' | 'EUR' | 'DZD';

// --- New Payment System Types ---
export type PaymentGateway = 'Stripe' | 'PayPal' | 'CIB E-Pay' | 'Edahabia' | 'Custom';

export interface PaymentGatewaySettings {
    publicKey?: string;
    secretKey?: string;
    merchantId?: string;
}

export interface PaymentSettings {
    onlinePaymentEnabled: boolean;
    testModeEnabled: boolean;
    gateway: PaymentGateway;
    gatewaySettings: PaymentGatewaySettings;
    successUrl?: string;
    failedUrl?: string;
    webhookUrl?: string;
}
// --- End New Payment System Types ---

export interface StoreSettings {
    storeName: string;
    storeLogoUrl?: string | null;
    faviconUrl?: string | null;
    showLogoInsteadOfName?: boolean;
    logoTextColor?: string;
    logoWidth?: number;
    logoHeight?: number;
    contactEmail: string;
    address: string;
    currency: Currency;
    defaultCountryCode: string;
    socialLinks?: {
        facebook?: string;
        instagram?: string;
        tiktok?: string;
        youtube?: string;
        whatsapp?: string;
        telegram?: string;
    };
    paymentSettings: PaymentSettings;
    // FIX: Add missing properties to StoreSettings
    marketingIntegrations: MarketingIntegrationSettings;
    trackingSettings: TrackingSettings;
    automationSettings: AutomationSettings;
}

export interface AdminUser {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    avatarUrl: string;
    phoneNumber?: string;
}

export interface AdminNotification {
    id: string;
    userId: string;
    type: 'order' | 'customer' | 'security' | 'info' | 'payment';
    message: string;
    timestamp: string; // ISO String for dates
    isRead: boolean;
    link?: string; // Optional link to the relevant page (e.g., /admin/orders)
}

export interface PlatformIntegration {
    connected: boolean;
    appId?: string;
    accessToken?: string;
    pixelId?: string;
    catalogId?: string;
}

export interface MarketingIntegrationSettings {
    meta: PlatformIntegration;
    tiktok: PlatformIntegration;
    googleAds: PlatformIntegration;
    whatsApp: { connected: boolean }; // WhatsApp is simpler
}

export interface TrackingSettings {
    consentGiven: boolean | null; // null = not yet chosen
    metaPixelId?: string;
    tiktokPixelId?: string;
    gtmId?: string;
}

export interface AutomationSettings {
    abandonedCart: {
        enabled: boolean;
        template: string; // Simple text template for now
    },
    postPurchase: {
        enabled: boolean;
        template: string;
    }
}

// --- Trash Bin Types ---
export type DeletableItem = AdminProduct | AdminOrder | AdminCustomer | MarketingCampaign | AdminUser | ProductTypeOptions;
export type ItemType = 'product' | 'order' | 'customer' | 'campaign' | 'user' | 'customizationOption';

export interface TrashedItem {
    item: DeletableItem;
    itemType: ItemType;
    deletedAt: string; // ISO String
}

// --- Cart Types ---
export interface CartItem {
  id: string; // A unique ID for the cart item, e.g., `${productId}-${color}-${size}`
  productId: string;
  name: string;
  price: number;
  imageUrl: string;
  color: string;
  size: string;
  quantity: number;
}


// --- Updated Type for Fully Dynamic Data Context ---
export interface DataContextType {
    // Orders
    orders: AdminOrder[];
    addOrder: (order: Omit<AdminOrder, 'id' | 'orderNumber' | 'customerName'>) => string;
    updateOrder: (order: AdminOrder) => void;
    trashOrder: (orderId: string) => void;

    // Products
    products: AdminProduct[];
    addProduct: (product: Omit<AdminProduct, 'id'>) => void;
    updateProduct: (product: AdminProduct) => void;
    trashProduct: (productId: string) => void;
    
    // Customers
    customers: AdminCustomer[];
    addCustomer: (customer: Omit<AdminCustomer, 'id'>) => void;
    updateCustomer: (customer: AdminCustomer) => void;
    trashCustomer: (customerId: string) => void;

    // Marketing Campaigns
    campaigns: MarketingCampaign[];
    addCampaign: (campaign: Omit<MarketingCampaign, 'id'>) => void;
    updateCampaign: (campaign: MarketingCampaign) => void;
    trashCampaign: (campaignId: string) => void;

    // Marketing Integrations
    marketingIntegrations: MarketingIntegrationSettings;
    updateMarketingIntegration: (platform: keyof MarketingIntegrationSettings, settings: Partial<PlatformIntegration>) => void;

    // Analytics
    analyticsSessions: AnalyticsSession[];
    analyticsEvents: AnalyticsEvent[];
    addAnalyticsSession: (session: AnalyticsSession) => void;
    addAnalyticsEvent: (event: Omit<AnalyticsEvent, 'id'>) => void;
    updateSessionActivity: (sessionId: string) => void;
    startSession: () => void;
    logEvent: (name: 'page_view' | 'initiate_checkout' | 'purchase', payload?: Record<string, any>) => void;

    // Settings & Users
    settings: StoreSettings;
    updateSettings: (settings: StoreSettings) => void;
    users: AdminUser[];
    addUser: (user: Omit<AdminUser, 'id'>) => void;
    updateUser: (user: AdminUser) => void;
    trashUser: (userId: string) => void;

    // New Marketing Module State
    trackingSettings: TrackingSettings;
    updateTrackingSettings: (settings: Partial<TrackingSettings>) => void;
    automationSettings: AutomationSettings;
    updateAutomationSettings: (settings: Partial<AutomationSettings>) => void;

    // Customization Options
    customizationOptions: CustomizationOptions;
    addCustomizationOption: (option: Omit<ProductTypeOptions, 'id'>) => void;
    updateCustomizationOption: (option: ProductTypeOptions) => void;
    updateCustomizationOptions: (options: CustomizationOptions) => void;
    trashCustomizationOption: (optionId: string) => void;

    // Notifications
    notifications: AdminNotification[];
    addAdminNotification: (notification: Omit<AdminNotification, 'id' | 'userId'>) => void;
    markNotificationAsRead: (notificationId: string) => void;
    markAllNotificationsAsRead: (userId: string) => void;

    // Trash Bin
    trash: TrashedItem[];
    restoreItem: (item: DeletableItem, itemType: ItemType) => void;
    deletePermanently: (itemId: string, itemType: ItemType) => void;

    // Cart
    cart: CartItem[];
    addToCart: (item: Omit<CartItem, 'id'>) => void;
    updateCartItemQuantity: (itemId: string, quantity: number) => void;
    removeFromCart: (itemId: string) => void;
    clearCart: () => void;
}

// --- Notification System Types ---
export interface Notification {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

export interface NotificationContextType {
  addNotification: (message: string, type: Notification['type']) => void;
}