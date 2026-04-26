export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  category: string;
  image_url: string;
  created_at: string;
  updated_at: string;
}

export interface CartItem {
  product: Product;
  qty: number;
}

export type Category = 'All' | 'Electronics' | 'Clothing' | 'Food & Drink' | 'Books' | 'Home & Garden';

export interface ProductFormData {
  name: string;
  description: string;
  price: string;
  quantity: string;
  category: string;
  image_url: string;
}
