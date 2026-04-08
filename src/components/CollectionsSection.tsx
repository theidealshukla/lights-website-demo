"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const collections = [
  {
    title: "Chandeliers",
    image: "/images/royal-chandelier.webp",
    description: "Exquisite crystal and modern chandeliers",
  },
  {
    title: "Ceiling Lights",
    image: "/images/ceiling-spotlights.webp",
    description: "Premium ceiling spotlights and flush mounts",
  },
  {
    title: "Modern Homes",
    image: "/images/modern-homes.webp",
    description: "Contemporary lighting for modern spaces",
  },
  {
    title: "Premium Collection",
    image: "/images/premium-lighting.webp",
    description: "Handcrafted luxury lighting solutions",
  },
];

export function CollectionsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="collections"
      className="relative py-20 md:py-28 bg-[#0a0a0a]"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-800 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-[10px] uppercase tracking-[0.5em] text-[#FFB25D] mb-4 font-[family-name:var(--font-poppins)]">
            Find your unique elegance
          </p>
          <div className="flex justify-center mb-6">
            <div className="w-12 h-[2px] bg-[#FFB25D]" />
          </div>
          <h2 className="font-[family-name:var(--font-poppins)] text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-[0.1em] text-white">
            Our Signature Collections
          </h2>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {collections.map((item, i) => (
            <div
              key={item.title}
              className={`group relative overflow-hidden cursor-pointer transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
              </div>

              {/* Content overlay */}
              <div className="absolute inset-x-0 bottom-0 p-5 transform transition-transform duration-500">
                <h3 className="font-[family-name:var(--font-poppins)] text-sm font-bold uppercase tracking-[0.25em] text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/50 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
                  {item.description}
                </p>
                {/* Gold line */}
                <div className="mt-3 w-0 h-[1px] bg-[#FFB25D] group-hover:w-full transition-all duration-600" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
