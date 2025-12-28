
import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import Cart from './components/Cart';
import AdminDashboard from './components/AdminDashboard';
import ProductModal from './components/ProductModal';
import Login from './components/Login';
import { Product, CartItem, ViewState } from './types';
import { CATEGORIES, SHOP_ADDRESS, WA_NUMBER, TESTIMONIALS, MAPS_URL } from './constants';
import { useProducts } from './hooks/useProducts';
import { useOrders } from './hooks/useOrders';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('home');
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('sayurin_admin_session') === 'active';
  });
  
  // Use database hooks
  const { products, loading: productsLoading, addProduct, updateProduct, deleteProduct } = useProducts();
  const { orders, addOrder, clearAllOrders } = useOrders();
  
  // Cart state (still using localStorage for user session)
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('sayurin_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  
  // Save cart to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('sayurin_cart', JSON.stringify(cart));
    localStorage.setItem('sayurin_admin_session', isAdminLoggedIn ? 'active' : 'inactive');
  }, [cart, isAdminLoggedIn]);

  // Testimonial Auto-slide logic
  useEffect(() => {
    const interval = setInterval(() => {
      setTestimonialIdx(prev => (prev + 1) % Math.ceil(TESTIMONIALS.length / 3));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesCategory = activeCategory === 'Semua' || p.category === activeCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, activeCategory, searchQuery]);

  const handleAdminLogin = () => {
    setIsAdminLoggedIn(true);
    setView('admin');
  };

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
    setView('home');
  };

  const addToCart = (product: Product) => {
    if (!product.isAvailable) return;
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // Handle checkout completion
  const handleCheckoutComplete = async (orderData: {
    customerName: string;
    address: string;
    items: CartItem[];
    totalPrice: number;
  }) => {
    try {
      await addOrder(orderData);
      // Clear cart after successful order
      setCart([]);
    } catch (error) {
      console.error('Failed to create order:', error);
      // You might want to show an error message to the user
    }
  };

  const renderContent = () => {
    if (view === 'login') return <Login onBack={() => setView('home')} onLoginSuccess={handleAdminLogin} />;
    
    if (view === 'admin' && isAdminLoggedIn) {
      return (
        <AdminDashboard 
          products={products} 
          orders={orders}
          onAddProduct={addProduct}
          onUpdateProduct={updateProduct}
          onDeleteProduct={deleteProduct}
          onLogout={handleLogout} 
          onClearOrders={clearAllOrders}
          loading={productsLoading}
        />
      );
    }

    return (
      <>
        {/* Promo Bar */}
        <div className="bg-emerald-900 text-white text-[10px] sm:text-xs font-bold py-2 px-4 text-center flex items-center justify-center gap-4">
           <span className="flex items-center gap-2"><i className="fas fa-truck-fast text-emerald-400"></i> GRATIS ONGKIR AREA JAKSEL</span>
           <span className="hidden sm:inline opacity-30">|</span>
           <span className="flex items-center gap-2"><i className="fas fa-clock text-emerald-400"></i> ORDER SEBELUM 08.00 DIKIRIM HARI INI</span>
        </div>

        <div className="max-w-7xl mx-auto p-4 sm:p-8">
          {/* Hero Section */}
          <header className="mb-12 relative overflow-hidden rounded-[3rem] bg-emerald-600 p-10 md:p-20 shadow-2xl shadow-emerald-100 flex items-center">
            <div className="relative z-10 max-w-2xl text-white">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur rounded-full text-[10px] font-black uppercase tracking-widest mb-8 border border-white/10">
                  <span className="w-2 h-2 bg-emerald-300 rounded-full"></span> Panen Setiap Pagi
                </div>
                <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">Dapur Segar <br/>Keluarga <br/>Pintar.</h1>
                <p className="text-emerald-50 text-xl mb-12 font-medium leading-relaxed max-w-md">Lengkap dari sayuran petik pagi, tahu tempe tradisional, hingga paket masak praktis.</p>
                
                <div className="flex bg-white rounded-2xl p-2.5 border border-white/20 shadow-2xl transition-all focus-within:ring-4 focus-within:ring-emerald-400/30 max-w-lg">
                  <input 
                    type="text" 
                    className="flex-1 bg-transparent border-none outline-none text-slate-800 placeholder:text-slate-400 px-4 py-2 font-bold" 
                    placeholder="Cari bahan masakan Anda..." 
                    value={searchQuery} 
                    onChange={(e) => setSearchQuery(e.target.value)} 
                  />
                  <button className="bg-emerald-500 text-white w-12 h-12 rounded-xl flex items-center justify-center shadow-lg hover:bg-emerald-600 transition-colors">
                    <i className="fas fa-search"></i>
                  </button>
                </div>
            </div>
            <div className="absolute right-[-5%] top-1/2 -translate-y-1/2 opacity-10 pointer-events-none hidden md:block">
               <i className="fas fa-carrot text-[25rem] -rotate-12"></i>
            </div>
            <div className="absolute right-[15%] bottom-[10%] opacity-10 pointer-events-none hidden md:block">
               <i className="fas fa-leaf text-[15rem] rotate-45"></i>
            </div>
          </header>

          {/* Product Section */}
          <section id="products" className="scroll-mt-24 mb-20 animate-in fade-in duration-700">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                  <h2 className="text-3xl font-black text-slate-800">Katalog Sayurin</h2>
                  <p className="text-slate-500 font-medium">Bahan pangan berkualitas untuk kesehatan keluarga.</p>
                </div>
                <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
                  {CATEGORIES.map(category => (
                    <button 
                      key={category} 
                      onClick={() => setActiveCategory(category)} 
                      className={`px-6 py-2.5 rounded-2xl font-bold whitespace-nowrap transition-all border ${activeCategory === category ? 'bg-emerald-500 text-white border-emerald-500 shadow-xl' : 'bg-white text-slate-500 border-slate-100 shadow-sm hover:border-emerald-200'}`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
              {productsLoading ? (
                // Loading skeleton
                [...Array(8)].map((_, i) => (
                  <div key={i} className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm animate-pulse">
                    <div className="aspect-square bg-slate-200"></div>
                    <div className="p-6 space-y-3">
                      <div className="h-4 bg-slate-200 rounded"></div>
                      <div className="h-3 bg-slate-200 rounded w-2/3"></div>
                      <div className="h-6 bg-slate-200 rounded w-1/2"></div>
                    </div>
                  </div>
                ))
              ) : (
                filteredProducts.map(product => (
                  <div key={product.id} className="group bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm hover:shadow-2xl transition-all cursor-pointer relative" onClick={() => setSelectedProduct(product)}>
                    <div className="aspect-square relative overflow-hidden">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur text-emerald-600 shadow-sm rounded-lg text-[8px] font-black uppercase tracking-widest">{product.category}</span>
                      {product.isPromo && <span className="absolute top-12 left-4 px-3 py-1 bg-orange-500 text-white shadow-lg rounded-lg text-[8px] font-black uppercase tracking-widest">Hemat</span>}
                    </div>
                    <div className="p-6">
                      <h3 className="font-bold text-slate-800 text-lg mb-1 truncate">{product.name}</h3>
                      <p className="text-[10px] text-emerald-500 font-black uppercase mb-4 tracking-widest">Kualitas Segar</p>
                      <div className="flex items-center justify-between">
                        <p className="font-black text-slate-800 text-xl">Rp {product.price.toLocaleString('id-ID')}<span className="text-[10px] text-slate-400 font-bold">/{product.unit}</span></p>
                        <button onClick={(e) => { e.stopPropagation(); addToCart(product); }} className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white transition-all shadow-sm active:scale-90"><i className="fas fa-plus"></i></button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* About Section */}
          <section id="about" className="scroll-mt-24 mb-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-white p-10 md:p-20 rounded-[3rem] border border-emerald-50 shadow-sm">
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=800&auto=format&fit=crop" alt="Petani Sayur" className="rounded-[3rem] shadow-2xl" />
              <div className="absolute -bottom-6 -left-6 bg-white p-8 rounded-3xl shadow-2xl border border-emerald-50">
                <p className="text-4xl font-black text-emerald-600">100%</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Lokal & Segar</p>
              </div>
            </div>
            <div className="space-y-8">
              <span className="text-xs font-black text-emerald-500 uppercase tracking-[0.2em] px-4 py-1.5 bg-emerald-50 rounded-full inline-block">Tentang Sayurin</span>
              <h2 className="text-4xl md:text-5xl font-black text-slate-800 leading-tight">Membawa Segarnya Pasar ke Depan Pintu Anda.</h2>
              <p className="text-slate-500 font-medium text-lg leading-relaxed">
                Sayurin lahir dari keinginan untuk membantu UMKM petani lokal dan mempermudah keluarga mendapatkan bahan pangan berkualitas tanpa harus keluar rumah.
              </p>
              <div className="space-y-6">
                {[
                  { icon: 'fa-leaf', title: 'Petik Pagi Hari', desc: 'Semua sayuran dipanen di pagi hari sebelum dikirim.' },
                  { icon: 'fa-shield-heart', title: 'Tanpa Pestisida Berlebih', desc: 'Kami mengkurasi produk dengan standar kebersihan tinggi.' },
                  { icon: 'fa-truck-ramp-box', title: 'Pengiriman Cepat', desc: 'Sistem pengiriman terjadwal agar kesegaran tetap terjaga.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-5 items-start">
                    <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0 text-xl shadow-sm"><i className={`fas ${item.icon}`}></i></div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-lg">{item.title}</h4>
                      <p className="text-slate-500 font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Sliding Testimonials Section */}
          <section className="mb-20 overflow-hidden px-2">
            <div className="text-center mb-16">
               <span className="text-xs font-black text-emerald-500 uppercase tracking-[0.2em] px-4 py-1.5 bg-emerald-50 rounded-full inline-block mb-4">Ulasan Pelanggan</span>
               <h2 className="text-4xl font-black text-slate-800">Apa Kata Mereka?</h2>
            </div>
            
            <div className="relative">
              <div 
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${testimonialIdx * 100}%)` }}
              >
                {[...Array(Math.ceil(TESTIMONIALS.length / 3))].map((_, slideIdx) => (
                  <div key={slideIdx} className="w-full flex-shrink-0 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {TESTIMONIALS.slice(slideIdx * 3, (slideIdx * 3) + 3).map(t => (
                      <div key={t.id} className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all h-full flex flex-col justify-between group">
                        <div>
                          <div className="flex text-orange-400 text-xs mb-6">
                            {[...Array(t.rating)].map((_, i) => <i key={i} className="fas fa-star"></i>)}
                          </div>
                          <p className="text-slate-600 font-medium italic mb-8 leading-relaxed text-lg">"{t.comment}"</p>
                        </div>
                        <div className="flex items-center gap-4 pt-6 border-t border-slate-50">
                          <img src={t.image} alt={t.name} className="w-12 h-12 rounded-2xl object-cover shadow-md group-hover:scale-110 transition-transform" />
                          <div>
                            <p className="font-black text-slate-800">{t.name}</p>
                            <p className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">Pelanggan Setia</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              
              <div className="flex justify-center gap-3 mt-12">
                {[...Array(Math.ceil(TESTIMONIALS.length / 3))].map((_, i) => (
                  <button 
                    key={i} 
                    onClick={() => setTestimonialIdx(i)}
                    className={`h-2 transition-all rounded-full ${testimonialIdx === i ? 'w-8 bg-emerald-500' : 'w-2 bg-slate-200 hover:bg-emerald-200'}`}
                  />
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Enhanced Footer Section */}
        <footer className="bg-slate-900 text-white pt-24 pb-12">
          <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-16 mb-24">
            {/* Column 1: Brand & Mission */}
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg shadow-emerald-500/20 leaf-sway">
                  <i className="fas fa-leaf"></i>
                </div>
                <span className="text-3xl font-black tracking-tight">Sayurin</span>
              </div>
              <p className="text-slate-400 font-medium leading-relaxed">
                Platform UMKM yang menghubungkan petani lokal dengan keluarga Indonesia. Segar dari kebun, langsung ke dapur Anda.
              </p>
              
              {/* Key Features */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <i className="fas fa-check-circle text-emerald-400 text-xs"></i>
                  <span className="text-slate-300">Petik Pagi, Kirim Hari Ini</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <i className="fas fa-check-circle text-emerald-400 text-xs"></i>
                  <span className="text-slate-300">Gratis Ongkir Area Jaksel</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <i className="fas fa-check-circle text-emerald-400 text-xs"></i>
                  <span className="text-slate-300">Paket Masak Praktis</span>
                </div>
              </div>

              {/* Social Media */}
              <div>
                <p className="text-slate-400 font-bold text-sm mb-4">Ikuti Kami</p>
                <div className="flex gap-3">
                  <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center hover:bg-green-600 transition-all text-slate-400 hover:text-white group">
                    <i className="fab fa-whatsapp text-lg group-hover:scale-110 transition-transform"></i>
                  </a>
                  <a href="#" className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center hover:bg-pink-600 transition-all text-slate-400 hover:text-white group">
                    <i className="fab fa-instagram text-lg group-hover:scale-110 transition-transform"></i>
                  </a>
                  <a href="#" className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center hover:bg-blue-600 transition-all text-slate-400 hover:text-white group">
                    <i className="fab fa-facebook text-lg group-hover:scale-110 transition-transform"></i>
                  </a>
                  <a href="#" className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center hover:bg-black transition-all text-slate-400 hover:text-white group">
                    <i className="fab fa-tiktok text-lg group-hover:scale-110 transition-transform"></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Column 2: Kategori Produk */}
            <div>
              <h4 className="font-bold text-xl mb-8 border-l-4 border-emerald-500 pl-4">Kategori Produk</h4>
              <ul className="space-y-4 text-slate-400 font-medium">
                <li><a href="#products" className="hover:text-emerald-400 transition-colors flex items-center gap-2"><i className="fas fa-carrot text-emerald-500 text-xs"></i> Sayuran Segar</a></li>
                <li><a href="#products" className="hover:text-emerald-400 transition-colors flex items-center gap-2"><i className="fas fa-apple-alt text-emerald-500 text-xs"></i> Buah-buahan</a></li>
                <li><a href="#products" className="hover:text-emerald-400 transition-colors flex items-center gap-2"><i className="fas fa-drumstick-bite text-emerald-500 text-xs"></i> Lauk Pauk</a></li>
                <li><a href="#products" className="hover:text-emerald-400 transition-colors flex items-center gap-2"><i className="fas fa-seedling text-emerald-500 text-xs"></i> Bumbu Dapur</a></li>
                <li><a href="#products" className="hover:text-emerald-400 transition-colors flex items-center gap-2"><i className="fas fa-box text-emerald-500 text-xs"></i> Sembako</a></li>
                <li><a href="#products" className="hover:text-emerald-400 transition-colors flex items-center gap-2"><i className="fas fa-utensils text-emerald-500 text-xs"></i> Paket Masak</a></li>
              </ul>
              
              <div className="mt-8 p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50">
                <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-2">Promo Hari Ini</p>
                <p className="text-slate-300 text-sm font-medium">Paket Sayur Sop & Lodeh dengan harga spesial!</p>
              </div>
            </div>

            {/* Column 3: Layanan & Bantuan */}
            <div>
              <h4 className="font-bold text-xl mb-8 border-l-4 border-emerald-500 pl-4">Layanan Kami</h4>
              <ul className="space-y-4 text-slate-400 font-medium">
                <li><a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-emerald-400 transition-colors flex items-center gap-2"><i className="fas fa-home text-xs"></i> Beranda</a></li>
                <li><a href="#about" className="hover:text-emerald-400 transition-colors flex items-center gap-2"><i className="fas fa-info-circle text-xs"></i> Tentang Kami</a></li>
                <li><a href={`https://wa.me/${WA_NUMBER}?text=Halo Sayurin, saya butuh bantuan`} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors flex items-center gap-2"><i className="fas fa-headset text-xs"></i> Customer Service</a></li>
                <li><a href={`https://wa.me/${WA_NUMBER}?text=Saya ingin tanya cara pemesanan`} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors flex items-center gap-2"><i className="fas fa-question-circle text-xs"></i> Cara Pesan</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setView('login'); }} className="hover:text-emerald-400 transition-colors flex items-center gap-2"><i className="fas fa-user-shield text-xs"></i> Admin Login</a></li>
              </ul>

              <div className="mt-8 p-4 bg-emerald-900/30 rounded-2xl border border-emerald-700/30">
                <div className="flex items-center gap-3 mb-2">
                  <i className="fas fa-truck-fast text-emerald-400"></i>
                  <p className="text-sm font-bold text-emerald-300">Pengiriman Cepat</p>
                </div>
                <p className="text-xs text-slate-400">Order sebelum jam 8 pagi, dikirim hari yang sama!</p>
              </div>
            </div>

            {/* Column 4: Kontak & Jam Operasional */}
            <div>
              <h4 className="font-bold text-xl mb-8 border-l-4 border-emerald-500 pl-4">Hubungi Kami</h4>
              
              {/* Contact Info */}
              <div className="space-y-4 mb-8">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center text-emerald-500 flex-shrink-0">
                    <i className="fas fa-location-dot"></i>
                  </div>
                  <div>
                    <p className="text-slate-300 font-medium text-sm">{SHOP_ADDRESS}</p>
                    <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="text-emerald-400 text-xs hover:underline">Lihat di Maps</a>
                  </div>
                </div>
                
                <div className="flex gap-4 items-center">
                  <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center text-emerald-500 flex-shrink-0">
                    <i className="fab fa-whatsapp"></i>
                  </div>
                  <div>
                    <p className="text-slate-300 font-medium text-sm">+{WA_NUMBER}</p>
                    <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer" className="text-emerald-400 text-xs hover:underline">Chat Sekarang</a>
                  </div>
                </div>
                
                <div className="flex gap-4 items-center">
                  <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center text-emerald-500 flex-shrink-0">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div>
                    <p className="text-slate-300 font-medium text-sm">halo@sayurin.com</p>
                    <p className="text-slate-500 text-xs">Respon dalam 1 jam</p>
                  </div>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="bg-slate-800/50 p-6 rounded-3xl border border-slate-700/50">
                <h5 className="font-bold text-emerald-400 text-sm mb-4 flex items-center gap-2">
                  <i className="fas fa-clock"></i>
                  Jam Operasional
                </h5>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">Senin - Jumat</span>
                    <span className="text-emerald-400 text-sm font-bold">06:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">Sabtu - Minggu</span>
                    <span className="text-emerald-400 text-sm font-bold">06:00 - 15:00</span>
                  </div>
                  <div className="pt-3 border-t border-slate-700">
                    <p className="text-xs text-slate-500 italic">💡 Order sebelum 08:00 = kirim hari ini</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="max-w-7xl mx-auto px-8 pt-10 border-t border-slate-800">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex flex-col items-center md:items-start gap-2">
                <p className="text-slate-500 font-bold text-sm">© 2024 Sayurin - Platform UMKM Indonesia</p>
                <p className="text-slate-600 text-xs">Menghubungkan Petani Lokal dengan Keluarga Indonesia</p>
              </div>
              
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="flex gap-6 text-xs text-slate-500">
                  <a href="#" className="hover:text-emerald-400 transition-colors">Kebijakan Privasi</a>
                  <a href="#" className="hover:text-emerald-400 transition-colors">Syarat Layanan</a>
                  <a href={`https://wa.me/${WA_NUMBER}?text=Saya butuh bantuan`} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">Bantuan</a>
                </div>
                
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <i className="fas fa-heart text-red-400"></i>
                  <span>Dibuat dengan cinta untuk UMKM Indonesia</span>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </>
    );
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-emerald-100 selection:text-emerald-900 bg-slate-50/50">
      <Header 
        view={view} setView={setView} 
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)} 
        onCartOpen={() => setIsCartOpen(true)}
        isAdmin={isAdminLoggedIn}
        onLogout={handleLogout}
      />
      <main className="flex-1">{renderContent()}</main>
      <Cart 
        items={cart} isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} 
        onUpdateQuantity={(id, delta) => setCart(cart.map(i => i.id === id ? {...i, quantity: Math.max(1, i.quantity + delta)} : i))} 
        onRemove={(id) => setCart(cart.filter(i => i.id !== id))} 
        onCheckoutComplete={handleCheckoutComplete}
      />
      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} isOpen={!!selectedProduct} onClose={() => setSelectedProduct(null)} 
          onAddToCart={addToCart}
        />
      )}
    </div>
  );
};

export default App;
