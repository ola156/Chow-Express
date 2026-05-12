import { Phone, MessageCircle } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white px-4 pb-12 mt-8">
      <div className="max-w-xl mx-auto bg-[#1A1A1A] rounded-[3.5rem] p-10 text-left relative overflow-hidden">
        
        {/* STAY CONNECTED Header with Orange Background */}
        <div className="inline-block px-3 py-1 mb-6 transform -skew-x-2">
          <h2 className="text-3xl md:text-4xl font-black text-white italic uppercase tracking-tighter leading-none">
            STAY CONNECTED
          </h2>
        </div>

        {/* Quick Order with Orange Background */}
        <div className="mb-8">
          <span className="px-2 py-0.5 text-white text-xl font-bold leading-none">
            Quick Order & Support
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-4 mb-14">
          {/* Phone Call Link */}
  <a 
    href="tel:+2348088105578" 
    className="w-full bg-fireOrange hover:bg-fireOrange/90 text-white flex items-center justify-center gap-3 py-4 rounded-[2rem] text-md font-black uppercase shadow-[0_10px_20px_rgba(255,90,31,0.3)] transition-transform active:scale-95"
  >
    <Phone fill="currentColor" size={24} />
    <span>CLICK TO CALL</span>
  </a>

        {/* WhatsApp Link */}
  <a 
    href="https://wa.me/2348088105578" 
    target="_blank" 
    rel="noopener noreferrer"
    className="w-full bg-transparent border-2 border-gray-700 text-white px-2 flex items-center justify-center gap-3 py-4 rounded-[2rem] text-md font-black uppercase hover:bg-white/5 transition-all"
  >
    <MessageCircle size={24} />
    <span>CHAT ON WHATSAPP</span>
  </a>
        </div>

        {/* Divider and Dynamic Copyright */}
        <div className="pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-500 font-black text-sm uppercase tracking-widest leading-loose max-w-[250px] mx-auto">
            © {currentYear} CHOW EXPRESS. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;