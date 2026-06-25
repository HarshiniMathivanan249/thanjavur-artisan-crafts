import { useState } from 'react';
import { ShoppingBag, X, Check, Trash2, ArrowRight } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import RazorpayModal from './components/RazorpayModal';

// Views
import ShopView from './views/ShopView';
import ExperiencesView from './views/ExperiencesView';
import LegacyView from './views/LegacyView';
import CustomDollView from './views/CustomDollView';
import ContactView from './views/ContactView';

// Types
import { Product, CartItem } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'shop' | 'experiences' | 'legacy' | 'custom' | 'contact'>('shop');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsDrawerCartOpen] = useState(false);
  
  // Payment Modal States
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState(0);
  const [paymentTitle, setPaymentTitle] = useState('');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Cart operations
  const handleAddToCart = (product: Product, size?: string, finish?: string) => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) => item.product.id === product.id && item.size === size && item.colorFinish === finish
      );

      if (existingItemIndex > -1) {
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex].quantity += 1;
        return updatedCart;
      }

      return [...prevCart, { product, quantity: 1, size: size || 'Medium', colorFinish: finish || 'Standard' }];
    });
  };

  const handleRemoveFromCart = (index: number) => {
    setCart((prevCart) => prevCart.filter((_, i) => i !== index));
  };

  const handleUpdateQuantity = (index: number, newQty: number) => {
    if (newQty < 1) return;
    setCart((prevCart) => {
      const updatedCart = [...prevCart];
      updatedCart[index].quantity = newQty;
      return updatedCart;
    });
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  // Unified payment trigger
  const handleInitiatePayment = (amount: number, title: string) => {
    setPaymentAmount(amount);
    setPaymentTitle(title);
    setIsPaymentOpen(true);
  };

  const handlePaymentSuccess = () => {
    setSuccessMessage(`Success! Payment of ₹${paymentAmount.toLocaleString('en-IN')} received. We have notified Harshini and assigned master Murugan Pillai to your order.`);
    setCart([]); // Clear cart on success
    setIsDrawerCartOpen(false);
    setTimeout(() => {
      setSuccessMessage(null);
    }, 8000);
  };

  const handleCartCheckout = () => {
    if (cart.length === 0) return;
    handleInitiatePayment(cartSubtotal, `Shopping Cart Order (${cartCount} items)`);
  };

  const handleQuickBook = (product: Product) => {
    // Navigate directly to Custom booking
    setActiveTab('custom');
  };

  return (
    <div className="min-h-screen flex flex-col justify-between font-sans bg-heritage-ivory/20">
      
      {/* Dynamic Success message alert toast */}
      {successMessage && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 w-full max-w-xl px-4 animate-bounce">
          <div className="bg-emerald-950 text-emerald-100 border-2 border-heritage-gold rounded-2xl p-4 shadow-2xl flex items-start gap-3">
            <div className="bg-emerald-800 text-white rounded-full p-1.5 shrink-0 mt-0.5">
              <Check size={18} />
            </div>
            <div className="text-xs space-y-1">
              <p className="font-bold text-sm text-heritage-gold">Order Confirmed Successfully!</p>
              <p>{successMessage}</p>
              <p className="pt-2 text-[10px] text-gray-400">
                You will receive progress photos via WhatsApp at <strong>9361899359</strong>.
              </p>
            </div>
            <button 
              onClick={() => setSuccessMessage(null)}
              className="text-gray-400 hover:text-white p-1 ml-auto"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Common Header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        cartCount={cartCount} 
        onOpenCart={() => setIsDrawerCartOpen(true)}
      />

      {/* Main Body View Layout */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {activeTab === 'shop' && (
          <ShopView 
            onAddToCart={handleAddToCart} 
            onQuickBook={handleQuickBook} 
          />
        )}
        {activeTab === 'experiences' && (
          <ExperiencesView 
            onInitiatePayment={handleInitiatePayment} 
          />
        )}
        {activeTab === 'legacy' && (
          <LegacyView />
        )}
        {activeTab === 'custom' && (
          <CustomDollView 
            onInitiatePayment={handleInitiatePayment} 
          />
        )}
        {activeTab === 'contact' && (
          <ContactView />
        )}
      </main>

      {/* Common Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* Cart Drawer Slide-Over */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div 
            onClick={() => setIsDrawerCartOpen(false)} 
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
          />

          {/* Drawer Body */}
          <aside className="relative w-full max-w-md bg-white h-full p-6 shadow-2xl flex flex-col justify-between border-l border-heritage-gold/20 font-sans text-xs">
            <div className="space-y-6 flex-grow flex flex-col overflow-hidden">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 shrink-0">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="text-heritage-maroon" size={20} />
                  <h3 className="font-serif text-lg font-bold text-heritage-dark">Your Shopping Cart</h3>
                </div>
                <button 
                  onClick={() => setIsDrawerCartOpen(false)}
                  className="text-gray-400 hover:text-black p-1 hover:bg-slate-100 rounded-full cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Cart List */}
              {cart.length === 0 ? (
                <div className="flex-grow flex flex-col items-center justify-center text-center space-y-4">
                  <p className="text-gray-400 font-serif italic text-sm">Your shopping cart is empty.</p>
                  <button
                    onClick={() => {
                      setIsDrawerCartOpen(false);
                      setActiveTab('shop');
                    }}
                    className="bg-heritage-maroon text-heritage-gold px-4 py-2 rounded-lg font-bold text-xs uppercase"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                <div className="flex-grow overflow-y-auto pr-1 space-y-4">
                  {cart.map((item, index) => (
                    <div 
                      key={`${item.product.id}_${index}`}
                      className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex gap-4 relative group"
                    >
                      <img 
                        src={item.product.image} 
                        alt={item.product.name} 
                        className="w-16 h-20 object-cover rounded-lg border border-gray-200 bg-white"
                      />
                      <div className="flex-grow space-y-1 pr-6">
                        <span className="text-[10px] text-heritage-maroon font-bold uppercase tracking-wider block">
                          {item.product.category}
                        </span>
                        <h4 className="font-serif text-sm font-bold text-heritage-dark leading-tight line-clamp-1">
                          {item.product.name}
                        </h4>
                        <p className="text-[10px] text-gray-500 font-sans italic">
                          Specs: {item.size} • {item.colorFinish}
                        </p>
                        
                        {/* Quantity controller */}
                        <div className="flex items-center gap-3 pt-2">
                          <div className="flex items-center border border-gray-200 rounded-md overflow-hidden bg-white">
                            <button
                              type="button"
                              onClick={() => handleUpdateQuantity(index, item.quantity - 1)}
                              className="w-7 h-7 flex items-center justify-center font-bold hover:bg-slate-100 text-xs"
                            >
                              -
                            </button>
                            <span className="w-8 text-center text-xs font-bold text-heritage-dark">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => handleUpdateQuantity(index, item.quantity + 1)}
                              className="w-7 h-7 flex items-center justify-center font-bold hover:bg-slate-100 text-xs"
                            >
                              +
                            </button>
                          </div>
                          
                          <span className="font-bold text-heritage-maroon text-xs">
                            ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>

                      {/* Remove item */}
                      <button
                        onClick={() => handleRemoveFromCart(index)}
                        className="absolute top-4 right-4 text-gray-400 hover:text-rose-600 p-1 rounded-full hover:bg-white shadow-xs opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Remove product"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Check out Footer block */}
            {cart.length > 0 && (
              <div className="border-t border-gray-100 pt-6 space-y-4 shrink-0 font-sans">
                <div className="space-y-1.5 text-xs text-gray-500">
                  <div className="flex justify-between">
                    <span>Order Subtotal</span>
                    <span className="font-bold text-slate-800">₹{cartSubtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Standard Shipping</span>
                    <span className="text-emerald-600 font-bold uppercase text-[10px]">FREE</span>
                  </div>
                  <div className="flex justify-between items-end pt-3 border-t border-slate-100">
                    <span className="text-sm font-bold uppercase text-heritage-dark">Grand Total</span>
                    <span className="text-xl font-serif font-bold text-heritage-maroon">
                      ₹{cartSubtotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCartCheckout}
                  className="w-full bg-heritage-maroon hover:bg-red-950 text-heritage-gold py-4 rounded-xl font-bold text-xs uppercase tracking-widest shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Pay Securely via Razorpay</span>
                  <ArrowRight size={14} />
                </button>
                <p className="text-[10px] text-center text-gray-400 italic">
                  * Instant UPI QR Code and Test Card modes supported.
                </p>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* Unified Razorpay Checkout Modal Overlay */}
      <RazorpayModal 
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        amount={paymentAmount}
        paymentTitle={paymentTitle}
        customerName="Patron of Thanjavur"
        customerEmail="harshinimathivanan02@gmail.com"
        customerPhone="9361899359"
        onPaymentSuccess={handlePaymentSuccess}
      />

    </div>
  );
}
