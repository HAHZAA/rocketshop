import type { 
    AdminProduct, AdminCustomer, MarketingCampaign, StoreSettings, AdminUser, AdminOrder,
    CustomizationOptions, TrashedItem, ProductTypeOptions
} from '../types';

const API_BASE_URL = '/api';

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ message: `HTTP error! status: ${response.status}` }));
    throw new Error(errorData.details || errorData.message || 'An unknown API error occurred');
  }
  
  if (response.status === 204) {
    return null as T;
  }

  return response.json();
}

export const api = {
  // Products
  getProducts: () => request<AdminProduct[]>('/products'),
  createProduct: (product: Omit<AdminProduct, 'id'>) => request<AdminProduct>('/products', { method: 'POST', body: JSON.stringify(product) }),
  updateProduct: (product: AdminProduct) => request<AdminProduct>(`/products/${product.id}`, { method: 'PUT', body: JSON.stringify(product) }),
  deleteProduct: (productId: string) => request<void>(`/products/${productId}`, { method: 'DELETE' }),

  // Orders
  getOrders: () => request<AdminOrder[]>('/orders'),
  createOrder: (order: Omit<AdminOrder, 'id' | 'orderNumber' | 'customerName'>) => request<AdminOrder>('/orders', { method: 'POST', body: JSON.stringify(order) }),
  updateOrder: (order: AdminOrder) => request<AdminOrder>(`/orders/${order.id}`, { method: 'PUT', body: JSON.stringify(order) }),
  deleteOrder: (orderId: string) => request<void>(`/orders/${orderId}`, { method: 'DELETE' }),

  // Customers
  getCustomers: () => request<AdminCustomer[]>('/customers'),
  createCustomer: (customer: Omit<AdminCustomer, 'id'>) => request<AdminCustomer>('/customers', { method: 'POST', body: JSON.stringify(customer) }),
  updateCustomer: (customer: AdminCustomer) => request<AdminCustomer>(`/customers/${customer.id}`, { method: 'PUT', body: JSON.stringify(customer) }),
  deleteCustomer: (customerId: string) => request<void>(`/customers/${customerId}`, { method: 'DELETE' }),
  
  // Campaigns
  getCampaigns: () => request<MarketingCampaign[]>('/campaigns'),
  createCampaign: (campaign: Omit<MarketingCampaign, 'id'>) => request<MarketingCampaign>('/campaigns', { method: 'POST', body: JSON.stringify(campaign) }),
  updateCampaign: (campaign: MarketingCampaign) => request<MarketingCampaign>(`/campaigns/${campaign.id}`, { method: 'PUT', body: JSON.stringify(campaign) }),
  deleteCampaign: (campaignId: string) => request<void>(`/campaigns/${campaignId}`, { method: 'DELETE' }),
  
  // Users
  getUsers: () => request<AdminUser[]>('/users'),
  createUser: (user: Omit<AdminUser, 'id'>) => request<AdminUser>('/users', { method: 'POST', body: JSON.stringify(user) }),
  updateUser: (user: AdminUser) => request<AdminUser>(`/users/${user.id}`, { method: 'PUT', body: JSON.stringify(user) }),
  deleteUser: (userId: string) => request<void>(`/users/${userId}`, { method: 'DELETE' }),

  // Customization Options
  getCustomizationOptions: () => request<ProductTypeOptions[]>('/customization-options'),
  createCustomizationOption: (option: Omit<ProductTypeOptions, 'id'>) => request<ProductTypeOptions>('/customization-options', { method: 'POST', body: JSON.stringify(option) }),
  updateCustomizationOption: (option: ProductTypeOptions) => request<ProductTypeOptions>(`/customization-options/${option.id}`, { method: 'PUT', body: JSON.stringify(option) }),
  deleteCustomizationOption: (optionId: string) => request<void>(`/customization-options/${optionId}`, { method: 'DELETE' }),

  // Settings
  getSettings: () => request<StoreSettings>('/settings'),
  updateSettings: (settings: StoreSettings) => request<StoreSettings>('/settings', { method: 'PUT', body: JSON.stringify(settings) }),

  // Trash
  getTrash: () => request<TrashedItem[]>('/trash'),
  restoreItem: (itemId: string, itemType: string) => request<void>('/trash/restore', { method: 'PUT', body: JSON.stringify({ itemId, itemType }) }),
  deletePermanently: (itemId: string, itemType: string) => request<void>('/trash/permanently', { 
    method: 'DELETE', 
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ itemId, itemType }) 
  }),
};