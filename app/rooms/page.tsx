import type { Metadata } from "next";
import { RoomsPageContent } from "@/components/sections/RoomsPageContent";

export const metadata: Metadata = {
  title: "Pilihan Kamar",
  description:
    "Lihat pilihan kamar Devandra Homestay: Standard Room, Bohemian Room, dan VIP Room. Foto asli. Harga mulai Rp 100.000/malam.",
};

export default function RoomsPage() {
  return <RoomsPageContent />;
}
