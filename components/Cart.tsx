
import React, { useState } from 'react';
import { CartItem, Order } from '../types';
import { WA_NUMBER } from '../constants';

interface CartProps {
  items: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onCheckoutComplete: (orderData: {
    customerName: string;
    address: string;
    items: CartItem[];
    totalPrice: number;
  }) => Promise<void>;
}

const Cart: React.FC<CartProps> = ({ items, isOpen, onClose, onUpdateQuantity, onRemove, onCheckoutComplete }) => {
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [customerData, setCustomerData] = useState({ name: '', address: '', note: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalPrice = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      setIsSubmitting(true);
      
      // 1. Create Order Data
      const orderData = {
        customerName: customerData.name,
        address: customerData.address,
        items: [...items],
        totalPrice: totalPrice,
      };

      // 2. Format WhatsApp Message
      let message = `*PESANAN BARU - SAYURIN*\n`;
      message += `--------------------------\n`;
      message += `*Nama:* ${customerData.name}\n`;
      message += `*Alamat:* ${customerData.address}\n`;
      if (customerData.note) message += `*Catatan:* ${customerData.note}\n`;
      message += `--------------------------\n\n`;
      
      items.forEach((item, index) => {
        message += `${index + 1}. ${item.name} (${item.quantity} ${item.unit}) - Rp ${(item.price * item.quantity).toLocaleString('id-ID')}\n`;
      });
      
      message += `\n*Total Tagihan: Rp ${totalPrice.toLocaleString('id-ID')}*\n`;
      message += `\n_Mohon segera dikonfirmasi ya Admin Sayurin!_`;

      // 3. Save to database via callback
      await onCheckoutComplete(orderData);

      // 4. Open WhatsApp
      const encodedMessage = encodeURIComponent(message);
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodedMessage}`, '_blank');
      
      // 5. Reset states
      setCustomerData({ name: '', address: '', note: '' });
      setShowCheckoutForm(false);
      onClose();
      
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Gagal memproses pesanan. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div 
        className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" 
        onClick={() => { if(!showCheckoutForm) onClose(); }}
      />
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        
        {!showCheckoutForm ? (
          <>
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-800">Keranjang Belanja</h2>
              <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 text-4xl mb-4">
                    <i className="fas fa-shopping-basket"></i>
                  </div>
                  <p className="text-slate-500 font-medium">Wah, keranjangmu masih kosong!</p>
                  <button onClick={onClose} className="mt-4 text-emerald-600 font-semibold hover:underline">Mulai Belanja Sekarang</button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4 group">
                    <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover shadow-sm" />
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-bold text-slate-800">{item.name}</h3>
                        <button onClick={() => onRemove(item.id)} className="text-slate-300 hover:text-red-500 transition-colors">
                          <i className="fas fa-trash-alt text-sm"></i>
                        </button>
                      </div>
                      <p className="text-emerald-600 font-semibold text-sm mb-2">Rp {item.price.toLocaleString('id-ID')} / {item.unit}</p>
                      <div className="flex items-center gap-3">
                        <button onClick={() => onUpdateQuantity(item.id, -1)} className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-emerald-100 transition-all">
                          <i className="fas fa-minus text-xs"></i>
                        </button>
                        <span className="font-bold text-slate-700 min-w-[20px] text-center">{item.quantity}</span>
                        <button onClick={() => onUpdateQuantity(item.id, 1)} className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white hover:bg-emerald-600 transition-all shadow-sm">
                          <i className="fas fa-plus text-xs"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-6 border-t border-slate-100 bg-slate-50">
              <div className="flex justify-between items-center mb-6">
                <span className="text-slate-500 font-medium">Total Pembayaran</span>
                <span className="text-2xl font-bold text-slate-800">Rp {totalPrice.toLocaleString('id-ID')}</span>
              </div>
              <button 
                disabled={items.length === 0}
                onClick={() => setShowCheckoutForm(true)}
                className={`w-full py-4 rounded-2xl flex items-center justify-center gap-3 font-bold text-white transition-all shadow-lg active:scale-95 ${
                  items.length === 0 ? 'bg-slate-300' : 'bg-emerald-500 hover:bg-emerald-600 shadow-emerald-100'
                }`}
              >
                Lanjut ke Pengiriman
                <i className="fas fa-arrow-right"></i>
              </button>
            </div>
          </>
        ) : (
          <div className="flex flex-col h-full bg-white animate-in slide-in-from-right duration-300">
            <div className="p-6 border-b border-slate-100 flex items-center gap-4">
              <button onClick={() => setShowCheckoutForm(false)} className="p-2 text-slate-400 hover:text-emerald-600 transition-colors">
                <i className="fas fa-arrow-left"></i>
              </button>
              <h2 className="text-xl font-bold text-slate-800">Data Pengiriman</h2>
            </div>
            
            <form onSubmit={handleFinalSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
               <div className="space-y-2">
                 <label className="text-sm font-bold text-slate-600 ml-1">Nama Penerima</label>
                 <input 
                    required
                    type="text"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-100 outline-none focus:border-emerald-500 transition-all"
                    placeholder="Contoh: Ibu Siti"
                    value={customerData.name}
                    onChange={(e) => setCustomerData({...customerData, name: e.target.value})}
                 />
               </div>
               
               <div className="space-y-2">
                 <label className="text-sm font-bold text-slate-600 ml-1">Alamat Lengkap</label>
                 <textarea 
                    required
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-100 outline-none focus:border-emerald-500 transition-all"
                    placeholder="Jl. Mawar No. 123, RT 01/02, Kec. Kebayoran..."
                    value={customerData.address}
                    onChange={(e) => setCustomerData({...customerData, address: e.target.value})}
                 />
               </div>

               <div className="space-y-2">
                 <label className="text-sm font-bold text-slate-600 ml-1">Catatan Tambahan (Opsional)</label>
                 <input 
                    type="text"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-100 outline-none focus:border-emerald-500 transition-all"
                    placeholder="Contoh: Taruh di pagar, atau jangan pakai plastik"
                    value={customerData.note}
                    onChange={(e) => setCustomerData({...customerData, note: e.target.value})}
                 />
               </div>

               <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                  <h4 className="text-sm font-bold text-emerald-800 mb-2">Ringkasan Pesanan</h4>
                  <div className="text-xs text-emerald-700 space-y-1">
                    <p>• {items.length} Macam Produk</p>
                    <p>• Total Belanja: <b>Rp {totalPrice.toLocaleString('id-ID')}</b></p>
                  </div>
               </div>
            </form>

            <div className="p-6 border-t border-slate-100">
               <button 
                type="submit"
                onClick={handleFinalSubmit}
                disabled={isSubmitting}
                className={`w-full py-4 rounded-2xl flex items-center justify-center gap-3 font-bold transition-all shadow-lg active:scale-95 ${
                  isSubmitting 
                    ? 'bg-slate-400 text-slate-600 cursor-not-allowed' 
                    : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-100'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-slate-600 border-t-transparent rounded-full animate-spin"></div>
                    Memproses...
                  </>
                ) : (
                  <>
                    <i className="fab fa-whatsapp text-xl"></i>
                    Kirim via WhatsApp
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
