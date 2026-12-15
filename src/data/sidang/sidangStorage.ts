// src/data/sidang/sidangStorage.ts
// Kunci localStorage & tipe data bersama untuk modul Sidang (Mahasiswa ↔ Koordinator).
// Prototipe tidak memiliki backend, sehingga persistensi data memakai localStorage browser.

export const SIDANG_STORAGE_KEYS = {
  /** Dokumen Persyaratan Sidang milik mahasiswa. */
  dokumen: "mbkm-sidang-dokumen",
  /** Laporan Final (hasil revisi + ttd mitra) milik mahasiswa. */
  laporanFinal: "mbkm-sidang-laporan-final",
  /** Daftar Tata Tertib Sidang yang dikelola Koordinator. */
  tataTertib: "mbkm-sidang-tata-tertib",
} as const;

/** Batas Nilai Penyelia mengikuti skala nilai sidang yang sudah berlaku (0–100). */
export const NILAI_PENYELIA_MIN = 0;
export const NILAI_PENYELIA_MAX = 100;

export type StatusTataTertib = "published" | "draft";

export interface TataTertibSidang {
  id: string;
  judul: string;
  isi: string;
  status: StatusTataTertib;
  diperbarui: string;
}

/**
 * Data awal Tata Tertib (diambil dari ketentuan yang sebelumnya ditulis statis
 * di modal mahasiswa), dipakai saat localStorage masih kosong.
 */
export const DEFAULT_TATA_TERTIB: TataTertibSidang[] = [
  {
    id: "tt-1",
    judul: "Kehadiran",
    isi: "Bergabung ke Google Meet 10 menit sebelum jadwal dimulai.",
    status: "published",
    diperbarui: "2026-12-01",
  },
  {
    id: "tt-2",
    judul: "Perangkat & Koneksi",
    isi: "Pastikan koneksi internet stabil dan kamera aktif selama sidang.",
    status: "published",
    diperbarui: "2026-12-01",
  },
  {
    id: "tt-3",
    judul: "Materi Presentasi",
    isi: "Menyiapkan materi presentasi maksimal 15 slide ringkas.",
    status: "published",
    diperbarui: "2026-12-01",
  },
  {
    id: "tt-4",
    judul: "Laporan",
    isi: "Laporan telah diverifikasi oleh Dosen Pembimbing.",
    status: "published",
    diperbarui: "2026-12-01",
  },
];
