import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Parallax image
      gsap.to(imageRef.current, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Text reveal
      const paragraphs = textRef.current?.querySelectorAll("p");
      if (paragraphs) {
        gsap.fromTo(
          paragraphs,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: textRef.current,
              start: "top 80%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="about" 
      ref={sectionRef} 
      className="relative py-32 px-6 bg-card text-card-foreground overflow-hidden"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative h-[600px] overflow-hidden rounded-sm">
            <div 
              ref={imageRef}
              className="absolute inset-[-10%] w-[120%] h-[120%] bg-[url('/images/indira.png')] bg-cover bg-center"
            />
            <div className="absolute inset-0 bg-background/20 mix-blend-overlay" />
          </div>
          
          <div ref={textRef} className="flex flex-col justify-center max-w-xl">
            <h2 className="text-sm tracking-[0.3em] uppercase text-primary mb-6">Our Roots</h2>
            <h3 className="text-4xl md:text-5xl font-serif leading-tight mb-8">
              Born from ancient soil wisdom.
            </h3>
            
            <div className="space-y-6 text-muted-foreground text-lg font-light leading-relaxed">
              <p>
                Indus Garden began with a handful of heirloom seeds and a quiet promise: to grow things the way nature intended. No rush, no shortcuts, just deep respect for the earth.
              </p>
              <p>
                Founded by Indira on her ancestral family farm, every plant, seed, and jar of honey carries the warmth of hand-tilled soil and morning mist. We believe that true luxury lies in purity.
              </p>
              <p>
                When you bring our garden into your home, you're not just buying a product. You're participating in a slow, living tradition.
              </p>
            </div>
            
            <div className="mt-12">
              <img src="/images/tulsi.png" alt="Signature" className="h-16 w-16 object-cover rounded-full grayscale opacity-50" />
              <p className="mt-4 font-serif italic text-xl">Indira</p>
              <p className="text-xs tracking-widest text-primary uppercase mt-1">Founder, Indus Garden</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
