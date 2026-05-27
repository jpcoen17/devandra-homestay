import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, AtSign, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="bg-charcoal-950 text-charcoal-300">
      <div className="container-custom pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-charcoal-700">
                <Image
                  src="/images/logo.jpg"
                  alt="Devandra Homestay"
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
              <span
                className="font-serif text-xl font-bold text-white"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Devandra Homestay
              </span>
            </div>
            <p className="text-sm text-charcoal-400 leading-relaxed mb-4">
              Homestay nyaman, bersih, dan modern di Jogja dengan harga terjangkau.
              Pengalaman menginap premium untuk semua.
            </p>
            <div className="flex items-center gap-2 text-sm text-charcoal-400">
              <Clock className="w-4 h-4 shrink-0 text-cream-400" />
              <span>Resepsionis & WA Online 24 Jam</span>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3
              className="text-white font-semibold mb-4 font-serif"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Navigasi
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: "/", label: "Beranda" },
                { href: "/rooms", label: "Kamar" },
                { href: "/facilities", label: "Fasilitas" },
                { href: "/reservation", label: "Reservasi" },
                { href: "/faq", label: "FAQ" },
                { href: "/contact", label: "Kontak" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-charcoal-400 hover:text-cream-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="text-white font-semibold mb-4 font-serif"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Kontak
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={buildWhatsAppUrl(siteConfig.whatsapp, "Halo Devandra, saya ingin tanya informasi")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-sm text-charcoal-400 hover:text-cream-300 transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0 mt-0.5 text-green-400" />
                  <span>{siteConfig.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-sm text-charcoal-400 hover:text-cream-300 transition-colors"
                >
                  <AtSign className="w-4 h-4 shrink-0 mt-0.5 text-pink-400" />
                  <span>{siteConfig.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.gmaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-sm text-charcoal-400 hover:text-cream-300 transition-colors"
                >
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
                  <span>Devandra Kost, Yogyakarta<br />(4.9 ⭐ · 2000+ ulasan)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-charcoal-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-charcoal-500 text-center sm:text-left">
            © {new Date().getFullYear()} Devandra Homestay. All rights reserved.
          </p>
          <p className="text-xs text-charcoal-600 text-center sm:text-right">
            Check in: 13.00 WIB · Check out: 11.00 WIB
          </p>
        </div>
      </div>
    </footer>
  );
}
