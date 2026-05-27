"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const galleryImages = [
  // Standard Room
  { src: "/images/standard/1.jpg", alt: "Standard Room - Tampak Utama", label: "Standard" },
  { src: "/images/standard/2.jpg", alt: "Standard Room - Fasilitas", label: "Standard" },
  { src: "/images/standard/3.jpg", alt: "Standard Room - Kamar Mandi", label: "Standard" },
  { src: "/images/standard/4.jpg", alt: "Standard Room - Detail", label: "Standard" },
  { src: "/images/standard/5.jpg", alt: "Standard Room - Suasana", label: "Standard" },
  // Bohemian Room
  { src: "/images/bohemian/1.jpg", alt: "Bohemian Room - Tampak Utama", label: "Bohemian" },
  { src: "/images/bohemian/2.jpg", alt: "Bohemian Room - Interior", label: "Bohemian" },
  { src: "/images/bohemian/3.jpg", alt: "Bohemian Room - Fasilitas", label: "Bohemian" },
  { src: "/images/bohemian/4.jpg", alt: "Bohemian Room - Detail", label: "Bohemian" },
  { src: "/images/bohemian/5.jpg", alt: "Bohemian Room - Kamar Mandi", label: "Bohemian" },
  { src: "/images/bohemian/6.jpg", alt: "Bohemian Room - Suasana", label: "Bohemian" },
  // VIP Room
  { src: "/images/vip/1.jpg", alt: "VIP Room - Tampak Utama", label: "VIP" },
  { src: "/images/vip/2.jpg", alt: "VIP Room - Interior Luas", label: "VIP" },
  { src: "/images/vip/3.jpg", alt: "VIP Room - Mezzanine", label: "VIP" },
  { src: "/images/vip/4.jpg", alt: "VIP Room - Fasilitas", label: "VIP" },
  { src: "/images/vip/5.jpg", alt: "VIP Room - Kamar Mandi", label: "VIP" },
  { src: "/images/vip/6.jpg", alt: "VIP Room - Suasana", label: "VIP" },
];

type FilterType = "Semua" | "Standard" | "Bohemian" | "VIP";
const filters: FilterType[] = ["Semua", "Standard", "Bohemian", "VIP"];

const labelColors: Record<string, string> = {
  Standard: "bg-blue-600",
  Bohemian: "bg-amber-600",
  VIP: "bg-charcoal-900",
};

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("Semua");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeFilter === "Semua"
      ? galleryImages
      : galleryImages.filter((img) => img.label === activeFilter);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const prev = () =>
    setLightboxIndex((i) =>
      i !== null ? (i - 1 + filtered.length) % filtered.length : null
    );
  const next = () =>
    setLightboxIndex((i) =>
      i !== null ? (i + 1) % filtered.length : null
    );

  return (
    <section className="section-padding bg-cream-50">
      <div className="container-custom">
        {/* Heading */}
        <div className="text-center mb-10">
          <p className="text-sm font-semibold text-warm-600 uppercase tracking-widest mb-3">
            Galeri Foto
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold text-charcoal-900 mb-3"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Lihat Sendiri Keindahannya
          </h2>
          <p className="text-charcoal-500 max-w-md mx-auto text-sm">
            17 foto asli dari seluruh tipe kamar — Standard, Bohemian, dan VIP.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeFilter === f
                  ? "bg-charcoal-900 text-white shadow-md"
                  : "bg-white text-charcoal-600 border border-cream-300 hover:border-charcoal-400"
              }`}
            >
              {f}
              <span className="ml-2 text-xs opacity-70">
                ({f === "Semua"
                  ? galleryImages.length
                  : galleryImages.filter((g) => g.label === f).length})
              </span>
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          {filtered.map((img, index) => (
            <button
              key={`${img.src}-${index}`}
              onClick={() => openLightbox(index)}
              className="relative w-full break-inside-avoid overflow-hidden rounded-xl group cursor-pointer focus:outline-none focus:ring-2 focus:ring-warm-400 block"
            >
              <div className="relative w-full aspect-square overflow-hidden rounded-xl">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                {/* Label badge */}
                <div
                  className={`absolute top-2 left-2 text-white text-xs font-bold px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 ${
                    labelColors[img.label] ?? "bg-charcoal-900"
                  }`}
                >
                  {img.label}
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-charcoal-900/0 group-hover:bg-charcoal-900/20 transition-colors duration-300 rounded-xl" />
              </div>
            </button>
          ))}
        </div>

        <p className="text-center text-xs text-charcoal-400 mt-6">
          Klik foto untuk memperbesar · {filtered.length} foto ditampilkan
        </p>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          {/* Close */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white p-2.5 rounded-full bg-white/10 hover:bg-white/25 transition-colors z-10"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Prev */}
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-3 md:left-6 text-white p-2.5 rounded-full bg-white/10 hover:bg-white/25 transition-colors z-10"
            aria-label="Sebelumnya"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next */}
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-3 md:right-6 text-white p-2.5 rounded-full bg-white/10 hover:bg-white/25 transition-colors z-10"
            aria-label="Berikutnya"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Image */}
          <div
            className="relative max-w-4xl w-full max-h-[85vh] aspect-square md:aspect-[4/3]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].alt}
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
          </div>

          {/* Caption */}
          <div className="absolute bottom-4 left-0 right-0 text-center">
            <span
              className={`inline-block text-white text-xs font-bold px-3 py-1 rounded-full mb-2 ${
                labelColors[filtered[lightboxIndex].label] ?? "bg-charcoal-800"
              }`}
            >
              {filtered[lightboxIndex].label} Room
            </span>
            <p className="text-white/60 text-xs">
              {lightboxIndex + 1} / {filtered.length}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
