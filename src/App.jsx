import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Search } from 'lucide-react';
import { PRODUCTS, CATEGORIES, TIME_SLOTS, DELIVERY_FEE } from './data/products';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import OrderReceipt from './components/OrderReceipt';
import './App.css';

function App() {
  const [view, setView] = useState('shop');
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    date: '',
    timeSlot: '',
    payment: 'mpesa',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [order, setOrder] = useState(null);

  // Filter products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Cart functions
  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(item => item.id !== id));

  const updateQuantity = (id, change) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + change;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const timeSlotLabel = TIME_SLOTS.find(s => s.id === formData.timeSlot)?.label || '';
    
    const orderData = {
      orderNumber: `KE-${Date.now().toString(36).toUpperCase()}`,
      customer: { 
        name: formData.name, 
        phone: formData.phone, 
        email: formData.email,
        address: formData.address 
      },
      pickup: { date: formData.date, timeSlot: timeSlotLabel },
      payment: formData.payment,
      items: cart,
      subtotal,
      deliveryFee: DELIVERY_FEE,
      total: subtotal + DELIVERY_FEE,
      notes: formData.notes,
      timestamp: new Date().toISOString()
    };
    
    setOrder(orderData);
    setIsSubmitting(false);
    setView('success');
  };

  const handleNewOrder = () => {
    setCart([]);
    setFormData({
      name: '',
      phone: '',
      email: '',
      address: '',
      date: '',
      timeSlot: '',
      payment: 'mpesa',
      notes: ''
    });
    setOrder(null);
    setView('shop');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <h1 className="logo" onClick={() => setView('shop')}>
            🛒 Kenya Supermarket
          </h1>
          
          {view === 'shop' && (
            <div className="search-bar">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          )}
          
          <button className="cart-btn" onClick={() => setView('cart')}>
            <ShoppingCart size={20} />
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        <AnimatePresence mode="wait">
          {/* Shop View */}
          {view === 'shop' && (
            <motion.div
              key="shop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Category Filter */}
              <div className="category-filter">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    className={`category-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat.id)}
                  >
                    {cat.icon} {cat.name}
                  </button>
                ))}
              </div>

              {/* Products Grid */}
              <div className="products-grid">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addToCart}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {/* Cart View */}
          {view === 'cart' && (
            <motion.div
              key="cart"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
            >
              <Cart
                cart={cart}
                onUpdateQty={updateQuantity}
                onRemove={removeFromCart}
                onCheckout={() => setView('checkout')}
                onBack={() => setView('shop')}
              />
            </motion.div>
          )}

          {/* Checkout View */}
          {view === 'checkout' && (
            <motion.div
              key="checkout"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
            >
              <Checkout
                formData={formData}
                onInputChange={handleInputChange}
                onSubmit={handleSubmitOrder}
                onBack={() => setView('cart')}
                isSubmitting={isSubmitting}
              />
            </motion.div>
          )}

          {/* Success View */}
          {view === 'success' && order && (
            <OrderReceipt order={order} onNewOrder={handleNewOrder} />
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>© 2026 Kenya Supermarket Pre-Order System • Fresh groceries, delivered your way 🇰🇪</p>
        <p>📞 0700 123 456 | 📧 orders@kenyasupermarket.co.ke | 📍 Nairobi, Kenya</p>
      </footer>
    </div>
  );
}

export default App;