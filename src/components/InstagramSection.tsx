"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
    </svg>
  );
}

const instagramPosts = [
  {
    image: "/images/royal-chandelier.webp",
    caption: "Crafted to shine, styled to inspire ✨",
    link: "https://www.instagram.com/luminarya_lites/",
  },
  {
    image: "/images/premium-lighting.webp",
    caption: "Some lights don't just shine, they make you feel",
    link: "https://www.instagram.com/luminarya_lites/",
  },
  {
    image: "/images/ethereal-chandelier.jpg",
    caption: "Designed for grand spaces ✨",
    link: "https://www.instagram.com/luminarya_lites/",
  },
  {
    image: "/images/modern-homes.webp",
    caption: "Love at first glow ✨😍",
    link: "https://www.instagram.com/luminarya_lites/",
  },
  {
    image: "/images/ceiling-spotlights.webp",
    caption: "Lighting that lifts your spaces ✨",
    link: "https://www.instagram.com/luminarya_lites/",
  },
  {
    image: "/images/turkish-mosaic-lamps.webp",
    caption: "Behind every perfect glow is thoughtful planning",
    link: "https://www.instagram.com/luminarya_lites/",
  },
];

export function InstagramSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="instagram"
      className="relative py-20 md:py-28 bg-[#0a0a0a]"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        {/* Section Header */}
        <div
          className={`text-center mb-12 transition-all duration-800 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-[10px] uppercase tracking-[0.5em] text-[#FFB25D] mb-4 font-[family-name:var(--font-poppins)]">
            Connect with Luminarya
          </p>
          <div className="flex justify-center mb-6">
            <div className="w-12 h-[2px] bg-[#FFB25D]" />
          </div>
          <h2 className="font-[family-name:var(--font-poppins)] text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-[0.1em] text-white mb-6">
            Luminarya on Instagram
          </h2>

          {/* Instagram handle */}
          <Link
            href="https://www.instagram.com/luminarya_lites/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-white/60 hover:text-[#FFB25D] transition-colors"
          >
            <InstagramIcon className="w-5 h-5" />
            <span className="text-sm font-medium">@luminarya_lites</span>
          </Link>
          <p className="text-white/40 text-xs mt-2">
            Premium Lighting Solutions Bringing Timeless and Self-Crafted Elegance To Your Spaces
          </p>
        </div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {instagramPosts.map((post, i) => (
            <Link
              key={`${post.caption}-${i}`}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative aspect-square overflow-hidden transition-all duration-700 ${
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <Image
                src={post.image}
                alt={post.caption}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <InstagramIcon className="w-6 h-6 text-white" />
              </div>
            </Link>
          ))}
        </div>

        {/* Follow CTA */}
        <div
          className={`text-center mt-10 transition-all duration-800 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <Link
            href="https://www.instagram.com/luminarya_lites/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white/70 text-[11px] font-bold uppercase tracking-[0.3em] hover:border-[#FFB25D] hover:text-[#FFB25D] transition-all duration-400"
          >
            <InstagramIcon className="w-4 h-4" />
            Follow on Instagram
          </Link>
        </div>
      </div>
    </section>
  );
}
