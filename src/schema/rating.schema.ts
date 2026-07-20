import { z } from "zod";

export const ratingSchema = z.object({
    nama_penilai: z.string().min(3, "Minimal 3 karakter"),
    wahana: z.number(),
    kebersihan: z.number(),
    spot_foto: z.number(),
    popularitas: z.number(),
    review: z.string().optional(),
});

export type RatingFormData = z.infer<typeof ratingSchema>;