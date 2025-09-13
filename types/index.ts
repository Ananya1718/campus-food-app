export type Role = "student" | "admin";

export type StoreName = "Food Court 1" | "Food Court 2";

export const STORES: { id: StoreName; label: string }[] = [
  { id: "Food Court 1", label: "Food Court 1" },
  { id: "Food Court 2", label: "Food Court 2" },
];

export interface User {
  id: string;
  name: string;
  email: string;
  password: string; // plain-text here for demo only (not for production)
  role: Role;
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  stores: string[]; // which stores carry this item (e.g. 'Food Court 1')
  nutrients?: string;
  category?: string;
  description?: string;
}

export interface CartItem {
  id: string; // menu item id
  name: string;
  price: number;
  qty: number;
}

export interface Order {
  id: string;
  studentName: string;
  items: CartItem[];
  store: string;
  token: string; // token printed/shown to student (includes name + 0001 + items)
  tokenId?: string; // padded numeric id like '0001'
  paymentStatus: "pending" | "paid" | "failed";
  createdAt: string;
  total?: number;
  notes?: Record<string, string>;
  time?: string | null;
}