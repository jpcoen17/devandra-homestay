"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/utils";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/rooms", label: "Kamar" },
  { href: "/facilities", label: "Fasilitas" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Kontak" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-cream-200"
          : "bg-transparent"
      )}
    >
      <div className="container-custom">
        <nav className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="relative w-9 h-9 rounded-full overflow-hidden ring-2 ring-cream-300">
              <Image
                src="/images/logo.jpg"
                alt="Devandra Homestay"
                fill
                className="object-cover"
                sizes="36px"
              />
            </div>
            <span
              className="font-serif font-bold text-lg text-charcoal-900 hidden sm:block"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Devandra
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors duration-200",
                  pathname === link.href
                    ? "text-warm-600"
                    : "text-charcoal-700 hover:text-charcoal-900"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={buildWhatsAppUrl(siteConfig.whatsapp, "Halo Devandra, saya ingin tanya informasi kamar")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-charcoal-700 hover:text-charcoal-900 transition-colors"
            >
              <Phone className="w-4 h-4" />
              {siteConfig.phone}
            </a>
            <Link
              href="/reservation"
              className="bg-charcoal-900 text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-charcoal-800 transition-all duration-200 hover:shadow-md"
            >
              Reservasi
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-charcoal-700 hover:bg-cream-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-cream-200 shadow-lg">
          <div className="container-custom py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                  pathname === link.href
                    ? "bg-cream-100 text-warm-700"
                    : "text-charcoal-700 hover:bg-cream-50"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-cream-100 mt-2">
              <Link
                href="/reservation"
                className="block w-full text-center bg-charcoal-900 text-white text-sm font-semibold px-5 py-3 rounded-xl"
              >
                Reservasi Sekarang
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
