import type { Metadata } from "next";
import {
  Wifi, Tv, Droplets, Wind, Car, UtensilsCrossed,
  Clock, ShowerHead, Users, Cigarette, Shirt, CupSoda,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Fasilitas",
  description: "Fasilitas lengkap Devandra Homestay Jogja: WiFi, AC, Smart TV, Hot Water, Parkir, Kitchen Area, dan banyak lagi.",
};

const iconMap: Record<string, React.ElementType> = {
  Wifi, Tv, Droplets, Wind, Car, UtensilsCrossed,
  Clock, ShowerHead, Users, Cigarette, Shirt, CupSoda,
};

const facilityDetails: Record<string, string> = {
  "WiFi Gratis": "Internet cepat tersedia di seluruh area homestay, gratis untuk semua tamu.",
  "Smart TV": "Smart TV dengan berbagai channel. Kamar VIP dilengkapi Netflix.",
  "Air Panas 24 Jam": "Water heater tersedia 24 jam untuk kenyamanan mandi kapan saja.",
  "AC Dingin": "AC unit di setiap kamar untuk suhu yang selalu nyaman.",
  "Parkir Luas": "Area parkir luas untuk motor dan mobil. Tersedia untuk semua tamu.",
  "Kitchen Area": "Area dapur bersama dengan peralatan memasak dasar.",
  "Akses 24 Jam": "Akses masuk homestay 24 jam. Resepsionis siaga sepanjang waktu.",
  "Kamar Mandi Dalam": "Setiap kamar memiliki kamar mandi dalam dengan closet duduk.",
  "Common Area": "Area bersama yang nyaman untuk bersantai.",
  "Smoking Area": "Area khusus merokok tersedia di luar ruangan.",
  "Handuk Tersedia": "Handuk dipinjamkan untuk setiap tamu yang menginap.",
  "Dispenser Umum": "Dispenser air minum tersedia di area umum.",
};

export default function FacilitiesPage() {
  return (
    <div className="pt-16 bg-cream-50 min-h-screen">
      <section className="section-padding bg-white border-b border-cream-200">
        <div className="container-custom text-center">
          <p className="text-sm font-semibold text-warm-600 uppercase tracking-widest mb-3">
            Fasilitas
          </p>
          <h1
            className="text-4xl md:text-5xl font-bold text-charcoal-900 mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Fasilitas Lengkap
          </h1>
          <p className="text-charcoal-500 max-w-lg mx-auto">
            Semua yang Anda butuhkan untuk menginap nyaman sudah tersedia di
            Devandra Homestay.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {siteConfig.facilities.map(({ icon, label }) => {
              const Icon = iconMap[icon] ?? Wifi;
              return (
                <div
                  key={label}
                  className="bg-white rounded-2xl p-6 flex items-start gap-5 shadow-card hover:shadow-card-hover transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-warm-100 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-warm-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-charcoal-800 mb-1.5">{label}</h3>
                    <p className="text-sm text-charcoal-500 leading-relaxed">
                      {facilityDetails[label] ?? "Tersedia untuk semua tamu."}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* VIP Extras */}
          <div className="mt-12 bg-charcoal-900 rounded-3xl p-8 text-white">
            <h2
              className="text-2xl font-bold mb-2"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              VIP Room — Fasilitas Ekstra
            </h2>
            <p className="text-charcoal-400 mb-6">
              Kamar VIP menawarkan pengalaman menginap premium dengan fasilitas tambahan.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {["Netflix Streaming", "Sofa Nyaman", "Wastafel", "Mezzanine 2 Lantai", "Cocok 7-8 Orang", "Smart TV"].map((f) => (
                <div key={f} className="flex items-center gap-2 text-sm text-charcoal-300">
                  <span className="text-[#25D366]">✓</span>
                  {f}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/reservation"
              className="inline-flex items-center gap-2 bg-charcoal-900 text-white font-bold px-8 py-4 rounded-xl hover:bg-charcoal-800 transition-all"
            >
              Reservasi Sekarang
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
