
import React from 'react';
import { ViewState } from '../types';

interface HeaderProps {
  onCartOpen: () => void;
  cartCount: number;
  view: ViewState;
  setView: (view: ViewState) => void;
  isAdmin: boolean;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ onCartOpen, cartCount, view, setView, isAdmin, onLogout }) => {
  const scrollToSection = (id: string) => {
    if (view !== 'home') {
      setView('home');
      // Give time for view to switch before scrolling
      setTimeout(() => {
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(id);
      element?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-emerald-100 px-4 py-3 sm:px-8 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo Section */}
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => { setView('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        >
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white text-xl shadow-lg group-hover:shadow-emerald-200 transition-all duration-300 group-hover:scale-110">
            <i className="fas fa-leaf group-hover:rotate-12 transition-transform duration-300"></i>
          </div>
          <span className="text-2xl font-black bg-gradient-to-r from-emerald-600 to-green-500 bg-clip-text text-transparent group-hover:from-emerald-700 group-hover:to-green-600 transition-all duration-300">Sayurin</span>
        </div>

        {/* Navigation Links - Centered */}
        <div className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => scrollToSection('products')}
            className="text-sm font-bold text-slate-600 hover:text-emerald-600 transition-colors"
          >
            Produk
          </button>
          <button 
            onClick={() => scrollToSection('about')}
            className="text-sm font-bold text-slate-600 hover:text-emerald-600 transition-colors"
          >
            Tentang Kami
          </button>
        </div>

        {/* Right Section: Cart & Login */}
        <div className="flex items-center gap-3">
          <button onClick={onCartOpen} className="relative p-2.5 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 transition-all shadow-sm">
            <i className="fas fa-shopping-cart text-lg"></i>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full ring-2 ring-white">
                {cartCount}
              </span>
            )}
          </button>
          
          {isAdmin ? (
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setView('admin')}
                className={`hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${view === 'admin' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100' : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'}`}
              >
                <i className="fas fa-user-shield"></i> Admin
              </button>
              <button 
                onClick={onLogout}
                className="p-2.5 text-red-500 hover:bg-red-50 rounded-xl transition-all"
                title="Keluar"
              >
                <i className="fas fa-sign-out-alt"></i>
              </button>
            </div>
          ) : (
            <button 
              onClick={() => setView('login')}
              className="px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-black transition-all hover:bg-emerald-700 shadow-lg shadow-emerald-100 flex items-center gap-2"
            >
              <i className="fas fa-user-circle text-lg hidden sm:block"></i>
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Header;
