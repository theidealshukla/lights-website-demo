"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export function ConsultationSection() {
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
      id="consultation"
      className="relative py-20 md:py-28 lg:py-36 bg-black overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Image */}
          <div
            className={`relative order-2 lg:order-1 transition-all duration-1000 ease-out ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="/images/wall-lamp.webp"
                alt="Bespoke Lighting Consultations by Luminarya"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Gold corners */}
              <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-[#FFB25D]/40" />
              <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-[#FFB25D]/40" />
            </div>
          </div>

          {/* Right - Content */}
          <div
            className={`order-1 lg:order-2 transition-all duration-1000 delay-200 ease-out ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#FFB25D] mb-4 font-[family-name:var(--font-poppins)]">
              Bespoke Lighting Consultations
            </p>

            <div className="w-12 h-[2px] bg-[#FFB25D] mb-8" />

            <h2 className="font-[family-name:var(--font-poppins)] text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-[0.1em] text-white mb-3">
              Your Space,
            </h2>
            <h3 className="font-[family-name:var(--font-poppins)] text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-[0.1em] text-[#FFB25D] mb-8">
              Our Solutions
            </h3>

            <p className="text-white/60 leading-relaxed mb-4 text-sm md:text-base">
              At Luminarya Lites, we believe lighting is more than just illumination—it sets the tone
              for your home. Our bespoke home consultations are designed to help you discover the
              perfect lighting solutions tailored to your spaces.
            </p>
            <p className="text-white/60 leading-relaxed mb-8 text-sm md:text-base">
              Our experts work closely with you to understand your preferences, architecture, and
              lifestyle. From concept to selection, we provide personalized guidance to ensure every
              corner of your home reflects your vision of an exquisite lifestyle.
            </p>

            <Link
              href="/contact-us"
              className="inline-block px-8 py-3 border border-[#FFB25D] text-[#FFB25D] text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-[#FFB25D] hover:text-black transition-all duration-400 group"
            >
              <span className="flex items-center gap-3">
                Contact Us
                <span className="inline-block w-4 h-[1px] bg-current transition-all group-hover:w-6" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
