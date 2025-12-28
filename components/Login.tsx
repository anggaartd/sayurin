
import React, { useState } from 'react';

interface LoginProps {
  onBack: () => void;
  onLoginSuccess: () => void;
}

const Login: React.FC<LoginProps> = ({ onBack, onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Simulasi validasi kredensial admin
    setTimeout(() => {
      setIsLoading(false);
      if (email === 'admin@sayurin.com' && password === 'admin123') {
        onLoginSuccess();
      } else {
        setError('Email atau password salah. Pastikan Anda login sebagai Admin.');
      }
    }, 1000);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-4xl rounded-[3rem] shadow-2xl shadow-emerald-100/50 overflow-hidden flex flex-col md:flex-row border border-emerald-50">
        <div className="md:w-1/2 bg-emerald-600 p-12 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center text-2xl mb-8">
              <i className="fas fa-leaf"></i>
            </div>
            <h2 className="text-4xl font-black mb-4 leading-tight">Admin <br/>Sayurin.</h2>
            <p className="text-emerald-100 font-medium leading-relaxed">Masuk untuk mengelola stok sayuran dan memantau pesanan harian pelanggan secara langsung.</p>
          </div>
          <div className="relative z-10 p-5 bg-emerald-700/50 rounded-2xl border border-emerald-500/30 text-xs text-emerald-100">
            <p className="font-bold mb-2 flex items-center gap-2"><i className="fas fa-info-circle"></i> Akses Admin:</p>
            <p className="opacity-80">Email: admin@sayurin.com</p>
            <p className="opacity-80">Pass: admin123</p>
          </div>
          <i className="fas fa-carrot absolute -right-10 -bottom-10 text-[15rem] text-white/5 -rotate-12"></i>
        </div>

        <div className="md:w-1/2 p-10 md:p-16 bg-white">
          <button onClick={onBack} className="mb-10 flex items-center gap-2 text-slate-400 hover:text-emerald-600 transition-colors font-bold text-sm group">
            <i className="fas fa-arrow-left group-hover:-translate-x-1 transition-transform"></i> Kembali ke Toko
          </button>

          <h3 className="text-3xl font-black text-slate-800 mb-8">Login Akun</h3>

          <form onSubmit={handleLogin} className="space-y-6">
            {error && <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-sm font-bold border border-red-100">{error}</div>}

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600 ml-1">Email Admin</label>
              <input 
                type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-emerald-500 text-slate-800 font-bold placeholder:font-medium transition-all"
                placeholder="admin@sayurin.com"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600 ml-1">Password</label>
              <input 
                type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-emerald-500 text-slate-800 font-bold placeholder:font-medium transition-all"
                placeholder="••••••••"
              />
            </div>

            <button 
              type="submit" disabled={isLoading}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-emerald-100 transition-all active:scale-95 disabled:opacity-70 flex items-center justify-center gap-3 mt-4"
            >
              {isLoading ? <i className="fas fa-circle-notch animate-spin"></i> : 'Masuk Sekarang'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
