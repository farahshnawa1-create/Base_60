import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <footer className="bg-black text-white pt-10 flex flex-col">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-10 w-full">
        
        {/* سكشن الـ CTA */}
        <section 
          ref={sectionRef}
          className={`py-20 md:py-32 bg-black transition-all duration-1000 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="w-full flex flex-col items-end px-6 md:px-24"> 
            <div className="w-full max-w-4xl mb-12" style={{ direction: 'ltr' }}>
              <p className="text-2xl md:text-5xl lg:text-6xl text-white font-light tracking-tight leading-[1.2] text-left">
                Together, we can create an experience <br className="hidden md:block" />
                that resonates with your vision.
              </p>
            </div>
          
            <div className="flex justify-end mt-4">
              <Link to="/contact" className="group relative">
                <div className="relative flex items-center gap-3 border border-white/20 px-5 py-2 rounded-full overflow-hidden transition-all duration-300 cursor-pointer bg-transparent hover:bg-neutral-800 active:scale-95">
                  <svg className="w-4 h-4 text-white animate-arrow-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                  <span className="text-white text-sm md:text-base font-light tracking-wide">Contact Now</span>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* الخط الفاصل */}
        <div className="relative w-full mb-12">
          <div className="w-full h-[1px] bg-gradient-to-l from-transparent via-white/20 to-transparent"></div>
          <div className="flex justify-between items-start mt-6 text-[10px] md:text-xs uppercase tracking-[0.2em] font-light text-white/50">
            <div className="flex gap-4 items-center">
              <div className="flex flex-col gap-1">
                <div className="w-1 h-1 bg-white/40 rounded-full"></div>
                <div className="w-1 h-1 bg-white/40 rounded-full"></div>
                <div className="w-1 h-1 bg-white/40 rounded-full"></div>
              </div>
              <div className="flex flex-col">
                <span>designed by</span>
                <span className="text-white font-medium lowercase">60base.agency</span>
              </div>
            </div>
            <div className="flex flex-col text-left">
              <span>for projects</span>
              <span className="text-white font-medium lowercase">hello@60base.agency</span>
              <span className="text-white font-medium lowercase">0123 9123 1123</span>
            </div>
          </div>
        </div>

        {/* --- هذا هو القسم اللي سألني عنه (السوشيال وزر الصعود) --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20">
          <div className="flex justify-center md:justify-start gap-8 order-2 md:order-1">
            <a href="#" className="text-white/70 hover:text-white transition-colors text-xs md:text-sm uppercase tracking-widest">Instagram</a>
            <a href="#" className="text-white/70 hover:text-white transition-colors text-xs md:text-sm uppercase tracking-widest">Behance</a>
            <a href="#" className="text-white/70 hover:text-white transition-colors text-xs md:text-sm uppercase tracking-widest">LinkedIn</a>
          </div>
          
          <div className="flex justify-center md:justify-end order-1 md:order-2">
            <button onClick={scrollToTop} className="group transition-all duration-300 active:scale-95 w-full md:w-auto">
              <div className="flex items-center justify-center gap-4 border border-white/10 px-5 py-3 rounded-full bg-transparent hover:bg-neutral-800">
                <span className="text-white text-[9px] md:text-[10px] font-light tracking-[0.4em] uppercase">Back to Top</span>
                <svg className="w-4 h-4 -rotate-90 animate-arrow-bounce-up" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 w-full py-8 px-6 text-center text-[10px] text-white uppercase tracking-[0.5em]">
        © 2024 60Base Agency. All Rights Reserved.
      </div>

      <style>{`
        @keyframes arrow-bounce {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(5px); }
        }
        @keyframes arrow-bounce-up {
          0%, 100% { transform: rotate(-90deg) translateX(0); }
          50% { transform: rotate(-90deg) translateX(5px); }
        }
        .animate-arrow-bounce { animation: arrow-bounce 1s infinite; }
        .animate-arrow-bounce-up { animation: arrow-bounce-up 1s infinite; }
      `}</style>
    </footer>
  );
};

export default Footer;