import { MapPin, Clock, Phone, MessageCircle } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="bg-white py-16 px-6">
      <div className="max-w-xl mx-auto">
        {/* Title from Screenshot 182928 */}
        <h2 className="text-5xl font-black text-black uppercase tracking-tight mb-4">
          FIND <span className="text-fireOrange italic">US</span>
        </h2>
        <p className="text-gray-500 text-xl italic mb-8 leading-tight">
          Visit any of our outlets across Ekiti or give us a call to order directly.
        </p>

        {/* Outlet Card from Screenshot 182928 */}
        <div className="bg-[#F5F5F5] rounded-3xl p-8 border-l-[6px] border-fireOrange shadow-sm">
          <h3 className="text-2xl font-black text-gray-900 mb-6">Main Outlet</h3>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4 text-gray-600">
              <MapPin className="text-fireOrange" size={24} />
              <span className="text-lg font-medium">Ekiti State, Nigeria</span>
            </div>
            <div className="flex items-center gap-4 text-gray-600">
              <Clock className="text-fireOrange" size={24} />
              <span className="text-lg font-medium">9 AM - 10 PM Daily</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


export default Contact;