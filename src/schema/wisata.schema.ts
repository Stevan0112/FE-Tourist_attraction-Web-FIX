import { z } from "zod";

export const wisataSchema = z.object({
    nama_tempat: z.string().min(3, "Nama minimal 3 karakter"),

    kategori: z.enum([
        "Alam",
        "Budaya",
        "Religi",
        "Edukasi",
        "Rekreasi",
    ]),

    biaya: z.number().min(0, "Biaya tidak boleh kurang dari 0"),

    deskripsi: z.string().min(5, "Deskripsi minimal 5 karakter"),

    gambar: z.string().url("URL gambar tidak valid"),
});

export type WisataFormData = z.infer<typeof wisataSchema>;