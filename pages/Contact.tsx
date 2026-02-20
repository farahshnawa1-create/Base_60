import React, { useEffect, useRef } from 'react';

const Contact: React.FC = () => {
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

    const animatedElements = document.querySelectorAll('.reveal');
    animatedElements.forEach(el => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <div className="bg-black text-white pt-40 pb-32 px-6 md:px-24 min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        {/* كلمة Contact بالمنتصف */}
        <h1 className="text-6xl md:text-9xl font-black mb-24 text-center tracking-tighter reveal opacity-0 translate-y-10 transition-all duration-1000">
          Contact
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          
          {/* 1. قسم المعلومات (صار على اليسار - جهة الإنجليزي) */}
          {/* 1. قسم المعلومات (تمت إضافة lg:pl-20 لإزاحته لليمين في الشاشات الكبيرة) */}
<div className="space-y-12 text-left reveal opacity-0 translate-y-10 transition-all duration-1000 delay-300 order-2 lg:order-1 lg:pl-32" style={{ direction: 'ltr' }}>
  <div>
    <h4 className="text-[#808080] uppercase tracking-widest text-sm mb-4">Location</h4>
    <p className="text-2xl md:text-3xl font-light"> Iraq</p>
  </div>
  <div>
    <h4 className="text-[#808080] uppercase tracking-widest text-sm mb-4">Email</h4>
    <p className="text-2xl md:text-3xl font-light">hello@60base.agency</p>
  </div>
  <div>
    <h4 className="text-[#808080] uppercase tracking-widest text-sm mb-4">Socials</h4>
    <div className="flex flex-col gap-4 text-2xl md:text-3xl font-light">
      <a href="#" className="hover:text-[#808080] transition-colors w-fit">Instagram</a>
      <a href="#" className="hover:text-[#808080] transition-colors w-fit">Behance</a>
      <a href="#" className="hover:text-[#808080] transition-colors w-fit">LinkedIn</a>
    </div>
  </div>
</div>

          {/* 2. قسم الفورم (صار على اليمين) */}
          {/* 2. قسم الفورم (جهة اليمين) */}
<div className="reveal opacity-0 translate-y-10 transition-all duration-1000 delay-500 order-1 lg:order-2" style={{ direction: 'ltr' }}>
  
  {/* حاوية العناوين: دمجنا الإنجليزي والعربي حتى يتحركون سوية وبمسافة قريبة */}
  <div className="mb-12 flex flex-col leading-tight w-fit">
  {/* الإنجليزي - جعلنا العرض fit-content حتى العربي ما يطفر بعيد */}
  <h2 className="text-3xl md:text-4xl font-light text-left whitespace-nowrap">
    Have a vision? Let’s bring it to life.
  </h2>
  
  {/* العربي: 
      - w-full هنا راح تكون بنفس عرض النص الإنجليزي بالضبط بفضل w-fit بالأعلى.
      - text-right راح تشمر العربي تحت نهاية كلمة life بالضبط.
  */}
  <div className="w-full text-right mt-3">
    <span 
      className="text-xl md:text-2xl font-light opacity-80 inline-block" 
      style={{ direction: 'rtl' }}
    >
      عندك رؤية؟ خلينا نجلبها لحياتك.
    </span>
  </div>
</div>
  <form className="space-y-8">
  {/* حقل الاسم */}
  <div className="border-b border-white/20 pb-4 focus-within:border-white/60 transition-colors duration-300">
    <input 
      type="text" 
      placeholder="Your Name" 
      className="bg-transparent w-full outline-none text-xl md:text-2xl placeholder:text-white/20 focus:text-white transition-all p-0"
    />
  </div>

  {/* حقل الإيميل */}
  <div className="border-b border-white/20 pb-4 focus-within:border-white/60 transition-colors duration-300">
    <input 
      type="email" 
      placeholder="Your Email" 
      className="bg-transparent w-full outline-none text-xl md:text-2xl placeholder:text-white/20 focus:text-white transition-all p-0"
    />
  </div>

  {/* حقل نص المشروع - تم ضبط الـ padding والـ leading */}
  <div className="border-b border-white/20 pb-2 focus-within:border-white/60 transition-colors duration-300">
  <textarea 
    placeholder="About the project" 
    rows={4}
    className="bg-transparent w-full outline-none text-xl md:text-2xl placeholder:text-white/20 focus:text-white transition-all resize-none p-0 m-0 block leading-none"
    style={{ 
      paddingTop: '0px', 
      marginTop: '20px', // رفعة إضافية للأعلى لتقليل الفراغ الرأسي تماماً
      lineHeight: '0.9'   // يخلي الخط (المؤشر) أقصر ومناسب لحجم الكلمة
    }}
  ></textarea>
</div>

  <div className="pt-4">
    <button 
      type="submit" 
      className="group relative inline-flex items-center justify-center bg-white text-black px-12 py-5 rounded-full font-bold overflow-hidden transition-all hover:pr-14 active:scale-95"
    >
      <span className="relative z-10">Send Message</span>
      <span className="absolute right-5 opacity-0 group-hover:opacity-100 transition-all text-2xl">→</span>
    </button>
  </div>
</form>
</div>

        </div>
      </div>
    </div>
  );
};

export default Contact;