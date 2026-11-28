import type { CartLine } from "./cart";

export interface OrderItem {
  slug: string;
  name: string;
  price: number;
  qty: number;
  image: string;
}

export type OrderStatus = "received" | "preparing" | "onway" | "delivered";

export interface Order {
  code: string;
  name: string;
  phone: string;
  city: string;
  address: string;
  notes: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  date: string;
  status: OrderStatus;
}

const STORAGE_KEY = "flower-orders";

export const STATUS_LABELS: Record<OrderStatus, string> = {
  received: "تم استلام الطلب",
  preparing: "قيد التجهيز",
  onway: "في الطريق إليك",
  delivered: "تم التوصيل",
};

export function generateOrderCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const pick = (n: number) =>
    Array.from({ length: n }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  return `F-${pick(4)}-${pick(4)}`;
}

export function loadOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Order[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveOrder(order: Order): void {
  const orders = loadOrders();
  orders.unshift(order);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // storage full or unavailable
  }
}

export function findOrder(code: string): Order | undefined {
  const normalized = code.trim().toUpperCase();
  return loadOrders().find((o) => o.code.toUpperCase() === normalized);
}

export function linesToItems(lines: CartLine[]): OrderItem[] {
  return lines.map((l) => ({
    slug: l.product.slug,
    name: l.product.name,
    price: l.product.price,
    qty: l.qty,
    image: l.product.image,
  }));
}
