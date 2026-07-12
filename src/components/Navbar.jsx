import React from 'react';
import { Magnetic } from "./AnimUtils";

function Navbar() {
  return (
    <nav className="w-full flex flex-col md:flex-row items-center justify-between py-6 px-8 md:px-16 text-portfolio-cream gap-4">
      {/* Logo / Nama */}
      <div className="flex items-center space-x-3">
        <div className="text-2xl font-serif font-bold tracking-wide">
          Najwan Busaman
        </div>
        {/* Status Badge */}
        <div className="flex items-center space-x-1.5 bg-portfolio-cream/10 border border-portfolio-cream/20 px-2.5 py-1 rounded-full text-[10px] font-bold text-emerald-400">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="uppercase tracking-wider">Available for work</span>
        </div>
      </div>

      {/* Menu Navigasi */}
      <div className="flex items-center space-x-8 font-medium text-sm">
        <div className="hidden md:flex items-center space-x-8">
          <a href="#about" className="hover:underline decoration-portfolio-orange decoration-2">About me</a>
          <a href="#resume" className="hover:underline decoration-portfolio-orange decoration-2">Resume</a>
          <a href="#work" className="hover:underline decoration-portfolio-orange decoration-2">Work</a>
        </div>
      </div>

      {/* Button CTA */}
      <div className="hidden md:flex items-center">
        <Magnetic>
          <a
            href="mailto:najwan@example.com"
            className="bg-portfolio-orange text-portfolio-dark font-black px-5 py-2.5 rounded-xl border-2 border-portfolio-dark shadow-[4px_4px_0px_0px_rgba(17,17,17,1)] text-sm transition-all hover:bg-portfolio-cream"
          >
            Let's Talk!
          </a>
        </Magnetic>
      </div>
    </nav>
  );
}

export default Navbar;