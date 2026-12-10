import React from 'react';
import { Store as StoreType, UserRole, Language } from '../types';
import { translations } from '../i18n';
import { isSupabaseConfigured } from '../lib/supabase';
import { Store, ShoppingBag, ShieldAlert, User, Globe, PlusCircle, LogIn, ChevronDown } from 'lucide-react';

interface NavbarProps {
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  currentLang: Language;
  setCurrentLang: (lang: Language) => void;
  activeStore: StoreType;
  stores: StoreType[];
  setActiveStoreId: (id: string) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAuth: () => void;
  onOpenCreateStore: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  setCurrentRole,
  currentLang,
  setCurrentLang,
  activeStore,
  stores,
  setActiveStoreId,
  activeTab,
  setActiveTab,
  cartCount,
  onOpenCart,
  onOpenAuth,
  onOpenCreateStore,
}) => {
  const t = translations[currentLang];
  const [storeDropdownOpen, setStoreDropdownOpen] = React.useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#10102B]/95 backdrop-blur-md border-b border-indigo-900/50 text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo & SaaS Name */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('landing')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-purple-600 to-pink-500 p-0.5 shadow-lg shadow-blue-500/30 flex items-center justify-center">
              <div className="w-full h-full bg-[#10102B] rounded-[10px] flex items-center justify-center">
                <Store className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            <div>
              <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-pink-400 text-lg sm:text-xl tracking-tight">
                Shivay Growth Studio
              </span>
              <div className="flex items-center space-x-1.5">
                <span className="hidden sm:block text-[10px] text-indigo-300 font-medium tracking-wide">
                  Clothing Commerce SaaS
                </span>
                <span className="inline-flex items-center space-x-1 text-[9px] px-1.5 py-0.5 rounded bg-indigo-950 border border-indigo-800 text-indigo-300">
                  <span className={`w-1.5 h-1.5 rounded-full ${isSupabaseConfigured ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`}></span>
                  <span>{isSupabaseConfigured ? 'Supabase DB' : 'Demo Mode'}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Tenant Store Switcher */}
          <div className="relative hidden md:block">
            <button
              onClick={() => setStoreDropdownOpen(!storeDropdownOpen)}
              className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-indigo-950/80 border border-indigo-800/60 hover:bg-indigo-900/80 transition text-xs font-medium text-indigo-200"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
              <span className="max-w-[140px] truncate">{activeStore.name}</span>
              <ChevronDown className="w-3.5 h-3.5 text-indigo-400" />
            </button>

            {storeDropdownOpen && (
              <div className="absolute left-0 mt-2 w-56 bg-[#10102B] border border-indigo-800/80 rounded-xl shadow-2xl py-2 z-50">
                <div className="px-3 py-1 text-[10px] uppercase tracking-wider text-indigo-400 font-semibold">
                  Select Tenant Store
                </div>
                {stores.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      setActiveStoreId(s.id);
                      setStoreDropdownOpen(false);
                      setActiveTab('storefront');
                    }}
                    className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-indigo-900/50 transition ${
                      s.id === activeStore.id ? 'text-cyan-400 font-bold bg-indigo-900/30' : 'text-indigo-200'
                    }`}
                  >
                    <span>{s.name}</span>
                    <span className="text-[10px] text-indigo-400">{s.city}</span>
                  </button>
                ))}
                <div className="border-t border-indigo-900/60 mt-1 pt-1">
                  <button
                    onClick={() => {
                      setStoreDropdownOpen(false);
                      onOpenCreateStore();
                    }}
                    className="w-full text-left px-3 py-2 text-xs flex items-center space-x-2 text-pink-400 hover:bg-pink-500/10 transition font-medium"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>+ Create New Store</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Navigation links & controls */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Quick Navigation Tabs */}
            <nav className="hidden lg:flex items-center space-x-1">
              <button
                onClick={() => setActiveTab('landing')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                  activeTab === 'landing' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30' : 'text-indigo-300 hover:text-white hover:bg-indigo-900/40'
                }`}
              >
                {t.home}
              </button>
              <button
                onClick={() => setActiveTab('storefront')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center space-x-1 ${
                  activeTab === 'storefront' ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30' : 'text-indigo-300 hover:text-white hover:bg-indigo-900/40'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>{t.storefront}</span>
              </button>
              {(currentRole === 'store_owner' || currentRole === 'store_staff' || currentRole === 'platform_admin') && (
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center space-x-1 ${
                    activeTab === 'dashboard' ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30' : 'text-indigo-300 hover:text-white hover:bg-indigo-900/40'
                  }`}
                >
                  <Store className="w-3.5 h-3.5" />
                  <span>{t.dashboard}</span>
                </button>
              )}
              {currentRole === 'platform_admin' && (
                <button
                  onClick={() => setActiveTab('admin')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center space-x-1 ${
                    activeTab === 'admin' ? 'bg-pink-600 text-white shadow-md shadow-pink-600/30' : 'text-indigo-300 hover:text-white hover:bg-indigo-900/40'
                  }`}
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>{t.admin}</span>
                </button>
              )}
            </nav>

            {/* Language Switcher */}
            <button
              onClick={() => setCurrentLang(currentLang === 'en' ? 'hi' : 'en')}
              className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-indigo-950/60 border border-indigo-800/55 text-xs text-indigo-200 hover:bg-indigo-900/70 transition"
              title="Switch Language / भाषा बदलें"
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span className="font-bold">{currentLang === 'en' ? 'हिन्दी' : 'English'}</span>
            </button>

            {/* Role Switcher Demo Dropdown */}
            <div className="relative">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-blue-900/60 to-purple-900/60 border border-indigo-700/60 text-xs text-indigo-200 hover:border-indigo-500 transition font-medium"
                title="Switch Demo Role"
              >
                <User className="w-3.5 h-3.5 text-pink-400" />
                <span className="hidden sm:inline capitalize">{currentRole.replace('_', ' ')}</span>
                <ChevronDown className="w-3 h-3 text-indigo-400" />
              </button>

              {roleDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-[#10102B] border border-indigo-800/80 rounded-xl shadow-2xl py-2 z-50 text-xs">
                  <div className="px-3 py-1 text-[10px] uppercase tracking-wider text-indigo-400 font-semibold">
                    Demo Role Switcher
                  </div>
                  {(['customer', 'store_staff', 'store_owner', 'platform_admin'] as UserRole[]).map((r) => (
                    <button
                      key={r}
                      onClick={() => {
                        setCurrentRole(r);
                        setRoleDropdownOpen(false);
                        if (r === 'platform_admin') setActiveTab('admin');
                        else if (r === 'store_owner' || r === 'store_staff') setActiveTab('dashboard');
                        else setActiveTab('storefront');
                      }}
                      className={`w-full text-left px-3 py-2 capitalize flex items-center justify-between hover:bg-indigo-900/50 transition ${
                        currentRole === r ? 'text-pink-400 font-bold bg-indigo-900/30' : 'text-indigo-200'
                      }`}
                    >
                      <span>{r.replace('_', ' ')}</span>
                      {currentRole === r && <span className="w-1.5 h-1.5 rounded-full bg-pink-400"></span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2 rounded-xl bg-indigo-950/80 border border-indigo-800/60 text-indigo-200 hover:text-white hover:bg-indigo-900 transition"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4 text-cyan-400" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-pink-500 text-white font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Login / Auth Button */}
            <button
              onClick={onOpenAuth}
              className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-xs font-semibold shadow-lg shadow-blue-600/30 transition"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{t.login}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
