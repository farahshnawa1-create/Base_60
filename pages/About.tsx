import React, { useState, useEffect, useRef } from 'react';

const About: React.FC = () => {
  const images = [
    '/image/mahde.jpg',
    '/image/tmar.jpg',
    '/image/farah.jpg',
    '/image/yasser.jpg',
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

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
    // قللنا الـ padding الجانبي بالموبايل (px-3) حتى نستغل العرض للكتابة والصور
    <div className="bg-black text-white pt-24 md:pt-40 pb-20 md:pb-32 px-3 md:px-24 min-h-screen">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* العنوان */}
        <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-9xl font-black mb-12 md:mb-24 reveal opacity-0 translate-y-10 transition-all duration-1000 text-center w-full tracking-tighter uppercase">
          About us
        </h1>
        
        {/* الحاوية الرئيسية مع تعديل الـ Padding للموبايل */}
<div className="grid grid-cols-2 gap-4 md:gap-24 items-center w-full px-2 md:px-0">
  
  {/* قسم النصوص - يمين */}
  <div className="flex flex-col justify-center space-y-4 md:space-y-10 reveal opacity-0 translate-y-10 transition-all duration-1000 delay-300">
    <div 
      className="text-white font-light text-right md:text-justify leading-[1.6] md:leading-[1.8]"
      style={{ 
        // هذا السر: الخط راح يكون حجمه 3.2% من عرض الشاشة بالموبايل 
        // وما يقل عن 11px ولا يزيد عن 24px بالحاسبة
        fontSize: 'clamp(11px, 3.2vw, 24px)' 
      }}
    >
      <p className="mb-3 md:mb-6">
        وكالة 
        <span style={{ direction: 'ltr', display: 'inline-block' }} className="mx-1 font-bold">
          60 BASE
        </span> 
        هي وكالة إبداعية مقرها في العراق، أسسها فريق من المصممين الشباب الطموحين.
      </p>
      <p className="mb-3 md:mb-6">
        نحن نؤمن بأن التصميم ليس مجرد جماليات، بل هو أداة قوية للتواصل والتعبير عن الهوية الثقافية.
      </p>
      <p>
        مهمتنا هي خلق خيارات بصرية مبتكرة تعبر عن شخصية كل مشروع، مع التركيز على الثقافة العربية.
      </p>
    </div>
  </div>
  
  {/* قسم الصور - يسار */}
  <div className="flex flex-col items-center reveal opacity-0 translate-y-10 transition-all duration-1000 delay-500">
    <div className="relative w-full aspect-[4/5] rounded-xl md:rounded-2xl overflow-hidden bg-white/5 shadow-2xl border border-white/5 max-w-[200px] sm:max-w-sm md:max-w-md">
      {images.map((src, index) => (
        <img 
          key={index}
          src={src} 
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out filter grayscale ${
            index === currentIndex ? 'opacity-80 scale-100' : 'opacity-0 scale-105'
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
    </div>

    <p className="mt-3 md:mt-6 text-[8px] md:text-xs uppercase tracking-[0.2em] text-white/50 font-semibold">
      our team
    </p>
  </div>

</div>
      </div>
    </div>
  );
};

export default About;