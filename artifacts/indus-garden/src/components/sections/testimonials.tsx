import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const TESTIMONIALS = [
  { text: "The Tulsi plant arrived in perfect condition. The aroma fills my entire living room.", author: "Priya S." },
  { text: "Their raw honey tastes exactly like the one my grandmother used to source from the village.", author: "Rahul M." },
  { text: "Indus Garden seeds have given me the most robust tomato plants I've grown in years.", author: "Anita K." },
];

export function Testimonials() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray(".testimonial-card");
      
      if (window.innerWidth > 768) {
        gsap.to(sections, {
          xPercent: -100 * (sections.length - 1),
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            pin: true,
            scrub: 1,
            snap: 1 / (sections.length - 1),
            end: () => "+=" + scrollerRef.current?.offsetWidth,
          }
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 bg-card text-card-foreground overflow-hidden h-screen flex items-center">
      <div className="container mx-auto px-6">
        <h2 className="text-sm tracking-[0.3em] uppercase text-primary mb-12 text-center">Words from our community</h2>
        
        <div className="md:flex md:w-[300vw] overflow-x-hidden" ref={scrollerRef}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="testimonial-card w-full md:w-screen flex-shrink-0 px-4 md:px-20 mb-16 md:mb-0">
              <div className="max-w-3xl mx-auto text-center">
                <p className="text-3xl md:text-5xl font-serif leading-relaxed mb-8">
                  "{t.text}"
                </p>
                <p className="text-primary tracking-widest uppercase">— {t.author}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
