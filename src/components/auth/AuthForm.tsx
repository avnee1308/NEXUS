import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Mail, Lock, Building, CreditCard, Smartphone, 
  ArrowLeft, User as UserIcon, Briefcase, Landmark, CheckSquare
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface AuthFormProps {
  onBack: () => void;
}

export const AuthForm: React.FC<AuthFormProps> = ({ onBack }) => {
  const { role, login } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    storeName: '',
    aadhar: '',
    gst: '',
    mobile: '',
    altMobile: '',
    bankDetails: '',
    businessType: 'Individual',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate auth
    login(formData.email, isLogin ? {} : formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const inputClasses = "w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-11 py-3 text-sm font-medium focus:border-blue-500 focus:bg-white outline-none transition-all placeholder:text-slate-400";
  const iconClasses = "absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-500 transition-colors";

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row shadow-2xl">
      {/* Decorative Side Panel */}
      <div className={`hidden md:flex md:w-5/12 p-12 flex-col justify-between relative overflow-hidden ${role === 'seller' ? 'bg-slate-900 text-white' : 'bg-blue-600 text-white'}`}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10">
          <button onClick={onBack} className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest mb-12">
            <ArrowLeft className="w-4 h-4" /> Go Back
          </button>
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-8">
            <span className={`font-black text-2xl italic ${role === 'seller' ? 'text-slate-950' : 'text-blue-600'}`}>N</span>
          </div>
          <h2 className="text-4xl font-black tracking-tight mb-4">
            {isLogin ? 'Welcome Back!' : 'Join the Hub.'}
          </h2>
          <p className={`text-sm font-medium leading-relaxed max-w-xs ${role === 'seller' ? 'text-slate-400' : 'text-blue-100'}`}>
            {role === 'seller' 
              ? 'Join 10k+ businesses scaling their sourcing and sales globally with Nexus Enterprise.' 
              : 'Everything you need to buy and save on premium items, all in one seamless dashboard.'}
          </p>
        </div>

        <div className="relative z-10 bottom-0 mt-auto">
          <div className="flex -space-x-2 mb-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-800" />
            ))}
          </div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Trusted by over 2.5M Users</p>
        </div>
      </div>

      {/* Main Form Panel */}
      <div className="flex-1 p-8 md:p-24 overflow-y-auto">
        <div className="max-w-md mx-auto h-full flex flex-col justify-center">
          <div className="mb-12">
            <h1 className="text-3xl font-black text-slate-950 mb-2">
              {isLogin ? 'Login' : 'Registration'}
              <span className="text-blue-600 ml-1">.</span>
            </h1>
            <p className="text-sm text-slate-500 font-medium">
              Access your personal {role} dashboard
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Common Fields */}
            <div className="relative group">
              <Mail className={iconClasses} />
              <input 
                name="email" 
                type="email" 
                required 
                placeholder="Email Address" 
                className={inputClasses}
                onChange={handleChange}
              />
            </div>
            
            <div className="relative group">
              <Lock className={iconClasses} />
              <input 
                name="password" 
                type="password" 
                required 
                placeholder="Password" 
                className={inputClasses}
                onChange={handleChange}
              />
            </div>

            {/* Seller Specific Fields */}
            {!isLogin && role === 'seller' && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-4 pt-4 mt-4 border-t border-slate-100"
              >
                <div className="relative group">
                  <Building className={iconClasses} />
                  <input name="storeName" placeholder="Store Name" required className={inputClasses} onChange={handleChange} />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative group">
                    <CheckSquare className={iconClasses} />
                    <input name="aadhar" placeholder="Aadhar No." required className={inputClasses} onChange={handleChange} />
                  </div>
                  <div className="relative group">
                    <Briefcase className={iconClasses} />
                    <input name="gst" placeholder="GST ID" required className={inputClasses} onChange={handleChange} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="relative group">
                    <Smartphone className={iconClasses} />
                    <input name="mobile" placeholder="Mobile" required className={inputClasses} onChange={handleChange} />
                  </div>
                  <div className="relative group">
                    <Smartphone className={iconClasses} />
                    <input name="altMobile" placeholder="Alternate" className={inputClasses} onChange={handleChange} />
                  </div>
                </div>

                <div className="relative group">
                  <Landmark className={iconClasses} />
                  <input name="bankDetails" placeholder="Bank Account (IFSC & Acc No.)" required className={inputClasses} onChange={handleChange} />
                </div>

                <div className="relative group">
                  <Briefcase className={iconClasses} />
                  <select 
                    name="businessType" 
                    className={`${inputClasses} appearance-none`}
                    onChange={handleChange}
                  >
                    <option>Individual</option>
                    <option>Partnership</option>
                    <option>Private Limited</option>
                    <option>LLP</option>
                  </select>
                </div>
              </motion.div>
            )}

            <button 
              type="submit"
              className={`w-full py-4 rounded-xl font-black text-xs uppercase tracking-[0.2em] transition-all shadow-xl mt-8 ${
                role === 'seller' ? 'bg-slate-900 text-white shadow-slate-900/20 hover:bg-black' : 'bg-blue-600 text-white shadow-blue-500/20 hover:bg-blue-700'
              }`}
            >
              {isLogin ? 'Continue to Dashboard' : 'Complete Registration'}
            </button>
          </form>

          <p className="mt-8 text-center text-sm font-medium text-slate-500">
            {isLogin ? "Don't have an account?" : "Already joined Nexus?"}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 font-black text-slate-950 hover:text-blue-600 transition-colors"
            >
              {isLogin ? 'Register Now' : 'Login instead'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};