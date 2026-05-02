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
      if (!titleRef.current || !subtitleRef.current || !ctaRef.current) return;

      gsap.fromTo(
        titleRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", delay: 0.2 }
      );
      gsap.fromTo(
        subtitleRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.5 }
      );
      gsap.fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.8 }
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
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-card/60 via-background to-background" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />
        </div>
      )}

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto">
        <p
          ref={subtitleRef}
          className="text-primary tracking-[0.3em] uppercase text-sm mb-8 font-medium"
        >
          Rooted in tradition
        </p>

        <h1
          ref={titleRef}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-foreground leading-[1.1] tracking-tight mb-10"
        >
          Grown from the Earth
        </h1>

        <div ref={ctaRef} className="flex flex-col items-center gap-10">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-10 text-lg rounded-full tracking-wide"
            onClick={() =>
              document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })
            }
            data-testid="button-explore-collection"
          >
            Explore Collection
          </Button>

          <button
            className="animate-bounce p-3 rounded-full border border-border/40 text-muted-foreground hover:text-primary hover:border-primary transition-colors"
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
    </section>
  );
}
