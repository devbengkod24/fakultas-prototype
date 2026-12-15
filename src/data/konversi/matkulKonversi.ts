// src/data/konversi/matkulKonversi.ts
// Daftar Mata Kuliah Konversi yang dikelola Koordinator (CRUD) dan dipilih mahasiswa
// pada alur Konversi SKS. Prototipe tanpa backend → disimpan di localStorage.
import { katalogMatkul } from "../mahasiswa/konversiData";

export const MATKUL_KONVERSI_STORAGE_KEY = "mbkm-konversi-matkul";

/** Batas bobot SKS per mata kuliah. */
export const SKS_MATKUL_MIN = 1;
export const SKS_MATKUL_MAX = 6;

export type StatusMatkul = "aktif" | "nonaktif";

export interface MatkulKonversi {
  id: string;
  kode: string;
  nama: string;
  sks: number;
  status: StatusMatkul;
  diperbarui: string;
}

/** Bobot SKS data awal (contoh), dipetakan per kode katalog yang sudah ada. */
const sksAwal: Record<string, number> = {
  "A11.54101": 3,
  "A11.54102": 3,
  "A11.54602": 3,
  "A11.54201": 3,
  "A11.54202": 3,
  "A11.54301": 3,
  "A11.54603": 2,
  "A11.54604": 2,
  "A11.54605": 2,
  "A11.54601": 4,
};

/** Data awal: katalog matkul yang sebelumnya tertulis statis di alur Konversi mahasiswa. */
export const DEFAULT_MATKUL_KONVERSI: MatkulKonversi[] = katalogMatkul.map((m, i) => ({
  id: `mk-${i + 1}`,
  kode: m.kode,
  nama: m.nama,
  sks: sksAwal[m.kode] ?? 3,
  status: "aktif",
  diperbarui: "2026-12-01",
}));

/**
 * Nilai lama mahasiswa (contoh transkrip) per kode matkul. Matkul baru yang ditambahkan
 * Koordinator dianggap belum pernah diambil (null).
 */
export const NILAI_LAMA_TRANSKRIP: Record<string, string | null> = Object.fromEntries(
  katalogMatkul.map((m) => [m.kode, m.nilaiLama]),
);
