"use client";

import Link from "next/link";
import Image from "next/image";
import { Star, MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/utils";

const trustBadges = [
  "Lokasi Strategis Jogja",
  "Kamar Bersih & Nyaman",
  "Harga Terjangkau",
  "Fast Reservation via WA",
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-cream-50 pt-16">
      {/* Subtle background texture */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, #e8d8c5 0%, transparent 50%), radial-gradient(circle at 80% 20%, #edd9b5 0%, transparent 40%)`,
        }}
      />

      <div className="container-custom relative z-10 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-7">
            {/* Rating badge */}
            <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-card border border-cream-200">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-sm font-semibold text-charcoal-800">
                {siteConfig.rating}
              </span>
              <span className="text-sm text-charcoal-500">
                ({siteConfig.reviews} ulasan Google)
              </span>
            </div>

            {/* Headline */}
            <div>
              <h1
                className="text-4xl md:text-5xl xl:text-6xl font-bold text-charcoal-900 leading-tight"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Stay Nyaman di Jogja,{" "}
                <span className="text-warm-600 italic">Senyaman</span>{" "}
                Rumah Sendiri
              </h1>
            </div>

            <p className="text-base md:text-lg text-charcoal-600 leading-relaxed max-w-lg">
              Homestay nyaman, bersih, modern, dan strategis di Jogja dengan
              pengalaman menginap premium namun tetap terjangkau.
            </p>

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-2.5">
              {trustBadges.map((badge) => (
                <div key={badge} className="flex items-center gap-2 text-sm text-charcoal-700">
                  <CheckCircle2 className="w-4 h-4 text-olive-600 shrink-0" />
                  <span>{badge}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href="/reservation"
                className="inline-flex items-center justify-center gap-2 bg-charcoal-900 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-charcoal-800 transition-all duration-200 hover:shadow-lg text-base"
              >
                Reservasi Sekarang
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/rooms"
                className="inline-flex items-center justify-center gap-2 bg-white text-charcoal-800 font-semibold px-7 py-3.5 rounded-xl border-2 border-charcoal-200 hover:border-charcoal-400 transition-all duration-200 text-base"
              >
                Lihat Kamar
              </Link>
            </div>

            {/* Location */}
            <div className="flex items-center gap-2 text-sm text-charcoal-500">
              <MapPin className="w-4 h-4 text-warm-500" />
              <span>Devandra Kost · Yogyakarta</span>
              <a
                href={siteConfig.gmaps}
                target="_blank"
                rel="noopener noreferrer"
                className="text-warm-600 hover:underline font-medium"
              >
                Lihat di Maps
              </a>
            </div>
          </div>

          {/* Right — Image collage */}
          <div className="relative hidden lg:block">
            <div className="grid grid-cols-2 gap-4">
              {/* Main large image */}
              <div className="col-span-2 relative rounded-2xl overflow-hidden aspect-[16/9] shadow-card-hover">
                <Image
                  src="/images/standard/1.jpg"
                  alt="Standard Room Devandra Homestay"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1200px) 50vw, 600px"
                  priority
                />
              </div>
              {/* Two smaller images */}
              <div className="relative rounded-xl overflow-hidden aspect-square shadow-card">
                <Image
                  src="/images/bohemian/1.jpg"
                  alt="Bohemian Room Devandra Homestay"
                  fill
                  className="object-cover"
                  sizes="300px"
                />
              </div>
              <div className="relative rounded-xl overflow-hidden aspect-square shadow-card">
                <Image
                  src="/images/vip/1.jpg"
                  alt="VIP Room Devandra Homestay"
                  fill
                  className="object-cover"
                  sizes="300px"
                />
              </div>
            </div>

            {/* Floating price card */}
            <div className="absolute -bottom-4 -left-6 bg-white rounded-2xl p-4 shadow-card-hover border border-cream-200">
              <p className="text-xs text-charcoal-500 mb-1">Mulai dari</p>
              <p
                className="text-2xl font-bold text-charcoal-900"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Rp 100.000
              </p>
              <p className="text-xs text-charcoal-500">per malam</p>
            </div>

            {/* Floating WA online badge */}
            <div className="absolute -top-3 -right-3 bg-[#25D366] text-white rounded-xl px-3 py-2 shadow-lg text-xs font-semibold">
              WA Online 24 Jam ✓
            </div>
          </div>
        </div>

        {/* Mobile image */}
        <div className="lg:hidden mt-8 relative rounded-2xl overflow-hidden aspect-[4/3] shadow-card-hover">
          <Image
            src="/images/standard/1.jpg"
            alt="Standard Room Devandra Homestay"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute bottom-3 left-3 bg-white rounded-xl p-3 shadow-lg">
            <p className="text-xs text-charcoal-500">Mulai dari</p>
            <p className="text-xl font-bold text-charcoal-900" style={{ fontFamily: "var(--font-playfair)" }}>
              Rp 100.000<span className="text-sm font-normal text-charcoal-500">/malam</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
