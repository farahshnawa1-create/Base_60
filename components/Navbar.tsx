import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-[100] px-6 md:px-14 py-6 flex justify-between items-center text-white bg-black/20 backdrop-blur-md border-b border-white/5 transition-all duration-300">
      
      {/* 1. جهة اليسار: زر Let's Talk */}
      <div className="flex-1 hidden md:flex">
        <Link 
          to="/contact" 
          className="border border-white/20 rounded-full px-6 py-2 text-[10px] uppercase tracking-[0.2em] font-medium hover:bg-white hover:text-black transition-all duration-500"
        >
          Let's Talk
        </Link>
      </div>

      {/* 2. المنتصف: الروابط الأساسية (تم حذف Work) */}
      <div className="flex items-center gap-8 md:gap-12 text-[10px] md:text-[11px] uppercase tracking-[0.3em] font-bold">
        <Link to="/services" className="hover:opacity-40 transition-opacity">Services</Link>
        <Link to="/about" className="hover:opacity-40 transition-opacity">Studio</Link>
      </div>

      {/* 3. جهة اليمين: اللوغو (60 BASE) بنفس المسافة اللي ضبطناها */}
      <div className="flex-1 flex justify-end">
        <Link 
          to="/" 
          className="text-xl md:text-2xl font-black tracking-tighter hover:opacity-80 transition-opacity flex items-center"
          style={{ direction: 'ltr' }}
        >
          <span>60</span>
          <span className="ml-1.5">BASE</span>
        </Link>
      </div>

    </nav>
  );
};

export default Navbar;