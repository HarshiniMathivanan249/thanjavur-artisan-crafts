import { Brush, Landmark, History, Compass, Milestone, Sparkles } from 'lucide-react';

export default function LegacyView() {
  return (
    <div className="space-y-20 pb-12">
      
      {/* Cinematic Hero */}
      <section className="relative h-[480px] rounded-3xl overflow-hidden shadow-2xl border border-heritage-gold/20 flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Golden hours sun rising over fields of Thanjavur temple" 
            className="w-full h-full object-cover brightness-[0.35]"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8A3gu87NYUCgJyK9RpHv6wKsiRhfC0P3NXNvaFGJAaUNfDkNwn0v_aUYbo3-wVS3Nv8m_wgotjOxsz5rhpbnGDsZSRJHRMy8xIBmS1DuTeZBu7GuPL14bfb74VOIrBh6uW2fLXMF1ypPr_RhakbA_kljfvMiiRk8DNas337l5bSGFo3jrJ0CE_PvjMWV_wxJPbcgO8MhZRzjYcV0lQ50fDZ4NYTY6HcAgsxDYgw_6UID2nlr6D1vXWYbzovzEDB43f79pq7vOjRg"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-heritage-dark/80 to-heritage-dark/95"></div>
        </div>
        <div className="relative z-10 text-center max-w-3xl px-6 space-y-4">
          <span className="text-heritage-gold font-sans text-xs font-bold uppercase tracking-[0.3em] block">
            Legacy &amp; Lore
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
            The Legacy of Thanjavur
          </h2>
          <div className="w-24 h-1 bg-heritage-gold mx-auto my-6 rounded-full"></div>
          <p className="font-serif text-lg text-gray-200 leading-relaxed italic max-w-2xl mx-auto">
            Step into the sacred lineages of Chola master craftsmen, where fine mud from the riverbeds becomes a vessel of eternity.
          </p>
        </div>
      </section>

      {/* History of Artisans: "The Story Reveal" */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-heritage-maroon rounded-full"></span>
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-heritage-maroon font-sans">
              Chronicles of the Cholas
            </span>
          </div>

          <h3 className="font-serif text-3xl md:text-4xl font-bold text-heritage-dark leading-tight">
            A Thousand Years of Unbroken Touch
          </h3>

          <div className="bg-heritage-cream/30 border border-heritage-gold/20 p-6 md:p-8 rounded-2xl shadow-xs space-y-4 text-sm text-gray-700 leading-relaxed font-sans">
            <p>
              Under the celestial rule of the Chola monarchs, Thanjavur blossomed into the cultural center of South India. The colossal <strong>Brihadeeswarar Temple</strong>, built by Raja Raja Chola I in 1010 AD, served not only as a political power-house but also as a temple for hundreds of sthapathis, painters, and clay sculptors.
            </p>
            <p>
              These master artisans developed a unique system where devotional art was fused with math. Clay harvested from the banks of the sacred Cauvery River was molded to represent deities, temple dancers, and royal court members. 
            </p>
            <p className="italic font-serif text-heritage-maroon pt-2">
              Our workshop, managed by Harshini Mathivanan, operates directly on these ancient streets, helping certified generational master sculptors pass their legacy down to their children.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white relative z-10">
            <img 
              className="w-full h-full object-cover" 
              alt="Elderly artisan hands delicately applying gold foil"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuADrT5RNykWFhWiOXh_7E_uF_vyks4MHOphZsrv6ct_ZmE0AMAd6S0wESVmgXC3lf2aP8AdUS-ZyeeajH0LyZ5ZaMHJO1Wp2l00urkA3QwK4agtuHYZ9Mvar9R2vqkiYNUS7RGy6f5VSq8_yrB3y2irIjKkwWOq7MNaP4DipBwliLtBCqSCHhbyl0xggGsC7oV9sMSpaFqzO0j1m5LNiSTok2oKReWoghG-iHfr9LtBkpeXRZ95vVyBOIWy2vxcR6IueMBr9dcTciI"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-heritage-gold/20 rounded-full blur-2xl z-0"></div>
          <div className="absolute -top-6 -right-6 w-40 h-40 bg-heritage-maroon/10 rounded-full blur-2xl z-0"></div>
        </div>

      </section>

      {/* Physics and Folklore of the Dancing Doll */}
      <section className="bg-heritage-cream/40 rounded-3xl border border-heritage-gold/10 p-8 md:p-12 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-heritage-gold uppercase text-xs tracking-widest font-bold block font-sans">
            Mathematical Harmony
          </span>
          <h3 className="font-serif text-3xl font-bold text-heritage-dark">
            The Dance of Gravity &amp; Clay
          </h3>
          <p className="text-sm text-gray-500 font-sans leading-relaxed">
            The Thanjavur Dancing Doll (Thalaiyatti Bommai) is a certified Geographical Indication (GI) toy that represents a perfect fusion of indigenous physics and art.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Feature item 1 */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs hover:shadow-md transition-shadow space-y-4">
            <div className="w-10 h-10 rounded-lg bg-heritage-maroon/10 text-heritage-maroon flex items-center justify-center">
              <Compass size={20} />
            </div>
            <h4 className="font-serif text-lg font-bold text-heritage-dark">Center of Gravity</h4>
            <p className="text-xs text-gray-600 leading-relaxed font-sans">
              The base of the doll is engineered from heavy river clay, while the upper body is made of lightweight paper-mâché. This shifts the center of gravity to the bottom, allowing it to oscillate endlessly without tipping over.
            </p>
          </div>

          {/* Feature item 2 */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs hover:shadow-md transition-shadow space-y-4">
            <div className="w-10 h-10 rounded-lg bg-heritage-maroon/10 text-heritage-maroon flex items-center justify-center">
              <Landmark size={20} />
            </div>
            <h4 className="font-serif text-lg font-bold text-heritage-dark">Earthen Silt Formula</h4>
            <p className="text-xs text-gray-600 leading-relaxed font-sans">
              Each doll uses silt harvested from specific pockets of the Cauvery delta. The silt is dried, ground, and mixed with wood pulp to ensure that the core maintains pristine density without cracking during oven fires.
            </p>
          </div>

          {/* Feature item 3 */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs hover:shadow-md transition-shadow space-y-4">
            <div className="w-10 h-10 rounded-lg bg-heritage-maroon/10 text-heritage-maroon flex items-center justify-center">
              <Brush size={20} />
            </div>
            <h4 className="font-serif text-lg font-bold text-heritage-dark">Generational Pigments</h4>
            <p className="text-xs text-gray-600 leading-relaxed font-sans">
              No machine-sprays are allowed. Master painters apply organic, skin-safe mineral pigments. High-end sets feature real 22k gold leaf foil glued onto the jewelry details to create a shimmering heirloom.
            </p>
          </div>

        </div>
      </section>

      {/* Cultural Significance Bento Grid */}
      <section className="space-y-10">
        <div className="text-left space-y-2">
          <span className="text-heritage-maroon font-sans text-xs font-bold uppercase tracking-widest block">
            Beyond Aesthetics
          </span>
          <h3 className="font-serif text-3xl font-bold text-heritage-dark">
            The Soul of the South Indian Home
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          <div className="md:col-span-8 bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm flex flex-col justify-between group">
            <div className="p-8 space-y-4">
              <span className="text-[10px] text-heritage-gold uppercase tracking-wider font-bold">Temple Influence</span>
              <h4 className="font-serif text-xl font-bold text-heritage-dark">Architectural Symmetry</h4>
              <p className="text-xs text-gray-600 leading-relaxed font-sans max-w-xl">
                The visual patterns carved onto our dolls jewelry replicate the actual stone relief columns of the Brihadeeswarar Temple. Symmetrical borders and poses represent classical South Indian Bharatanatyam mudras.
              </p>
            </div>
            <div className="h-64 overflow-hidden relative">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwYWgK3r6F8eIgjJI7Hl8uVDC7kUdtinUUTZzIhIt57guKj0fEBrKvkY5y1oYB5JYNtXEJ6vM4_sDjVsjyu-DO5CPwc5TVlghAaF3_CjKnBMFFC8qV8CiUL4Mh8GYm_yDQIu9Eq4aN2AfrLnGwqRkkpIvMSZ2r0XyvbszeFWzfzToCCS6Hvz_fmYpcTXb7Av20blvSGCV0oaki5lCGqe0Ng5QkyEYIsjfkppH9nPS0VRUIyOhqBk25dWMogFr2_pOjHSppAT-x320" 
                alt="Brihadeeswarar Temple Stone Carvings" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          <div className="md:col-span-4 bg-heritage-dark text-white rounded-3xl p-8 flex flex-col justify-between border border-heritage-gold/20 shadow-lg relative overflow-hidden group">
            <div className="space-y-4 z-10">
              <span className="text-[10px] text-heritage-gold uppercase tracking-widest font-bold block">Spirituality</span>
              <h4 className="font-serif text-xl font-bold text-heritage-gold leading-tight">Spiritual Anchors</h4>
              <p className="text-xs text-gray-300 leading-relaxed font-sans">
                In Tamil heritage, displaying a dancing doll in the living room is believed to absorb chaotic energy, introducing rhythmic visual balance and inviting prosperity into the household.
              </p>
            </div>
            <div className="text-5xl font-serif font-bold text-heritage-gold mt-8 z-10">
              1,000+
              <span className="text-xs block font-sans uppercase tracking-widest text-gray-400 font-bold mt-1">Years of Tradition</span>
            </div>
            <div className="absolute right-0 bottom-0 w-32 h-32 bg-heritage-maroon/25 rounded-tl-full z-0"></div>
          </div>

        </div>
      </section>

      {/* Quote Banner */}
      <section className="bg-heritage-maroon text-heritage-gold rounded-3xl p-8 md:p-12 text-center border border-heritage-gold/20 shadow-xl space-y-6 max-w-4xl mx-auto font-serif">
        <span className="text-4xl block opacity-30 font-sans">“</span>
        <blockquote className="text-xl md:text-2xl font-bold italic leading-relaxed max-w-2xl mx-auto">
          "To own a Thanjavur craft is to hold a fragment of a kingdom's soul. It is a bridge between the glorious Chola past and a conscious, art-appreciative future."
        </blockquote>
        <cite className="block text-xs uppercase tracking-widest font-sans font-bold text-gray-300">
          — The Artisan Collective of Thanjavur
        </cite>
      </section>

    </div>
  );
}
