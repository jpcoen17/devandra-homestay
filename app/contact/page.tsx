import type { Metadata } from "next";
import { MapPin, Phone, AtSign, Clock, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/utils";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kontak",
  description: "Hubungi Devandra Homestay Jogja via WhatsApp, Instagram, atau kunjungi langsung. WA Online 24 jam.",
};

export default function ContactPage() {
  return (
    <div className="pt-16 bg-cream-50 min-h-screen">
      <section className="section-padding bg-white border-b border-cream-200">
        <div className="container-custom text-center">
          <p className="text-sm font-semibold text-warm-600 uppercase tracking-widest mb-3">Kontak</p>
          <h1
            className="text-4xl md:text-5xl font-bold text-charcoal-900 mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Hubungi Kami
          </h1>
          <p className="text-charcoal-500 max-w-lg mx-auto">
            Ada pertanyaan atau ingin reservasi? Hubungi kami via WhatsApp —
            admin online 24 jam siap membantu.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Contact info */}
            <div className="space-y-5">
              <h2
                className="text-2xl font-bold text-charcoal-900"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Informasi Kontak
              </h2>

              {[
                {
                  icon: Phone,
                  label: "WhatsApp / Telepon",
                  value: siteConfig.phone,
                  href: buildWhatsAppUrl(siteConfig.whatsapp, "Halo Devandra, saya ingin tanya informasi"),
                  color: "bg-green-100 text-green-600",
                },
                {
                  icon: AtSign,
                  label: "Instagram",
                  value: siteConfig.instagramHandle,
                  href: siteConfig.instagram,
                  color: "bg-pink-100 text-pink-600",
                },
                {
                  icon: MapPin,
                  label: "Lokasi",
                  value: "Devandra Kost, Yogyakarta (⭐ 4.9 · 2000+ ulasan)",
                  href: siteConfig.gmaps,
                  color: "bg-red-100 text-red-600",
                },
                {
                  icon: Clock,
                  label: "Jam Operasional",
                  value: "WA & Resepsionis: 24 Jam\nCheck In: Setelah 13.00 WIB\nCheck Out: Sebelum 11.00 WIB",
                  href: null,
                  color: "bg-blue-100 text-blue-600",
                },
              ].map(({ icon: Icon, label, value, href, color }) => (
                <div
                  key={label}
                  className="bg-white rounded-2xl p-5 flex items-start gap-4 shadow-card"
                >
                  <div className={`shrink-0 w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-charcoal-500 mb-1 font-medium">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-charcoal-800 font-semibold hover:text-warm-600 transition-colors text-sm whitespace-pre-line"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-charcoal-800 font-semibold text-sm whitespace-pre-line">{value}</p>
                    )}
                  </div>
                </div>
              ))}

              {/* WA CTA */}
              <a
                href={buildWhatsAppUrl(siteConfig.whatsapp, "Halo Devandra, saya ingin tanya informasi kamar 🏠")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-[#25D366] text-white font-bold py-4 px-6 rounded-xl hover:bg-[#20bd5a] transition-all hover:shadow-lg w-full"
              >
                <MessageCircle className="w-5 h-5" />
                Chat WhatsApp Sekarang
              </a>

              <Link
                href="/reservation"
                className="flex items-center justify-center gap-2 bg-charcoal-900 text-white font-bold py-4 px-6 rounded-xl hover:bg-charcoal-800 transition-all w-full"
              >
                Form Reservasi Online
              </Link>
            </div>

            {/* Google Maps */}
            <div className="space-y-5">
              <h2
                className="text-2xl font-bold text-charcoal-900"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Lokasi Kami
              </h2>
              <div className="rounded-2xl overflow-hidden shadow-card aspect-[4/3] relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63238.03!2d110.368!3d-7.797!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a5806e36b4a4d%3A0x3ce3f14a5ca3b5f5!2sDevandra+Kost!5e0!3m2!1sid!2sid!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0, position: "absolute", inset: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lokasi Devandra Homestay di Google Maps"
                />
              </div>
              <a
                href={siteConfig.gmaps}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border-2 border-charcoal-200 text-charcoal-700 font-semibold py-3 px-6 rounded-xl hover:border-charcoal-400 hover:bg-white transition-all text-sm"
              >
                <MapPin className="w-4 h-4" />
                Buka di Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
