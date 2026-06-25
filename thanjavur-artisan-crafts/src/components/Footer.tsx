import { Phone, Mail, MapPin, ExternalLink, Calendar, ShoppingBag, ShieldCheck } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: 'shop' | 'experiences' | 'legacy' | 'custom' | 'contact') => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-heritage-dark text-white border-t-4 border-heritage-gold font-sans pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
        
        {/* Brand Column */}
        <div className="md:col-span-4 space-y-6">
          <div className="flex flex-col">
            <span className="font-serif text-2xl font-bold tracking-widest text-heritage-gold">
              Thanjavur Artisan Crafts
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold italic mt-1">
              By Harshini Mathivanan
            </span>
          </div>
          
          <p className="text-gray-400 text-sm leading-relaxed italic font-serif">
            "Preserving the timeless art of Thanjavur — handcrafted dolls, paintings, and traditional crafts brought to you directly from artisan families in the City of Temples."
          </p>

          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-heritage-gold uppercase tracking-wider">Certified:</span>
            <span className="bg-heritage-maroon/50 border border-heritage-gold/30 px-2.5 py-1 text-[10px] font-bold tracking-wide rounded">
              GI Tag Approved
            </span>
            <span className="bg-heritage-maroon/50 border border-heritage-gold/30 px-2.5 py-1 text-[10px] font-bold tracking-wide rounded">
              100% Authentic
            </span>
          </div>
        </div>

        {/* Quick Nav Links */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-heritage-gold">
            Navigation
          </h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>
              <button 
                onClick={() => setActiveTab('shop')} 
                className="hover:text-heritage-gold transition-colors text-left font-medium cursor-pointer"
              >
                Home &amp; Shop
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActiveTab('experiences')} 
                className="hover:text-heritage-gold transition-colors text-left font-medium cursor-pointer"
              >
                Live Masterclasses
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActiveTab('legacy')} 
                className="hover:text-heritage-gold transition-colors text-left font-medium cursor-pointer"
              >
                Our Legacy &amp; Story
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActiveTab('custom')} 
                className="hover:text-heritage-gold transition-colors text-left font-medium cursor-pointer"
              >
                Book Custom Doll
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActiveTab('contact')} 
                className="hover:text-heritage-gold transition-colors text-left font-medium cursor-pointer"
              >
                Contact &amp; FAQ
              </button>
            </li>
          </ul>
        </div>

        {/* Categories / Products */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-heritage-gold">
            Our Crafts
          </h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><button onClick={() => setActiveTab('shop')} className="hover:text-heritage-gold transition-colors text-left">Dancing Dolls (Thalaiyatti)</button></li>
            <li><button onClick={() => setActiveTab('shop')} className="hover:text-heritage-gold transition-colors text-left">Tanjore Gold Paintings</button></li>
            <li><button onClick={() => setActiveTab('shop')} className="hover:text-heritage-gold transition-colors text-left">Bronze Temple Sculptures</button></li>
            <li><button onClick={() => setActiveTab('shop')} className="hover:text-heritage-gold transition-colors text-left">Traditional Brass Lamps</button></li>
            <li><button onClick={() => setActiveTab('shop')} className="hover:text-heritage-gold transition-colors text-left">Heritage Handloom Silk</button></li>
          </ul>
        </div>

        {/* Real Contact Info (Requested by user) */}
        <div className="md:col-span-4 space-y-4 text-sm text-gray-300">
          <h4 className="text-xs font-bold uppercase tracking-widest text-heritage-gold">
            Direct Contact
          </h4>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-heritage-gold shrink-0 mt-0.5" />
              <span>No. 14, Artisan Street, Near Brihadeeswarar Temple, Thanjavur — 613001, Tamil Nadu, India</span>
            </div>
            
            {/* Real phone/whatsapp */}
            <div className="flex items-center gap-3">
              <Phone size={18} className="text-heritage-gold shrink-0" />
              <div>
                <a href="https://wa.me/919361899359" target="_blank" rel="noopener noreferrer" className="font-bold hover:text-heritage-gold transition-colors flex items-center gap-1.5">
                  +91 93618 99359
                  <ExternalLink size={12} className="opacity-60" />
                </a>
                <span className="text-[10px] text-gray-400 block italic leading-none mt-0.5">WhatsApp / Call for Custom Orders</span>
              </div>
            </div>

            {/* Real email */}
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-heritage-gold shrink-0" />
              <div>
                <a href="mailto:harshinimathivanan02@gmail.com" className="font-medium hover:text-heritage-gold transition-colors break-all">
                  harshinimathivanan02@gmail.com
                </a>
                <span className="text-[10px] text-gray-400 block italic leading-none mt-0.5">Response within 24 Hours</span>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <a 
              href="https://wa.me/919361899359" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold uppercase tracking-wider py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 text-xs transition-colors shadow-sm"
            >
              <span>Instant Chat on WhatsApp</span>
            </a>
          </div>
        </div>

      </div>

      {/* Trust bar & secure payments badges */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400 font-sans text-center md:text-left">
        <p>© {currentYear} Thanjavur Artisan Crafts by Harshini Mathivanan. All rights reserved.</p>
        
        <div className="flex items-center gap-4 flex-wrap justify-center">
          <span className="flex items-center gap-1">
            <ShieldCheck size={14} className="text-heritage-gold" />
            Secure Payments via Razorpay &amp; UPI
          </span>
          <div className="flex gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
            <span className="border border-white/20 px-2 py-0.5 rounded bg-white/5">Razorpay Test</span>
            <span className="border border-white/20 px-2 py-0.5 rounded bg-white/5">UPI Scan</span>
            <span className="border border-white/20 px-2 py-0.5 rounded bg-white/5">COD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
