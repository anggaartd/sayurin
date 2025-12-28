
export interface Product {
  id: string;
  name: string;
  category: 'Sayuran' | 'Buah' | 'Sembako' | 'Lauk Pauk' | 'Bumbu' | 'Paket Masak';
  price: number;
  image: string;
  description: string;
  unit: string;
  benefits?: string;
  isAvailable: boolean;
  isPromo?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  address: string;
  items: CartItem[];
  totalPrice: number;
  date: string;
  status: 'Menunggu Konfirmasi' | 'Diproses' | 'Selesai';
}

export type ViewState = 'home' | 'admin' | 'login';

export interface Testimonial {
  id: number;
  name: string;
  comment: string;
  rating: number;
  image: string;
}
