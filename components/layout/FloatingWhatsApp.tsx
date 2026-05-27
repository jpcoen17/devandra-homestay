"use client";

import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/utils";

export function FloatingWhatsApp() {
  const waUrl = buildWhatsAppUrl(
    siteConfig.whatsapp,
    "Halo Devandra, saya ingin tanya informasi kamar dan reservasi 🏠"
  );

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat via WhatsApp"
      className="fixed bottom-6 right-5 z-50 flex items-center gap-2.5 bg-[#25D366] text-white font-semibold px-4 py-3 rounded-2xl shadow-lg hover:bg-[#20bd5a] hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5 group"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="text-sm hidden sm:inline">Chat WhatsApp</span>
    </a>
  );
}
