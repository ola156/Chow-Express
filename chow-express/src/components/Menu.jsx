import { useState } from 'react';
import { menuData } from '../data';
import { Plus } from 'lucide-react';

const Menu = ({ onAddToCart }) => {
  const [activeTab, setActiveTab] = useState("Sharwama");
  const categories = ["Sharwama", "Rice + Extras", "Entrees", "Pasta and Risotto", "Desserts", "Beverages"];

  const filteredItems = menuData.filter(item => item.category === activeTab);

  return (
    <section id="menu" className="py-20 bg-white">
      <div className="text-center mb-10 px-6">
        <div className="inline-block border-2 border-fireOrange rounded-full px-6 py-1 mb-4">
           <span className="text-fireOrange font-black text-sm uppercase tracking-widest">Freshly Prepared</span>
        </div>
        <h2 className="text-5xl font-black text-brandCharcoal italic mb-4">
          OUR <span className="text-fireOrange">MENU</span>
        </h2>
        <div className="w-24 h-1.5 bg-fireOrange mx-auto rounded-full mb-6"></div>
        <p className="text-gray-500 font-medium max-w-xs mx-auto">
          Choose from our wide variety of delicious meals and drinks.
        </p>
      </div>

      {/* Tabs Container */}
      <div className="flex gap-4 py-2 overflow-x-auto no-scrollbar px-4 mb-12 scroll-smooth">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`whitespace-nowrap px-6 py-3 rounded-full font-black text-lg transition-all duration-300
              ${activeTab === cat 
                ? 'bg-fireOrange text-white shadow-lg shadow-fireOrange/30 scale-105' 
                : 'bg-gray-50 text-gray-400 border border-gray-100'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Food Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 px-6">
        {filteredItems.map((item) => (
          <div key={item.id} className="relative group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-50">
            {/* Price Badge */}
            <div className="absolute top-4 right-4 z-10 bg-fireOrange text-white font-black px-3 py-1 rounded-xl text-sm">
              ₦{item.price.toLocaleString()}
            </div>
            
            {/* Image */}
            <div className="aspect-square w-full overflow-hidden">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-4">
              <h3 className="font-bold text-gray-800 mb-3 truncate">{item.name}</h3>
             <button 
    onClick={() => onAddToCart(item)}
    className="w-full bg-fireOrange/5 text-fireOrange flex items-center justify-center gap-2 py-3 rounded-2xl font-black text-xs uppercase tracking-tighter hover:bg-fireOrange hover:text-white transition-colors"
  >
    <Plus size={16} />
    Add to Cart
  </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Menu;