export interface Wisata {
    id_tmpt_wst: number;
    nama_tempat: string;
    kategori: "Alam" | "Budaya" | "Religi" | "Edukasi" | "Rekreasi";
    biaya: number;
    deskripsi: string;
    gambar: string;
    avg_rating: number;
    jumlah_review: number;
}