import { ShoppingCart, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Header = ({ cartCount }) => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Helper function for smooth scrolling
  const scrollToSection = (id) => {
    // If you are on a different page (like /cart), navigate home first
    if (window.location.pathname !== '/') {
      navigate('/');
      // Delay scroll slightly to allow home page to load
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMenuOpen(false); // Close mobile menu
  };

  return (
    <header className="sticky top-0 z-[100] bg-white/95 backdrop-blur-md border-b border-charcoal/5 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* 1. Logo & Brand */}
        <Link to="/" className="flex items-center gap-3">
          <div className="bg-fireOrange text-white font-black px-2 py-1 rounded-lg text-xl">CE</div>
          <h1 className="text-md md:text-xl font-black italic">CHOW <span className="text-fireOrange">EXPRESS</span></h1>
        </Link>

        {/* 2. Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest text-gray-400">
          <button onClick={() => scrollToSection('menu')} className="hover:text-fireOrange transition-colors">Menu</button>
          <button onClick={() => scrollToSection('about')} className="hover:text-fireOrange transition-colors">Why Us</button>
          <button onClick={() => scrollToSection('contact')} className="hover:text-fireOrange transition-colors">Find Us</button>
        </nav>

        {/* 3. Action Icons */}
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/cart')} className="relative p-2 text-charcoal">
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-fireOrange text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden bg-fireOrange/10 text-fireOrange px-3 py-1 rounded-full font-black uppercase text-xs tracking-tighter"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={20} /> : "Menu"}
          </button>
        </div>
      </div>

      {/* 4. Mobile Sidebar */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#121212] border-b border-white/10 p-6 flex flex-col gap-6 md:hidden animate-in slide-in-from-top duration-300 text-white shadow-2xl">
          <button onClick={() => scrollToSection('menu')} className="text-left text-xl font-bold border-b border-white/5 pb-2">Our Menu</button>
          <button onClick={() => scrollToSection('about')} className="text-left text-xl font-bold border-b border-white/5 pb-2">Why Express?</button>
          <button onClick={() => scrollToSection('contact')} className="text-left text-xl font-bold border-b border-white/5 pb-2">Contact Us</button>
          <button onClick={() => navigate('/cart')} className="text-left text-xl font-bold border-b border-white/5 pb-2">My Cart ({cartCount})</button>
          
          <a 
            href="https://wa.me/2348088105578"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-fireOrange w-full py-4 rounded-xl font-black uppercase tracking-widest text-white shadow-lg shadow-fireOrange/20 text-center"
          >
            Order on WhatsApp
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;