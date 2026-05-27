"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Users, Check, ArrowRight, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/utils";

function RoomGallery({ images, name }: { images: string[]; name: string }) {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length);
  const next = () => setCurrent((c) => (c + 1) % images.length);

  return (
    <div className="relative">
      {/* Main image */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-cream-100">
        <Image
          src={images[current]}
          alt={`${name} - foto ${current + 1}`}
          fill
          className="object-cover transition-opacity duration-300"
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority={current === 0}
        />
        {/* Counter */}
        <div className="absolute top-3 right-3 bg-black/50 text-white text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm">
          {current + 1} / {images.length}
        </div>
        {/* Nav arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-charcoal-800 p-2 rounded-full shadow-md transition-all hover:scale-105"
              aria-label="Foto sebelumnya"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-charcoal-800 p-2 rounded-full shadow-md transition-all hover:scale-105"
              aria-label="Foto berikutnya"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnail strip */}
      <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
        {images.map((src, i) => (
          <button
            key={src}
            onClick={() => setCurrent(i)}
            className={`relative shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
              i === current
                ? "border-charcoal-900 shadow-md scale-105"
                : "border-transparent opacity-60 hover:opacity-90"
            }`}
            aria-label={`Lihat foto ${i + 1}`}
          >
            <Image
              src={src}
              alt={`${name} thumbnail ${i + 1}`}
              fill
              className="object-cover"
              sizes="64px"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export function RoomsPageContent() {
  return (
    <div className="pt-16 bg-cream-50 min-h-screen">
      {/* Header */}
      <section className="section-padding bg-white border-b border-cream-200">
        <div className="container-custom text-center">
          <p className="text-sm font-semibold text-warm-600 uppercase tracking-widest mb-3">
            Kamar Kami
          </p>
          <h1
            className="text-4xl md:text-5xl font-bold text-charcoal-900 mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Pilihan Kamar Devandra
          </h1>
          <p className="text-charcoal-500 max-w-lg mx-auto text-base md:text-lg">
            Foto asli dari semua tipe kamar. Pilih yang sesuai kebutuhan dan
            langsung reservasi via WhatsApp.
          </p>
          <div className="flex flex-wrap gap-4 justify-center mt-6 text-sm text-charcoal-500">
            <span>📸 17 Foto Asli</span>
            <span>·</span>
            <span>3 Tipe Kamar</span>
            <span>·</span>
            <span>Mulai Rp 100.000/malam</span>
          </div>
        </div>
      </section>

      {/* Room detail cards */}
      <section className="section-padding">
        <div className="container-custom space-y-16">
          {siteConfig.rooms.map((room, idx) => (
            <div
              key={room.id}
              id={room.id}
              className="bg-white rounded-3xl overflow-hidden shadow-card scroll-mt-24"
            >
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-0`}>
                {/* Gallery */}
                <div className={`p-6 md:p-8 bg-cream-50 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                  <RoomGallery images={room.images} name={room.name} />
                </div>

                {/* Content */}
                <div className={`p-7 md:p-10 flex flex-col justify-center ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 mb-4">
                    <span className="bg-charcoal-900 text-white text-xs font-bold px-3 py-1 rounded-full">
                      {room.name}
                    </span>
                    <span className="text-xs text-charcoal-500 flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      {room.capacity}
                    </span>
                  </div>

                  <h2
                    className="text-3xl font-bold text-charcoal-900 mb-3"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {room.name}
                  </h2>
                  <p className="text-charcoal-600 leading-relaxed mb-6">
                    {room.description}
                  </p>

                  {/* Price card */}
                  <div className="bg-cream-50 border border-cream-200 rounded-2xl p-4 mb-6">
                    <div className="flex items-baseline gap-2 mb-2">
                      <span
                        className="text-3xl font-bold text-warm-600"
                        style={{ fontFamily: "var(--font-playfair)" }}
                      >
                        {room.priceLabel}
                      </span>
                      <span className="text-charcoal-500 text-sm">{room.priceNote}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-charcoal-500">
                      <span>⏰ Early checkin: {room.earlyCheckin}</span>
                      <span>🕐 Overtime: {room.overtime}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-7">
                    <p className="text-sm font-semibold text-charcoal-700 mb-3">
                      Fasilitas Kamar
                    </p>
                    <div className="grid grid-cols-2 gap-y-2 gap-x-3">
                      {room.features.map((f) => (
                        <div key={f} className="flex items-center gap-2 text-sm text-charcoal-600">
                          <Check className="w-3.5 h-3.5 text-olive-600 shrink-0" />
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTAs */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link
                      href="/reservation"
                      className="flex items-center justify-center gap-2 bg-charcoal-900 text-white font-bold py-3.5 px-6 rounded-xl hover:bg-charcoal-800 transition-all text-sm"
                    >
                      Reservasi Sekarang
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <a
                      href={buildWhatsAppUrl(
                        siteConfig.whatsapp,
                        `Halo Devandra, saya ingin tanya info *${room.name}* (${room.priceLabel}/malam). Apakah tersedia?`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold py-3.5 px-6 rounded-xl hover:bg-[#20bd5a] transition-all text-sm"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Tanya via WA
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick nav */}
      <section className="pb-6">
        <div className="container-custom">
          <div className="flex flex-wrap gap-3 justify-center">
            {siteConfig.rooms.map((room) => (
              <a
                key={room.id}
                href={`#${room.id}`}
                className="text-sm font-semibold text-charcoal-600 border border-cream-300 bg-white px-4 py-2 rounded-full hover:border-charcoal-400 transition-colors"
              >
                ↑ {room.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="pb-16">
        <div className="container-custom text-center">
          <div className="bg-charcoal-900 rounded-3xl p-10 text-white max-w-2xl mx-auto">
            <h2
              className="text-2xl md:text-3xl font-bold mb-3"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Siap Reservasi Sekarang?
            </h2>
            <p className="text-charcoal-400 mb-6 text-sm">
              Isi form reservasi lengkap — otomatis kirim ke WhatsApp kami.
              Admin responsif 24 jam!
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/reservation"
                className="inline-flex items-center justify-center gap-2 bg-white text-charcoal-900 font-bold px-8 py-4 rounded-xl hover:bg-cream-100 transition-all"
              >
                Form Reservasi
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={buildWhatsAppUrl(siteConfig.whatsapp, "Halo Devandra, saya ingin tanya soal kamar dan reservasi 🏠")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-8 py-4 rounded-xl hover:bg-[#20bd5a] transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Chat WA
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
