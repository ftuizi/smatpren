export type PaymentMethodId = 'qris' | 'pulsa';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'expired';
export type PurchaseStatus = 'success' | 'failed';

export interface ApiConfig {
  brandName: string;
  version: string;
  demo: boolean;
}

export interface SessionView {
  loggedIn: boolean;
  mdn: string | null;
  email: string | null;
  sessionExp: string | null;
  demo: boolean;
}

export interface OtpRequestView {
  sent: true;
  expiresIn: number;
  demoOtp?: string;
}

export interface AccountView {
  mdn: string;
  status: string;
  statusLabel: string;
  activeSince: string | null;
  validUntil: string | null;
  offerName: string | null;
  balance: number;
  balanceLabel: string;
  balanceField: string;
  canPurchaseWithBalance: boolean;
  locationName: string | null;
  isDemo: boolean;
}

export interface ActivePlanPackageView {
  code: string;
  name: string;
  expires: string | null;
  expiresLabel: string | null;
}

export interface ActivePlanBenefitView {
  label: string;
  amount: string;
  expires: string | null;
  type: string;
}

export interface ActivePlanView {
  packages: ActivePlanPackageView[];
  benefits: ActivePlanBenefitView[];
  demo: boolean;
}

export interface BenefitView {
  label: string;
  value: string;
}

export interface PackageView {
  code: string;
  name: string;
  category: string;
  subcategory: string;
  price: number;
  priceLabel: string;
  validity: string;
  quota: string;
  description: string;
  benefits: BenefitView[];
  recurring: boolean;
  productType: string;
  tncUrl: string | null;
}

export interface CatalogView {
  packages: PackageView[];
  categories: string[];
  generatedAt: string;
}

export interface BalanceView {
  amount: number;
  label: string;
  canAfford: boolean;
  field: string;
}

export interface PaymentMethodView {
  id: PaymentMethodId;
  label: string;
  description: string;
  enabled: boolean;
  reason: string | null;
  balance: number | null;
  minPrice: number | null;
  maxPrice: number | null;
}

export interface QuoteView {
  package: PackageView;
  total: number;
  totalLabel: string;
  balance: BalanceView;
  methods: PaymentMethodView[];
  demo: boolean;
}

export interface QrisOrderView {
  reference: string;
  status: PaymentStatus;
  method: 'QRIS';
  total: number;
  totalLabel: string;
  qrImage: string | null;
  redirectUrl: string | null;
  expiresAt: string | null;
  demo: boolean;
  message: string | null;
  raw?: unknown;
}

export interface PaymentStatusView {
  reference: string;
  status: PaymentStatus;
  message: string | null;
  demo: boolean;
  raw?: unknown;
}

export interface PulsaResultView {
  status: PurchaseStatus;
  reference: string;
  message: string;
  remainingBalance: number | null;
  demo: boolean;
  raw?: unknown;
}

export interface HistoryItem {
  id: string;
  title: string;
  subtitle: string;
  date: string | null;
  amount: number | null;
  amountLabel: string;
  status: 'success' | 'pending' | 'failed' | 'unknown';
  type: string;
}

export interface HistoryView {
  items: HistoryItem[];
  demo: boolean;
}

export interface SkuView {
  code: string;
  name: string;
  category: string;
  subcategory: string;
  price: number;
  priceLabel: string;
  validity: string;
  quota: string;
  packType: string;
  addon: boolean;
  recurring: boolean;
  purchaseModes: string;
  hot: boolean;
  hotRank: number;
}

export interface SkuInput {
  code: string;
  name: string;
  category: string;
  subcategory: string;
  price: number;
  validity: string;
  quota: string;
  packType: string;
  addon: boolean;
  recurring: boolean;
  purchaseModes: string;
}

export interface SkuPageView {
  items: SkuView[];
  total: number;
  allTotal: number;
  page: number;
  pageSize: number;
  totalPages: number;
  categories: string[];
}

export interface HotSkuView {
  items: SkuView[];
}

export interface AdminSessionView {
  authenticated: boolean;
  configured: boolean;
  demo: boolean;
  demoPassword: string | null;
}

export interface ApiErrorPayload {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}
