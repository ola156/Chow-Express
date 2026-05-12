import { Trash2, Plus, Minus, ArrowLeft, ShoppingCart, MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Cart = ({ items, onUpdate, onRemove }) => {
  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const navigate = useNavigate();

  // Function to generate the WhatsApp link with cart details
  const getWhatsAppLink = () => {
    const phoneNumber = "2348088105578";
    
    // Create the item list string
    const itemList = items
      .map((item) => `• ${item.name} (x${item.quantity}) - ₦${(item.price * item.quantity).toLocaleString()}`)
      .join('\n');

    const message = encodeURIComponent(
      `Hello Chow Express! 🍔\n\nI'd like to place an order:\n\n${itemList}\n\n*Total: ₦${subtotal.toLocaleString()}*\n\nPlease confirm my order!`
    );

    return `https://wa.me/${phoneNumber}?text=${message}`;
  };

  if (items.length === 0) {
    return (
      <section className="py-20 px-6 text-center min-h-[80vh] flex flex-col items-center justify-center bg-white">
        <div className="w-32 h-32 bg-gray-50 rounded-full flex items-center justify-center mb-8">
           <ShoppingCart size={48} className="text-gray-300" />
        </div>
        <h2 className="text-4xl font-black uppercase mb-2">Your Cart is Empty</h2>
        <p className="text-gray-500 mb-8">Add some delicious items from our menu!</p>
        
        <button 
          onClick={() => navigate('/')}
          className="bg-fireOrange text-white px-10 py-4 rounded-full font-bold flex items-center gap-2"
        >
          <ArrowLeft size={20} /> BACK TO MENU
        </button>
      </section>
    );
  }

  return (
    <section id="cart" className="py-8 bg-gray-50/50 px-6">
      <div className="max-w-xl mx-auto">
        <div className="flex items-center gap-4 mb-10">
          <button onClick={() => navigate('/')} className="hover:scale-110 transition-transform">
            <ArrowLeft className="text-black" />
          </button>
          <h2 className="text-4xl font-black uppercase italic">Your <span className="text-fireOrange">Order</span></h2>
        </div>

        {/* Cart Items List */}
        <div className="space-y-4 mb-12">
          {items.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-[2rem] shadow-sm border border-gray-100 flex gap-4 items-center">
              <img src={item.image} className="w-24 h-24 rounded-2xl object-cover" alt={item.name} />
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-black text-xl text-gray-900">{item.name}</h3>
                  <button onClick={() => onRemove(item.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                    <Trash2 size={20} />
                  </button>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-fireOrange font-black text-xl">₦{item.price.toLocaleString()}</span>
                  <div className="bg-gray-50 rounded-full px-4 py-2 flex items-center gap-4 border border-gray-100">
                    <button onClick={() => onUpdate(item.id, -1)} className="hover:text-fireOrange"><Minus size={18} /></button>
                    <span className="font-black text-lg">{item.quantity}</span>
                    <button onClick={() => onUpdate(item.id, 1)} className="hover:text-fireOrange"><Plus size={18} /></button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pricing Summary */}
        <div className="space-y-4 pt-6 border-t-2 border-dashed border-gray-200 mb-8">
          <div className="flex justify-between text-gray-500 font-bold text-xl">
            <span>Items ({items.length})</span>
            <span>₦{subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-black font-black text-3xl italic uppercase">
            <span>Total</span>
            <span className="text-fireOrange">₦{subtotal.toLocaleString()}</span>
          </div>
        </div>

        {/* WhatsApp Order Button */}
        <a 
          href={getWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-fireOrange text-white py-4 rounded-[2rem] font-black text-md uppercase italic flex items-center justify-center gap-4 shadow-xl shadow-fireOrange/20 hover:scale-[1.02] transition-transform"
        >
          <MessageCircle size={24} />
          Order via WhatsApp
        </a>
      </div>
    </section>
  );
};

export default Cart;