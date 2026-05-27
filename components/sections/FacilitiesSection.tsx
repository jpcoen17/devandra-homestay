import {
  Wifi,
  Tv,
  Droplets,
  Wind,
  Car,
  UtensilsCrossed,
  Clock,
  ShowerHead,
  Users,
  Cigarette,
  Shirt,
  CupSoda,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const iconMap: Record<string, React.ElementType> = {
  Wifi,
  Tv,
  Droplets,
  Wind,
  Car,
  UtensilsCrossed,
  Clock,
  ShowerHead,
  Users,
  Cigarette,
  Shirt,
  CupSoda,
};

export function FacilitiesSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-warm-600 uppercase tracking-widest mb-3">
            Fasilitas
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold text-charcoal-900"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Semua yang Anda Butuhkan
          </h2>
          <p className="text-charcoal-500 mt-3 max-w-lg mx-auto">
            Fasilitas lengkap untuk kenyamanan menginap Anda di Devandra
            Homestay.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {siteConfig.facilities.map(({ icon, label }) => {
            const Icon = iconMap[icon] ?? Wifi;
            return (
              <div
                key={label}
                className="flex flex-col items-center gap-3 p-5 rounded-2xl border border-cream-200 bg-cream-50 hover:bg-white hover:border-warm-300 hover:shadow-card transition-all duration-200 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-warm-100 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-warm-600" />
                </div>
                <p className="text-sm font-semibold text-charcoal-800">{label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
