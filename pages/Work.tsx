
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const Work: React.FC = () => {
  const projects = [
    { title: 'Project Alf', year: '2024' },
    { title: 'Visual Identity for Sawa', year: '2023' },
    { title: 'Khatt Typeface Design', year: '2023' },
    { title: 'The Modern Souq', year: '2022' },
    { title: 'Desert Rose Branding', year: '2022' },
    { title: 'Echoes of Baghdad', year: '2021' },
    { title: 'Minimalist Poster Series', year: '2024' },
    { title: 'Cultural Archive Book', year: '2023' },
  ];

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
        <h1 className="text-6xl md:text-9xl font-black mb-24 reveal opacity-0 translate-y-10 transition-all duration-1000">
          Work
        </h1>

        <div className="grid grid-cols-1 gap-12">
          {projects.map((p, idx) => (
            <div 
              key={idx} 
              className="group border-b border-white/10 pb-8 flex flex-col md:flex-row justify-between items-start md:items-center hover:border-white transition-colors cursor-pointer reveal opacity-0 translate-y-10 transition-all duration-1000"
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="flex flex-col">
                <span className="text-[#808080] text-sm mb-2">/ 0{idx + 1}</span>
                <h3 className="text-4xl md:text-6xl font-light group-hover:italic transition-all">{p.title}</h3>
              </div>
              <span className="text-[#808080] text-xl mt-4 md:mt-0">{p.year}</span>
            </div>
          ))}
        </div>

        <div className="mt-32 text-center">
           <Link 
            to="/contact" 
            className="text-2xl md:text-3xl border-b-2 border-white pb-2 hover:text-[#808080] hover:border-[#808080] transition-all font-bold"
          >
            Let's start your project
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Work;
