export interface OrderPayload {
  orderNumber: string;
  createdAt: string;
  customer: {
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    city: string;
    warehouse: string;
  };
  paymentMethod: string;
  items: {
    name: string;
    color?: string;
    storage?: string;
    quantity: number;
    price: number;
  }[];
  subtotal: number;
  delivery: number;
  total: number;
}

export function generateOrderNumber(): string {
  const digits = Math.floor(10000 + Math.random() * 89999);
  return `KUS-${digits}`;
}

const ORDER_STORAGE_KEY = 'kus_last_order';

export function saveLastOrder(order: OrderPayload) {
  try {
    window.localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
  } catch {
    // ignore
  }
}

export function readLastOrder(): OrderPayload | null {
  try {
    const raw = window.localStorage.getItem(ORDER_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as OrderPayload) : null;
  } catch {
    return null;
  }
}
