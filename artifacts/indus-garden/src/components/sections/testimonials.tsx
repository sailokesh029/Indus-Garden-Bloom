import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const TESTIMONIALS = [
  {
    text: "The Tulsi plant arrived in perfect condition. The aroma fills my entire living room. Nothing I've found in a nursery comes close.",
    author: "Priya S.",
    location: "Mumbai",
    tag: "Tulsi Holy Basil",
  },
  {
    text: "Their raw honey tastes exactly like the one my grandmother used to source from the village. This is the real thing.",
    author: "Rahul M.",
    location: "Pune",
    tag: "Raw Tulsi Honey",
  },
  {
    text: "Indus Garden seeds gave me the most robust tomato plants I've grown in ten years. Next season I'm doubling my order.",
    author: "Anita K.",
    location: "Bangalore",
    tag: "Heirloom Tomato Seeds",
  },
];

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".testi-card",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.18,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-28 md:py-36 bg-[#0e1a0e] text-[#f5f0e8] overflow-hidden"
    >
      <div className="container mx-auto px-8 md:px-16 max-w-7xl">
        <div className="mb-16 md:mb-20">
          <span className="text-[#c4934f] text-xs tracking-[0.4em] uppercase">Community</span>
          <h2 className="text-3xl md:text-4xl font-serif mt-3 max-w-xs">
            From our garden to yours.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#f5f0e8]/10">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="testi-card bg-[#0e1a0e] p-10 md:p-12 flex flex-col justify-between gap-10 hover:bg-[#1a2e1a] transition-colors duration-500"
            >
              <p className="font-serif text-xl md:text-2xl leading-relaxed text-[#f5f0e8]/90">
                &ldquo;{t.text}&rdquo;
              </p>
              <div>
                <div className="w-8 h-px bg-[#c4934f] mb-5" />
                <p className="text-[#f5f0e8] font-medium text-sm">{t.author}</p>
                <p className="text-[#f5f0e8]/40 text-xs mt-1 tracking-wide">{t.location} &nbsp;·&nbsp; {t.tag}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
