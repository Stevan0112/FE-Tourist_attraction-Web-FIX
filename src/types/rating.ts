export interface RatingSummary {
    id_tmpt_wst: number;
    nama_tempat: string;
    jumlah_review: number;
    avg_rating: number;
}

export interface RatingDetail {
    rating_id: number;
    nama_penilai: string;
    review: string;
    wahana: number;
    kebersihan: number;
    spot_foto: number;
    popularitas: number;
    date: string;
}

export interface Rating {
    rating_id:number;
    id_tmpt_wst:number;
    wahana:number;
    kebersihan:number;
    spot_foto:number;
    popularitas:number;
    review:string;
    nama_penilai:string;
    date:string;
    rata_rata:number;
}