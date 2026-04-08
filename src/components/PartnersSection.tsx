"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const partners = [
  { src: "/images/partner-1.png", alt: "Partner 1" },
  { src: "/images/partner-2.png", alt: "Partner 2" },
  { src: "/images/partner-3.png", alt: "Partner 3" },
  { src: "/images/partner-4.png", alt: "Partner 4" },
  { src: "/images/partner-5.png", alt: "Partner 5" },
  { src: "/images/partner-6.png", alt: "Partner 6" },
  { src: "/images/partner-7.png", alt: "Partner 7" },
  { src: "/images/partner-8.png", alt: "Partner 8" },
  { src: "/images/partner-9.png", alt: "Partner 9" },
  { src: "/images/partner-10.png", alt: "Partner 10" },
];

export function PartnersSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="partners"
      className="relative py-20 md:py-28 bg-black"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-800 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-[10px] uppercase tracking-[0.5em] text-[#FFB25D] mb-4 font-[family-name:var(--font-poppins)]">
            Our proud partnerships
          </p>
          <div className="flex justify-center mb-6">
            <div className="w-12 h-[2px] bg-[#FFB25D]" />
          </div>
          <h2 className="font-[family-name:var(--font-poppins)] text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-[0.1em] text-white">
            Experience Luminarya At
          </h2>
        </div>

        {/* Partners Logo Marquee */}
        <div
          ref={scrollRef}
          className={`relative overflow-hidden transition-all duration-1000 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-black to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-black to-transparent z-10" />

          {/* Scrolling row */}
          <div className="flex items-center gap-12 animate-marquee">
            {[...partners, ...partners].map((partner, i) => (
              <div
                key={`${partner.alt}-${i}`}
                className="shrink-0 h-16 w-32 relative grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-400"
              >
                <Image
                  src={partner.src}
                  alt={partner.alt}
                  fill
                  className="object-contain"
                  sizes="128px"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
