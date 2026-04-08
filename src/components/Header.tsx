"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";

const projectLinks = [
  { name: "Snowland Hotel and Resorts", href: "/projects/snowland-hotel" },
  { name: "Karim's, Srinagar", href: "/projects/karims-srinagar" },
  { name: "Rajwada Palace", href: "/projects/rajwada-palace" },
  { name: "PNS Nakshtra, Vellore", href: "/projects/pns-nakshtra" },
  { name: "Shangrila Palace, Patna", href: "/projects/shangrila-palace" },
  { name: "Blue World, Kanpur", href: "/projects/blue-world" },
  { name: "Shangai Palace Jabalpur", href: "/projects/shangai-palace" },
  { name: "Aqua Tree", href: "/projects/aqua-tree" },
  { name: "True Kebab", href: "/projects/true-kebab" },
  { name: "Hotel Downtown", href: "/projects/hotel-downtown" },
  { name: "Sarovar Hotels and Resorts", href: "/projects/sarovar-hotels" },
  { name: "Wyndham Garden", href: "/projects/wyndham-garden" },
  { name: "The Leela, East Delhi", href: "/projects/the-leela" },
  { name: "Fly Dining", href: "/projects/fly-dining" },
];

const storeLinks = [
  { name: "Head Office | Chandni Chowk, New Delhi", href: "/store-locations/chandni-chowk" },
  { name: "Pitampura, New Delhi", href: "/store-locations/pitampura" },
  { name: "Kirti Nagar, New Delhi", href: "/store-locations/kirti-nagar" },
  { name: "Bhagirath Palace, New Delhi", href: "/store-locations/bhagirath-palace" },
  { name: "Ghitorni, New Delhi", href: "/store-locations/ghitorni" },
  { name: "Visakhapatnam, AP", href: "/store-locations/visakhapatnam" },
  { name: "Raipur", href: "/store-locations/raipur" },
  { name: "Pune", href: "/store-locations/pune" },
];

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Our Story", href: "/our-story" },
  {
    name: "Projects",
    href: "#",
    children: projectLinks,
  },
  {
    name: "Store Locations",
    href: "#",
    children: storeLinks,
  },
  { name: "Become a Franchise", href: "/become-a-franchise" },
  { name: "Contact Us", href: "/contact-us" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      id="site-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-black/90 backdrop-blur-md shadow-lg shadow-black/20 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto max-w-[1280px] flex items-center justify-between px-6 lg:px-10">
        {/* Logo */}
        <Link href="/" className="relative z-10 shrink-0" id="site-logo">
          <Image
            src="/images/logo.png"
            alt="Luminarya Lites"
            width={180}
            height={50}
            className="h-10 w-auto lg:h-12 transition-all duration-300"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1" id="desktop-nav">
          {navLinks.map((link) => (
            <div
              key={link.name}
              className="relative group"
              onMouseEnter={() => link.children && setOpenDropdown(link.name)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href={link.href}
                className={`
                  px-4 py-2 text-[11px] font-bold uppercase tracking-[0.3em]
                  transition-colors duration-300
                  ${link.name === "Home" ? "text-[#FFB25D]" : "text-white/90 hover:text-[#FFB25D]"}
                  flex items-center gap-1
                `}
              >
                {link.name}
                {link.children && (
                  <ChevronDown className="w-3 h-3 transition-transform group-hover:rotate-180" />
                )}
              </Link>

              {/* Dropdown */}
              {link.children && openDropdown === link.name && (
                <div className="absolute top-full left-0 min-w-[280px] bg-black/95 backdrop-blur-md border border-white/10 shadow-2xl py-3 animate-slide-down">
                  {link.children.map((child) => (
                    <Link
                      key={child.name}
                      href={child.href}
                      className="block px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-white/70 hover:text-[#FFB25D] hover:bg-white/5 transition-all duration-200"
                    >
                      {child.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden relative z-10 p-2 text-white hover:text-[#FFB25D] transition-colors"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label="Toggle menu"
          id="mobile-menu-toggle"
        >
          {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 top-0 bg-black/98 backdrop-blur-xl z-40 overflow-y-auto pt-20 animate-fade-in"
          id="mobile-nav"
        >
          <nav className="px-6 pb-10">
            {navLinks.map((link) => (
              <div key={link.name} className="border-b border-white/5">
                {link.children ? (
                  <>
                    <button
                      className="w-full flex items-center justify-between py-4 text-sm font-bold uppercase tracking-[0.25em] text-white/90 hover:text-[#FFB25D] transition-colors"
                      onClick={() =>
                        setOpenDropdown(openDropdown === link.name ? null : link.name)
                      }
                    >
                      {link.name}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          openDropdown === link.name ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openDropdown === link.name && (
                      <div className="pl-4 pb-3">
                        {link.children.map((child) => (
                          <Link
                            key={child.name}
                            href={child.href}
                            className="block py-2 text-xs font-medium uppercase tracking-[0.15em] text-white/50 hover:text-[#FFB25D] transition-colors"
                            onClick={() => setIsMobileOpen(false)}
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={link.href}
                    className="block py-4 text-sm font-bold uppercase tracking-[0.25em] text-white/90 hover:text-[#FFB25D] transition-colors"
                    onClick={() => setIsMobileOpen(false)}
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
