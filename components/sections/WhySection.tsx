import { Banknote, MapPin, Sparkles, Zap } from "lucide-react";

const reasons = [
  {
    icon: Banknote,
    title: "Affordable But Comfortable",
    desc: "Harga mulai Rp 100.000/malam dengan fasilitas premium: AC, WiFi, hot water, springbed — tanpa biaya tersembunyi.",
    accent: "bg-amber-50 text-amber-600 border-amber-100",
  },
  {
    icon: MapPin,
    title: "Lokasi Strategis Jogja",
    desc: "Berada di lokasi mudah dijangkau, dekat pusat kota Jogja, wisata, kuliner, dan transportasi umum.",
    accent: "bg-rose-50 text-rose-600 border-rose-100",
  },
  {
    icon: Sparkles,
    title: "Clean & Cozy Stay",
    desc: "Kamar selalu bersih, nyaman, dan terawat. Nuansa rumah sendiri dengan standar kebersihan tinggi.",
    accent: "bg-blue-50 text-blue-600 border-blue-100",
  },
  {
    icon: Zap,
    title: "Fast Reservation Process",
    desc: "Reservasi langsung via WhatsApp — cepat, mudah, tanpa ribet. Admin responsif 24 jam siap membantu.",
    accent: "bg-green-50 text-green-600 border-green-100",
  },
];

export function WhySection() {
  return (
    <section className="section-padding bg-charcoal-950">
      <div className="container-custom">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-cream-400 uppercase tracking-widest mb-3">
            Kenapa Devandra?
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold text-white"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Alasan Tamu Selalu Kembali
          </h2>
          <p className="text-charcoal-400 mt-3 max-w-lg mx-auto">
            Bukan hanya penginapan, tapi pengalaman yang bikin Anda ingin
            kembali lagi.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {reasons.map(({ icon: Icon, title, desc, accent }) => (
            <div
              key={title}
              className="flex items-start gap-5 p-6 rounded-2xl bg-charcoal-900 border border-charcoal-800 hover:border-charcoal-700 transition-all duration-200 group"
            >
              <div
                className={`shrink-0 w-12 h-12 rounded-xl border flex items-center justify-center ${accent}`}
              >
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-white mb-2 text-base">{title}</h3>
                <p className="text-sm text-charcoal-400 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
