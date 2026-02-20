
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ImageLoop from '../components/ImageLoop';
import Services from '../components/Services'; 
const Home: React.FC = () => {
  const [introStage, setIntroStage] = useState<'typing' | 'done' | 'popping' | 'hidden'>('typing');
  const [introText, setIntroText] = useState('');
  const fullText = "60 BASE";
  const observerRef = useRef<IntersectionObserver | null>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const scrollToProjects = () => {
  projectsRef.current?.scrollIntoView({ 
    behavior: 'smooth', 
    block: 'start' 
  });
};

  useEffect(() => {
    let currentIdx = 0;
    const typingInterval = setInterval(() => {
      if (currentIdx <= fullText.length) {
        setIntroText(fullText.slice(0, currentIdx));
        currentIdx++;
      } else {
        clearInterval(typingInterval);
        setIntroStage('done');
        
        setTimeout(() => {
          setIntroStage('popping');
          setTimeout(() => {
            setIntroStage('hidden');
          }, 1000);
        }, 600);
      }
    }, 120);

    return () => clearInterval(typingInterval);
  }, []);

  useEffect(() => {
    if (introStage !== 'hidden') return;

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
  }, [introStage]);

  return (
    <div className="bg-black text-white overflow-x-hidden selection:bg-white selection:text-black">
      {introStage !== 'hidden' && (
        <div 
          className={`fixed inset-0 z-[100] bg-black flex items-center justify-center transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1) ${
            introStage === 'popping' ? 'opacity-0 scale-[2.5] pointer-events-none' : 'opacity-100 visible'
          }`}
        >
          <div className="relative text-center px-4">
            <h1 
              className={`text-[18vw] md:text-[15vw] font-black tracking-tighter transition-all duration-1000 ease-in-out whitespace-nowrap text-white ${
                introStage === 'popping' ? 'tracking-[5vw] blur-md' : 'tracking-tighter'
              }`}
              style={{ direction: 'ltr' }}
            >
              {introText}
              <span className={`inline-block w-[3px] h-[14vw] md:h-[12vw] bg-white ml-2 align-middle ${introStage === 'done' ? 'animate-ping' : 'animate-blink'}`}></span>
            </h1>
          </div>
        </div>
      )}

      <div className={`transition-all duration-1000 delay-500 ${introStage !== 'hidden' ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
        {/* قسم العنوان الجديد العاجبك */}
      {/* قسم العنوان المحدث: 60Base مع Visual Agency بحجم أصغر */}
        {/* قسم العنوان: 60Base مع Visual Agency بالمنتصف وتنسيق مثالي */}
        {/* قسم العنوان: حل مشكلة الترتيب وإضافة مسافة عمودية */}
        {/* سكشن العنوان الرئيسي المحدث */}
        <section className="relative min-h-screen flex flex-col items-center justify-center bg-black overflow-hidden px-6">
      {/* Background Subtle Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)] pointer-events-none"></div>

      <div className="relative z-10 text-center flex flex-col items-center">
        {/* Top Tagline */}
        <p className="text-[10px] md:text-xs font-bold tracking-[0.5em] text-gray-400 uppercase mb-8 animate-fade-in">
          Creative Powerhouse
        </p>

        {/* Main Title with Gradient */}
<h1 className="text-[18vw] md:text-[180px] font-black leading-none tracking-tighter mb-4 select-none" style={{ direction: 'ltr' }}>
  <span className="bg-gradient-to-b from-[#999] via-[#444] to-[#111] bg-clip-text text-transparent inline-block transform scale-y-110">
    60 BASE
  </span>
</h1>
        {/* Subtitle - Italic & Elegant */}
        <h2 className="text-4xl md:text-7xl font-extralight italic text-white/90 tracking-tight mt-[-20px] md:mt-[-40px]">
          Visual Agency.
        </h2>
      </div>

    {/* هذا الزر المحدث - انسخه وحطه بدل القديم */}
{/* الحاوية الخارجية للمكان والحركة */}
<div className="absolute bottom-16 left-8 md:left-24 animate-bounce-slow">
  <div 
    onClick={scrollToProjects} 
    className="flex items-center gap-4 px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full cursor-pointer transition-all duration-300 hover:bg-neutral-800 hover:scale-105 active:scale-95 group"
  >
    {/* النص */}
    <span className="text-[10px] font-bold tracking-[0.4em] text-gray-300 uppercase">
      SLIDE TO VIEW
    </span>

    {/* السهم اللي يتحرك للاسفل والاعلى دائماً */}
    <svg 
      className="w-4 h-4 text-white animate-arrow-down-up" 
      fill="none" 
      stroke="currentColor" 
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
    </svg>
  </div>

  {/* تعريف الحركة الخاصة بالسهم */}
  <style>{`
    @keyframes arrow-down-up {
      0%, 100% { transform: translateY(-4px); }
      50% { transform: translateY(4px); }
    }
    .animate-arrow-down-up {
      animation: arrow-down-up 1.2s ease-in-out infinite;
    }
  `}</style>
</div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1.5s ease-out forwards;
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
      `}</style>
    </section>

       {/* هذا هو النيشان اللي راح يوصلك له الزر */}
<div ref={projectsRef}>
  <ImageLoop />
</div>

        <section id="about" className="py-20 md:py-32 px-6 md:px-24 bg-black">
  <div className="max-w-5xl mr-auto">
    <h2 className="text-3xl md:text-6xl font-bold mb-8 md:mb-12 reveal opacity-0 translate-y-10 transition-all duration-1000">
      About Us
    </h2>
    <p 
  className="text-xl md:text-4xl text-white mb-12 reveal opacity-0 translate-y-10 transition-all duration-1000 delay-200 font-light max-w-5xl tracking-wide"
  style={{ lineHeight: '1.2', wordSpacing: '1px' }} // اهنا اللعب كله
>
  تصنع حلولاً بصرية تعبر عنك وعن مشروعك بهوية مؤثرة. تنطلق من فهم رؤيتك وأهدافك والمنافسين لك والترجمة إلى تصميم متناسق يترك انطباعاً طويل الأمد ويعزز حضورك في ذهن العملاء قبل وبعد وخلال البيع
</p>

    {/* الزر بالكامل في جهة اليمين */}
    <div className="w-full flex justify-end mt-12"> 
  <Link to="/about" className="group">
    {/* غيرنا الكلاس هنا إلى rounded-full */}
    <div className="flex items-center gap-4 border border-white/10 px-4 py-2 rounded-full transition-all duration-300 cursor-pointer bg-transparent hover:bg-neutral-800 active:scale-95">
      
      {/* السهم المتحرك (موجود أصلاً) */}
      <svg className="w-5 h-5 text-white animate-arrow-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
      </svg>

      {/* الكلمة */}
      <span className="text-white text-lg font-light">more about us</span>
      
    </div>
  </Link>
</div>
  </div>
</section>

        <Services />

        
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .animate-blink { animation: blink 0.8s infinite; }
        .cubic-bezier { transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1); }
      `}</style>
    </div>
  );
};

export default Home;
