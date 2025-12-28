
import React, { useState, useRef } from 'react';
import { Product, Order } from '../types';
import { CATEGORIES, WA_NUMBER } from '../constants';
import { useImageUpload } from '../hooks/useImageUpload';

interface AdminDashboardProps {
  products: Product[];
  orders: Order[];
  onAddProduct: (p: Omit<Product, 'id'>) => Promise<void>;
  onUpdateProduct: (id: string, p: Partial<Product>) => Promise<void>;
  onDeleteProduct: (id: string) => Promise<void>;
  onLogout: () => void;
  onClearOrders: () => Promise<void>;
  loading?: boolean;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ products, orders, onAddProduct, onUpdateProduct, onDeleteProduct, onLogout, onClearOrders, loading = false }) => {
  const [activeTab, setActiveTab] = useState<'inventory' | 'orders' | 'stats'>('inventory');
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    category: 'Sayuran',
    price: 0,
    unit: 'kg',
    description: '',
    image: 'https://picsum.photos/400/300',
    isAvailable: true,
    isPromo: false
  });
  const [imagePreview, setImagePreview] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { uploading, uploadImage, convertToBase64 } = useImageUpload();

  // Handle file upload and convert to base64 or upload to server
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      // Option 1: Upload to server (recommended for production)
      // const imageUrl = await uploadImage(file);
      // setFormData({...formData, image: imageUrl});
      
      // Option 2: Convert to base64 (current implementation for compatibility)
      const base64 = await convertToBase64(file);
      setImagePreview(base64);
      setFormData({...formData, image: base64});
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to process image');
    }
  };

  // Reset image to URL input
  const resetToUrlInput = () => {
    setImagePreview('');
    setFormData({...formData, image: 'https://picsum.photos/400/300'});
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      setIsSubmitting(true);
      console.log('📝 Form submitted with data:', formData);
      
      if (isEditing) {
        console.log('✏️ Updating product:', isEditing);
        await onUpdateProduct(isEditing, formData);
        setIsEditing(null);
      } else {
        console.log('➕ Adding new product');
        await onAddProduct(formData as Omit<Product, 'id'>);
      }
      
      console.log('✅ Product operation completed successfully');
      
      // Reset form
      setFormData({ 
        name: '', 
        category: 'Sayuran', 
        price: 0, 
        unit: 'kg', 
        description: '', 
        image: 'https://picsum.photos/400/300', 
        isAvailable: true, 
        isPromo: false 
      });
      setImagePreview('');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      console.error('❌ Error in handleSubmit:', error);
      alert(error instanceof Error ? error.message : 'Failed to save product');
    } finally {
      setIsSubmitting(false);
    }
  };

  const editProduct = (p: Product) => {
    setIsEditing(p.id);
    setFormData(p);
    // Check if image is base64 (uploaded) or URL
    if (p.image.startsWith('data:image/')) {
      setImagePreview(p.image);
    } else {
      setImagePreview('');
    }
  };

  const promoCount = products.filter(p => p.isPromo).length;
  const totalRevenue = orders.reduce((sum, order) => sum + order.totalPrice, 0);

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-32">
      {/* Header Admin */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 bg-emerald-500 rounded-3xl flex items-center justify-center text-white text-3xl shadow-xl shadow-emerald-100">
            <i className="fas fa-user-shield"></i>
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Admin Sayurin</h1>
            <p className="text-slate-400 font-bold text-sm flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></span>
              Sistem Aktif • {new Date().toLocaleDateString('id-ID')}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
           <button 
            onClick={onLogout}
            className="px-8 py-3.5 bg-red-50 text-red-600 rounded-2xl font-black hover:bg-red-500 hover:text-white transition-all active:scale-95 flex items-center gap-2 shadow-sm"
          >
            <i className="fas fa-sign-out-alt"></i>
            Keluar
          </button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex p-2 bg-slate-100 rounded-[2rem] w-fit shadow-inner">
         <button 
            onClick={() => setActiveTab('inventory')}
            className={`px-8 py-3 rounded-2xl font-black text-sm transition-all ${activeTab === 'inventory' ? 'bg-white text-emerald-600 shadow-lg' : 'text-slate-500 hover:text-slate-700'}`}
         >
            <i className="fas fa-box mr-2"></i>Inventori
         </button>
         <button 
            onClick={() => setActiveTab('orders')}
            className={`px-8 py-3 rounded-2xl font-black text-sm transition-all relative ${activeTab === 'orders' ? 'bg-white text-emerald-600 shadow-lg' : 'text-slate-500 hover:text-slate-700'}`}
         >
            <i className="fas fa-receipt mr-2"></i>Pesanan
            {orders.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full animate-bounce font-black border-2 border-white">
                {orders.length}
              </span>
            )}
         </button>
         <button 
            onClick={() => setActiveTab('stats')}
            className={`px-8 py-3 rounded-2xl font-black text-sm transition-all ${activeTab === 'stats' ? 'bg-white text-emerald-600 shadow-lg' : 'text-slate-500 hover:text-slate-700'}`}
         >
            <i className="fas fa-chart-line mr-2"></i>Statistik
         </button>
      </div>

      {activeTab === 'inventory' && (
        <div className="space-y-8 animate-in fade-in duration-300">
          <div className="bg-white rounded-[3rem] shadow-sm border border-slate-100 p-8 md:p-12">
            <h2 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
              <i className="fas fa-plus-circle text-emerald-500"></i>
              {isEditing ? 'Edit Produk Sayuran' : 'Tambah Produk Baru'}
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="space-y-2">
                <label className="text-sm font-black text-slate-600 ml-1">Nama Produk</label>
                <input required className="w-full px-5 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:border-emerald-500 focus:bg-white outline-none text-slate-800 font-bold placeholder:font-medium" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="Contoh: Bayam Hijau" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-black text-slate-600 ml-1">Kategori</label>
                <select className="w-full px-5 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:border-emerald-500 focus:bg-white outline-none text-slate-800 font-bold" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value as any})}>
                  {CATEGORIES.filter(c => c !== 'Semua').map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-black text-slate-600 ml-1">Satuan</label>
                <input required className="w-full px-5 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:border-emerald-500 focus:bg-white outline-none text-slate-800 font-bold" value={formData.unit} onChange={e => setFormData({...formData, unit: e.target.value})} placeholder="kg, ikat, bungkus" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-black text-slate-600 ml-1">Harga (Rp)</label>
                <input type="number" required className="w-full px-5 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:border-emerald-500 focus:bg-white outline-none text-slate-800 font-bold" value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-black text-slate-600 ml-1">Stok Tersedia?</label>
                <select className="w-full px-5 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:border-emerald-500 focus:bg-white outline-none text-slate-800 font-bold" value={formData.isAvailable ? 'true' : 'false'} onChange={e => setFormData({...formData, isAvailable: e.target.value === 'true'})}>
                  <option value="true">Tersedia</option>
                  <option value="false">Habis</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-black text-slate-600 ml-1">Promo Khusus?</label>
                <select className="w-full px-5 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:border-emerald-500 focus:bg-white outline-none text-slate-800 font-bold" value={formData.isPromo ? 'true' : 'false'} onChange={e => setFormData({...formData, isPromo: e.target.value === 'true'})}>
                  <option value="false">Normal</option>
                  <option value="true">Promo</option>
                </select>
              </div>
              <div className="space-y-2 md:col-span-3">
                <label className="text-sm font-black text-slate-600 ml-1">Gambar Produk</label>
                
                {/* Image Preview */}
                <div className="mb-4">
                  <div className="w-full max-w-md mx-auto">
                    <div className="aspect-square rounded-3xl overflow-hidden border-2 border-dashed border-slate-200 bg-slate-50 flex items-center justify-center relative group">
                      {imagePreview || (formData.image && !formData.image.includes('picsum.photos')) ? (
                        <div className="relative w-full h-full">
                          <img 
                            src={imagePreview || formData.image} 
                            alt="Preview" 
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <button
                              type="button"
                              onClick={resetToUrlInput}
                              className="px-4 py-2 bg-white text-slate-800 rounded-xl font-bold text-sm hover:bg-slate-100 transition-colors"
                            >
                              Ganti Gambar
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center p-8">
                          <i className="fas fa-image text-4xl text-slate-300 mb-4"></i>
                          <p className="text-slate-400 font-medium">Preview gambar akan muncul di sini</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Upload Options */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* File Upload */}
                  <div className="space-y-3">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Upload dari Perangkat</p>
                    <div className="relative">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        disabled={uploading}
                      />
                      <div className={`w-full px-5 py-4 rounded-2xl border-2 border-dashed transition-all text-center ${
                        uploading 
                          ? 'border-emerald-300 bg-emerald-50' 
                          : 'border-slate-200 bg-slate-50 hover:border-emerald-300 hover:bg-emerald-50'
                      }`}>
                        {uploading ? (
                          <div className="flex items-center justify-center gap-3">
                            <div className="w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                            <span className="text-emerald-600 font-bold">Mengupload...</span>
                          </div>
                        ) : (
                          <div className="flex items-center justify-center gap-3">
                            <i className="fas fa-cloud-upload-alt text-slate-400 text-xl"></i>
                            <span className="text-slate-600 font-bold">Pilih File Gambar</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-slate-400 font-medium">JPG, PNG, WebP • Maks 5MB</p>
                  </div>

                  {/* URL Input */}
                  <div className="space-y-3">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Atau Gunakan URL</p>
                    <input 
                      type="url"
                      className="w-full px-5 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:border-emerald-500 focus:bg-white outline-none text-slate-800 font-bold placeholder:font-medium" 
                      value={imagePreview ? '' : formData.image} 
                      onChange={e => {
                        setImagePreview('');
                        setFormData({...formData, image: e.target.value});
                      }}
                      placeholder="https://example.com/gambar.jpg"
                      disabled={!!imagePreview}
                    />
                    <p className="text-xs text-slate-400 font-medium">Link gambar dari internet</p>
                  </div>
                </div>
              </div>
              <div className="space-y-2 md:col-span-3">
                <label className="text-sm font-black text-slate-600 ml-1">Deskripsi Singkat</label>
                <textarea required className="w-full px-5 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:border-emerald-500 focus:bg-white outline-none text-slate-800 font-bold" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} rows={3} />
              </div>
              <div className="md:col-span-3 flex justify-end gap-4 pt-6">
                {isEditing && (
                  <button type="button" onClick={() => setIsEditing(null)} className="px-8 py-4 rounded-2xl font-black text-slate-600 bg-slate-100 hover:bg-slate-200 transition-all">Batal</button>
                )}
                <button type="submit" disabled={isSubmitting || uploading} className={`px-12 py-4 rounded-2xl font-black text-white transition-all active:scale-95 ${
                  isSubmitting || uploading 
                    ? 'bg-slate-400 cursor-not-allowed' 
                    : 'bg-emerald-500 hover:bg-emerald-600 shadow-xl shadow-emerald-100'
                }`}>
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Menyimpan...
                    </div>
                  ) : (
                    isEditing ? 'Simpan Perubahan' : 'Tambah Produk'
                  )}
                </button>
              </div>
            </form>
          </div>

          <div className="bg-white rounded-[3rem] shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
              <h2 className="text-2xl font-black text-slate-800 tracking-tight">Daftar Inventori</h2>
              <span className="text-xs font-black text-slate-500 bg-white px-4 py-2 rounded-full border border-slate-100 shadow-sm">
                {products.length} Item Terdaftar
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/10">
                    <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Produk</th>
                    <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Kategori</th>
                    <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Harga</th>
                    <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-[0.2em] text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {products.map(product => (
                    <tr key={product.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-5">
                          <img src={product.image} alt="" className="w-14 h-14 rounded-2xl object-cover shadow-md group-hover:scale-110 transition-transform" />
                          <div>
                            <p className="font-black text-slate-800">{product.name}</p>
                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.15em]">ID: {product.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span className="px-4 py-1.5 bg-emerald-50 text-emerald-600 text-[10px] font-black rounded-lg uppercase tracking-wider">
                          {product.category}
                        </span>
                      </td>
                      <td className="px-8 py-5">
                        <p className="font-black text-slate-800 text-lg">Rp {product.price.toLocaleString('id-ID')}</p>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">/{product.unit}</p>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <div className="flex items-center justify-end gap-3">
                          <button onClick={() => editProduct(product)} className="w-11 h-11 flex items-center justify-center text-slate-400 hover:bg-emerald-50 hover:text-emerald-500 rounded-2xl transition-all shadow-sm bg-white border border-slate-100">
                            <i className="fas fa-edit"></i>
                          </button>
                          <button onClick={() => onDeleteProduct(product.id)} className="w-11 h-11 flex items-center justify-center text-slate-400 hover:bg-red-50 hover:text-red-500 rounded-2xl transition-all shadow-sm bg-white border border-slate-100">
                            <i className="fas fa-trash-alt"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="space-y-8 animate-in fade-in duration-300">
          <div className="bg-white rounded-[3rem] shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
              <h2 className="text-2xl font-black text-slate-800 tracking-tight">Pesanan Masuk</h2>
              <div className="flex items-center gap-4">
                <span className="text-xs font-black text-slate-500 bg-white px-4 py-2 rounded-full border border-slate-100 shadow-sm">
                  {orders.length} Pesanan
                </span>
                {orders.length > 0 && (
                  <button 
                    onClick={onClearOrders}
                    className="px-6 py-2 bg-red-50 text-red-600 rounded-2xl font-bold hover:bg-red-500 hover:text-white transition-all text-sm"
                  >
                    Hapus Semua
                  </button>
                )}
              </div>
            </div>
            
            {orders.length === 0 ? (
              <div className="p-16 text-center">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 text-4xl mb-6 mx-auto">
                  <i className="fas fa-receipt"></i>
                </div>
                <p className="text-slate-500 font-medium text-lg">Belum ada pesanan masuk</p>
                <p className="text-slate-400 text-sm mt-2">Pesanan dari pelanggan akan muncul di sini</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {orders.map(order => (
                  <div key={order.id} className="p-8 hover:bg-slate-50/50 transition-colors">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-4">
                          <h3 className="font-black text-slate-800 text-lg">{order.customerName}</h3>
                          <span className="px-3 py-1 bg-orange-100 text-orange-600 text-xs font-black rounded-lg uppercase tracking-wider">
                            {order.status}
                          </span>
                        </div>
                        <p className="text-slate-500 font-medium mb-4">{order.address}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Items Pesanan</p>
                            <div className="space-y-1">
                              {order.items.map((item, idx) => (
                                <p key={idx} className="text-sm text-slate-600 font-medium">
                                  {item.quantity}x {item.name} - Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                                </p>
                              ))}
                            </div>
                          </div>
                          <div>
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Detail Pesanan</p>
                            <p className="text-sm text-slate-600 font-medium">ID: {order.id}</p>
                            <p className="text-sm text-slate-600 font-medium">Tanggal: {order.date}</p>
                            <p className="text-lg font-black text-slate-800 mt-2">Total: Rp {order.totalPrice.toLocaleString('id-ID')}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-3">
                        <a 
                          href={`https://wa.me/${WA_NUMBER}?text=Halo ${order.customerName}, pesanan Anda dengan ID ${order.id} sedang diproses.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-6 py-3 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all text-center flex items-center gap-2"
                        >
                          <i className="fab fa-whatsapp"></i>
                          Hubungi
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'stats' && (
        <div className="space-y-8 animate-in fade-in duration-300">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 text-2xl">
                  <i className="fas fa-box"></i>
                </div>
                <div>
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Total Produk</p>
                  <p className="text-3xl font-black text-slate-800">{products.length}</p>
                </div>
              </div>
              <p className="text-slate-500 font-medium">Item terdaftar di sistem</p>
            </div>

            <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 text-2xl">
                  <i className="fas fa-tags"></i>
                </div>
                <div>
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Produk Promo</p>
                  <p className="text-3xl font-black text-slate-800">{promoCount}</p>
                </div>
              </div>
              <p className="text-slate-500 font-medium">Item dengan label promo</p>
            </div>

            <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 text-2xl">
                  <i className="fas fa-receipt"></i>
                </div>
                <div>
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Total Pesanan</p>
                  <p className="text-3xl font-black text-slate-800">{orders.length}</p>
                </div>
              </div>
              <p className="text-slate-500 font-medium">Pesanan yang masuk</p>
            </div>
          </div>

          <div className="bg-white rounded-[3rem] shadow-sm border border-slate-100 p-8 md:p-12">
            <h2 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
              <i className="fas fa-chart-pie text-emerald-500"></i>
              Ringkasan Penjualan
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h3 className="text-lg font-black text-slate-700 mb-6">Kategori Produk</h3>
                <div className="space-y-4">
                  {CATEGORIES.filter(c => c !== 'Semua').map(category => {
                    const count = products.filter(p => p.category === category).length;
                    const percentage = products.length > 0 ? (count / products.length) * 100 : 0;
                    return (
                      <div key={category} className="flex items-center justify-between">
                        <span className="text-slate-600 font-medium">{category}</span>
                        <div className="flex items-center gap-3">
                          <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-emerald-500 rounded-full transition-all duration-700"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <span className="text-slate-800 font-bold text-sm w-8">{count}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-black text-slate-700 mb-6">Estimasi Pendapatan</h3>
                <div className="bg-emerald-50 p-8 rounded-3xl border border-emerald-100">
                  <div className="text-center">
                    <p className="text-xs font-black text-emerald-600 uppercase tracking-widest mb-2">Total dari {orders.length} Pesanan</p>
                    <p className="text-4xl font-black text-emerald-700 mb-4">Rp {totalRevenue.toLocaleString('id-ID')}</p>
                    <p className="text-emerald-600 font-medium">Rata-rata per pesanan: Rp {orders.length > 0 ? Math.round(totalRevenue / orders.length).toLocaleString('id-ID') : '0'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
