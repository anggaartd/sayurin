
import { Product, Testimonial } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Bayam Hijau Segar',
    category: 'Sayuran',
    price: 3500,
    unit: 'ikat',
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=800&auto=format&fit=crop',
    description: 'Bayam petik pagi hari, bebas pestisida berlebih.',
    isAvailable: true
  },
  {
    id: 'p1',
    name: 'Paket Sayur Sop Lengkap',
    category: 'Paket Masak',
    price: 12000,
    unit: 'paket',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=800&auto=format&fit=crop',
    description: 'Isi: Wortel, Kentang, Buncis, Seledri, Daun Bawang, dan Kol. Cukup untuk 3-4 porsi.',
    isAvailable: true,
    isPromo: true
  },
  {
    id: '2',
    name: 'Tahu Putih Sutra',
    category: 'Lauk Pauk',
    price: 5000,
    unit: 'bungkus',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop',
    description: 'Tahu lembut isi 10 kotak kecil, cocok untuk digoreng atau sup.',
    isAvailable: true
  },
  {
    id: '3',
    name: 'Tempe Papan Organik',
    category: 'Lauk Pauk',
    price: 4500,
    unit: 'papan',
    image: 'https://images.unsplash.com/photo-1620706857370-e1b977f7f13d?q=80&w=800&auto=format&fit=crop',
    description: 'Tempe kedelai lokal pilihan dengan fermentasi sempurna.',
    isAvailable: true
  },
  {
    id: 'p2',
    name: 'Paket Lodeh Mantap',
    category: 'Paket Masak',
    price: 15000,
    unit: 'paket',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop',
    description: 'Isi: Terong, Labu Siam, Kacang Panjang, Jagung, Daun Melinjo, dan Bumbu Lodeh Instan.',
    isAvailable: true,
    isPromo: true
  },
  {
    id: '4',
    name: 'Beras Pandan Wangi',
    category: 'Sembako',
    price: 15000,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=800&auto=format&fit=crop',
    description: 'Beras pulen harum alami tanpa pemutih.',
    isAvailable: true
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Ibu Siti",
    comment: "Sayurnya beneran seger banget, pas sampe rumah masih berembun. Langganan deh!",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=siti"
  },
  {
    id: 2,
    name: "Pak Budi",
    comment: "Paket sopnya praktis banget. Gak perlu mikir belanja apa aja, udah lengkap bumbunya.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=budi"
  },
  {
    id: 3,
    name: "Mbak Maya",
    comment: "Pengiriman cepat dan respon WA sangat ramah. Rekomendasi buat ibu-ibu sibuk.",
    rating: 4,
    image: "https://i.pravatar.cc/150?u=maya"
  },
  {
    id: 4,
    name: "Ibu Ratna",
    comment: "Tahu tempenya kualitas premium. Gak gampang hancur pas dimasak.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=ratna"
  },
  {
    id: 5,
    name: "Mas Doni",
    comment: "Beras pandan wanginya beneran pulen dan wangi. Keluarga di rumah jadi lahap makannya.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=doni"
  },
  {
    id: 6,
    name: "Mbak Siska",
    comment: "Sangat membantu buat saya yang gak sempat ke pasar pagi-pagi. Kualitas tetap no. 1!",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=siska"
  }
];

export const CATEGORIES = ['Semua', 'Sayuran', 'Paket Masak', 'Buah', 'Sembako', 'Lauk Pauk', 'Bumbu'];

export const WA_NUMBER = '628123456789';
export const SHOP_ADDRESS = "Jl. Segar Selalu No. 45, Jakarta Selatan";
export const MAPS_URL = "https://maps.google.com";
