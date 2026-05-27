import type { Metadata } from "next";
import Link from "next/link";
import { FaqSection } from "@/components/sections/FaqSection";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Pertanyaan yang sering ditanyakan tentang Devandra Homestay Jogja — check in, check out, pembayaran, parkir, dan lainnya.",
};

export default function FaqPage() {
  return (
    <div className="pt-16 bg-cream-50 min-h-screen">
      <section className="section-padding bg-white border-b border-cream-200">
        <div className="container-custom text-center">
          <p className="text-sm font-semibold text-warm-600 uppercase tracking-widest mb-3">FAQ</p>
          <h1
            className="text-4xl md:text-5xl font-bold text-charcoal-900 mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Pertanyaan Umum
          </h1>
          <p className="text-charcoal-500 max-w-lg mx-auto">
            Cari jawaban dari pertanyaan yang paling sering ditanyakan. Tidak
            menemukan jawaban? Tanya langsung via WhatsApp.
          </p>
        </div>
      </section>

      <FaqSection />

      {/* Still have questions */}
      <section className="pb-16">
        <div className="container-custom text-center">
          <div className="bg-charcoal-900 rounded-3xl p-10 text-white max-w-xl mx-auto">
            <MessageCircle className="w-10 h-10 text-[#25D366] mx-auto mb-4" />
            <h2
              className="text-2xl font-bold mb-3"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Masih Ada Pertanyaan?
            </h2>
            <p className="text-charcoal-400 mb-6">
              Admin kami siap membantu via WhatsApp 24 jam. Fast response!
            </p>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}?text=Halo Devandra, saya ingin tanya seputar penginapan`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white font-bold px-8 py-4 rounded-xl hover:bg-[#20bd5a] transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              Chat WhatsApp Sekarang
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
