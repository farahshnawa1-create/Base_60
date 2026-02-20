import React, { useEffect, useRef } from 'react';

const services = [
  { 
    title: 'Brand Identity', 
    desc: 'Crafting the visual soul of your brand through meticulous design and strategy.',
    arabic: 'تصميم الهوية البصرية والقيمة الجوهرية للعلامة التجارية.'
  },
  { 
    title: 'Digital Design', 
    desc: 'Bespoke UI/UX experiences that merge functionality with artistic expression.',
    arabic: 'تصميم تجربة المستخدم والواجهات الرقمية بلمسة فنية.'
  },
  { 
    title: 'Visual Content', 
    desc: 'High-end photography and cinematography to tell your brand story.',
    arabic: 'إنتاج محتوى بصري احترافي يحكي قصة نجاحكم.'
  }
];

const Services: React.FC = () => {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
      });
    }, { threshold: 0.1 });

    // مراقبة كل عنصر يحمل كلاس reveal-service
    const animatedElements = document.querySelectorAll('.reveal-service');
    animatedElements.forEach(el => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <section id="services" className="pt-16 pb-32 px-6 md:px-12 bg-[#050505]">
      <div className="max-w-7xl mx-auto">
        
        {/* العنوان والـ Tagline مع كلاسات الظهور */}
        <div className="mb-24 text-center reveal-service opacity-0 translate-y-10 transition-all duration-1000">
          <div className="inline-block px-4 py-1 border border-white/10 rounded-full mb-6">
             <h2 className="text-[10px] font-bold tracking-[0.4em] text-gray-500 uppercase">What We Do</h2>
          </div>
          <h3 className="text-5xl md:text-7xl font-black tracking-tighter gradient-text">Elevating Standards</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className="reveal-service opacity-0 translate-y-10 transition-all duration-1000 glass p-10 md:p-14 group hover:bg-[#1a1a1a] transition-all flex flex-col h-full relative overflow-hidden cursor-pointer"
              style={{ transitionDelay: `${idx * 1}ms` }} // تأثير تسلسلي (واحد ورا الثاني)
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-black/5 rounded-full -mr-16 -mt-16 transition-transform duration-100 group-hover:scale-[4] pointer-events-none"></div>
              
              <span className="text-sm font-black text-white/20 group-hover:text-white/10 transition-colors relative z-10">0{idx + 1}</span>
              
              <h4 className="text-3xl font-bold mt-10 mb-6 group-hover:text-white transition-colors tracking-tight relative z-10">
                {service.title}
              </h4>
              
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors leading-relaxed mb-8 text-lg font-light relative z-10">
                {service.desc}
              </p>
              
              <div className="mt-auto pt-8 border-t border-white/5 group-hover:border-white/10 relative z-10">
                <p className="arabic-text text-xl text-gray-300 group-hover:text-white font-medium transition-colors">
                  {service.arabic}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;