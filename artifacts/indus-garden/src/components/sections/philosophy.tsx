import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".philosophy-stat",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 70%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="why-organic" className="relative py-32 bg-primary text-primary-foreground overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center" ref={textRef}>
          <h2 className="text-4xl md:text-6xl font-serif mb-16 leading-tight">
            Nature needs no intervention. Only attention.
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
            <div className="philosophy-stat">
              <span className="block text-5xl font-serif mb-4 text-background/80">0%</span>
              <h4 className="text-xl font-medium mb-2 tracking-wide uppercase">Chemicals</h4>
              <p className="text-primary-foreground/80 font-light">We rely entirely on companion planting and natural compost to protect our crops.</p>
            </div>
            
            <div className="philosophy-stat">
              <span className="block text-5xl font-serif mb-4 text-background/80">100%</span>
              <h4 className="text-xl font-medium mb-2 tracking-wide uppercase">Heirloom</h4>
              <p className="text-primary-foreground/80 font-light">Our seeds are generationally preserved, ensuring robust plants and authentic flavor.</p>
            </div>
            
            <div className="philosophy-stat">
              <span className="block text-5xl font-serif mb-4 text-background/80">Hand</span>
              <h4 className="text-xl font-medium mb-2 tracking-wide uppercase">Harvested</h4>
              <p className="text-primary-foreground/80 font-light">Every leaf, seed, and flower is picked by hand to ensure absolute minimal damage.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
