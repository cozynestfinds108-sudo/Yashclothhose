import React, { useState } from 'react';
import { UserRole, Language, Store, Product, Category, Customer, Order, SubscriptionPlan, Subscription, Coupon, Staff, OrderItem } from './types';
import { INITIAL_STORES, INITIAL_PLANS, INITIAL_CATEGORIES, INITIAL_PRODUCTS, INITIAL_CUSTOMERS, INITIAL_ORDERS, INITIAL_SUBSCRIPTIONS, INITIAL_COUPONS, INITIAL_STAFF } from './data/mockData';
import { Navbar } from './components/Navbar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { AuthModal } from './components/AuthModal';
import { CreateStoreModal } from './components/CreateStoreModal';
import { LandingPage } from './pages/LandingPage';
import { StorefrontPage } from './pages/StorefrontPage';
import { StoreOwnerDashboard } from './pages/StoreOwnerDashboard';
import { PlatformAdminDashboard } from './pages/PlatformAdminDashboard';

export default function App() {
  const [currentRole, setCurrentRole] = useState<UserRole>('store_owner');
  const [currentLang, setCurrentLang] = useState<Language>('en');
  const [stores, setStores] = useState<Store[]>(INITIAL_STORES);
  const [activeStoreId, setActiveStoreId] = useState<string>('store-yash-1');
  const [activeTab, setActiveTab] = useState<string>('storefront');

  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [subscriptions] = useState<Subscription[]>(INITIAL_SUBSCRIPTIONS);
  const [plans] = useState<SubscriptionPlan[]>(INITIAL_PLANS);
  const [coupons] = useState<Coupon[]>(INITIAL_COUPONS);
  const [staff] = useState<Staff[]>(INITIAL_STAFF);

  const [cart, setCart] = useState<OrderItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isCreateStoreOpen, setIsCreateStoreOpen] = useState(false);

  const activeStore = stores.find((s) => s.id === activeStoreId) || stores[0];
  const activeProducts = products.filter((p) => p.storeId === activeStore.id);
  const activeCategories = categories.filter((c) => c.storeId === activeStore.id);
  const activeOrders = orders.filter((o) => o.storeId === activeStore.id);
  const activeCustomers = customers.filter((c) => c.storeId === activeStore.id);
  const activeCoupons = coupons.filter((cp) => cp.storeId === activeStore.id);
  const activeStaff = staff.filter((st) => st.storeId === activeStore.id);

  const addToCart = (product: Product, size: string, color: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === product.id && item.size === size && item.color === color);
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id && item.size === size && item.color === color
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          productName: product.name,
          sku: product.sku,
          price: product.price,
          quantity: 1,
          size,
          color,
          image: product.images[0],
        },
      ];
    });
  };

  const updateCartQuantity = (productId: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
    } else {
      setCart((prev) => prev.map((item) => (item.productId === productId ? { ...item, quantity: qty } : item)));
    }
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handlePlaceOrder = (customerName: string, customerPhone: string, customerAddress: string) => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      storeId: activeStore.id,
      orderNumber: `${activeStore.name.slice(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName,
      customerPhone,
      customerAddress,
      items: [...cart],
      subtotal,
      discount: 0,
      shippingFee: 0,
      totalAmount: subtotal,
      status: 'pending',
      paymentMethod: 'whatsapp_cod',
      createdAt: new Date().toISOString(),
    };

    setOrders([newOrder, ...orders]);
    setCart([]);
  };

  const handleAddProduct = (newProd: Product) => {
    setProducts([newProd, ...products]);
  };

  const handleStoreCreated = (newStore: Store) => {
    setStores([...stores, newStore]);
    setActiveStoreId(newStore.id);
    setActiveTab('storefront');
  };

  return (
    <div className="min-h-screen bg-[#10102B] text-white font-sans selection:bg-cyan-500 selection:text-black">
      <Navbar
        currentRole={currentRole}
        setCurrentRole={setCurrentRole}
        currentLang={currentLang}
        setCurrentLang={setCurrentLang}
        activeStore={activeStore}
        stores={stores}
        setActiveStoreId={setActiveStoreId}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cart.reduce((sum, i) => sum + i.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenCreateStore={() => setIsCreateStoreOpen(true)}
      />

      <main>
        {activeTab === 'landing' && (
          <LandingPage
            plans={plans}
            stores={stores}
            onSelectStore={(id) => {
              setActiveStoreId(id);
              setActiveTab('storefront');
            }}
            onOpenCreateStore={() => setIsCreateStoreOpen(true)}
            currentLang={currentLang}
          />
        )}

        {activeTab === 'storefront' && (
          <StorefrontPage
            store={activeStore}
            products={activeProducts}
            categories={activeCategories}
            cart={cart}
            addToCart={addToCart}
            updateCartQuantity={updateCartQuantity}
            removeFromCart={removeFromCart}
            isCartOpen={isCartOpen}
            setIsCartOpen={setIsCartOpen}
            onPlaceOrder={handlePlaceOrder}
            currentLang={currentLang}
          />
        )}

        {activeTab === 'dashboard' && (
          <StoreOwnerDashboard
            store={activeStore}
            products={activeProducts}
            orders={activeOrders}
            customers={activeCustomers}
            coupons={activeCoupons}
            staff={activeStaff}
            onAddProduct={handleAddProduct}
            currentLang={currentLang}
          />
        )}

        {activeTab === 'admin' && (
          <PlatformAdminDashboard
            stores={stores}
            subscriptions={subscriptions}
            plans={plans}
            currentLang={currentLang}
          />
        )}
      </main>

      <MobileBottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentRole={currentRole}
        currentLang={currentLang}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={(email, role) => {
          setCurrentRole(role);
          if (role === 'platform_admin') setActiveTab('admin');
          else if (role === 'store_owner' || role === 'store_staff') setActiveTab('dashboard');
          else setActiveTab('storefront');
        }}
      />

      <CreateStoreModal
        isOpen={isCreateStoreOpen}
        onClose={() => setIsCreateStoreOpen(false)}
        onStoreCreated={handleStoreCreated}
      />
    </div>
  );
}
