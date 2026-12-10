import React, { useState } from 'react';
import { UserRole } from '../types';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { X, Lock, Mail, User, Shield, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (email: string, role: UserRole) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [email, setEmail] = useState('yash@yashclothhouse.com');
  const [password, setPassword] = useState('••••••••');
  const [name, setName] = useState('Yash Aggarwal');
  const [selectedRole, setSelectedRole] = useState<UserRole>('store_owner');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setLoading(true);

    try {
      if (!isSupabaseConfigured) {
        // Fallback demo auth if Supabase is not yet configured with env vars
        setTimeout(() => {
          setLoading(false);
          onLoginSuccess(email, selectedRole);
          onClose();
        }, 600);
        return;
      }

      if (isForgotPassword) {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin,
        });
        if (error) throw error;
        setSuccessMsg('पासवर्ड रीसेट लिंक आपके ईमेल पर भेज दिया गया है।');
        setLoading(false);
        return;
      }

      if (isRegister) {
        // Prevent self-assignment of platform_admin role
        const safeRole = selectedRole === 'platform_admin' ? 'store_owner' : selectedRole;

        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: name,
              role: safeRole,
            },
          },
        });
        if (error) throw error;
        setSuccessMsg('पंजीकरण सफल! कृपया अपने ईमेल की पुष्टि करें या लॉगिन करें।');
        setLoading(false);
        if (data.session) {
          onLoginSuccess(email, safeRole);
          onClose();
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        setLoading(false);
        const userRole = (data.user?.user_metadata?.role as UserRole) || selectedRole;
        onLoginSuccess(email, userRole);
        onClose();
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'प्रमाणित करने में त्रुटि हुई। कृपया पुनः प्रयास करें।');
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-md bg-[#10102B] border border-indigo-800/80 rounded-2xl shadow-2xl p-6 text-white overflow-hidden">
        {/* Glow effects */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-600/30 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-pink-600/30 rounded-full blur-3xl"></div>

        <div className="relative z-10">
          <div className="flex items-center justify-between pb-4 border-b border-indigo-900/60 mb-6">
            <div>
              <h3 className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-400">
                {isForgotPassword
                  ? 'पासवर्ड रीसेट करें'
                  : isRegister
                  ? 'नया खाता बनाएं (Supabase Auth)'
                  : 'शिवाय स्टूडियो लॉगिन'}
              </h3>
              <p className="text-xs text-indigo-300">
                {isSupabaseConfigured ? '🟢 Supabase PostgreSQL Connected' : '🟡 Demo Mode (Configure Supabase Env)'}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-indigo-400 hover:text-white hover:bg-indigo-900/50 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-pink-500/20 border border-pink-500/50 text-xs text-pink-300 flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="mb-4 p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/50 text-xs text-emerald-300 flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <div>
                <label className="block text-xs font-medium text-indigo-300 mb-1">पूरा नाम (Full Name)</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-4 h-4 text-indigo-400" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-indigo-950/60 border border-indigo-800/80 rounded-xl text-sm focus:outline-none focus:border-cyan-400 text-white"
                    placeholder="यश अग्रवाल"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-indigo-300 mb-1">ईमेल आईडी (Email)</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-indigo-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-indigo-950/60 border border-indigo-800/80 rounded-xl text-sm focus:outline-none focus:border-cyan-400 text-white"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            {!isForgotPassword && (
              <div>
                <label className="block text-xs font-medium text-indigo-300 mb-1">पासवर्ड (Password)</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-4 h-4 text-indigo-400" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-indigo-950/60 border border-indigo-800/80 rounded-xl text-sm focus:outline-none focus:border-cyan-400 text-white"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            )}

            {!isForgotPassword && isRegister && (
              <div>
                <label className="block text-xs font-medium text-indigo-300 mb-1">भूमिका चुनें (Role)</label>
                <div className="relative">
                  <Shield className="absolute left-3 top-3 w-4 h-4 text-pink-400" />
                  <select
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value as UserRole)}
                    className="w-full pl-10 pr-4 py-2 bg-indigo-950/60 border border-indigo-800/80 rounded-xl text-sm focus:outline-none focus:border-cyan-400 text-white capitalize"
                  >
                    <option value="customer">Customer (ग्राहक)</option>
                    <option value="store_staff">Store Staff (स्टोर स्टाफ)</option>
                    <option value="store_owner">Store Owner (स्टोर ओनर)</option>
                  </select>
                </div>
                <p className="text-[10px] text-indigo-400 mt-1">
                  सुरक्षा नियम: उपयोगकर्ता स्वयं को प्लेटफॉर्म एडमिन (Platform Admin) नहीं बना सकते।
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 hover:opacity-90 font-semibold text-sm text-white shadow-lg shadow-purple-600/30 transition mt-2 flex items-center justify-center space-x-2"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>
                {isForgotPassword
                  ? 'रीसेट लिंक भेजें'
                  : isRegister
                  ? 'पंजीकरण करें (Sign Up)'
                  : 'लॉगिन करें (Sign In)'}
              </span>
            </button>
          </form>

          <div className="mt-6 flex flex-col items-center justify-center space-y-2 text-xs text-indigo-300">
            {!isForgotPassword ? (
              <>
                <button
                  onClick={() => setIsForgotPassword(true)}
                  className="text-cyan-400 hover:underline"
                >
                  पासवर्ड भूल गए? (Forgot Password)
                </button>
                <div>
                  {isRegister ? 'पहिले से खाता है?' : 'नया अकाउंट बनाएं?'}{' '}
                  <button
                    onClick={() => setIsRegister(!isRegister)}
                    className="text-pink-400 font-semibold hover:underline ml-1"
                  >
                    {isRegister ? 'लॉगिन करें' : 'साइन अप करें'}
                  </button>
                </div>
              </>
            ) : (
              <button
                onClick={() => setIsForgotPassword(false)}
                className="text-cyan-400 hover:underline"
              >
                ← लॉगिन पेज पर वापस जाएं
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
