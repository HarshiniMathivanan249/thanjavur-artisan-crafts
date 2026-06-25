import { useState, FormEvent } from 'react';
import { User, Phone, Mail, FileText, Gift, Calendar, MapPin, ShieldCheck, Check } from 'lucide-react';
import { CustomBooking } from '../types';

interface CustomDollViewProps {
  onInitiatePayment: (amount: number, title: string) => void;
}

const DOLL_TYPES = [
  { id: 'classic', name: 'Classic Thalaiyatti Bommai', basePrice: 1800, description: 'Traditional bobblehead with standard red and gold skirts.' },
  { id: 'bharatanatyam', name: 'Bharatanatyam Dancer Doll', basePrice: 2400, description: 'Elegantly posed dancer displaying traditional classical mudras.' },
  { id: 'deity', name: 'Temple Deity Figure', basePrice: 3200, description: 'Custom clay sculpture of a traditional temple guardian or deity.' },
  { id: 'couple', name: 'Bride & Groom Pair Doll', basePrice: 4500, description: 'Ideal for wedding gifts, custom sculpted to mirror the couple.' },
  { id: 'king', name: 'Royal Chola King Figure', basePrice: 3800, description: 'Royal figure honoring imperial Chola dynasty kings.' },
  { id: 'portrait', name: 'Personalized Portrait Doll', basePrice: 5500, description: 'Customized to mirror facial details from your shared photographs.' }
];

const SIZES = [
  { id: 'small', label: 'Small (6")', extraPrice: 0 },
  { id: 'medium', label: 'Medium (10")', extraPrice: 300 },
  { id: 'large', label: 'Large (14")', extraPrice: 600 },
  { id: 'xl', label: 'XL (18")', extraPrice: 1000 }
];

const FINISHES = [
  { id: 'gold_red', label: 'Gold & Red Traditional', color: '#D4AF37' },
  { id: 'blue_gold', label: 'Royal Blue & Gold', color: '#1E3A8A' },
  { id: 'emerald', label: 'Emerald & Silver', color: '#047857' },
  { id: 'maroon', label: 'Deep Maroon Classic', color: '#781C1C' },
  { id: 'custom', label: 'Custom Specification', color: 'gradient' }
];

export default function CustomDollView({ onInitiatePayment }: CustomDollViewProps) {
  // Form States
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedDoll, setSelectedDoll] = useState('classic');
  const [selectedSize, setSelectedSize] = useState('medium');
  const [selectedFinish, setSelectedFinish] = useState('gold_red');
  const [quantity, setQuantity] = useState(1);
  const [customInstructions, setCustomInstructions] = useState('');
  const [occasion, setOccasion] = useState('Home Decor');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'upi'>('upi');

  // Find active selections
  const activeDoll = DOLL_TYPES.find(d => d.id === selectedDoll) || DOLL_TYPES[0];
  const activeSize = SIZES.find(s => s.id === selectedSize) || SIZES[0];

  // Calculate pricing
  const basePrice = activeDoll.basePrice;
  const extraSizePrice = activeSize.extraPrice;
  const customizationFee = customInstructions ? 400 : 0;
  const totalSinglePrice = basePrice + extraSizePrice + customizationFee;
  const totalAmount = totalSinglePrice * quantity;
  const advanceAmount = Math.round(totalAmount * 0.5);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || !email || !address) {
      alert('Please fill out all required fields marked with *');
      return;
    }

    const title = `Custom Doll Order: ${activeDoll.name} (${activeSize.label}, Qty: ${quantity})`;
    onInitiatePayment(advanceAmount, title);
  };

  return (
    <div className="space-y-12 pb-12">
      
      {/* Step Progress indicators */}
      <section className="bg-heritage-cream/40 border border-heritage-gold/20 p-6 md:p-8 rounded-2xl flex items-center justify-between font-sans">
        <div className="flex flex-col">
          <span className="text-[10px] text-heritage-maroon uppercase tracking-[0.2em] font-bold">Commission Center</span>
          <h2 className="font-serif text-2xl font-bold text-heritage-dark mt-1">Design Your Custom Doll</h2>
        </div>
        <div className="hidden sm:flex gap-6 text-xs font-bold text-gray-400">
          <span className="text-heritage-maroon font-black flex items-center gap-1">1. Customize <Check size={14} /></span>
          <span className="text-heritage-maroon font-black flex items-center gap-1">2. Review <Check size={14} /></span>
          <span className="text-gray-500">3. Pay Advance (50%)</span>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Step Form (Left Column) */}
        <form onSubmit={handleSubmit} className="lg:col-span-8 bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm space-y-8 font-sans text-xs">
          
          {/* Step 1: Customer Details */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-bold text-heritage-dark border-b border-gray-100 pb-2 flex items-center gap-2">
              <User size={16} className="text-heritage-gold" />
              1. Customer Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="font-bold text-gray-600 uppercase tracking-wider">Full Name *</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Priya Subramaniam"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-hidden focus:border-heritage-maroon"
                />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-gray-600 uppercase tracking-wider">WhatsApp Phone *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="9361899359"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-hidden focus:border-heritage-maroon"
                />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-gray-600 uppercase tracking-wider">Email Address *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="harshinimathivanan02@gmail.com"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-hidden focus:border-heritage-maroon"
                />
              </div>
            </div>
          </div>

          {/* Step 2: Choose Doll Type */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-bold text-heritage-dark border-b border-gray-100 pb-2 flex items-center gap-2">
              <Gift size={16} className="text-heritage-gold" />
              2. Select Doll Type
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {DOLL_TYPES.map((doll) => (
                <div key={doll.id} className="relative">
                  <input
                    type="radio"
                    id={`doll_${doll.id}`}
                    name="dollType"
                    checked={selectedDoll === doll.id}
                    onChange={() => setSelectedDoll(doll.id)}
                    className="hidden peer"
                  />
                  <label 
                    htmlFor={`doll_${doll.id}`}
                    className="block p-4 rounded-xl border-2 border-gray-100 bg-white hover:border-heritage-gold/50 cursor-pointer transition-all peer-checked:border-heritage-maroon peer-checked:bg-heritage-ivory h-full space-y-2 text-center"
                  >
                    <span className="block font-bold text-xs text-heritage-dark">{doll.name}</span>
                    <span className="block text-[10px] text-gray-400 font-medium leading-relaxed">{doll.description}</span>
                    <span className="block text-xs font-bold text-heritage-maroon pt-1">From ₹{doll.basePrice.toLocaleString('en-IN')}</span>
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Step 3: Size & Quantity */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            <div className="space-y-3">
              <label className="font-bold text-gray-600 uppercase tracking-wider">Doll Height Size *</label>
              <div className="grid grid-cols-2 gap-2">
                {SIZES.map((size) => (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => setSelectedSize(size.id)}
                    className={`py-2 px-3 border rounded-lg text-xs font-bold transition-all ${
                      selectedSize === size.id
                        ? 'border-heritage-maroon bg-heritage-ivory text-heritage-maroon font-bold'
                        : 'border-gray-200 bg-white text-gray-600 hover:border-heritage-gold'
                    }`}
                  >
                    {size.label} {size.extraPrice > 0 ? `(+₹${size.extraPrice})` : ''}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="font-bold text-gray-600 uppercase tracking-wider">Order Quantity</label>
              <div className="flex items-center border border-gray-200 rounded-lg w-fit overflow-hidden bg-slate-50">
                <button
                  type="button"
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                  className="w-10 h-10 flex items-center justify-center font-bold text-lg hover:bg-gray-200"
                >
                  -
                </button>
                <span className="w-12 text-center font-bold text-sm text-heritage-dark">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(prev => prev + 1)}
                  className="w-10 h-10 flex items-center justify-center font-bold text-lg hover:bg-gray-200"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Step 4: Finishing Color Palette */}
          <div className="space-y-3">
            <label className="font-bold text-gray-600 uppercase tracking-wider">Preferred Color Finish</label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {FINISHES.map((finish) => (
                <button
                  key={finish.id}
                  type="button"
                  onClick={() => setSelectedFinish(finish.id)}
                  className={`p-3 border rounded-xl flex items-center gap-2 justify-center transition-all ${
                    selectedFinish === finish.id
                      ? 'border-heritage-maroon bg-heritage-ivory text-heritage-maroon font-bold'
                      : 'border-gray-100 bg-white text-gray-600 hover:border-heritage-gold'
                  }`}
                >
                  {finish.color === 'gradient' ? (
                    <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-r from-red-500 via-blue-500 to-yellow-500 border border-white shrink-0" />
                  ) : (
                    <span style={{ backgroundColor: finish.color }} className="w-3.5 h-3.5 rounded-full border border-white shrink-0" />
                  )}
                  <span className="text-[10px] font-sans truncate">{finish.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 5: Custom Instructions & Address */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-bold text-heritage-dark border-b border-gray-100 pb-2 flex items-center gap-2">
              <FileText size={16} className="text-heritage-gold" />
              3. Design Instructions &amp; Shipping
            </h3>
            
            <div className="space-y-1">
              <label className="font-bold text-gray-600 uppercase tracking-wider">Detailed Design Instructions</label>
              <textarea
                value={customInstructions}
                onChange={(e) => setCustomInstructions(e.target.value)}
                placeholder="Describe dress colors, patterns, inscriptions, names to be written, specific reference portraits (WhatsApp details after booking), or traditional motifs you prefer."
                rows={3}
                className="w-full p-3 border border-gray-200 rounded-lg text-sm focus:outline-hidden focus:border-heritage-maroon"
              />
              <span className="text-[10px] text-gray-400 italic">Adding custom descriptions incurs a minor artisan surcharge of ₹400.</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="font-bold text-gray-600 uppercase tracking-wider">Occasion / Gifting Purpose</label>
                <select
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-hidden focus:border-heritage-maroon"
                >
                  <option>Home Decor</option>
                  <option>Wedding Anniversary</option>
                  <option>House Warming Gifting</option>
                  <option>Traditional Golu Display</option>
                  <option>Corporate Souvenir</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="font-bold text-gray-600 uppercase tracking-wider">Preferred Delivery Date *</label>
                <input
                  type="date"
                  required
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-hidden"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-gray-600 uppercase tracking-wider">Full Delivery Address *</label>
              <textarea
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Complete street address, apartment, landmarks, city, state, and PIN code."
                rows={2}
                className="w-full p-3 border border-gray-200 rounded-lg text-sm focus:outline-hidden focus:border-heritage-maroon"
              />
            </div>
          </div>

          {/* Payment gateway selection */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-bold text-heritage-dark border-b border-gray-100 pb-2">
              4. Payment &amp; Terms
            </h3>
            
            <div className="space-y-3">
              <label className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl cursor-pointer hover:border-heritage-maroon/50 transition-all">
                <div className="flex items-start gap-3">
                  <input
                    type="radio"
                    name="bookingPayment"
                    checked={paymentMethod === 'upi'}
                    onChange={() => setPaymentMethod('upi')}
                    className="text-heritage-maroon focus:ring-heritage-maroon mt-1 border-gray-300"
                  />
                  <div>
                    <span className="block text-sm font-bold text-heritage-dark">UPI Instant Transfer (Recommended)</span>
                    <span className="block text-[10px] text-gray-400">Scan QR Code or pay instantly using BHIM, GPay, PhonePe</span>
                  </div>
                </div>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded">Fastest</span>
              </label>

              <label className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl cursor-pointer hover:border-heritage-maroon/50 transition-all">
                <div className="flex items-start gap-3">
                  <input
                    type="radio"
                    name="bookingPayment"
                    checked={paymentMethod === 'razorpay'}
                    onChange={() => setPaymentMethod('razorpay')}
                    className="text-heritage-maroon focus:ring-heritage-maroon mt-1 border-gray-300"
                  />
                  <div>
                    <span className="block text-sm font-bold text-heritage-dark">Razorpay Secure Checkout</span>
                    <span className="block text-[10px] text-gray-400">Cards, NetBanking, and wallets with test keys</span>
                  </div>
                </div>
                <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded">Gateway</span>
              </label>
            </div>
          </div>

          {/* Confirm Button */}
          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-heritage-maroon hover:bg-red-950 text-white font-sans font-bold text-sm uppercase tracking-widest py-4 rounded-xl shadow-lg transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Confirm &amp; Pay Booking Advance (₹{advanceAmount.toLocaleString('en-IN')})</span>
            </button>
            <p className="text-center text-[10px] text-gray-400 italic mt-3 font-sans">
              By submitting, you authorize master craftsman Murugan Pillai to begin sculpting your doll upon receipt of the advance.
            </p>
          </div>

        </form>

        {/* Sidebar Summary (Right Column) */}
        <aside className="lg:col-span-4 font-sans text-xs">
          <div className="bg-white rounded-2xl shadow-sm border border-heritage-gold/10 p-6 space-y-6 sticky top-28">
            <h3 className="font-serif text-lg font-bold text-heritage-dark border-b border-gray-100 pb-3">
              Booking Summary
            </h3>

            {/* Spec breakdown */}
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500 font-medium">Base Doll Model:</span>
                <span className="font-bold text-heritage-dark max-w-[150px] text-right truncate">{activeDoll.name}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500 font-medium">Height Size:</span>
                <span className="font-bold text-heritage-dark">{activeSize.label}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500 font-medium">Quantity:</span>
                <span className="font-bold text-heritage-dark">{quantity} Item(s)</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500 font-medium">Color finish:</span>
                <span className="font-bold text-heritage-dark capitalize">{selectedFinish.replace('_', ' ')}</span>
              </div>
            </div>

            {/* Cost Summary Box */}
            <div className="pt-4 border-t border-gray-100 space-y-2 font-medium">
              <div className="flex justify-between text-gray-500">
                <span>Base Model Price</span>
                <span>₹{basePrice.toLocaleString('en-IN')}</span>
              </div>
              {extraSizePrice > 0 && (
                <div className="flex justify-between text-gray-500">
                  <span>Size Surcharge</span>
                  <span>+₹{extraSizePrice.toLocaleString('en-IN')}</span>
                </div>
              )}
              {customizationFee > 0 && (
                <div className="flex justify-between text-gray-500">
                  <span>Artisan Custom Surcharge</span>
                  <span>+₹{customizationFee.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-500">
                <span>Packaging &amp; Delivery</span>
                <span className="text-emerald-600 font-bold">FREE</span>
              </div>
            </div>

            {/* Totals */}
            <div className="pt-4 border-t-2 border-heritage-gold/20 space-y-3">
              <div className="flex justify-between items-end">
                <span className="text-xs font-bold uppercase text-gray-700">Total Doll Value</span>
                <span className="text-xl font-serif font-bold text-heritage-maroon">
                  ₹{totalAmount.toLocaleString('en-IN')}
                </span>
              </div>
              
              <div className="bg-heritage-ivory p-4 rounded-xl border border-heritage-gold/20 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-heritage-dark">Advance Due Now (50%):</span>
                  <span className="font-black text-heritage-maroon text-base">₹{advanceAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between items-center text-[10px] text-gray-400">
                  <span>Remaining Balance:</span>
                  <span>₹{(totalAmount - advanceAmount).toLocaleString('en-IN')} on dispatch</span>
                </div>
              </div>
            </div>

            {/* Small bio of assigned maker */}
            <div className="bg-slate-50 rounded-xl p-4 border border-gray-100 flex items-center gap-3">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcbCyR6HyJ2m3bXZysHRjqPqr8mU2b_WJpOSdRH0dwnpXrbfjRYBjJO_W3Ha-dGTuiL3zo-p3qlftFv_fViquAORsZxLVZt9a2QRoYYSBfnGIarx2L4cFJnwgm8g8s7xS2nCSUXYat3rNdUsQ7Pgr-lHpEKN5osuIZJVgVvyWwlmGEaGs9uCqwVZ_2b-YhnfqY-pFq0DFZwABE_maNbOXnC9w7qrAjaXClNw8FAAr4d-f7KMbItWxdjOxgyXTnJJiWt2KguS50z58" 
                alt="Murugan Pillai" 
                className="w-10 h-10 rounded-full object-cover border border-heritage-gold"
              />
              <div className="text-[11px]">
                <p className="font-bold text-slate-800 leading-none">Assigned Craftsman</p>
                <p className="text-slate-500 mt-1">Murugan Pillai • 35Y Exp</p>
              </div>
            </div>
          </div>
        </aside>

      </div>

    </div>
  );
}

// Inline helper to safety check
function parseFloatSafe(val: number) {
  return val;
}

const advanceCalc = (total: number) => Math.round(total / 2);
