"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { AlertTriangle, Send, Info } from "lucide-react";
import { reservationSchema, ReservationFormData } from "@/types/reservation";
import { getReservationWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="flex items-center gap-1.5 text-xs text-red-600 mt-1.5">
      <AlertTriangle className="w-3 h-3 shrink-0" />
      {message}
    </p>
  );
}

function Label({
  htmlFor,
  children,
  required,
}: {
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-sm font-semibold text-charcoal-800 mb-1.5"
    >
      {children}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    "w-full px-4 py-3 rounded-xl border text-sm text-charcoal-800 bg-white transition-all duration-200",
    "placeholder:text-charcoal-400",
    "focus:outline-none focus:ring-2",
    hasError
      ? "border-red-300 focus:ring-red-200 focus:border-red-400"
      : "border-cream-300 focus:ring-warm-200 focus:border-warm-400"
  );
}

const transportOptions = [
  "Mobil Pribadi",
  "Motor Pribadi",
  "Kereta Api",
  "Bus",
  "Pesawat",
  "Travel/Shuttle",
  "Ojek/Gojek/Grab",
  "Lainnya",
];

const roomTypeOptions = [
  "1 Standard Room",
  "2 Standard Room",
  "3 Standard Room",
  "1 Bohemian Room",
  "2 Bohemian Room",
  "1 VIP Room",
  "1 Standard Room + 1 Bohemian Room",
  "1 Standard Room + 1 VIP Room",
  "1 Bohemian Room + 1 VIP Room",
  "Lainnya (sebutkan di WhatsApp)",
];

export function ReservationForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ReservationFormData>({
    resolver: zodResolver(reservationSchema),
  });

  const onSubmit = (data: ReservationFormData) => {
    const url = getReservationWhatsAppUrl(data);
    toast.success("Form berhasil! Mengarahkan ke WhatsApp...", {
      duration: 2000,
    });
    setTimeout(() => {
      window.open(url, "_blank");
    }, 500);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      {/* Warning card */}
      <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold text-amber-800 text-sm">WAJIB DIISI LENGKAP</p>
          <p className="text-amber-700 text-xs mt-1">
            Semua field bertanda (*) wajib diisi. Form yang sudah disubmit tidak
            bisa diubah. Pastikan semua data sudah benar sebelum kirim.
          </p>
        </div>
      </div>

      {/* Nama */}
      <div>
        <Label htmlFor="nama" required>Nama Lengkap</Label>
        <input
          id="nama"
          type="text"
          placeholder="Nama sesuai KTP/SIM"
          {...register("nama")}
          className={inputClass(!!errors.nama)}
        />
        <FieldError message={errors.nama?.message} />
      </div>

      {/* Kota asal */}
      <div>
        <Label htmlFor="kotaAsal" required>Kota Asal</Label>
        <input
          id="kotaAsal"
          type="text"
          placeholder="Contoh: Jakarta, Surabaya, Semarang..."
          {...register("kotaAsal")}
          className={inputClass(!!errors.kotaAsal)}
        />
        <FieldError message={errors.kotaAsal?.message} />
      </div>

      {/* Check in */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="tanggalCheckin" required>Tanggal Check In</Label>
          <input
            id="tanggalCheckin"
            type="date"
            {...register("tanggalCheckin")}
            min={new Date().toISOString().split("T")[0]}
            className={inputClass(!!errors.tanggalCheckin)}
          />
          <FieldError message={errors.tanggalCheckin?.message} />
        </div>
        <div>
          <Label htmlFor="jamCheckin" required>Jam Check In</Label>
          <input
            id="jamCheckin"
            type="time"
            {...register("jamCheckin")}
            min="13:00"
            className={inputClass(!!errors.jamCheckin)}
          />
          <p className="flex items-center gap-1 text-xs text-charcoal-500 mt-1.5">
            <Info className="w-3 h-3 shrink-0" />
            Check in SETELAH jam 13.00 WIB
          </p>
          <FieldError message={errors.jamCheckin?.message} />
        </div>
      </div>

      {/* Check out */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="tanggalCheckout" required>Tanggal Check Out</Label>
          <input
            id="tanggalCheckout"
            type="date"
            {...register("tanggalCheckout")}
            min={new Date().toISOString().split("T")[0]}
            className={inputClass(!!errors.tanggalCheckout)}
          />
          <FieldError message={errors.tanggalCheckout?.message} />
        </div>
        <div>
          <Label htmlFor="jamCheckout" required>Jam Check Out</Label>
          <input
            id="jamCheckout"
            type="time"
            {...register("jamCheckout")}
            max="11:00"
            className={inputClass(!!errors.jamCheckout)}
          />
          <p className="flex items-center gap-1 text-xs text-charcoal-500 mt-1.5">
            <Info className="w-3 h-3 shrink-0" />
            Check out SEBELUM jam 11.00 WIB
          </p>
          <FieldError message={errors.jamCheckout?.message} />
        </div>
      </div>

      {/* Jumlah & tipe kamar */}
      <div>
        <Label htmlFor="jumlahTipeKamar" required>Jumlah & Tipe Kamar</Label>
        <select
          id="jumlahTipeKamar"
          {...register("jumlahTipeKamar")}
          className={inputClass(!!errors.jumlahTipeKamar)}
        >
          <option value="">-- Pilih jumlah & tipe kamar --</option>
          {roomTypeOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <FieldError message={errors.jumlahTipeKamar?.message} />
      </div>

      {/* Jumlah dewasa */}
      <div>
        <Label htmlFor="jumlahDewasa" required>Jumlah Tamu Dewasa</Label>
        <input
          id="jumlahDewasa"
          type="number"
          min="1"
          placeholder="Contoh: 2"
          {...register("jumlahDewasa")}
          className={inputClass(!!errors.jumlahDewasa)}
        />
        <FieldError message={errors.jumlahDewasa?.message} />
      </div>

      {/* Jumlah anak */}
      <div>
        <Label htmlFor="jumlahAnak" required>Jumlah Anak & Umur</Label>
        <input
          id="jumlahAnak"
          type="text"
          placeholder="Contoh: 2 anak (5 tahun & 8 tahun) — atau: 0 (tidak ada anak)"
          {...register("jumlahAnak")}
          className={inputClass(!!errors.jumlahAnak)}
        />
        <p className="flex items-center gap-1 text-xs text-charcoal-500 mt-1.5">
          <Info className="w-3 h-3 shrink-0" />
          Isi &quot;0&quot; jika tidak membawa anak
        </p>
        <FieldError message={errors.jumlahAnak?.message} />
      </div>

      {/* Kendaraan */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="jumlahMobil" required>Jumlah Mobil & Merk</Label>
          <input
            id="jumlahMobil"
            type="text"
            placeholder="Contoh: 1 Avanza, 1 Brio — atau: 0"
            {...register("jumlahMobil")}
            className={inputClass(!!errors.jumlahMobil)}
          />
          <p className="flex items-center gap-1 text-xs text-charcoal-500 mt-1.5">
            <Info className="w-3 h-3 shrink-0" />
            Tidak menerima mobil ceper, elf, hiace
          </p>
          <FieldError message={errors.jumlahMobil?.message} />
        </div>
        <div>
          <Label htmlFor="jumlahMotor" required>Jumlah Motor</Label>
          <input
            id="jumlahMotor"
            type="text"
            placeholder="Contoh: 2 — atau: 0"
            {...register("jumlahMotor")}
            className={inputClass(!!errors.jumlahMotor)}
          />
          <p className="flex items-center gap-1 text-xs text-charcoal-500 mt-1.5">
            <Info className="w-3 h-3 shrink-0" />
            Knalpot brong tidak diterima
          </p>
          <FieldError message={errors.jumlahMotor?.message} />
        </div>
      </div>

      {/* Transportasi */}
      <div>
        <Label htmlFor="transportasi" required>
          Transportasi Menuju Jogja (jika dari luar kota)
        </Label>
        <select
          id="transportasi"
          {...register("transportasi")}
          className={inputClass(!!errors.transportasi)}
        >
          <option value="">-- Pilih transportasi --</option>
          {transportOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <FieldError message={errors.transportasi?.message} />
      </div>

      {/* Consent */}
      <div
        className={cn(
          "flex items-start gap-3 p-4 rounded-xl border transition-colors",
          errors.setuju
            ? "border-red-300 bg-red-50"
            : "border-cream-300 bg-cream-50"
        )}
      >
        <input
          id="setuju"
          type="checkbox"
          {...register("setuju")}
          className="mt-0.5 w-4 h-4 rounded border-cream-400 text-warm-600 cursor-pointer"
        />
        <label htmlFor="setuju" className="text-sm text-charcoal-700 cursor-pointer leading-relaxed">
          Saya sudah membaca dan menyetujui seluruh ketentuan Devandra Homestay.
          Saya memahami bahwa reservasi{" "}
          <strong>tidak bisa diubah, tidak bisa reschedule</strong>, dan{" "}
          <strong>uang hangus jika cancel</strong> setelah transfer.
        </label>
      </div>
      <FieldError message={errors.setuju?.message} />

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] disabled:bg-charcoal-300 text-white font-bold py-4 px-6 rounded-xl text-base transition-all duration-200 hover:shadow-lg disabled:cursor-not-allowed"
      >
        <Send className="w-5 h-5" />
        {isSubmitting ? "Memproses..." : "Kirim via WhatsApp"}
      </button>

      <p className="text-center text-xs text-charcoal-500">
        Setelah klik kirim, Anda akan diarahkan ke WhatsApp dengan pesan
        reservasi yang sudah terisi otomatis.
      </p>
    </form>
  );
}
