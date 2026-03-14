// Base Udang (Shrimp) entity from API
export interface Udang {
  id: number;
  nama_latin: string;
  nama_lokal: string;
  nama_indonesia?: string;
  foto?: string;
  deskripsi: string;
  habitat: 'Air Tawar' | 'Air Laut' | 'Payau';
  persebaran: string;
  ciri_fisik?: string;
  nilai_ekonomis?: string;
  warna?: string;
  ukuran?: string;
  rostrum?: string;
  pola?: string;
  tekstur_cangkang?: string;
}

// Result from the identification API
export interface HasilDeteksi {
  spesies: Udang;
  confidence: number; // 0-100
  keterangan?: string;
}

export interface HasilIdentifikasi {
  hasil: HasilDeteksi[];
  pesan?: string;
}

// Form input for identification
export interface FormInput {
  habitat: string;
  warna_tubuh: string;
  ukuran_tubuh: string;
  bentuk_rostrum: string;
  pola_tubuh: string;
  tekstur_cangkang: string;
}

// API Error
export interface ApiError {
  message: string;
  status?: number;
}
