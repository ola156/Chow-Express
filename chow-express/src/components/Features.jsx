import { ShieldCheck, Zap, Flame, MapPin, Phone, Clock } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <ShieldCheck className="w-10 h-10 text-fireOrange" />,
      title: "Premium Quality",
      desc: "Every dish is crafted with the highest culinary standards and premium ingredients."
    },
    {
      icon: <Zap className="w-10 h-10 text-fireOrange" />,
      title: "Express Delivery",
      desc: "Lightning-fast delivery across Ekiti. Your satisfaction is our top priority."
    },
    {
      icon: <Flame className="w-10 h-10 text-fireOrange" />,
      title: "Secret Spices",
      desc: "Experience the unique 'Chow Express' kick that defines our signature taste."
    }
  ];

  return (
    <>
      {/* 1. The Express Way Section */}
      <section id="about" className="bg-[#121212] py-20 px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter mb-4">
          THE <span className="text-fireOrange">EXPRESS</span> WAY
        </h2>
        <p className="text-gray-400 text-lg mb-16">Why people keep coming back for more.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {features.map((f, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-20 h-20 bg-fireOrange/10 border border-fireOrange/20 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-fireOrange/5">
                {f.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{f.title}</h3>
              <p className="text-gray-400 leading-relaxed max-w-xs italic">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

    
    </>
  );
};

export default Features;