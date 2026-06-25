import { useState } from 'react';
import { Calendar, Clock, MapPin, Users, Star, ShieldCheck, Heart, User } from 'lucide-react';
import { Session } from '../types';

interface ExperiencesViewProps {
  onInitiatePayment: (amount: number, title: string) => void;
}

const INITIAL_SESSIONS: Session[] = [
  {
    id: 'sess_1',
    date: '05',
    month: 'July',
    time: '10:00 AM - 12:30 PM',
    location: 'Thanjavur Studio Workshop',
    title: 'Traditional Thalaiyatti Bommai Making',
    description: 'Watch and learn from master artisan Murugan Pillai as he demonstrates the craft of Thanjavur bobblehead dancing dolls. Understand the center-of-gravity calculations, clay preparation, and standard assembly.',
    instructorName: 'Murugan Pillai',
    instructorExp: 'Master • 35 Years Exp',
    instructorImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgAqshLg6TH7MH_8ubDmn1-JtGg6VTHNA54SvjbALaJsZPUnPmLsODzIJQ4aoYiy-1T86Eq_mnDMQL_7kujsJ6vL_BebP-xV-1BA4CMqelDV8EkqqHcoSxIzuv37uh16YtICl5l4nClaaV0N1uH6LbGZAKIvTzsCM-79QYQAlwIaN00_EywXPQucuqdj-yV5WxnfTEfjiRD8vZ75WOQkicgPGxkP4Fi-u-JRbZ0K7bc-YdF3b3Hrt8EHLW_95UM9pHKH3klLbACCg',
    price: 499,
    spotsLeft: 8,
    tags: ['Doll Making', 'Gold Leaf Decor', 'Family Friendly']
  },
  {
    id: 'sess_2',
    date: '12',
    month: 'July',
    time: '03:00 PM - 05:30 PM',
    location: 'Thanjavur Studio Workshop',
    title: 'Tanjore Painting & Gold Leaf Gilding',
    description: 'Witness the detailed artistry of Tanjore paintings. This session demonstrates applying traditional gesso work paste, applying actual 22k gold foil sheets, and setting Jaipur gemstones.',
    instructorName: 'Kavitha Devi',
    instructorExp: 'Senior Artist • 22 Years Exp',
    instructorImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgAqshLg6TH7MH_8ubDmn1-JtGg6VTHNA54SvjbALaJsZPUnPmLsODzIJQ4aoYiy-1T86Eq_mnDMQL_7kujsJ6vL_BebP-xV-1BA4CMqelDV8EkqqHcoSxIzuv37uh16YtICl5l4nClaaV0N1uH6LbGZAKIvTzsCM-79QYQAlwIaN00_EywXPQucuqdj-yV5WxnfTEfjiRD8vZ75WOQkicgPGxkP4Fi-u-JRbZ0K7bc-YdF3b3Hrt8EHLW_95UM9pHKH3klLbACCg',
    price: 649,
    spotsLeft: 4,
    tags: ['Painting', 'Gilding', 'Stone Setting']
  }
];

export default function ExperiencesView({ onInitiatePayment }: ExperiencesViewProps) {
  const [selectedSessionId, setSelectedSessionId] = useState<string>('sess_1');
  const [seats, setSeats] = useState<number>(1);

  const selectedSession = INITIAL_SESSIONS.find(s => s.id === selectedSessionId) || INITIAL_SESSIONS[0];
  const totalPrice = selectedSession.price * seats;

  const handleBookingConfirm = () => {
    onInitiatePayment(totalPrice, `Workshop Seat Booking: ${selectedSession.title} (Qty: ${seats})`);
  };

  return (
    <div className="space-y-12">
      
      {/* Hero Section */}
      <section className="relative h-[420px] rounded-3xl overflow-hidden shadow-xl border border-heritage-gold/20 flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Master artisan painting a Thanjavur doll" 
            className="w-full h-full object-cover brightness-[0.3]"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUmpBApup1RVVz2UPbeq_POmdnoNm_XLr0W7t_tQP4yYYoa0r6WFqlWE8Vsc0YJHvT6RGPfZsQtyO6TmsIKfxNFP82IzwEWZNI4TMELJcrkVQCXL881cY-MhamKdAhmzvgValscLn3EzxbdHXRxPWWPhTvX4HhAAXSjUx31bRp6-eAvzTBexT5-AUUrdhV8EBBLlyMgjw12NQ5SBoeJLvgAVz7XTVcvaCOGZKPPNyvfagyPf8GB-cafb3tEe6DgHqSJBDsb7oNkko"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-heritage-dark/95 via-heritage-dark/60 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-2xl px-8 md:px-12 text-white space-y-4">
          <div className="inline-block bg-heritage-gold text-heritage-dark px-3.5 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full font-sans">
            Live Artisan Masterclass
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight">
            Watch Masters <br/>
            <span className="text-heritage-gold">Craft Thanjavur Dolls</span>
          </h1>
          <p className="font-serif text-base text-gray-200 leading-relaxed italic">
            Book a virtual or in-studio seat to witness the ancient art of Thalaiyatti Bommai doll-making live — up close with our master artisans at their Thanjavur workshop.
          </p>
        </div>
      </section>

      {/* Main Experience content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Scheduled Sessions (Left Column) */}
        <div className="lg:col-span-2 space-y-8">
          <div className="border-b border-gray-200 pb-4">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-heritage-maroon font-sans">
              Upcoming Experience Dates
            </h2>
            <h3 className="font-serif text-3xl font-bold text-heritage-dark mt-1">
              Scheduled Sessions
            </h3>
            <p className="text-sm text-gray-500 italic font-serif mt-2">
              All sessions run 2–3 hours. No prior experience needed. Ideal for art collectors, teachers, and children.
            </p>
          </div>

          <div className="space-y-6 font-sans">
            {INITIAL_SESSIONS.map((session) => (
              <div 
                key={session.id}
                onClick={() => setSelectedSessionId(session.id)}
                className={`p-6 rounded-2xl border transition-all flex flex-col md:flex-row gap-6 cursor-pointer ${
                  selectedSessionId === session.id
                    ? 'bg-white border-heritage-maroon shadow-md ring-1 ring-heritage-maroon'
                    : 'bg-white border-gray-100 hover:border-heritage-gold shadow-xs'
                }`}
              >
                {/* Date Badge */}
                <div className="md:w-32 shrink-0 flex md:flex-col items-center justify-center bg-heritage-cream/50 rounded-xl p-4 h-fit text-center border border-heritage-gold/20">
                  <span className="text-3xl font-bold text-heritage-maroon font-serif block">{session.date}</span>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500 font-sans block md:mt-1 ml-2 md:ml-0">{session.month}</span>
                </div>

                {/* Session details */}
                <div className="flex-grow space-y-4">
                  <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 font-medium">
                    <span className="flex items-center gap-1.5"><Clock size={14} className="text-heritage-gold" /> {session.time}</span>
                    <span className="flex items-center gap-1.5"><MapPin size={14} className="text-heritage-gold" /> {session.location}</span>
                  </div>

                  <h4 className="font-serif text-xl font-bold text-heritage-dark hover:text-heritage-maroon transition-colors leading-tight">
                    {session.title}
                  </h4>

                  <p className="text-xs text-gray-600 leading-relaxed font-sans line-clamp-3">
                    {session.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {session.tags.map(tag => (
                      <span key={tag} className="bg-heritage-ivory border border-heritage-gold/20 text-heritage-maroon text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Instructor Bio & Price Info */}
                  <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img 
                        src={session.instructorImage} 
                        alt={session.instructorName} 
                        className="w-10 h-10 rounded-full object-cover border-2 border-heritage-gold"
                      />
                      <div>
                        <span className="block text-xs font-bold text-heritage-dark">{session.instructorName}</span>
                        <span className="text-[10px] text-gray-400 font-medium block">{session.instructorExp}</span>
                      </div>
                    </div>
                    <div className="text-left sm:text-right shrink-0">
                      <span className="text-[9px] uppercase tracking-wider text-gray-400 block font-bold">Ticket Price</span>
                      <span className="text-lg font-serif font-bold text-heritage-maroon">₹{session.price}</span>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>

          {/* Special Experience Inclusions card */}
          <div className="bg-heritage-cream/40 rounded-2xl border border-heritage-gold/10 p-6 md:p-8 space-y-4">
            <h4 className="font-serif text-lg font-bold text-heritage-dark">Your Booking Includes:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans text-gray-700">
              <div className="flex gap-3 bg-white p-3.5 rounded-xl border border-gray-50">
                <Users size={16} className="text-heritage-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-heritage-dark">Interactive Q&amp;A Session</p>
                  <p className="text-gray-500 mt-0.5">Talk directly with the artisans via Zoom during live feed.</p>
                </div>
              </div>
              <div className="flex gap-3 bg-white p-3.5 rounded-xl border border-gray-50">
                <ShieldCheck size={16} className="text-heritage-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-heritage-dark">Digital GI-Authentic Certificate</p>
                  <p className="text-gray-500 mt-0.5">A signed certificate acknowledging your patron status.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Booking & Confirmation Sidebar (Right Column) */}
        <aside className="lg:col-span-1">
          <div className="sticky top-28 bg-heritage-dark text-white p-8 rounded-2xl shadow-xl border border-heritage-gold/20 space-y-6">
            <div className="flex items-center gap-2 border-b border-white/10 pb-4">
              <span className="w-2 h-2 rounded-full bg-heritage-gold animate-pulse"></span>
              <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-heritage-gold">
                Booking Summary
              </h3>
            </div>

            <div className="space-y-4">
              <span className="text-[10px] text-gray-400 uppercase tracking-widest block font-bold">Selected Masterclass</span>
              <h4 className="font-serif text-xl font-bold text-heritage-gold leading-tight">
                {selectedSession.title}
              </h4>
              <p className="text-xs text-gray-300">
                Led by <strong className="text-white">{selectedSession.instructorName}</strong> on July {selectedSession.date}
              </p>
            </div>

            {/* Select Seats */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-300 font-bold uppercase">Number of Seats</span>
                <div className="flex items-center border border-white/20 rounded-lg overflow-hidden bg-white/5">
                  <button 
                    type="button"
                    onClick={() => setSeats(prev => Math.max(1, prev - 1))}
                    className="w-10 h-10 flex items-center justify-center font-bold text-lg hover:bg-white/10"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-bold text-sm">{seats}</span>
                  <button 
                    type="button"
                    onClick={() => setSeats(prev => Math.min(selectedSession.spotsLeft || 8, prev + 1))}
                    className="w-10 h-10 flex items-center justify-center font-bold text-lg hover:bg-white/10"
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="flex justify-between text-[11px] text-heritage-gold font-sans italic pt-1">
                <span>Spots remaining:</span>
                <span>{selectedSession.spotsLeft ? selectedSession.spotsLeft - seats + 1 : 8} spots left</span>
              </div>
            </div>

            {/* Price Calculations */}
            <div className="pt-4 border-t border-white/10 space-y-2 text-xs font-sans">
              <div className="flex justify-between text-gray-300">
                <span>Fee per Seat</span>
                <span>₹{selectedSession.price}</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Patron Service Tax</span>
                <span className="text-emerald-400 font-bold">Included</span>
              </div>
              <div className="flex justify-between items-end pt-4 border-t border-white/10">
                <span className="text-sm font-bold uppercase text-heritage-gold">Total Amount</span>
                <span className="text-2xl font-serif font-bold text-white">
                  ₹{totalPrice.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Book Now Button */}
            <button
              onClick={handleBookingConfirm}
              className="w-full bg-heritage-gold hover:bg-yellow-600 text-heritage-dark font-sans font-bold text-sm uppercase tracking-widest py-4 rounded-xl shadow-md transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Book via Razorpay</span>
            </button>

            <p className="text-[10px] text-gray-400 font-sans text-center italic">
              * Supports GPay, PhonePe, Cards, UPI instant confirmation.
            </p>

          </div>
        </aside>

      </div>

    </div>
  );
}
