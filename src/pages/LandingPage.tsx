import React from 'react';
import { Store, SubscriptionPlan, Language } from '../types';
import { translations } from '../i18n';
import { Sparkles, ShoppingBag, ShieldCheck, Smartphone, Zap, CheckCircle2, ArrowRight, Store as StoreIcon } from 'lucide-react';

interface LandingPageProps {
  plans: SubscriptionPlan[];
  stores: Store[];
  onSelectStore: (storeId: string) => void;
  onOpenCreateStore: () => void;
  currentLang: Language;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  plans,
  stores,
  onSelectStore,
  onOpenCreateStore,
  currentLang,
}) => {
  const t = translations[currentLang];

  return (
    <div className="min-h-screen bg-[#10102B] text-white overflow-hidden pb-20">
      {/* Hero Section */}
      <section className="relative pt-16 pb-24 overflow-hidden">
        {/* Glowing background effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-pink-600/20 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-purple-600/20 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-indigo-950/80 border border-indigo-700/60 mb-6 shadow-xl">
            <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" />
            <span className="text-xs font-semibold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-400">
              Shivay Growth Studio — Multi-Tenant Clothing SaaS
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            Launch Your Branded <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-pink-500">
              Clothing E-Commerce Store
            </span>{' '}
            in Minutes
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-indigo-300 mb-10">
            Empower your boutique or retail shop with robust inventory, WhatsApp direct checkout, secure Supabase backend, RLS tenant isolation, and Android mobile readiness.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenCreateStore}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 text-white font-bold text-base shadow-xl shadow-blue-600/40 hover:opacity-95 transition flex items-center justify-center space-x-2"
            >
              <span>Create Your Store Now</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => onSelectStore('store-yash-1')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-indigo-950/80 border border-indigo-700/80 text-cyan-300 font-bold text-base hover:bg-indigo-900/60 transition flex items-center justify-center space-x-2"
            >
              <StoreIcon className="w-5 h-5" />
              <span>Explore Demo: Yash Cloth House (Kashipur)</span>
            </button>
          </div>
        </div>
      </section>

      {/* Featured Tenants Section */}
      <section className="py-16 bg-[#151538]/55 border-y border-indigo-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              Featured Live Tenant Stores
            </h2>
            <p className="text-sm text-indigo-300">Experience independent clothing stores powered by Shivay SaaS</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {stores.map((store) => (
              <div
                key={store.id}
                className="bg-[#10102B] border border-indigo-800/80 rounded-2xl p-6 shadow-xl hover:border-cyan-500/50 transition group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center space-x-4 mb-4">
                    <img src={store.logo} alt={store.name} className="w-16 h-16 rounded-xl object-cover border border-indigo-700 shadow-md" />
                    <div>
                      <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold">
                        Verified Tenant
                      </span>
                      <h3 className="text-xl font-bold text-white mt-1 group-hover:text-cyan-400 transition">{store.name}</h3>
                      <p className="text-xs text-indigo-400">{store.city}, {store.state} • Currency: {store.currency} (₹)</p>
                    </div>
                  </div>
                  <p className="text-xs text-indigo-300 mb-6 line-clamp-2">{store.description}</p>
                </div>

                <button
                  onClick={() => onSelectStore(store.id)}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold text-xs shadow-md hover:opacity-90 transition flex items-center justify-center space-x-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Visit Storefront</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold mb-3">Built for Indian Clothing Retailers</h2>
          <p className="text-indigo-300 text-sm max-w-xl mx-auto">
            Everything your boutique needs to digitize catalog, orders, and WhatsApp sales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#181842]/60 border border-indigo-800/70 p-6 rounded-2xl shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center mb-4 text-cyan-400">
              <Smartphone className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2">Android & Mobile First</h3>
            <p className="text-xs text-indigo-300 leading-relaxed">
              Fully optimized responsive mobile bottom navigation and lightning-fast storefront for mobile shoppers across India.
            </p>
          </div>

          <div className="bg-[#181842]/60 border border-indigo-800/70 p-6 rounded-2xl shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center mb-4 text-purple-400">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2">Direct WhatsApp Orders</h3>
            <p className="text-xs text-indigo-300 leading-relaxed">
              Customers checkout instantly and send verified order details directly to your store WhatsApp number with item snapshots.
            </p>
          </div>

          <div className="bg-[#181842]/60 border border-indigo-800/70 p-6 rounded-2xl shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-pink-600/20 border border-pink-500/30 flex items-center justify-center mb-4 text-pink-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2">Supabase RLS Isolation</h3>
            <p className="text-xs text-indigo-300 leading-relaxed">
              Strict multi-tenant security guarantees store owners and staff only access their own private store inventory and orders.
            </p>
          </div>
        </div>
      </section>

      {/* Subscription Pricing Plans */}
      <section className="py-20 bg-[#151538]/50 border-t border-indigo-900/50" id="pricing">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold mb-3">Transparent SaaS Pricing</h2>
            <p className="text-indigo-300 text-sm">Choose the right plan for your clothing business growth</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`bg-[#10102B] border rounded-2xl p-6 shadow-2xl flex flex-col justify-between relative ${
                  plan.popular ? 'border-cyan-500 ring-2 ring-cyan-500/30' : 'border-indigo-800/80'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                    Most Popular
                  </span>
                )}
                <div>
                  <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
                  <div className="text-3xl font-extrabold text-cyan-400 mb-4">
                    ₹{plan.priceINR} <span className="text-xs font-normal text-indigo-400">/month</span>
                  </div>
                  <ul className="space-y-2.5 mb-6 text-xs text-indigo-200">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={onOpenCreateStore}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs transition shadow-lg ${
                    plan.popular
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-cyan-500/30 hover:opacity-90'
                      : 'bg-indigo-900/80 border border-indigo-700 text-indigo-200 hover:bg-indigo-800'
                  }`}
                >
                  Choose {plan.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center pt-12 pb-6 border-t border-indigo-900/60 text-xs text-indigo-400">
        <p>© {new Date().getFullYear()} Shivay Growth Studio. All rights reserved.</p>
        <p className="mt-1">First Demo Tenant: Yash Cloth House, Kashipur, Uttarakhand, India 🇮🇳</p>
      </footer>
    </div>
  );
};
