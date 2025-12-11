// API Types for UName ERP Backend Integration

// Authentication Types
export interface AuthResponse {
  accessToken: string
  refreshToken: string
  user: User
}

export interface LoginCredentials {
  username: string
  password: string
}

export interface RegisterData {
  email: string
  password: string
  name: string
  role?: string
}

// Server DTO Types
export interface CreateCustomerDto {
  name: string
  email?: string
  phone?: string
  address?: Address
  taxId?: string
  creditLimit?: number
}

export interface CreateOrderDto {
  customerId?: string
  items: OrderItemDto[]
  paymentMethodId?: string
  notes?: string
  autoComplete?: boolean
}

export interface OrderItemDto {
  productId: string
  quantity: number
  unitPrice: number
  discount?: number
}

export interface QueryProductDto {
  page?: number
  limit?: number
  search?: string
  categoryId?: string
  barcode?: string
}

export interface SmartSearchProductDto {
  keyword: string
  page?: number
  limit?: number
  minSimilarity?: number
}

export interface QueryOrderDto {
  page?: number
  limit?: number
  status?: string
  customerId?: string
  startDate?: string
  endDate?: string
}

// User Types
export interface User {
  id: string
  email: string
  name: string
  role: string
  permissions?: Permission[]
  isActive: boolean
  createdAt: string
  updatedAt: string
  lastLoginAt?: string
}

// Permission Types
export interface Permission {
  id: string
  name: string
  description: string
  module: string
  action: string
}

export interface Role {
  id: string
  name: string
  description: string
  permissions: Permission[]
}

// Product Types
export interface Product {
  id: string
  name: string
  sku: string
  description?: string
  category: ProductCategory
  barcode?: string
  images: string[]
  prices: ProductPrices
  inventory: ProductInventory
  cost?: number
  status: 'active' | 'inactive' | 'discontinued'
  createdAt: string
  updatedAt: string
}

export interface ProductCategory {
  id: string
  name: string
  description?: string
  parentId?: string
  level: number
  isActive: boolean
}

export interface ProductPrices {
  retail: number
  wholesale: number
  box: number
  member: number
  currency: string
}

export interface ProductInventory {
  quantity: number
  reserved: number
  available: number
  lowStockThreshold: number
  reorderPoint: number
  location?: string
}

// Order Types
export interface Order {
  id: string
  orderNumber: string
  customer: Customer
  items: OrderItem[]
  status: OrderStatus
  subtotal: number
  tax: number
  total: number
  discount: number
  currency: string
  paymentMethod?: PaymentMethod
  paymentStatus: PaymentStatus
  notes?: string
  createdAt: string
  updatedAt: string
  settledAt?: string
}

export interface OrderItem {
  id: string
  product: Product
  quantity: number
  unitPrice: number
  totalPrice: number
  discount: number
}

export type OrderStatus = 
  | 'pending' 
  | 'confirmed' 
  | 'preparing' 
  | 'ready' 
  | 'completed' 
  | 'cancelled' 
  | 'refunded'

export type PaymentStatus = 
  | 'pending' 
  | 'paid' 
  | 'partial' 
  | 'refunded' 
  | 'failed'

export interface PaymentMethod {
  id: string
  name: string
  type: 'cash' | 'card' | 'transfer' | 'digital'
  isActive: boolean
}

// Customer Types
export interface Customer {
  id: string
  name: string
  email: string
  phone?: string
  address?: Address
  taxId?: string
  creditLimit?: number
  currentBalance?: number
  isActive: boolean
  createdAt: string
  updatedAt: string
  lastPurchaseAt?: string
  totalPurchases?: number
}

export interface Address {
  street: string
  city: string
  state?: string
  postalCode?: string
  country: string
}

// Currency Types
export interface Currency {
  id: string
  code: string
  name: string
  symbol: string
  flag: string
  isDefault: boolean
  isActive: boolean
}

export interface ExchangeRate {
  id: string
  fromCurrency: string
  toCurrency: string
  rate: number
  date: string
}

// Purchase Types
export interface Purchase {
  id: string
  purchaseNumber: string
  supplier: Supplier
  items: PurchaseItem[]
  status: PurchaseStatus
  subtotal: number
  tax: number
  total: number
  currency: string
  notes?: string
  createdAt: string
  updatedAt: string
  receivedAt?: string
}

export interface Supplier {
  id: string
  name: string
  email: string
  phone?: string
  address?: Address
  taxId?: string
  contactPerson?: string
  notes?: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface PurchaseItem {
  id: string
  product: Product
  quantity: number
  unitPrice: number
  totalPrice: number
  receivedQuantity: number
}

export type PurchaseStatus = 
  | 'pending' 
  | 'ordered' 
  | 'partial_received' 
  | 'received' 
  | 'cancelled'

// Device Types
export interface Device {
  id: string
  name: string
  type: string
  serialNumber?: string
  location?: string
  status: DeviceStatus
  lastSeen: string
  ipAddress?: string
  permissions: string[]
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export type DeviceStatus = 
  | 'online' 
  | 'offline' 
  | 'maintenance' 
  | 'error'

// Log Types
export interface Log {
  id: string
  level: LogLevel
  message: string
  module: string
  action: string
  userId?: string
  customerId?: string
  metadata?: Record<string, any>
  ip?: string
  userAgent?: string
  createdAt: string
}

export type LogLevel = 
  | 'debug' 
  | 'info' 
  | 'warn' 
  | 'error' 
  | 'fatal'

// Settings Types
export interface Settings {
  id: string
  key: string
  value: any
  description?: string
  type: 'string' | 'number' | 'boolean' | 'object'
  category: string
  isPublic: boolean
}

export interface CompanySettings {
  companyName: string
  taxId: string
  address: string[]
  phone?: string
  email?: string
  website?: string
  logo?: string
}

export interface SystemSettings {
  allowCrossCurrencyOrderModification: boolean
  reloadPriceOnOrderModification: boolean
  defaultCurrency: string
  taxRate: number
  lowStockAlertThreshold: number
  sessionTimeout: number
}

// Print/Export Types
export interface PrintTemplate {
  id: string
  name: string
  type: PrintType
  content: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export type PrintType = 
  | 'invoice' 
  | 'receipt' 
  | 'quotation' 
  | 'purchase_order' 
  | 'inventory_report' 
  | 'sales_report'

// Upload Types
export interface UploadedFile {
  id: string
  filename: string
  originalName: string
  mimeType: string
  size: number
  url: string
  type: string
  uploadedBy: string
  createdAt: string
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

export interface PaginatedResponse<T = any> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

// Dashboard Types
export interface DashboardStats {
  totalSales: number
  totalOrders: number
  totalCustomers: number
  totalProducts: number
  lowStockProducts: number
  pendingOrders: number
  todaySales: number
  monthSales: number
}

export interface RecentActivity {
  id: string
  type: 'order' | 'product' | 'customer' | 'user'
  action: string
  description: string
  userId: string
  userName: string
  createdAt: string
}

export interface TopProduct {
  id: string
  name: string
  sku: string
  totalSold: number
  revenue: number
  image?: string
}

// Filter/Search Types
export interface FilterParams {
  page?: number
  limit?: number
  search?: string
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
  startDate?: string
  endDate?: string
  status?: string
  category?: string
}

export interface ProductFilters extends FilterParams {
  category?: string
  minPrice?: number
  maxPrice?: number
  inStock?: boolean
  status?: string
}

export interface OrderFilters extends FilterParams {
  customerId?: string
  status?: OrderStatus
  paymentStatus?: PaymentStatus
  minTotal?: number
  maxTotal?: number
}

// Form Types
export interface ProductFormData {
  name: string
  sku: string
  description?: string
  categoryId: string
  barcode?: string
  retailPrice: number
  wholesalePrice: number
  boxPrice: number
  memberPrice: number
  cost?: number
  quantity: number
  lowStockThreshold: number
  reorderPoint: number
  location?: string
  images?: File[]
}

export interface CustomerFormData {
  name: string
  email: string
  phone?: string
  street: string
  city: string
  state?: string
  postalCode?: string
  country: string
  taxId?: string
  creditLimit?: number
}

export interface OrderFormData {
  customerId: string
  items: OrderItemFormData[]
  paymentMethodId?: string
  notes?: string
}

export interface OrderItemFormData {
  productId: string
  quantity: number
  unitPrice: number
  discount: number
}

// Error Types
export interface ApiError {
  message: string
  code?: string
  details?: any
  timestamp: string
}

// WebSocket Types (for real-time features)
export interface WebSocketMessage {
  type: string
  data: any
  timestamp: string
}

export interface StockUpdateMessage extends WebSocketMessage {
  type: 'stock_update'
  data: {
    productId: string
    oldQuantity: number
    newQuantity: number
    reason: string
  }
}

export interface OrderUpdateMessage extends WebSocketMessage {
  type: 'order_update'
  data: {
    orderId: string
    status: OrderStatus
    updatedBy: string
  }
}
