import React, { useState } from 'react';
import { Store, Subscription, SubscriptionPlan, Language } from '../types';
import { translations } from '../i18n';
import { ShieldAlert, Store as StoreIcon, CreditCard, DollarSign, Users, Settings, CheckCircle2 } from 'lucide-react';

interface PlatformAdminDashboardProps {
  stores: Store[];
  subscriptions: Subscription[];
  plans: SubscriptionPlan[];
  currentLang: Language;
}

export const PlatformAdminDashboard: React.FC<PlatformAdminDashboardProps> = ({
  stores,
  subscriptions,
  plans,
  currentLang,
}) => {
  const t = translations[currentLang];
  const [adminTab, setAdminTab] = useState<'stores' | 'subscriptions' | 'plans' | 'revenue' | 'settings'>('stores');

  const totalMonthlyMRR = subscriptions.reduce((sum, s) => sum + s.amountPaid, 0);

  return (
    <div className="min-h-screen bg-[#10102B] text-white pb-32">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-950 via-indigo-950 to-[#10102B] border-b border-indigo-900/60 py-8 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-pink-600 to-purple-600 flex items-center justify-center shadow-lg shadow-pink-600/30">
              <ShieldAlert className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-xs text-pink-400 font-semibold uppercase tracking-wider">Shivay Growth Studio</div>
              <h1 className="text-2xl font-extrabold text-white">Platform Admin Control Center</h1>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-pink-500/20 text-pink-400 text-xs font-bold border border-pink-500/30">
            Super Admin Secure
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Admin Tabs */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-4 border-b border-indigo-900/60">
          {(['stores', 'subscriptions', 'plans', 'revenue', 'settings'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setAdminTab(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-bold capitalize transition whitespace-nowrap ${
                adminTab === tab ? 'bg-pink-600 text-white shadow-lg shadow-pink-600/30' : 'bg-indigo-950 text-indigo-300 hover:bg-indigo-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab: Stores */}
        {adminTab === 'stores' && (
          <div className="pt-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-[#151538]/70 border border-indigo-800 p-6 rounded-2xl shadow-xl">
                <span className="text-xs text-indigo-300">Total Tenant Stores</span>
                <div className="text-3xl font-extrabold text-cyan-400 mt-2">{stores.length}</div>
              </div>
              <div className="bg-[#151538]/70 border border-indigo-800 p-6 rounded-2xl shadow-xl">
                <span className="text-xs text-indigo-300">Active Published Stores</span>
                <div className="text-3xl font-extrabold text-emerald-400 mt-2">
                  {stores.filter((s) => s.status === 'published').length}
                </div>
              </div>
              <div className="bg-[#151538]/70 border border-indigo-800 p-6 rounded-2xl shadow-xl">
                <span className="text-xs text-indigo-300">Platform MRR</span>
                <div className="text-3xl font-extrabold text-pink-400 mt-2">₹{totalMonthlyMRR}/mo</div>
              </div>
            </div>

            <div className="bg-[#151538]/70 border border-indigo-800 rounded-2xl p-6 shadow-xl">
              <h3 className="text-lg font-bold mb-4">All Tenant Stores</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-indigo-900 text-indigo-400">
                      <th className="pb-3">Store Name</th>
                      <th className="pb-3">Slug</th>
                      <th className="pb-3">City, State</th>
                      <th className="pb-3">WhatsApp</th>
                      <th className="pb-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-indigo-950">
                    {stores.map((s) => (
                      <tr key={s.id} className="hover:bg-indigo-900/20">
                        <td className="py-3 font-bold flex items-center space-x-2">
                          <img src={s.logo} alt={s.name} className="w-6 h-6 rounded-lg object-cover" />
                          <span>{s.name}</span>
                        </td>
                        <td className="py-3 font-mono text-cyan-300">{s.slug}</td>
                        <td className="py-3 text-indigo-300">{s.city}, {s.state}</td>
                        <td className="py-3 text-emerald-400">{s.whatsappNumber}</td>
                        <td className="py-3">
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-[10px] uppercase">
                            {s.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab: Subscriptions */}
        {adminTab === 'subscriptions' && (
          <div className="pt-6 space-y-6">
            <h2 className="text-xl font-bold mb-4">Tenant Subscriptions</h2>
            <div className="bg-[#151538]/70 border border-indigo-800 rounded-2xl p-6 shadow-xl">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-indigo-900 text-indigo-400">
                    <th className="pb-3">Store Name</th>
                    <th className="pb-3">Plan</th>
                    <th className="pb-3">Amount</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3">Valid Until</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-indigo-950">
                  {subscriptions.map((sub) => (
                    <tr key={sub.id}>
                      <td className="py-3 font-bold">{sub.storeName}</td>
                      <td className="py-3 text-cyan-300">{sub.planName}</td>
                      <td className="py-3 font-bold text-emerald-400">₹{sub.amountPaid}/month</td>
                      <td className="py-3">
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-[10px] uppercase">
                          {sub.status}
                        </span>
                      </td>
                      <td className="py-3 text-indigo-400">{sub.endDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab: Plans */}
        {adminTab === 'plans' && (
          <div className="pt-6 space-y-6">
            <h2 className="text-xl font-bold mb-4">SaaS Subscription Plans</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {plans.map((pl) => (
                <div key={pl.id} className="bg-[#151538]/70 border border-indigo-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold mb-1">{pl.name}</h3>
                    <div className="text-2xl font-extrabold text-cyan-400 mb-4">₹{pl.priceINR} <span className="text-xs text-indigo-400">/mo</span></div>
                    <ul className="space-y-2 text-xs text-indigo-300 mb-6">
                      {pl.features.map((f, i) => (
                        <li key={i} className="flex items-center space-x-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button className="w-full py-2 rounded-xl bg-indigo-900 border border-indigo-700 text-indigo-200 text-xs font-bold">
                    Edit Plan
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab: Revenue */}
        {adminTab === 'revenue' && (
          <div className="pt-6 space-y-6">
            <h2 className="text-xl font-bold mb-4">Platform Revenue Overview</h2>
            <div className="bg-[#151538]/70 border border-indigo-800 rounded-2xl p-6 shadow-xl">
              <div className="text-3xl font-extrabold text-emerald-400">₹{totalMonthlyMRR * 12} <span className="text-sm font-normal text-indigo-400">ARR (Annual Recurring Revenue)</span></div>
              <p className="text-xs text-indigo-300 mt-2">Current Monthly Recurring Revenue (MRR): ₹{totalMonthlyMRR}</p>
            </div>
          </div>
        )}

        {/* Tab: Settings */}
        {adminTab === 'settings' && (
          <div className="pt-6 space-y-6">
            <h2 className="text-xl font-bold mb-4">Platform Settings</h2>
            <div className="bg-[#151538]/70 border border-indigo-800 rounded-2xl p-6 shadow-xl space-y-4">
              <div>
                <label className="block text-xs font-semibold text-indigo-300 mb-1">Platform Name</label>
                <input type="text" readOnly value="Shivay Growth Studio" className="w-full px-4 py-2 bg-indigo-950 border border-indigo-800 rounded-xl text-sm text-cyan-300" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-indigo-300 mb-1">Support Email</label>
                <input type="text" readOnly value="support@shivaygrowthstudio.com" className="w-full px-4 py-2 bg-indigo-950 border border-indigo-800 rounded-xl text-sm text-cyan-300" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
