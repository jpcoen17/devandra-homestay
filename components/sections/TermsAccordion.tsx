"use client";

import { useState } from "react";
import { ChevronDown, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const terms = [
  {
    title: "1. Ketentuan Isi Form",
    content: [
      "Devandra Homestay memberlakukan wajib menyerahkan ID KTP/SIM FISIK ASLI salah satu tamu yang menginap ketika check in dan diambil ketika check out dengan menyerahkan kunci kamar. Tanpa ID tersebut atau selain ID tersebut tidak bisa check in. (MUTLAK)",
      "Bagi yang membawa mobil wajib sebutkan merk mobil untuk mengatur parkir. (Ex: Avanza, Brio, Fortuner, etc)",
      "Tidak menerima mobil ceper, elf, hiace.",
      "Khusus tamu Lansia, Ibu hamil, sakit, atau kursi roda wajib konfirmasi jika tidak bisa naik turun tangga.",
      "Kamar random, tidak bisa request apapun. Fasilitas kamar di setiap lantai sama, sesuai type yang dipesan.",
    ],
  },
  {
    title: "2. Ketentuan Transfer",
    content: [
      "Transfer bisa langsung lunas atau jika DP minimal 50% dari total dengan catatan pelunasan ketika check in WAJIB DGN UANG PAS. Check in di atas jam 20.00 WIB wajib lunas.",
      "Jumlah pemesanan kamar dan total penghuni tidak bisa dikurangi.",
      "Mohon pastikan jam dan tanggal pemesanan sudah sesuai karena FORM YANG SUDAH DI INPUT TIDAK BISA DIRUBAH, TIDAK BISA RESCHEDULE & JIKA CANCEL YANG SUDAH DITRANSFER HANGUS.",
      "Jika book 3 malam & cancel di malam ketiga, maka DP untuk malam ketiga akan hangus. Jika cancel semua, yang sudah dibayarkan hangus semua.",
    ],
  },
  {
    title: "3. Early Check In",
    content: [
      "Standard Room: Rp 20.000/jam",
      "Bohemian Room: Rp 20.000/jam",
      "VIP Room: Rp 30.000/jam",
    ],
  },
  {
    title: "4. Overtime Standard",
    content: [
      "Standard Room: Rp 20.000/jam",
      "Standard Room Extrabed (3-4 orang): Rp 30.000/jam",
      "Standard Room Extrabed (5-6 orang): Rp 40.000/jam",
    ],
  },
  {
    title: "5. Overtime VIP",
    content: [
      "VIP Room: Rp 30.000/jam",
      "VIP Room Extrabed (3-5 orang): Rp 40.000/jam",
      "VIP Room Extrabed (6-8 orang): Rp 50.000/jam",
    ],
  },
  {
    title: "6. Check In = Lunas ❗",
    content: [
      "Sebelum check in WAJIB LUNAS.",
      "Pelunasan bisa cash/transfer di resepsionis sewaktu mau check in.",
      "Check in di atas jam 20.00 WIB WAJIB sudah lunas sebelum tiba.",
    ],
  },
];

export function TermsAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {/* Warning header */}
      <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-xl mb-5">
        <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold text-red-700 text-sm">
            WAJIB BACA SEBELUM ISI FORM DAN TRANSFER
          </p>
          <p className="text-red-600 text-xs mt-1">
            Pastikan Anda telah membaca dan memahami semua ketentuan di bawah ini
            sebelum mengisi form reservasi.
          </p>
        </div>
      </div>

      {terms.map((term, index) => (
        <div
          key={index}
          className="border border-cream-200 rounded-xl overflow-hidden"
        >
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left bg-cream-50 hover:bg-cream-100 transition-colors"
            aria-expanded={openIndex === index}
          >
            <span className="font-semibold text-charcoal-800 text-sm">
              {term.title}
            </span>
            <ChevronDown
              className={cn(
                "w-4 h-4 shrink-0 text-warm-500 transition-transform duration-200",
                openIndex === index && "rotate-180"
              )}
            />
          </button>
          {openIndex === index && (
            <div className="px-5 py-4 bg-white border-t border-cream-100">
              <ul className="space-y-2">
                {term.content.map((line, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-charcoal-600">
                    <span className="text-warm-500 shrink-0 mt-0.5">•</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
