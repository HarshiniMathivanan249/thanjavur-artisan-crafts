import { useState } from 'react';
import { ShoppingBag, Menu, X, Brush } from 'lucide-react';

interface HeaderProps {
  activeTab: 'shop' | 'experiences' | 'legacy' | 'custom' | 'contact';
  setActiveTab: (tab: 'shop' | 'experiences' | 'legacy' | 'custom' | 'contact') => void;
  cartCount: number;
  onOpenCart: () => void;
}

export default function Header({ activeTab, setActiveTab, cartCount, onOpenCart }: HeaderProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const navItems = [
    { id: 'shop', label: 'Home & Shop' },
    { id: 'experiences', label: 'Masterclasses' },
    { id: 'legacy', label: 'The Legacy' },
    { id: 'custom', label: 'Book Custom Doll' },
    { id: 'contact', label: 'Contact Us' }
  ] as const;

  const handleTabClick = (tabId: typeof navItems[number]['id']) => {
    setActiveTab(tabId);
    setIsDrawerOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-heritage-dark text-white border-b border-heritage-gold/20 shadow-md backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => handleTabClick('shop')} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-full bg-heritage-maroon border border-heritage-gold/40 flex items-center justify-center text-heritage-gold group-hover:scale-105 transition-transform">
            <Brush size={20} />
          </div>
          <div className="text-left">
            <span className="block font-serif text-lg md:text-xl font-bold tracking-wider text-heritage-gold leading-none">
              Thanjavur Artisan Crafts
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-sans italic mt-0.5 block">
              Preserving Ancient Traditions
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 lg:space-x-8 text-sm font-sans font-medium tracking-wide">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleTabClick(item.id)}
              className={`pb-1 border-b-2 transition-all cursor-pointer ${
                activeTab === item.id
                  ? 'border-heritage-gold text-heritage-gold font-bold'
                  : 'border-transparent text-gray-300 hover:text-white hover:border-gray-500'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Cart and Hamburger Actions */}
        <div className="flex items-center gap-4">
          <button
            onClick={onOpenCart}
            className="relative p-2 text-gray-300 hover:text-heritage-gold transition-colors hover:bg-white/5 rounded-full cursor-pointer flex items-center gap-1.5"
            aria-label="Open Cart"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-heritage-maroon text-heritage-gold font-bold text-[10px] rounded-full w-5 h-5 flex items-center justify-center border border-heritage-gold/30">
                {cartCount}
              </span>
            )}
          </button>

          {/* Booking Shortcut button */}
          <button
            onClick={() => handleTabClick('custom')}
            className="hidden lg:block bg-heritage-gold hover:bg-yellow-600 text-heritage-dark px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all shadow-md active:scale-95"
          >
            Custom Booking
          </button>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="md:hidden p-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-all cursor-pointer"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex justify-end">
          {/* Backdrop */}
          <div 
            onClick={() => setIsDrawerOpen(false)} 
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
          />

          {/* Drawer container */}
          <aside className="relative w-80 bg-heritage-dark border-l border-heritage-gold/20 h-full p-6 flex flex-col justify-between shadow-2xl">
            <div className="space-y-8">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-heritage-maroon flex items-center justify-center text-heritage-gold">
                    <Brush size={16} />
                  </div>
                  <span className="font-serif font-bold text-sm text-heritage-gold">Artisan Collections</span>
                </div>
                <button 
                  onClick={() => setIsDrawerOpen(false)}
                  className="text-gray-400 hover:text-white p-1 hover:bg-white/5 rounded-full"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Nav Links */}
              <nav className="flex flex-col gap-4 font-sans text-sm">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleTabClick(item.id)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                      activeTab === item.id
                        ? 'bg-heritage-maroon text-heritage-gold font-bold border border-heritage-gold/30 shadow-md'
                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{item.label}</span>
                    {activeTab === item.id && <span className="w-1.5 h-1.5 rounded-full bg-heritage-gold" />}
                  </button>
                ))}
              </nav>
            </div>

            {/* Quick Contact Block in Drawer */}
            <div className="bg-heritage-maroon/20 border border-heritage-gold/20 p-4 rounded-xl text-xs space-y-2">
              <p className="font-serif text-heritage-gold font-bold">Harshini Mathivanan</p>
              <p className="text-gray-300">WhatsApp: +91 93618 99359</p>
              <p className="text-gray-400 break-all">harshinimathivanan02@gmail.com</p>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
