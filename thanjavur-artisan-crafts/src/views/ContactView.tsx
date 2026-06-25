import { useState, FormEvent } from 'react';
import { Mail, Phone, MapPin, Send, HelpCircle, CheckCircle, ChevronDown, ChevronUp, MessageSquare } from 'lucide-react';
import { FAQ } from '../types';

const FAQ_ITEMS: FAQ[] = [
  {
    question: 'How long does it take to make a custom Thanjavur dancing doll?',
    answer: 'Each doll is handcrafted by a master artisan and typically takes 14-18 working days depending on size, complexity, and customisation. We share progress photos via WhatsApp on Day 7 to keep you connected with the process.'
  },
  {
    question: 'Do you ship internationally?',
    answer: 'Yes! We ship to over 30 countries worldwide using premium packaging to ensure your craft arrives safely. International shipping typically takes 7-14 business days. Contact us for direct shipping rates.'
  },
  {
    question: 'Are your products GI-tagged and certified authentic?',
    answer: 'Absolutely. Every Thanjavur dancing doll and Tanjore painting sold through us is handmade by certified artisans in Thanjavur and carries a GI (Geographical Indication) certification of authenticity.'
  },
  {
    question: 'Can I visit the artisan studio in Thanjavur?',
    answer: 'Yes, studio visits are welcome by appointment. Our workshop is located at No. 14, Artisan Street, Thanjavur. Contact us via WhatsApp or the form below to schedule a visit.'
  },
  {
    question: 'Do you offer bulk or corporate gifting packages?',
    answer: 'Yes! We offer special pricing, custom branding, and premium wooden box packaging for corporate orders of 10 pieces or more. Contact us with your requirements and we\'ll prepare a custom quote within 48 hours.'
  }
];

export default function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="space-y-16 pb-12">
      
      {/* Visual Header */}
      <section className="relative h-[320px] rounded-3xl overflow-hidden shadow-lg flex items-center">
        <img 
          alt="Thanjavur Temple" 
          className="absolute inset-0 w-full h-full object-cover brightness-[0.4]"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDFN7d_w12JkLNe2JHVVbJqfS_1aULSFLVcYQICHI3ZxTTFWMCYhQOUOygDx1m6m1FDCIN8I1mZtsxrX0KkMPEAXuahcl0ESGqyPgy9Sh6hlxJ5tQ4gVdKEZLs1eu6jlL7a8L1y2dTdMJD6Hx6msMCDBQgQGwO5PtErPqHqpIpG3xg5Er3Td4kBJiDVENRVqEKCpiQUt1ohcuoeM2dpcSTV_AlyRWfO_hT9-uQ1_M8o6WGLal_JXcgrOygk1St0KBqD2OevbFpUbo"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 max-w-2xl px-8 md:px-12 text-white space-y-3">
          <span className="text-heritage-gold font-sans text-xs font-bold uppercase tracking-widest block">Get in Touch</span>
          <h2 className="font-serif text-4xl font-bold">Contact Our Studio</h2>
          <p className="font-serif text-sm text-gray-200 leading-relaxed italic">
            Whether you have a custom order enquiry, want to visit our studio, or are interested in Golu gifting, we’re happy to guide you.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Contact Form & FAQ (Left Column) */}
        <div className="lg:col-span-8 space-y-12">
          
          {/* Submit Message form */}
          <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6 font-sans text-xs">
            <div className="border-b border-gray-100 pb-3">
              <h3 className="font-serif text-xl font-bold text-heritage-dark flex items-center gap-2">
                <MessageSquare size={18} className="text-heritage-gold" />
                Send Us a Message
              </h3>
              <p className="text-gray-400 mt-1">Harshini or our support team will reply within 24 hours.</p>
            </div>

            {submitted && (
              <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl flex items-center gap-3 text-emerald-800 text-sm">
                <CheckCircle className="text-emerald-600 shrink-0" size={18} />
                <div>
                  <p className="font-bold">Thank you for your message!</p>
                  <p className="text-xs text-emerald-700">We have received your enquiry and will respond shortly.</p>
                </div>
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-gray-600 uppercase tracking-wider">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aditi Raman"
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-hidden focus:border-heritage-maroon"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-gray-600 uppercase tracking-wider">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@email.com"
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-hidden focus:border-heritage-maroon"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-gray-600 uppercase tracking-wider">Your Message *</label>
                <textarea
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your query in detail. For wholesale, corporate gifting, or studio visit appointments, please specify dates and quantities."
                  rows={4}
                  className="w-full p-3 border border-gray-200 rounded-lg text-sm focus:outline-hidden focus:border-heritage-maroon"
                />
              </div>

              <button
                type="submit"
                className="bg-heritage-maroon hover:bg-red-950 text-white font-bold uppercase tracking-widest px-6 py-3.5 rounded-xl shadow-md transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <Send size={14} />
                Send Message
              </button>
            </form>
          </div>

          {/* Interactive FAQs Accordion */}
          <div className="space-y-6">
            <h3 className="font-serif text-2xl font-bold text-heritage-dark border-b border-gray-200 pb-3 flex items-center gap-2">
              <HelpCircle size={22} className="text-heritage-gold" />
              Frequently Asked Questions
            </h3>
            <div className="space-y-4 font-sans text-xs">
              {FAQ_ITEMS.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div 
                    key={index} 
                    className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-xs hover:border-heritage-gold/30 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(index)}
                      className="w-full px-6 py-4 flex items-center justify-between text-left font-bold text-sm text-heritage-dark focus:outline-hidden"
                    >
                      <span>{faq.question}</span>
                      {isOpen ? (
                        <ChevronUp size={16} className="text-heritage-gold" />
                      ) : (
                        <ChevronDown size={16} className="text-heritage-gold" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-1 text-gray-600 leading-relaxed border-t border-gray-50 italic text-xs font-serif">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Sidebar details (Right Column) */}
        <div className="lg:col-span-4 space-y-6 font-sans text-xs">
          
          {/* Founder Bio Card */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4 text-center sm:text-left">
            <p className="text-[10px] uppercase tracking-widest text-heritage-gold font-bold">Meet the Founder</p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDomLZhrEqsB_054m26nSKPI63tpeAqb9MVShFh1DWgxO9Uzdd-zzVdNCH2fmdYG6JA77VhmdrEiJ_0zg99_P3r95lIc8FhIpzSQyPJdJPTZ-B8kHXFeTkho7F2GeEBctB8--wHBGPtR0U6FYsiMxU8Re6OG8qcsr8jgCFbSGIqXbOb5mPZNL565njIuyieFZCxj_pYs7HH-tKFdB7UeswPpsOyCcvNFln0MhM_tq2MF6k_E-JqW36Tx1qeH6HdO1XVguN76RkBUN4" 
                alt="Harshini Mathivanan" 
                className="w-16 h-16 rounded-full object-cover border-2 border-heritage-gold"
              />
              <div className="text-center sm:text-left">
                <h5 className="font-serif text-lg font-bold text-heritage-dark">Harshini Mathivanan</h5>
                <p className="text-[10px] text-gray-400 italic">Founder &amp; Cultural Curator</p>
              </div>
            </div>
            <p className="text-gray-500 italic text-xs leading-relaxed font-serif pt-2 border-t border-gray-50">
              "I started Thanjavur Artisan Crafts to bring the beauty of our ancient craft traditions to people across India and the world. Every product we create is a piece of Thanjavur's soul — made with devotion, skill, and generations of knowledge. Feel free to reach out to me personally for any query."
            </p>
          </div>

          {/* Address & Hours Card */}
          <div className="bg-heritage-dark text-white p-6 rounded-2xl border border-heritage-gold/20 shadow-lg space-y-6">
            <h4 className="font-serif text-lg font-bold text-heritage-gold border-b border-white/10 pb-2">
              Studio &amp; Hours
            </h4>

            <div className="space-y-4">
              <div className="flex gap-3">
                <MapPin size={16} className="text-heritage-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Main Workshop &amp; Studio</p>
                  <p className="text-gray-300 mt-0.5">No. 14, Artisan Street, Thanjavur — 613001, Tamil Nadu, India</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Phone size={16} className="text-heritage-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">WhatsApp Hotline</p>
                  <p className="text-gray-300 mt-0.5">+91 93618 99359</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Mail size={16} className="text-heritage-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Email Inbox</p>
                  <p className="text-gray-300 mt-0.5 break-all">harshinimathivanan02@gmail.com</p>
                </div>
              </div>
            </div>

            {/* Business hours */}
            <div className="border-t border-white/10 pt-4 space-y-2 text-[11px] text-gray-300">
              <p className="font-bold uppercase tracking-wider text-heritage-gold">Business Hours</p>
              <div className="flex justify-between"><span>Mon - Sat:</span><span className="font-bold">9:00 AM - 7:00 PM</span></div>
              <div className="flex justify-between text-heritage-gold font-bold"><span>Sunday:</span><span>Closed for Prayers</span></div>
            </div>
          </div>

          {/* Small static map view */}
          <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
            <div className="relative h-40">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqGcOpHBm7P4hYpq-v_CgTRdP0eAjvzOlKXRUWCJ18qiBiimafQc7siGUCOYS8UXWBzWBe95QfOTGdAQP09CVdmGyrToZ6IPNu9hEz60iZCcLgTlxMzkqz6WN-ubdPPnug9Eo-K4yVM9Jjm5NrdOZZkm9UFECmzMIqyMXNgYjrnKa3yqRRks3CQh6Mu0cb5CuxJVgWnxU1RvMLaXTILBErtQ9HZzAMk0fxcDva7-C6-5Y0imyxSiV3oRW5zK5APrFod6CFBJdCHsw" 
                alt="Map showing No. 14 Artisan Street, Thanjavur" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                <div className="bg-heritage-maroon text-white font-bold p-2 text-[9px] rounded-lg tracking-wide uppercase border border-heritage-gold/30">
                  Artisan Street No. 14
                </div>
              </div>
            </div>
            <div className="p-3 text-center">
              <a 
                href="https://maps.google.com/?q=No.+14,+Artisan+Street,+Thanjavur,+Tamil+Nadu" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-heritage-maroon hover:underline font-bold text-[10px] uppercase tracking-wider"
              >
                Open in Google Maps →
              </a>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
