import Link from "next/link";
import Image from "next/image";
import { MapPin, Clock, Phone, Mail } from "lucide-react";

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/makeinindialight",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 6.685 6.685 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 3.667h-3.533v7.98C18.235 23.094 24 18.135 24 12c0-6.627-5.373-12-12-12S0 5.373 0 12c0 5.628 3.874 10.35 9.101 11.691Z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@Luminarya_Lites",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "Pinterest",
    href: "https://in.pinterest.com/luminaryalites/",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12.017 24 18.635 24 24.001 18.634 24.001 12.015 24.001 5.394 18.634.029 12.017.029V0z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/luminarya_lites/",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer id="site-footer" className="bg-[#0a0a0a] border-t border-white/5">
      {/* Main Footer */}
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Logo & Social */}
          <div className="lg:col-span-1">
            <Image
              src="/images/logo.png"
              alt="Luminarya Lites"
              width={160}
              height={45}
              className="h-10 w-auto mb-6"
            />
            <p className="text-white/40 text-xs leading-relaxed mb-6">
              Premium Lighting Solutions Bringing Timeless and Self-Crafted Elegance To Your Spaces
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center border border-white/10 text-white/50 hover:text-[#FFB25D] hover:border-[#FFB25D] transition-all duration-300"
                  aria-label={social.name}
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>

          {/* Address */}
          <div>
            <h4 className="font-[family-name:var(--font-poppins)] text-sm font-bold uppercase tracking-[0.2em] text-white mb-6">
              Our Address
            </h4>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#FFB25D] mt-0.5 shrink-0" />
              <p className="text-white/50 text-sm leading-relaxed">
                1667, Bhagirath Palace, Chhippy Wada, Chandni Chowk, Delhi, 110006
              </p>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-[family-name:var(--font-poppins)] text-sm font-bold uppercase tracking-[0.2em] text-white mb-6">
              Opening Hours
            </h4>
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#FFB25D] mt-0.5 shrink-0" />
              <p className="text-white/50 text-sm">10:30 am - 8:00 pm</p>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-[family-name:var(--font-poppins)] text-sm font-bold uppercase tracking-[0.2em] text-white mb-6">
              Contact Info
            </h4>
            <div className="space-y-4">
              <Link
                href="tel:+918882373345"
                className="flex items-center gap-3 text-white/50 hover:text-[#FFB25D] transition-colors text-sm"
              >
                <Phone className="w-4 h-4 text-[#FFB25D] shrink-0" />
                Phone: +91 88823 73345
              </Link>
              <Link
                href="mailto:info@luminaryalites.com"
                className="flex items-center gap-3 text-white/50 hover:text-[#FFB25D] transition-colors text-sm"
              >
                <Mail className="w-4 h-4 text-[#FFB25D] shrink-0" />
                info@luminaryalites.com
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-xs">
              © {new Date().getFullYear()} Luminarya Lites. All Rights Reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy-policy"
                className="text-white/30 hover:text-[#FFB25D] text-xs transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-white/30 hover:text-[#FFB25D] text-xs transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
