"use client";

import React from 'react';

const Contact = () => {
  return (
    <section className="py-24 bg-surface-container border-thin border-cyanide/30 p-12 md:p-24 text-center">
      <p className="mono-ui text-cyanide mb-8 tracking-[0.5em]">TRANSMISSION_START</p>
      <h2 className="serif-display text-[60px] md:text-[100px] leading-none text-white mb-12">Interested in working <br /> together?</h2>
      <div className="flex flex-col md:flex-row justify-center gap-8 items-center">
        <a className="text-4xl serif-display text-white underline decoration-cyanide underline-offset-8 hover:text-cyanide transition-colors" href="mailto:hello@devportfolio.com">mdromjanali224512@gmail.com</a>
        <span className="hidden md:block text-white/20">/</span>
        <a className="text-4xl serif-display text-white underline decoration-white/20 underline-offset-8 hover:text-cyanide transition-colors" href="#">Schedule a call</a>
      </div>
    </section>
  );
};

export default Contact;
