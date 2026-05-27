import { z } from "zod";

export const reservationSchema = z
  .object({
    nama: z.string().min(2, "Nama minimal 2 karakter"),
    kotaAsal: z.string().min(2, "Kota asal wajib diisi"),
    tanggalCheckin: z.string().min(1, "Tanggal check in wajib diisi"),
    jamCheckin: z.string().min(1, "Jam check in wajib diisi"),
    tanggalCheckout: z.string().min(1, "Tanggal check out wajib diisi"),
    jamCheckout: z.string().min(1, "Jam check out wajib diisi"),
    jumlahTipeKamar: z.string().min(1, "Jumlah & tipe kamar wajib diisi"),
    jumlahDewasa: z
      .string()
      .min(1, "Jumlah dewasa wajib diisi")
      .refine((val) => parseInt(val) > 0, "Minimal 1 orang dewasa"),
    jumlahAnak: z.string().min(1, "Wajib diisi (isi 0 jika tidak ada anak)"),
    jumlahMobil: z.string().min(1, "Wajib diisi (isi 0 jika tidak bawa mobil)"),
    jumlahMotor: z.string().min(1, "Wajib diisi (isi 0 jika tidak bawa motor)"),
    transportasi: z.string().min(1, "Transportasi wajib diisi"),
    setuju: z.boolean().refine((val) => val === true, {
      message: "Anda harus menyetujui ketentuan reservasi",
    }),
  })
  .refine(
    (data) => {
      if (!data.tanggalCheckin || !data.tanggalCheckout) return true;
      return (
        new Date(data.tanggalCheckout) >= new Date(data.tanggalCheckin)
      );
    },
    {
      message: "Tanggal checkout tidak boleh sebelum tanggal checkin",
      path: ["tanggalCheckout"],
    }
  )
  .refine(
    (data) => {
      if (!data.jamCheckin) return true;
      const [h] = data.jamCheckin.split(":").map(Number);
      return h >= 13;
    },
    {
      message: "Check in hanya bisa SETELAH jam 13:00 WIB",
      path: ["jamCheckin"],
    }
  )
  .refine(
    (data) => {
      if (!data.jamCheckout) return true;
      const [h, m] = data.jamCheckout.split(":").map(Number);
      return h < 11 || (h === 11 && m === 0);
    },
    {
      message: "Check out harus SEBELUM atau tepat jam 11:00 WIB",
      path: ["jamCheckout"],
    }
  );

export type ReservationFormData = z.infer<typeof reservationSchema>;
