export type CategoryId =
  | 'todos'
  | 'combos'
  | 'pastas'
  | 'lasagna-salsas'
  | 'tartas'
  | 'freezer'
  | 'humitas';

export type UnitType = 'box' | 'unit' | 'pack' | 'portion';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<CategoryId, 'todos'>;
  price: number;
  unitType: UnitType;
  unitLabel: string;
  defaultQty: number;
  minQty: number;
  step: number;
  quickQuantities?: number[];
  prepOptions: string[];
  description: string;
  packIncludes?: string[];
  image: string;
  badge?: string;
  isBestSeller?: boolean;
  isSeasonal?: boolean;
}

export interface CartItem {
  key: string;
  product: Product;
  quantity: number;
  prepOption: string;
  note: string;
}

export type FulfillmentMode = 'delivery' | 'retiro';

export type PaymentMethod =
  | 'Efectivo'
  | 'Transferencia / Mercado Pago'
  | 'Tarjeta de Débito / NFC';

export interface CheckoutForm {
  customerName: string;
  customerPhone: string;
  mode: FulfillmentMode;
  neighborhood: string;
  address: string;
  timeSlot: string;
  paymentMethod: PaymentMethod;
  cashAmount: string;
  extraNotes: string;
}

export interface CustomerReview {
  author: string;
  role: string;
  timeAgo: string;
  rating: number;
  text: string;
  highlight: string;
}
