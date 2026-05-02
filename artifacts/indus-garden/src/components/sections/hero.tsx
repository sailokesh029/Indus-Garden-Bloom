import { HeroScene } from "@/components/3d/hero-scene";
import { WebGLErrorBoundary } from "@/components/3d/webgl-error-boundary";
import { useMediaQuery } from "@/hooks/use-media-query";
import { ArrowDownRight } from "lucide-react";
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
  const [videoError, setVideoError] = useState(false);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headlineRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.4, ease: "power4.out", delay: 0.3 }
      );
      gsap.fromTo(
        subRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.8 }
      );
      gsap.fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 1.1 }
      );
    });
    return () => ctx.revert();
  }, []);

  const showVideo = !videoError;
  const show3D = isDesktop && webglSupported && videoError;

  return (
    <section className="relative w-full h-screen flex flex-col overflow-hidden bg-[#0e1a0e]">
      {/* Video background */}
      {showVideo && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          onError={() => setVideoError(true)}
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
      )}

      {/* 3D fallback when video fails */}
      {show3D && (
        <WebGLErrorBoundary fallback={null}>
          <HeroScene />
        </WebGLErrorBoundary>
      )}

      {/* Deep overlay — darkens the video to let text breathe */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70 z-10" />
      <div className="absolute inset-0 bg-[#0e1a0e]/30 z-10" />

      {/* Content — bottom-left anchored, editorial */}
      <div className="relative z-20 flex flex-col justify-end h-full pb-16 md:pb-20 px-8 md:px-16 max-w-7xl w-full">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 md:gap-0">
          <div className="max-w-3xl">
            <p
              ref={subRef}
              className="text-[#c4934f]/80 tracking-[0.35em] uppercase text-xs md:text-sm mb-6 font-medium"
            >
              Organic Farming &nbsp;·&nbsp; Est. by Indira
            </p>
            <div ref={headlineRef}>
              <h1 className="text-[13vw] md:text-[8vw] lg:text-[7vw] font-serif text-[#f5f0e8] leading-[0.9] tracking-[-0.02em]">
                Grown
              </h1>
              <h1 className="text-[13vw] md:text-[8vw] lg:text-[7vw] font-serif text-[#c4934f] leading-[0.9] tracking-[-0.02em] ml-[5vw] md:ml-[3vw]">
                from Earth
              </h1>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end gap-6 pb-2">
            <a
              ref={ctaRef}
              href="#products"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group flex items-center gap-3 text-[#f5f0e8] border border-[#f5f0e8]/30 hover:border-[#c4934f] hover:text-[#c4934f] transition-all duration-400 px-7 py-4 text-sm tracking-[0.2em] uppercase"
              data-testid="link-explore-collection"
            >
              Explore Collection
              <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
            </a>
            <p className="text-[#f5f0e8]/40 text-xs tracking-widest uppercase">Scroll to discover</p>
          </div>
        </div>
      </div>

      {/* Thin gold line accent at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c4934f]/40 to-transparent z-20" />
    </section>
  );
}
