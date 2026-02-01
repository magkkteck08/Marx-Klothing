import React, { useState, useEffect } from 'react';

// STABLE LUXURY IMAGES FROM PEXELS
const products = [
  { id: 1, name: "Bespoke Suit", price: "Enquire for Price", img: "https://images.pexels.com/photos/1342609/pexels-photo-1342609.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 2, name: "Midnight Kaftan", price: "Enquire for Price", img: "https://images.pexels.com/photos/2988637/pexels-photo-2988637.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 3, name: "Traditional Agbada", price: "Enquire for Price", img: "https://images.pexels.com/photos/375880/pexels-photo-375880.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 4, name: "Signature Blazer", price: "Enquire for Price", img: "https://images.pexels.com/photos/1689731/pexels-photo-1689731.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 5, name: "White Wedding Set", price: "Enquire for Price", img: "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 6, name: "Luxury Native", price: "Enquire for Price", img: "https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg?auto=compress&cs=tinysrgb&w=800" },
];

function App() {
  const [showScroll, setShowScroll] = useState(false);
  const whatsappLink = "https://wa.me/2349073754047";
  const igLink = "https://instagram.com/magkk_tigrr8";

  useEffect(() => {
    const handleScroll = () => setShowScroll(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-serif selection:bg-zinc-900 selection:text-white">
      
      {/* --- GLASS NAVBAR --- */}
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-6 py-5 bg-white/70 backdrop-blur-xl border-b border-zinc-50">
        <span className="text-[10px] tracking-[0.6em] font-bold uppercase">MARX KLOTHING</span>
        <a href={whatsappLink} target="_blank" className="text-[9px] tracking-[0.3em] uppercase border-b border-zinc-900 pb-1">Order Now</a>
      </nav>

      {/* --- HERO SECTION --- */}
      <header className="relative h-screen flex items-center justify-center bg-white overflow-hidden">
        {/* Only shows on desktop to keep mobile fast */}
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale hidden md:block">
          <source src="https://assets.mixkit.co/videos/preview/mixkit-tailor-working-with-sewing-machine-close-up-15854-large.mp4" type="video/mp4" />
        </video>

        <div className="relative z-10 text-center px-4">
          <h1 className="text-6xl md:text-[12rem] tracking-tighter uppercase font-light leading-none mb-4">
            MARX <br className="md:hidden" /> KLOTHING
          </h1>
          <p className="text-zinc-400 tracking-[0.8em] uppercase text-[9px] md:text-xs mb-12">
            Bespoke • Tailoring • Excellence
          </p>
          <a href={whatsappLink} className="inline-block bg-zinc-900 text-white px-16 py-5 text-[10px] tracking-[0.4em] uppercase hover:bg-zinc-700 transition-all duration-500">
            Start A Project
          </a>
        </div>
      </header>

      {/* --- ABOUT / PHILOSOPHY --- */}
      <section className="py-48 px-6 bg-white border-y border-zinc-50">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[9px] tracking-[0.5em] uppercase text-zinc-400 mb-12">Our Philosophy</p>
          <h2 className="text-3xl md:text-6xl font-light italic mb-12 leading-[1.1]">
            "Fashion fades, but a well-fitted <br/> story is eternal."
          </h2>
          <div className="w-12 h-[1px] bg-zinc-200 mx-auto mb-12"></div>
          <p className="text-zinc-500 leading-[2.2] font-sans text-sm md:text-lg max-w-2xl mx-auto tracking-wide">
            Based in the heart of Lagos, <span className="text-zinc-900">Marx Klothing</span> is a haven for the modern gentleman. 
            We combine high-grade materials with centuries-old tailoring techniques to create garments that feel like a second skin.
          </p>
        </div>
      </section>

      {/* --- GRID GALLERY --- */}
      <main className="max-w-[1400px] mx-auto py-32 px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          {products.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="relative overflow-hidden aspect-[4/5] bg-zinc-100 mb-8">
                <img 
                  src={item.img} 
                  alt={item.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1.5s] group-hover:scale-110"
                />
              </div>
              <div className="text-center">
                <h3 className="text-xs tracking-[0.3em] uppercase mb-2 font-medium">{item.name}</h3>
                <p className="text-[10px] text-zinc-400 uppercase tracking-widest mb-4 italic">{item.price}</p>
                <div className="w-6 h-[1px] bg-zinc-200 mx-auto group-hover:w-20 group-hover:bg-zinc-900 transition-all duration-500"></div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* --- STUDIO INFO & FOOTER --- */}
      <footer className="bg-zinc-900 text-zinc-100 py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-5xl tracking-tighter uppercase font-light mb-8">The Studio</h2>
            <p className="text-zinc-500 font-sans leading-loose text-sm max-w-sm mb-12">
                47 Elegance Plaza, Admiralty Way, Lekki Phase 1, Lagos. <br/>
                Strictly by appointment.
            </p>
            <div className="flex gap-12">
                <div>
                    <p className="text-[8px] tracking-[0.4em] uppercase text-zinc-600 mb-4">Phone</p>
                    <p className="text-xs font-sans">09073754047</p>
                </div>
                <div>
                    <p className="text-[8px] tracking-[0.4em] uppercase text-zinc-600 mb-4">Instagram</p>
                    <a href={igLink} target="_blank" className="text-xs font-sans hover:text-zinc-400">@magkk_tigrr8</a>
                </div>
            </div>
          </div>
          
          <div className="flex flex-col justify-end items-start lg:items-end">
            <a href={whatsappLink} className="bg-white text-zinc-900 px-16 py-6 text-[10px] tracking-[0.4em] uppercase hover:bg-zinc-200 transition-all w-full md:w-auto text-center">
                Commission An Outfit
            </a>
            <p className="mt-20 text-[8px] tracking-[0.6em] uppercase text-zinc-600">
                © 2026 MARX KLOTHING • MADE IN NIGERIA
            </p>
          </div>
        </div>
      </footer>

      {/* --- BACK TO TOP --- */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-8 right-8 bg-zinc-900 text-white p-4 rounded-full shadow-2xl transition-all duration-700 ${showScroll ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </div>
  );
}

export default App;