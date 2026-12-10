import React from 'react';
import { Store as StoreType, UserRole, Language } from '../types';
import { translations } from '../i18n';
import { Home, ShoppingBag, Store, ShieldAlert, User } from 'lucide-react';

interface MobileBottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentRole: UserRole;
  currentLang: Language;
  onOpenAuth: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  setActiveTab,
  currentRole,
  currentLang,
  onOpenAuth,
}) => {
  const t = translations[currentLang];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#10102B]/95 backdrop-blur-lg border-t border-indigo-900/60 lg:hidden shadow-2xl">
      <div className="flex items-center justify-around h-16 px-2">
        <button
          onClick={() => setActiveTab('landing')}
          className={`flex flex-col items-center justify-center w-full py-1 transition ${
            activeTab === 'landing' ? 'text-cyan-400 font-bold' : 'text-indigo-400 hover:text-indigo-200'
          }`}
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span className="text-[10px]">{t.home}</span>
        </button>

        <button
          onClick={() => setActiveTab('storefront')}
          className={`flex flex-col items-center justify-center w-full py-1 transition ${
            activeTab === 'storefront' ? 'text-cyan-400 font-bold' : 'text-indigo-400 hover:text-indigo-200'
          }`}
        >
          <ShoppingBag className="w-5 h-5 mb-0.5" />
          <span className="text-[10px]">{t.storefront}</span>
        </button>

        {(currentRole === 'store_owner' || currentRole === 'store_staff' || currentRole === 'platform_admin') && (
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex flex-col items-center justify-center w-full py-1 transition ${
              activeTab === 'dashboard' ? 'text-purple-400 font-bold' : 'text-indigo-400 hover:text-indigo-200'
            }`}
          >
            <Store className="w-5 h-5 mb-0.5" />
            <span className="text-[10px]">{t.dashboard}</span>
          </button>
        )}

        {currentRole === 'platform_admin' && (
          <button
            onClick={() => setActiveTab('admin')}
            className={`flex flex-col items-center justify-center w-full py-1 transition ${
              activeTab === 'admin' ? 'text-pink-400 font-bold' : 'text-indigo-400 hover:text-indigo-200'
            }`}
          >
            <ShieldAlert className="w-5 h-5 mb-0.5" />
            <span className="text-[10px]">{t.admin}</span>
          </button>
        )}

        <button
          onClick={onOpenAuth}
          className="flex flex-col items-center justify-center w-full py-1 text-indigo-400 hover:text-indigo-200 transition"
        >
          <User className="w-5 h-5 mb-0.5" />
          <span className="text-[10px]">{t.login}</span>
        </button>
      </div>
    </div>
  );
};
