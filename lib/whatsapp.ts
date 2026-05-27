import { ReservationFormData } from "@/types/reservation";
import { buildWhatsAppUrl } from "@/lib/utils";
import { siteConfig } from "@/config/site";

export function buildReservationMessage(data: ReservationFormData): string {
  return `*FORM RESERVATION DEVANDRA*

*(JIKA ISI FORM BERARTI SUDAH BACA DAN MENYETUJUI KETENTUAN)*

• Nama: ${data.nama}

• Kota asal: ${data.kotaAsal}

• Tanggal checkin: ${data.tanggalCheckin}

• Jam: ${data.jamCheckin} WIB

• Tanggal checkout: ${data.tanggalCheckout}

• Jam: ${data.jamCheckout} WIB

• Jumlah & tipe kamar: ${data.jumlahTipeKamar}

• Jumlah dewasa: ${data.jumlahDewasa}

• Jumlah anak & umur: ${data.jumlahAnak}

• Jumlah mobil & merknya: ${data.jumlahMobil}

• Jumlah motor: ${data.jumlahMotor}

• Jika berasal dr luar kota Jogja, menuju Jogja menggunakan transportasi: ${data.transportasi}

*JUMLAH PENGHUNI DEWASA MAUPUN ANAK WAJIB DIISI DI FORM*

*KENDARAAN BER-KNALPOT BRONG DAN MOBIL CEPER TIDAK BISA KAMI TERIMA*`;
}

export function getReservationWhatsAppUrl(data: ReservationFormData): string {
  const message = buildReservationMessage(data);
  return buildWhatsAppUrl(siteConfig.whatsapp, message);
}
