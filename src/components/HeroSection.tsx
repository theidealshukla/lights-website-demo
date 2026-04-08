"use client";

import { useRef, useEffect, useState } from "react";

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
          poster="/images/hero-bg.webp"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-6">
        <div
          className={`transition-all duration-1000 ease-out ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Decorative line */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-[1px] bg-[#FFB25D]" />
          </div>

          {/* Subtitle */}
          <p className="text-[10px] sm:text-xs font-light uppercase tracking-[0.5em] text-white/70 mb-4 font-[family-name:var(--font-poppins)]">
            Let there be light
          </p>

          {/* Main Heading */}
          <h1
            className={`
              font-[family-name:var(--font-poppins)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl
              font-bold uppercase tracking-[0.15em] text-white text-shadow-lg
              transition-all duration-1200 delay-300 ease-out
              ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
            `}
          >
            Let There Be
            <br />
            <span className="text-[#FFB25D]">Light</span>
          </h1>

          {/* Bottom decorative line */}
          <div
            className={`flex justify-center mt-8 transition-all duration-1000 delay-600 ease-out ${
              isLoaded ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
            }`}
          >
            <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#FFB25D] to-transparent" />
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className={`absolute bottom-10 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-1000 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex flex-col items-center gap-2 text-white/40">
            <span className="text-[9px] uppercase tracking-[0.4em]">Scroll</span>
            <div className="w-[1px] h-8 bg-gradient-to-b from-white/40 to-transparent animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
