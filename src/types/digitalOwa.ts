export type Currency = 'USD' | 'EUR' | 'XOF' | 'XAF' | 'GBP';

export type ProductFormat = 'ZIP Archive' | 'PDF eBook' | 'Figma File' | 'Notion Template' | 'Video Course' | 'Audio / Sample Pack' | 'Source Code' | 'Plugin / Extension' | 'Preset / LUT';

export type ProductLicenseType = 'Personal' | 'Commercial' | 'Extended Commercial' | 'Single Site' | 'Unlimited Sites' | 'Open Source';

export interface ProductFile {
  id: string;
  name: string;
  sizeMb: number;
  format: string;
  downloadUrl: string;
  checksum: string;
  version: string;
  uploadedAt: string;
}

export interface ProductVersion {
  version: string;
  releaseDate: string;
  changelog: string[];
  fileSizeMb: number;
}

export interface ProductReview {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
}

export interface Product {
  id: string;
  slug: string;
  storeId: string;
  title: string;
  tagline: string;
  description: string;
  category: string;
  tags: string[];
  price: number;
  originalPrice?: number;
  currency: Currency;
  status: 'published' | 'draft' | 'archived';
  featured: boolean;
  coverImage: string;
  galleryImages: string[];
  format: ProductFormat;
  version: string;
  licenseType: ProductLicenseType;
  compatibility: string[];
  downloadLimit: number; // 0 for unlimited
  downloadExpiryDays: number; // 0 for unlimited
  files: ProductFile[];
  versions: ProductVersion[];
  reviews: ProductReview[];
  seoTitle?: string;
  seoDescription?: string;
  salesCount: number;
  revenue: number;
  rating: number;
  createdAt: string;
  updatedAt: string;
}

export interface StoreNavMenuItem {
  id: string;
  label: string;
  path: string;
}

export interface StoreThemeSettings {
  primaryColor: string;
  accentColor: string;
  bannerStyle: 'gradient' | 'minimal' | 'cover';
  heroHeadline: string;
  heroSubheadline: string;
  announcementText?: string;
  showReviews: boolean;
  showDownloadsCounter: boolean;
  logoText: string;
  badgeText: string;
}

export interface Store {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  ownerEmail: string;
  avatarUrl: string;
  bannerUrl: string;
  theme: StoreThemeSettings;
  navItems: StoreNavMenuItem[];
  aboutContent: string;
  faqs: { question: string; answer: string }[];
  contactEmail: string;
  socials: {
    twitter?: string;
    github?: string;
    dribbble?: string;
    youtube?: string;
    discord?: string;
  };
  supportedCurrencies: Currency[];
  defaultCurrency: Currency;
  isPublished: boolean;
  createdAt: string;
}

export interface CartItem {
  productId: string;
  storeId: string;
  product: Product;
  quantity: number;
  selectedLicense: ProductLicenseType;
}

export type PaymentMethodType = 
  | 'card'
  | 'paypal'
  | 'mtn_momo'
  | 'moov_money'
  | 'orange_money'
  | 'airtel_money'
  | 'digital_owa_wallet';

export type PaymentStatus = 
  | 'SUCCESS'
  | 'FAILED'
  | 'DECLINED'
  | 'INSUFFICIENT_FUNDS'
  | 'PENDING'
  | 'TIMEOUT'
  | 'CANCELLED'
  | 'REFUNDED';

export interface LicenseKey {
  id: string;
  key: string;
  productId: string;
  productTitle: string;
  orderId: string;
  customerEmail: string;
  type: ProductLicenseType;
  maxActivations: number;
  activationsCount: number;
  status: 'active' | 'revoked' | 'expired';
  issuedAt: string;
  expiresAt?: string;
}

export interface OrderItem {
  productId: string;
  productTitle: string;
  format: ProductFormat;
  price: number;
  licenseType: ProductLicenseType;
  coverImage: string;
  licenseKey: string;
  downloadUrl: string;
  downloadCount: number;
  downloadLimit: number;
  expiresAt?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  storeId: string;
  customerName: string;
  customerEmail: string;
  customerCountry: string;
  items: OrderItem[];
  subtotal: number;
  discountAmount: number;
  appliedCoupon?: string;
  total: number;
  currency: Currency;
  paymentMethod: PaymentMethodType;
  paymentStatus: PaymentStatus;
  idempotencyKey: string;
  isRefunded: boolean;
  refundReason?: string;
  refundedAt?: string;
  timeline: {
    timestamp: string;
    title: string;
    description: string;
  }[];
  createdAt: string;
}

export interface Customer {
  id: string;
  email: string;
  name: string;
  country: string;
  avatarUrl: string;
  totalOrders: number;
  totalSpent: number;
  currency: Currency;
  segment: 'VIP' | 'Regular' | 'New' | 'At Risk';
  firstSeen: string;
  lastActive: string;
  orders: string[]; // order IDs
}

export interface WalletTransaction {
  id: string;
  type: 'sale' | 'payout' | 'deposit' | 'refund' | 'fee';
  amount: number;
  currency: Currency;
  status: 'COMPLETED' | 'PENDING' | 'FAILED';
  description: string;
  referenceId: string;
  date: string;
  balanceAfter: number;
}

export interface Wallet {
  balance: number;
  pendingBalance: number;
  currency: Currency;
  totalPayouts: number;
  totalEarned: number;
  transactions: WalletTransaction[];
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minPurchase?: number;
  maxUses?: number;
  usedCount: number;
  isActive: boolean;
  expiresAt?: string;
}

export interface AffiliateCampaign {
  id: string;
  name: string;
  code: string;
  commissionRate: number; // percentage e.g. 20
  clicks: number;
  conversions: number;
  totalRevenue: number;
  commissionEarned: number;
  status: 'active' | 'paused';
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: 'seller' | 'customer';
  storeId?: string;
  avatarUrl: string;
  country: string;
  bio?: string;
  twoFactorEnabled: boolean;
  notificationsEnabled: boolean;
  createdAt: string;
}