
import React from 'react';

const Services: React.FC = () => {
  const serviceList = [
    { 
      id: '01', 
      title: 'Brand Design', 
      desc: 'Creating comprehensive visual identities that stand out. We build the foundation of your brands presence.'
    },
    { 
      id: '02', 
      title: 'Editorial Design', 
      desc: 'Crafting printed and digital publications with a focus on typography, layout, and visual storytelling.'
    },
    { 
      id: '03', 
      title: 'Type Design', 
      desc: 'Designing custom Arabic and Latin typefaces that reflect character and culture.'
    },
    { 
      id: '04', 
      title: 'Print Design', 
      desc: 'Bringing ideas to the physical world through tactile experiences and high-quality production.'
    }
  ];

  return (
    <div className="bg-black text-white pt-40 pb-32 px-6 md:px-24 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-6xl md:text-9xl font-black mb-12">Services</h1>
        <p className="text-xl md:text-3xl text-[#808080] max-w-3xl mb-32 leading-relaxed">
          We leverage our deep roots in Arabic culture and modern visual language to provide exceptional design solutions for ambitious projects.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          {serviceList.map((service) => (
            <div key={service.id} className="border-t border-white/20 pt-12">
              <span className="text-[#808080] font-mono text-lg mb-6 block">{service.id}</span>
              <h2 className="text-4xl font-bold mb-6">{service.title}</h2>
              <p className="text-[#808080] text-lg leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
