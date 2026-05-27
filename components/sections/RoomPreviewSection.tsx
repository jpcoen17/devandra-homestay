"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Users, ArrowRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/utils";

function MiniSlider({ images, name }: { images: string[]; name: string }) {
  const [current, setCurrent] = useState(0);
  return (
    <div className="relative aspect-[4/3] overflow-hidden group">
      <Image
        src={images[current]}
        alt={`${name} - foto ${current + 1}`}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        sizes="(max-width: 768px) 100vw, 33vw"
      />
      {images.length > 1 && (
        <>
          <button
            onClick={(e) => { e.preventDefault(); setCurrent((c) => (c - 1 + images.length) % images.length); }}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label="Sebelumnya"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => { e.preventDefault(); setCurrent((c) => (c + 1) % images.length); }}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label="Berikutnya"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          {/* Dot indicators */}
          <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1">
            {images.slice(0, 5).map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.preventDefault(); setCurrent(i); }}
                className={`w-1.5 h-1.5 rounded-full transition-all ${i === current ? "bg-white w-4" : "bg-white/50"}`}
                aria-label={`Foto ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function RoomPreviewSection() {
  return (
    <section className="section-padding bg-cream-50">
      <div className="container-custom">
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-warm-600 uppercase tracking-widest mb-3">
            Pilihan Kamar
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold text-charcoal-900"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Kamar untuk Setiap Kebutuhan
          </h2>
          <p className="text-charcoal-500 mt-3 max-w-xl mx-auto">
            Foto asli dari semua tipe kamar. Hover untuk navigasi foto.
          </p>
        </div>

        {/* Room cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {siteConfig.rooms.map((room) => (
            <div
              key={room.id}
              className="bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              {/* Slider */}
              <div className="relative overflow-hidden">
                <MiniSlider images={room.images} name={room.name} />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-charcoal-800 text-xs font-bold px-3 py-1.5 rounded-lg pointer-events-none">
                  {room.name}
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3
                      className="font-bold text-charcoal-900 text-lg mb-0.5"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {room.name}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-charcoal-500">
                      <Users className="w-3.5 h-3.5" />
                      <span>{room.capacity}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className="text-xl font-bold text-warm-600"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {room.priceLabel}
                    </p>
                    <p className="text-xs text-charcoal-400">/malam</p>
                  </div>
                </div>

                <p className="text-sm text-charcoal-600 mb-4 leading-relaxed">
                  {room.description}
                </p>

                {/* Features */}
                <ul className="space-y-1.5 mb-5 flex-1">
                  {room.features.slice(0, 5).map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-charcoal-600">
                      <Check className="w-3.5 h-3.5 text-olive-600 shrink-0" />
                      {f}
                    </li>
                  ))}
                  {room.features.length > 5 && (
                    <li className="text-xs text-charcoal-400 pl-5">
                      +{room.features.length - 5} fasilitas lainnya
                    </li>
                  )}
                </ul>

                {/* CTA */}
                <a
                  href={buildWhatsAppUrl(
                    siteConfig.whatsapp,
                    `Halo Devandra, saya tertarik reservasi *${room.name}* (${room.priceLabel}/malam). Bisa info lebih lanjut?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-charcoal-900 text-white font-semibold py-3 rounded-xl text-sm hover:bg-charcoal-800 transition-colors"
                >
                  Reservasi Kamar Ini
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/rooms"
            className="inline-flex items-center gap-2 text-warm-600 font-semibold hover:text-warm-700 transition-colors text-sm"
          >
            Lihat semua foto & detail kamar
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
