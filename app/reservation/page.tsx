import type { Metadata } from "next";
import { AlertTriangle, Clock, MessageCircle } from "lucide-react";
import { ReservationForm } from "@/components/sections/ReservationForm";
import { TermsAccordion } from "@/components/sections/TermsAccordion";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Reservasi",
  description:
    "Form reservasi online Devandra Homestay Jogja. Isi form dan langsung kirim via WhatsApp. Proses cepat dan mudah.",
};

export default function ReservationPage() {
  return (
    <div className="pt-16 bg-cream-50 min-h-screen">
      {/* Header */}
      <section className="bg-charcoal-950 py-14 px-4">
        <div className="container-custom text-center">
          <p className="text-sm font-semibold text-cream-400 uppercase tracking-widest mb-3">
            Reservasi Online
          </p>
          <h1
            className="text-3xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Form Reservation Devandra
          </h1>
          <p className="text-charcoal-400 text-base md:text-lg max-w-xl mx-auto">
            (JIKA ISI FORM BERARTI SUDAH MEMBACA DAN MENYETUJUI KETENTUAN)
          </p>

          {/* Check in/out info */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
            <div className="flex items-center gap-2 bg-charcoal-800 border border-charcoal-700 rounded-xl px-4 py-2.5 text-sm text-charcoal-300">
              <Clock className="w-4 h-4 text-amber-400" />
              <span>Check In: <strong className="text-white">SETELAH 13.00 WIB</strong></span>
            </div>
            <div className="flex items-center gap-2 bg-charcoal-800 border border-charcoal-700 rounded-xl px-4 py-2.5 text-sm text-charcoal-300">
              <Clock className="w-4 h-4 text-amber-400" />
              <span>Check Out: <strong className="text-white">SEBELUM 11.00 WIB</strong></span>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Form — main area */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-3xl p-7 md:p-10 shadow-card">
                <div className="mb-7">
                  <div className="flex items-center gap-3 mb-2">
                    <MessageCircle className="w-6 h-6 text-[#25D366]" />
                    <h2
                      className="text-2xl font-bold text-charcoal-900"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      Isi Form Reservasi
                    </h2>
                  </div>
                  <p className="text-charcoal-500 text-sm">
                    Lengkapi semua field di bawah. Setelah submit, Anda akan
                    diarahkan ke WhatsApp dengan pesan yang sudah terisi
                    otomatis.
                  </p>
                </div>
                <ReservationForm />
              </div>
            </div>

            {/* Sidebar — terms */}
            <div className="lg:col-span-2">
              <div className="sticky top-24">
                <h2
                  className="text-xl font-bold text-charcoal-900 mb-4"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Ketentuan Reservasi Devandra
                </h2>
                <TermsAccordion />

                {/* Contact card */}
                <div className="mt-6 bg-charcoal-900 text-white rounded-2xl p-5">
                  <p className="font-semibold mb-1">Ada Pertanyaan?</p>
                  <p className="text-charcoal-400 text-sm mb-4">
                    Admin kami online 24 jam siap membantu.
                  </p>
                  <a
                    href={`https://wa.me/${siteConfig.whatsapp}?text=Halo Devandra, saya ingin tanya soal reservasi`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold py-3 px-5 rounded-xl hover:bg-[#20bd5a] transition-colors text-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Chat via WhatsApp
                  </a>
                  <p className="text-xs text-charcoal-500 text-center mt-3">
                    {siteConfig.phone}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Warning footer */}
      <section className="pb-12">
        <div className="container-custom">
          <div className="flex items-start gap-3 p-5 bg-red-50 border border-red-200 rounded-2xl max-w-3xl mx-auto">
            <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
            <div className="text-sm text-red-700">
              <strong>KENDARAAN BER-KNALPOT BRONG DAN MOBIL CEPER TIDAK BISA KAMI TERIMA.</strong>{" "}
              Pastikan kendaraan Anda sesuai sebelum melakukan reservasi.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
