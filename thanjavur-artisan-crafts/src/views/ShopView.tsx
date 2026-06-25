import { useState, useMemo } from 'react';
import { Search, Star, ShoppingCart, Heart, Eye, Filter, CheckCircle, X } from 'lucide-react';
import { Product } from '../types';

interface ShopViewProps {
  onAddToCart: (product: Product, size?: string, finish?: string) => void;
  onQuickBook: (product: Product) => void;
}

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod_1',
    name: 'The Royal Couple Set',
    category: 'dolls',
    price: 4500,
    rating: 4.9,
    description: 'A pair of magnificent traditional Thanjavur dancing dolls, representing the royal Chola King and Queen. Hand-painted with 24k gold leaf foil details and organic mineral pigments.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCefZcetIT2pNAiHqM9RW6VkwKHkkUVyag3eDcG2oAeN3nw89_iPzgFxLYS6VanfQyafXAgE_yR44cczNDjQwrfm4fOfZqKUeip7xG1WgLXqBaoycfhKGIkxxvyV0BRP8fEc-h-FGhV8qkhzHKG5wsgrjzxJ66gsOO626dUU7G_HIBm_78WuHNvzJb30Kq0Y6vdGF336c2KlObqVPM1zv9rwMDQTdGevF3XdN8GWL0snuNEuFqC8Wky5WI4J_ZrcR9eVEiIZcDpHAM',
    isBestSeller: true
  },
  {
    id: 'prod_2',
    name: 'Ganesha Gold Tanjore Painting',
    category: 'paintings',
    price: 12000,
    rating: 5.0,
    description: 'An authentic Tanjore painting depicting Lord Ganesha, framed in teak wood. Crafted with dynamic 3D gesso relief work, encrusted with sparkling Jaipur gems and 22-karat real gold foil layers.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzwVihM3v19kB8jIQJMedkDE5mirxUmf89CtPQ-E5B826wHYaoHuhmXcdGuXJd3rKLjXCOuPGEpHpQqkPFijh9P93Sp3AfvfgS1pU2Hpbh7cM7X7nezD3MZDpvyzws1VpUrKPdy0-9t4lyWr3tZ7ctj_L01MvUVM3BTWIzHLqDLbSOymUP76-FHh4uUxwVTrLuFfETMxI9nO0np2GLyIYZveycmvVPZpsLW0ipXk1DrBq40Dmg14qs-12p1n7bn7_IWmxs8Y07QjY',
    isBestSeller: false
  },
  {
    id: 'prod_3',
    name: 'Bronze Nataraja Cosmic Statue',
    category: 'brass',
    price: 8500,
    rating: 4.8,
    description: 'Traditional bronze casting of Nataraja performing the cosmic dance of bliss. Cast using the ancient lost-wax technique by hereditary sthapathis of Thanjavur.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBAh8op6E2hqqMjmEkezQyOxadCUbNZtAyjWJtJNXxQzrjprjgQQtU0TDBJTBRldU4VHyeW_Idq-vRTYM-NLsBX4ZvnuhFA61cEvZ5ggR4S1H7CNxhXPt0TESEDA0doJdLpHA5OjzXhAEmerutf7xD6yPz5Lr3-iS2xbc4_ZtEbZwt3q_aGm_qqqroq3zVzAps_j9pry9-TACW18kwpVPEskmLxcQ0W71TVXicV7EboKphT7Rpqsn8Bkj1r5DhntLT_iLMHsEjJQFw',
    isBestSeller: false,
    isNewArrival: true
  },
  {
    id: 'prod_4',
    name: 'Classic Bobblehead Dancer Doll',
    category: 'dolls',
    price: 2450,
    rating: 4.9,
    description: 'The iconic individual Thalaiyatti Bommai with an oscillating body and detailed face. Hand-molded with Cauvery clay and river silt for a flawless rhythmic flow.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDx22dOCAmvmfHR-cEQCihL3S96s_uVn1CazpNIjIMQP-2Cv9_I-PldUUQnFG3tYbJmETlTFfqf2rjkfUQDdJ6xiWginqdmX5J83mU4XtqyOsbuEAjz8wG05TFvRd_FLY3fILZ6mSA9vSziNReCVI9Bi8hh-a4D8KWRyr1iZ-12s69AcG5XWHYkiMJgZ8loOajDLfjX3G2x3N1hS0_8OgiX1AboJae_2nmpBFzmBAt-kLw8a0lmd9MVOz9u4RG7XKsV0GsoLsquSbE',
    isBestSeller: true
  },
  {
    id: 'prod_5',
    name: 'Artisan Miniature Golu Set',
    category: 'dolls',
    price: 2950,
    rating: 4.7,
    description: 'A charming set of 5 clay miniature bobblehead toys, painted in playful traditional color ways. Perfect for bookshelves or Golu displays.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkLxSrnofmURc60oJrNDexDRlWAPxeHLoI9grG_eHcdWrQT-_ulpiz8Tmrs18iwT6ltbtvR4Ytgx99d293kPM-TGEKLdg6LCFaiOn63PWfPanrWa6wJWt1u61jXWx5nOFz5RTVSCn5OgYzaoFSLBkdWT4vFZtuWz2v9ePl1iY7LRuc0li9IY7Hh38m91MdMeghHRDVZU7L5rOYWL4sBy9XWBuAxIfwlrAArJSgaL8LWMWzow-WssAgvD0RaO-WxZFynnFtaTSptJQ',
    isNewArrival: true
  },
  {
    id: 'prod_6',
    name: 'Traditional Brass Vilakku Lamps',
    category: 'brass',
    price: 3600,
    rating: 4.8,
    description: 'A pair of heavy hand-polished brass Peacock lamps (Vilakku) representing light and prosperity. Ideal for temples, entrances, and wedding settings.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1sKpf4Tka-q41SBctERYmFTGimnBIcdki8TIL22pvrtFAcVAR7gkCdleoQHTL4pZSF--JfP2WdaL_iSTqkg8U0jBJpu56EVSffFnOGf31_g4Urxwqb2cBMSdH4s7WGmJzY4fVFEFljfea9CcvEuJtfpWSMUWA9CEmDmCOpdZ5Gtw3OgqL1a-NZ5NRpsLoRMwNpApXtxN440Hxz4eNdCemYKBKhv2UR_azFnVS_M8J3bIgT4cAf1MLdo5tSfJnxWkhjqA8SiODL9E',
    isBestSeller: false
  },
  {
    id: 'prod_7',
    name: 'Cauvery River Clay Deity Golu Set',
    category: 'temple',
    price: 1850,
    rating: 4.6,
    description: 'A set of beautifully detailed miniature Golu idols representing traditional deities, hand-sculpted using clay harvested from the sacred Cauvery River banks.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChvImg9pwKfMiZm8OIPy170CT6gRcVcbIv1hCNfC382DlM9L-9AkMbdmMkRsy7IM-sP6BmKyzdEJ5BM-X_HPtbDINvvPSoY5mAj6rrMh2XzNNlDn_YelZ4r9xRG6rfGRjgQS7wrM2jCiJAO7_phzaj4CrTReqRtYfcljuMYZ1iB9htERHbkgKSgFxe1moWl7qbGGiftEV9ckAjCgPmI6OsaU1esHoZ5Y-GbKJwmOfqHmchwEtZkjn1cudAJemK87Zc6C7J4tFrCO4',
    isBestSeller: false
  },
  {
    id: 'prod_8',
    name: 'Handloomed Zari Silk Sari',
    category: 'handloom',
    price: 18500,
    rating: 5.0,
    description: 'A stunning hand-loomed mulberry silk sari from Thanjavur, featuring rich gold zari peacock borders and a heavy designer pallu. A timeless heirloom.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUPVIJGRCUnnQwgoyPqVLknzzA1bnU-zALovdxi_CUmFj14GIY9dxx4HV8nvwDME9b7cPdXhkw2aS3sdmhn4yeaWElTLJejsNc3p51hMpDl91QppWwnjeizwrKMFTjvdCsosoKpk8BdVCNJBzCZY9hdt_4Q_xu-BaxhZufTfXDXqXE9mq0_i4IRJL68onMtB3hdjB-tAESLTD7NSLiaty4bGSQZUeJivmTo_rib2xZp3bYOx_AdOJVTe75jwrKAtsepBJDTZ7y9ZM',
    isBestSeller: false,
    isNewArrival: true
  }
];

export default function ShopView({ onAddToCart, onQuickBook }: ShopViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [priceFilter, setPriceFilter] = useState<string>('all');
  const [addedNotify, setAddedNotify] = useState<string | null>(null);

  // Filter products based on search and selected options
  const filteredProducts = useMemo(() => {
    return INITIAL_PRODUCTS.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      
      let matchesPrice = true;
      if (priceFilter === 'under1k') matchesPrice = product.price < 2000;
      else if (priceFilter === '1k-5k') matchesPrice = product.price >= 2000 && product.price <= 5000;
      else if (priceFilter === '5k-15k') matchesPrice = product.price > 5000 && product.price <= 15000;
      else if (priceFilter === 'above15k') matchesPrice = product.price > 15000;

      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [searchQuery, selectedCategory, priceFilter]);

  const handleAddToCartClick = (product: Product, size?: string, finish?: string) => {
    onAddToCart(product, size, finish);
    setAddedNotify(product.id);
    setTimeout(() => {
      setAddedNotify(null);
    }, 2000);
  };

  const categories = [
    { id: 'all', label: 'All Crafts' },
    { id: 'dolls', label: 'Dancing Dolls' },
    { id: 'paintings', label: 'Tanjore Paintings' },
    { id: 'brass', label: 'Bronze & Brass' },
    { id: 'temple', label: 'Temple Decor' },
    { id: 'handloom', label: 'Silk Handloom' }
  ];

  return (
    <div className="space-y-12">
      
      {/* Hero Banner inside Shop / Home view */}
      <section className="relative h-[480px] rounded-3xl overflow-hidden shadow-xl border border-heritage-gold/20">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Thanjavur Art" 
            className="w-full h-full object-cover brightness-[0.4]"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuJanU9HesWMfjvdDTeCq6CXEW99wHPG8Z2nllCT-rtQxBDYRep4DJcNGDL7npIMdAGYPDxe22HAojiOvI6syplQhfVmFf_NQP2cSvIEBFc6Z9XZiRfdatQuT7ZOIolONly6cjLlPqlMKJEBUU3-49FIp7IsnYF4lTBDwb7ZXZ5ZZFHkG52R0C7h6ZP4gno870demjPBUjJG3FTJj1y2j77ILooyxrC3qgO9fZsGbJci7QvdUoadFMzJZRxPutsftqM9hKUmF4CdQ"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-heritage-dark/90 via-heritage-dark/50 to-transparent"></div>
        </div>
        <div className="relative z-10 h-full max-w-2xl px-8 md:px-12 flex flex-col justify-center text-white space-y-6">
          <div className="inline-block bg-heritage-gold text-heritage-dark px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full font-sans">
            Directly From Thanjavur Workshop
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight drop-shadow-md">
            Own a Piece of <span className="text-heritage-gold">Living Heritage</span>
          </h1>
          <p className="font-serif text-base text-gray-200 leading-relaxed italic">
            Each artifact is hand-sculpted, painted with real gold leaf foils, and blessed by hereditary master craftsmen of Tamil Nadu.
          </p>
          <div className="flex gap-4">
            <button 
              onClick={() => {
                const el = document.getElementById('craft-listings');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-heritage-maroon hover:bg-red-950 border border-heritage-gold/40 text-heritage-gold font-sans font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-lg shadow-md transition-all active:scale-95"
            >
              Explore Collection
            </button>
          </div>
        </div>
      </section>

      {/* Filter and Search controls */}
      <section id="craft-listings" className="bg-heritage-cream/40 border border-heritage-gold/10 p-6 rounded-2xl shadow-xs space-y-6">
        <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
          <div>
            <h2 className="font-serif text-2xl font-bold text-heritage-dark">The Heritage Gallery</h2>
            <p className="text-xs text-gray-500 font-sans mt-0.5">Authenticity GI-Tagged and verified by our curator, Harshini Mathivanan.</p>
          </div>
          <div className="w-full lg:w-96 relative font-sans">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dancing dolls, paintings, idols..."
              className="w-full pl-10 pr-4 py-3 border border-heritage-gold/20 rounded-xl bg-white text-sm text-heritage-dark focus:outline-hidden focus:border-heritage-maroon focus:ring-1 focus:ring-heritage-maroon placeholder-gray-400"
            />
            <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        {/* Categories slider */}
        <div className="flex overflow-x-auto pb-1 gap-2 no-scrollbar scrolling-touch font-sans">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`shrink-0 px-4 py-2 rounded-full border text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-heritage-maroon border-heritage-gold text-heritage-gold font-bold shadow-xs'
                  : 'bg-white border-gray-200 text-gray-600 hover:border-heritage-gold hover:text-heritage-maroon'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Main product catalog layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Filters Sidebar */}
        <aside className="lg:col-span-1 space-y-6 font-sans">
          <div className="bg-white p-5 rounded-2xl border border-heritage-gold/10 space-y-6">
            <h3 className="font-serif text-lg font-bold text-heritage-dark border-b border-gray-100 pb-3 flex items-center gap-2">
              <Filter size={18} className="text-heritage-gold" />
              Refine Craft
            </h3>
            
            {/* Price filters */}
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-heritage-maroon">Price Range</p>
              <div className="space-y-2 text-xs text-gray-700">
                {[
                  { id: 'all', label: 'All Prices' },
                  { id: 'under2k', label: 'Under ₹2,000' },
                  { id: '1k-5k', label: '₹2,000 - ₹5,000' },
                  { id: '5k-15k', label: '₹5,000 - ₹15,000' },
                  { id: 'above15k', label: 'Above ₹15,000' }
                ].map((priceOpt) => (
                  <label key={priceOpt.id} className="flex items-center gap-2 cursor-pointer hover:text-heritage-maroon">
                    <input
                      type="radio"
                      name="priceRange"
                      checked={priceFilter === priceOpt.id || (priceFilter === 'under1k' && priceOpt.id === 'under2k')}
                      onChange={() => setPriceFilter(priceOpt.id === 'under2k' ? 'under1k' : priceOpt.id)}
                      className="text-heritage-maroon focus:ring-heritage-maroon border-gray-300"
                    />
                    <span>{priceOpt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-heritage-maroon">Quality Seal</p>
              <div className="bg-heritage-cream/40 p-3 rounded-lg border border-heritage-gold/20 text-[11px] text-gray-600 leading-relaxed italic">
                Our workshop is located at No. 14, Artisan Street, Thanjavur. Standard delivery includes secure foam box packing.
              </div>
            </div>
          </div>

          {/* Quick Custom Order Box */}
          <div className="bg-heritage-dark text-white p-6 rounded-2xl border border-heritage-gold/20 shadow-lg text-center space-y-4">
            <p className="text-xs text-heritage-gold uppercase tracking-widest font-bold">Custom Portraits</p>
            <h4 className="font-serif text-lg font-bold leading-snug">Need a Personalized Doll?</h4>
            <p className="text-xs text-gray-300 leading-relaxed font-serif">
              Our masters can sculpt dolls reflecting your portrait photographs or custom wedding outfits.
            </p>
            <button 
              onClick={() => onQuickBook({ id: 'custom_trigger', name: 'Custom Bobblehead', price: 2200 } as any)}
              className="w-full bg-heritage-gold hover:bg-yellow-600 text-heritage-dark py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider shadow-md transition-colors"
            >
              Start Commission
            </button>
          </div>
        </aside>

        {/* Product Grid Area */}
        <div className="lg:col-span-3 space-y-6">
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 py-16 text-center space-y-4">
              <p className="text-gray-400 italic font-serif">No traditional crafts matched your filters.</p>
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setPriceFilter('all');
                }}
                className="bg-heritage-maroon text-heritage-gold text-xs font-bold px-4 py-2 rounded-lg"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div 
                  key={product.id}
                  className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 flex flex-col overflow-hidden relative"
                >
                  {/* Badges */}
                  <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5 font-sans">
                    {product.isBestSeller && (
                      <span className="bg-heritage-gold text-heritage-dark font-bold text-[9px] px-2.5 py-1 uppercase tracking-wider rounded shadow-sm">
                        Best Seller
                      </span>
                    )}
                    {product.isNewArrival && (
                      <span className="bg-heritage-maroon text-heritage-gold font-bold text-[9px] px-2.5 py-1 uppercase tracking-wider rounded shadow-sm">
                        New Arrival
                      </span>
                    )}
                  </div>

                  {/* Image wrapper */}
                  <div className="relative aspect-[4/5] bg-gray-50 overflow-hidden shrink-0">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-2">
                      <button 
                        onClick={() => setSelectedProduct(product)}
                        className="bg-white text-heritage-dark p-2.5 rounded-full hover:bg-heritage-gold hover:text-heritage-dark shadow-md transition-colors"
                        title="Quick View Details"
                      >
                        <Eye size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-5 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-serif text-[17px] font-bold text-heritage-dark group-hover:text-heritage-maroon transition-colors line-clamp-1">
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-1 text-heritage-gold shrink-0 mt-1">
                        <Star size={12} fill="currentColor" />
                        <span className="text-xs font-bold text-gray-700 font-sans">{product.rating}</span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-500 font-sans italic capitalize mb-3">
                      Category: {product.category}
                    </p>

                    <p className="text-xs text-gray-600 font-sans line-clamp-2 mb-4 leading-relaxed">
                      {product.description}
                    </p>

                    <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
                      <span className="font-serif text-lg font-bold text-heritage-maroon">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleAddToCartClick(product)}
                          className={`px-3 py-2 bg-heritage-cream/60 text-heritage-dark hover:bg-heritage-gold hover:text-heritage-dark font-sans font-bold text-xs rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
                            addedNotify === product.id ? 'bg-emerald-100 text-emerald-800' : ''
                          }`}
                        >
                          {addedNotify === product.id ? (
                            <>
                              <CheckCircle size={12} className="text-emerald-700" />
                              Added!
                            </>
                          ) : (
                            <>
                              <ShoppingCart size={12} />
                              Add
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Product Detail Quick View Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full border border-heritage-gold/20 shadow-2xl relative grid grid-cols-1 md:grid-cols-2">
            
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-10 bg-white/90 p-1.5 rounded-full text-gray-600 hover:text-black hover:bg-white shadow-md cursor-pointer"
            >
              <X size={18} />
            </button>

            {/* Left side: Image */}
            <div className="aspect-[4/5] bg-gray-50 relative">
              <img 
                src={selectedProduct.image} 
                alt={selectedProduct.name} 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right side: Spec & Order details */}
            <div className="p-6 md:p-8 flex flex-col justify-between space-y-4">
              <div>
                <span className="bg-heritage-gold/20 text-heritage-maroon font-sans font-bold text-[9px] px-2.5 py-1 uppercase tracking-wider rounded-full">
                  Authentic Thanjavur Art
                </span>
                
                <h3 className="font-serif text-2xl font-bold text-heritage-dark mt-3 leading-tight">
                  {selectedProduct.name}
                </h3>

                <div className="flex items-center gap-1 text-heritage-gold my-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill={i < Math.floor(selectedProduct.rating) ? "currentColor" : "none"} />
                  ))}
                  <span className="text-xs font-bold text-gray-600 ml-1 font-sans">({selectedProduct.rating} / 5.0 Rating)</span>
                </div>

                <p className="text-xs text-gray-600 font-sans leading-relaxed mt-4 font-serif italic">
                  {selectedProduct.description}
                </p>

                <div className="mt-4 space-y-2 text-xs font-sans text-gray-500">
                  <p>✔ Handmolded from real Cauvery River clay</p>
                  <p>✔ Traditional vegetable-based safe organic dyes</p>
                  <p>✔ Certified GI-Tagged genuine heritage product</p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="font-serif text-2xl font-bold text-heritage-maroon">
                  ₹{selectedProduct.price.toLocaleString('en-IN')}
                </span>

                <button
                  onClick={() => {
                    handleAddToCartClick(selectedProduct);
                    setSelectedProduct(null);
                  }}
                  className="bg-heritage-maroon hover:bg-red-950 text-heritage-gold font-sans font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-xl shadow-md transition-all active:scale-95 cursor-pointer"
                >
                  Add to Cart
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
