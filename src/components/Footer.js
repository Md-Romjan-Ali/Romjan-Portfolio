"use client";

import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full border-t border-[#2A2A2A] bg-[#0F0F0F]">
      <div className="w-full max-w-7xl mx-auto px-8 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-lg font-bold text-white font-inter">Romjan Portfolio</div>
        <div className="font-inter text-sm text-white/50">© 2026 Romjan Portfolio. Built with precision.</div>
        <div className="flex gap-8">
          <a target='_blank' className="text-white/40 hover:text-cyanide transition-all font-inter" href="https://www.linkedin.com/in/md-romjan-ali/">
          
          LinkedIn</a>
          <a  target='_blank' className="text-white/40 hover:text-cyanide transition-all font-inter" href="https://github.com/Md-Romjan-Ali"> GitHub</a>
          <a className="text-white/40 hover:text-cyanide transition-all font-inter" target='_blank' href="https://wa.me/8801990211158">Whats App</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
