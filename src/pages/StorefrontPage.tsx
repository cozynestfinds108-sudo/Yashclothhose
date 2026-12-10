import React, { useState } from 'react';
import { Store, Product, Category, OrderItem, Language } from '../types';
import { translations } from '../i18n';
import { Search, ShoppingBag, MapPin, Phone, CheckCircle, X, Plus, Minus, ArrowRight, ShieldCheck } from 'lucide-react';

interface StorefrontPageProps {
  store: Store;
  products: Product[];
  categories: Category[];
  cart: OrderItem[];
  addToCart: (product: Product, size: string, color: string) => void;
  updateCartQuantity: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  onPlaceOrder: (customerName: string, customerPhone: string, customerAddress: string) => void;
  currentLang: Language;
}

export const StorefrontPage: React.FC<StorefrontPageProps> = ({
  store,
  products,
  categories,
  cart,
  addToCart,
  updateCartQuantity,
  removeFromCart,
  isCartOpen,
  setIsCartOpen,
  onPlaceOrder,
  currentLang,
}) => {
  const t = translations[currentLang];
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');

  // Checkout modal state inside storefront
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [orderConfirmedNumber, setOrderConfirmedNumber] = useState<string | null>(null);

  const filteredProducts = products.filter((p) => {
    const matchesCat = selectedCategory === 'all' || p.categoryId === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch && p.isActive;
  });

  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleOpenProduct = (prod: Product) => {
    setSelectedProduct(prod);
    setSelectedSize(prod.sizes[0] || '');
    setSelectedColor(prod.colors[0] || '');
  };

  const handleAddToCartFromModal = () => {
    if (selectedProduct) {
      addToCart(selectedProduct, selectedSize, selectedColor);
      setSelectedProduct(null);
      setIsCartOpen(true);
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !customerAddress) return;

    onPlaceOrder(customerName, customerPhone, customerAddress);
    setOrderConfirmedNumber(`YCH-${Math.floor(1000 + Math.random() * 9000)}`);
    setIsCheckoutOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#10102B] text-white pb-32">
      {/* Store Header Banner */}
      <div className="relative bg-gradient-to-r from-blue-900/60 via-purple-900/65 to-pink-900/60 border-b border-indigo-900/60 py-12 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-6 text-center md:text-left">
            <img src={store.logo} alt={store.name} className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 border-cyan-400 shadow-2xl shadow-cyan-500/20" />
            <div>
              <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold mb-2">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Verified Clothing Store</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-white">{store.name}</h1>
              <p className="text-xs sm:text-sm text-indigo-300 max-w-xl mb-3">{store.description}</p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs text-indigo-300">
                <span className="flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{store.address}, {store.city}, {store.state}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Phone className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{store.whatsappNumber}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="bg-indigo-950/80 border border-indigo-800/80 rounded-2xl p-4 text-center shadow-xl">
            <div className="text-[10px] uppercase tracking-wider text-indigo-400 font-semibold mb-1">Direct WhatsApp Orders</div>
            <a
              href={`https://wa.me/${store.whatsappNumber.replace(/[^0-9]/g, '')}?text=Hello%20${encodeURIComponent(store.name)},%20I%20would%20like%20to%20inquire%20about%20your%20clothing%20collection.`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 transition"
            >
              <Phone className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Search & Categories Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          {/* Search */}
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-indigo-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchProducts}
              className="w-full pl-10 pr-4 py-2.5 bg-indigo-950/70 border border-indigo-800/80 rounded-xl text-sm focus:outline-none focus:border-cyan-400 text-white shadow-inner"
            />
          </div>

          {/* Categories Filter Chips */}
          <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                selectedCategory === 'all' ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30' : 'bg-indigo-950/80 border border-indigo-800 text-indigo-300 hover:bg-indigo-900'
              }`}
            >
              {t.all}
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                  selectedCategory === cat.id ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30' : 'bg-indigo-950/80 border border-indigo-800 text-indigo-300 hover:bg-indigo-900'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((prod) => (
            <div
              key={prod.id}
              onClick={() => handleOpenProduct(prod)}
              className="bg-[#151538]/70 border border-indigo-800/80 rounded-2xl overflow-hidden shadow-xl hover:border-cyan-500/60 transition group cursor-pointer flex flex-col justify-between"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-indigo-950">
                <img
                  src={prod.images[0]}
                  alt={prod.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-[10px] font-bold text-cyan-300 border border-indigo-700">
                  {prod.categoryName}
                </span>
                {prod.compareAtPrice && prod.compareAtPrice > prod.price && (
                  <span className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-pink-600 text-white text-[10px] font-bold shadow-md">
                    Sale
                  </span>
                )}
              </div>

              <div className="p-4 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="text-sm font-bold text-white group-hover:text-cyan-400 transition mb-1 line-clamp-1">{prod.name}</h3>
                  <p className="text-xs text-indigo-300 mb-3 line-clamp-2">{prod.description}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-indigo-900/60">
                  <div>
                    <span className="text-sm font-extrabold text-cyan-400">₹{prod.price.toLocaleString('en-IN')}</span>
                    {prod.compareAtPrice && (
                      <span className="text-xs text-indigo-400 line-through ml-2">₹{prod.compareAtPrice.toLocaleString('en-IN')}</span>
                    )}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenProduct(prod);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition"
                  >
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl bg-[#10102B] border border-indigo-800 rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 text-white">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-black/60 text-indigo-300 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[4/5] bg-indigo-950">
              <img src={selectedProduct.images[0]} alt={selectedProduct.name} className="w-full h-full object-cover" />
            </div>

            <div className="p-6 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-cyan-400 px-2 py-0.5 rounded bg-cyan-500/10 mb-2 inline-block">
                  {selectedProduct.categoryName}
                </span>
                <h2 className="text-xl font-bold mb-2">{selectedProduct.name}</h2>
                <div className="text-2xl font-extrabold text-cyan-400 mb-4">
                  ₹{selectedProduct.price.toLocaleString('en-IN')}
                </div>
                <p className="text-xs text-indigo-300 mb-6 leading-relaxed">{selectedProduct.description}</p>

                {/* Sizes */}
                <div className="mb-4">
                  <label className="block text-xs font-semibold text-indigo-300 mb-2">Select Size</label>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.sizes.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
                          selectedSize === sz ? 'bg-cyan-600 border-cyan-400 text-white' : 'bg-indigo-950 border-indigo-800 text-indigo-300 hover:bg-indigo-900'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Colors */}
                <div className="mb-6">
                  <label className="block text-xs font-semibold text-indigo-300 mb-2">Select Color</label>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.colors.map((col) => (
                      <button
                        key={col}
                        onClick={() => setSelectedColor(col)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
                          selectedColor === col ? 'bg-purple-600 border-purple-400 text-white' : 'bg-indigo-950 border-indigo-800 text-indigo-300 hover:bg-indigo-900'
                        }`}
                      >
                        {col}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={handleAddToCartFromModal}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:opacity-95 font-bold text-sm text-white shadow-lg shadow-cyan-500/30 transition flex items-center justify-center space-x-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart — ₹{selectedProduct.price.toLocaleString('en-IN')}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#10102B] border-l border-indigo-800 h-full flex flex-col justify-between text-white p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-indigo-900/60 mb-6">
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="w-5 h-5 text-cyan-400" />
                  <h3 className="text-lg font-bold">{t.cart} ({cart.length})</h3>
                </div>
                <button onClick={() => setIsCartOpen(false)} className="p-1 rounded-lg text-indigo-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="text-center py-20 text-indigo-400 text-sm">Your shopping cart is empty.</div>
              ) : (
                <div className="space-y-4 max-h-[calc(100vh-280px)] overflow-y-auto pr-2">
                  {cart.map((item, idx) => (
                    <div key={`${item.productId}-${item.size}-${idx}`} className="flex items-center space-x-3 bg-indigo-950/60 p-3 rounded-xl border border-indigo-800/80">
                      <img src={item.image} alt={item.productName} className="w-16 h-16 rounded-lg object-cover" />
                      <div className="flex-grow">
                        <h4 className="text-xs font-bold line-clamp-1">{item.productName}</h4>
                        <p className="text-[10px] text-indigo-400">Size: {item.size} | Color: {item.color}</p>
                        <div className="text-xs font-extrabold text-cyan-400 mt-1">₹{item.price.toLocaleString('en-IN')}</div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateCartQuantity(item.productId, item.quantity - 1)}
                          className="p-1 rounded bg-indigo-900 hover:bg-indigo-800 text-indigo-200"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.productId, item.quantity + 1)}
                          className="p-1 rounded bg-indigo-900 hover:bg-indigo-800 text-indigo-200"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-indigo-900/60 pt-4 mt-4">
                <div className="flex items-center justify-between mb-4 text-sm font-semibold">
                  <span className="text-indigo-300">Subtotal</span>
                  <span className="text-cyan-400 text-lg font-extrabold">₹{cartSubtotal.toLocaleString('en-IN')}</span>
                </div>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setIsCheckoutOpen(true);
                  }}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:opacity-95 font-bold text-sm text-white shadow-lg shadow-emerald-500/30 transition flex items-center justify-center space-x-2"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-md bg-[#10102B] border border-indigo-800 rounded-2xl shadow-2xl p-6 text-white">
            <div className="flex items-center justify-between pb-4 border-b border-indigo-900/60 mb-6">
              <h3 className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
                Customer Checkout & WhatsApp Order
              </h3>
              <button onClick={() => setIsCheckoutOpen(false)} className="p-1 rounded-lg text-indigo-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-indigo-300 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Pooja Sharma"
                  className="w-full px-4 py-2 bg-indigo-950/60 border border-indigo-800 rounded-xl text-sm focus:outline-none focus:border-cyan-400 text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-indigo-300 mb-1">WhatsApp Phone Number</label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+9198370XXXXX"
                  className="w-full px-4 py-2 bg-indigo-950/60 border border-indigo-800 rounded-xl text-sm focus:outline-none focus:border-cyan-400 text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-indigo-300 mb-1">Delivery Address & Landmark</label>
                <textarea
                  rows={3}
                  required
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="Civil Lines, Near Clock Tower, Kashipur"
                  className="w-full px-4 py-2 bg-indigo-950/60 border border-indigo-800 rounded-xl text-sm focus:outline-none focus:border-cyan-400 text-white"
                />
              </div>

              <div className="p-3 rounded-xl bg-indigo-950/80 border border-indigo-800 text-xs text-indigo-300 flex items-center space-x-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Order will be dispatched by {store.name} with Cash on Delivery / UPI via WhatsApp confirmation.</span>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-600 to-blue-600 hover:opacity-95 font-bold text-sm text-white shadow-lg shadow-emerald-500/30 transition mt-2"
              >
                {t.whatsappCheckout}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Order Confirmed Banner */}
      {orderConfirmedNumber && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-md bg-[#10102B] border border-emerald-500/60 rounded-2xl shadow-2xl p-6 text-center text-white">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center mx-auto mb-4 text-emerald-400">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              {t.orderSuccess}
            </h3>
            <p className="text-xs text-indigo-300 mb-4">
              Order Number: <span className="font-bold text-cyan-300">{orderConfirmedNumber}</span>
            </p>
            <p className="text-xs text-indigo-300 mb-6 leading-relaxed">
              Your order has been transmitted to {store.name} WhatsApp order desk. Our store executive will confirm dispatch shortly.
            </p>
            <button
              onClick={() => setOrderConfirmedNumber(null)}
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 transition"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
