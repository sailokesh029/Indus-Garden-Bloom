import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-line",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: ".about-text-block", start: "top 75%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#f5f0e8] text-[#1a2e1a] overflow-hidden"
    >
      {/* Full-bleed image top half */}
      <div className="relative w-full h-[55vw] max-h-[680px] min-h-[320px] overflow-hidden">
        <img
          src="/images/indira.png"
          alt="Indira on the farm"
          className="w-full h-full object-cover object-center scale-105"
        />
        {/* Warm gradient fade to cream at bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f5f0e8]" />
        {/* Left side text over image */}
        <div className="absolute bottom-10 left-8 md:left-16 z-10">
          <span className="text-[#f5f0e8]/70 text-xs tracking-[0.4em] uppercase font-medium">
            Founded by Indira
          </span>
        </div>
      </div>

      {/* Text block — editorial, asymmetric */}
      <div className="about-text-block container mx-auto max-w-7xl px-8 md:px-16 pt-4 pb-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">

          {/* Large serif pull-quote — left */}
          <div className="md:col-span-7 md:col-start-1">
            <h2 className="about-line text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1] tracking-tight text-[#1a2e1a]">
              Born from a handful
            </h2>
            <h2 className="about-line text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1] tracking-tight text-[#c4934f] mb-10">
              of heirloom seeds.
            </h2>

            <p className="about-line text-lg md:text-xl font-light leading-relaxed text-[#1a2e1a]/70 max-w-xl">
              Indus Garden began with a quiet promise — to grow things the way nature intended. No rush, no shortcuts, just deep respect for the earth and everything it gives.
            </p>
          </div>

          {/* Narrow detail column — right */}
          <div className="md:col-span-4 md:col-start-9 flex flex-col justify-end gap-10">
            <div className="about-line border-l-2 border-[#c4934f]/40 pl-6">
              <p className="text-base font-light leading-relaxed text-[#1a2e1a]/60">
                Every plant, seed, and jar of honey carries the warmth of hand-tilled soil and morning mist. We believe that true luxury lies in purity.
              </p>
            </div>
            <div className="about-line border-l-2 border-[#c4934f]/40 pl-6">
              <p className="text-base font-light leading-relaxed text-[#1a2e1a]/60">
                When you bring our garden into your home, you are participating in a slow, living tradition passed down through generations.
              </p>
            </div>

            <div className="about-line mt-4">
              <p className="font-serif italic text-2xl text-[#1a2e1a] mb-1">Indira</p>
              <p className="text-[10px] tracking-[0.4em] text-[#c4934f] uppercase">Founder, Indus Garden</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
