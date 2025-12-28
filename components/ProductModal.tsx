
import React, { useEffect, useState } from 'react';
import { Product } from '../types';
import { getProductBenefits } from '../geminiService';

interface ProductModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, isOpen, onClose, onAddToCart }) => {
  const [benefits, setBenefits] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen && !benefits) {
      const fetchBenefits = async () => {
        setLoading(true);
        const res = await getProductBenefits(product.name, product.description);
        setBenefits(res);
        setLoading(false);
      };
      fetchBenefits();
    }
  }, [isOpen, product]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-4xl rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row animate-in fade-in zoom-in duration-300 max-h-[90vh]">
        <div className="md:w-2/5 h-64 md:h-auto relative">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          <button onClick={onClose} className="absolute top-6 left-6 p-2 bg-white/80 backdrop-blur-md rounded-full text-slate-800 md:hidden shadow-lg">
            <i className="fas fa-arrow-left"></i>
          </button>
        </div>
        
        <div className="md:w-3/5 p-8 flex flex-col overflow-y-auto">
          <div className="flex justify-between items-start mb-6">
            <div>
              <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase rounded-lg mb-2 inline-block">{product.category}</span>
              <h2 className="text-3xl font-black text-slate-800">{product.name}</h2>
            </div>
            <button onClick={onClose} className="hidden md:block p-2 text-slate-300 hover:text-slate-600 transition-colors">
              <i className="fas fa-times text-2xl"></i>
            </button>
          </div>

          <div className="flex-1 space-y-6">
            <p className="text-slate-500 font-medium leading-relaxed">{product.description}</p>
            
            <div className="p-6 bg-emerald-50 rounded-3xl border border-emerald-100 relative overflow-hidden">
              <h3 className="text-emerald-800 font-black text-sm uppercase mb-4 flex items-center gap-2">
                <i className="fas fa-wand-magic-sparkles text-emerald-500"></i> Manfaat Produk (AI)
              </h3>
              {loading ? (
                <div className="space-y-3 animate-pulse">
                  <div className="h-3 bg-emerald-200 rounded-full w-full"></div>
                  <div className="h-3 bg-emerald-200 rounded-full w-4/5"></div>
                </div>
              ) : (
                <div className="text-sm text-emerald-700 space-y-3 font-medium">
                  {benefits.split('\n').filter(l => l.trim()).map((line, idx) => (
                    <p key={idx} className="flex gap-2">
                      <span className="text-emerald-400">•</span> {line.replace(/^[*-]\s*/, '')}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Harga Satuan</p>
              <p className="text-2xl font-black text-slate-800">
                Rp {product.price.toLocaleString('id-ID')}
                <span className="text-xs font-bold text-slate-400">/{product.unit}</span>
              </p>
            </div>
            <button 
              onClick={() => { onAddToCart(product); onClose(); }}
              className="px-10 py-4 bg-emerald-500 text-white rounded-2xl font-black shadow-xl shadow-emerald-100 hover:bg-emerald-600 active:scale-95 transition-all"
            >
              Masukkan Keranjang
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
