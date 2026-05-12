import { MessageCircle, List } from 'lucide-react';

const Hero = () => {
const scrollToSection = (id) => {
   
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
   
   
  };

  return (
    <section className="relative flex flex-col items-center justify-center text-center px-6 py-8 md:py-12 bg-white">
      
      {/* 1. Top Badge */}
      <div className="bg-fireOrange/10 border border-fireOrange/20 px-6 py-2 rounded-full mb-6">
        <span className="text-fireOrange font-black text-xs md:text-sm uppercase tracking-widest">
          Ekiti's Finest Choice
        </span>
      </div>

      {/* 2. Main Title */}
      <h2 className="flex flex-col gap-0 leading-none mb-4">
        <span className="text-5xl md:text-6xl font-black text-brandCharcoal tracking-tighter uppercase">
          CHOW
        </span>
        <span className="text-5xl md:text-6xl font-black text-fireOrange tracking-tighter uppercase italic -mt-2">
          EXPRESS
        </span>
      </h2>

      {/* 3. Description */}
      <p className="max-w-md text-gray-500 text-lg md:text-xl font-medium leading-relaxed mb-10">
        Experience the authentic taste of fire-grilled perfection. 
        Fresh, fast, and legendary delivery in Ekiti.
      </p>

      {/* 4. Action Buttons */}
      <div className="w-full md:flex-row lg:max-w-[50%] flex flex-col gap-4">
      
{/* WhatsApp Link */}
  <a 
    href="https://wa.me/2348088105578" 
    target="_blank" 
    rel="noopener noreferrer"
   className="group relative w-full bg-fireOrange hover:bg-fireOrange/90 text-white flex items-center justify-center gap-3 py-5 rounded-full text-lg font-black uppercase tracking-wider transition-all active:scale-95 shadow-xl shadow-fireOrange/30"
  >
    <MessageCircle className="w-6 h-6" />
    <span>Order on WhatsApp</span>
  </a>
        {/* Menu Button */}
        <button 
         onClick={() => scrollToSection('menu')}
        className="w-full border-2 border-fireOrange text-fireOrange hover:bg-fireOrange/5 flex items-center justify-center gap-3 py-5 rounded-full text-lg font-black uppercase tracking-wider transition-all active:scale-95">
          <List className="w-6 h-6" />
          <span>View Full Menu</span>
        </button>
      </div>

      {/* 5. Food Image (as seen in your screenshot) */}
      <div className="mt-16 w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl">
        <img 
          src="https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=1200" 
          alt="Delicious Burger and Sides" 
          className="w-full h-auto object-cover"
        />
      </div>
    </section>
  );
};

export default Hero;