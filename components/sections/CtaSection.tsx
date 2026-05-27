import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/utils";

export function CtaSection() {
  return (
    <section className="py-20 bg-warm-gradient relative overflow-hidden">
      {/* Decorative bg blobs */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, #d4a96a 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-15 pointer-events-none"
        style={{ background: "radial-gradient(circle, #b8895a 0%, transparent 70%)" }}
      />

      <div className="container-custom relative z-10 text-center">
        <p className="text-sm font-semibold text-warm-600 uppercase tracking-widest mb-4">
          Siap Menginap?
        </p>
        <h2
          className="text-3xl md:text-5xl font-bold text-charcoal-900 mb-4 leading-snug"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Siap Menginap di{" "}
          <span className="text-warm-600 italic">Devandra Homestay?</span>
        </h2>
        <p className="text-charcoal-600 text-base md:text-lg mb-8 max-w-xl mx-auto">
          Proses reservasi cepat, mudah, langsung ke WhatsApp. Kamar terbatas —
          jangan sampai kehabisan!
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/reservation"
            className="inline-flex items-center gap-2 bg-charcoal-900 text-white font-bold px-8 py-4 rounded-xl hover:bg-charcoal-800 transition-all duration-200 hover:shadow-xl text-base"
          >
            Reservasi Sekarang
            <ArrowRight className="w-5 h-5" />
          </Link>
          <a
            href={buildWhatsAppUrl(
              siteConfig.whatsapp,
              "Halo Devandra, saya ingin tanya informasi kamar 🏠"
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] text-white font-bold px-8 py-4 rounded-xl hover:bg-[#20bd5a] transition-all duration-200 hover:shadow-xl text-base"
          >
            <MessageCircle className="w-5 h-5" />
            Tanya via WhatsApp
          </a>
        </div>

        <div className="mt-8 flex flex-wrap gap-4 justify-center text-sm text-charcoal-500">
          <span>⭐ 4.9 Google Rating</span>
          <span>·</span>
          <span>2000+ Ulasan Positif</span>
          <span>·</span>
          <span>WA Online 24 Jam</span>
          <span>·</span>
          <span>Mulai Rp 100.000/malam</span>
        </div>
      </div>
    </section>
  );
}
