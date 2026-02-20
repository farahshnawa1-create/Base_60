import React, { useRef } from 'react';

const projects = [
  { id: 1, image: '/image/Artboard1.jpg' },
  { id: 2, image: '/image/book.jpg' },
  { id: 3, image: '/image/card.jpg' },
  { id: 4, image: '/image/crag.jpg' },
  { id: 5, image: '/image/hap.jpg' },
  { id: 6, image: '/image/how.jpg' },
  { id: 7, image: '/image/lph.jpg' },
  { id: 8, image: '/image/nsr.jpg' },
  { id: 9, image: '/image/pen.jpg' },
  { id: 10, image: '/image/play.jpg' },
  { id: 11, image: '/image/so.jpg' },
  { id: 12, image: '/image/water.png' },
];

const ImageGallery: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // دالة التحريك لليمين أو اليسار
  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400; // مقدار المسافة لكل ضغطة
      if (direction === 'left') {
        scrollRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="w-full bg-black py-10 relative group">
      <div className="relative w-full flex items-center">
        
        {/* سهم اليسار - للرجوع للخلف */}
        <button 
          onClick={() => scroll('left')}
          className="absolute left-4 z-50 w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300 shadow-2xl opacity-0 group-hover:opacity-100"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>

        {/* شريط الصور - يمتد على كامل العرض */}
        <div 
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth w-full px-2"
          style={{ scrollbarWidth: 'none' }}
        >
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="flex-none w-[240px] h-[340px] md:w-[320px] md:h-[450px]"
            >
              <img 
                src={project.image} 
                alt="Project" 
                className="w-full h-full object-cover rounded-2xl border border-white/5"
              />
            </div>
          ))}
        </div>

        {/* سهم اليمين - للتقدم للأمام */}
        <button 
          onClick={() => scroll('right')}
          className="absolute right-4 z-50 w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300 shadow-2xl opacity-0 group-hover:opacity-100"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
};

export default ImageGallery;