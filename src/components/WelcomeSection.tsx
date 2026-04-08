"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export function WelcomeSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="welcome"
      className="relative py-20 md:py-28 lg:py-36 bg-black overflow-hidden"
    >
      {/* Background image - faded */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/welcome-bg.png"
          alt=""
          fill
          className="object-cover opacity-15"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/60" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Image */}
          <div
            className={`relative transition-all duration-1000 ease-out ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/stunning-lights.webp"
                alt="Stunning Lights by Luminarya"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Gold corner accent */}
              <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-[#FFB25D]/40" />
              <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-[#FFB25D]/40" />
            </div>
          </div>

          {/* Right - Content */}
          <div
            className={`transition-all duration-1000 delay-200 ease-out ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            {/* Subtitle */}
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#FFB25D] mb-4 font-[family-name:var(--font-poppins)]">
              Bringing Radiant Luminance To Your Homes
            </p>

            {/* Decorative line */}
            <div className="w-12 h-[2px] bg-[#FFB25D] mb-8" />

            {/* Heading */}
            <h2 className="font-[family-name:var(--font-poppins)] text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-[0.1em] text-white mb-4">
              Welcome
            </h2>
            <h3 className="font-[family-name:var(--font-poppins)] text-2xl md:text-3xl lg:text-4xl font-bold uppercase tracking-[0.1em] text-white mb-2">
              To Luminarya Lites
            </h3>

            {/* Sub-subtitle */}
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#FFB25D]/80 mb-8 font-[family-name:var(--font-poppins)]">
              Premium Luxury Lighting Solutions
            </p>

            {/* Body text */}
            <p className="text-white/60 leading-relaxed mb-4 text-sm md:text-base">
              At Luminarya Lites, we are passionate about transforming spaces with the power of light.
              With a legacy spanning four generations, we bring unmatched expertise and a commitment to
              excellence in every lighting solution we provide.
            </p>
            <p className="text-white/60 leading-relaxed mb-4 text-sm md:text-base">
              Our collections combine contemporary innovation with traditional craftsmanship, offering
              a perfect balance for modern luxury living by promising sophistication, quality, and
              timeless elegance.
            </p>
            <p className="text-white/50 leading-relaxed mb-8 text-sm md:text-base italic">
              At Luminarya, we don&apos;t just light up spaces; we redefine the way you experience them.
            </p>

            {/* CTA Button */}
            <Link
              href="/our-story"
              className="inline-block px-8 py-3 border border-[#FFB25D] text-[#FFB25D] text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-[#FFB25D] hover:text-black transition-all duration-400 group"
            >
              <span className="flex items-center gap-3">
                Our Story
                <span className="inline-block w-4 h-[1px] bg-current transition-all group-hover:w-6" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
