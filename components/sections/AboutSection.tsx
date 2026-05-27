import { Sparkles, MapPin, Heart, Banknote, Home } from "lucide-react";

const highlights = [
  { icon: Home, label: "Clean Room", desc: "Kamar selalu bersih & rapi setiap hari" },
  { icon: Heart, label: "Cozy Stay", desc: "Suasana nyaman seperti rumah sendiri" },
  { icon: MapPin, label: "Lokasi Strategis", desc: "Mudah akses ke berbagai destinasi Jogja" },
  { icon: Sparkles, label: "Warm Hospitality", desc: "Pelayanan ramah & responsif 24 jam" },
  { icon: Banknote, label: "Affordable Pricing", desc: "Premium experience, harga terjangkau" },
];

export function AboutSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Left text */}
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold text-warm-600 uppercase tracking-widest mb-3">
                Tentang Kami
              </p>
              <h2
                className="text-3xl md:text-4xl font-bold text-charcoal-900 leading-snug"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Bukan Sekadar{" "}
                <span className="text-warm-600 italic">Tempat Menginap</span>
              </h2>
            </div>
            <p className="text-charcoal-600 leading-relaxed text-base md:text-lg">
              Devandra Homestay hadir untuk memberikan pengalaman menginap
              nyaman, bersih, tenang, dan modern dengan harga terjangkau untuk
              keluarga, pasangan, maupun traveler yang ingin menjelajahi
              keindahan Yogyakarta.
            </p>
            <p className="text-charcoal-600 leading-relaxed">
              Dengan rating ⭐ 4.9 dari 2.000+ ulasan Google dan lebih dari
              17.000 pengikut di Instagram, kepercayaan tamu adalah prioritas
              kami. Resepsionis dan WhatsApp kami aktif 24 jam untuk memastikan
              setiap kebutuhan Anda terpenuhi.
            </p>
            <div className="pt-2">
              <a
                href="https://www.instagram.com/devandrahomestay/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-warm-600 font-semibold text-sm hover:text-warm-700 transition-colors"
              >
                <span>@devandrahomestay</span>
                <span className="text-charcoal-400">· 17.1rb pengikut</span>
              </a>
            </div>
          </div>

          {/* Right highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="flex items-start gap-4 p-5 rounded-2xl border border-cream-200 bg-cream-50 hover:border-warm-300 hover:bg-white transition-all duration-200"
              >
                <div className="shrink-0 w-10 h-10 rounded-xl bg-warm-100 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-warm-600" />
                </div>
                <div>
                  <p className="font-semibold text-charcoal-800 text-sm mb-1">{label}</p>
                  <p className="text-xs text-charcoal-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
            {/* Stats card */}
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-charcoal-900 text-white">
              <div>
                <p
                  className="text-3xl font-bold mb-1"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  4.9⭐
                </p>
                <p className="text-sm text-charcoal-300">Rating Google</p>
                <p className="text-xs text-charcoal-400 mt-1">2000+ ulasan</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
