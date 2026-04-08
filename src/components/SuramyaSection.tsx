"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export function SuramyaSection() {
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
      id="suramya"
      className="relative py-20 md:py-28 lg:py-36 bg-[#0a0a0a] overflow-hidden"
    >
      {/* Background decorative element */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-5">
        <Image
          src="/images/vintage-lanterns.webp"
          alt=""
          fill
          className="object-cover"
          sizes="33vw"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Content */}
          <div
            className={`transition-all duration-1000 ease-out ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#FFB25D] mb-4 font-[family-name:var(--font-poppins)]">
              Premium Collection of Turkish Lights
            </p>

            <div className="w-12 h-[2px] bg-[#FFB25D] mb-8" />

            <h2 className="font-[family-name:var(--font-poppins)] text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-[0.1em] text-white mb-3">
              Suramya by
            </h2>
            <h3 className="font-[family-name:var(--font-poppins)] text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-[0.1em] text-[#FFB25D] mb-8">
              Luminarya
            </h3>

            <p className="text-white/60 leading-relaxed mb-4 text-sm md:text-base">
              Discover the allure of heritage craftsmanship with our exclusive Suramya by Luminarya
              collection. Inspired by the rich heritage of traditional design, this premium collection
              showcases the finest mosaic artistry and intricate patterns.
            </p>
            <p className="text-white/60 leading-relaxed mb-4 text-sm md:text-base">
              Each piece is a masterpiece, meticulously handcrafted to bring a touch of opulence and
              culture into your spaces. From dazzling chandeliers to vibrant pendant lights, Suramya
              redefines luxury with its unique fusion of tradition and elegance.
            </p>
            <p className="text-white/50 leading-relaxed mb-8 text-sm md:text-base italic">
              Experience luxury like never before with Suramya by Luminarya.
            </p>

            <Link
              href="#"
              className="inline-block px-8 py-3 bg-[#FFB25D] text-black text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-[#ffc97e] transition-all duration-400 group"
            >
              <span className="flex items-center gap-3">
                Explore Suramya Collection
                <span className="inline-block w-4 h-[1px] bg-current transition-all group-hover:w-6" />
              </span>
            </Link>
          </div>

          {/* Right - Image */}
          <div
            className={`relative transition-all duration-1000 delay-200 ease-out ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/turkish-mosaic-lamps.webp"
                alt="Suramya by Luminarya - Turkish Mosaic Lamps"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Gold corner accents */}
              <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-[#FFB25D]/40" />
              <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-[#FFB25D]/40" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-[#FFB25D] px-6 py-4 shadow-xl">
              <p className="text-black text-[10px] font-bold uppercase tracking-[0.3em]">
                Handcrafted
              </p>
              <p className="text-black/70 text-[9px] uppercase tracking-[0.2em]">
                Heritage Collection
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
