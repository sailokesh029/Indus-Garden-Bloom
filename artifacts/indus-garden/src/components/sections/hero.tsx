import { HeroScene } from "@/components/3d/hero-scene";
import { WebGLErrorBoundary } from "@/components/3d/webgl-error-boundary";
import { useMediaQuery } from "@/hooks/use-media-query";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function Hero() {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const [webglSupported] = useState(() => detectWebGL());
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!titleRef.current) return;

      const words = titleRef.current.innerText.split(" ");
      titleRef.current.innerHTML = "";

      words.forEach((word) => {
        const span = document.createElement("span");
        span.className = "inline-block overflow-hidden pb-2 mr-4";
        const innerSpan = document.createElement("span");
        innerSpan.className = "inline-block translate-y-full opacity-0";
        innerSpan.innerText = word;
        span.appendChild(innerSpan);
        titleRef.current!.appendChild(span);
      });

      const innerSpans = titleRef.current.querySelectorAll("span > span");

      gsap.to(innerSpans, {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.1,
        ease: "power4.out",
        delay: 0.5,
      });

      gsap.fromTo(
        subtitleRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 1.2 }
      );

      gsap.fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 1.5 }
      );
    });

    return () => ctx.revert();
  }, []);

  const show3D = isDesktop && webglSupported;

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-background">
      {show3D ? (
        <WebGLErrorBoundary
          fallback={
            <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-card via-background to-background" />
          }
        >
          <HeroScene />
        </WebGLErrorBoundary>
      ) : (
        <div className="absolute inset-0 bg-gradient-radial-hero pointer-events-none" />
      )}

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto mt-20">
        <p
          ref={subtitleRef}
          className="text-primary tracking-[0.3em] uppercase text-sm mb-6 font-medium"
        >
          Rooted in tradition
        </p>

        <h1
          ref={titleRef}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-foreground leading-[1.1] tracking-tight mb-8"
        >
          Grown from the Earth
        </h1>

        <div ref={ctaRef} className="flex flex-col items-center gap-12">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 text-lg rounded-full"
            onClick={() =>
              document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })
            }
            data-testid="button-explore-collection"
          >
            Explore Collection
          </Button>

          <button
            className="animate-bounce p-4 rounded-full border border-border/50 text-muted-foreground hover:text-primary hover:border-primary transition-colors"
            onClick={() =>
              document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
            }
            aria-label="Scroll down"
            data-testid="button-scroll-down"
          >
            <ArrowDown className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none opacity-[0.15] mix-blend-overlay" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        backgroundRepeat: "repeat",
        backgroundSize: "128px 128px",
      }} />
    </section>
  );
}
