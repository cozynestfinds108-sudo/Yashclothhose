import React, { useState } from 'react';
import { Store, Product, Order, Customer, Coupon, Staff, Language } from '../types';
import { translations } from '../i18n';
import { Store as StoreIcon, ShoppingBag, Users, Tag, Shield, Plus, AlertTriangle, TrendingUp, DollarSign } from 'lucide-react';

interface StoreOwnerDashboardProps {
  store: Store;
  products: Product[];
  orders: Order[];
  customers: Customer[];
  coupons: Coupon[];
  staff: Staff[];
  onAddProduct: (product: Product) => void;
  currentLang: Language;
}

export const StoreOwnerDashboard: React.FC<StoreOwnerDashboardProps> = ({
  store,
  products,
  orders,
  customers,
  coupons,
  staff,
  onAddProduct,
  currentLang,
}) => {
  const t = translations[currentLang];
  const [activeSubTab, setActiveSubTab] = useState<'overview' | 'products' | 'orders' | 'customers' | 'coupons' | 'staff'>('overview');
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);

  // New product form state
  const [newProdName, setNewProdName] = useState('');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdPrice, setNewProdPrice] = useState('');
  const [newProdCompare, setNewProdCompare] = useState('');
  const [newProdSku, setNewProdSku] = useState('');
  const [newProdStock, setNewProdStock] = useState('10');
  const [newProdCat, setNewProdCat] = useState('Bridal Lehengas');

  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const pendingOrdersCount = orders.filter((o) => o.status === 'pending' || o.status === 'processing').length;
  const lowStockCount = products.filter((p) => p.stockQuantity < 5).length;

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName || !newProdPrice) return;

    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      storeId: store.id,
      name: newProdName,
      description: newProdDesc || 'High quality clothing',
      categoryId: 'cat-1',
      categoryName: newProdCat,
      sku: newProdSku || `SKU-${Math.floor(100 + Math.random() * 900)}`,
      price: Number(newProdPrice),
      compareAtPrice: newProdCompare ? Number(newProdCompare) : undefined,
      sizes: ['S', 'M', 'L', 'XL', 'Free Size'],
      colors: ['Red', 'Blue', 'Pink', 'Navy'],
      stockQuantity: Number(newProdStock),
      images: ['https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop&q=80'],
      isActive: true,
      createdAt: new Date().toISOString().split('T')[0],
    };

    onAddProduct(newProduct);
    setIsAddProductOpen(false);
    setNewProdName('');
    setNewProdDesc('');
    setNewProdPrice('');
    setNewProdCompare('');
    setNewProdSku('');
  };

  return (
    <div className="min-h-screen bg-[#10102B] text-white pb-32">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-950 via-purple-950 to-[#10102B] border-b border-indigo-900/60 py-8 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <img src={store.logo} alt={store.name} className="w-16 h-16 rounded-xl object-cover border border-cyan-400" />
            <div>
              <div className="text-xs text-indigo-400 font-semibold uppercase tracking-wider">Store Owner Dashboard</div>
              <h1 className="text-2xl font-extrabold text-white">{store.name}</h1>
              <p className="text-xs text-indigo-300">{store.city}, {store.state} • Plan: Growth</p>
            </div>
          </div>

          <button
            onClick={() => setIsAddProductOpen(true)}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xs shadow-lg shadow-cyan-500/20 hover:opacity-90 transition"
          >
            <Plus className="w-4 h-4" />
            <span>{t.addProduct}</span>
          </button>
        </div>
      </div>

      {/* Sub Tabs Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="flex items-center space-x-2 overflow-x-auto pb-4 border-b border-indigo-900/60">
          {(['overview', 'products', 'orders', 'customers', 'coupons', 'staff'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveSubTab(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-bold capitalize transition whitespace-nowrap ${
                activeSubTab === tab ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' : 'bg-indigo-950 text-indigo-300 hover:bg-indigo-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content: Overview */}
        {activeSubTab === 'overview' && (
          <div className="space-y-6 pt-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-[#151538]/70 border border-indigo-800/80 p-6 rounded-2xl shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold text-indigo-300">{t.totalRevenue}</span>
                  <DollarSign className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="text-3xl font-extrabold text-emerald-400">₹{totalRevenue.toLocaleString('en-IN')}</div>
                <p className="text-[10px] text-indigo-400 mt-1">+18% from last month</p>
              </div>

              <div className="bg-[#151538]/70 border border-indigo-800/80 p-6 rounded-2xl shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold text-indigo-300">{t.totalOrders}</span>
                  <ShoppingBag className="w-5 h-5 text-cyan-400" />
                </div>
                <div className="text-3xl font-extrabold text-white">{orders.length}</div>
                <p className="text-[10px] text-indigo-400 mt-1">{pendingOrdersCount} pending fulfillment</p>
              </div>

              <div className="bg-[#151538]/70 border border-indigo-800/80 p-6 rounded-2xl shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold text-indigo-300">{t.activeProducts}</span>
                  <StoreIcon className="w-5 h-5 text-purple-400" />
                </div>
                <div className="text-3xl font-extrabold text-white">{products.length}</div>
                <p className="text-[10px] text-indigo-400 mt-1">Across 4 categories</p>
              </div>

              <div className="bg-[#151538]/70 border border-indigo-800/80 p-6 rounded-2xl shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold text-indigo-300">{t.lowStockAlerts}</span>
                  <AlertTriangle className="w-5 h-5 text-pink-400" />
                </div>
                <div className="text-3xl font-extrabold text-pink-400">{lowStockCount}</div>
                <p className="text-[10px] text-indigo-400 mt-1">Items below 5 stock</p>
              </div>
            </div>

            {/* Recent Orders Table */}
            <div className="bg-[#151538]/70 border border-indigo-800/80 rounded-2xl p-6 shadow-xl">
              <h3 className="text-lg font-bold mb-4">Recent Orders</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-indigo-900/80 text-indigo-400">
                      <th className="pb-3 font-semibold">Order #</th>
                      <th className="pb-3 font-semibold">Customer</th>
                      <th className="pb-3 font-semibold">Amount</th>
                      <th className="pb-3 font-semibold">Status</th>
                      <th className="pb-3 font-semibold">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-indigo-950">
                    {orders.map((ord) => (
                      <tr key={ord.id} className="hover:bg-indigo-900/20">
                        <td className="py-3 font-mono text-cyan-300">{ord.orderNumber}</td>
                        <td className="py-3 font-medium">{ord.customerName}</td>
                        <td className="py-3 font-bold text-emerald-400">₹{ord.totalAmount.toLocaleString('en-IN')}</td>
                        <td className="py-3">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] uppercase font-bold ${
                            ord.status === 'delivered' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                          }`}>
                            {ord.status}
                          </span>
                        </td>
                        <td className="py-3 text-indigo-400">{ord.createdAt.split('T')[0]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab Content: Products */}
        {activeSubTab === 'products' && (
          <div className="pt-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Store Catalog ({products.length})</h2>
              <button
                onClick={() => setIsAddProductOpen(true)}
                className="px-4 py-2 rounded-xl bg-cyan-600 text-white font-bold text-xs shadow-md"
              >
                + Add Product
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((prod) => (
                <div key={prod.id} className="bg-[#151538]/70 border border-indigo-800 rounded-2xl overflow-hidden shadow-xl">
                  <div className="aspect-[4/5] bg-indigo-950 relative">
                    <img src={prod.images[0]} alt={prod.name} className="w-full h-full object-cover" />
                    <span className="absolute top-3 right-3 px-2 py-1 rounded bg-black/70 text-[10px] font-bold text-cyan-300">
                      Stock: {prod.stockQuantity}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-bold mb-1 line-clamp-1">{prod.name}</h3>
                    <div className="text-xs font-extrabold text-cyan-400 mb-2">₹{prod.price.toLocaleString('en-IN')}</div>
                    <p className="text-[10px] text-indigo-400 font-mono">SKU: {prod.sku}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab Content: Orders */}
        {activeSubTab === 'orders' && (
          <div className="pt-6">
            <h2 className="text-xl font-bold mb-4">Order Management ({orders.length})</h2>
            <div className="bg-[#151538]/70 border border-indigo-800 rounded-2xl p-6 shadow-xl">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-indigo-900 text-indigo-400">
                    <th className="pb-3">Order #</th>
                    <th className="pb-3">Customer</th>
                    <th className="pb-3">Phone</th>
                    <th className="pb-3">Amount</th>
                    <th className="pb-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-indigo-950">
                  {orders.map((ord) => (
                    <tr key={ord.id}>
                      <td className="py-3 font-mono text-cyan-300">{ord.orderNumber}</td>
                      <td className="py-3 font-semibold">{ord.customerName}</td>
                      <td className="py-3 text-indigo-300">{ord.customerPhone}</td>
                      <td className="py-3 font-bold text-emerald-400">₹{ord.totalAmount}</td>
                      <td className="py-3">
                        <span className="px-2.5 py-1 rounded bg-blue-500/20 text-blue-400 font-bold text-[10px] uppercase">
                          {ord.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab Content: Customers */}
        {activeSubTab === 'customers' && (
          <div className="pt-6">
            <h2 className="text-xl font-bold mb-4">Customer Directory ({customers.length})</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {customers.map((cust) => (
                <div key={cust.id} className="bg-[#151538]/70 border border-indigo-800 rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-cyan-500/20 border border-cyan-500 flex items-center justify-center font-bold text-cyan-400">
                      {cust.name[0]}
                    </div>
                    <div>
                      <h3 className="font-bold text-sm">{cust.name}</h3>
                      <p className="text-xs text-indigo-400">{cust.phone}</p>
                    </div>
                  </div>
                  <div className="text-xs text-indigo-300 space-y-1">
                    <p>Address: {cust.address}</p>
                    <p>Total Orders: <span className="font-bold text-white">{cust.totalOrders}</span></p>
                    <p>Total Spent: <span className="font-bold text-emerald-400">₹{cust.totalSpent.toLocaleString('en-IN')}</span></p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab Content: Coupons */}
        {activeSubTab === 'coupons' && (
          <div className="pt-6">
            <h2 className="text-xl font-bold mb-4">Discount Coupons</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {coupons.map((coup) => (
                <div key={coup.id} className="bg-[#151538]/70 border border-indigo-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
                  <div>
                    <span className="text-xs font-mono font-bold text-cyan-300 px-3 py-1 rounded bg-cyan-500/10 border border-cyan-500/30">
                      {coup.code}
                    </span>
                    <h3 className="text-lg font-extrabold mt-3">{coup.discountPercentage}% OFF</h3>
                    <p className="text-xs text-indigo-400 mt-1">Min. order: ₹{coup.minOrderAmount}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold">Active</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab Content: Staff */}
        {activeSubTab === 'staff' && (
          <div className="pt-6">
            <h2 className="text-xl font-bold mb-4">Store Staff & Permissions ({staff.length})</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {staff.map((st) => (
                <div key={st.id} className="bg-[#151538]/70 border border-indigo-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-sm">{st.name}</h3>
                    <p className="text-xs text-indigo-300">{st.email}</p>
                    <p className="text-[10px] text-cyan-400 capitalize mt-1 font-semibold">{st.role.replace('_', ' ')}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold">Active</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Add Product Modal */}
      {isAddProductOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-lg bg-[#10102B] border border-indigo-800 rounded-2xl shadow-2xl p-6 text-white overflow-y-auto max-h-[90vh]">
            <h3 className="text-lg font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-400">
              Add New Clothing Product
            </h3>
            <form onSubmit={handleProductSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-indigo-300 mb-1">Product Name</label>
                <input
                  type="text"
                  required
                  value={newProdName}
                  onChange={(e) => setNewProdName(e.target.value)}
                  placeholder="e.g. Designer Georgette Saree"
                  className="w-full px-4 py-2 bg-indigo-950 border border-indigo-800 rounded-xl text-sm text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-indigo-300 mb-1">Price (INR ₹)</label>
                  <input
                    type="number"
                    required
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(e.target.value)}
                    placeholder="4999"
                    className="w-full px-4 py-2 bg-indigo-950 border border-indigo-800 rounded-xl text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-indigo-300 mb-1">Compare-at Price</label>
                  <input
                    type="number"
                    value={newProdCompare}
                    onChange={(e) => setNewProdCompare(e.target.value)}
                    placeholder="6999"
                    className="w-full px-4 py-2 bg-indigo-950 border border-indigo-800 rounded-xl text-sm text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-indigo-300 mb-1">SKU</label>
                  <input
                    type="text"
                    value={newProdSku}
                    onChange={(e) => setNewProdSku(e.target.value)}
                    placeholder="YCH-SAR-005"
                    className="w-full px-4 py-2 bg-indigo-950 border border-indigo-800 rounded-xl text-sm text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-indigo-300 mb-1">Stock Quantity</label>
                  <input
                    type="number"
                    value={newProdStock}
                    onChange={(e) => setNewProdStock(e.target.value)}
                    placeholder="10"
                    className="w-full px-4 py-2 bg-indigo-950 border border-indigo-800 rounded-xl text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-indigo-300 mb-1">Category</label>
                <select
                  value={newProdCat}
                  onChange={(e) => setNewProdCat(e.target.value)}
                  className="w-full px-4 py-2 bg-indigo-950 border border-indigo-800 rounded-xl text-sm text-white"
                >
                  <option value="Bridal Lehengas">Bridal Lehengas</option>
                  <option value="Designer Sarees">Designer Sarees</option>
                  <option value="Kurtis & Suits">Kurtis & Suits</option>
                  <option value="Gents Sherwani">Gents Sherwani</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-indigo-300 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={newProdDesc}
                  onChange={(e) => setNewProdDesc(e.target.value)}
                  placeholder="Pure fabric with traditional embroidery..."
                  className="w-full px-4 py-2 bg-indigo-950 border border-indigo-800 rounded-xl text-sm text-white"
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsAddProductOpen(false)}
                  className="w-1/2 py-2.5 rounded-xl bg-indigo-900 text-indigo-200 text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-lg shadow-cyan-600/30"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
