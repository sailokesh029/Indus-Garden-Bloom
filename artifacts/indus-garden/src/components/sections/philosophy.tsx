import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".philosophy-stat",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".philosophy-grid",
            start: "top 85%",
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="why-organic" className="relative py-32 bg-primary text-primary-foreground overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundSize: "128px",
      }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-serif mb-16 leading-tight">
            Nature needs no intervention. Only attention.
          </h2>

          <div className="philosophy-grid grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
            <div className="philosophy-stat">
              <span className="block text-5xl font-serif mb-4 text-primary-foreground/60">0%</span>
              <h4 className="text-xl font-medium mb-2 tracking-wide uppercase">Chemicals</h4>
              <p className="text-primary-foreground/70 font-light leading-relaxed">We rely entirely on companion planting and natural compost to protect our crops.</p>
            </div>

            <div className="philosophy-stat">
              <span className="block text-5xl font-serif mb-4 text-primary-foreground/60">100%</span>
              <h4 className="text-xl font-medium mb-2 tracking-wide uppercase">Heirloom</h4>
              <p className="text-primary-foreground/70 font-light leading-relaxed">Our seeds are generationally preserved, ensuring robust plants and authentic flavor.</p>
            </div>

            <div className="philosophy-stat">
              <span className="block text-5xl font-serif mb-4 text-primary-foreground/60">Hand</span>
              <h4 className="text-xl font-medium mb-2 tracking-wide uppercase">Harvested</h4>
              <p className="text-primary-foreground/70 font-light leading-relaxed">Every leaf, seed, and flower is picked by hand to ensure absolute minimal damage.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
