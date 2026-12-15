// src/data/admin/data-mahasiswa.ts
// Data Mahasiswa Kampus Berdampak (role Koordinator).
// Kolom "Bimbingan" dihitung dari data yang sudah ada:
//   - minggu kegiatan  → logbook-kegiatan.ts (mingguAktif)
//   - jumlah bimbingan → logbook-bimbingan.ts (jumlah pertemuan unik)

import { logbookKegiatanList } from "./logbook-kegiatan";
import { logbookBimbinganList } from "./logbook-bimbingan";

interface MahasiswaDasar {
  nama: string;
  nim: string;
  email: string;
  telepon: string;
  dosen: string;
  kodePeriode: string;
  tahunAjaran: string;
  skema: string;
  /** Metrik akademik (selaras Detail Pelamar: IPK, SKS Lulus, Semester). */
  ipk: number;
  sksLulus: number;
  semester: number;
}

export interface DataMahasiswaKB extends MahasiswaDasar {
  no: number;
  prodi: string;
  /** Tempat magang / mitra penyelenggara (dari Logbook Kegiatan). */
  mitra: string;
  program: string;
  mingguKegiatan: number;
  jumlahBimbingan: number;
  targetBimbingan: number;
}

const dataDasar: MahasiswaDasar[] = [
  { nama: "Faisal Rahman", nim: "A11.2022.13901", email: "faisal.rahman@mhs.dinus.ac.id", telepon: "081234567890", dosen: "Dr. M. Arief Soeleman, M.Kom", kodePeriode: "20261", tahunAjaran: "2026/2027", skema: "KB Bengkel Koding", ipk: 3.68, sksLulus: 112, semester: 7 },
  { nama: "Nabila Zahra Putri", nim: "A12.2022.09842", email: "nabila.zahra@mhs.dinus.ac.id", telepon: "082198765432", dosen: "Christy Atika Sari, M.Kom", kodePeriode: "20261", tahunAjaran: "2026/2027", skema: "Studi Independen", ipk: 3.74, sksLulus: 110, semester: 7 },
  { nama: "Rizky Aditya Pratama", nim: "A11.2022.14012", email: "rizky.aditya@mhs.dinus.ac.id", telepon: "085712349876", dosen: "Eko Hari Rachmawanto, M.Kom", kodePeriode: "20261", tahunAjaran: "2026/2027", skema: "Riset bersama Bidang Kajian", ipk: 3.52, sksLulus: 108, semester: 7 },
  { nama: "Dewi Lestari Kusuma", nim: "A14.2022.03211", email: "dewi.lestari@mhs.dinus.ac.id", telepon: "087834561234", dosen: "Ajib Susanto, M.Kom", kodePeriode: "20261", tahunAjaran: "2026/2027", skema: "PPKOrmawa", ipk: 3.61, sksLulus: 106, semester: 7 },
  { nama: "Budi Santoso", nim: "A11.2022.14150", email: "budi.santoso@mhs.dinus.ac.id", telepon: "081399887766", dosen: "-", kodePeriode: "20261", tahunAjaran: "2026/2027", skema: "Belum Ada", ipk: 3.24, sksLulus: 98, semester: 7 },
  { nama: "Annisa Tri Rahayu", nim: "A11.2022.14201", email: "annisa.tri@mhs.dinus.ac.id", telepon: "081223344556", dosen: "Dr. Muljono, S.Si, M.Kom", kodePeriode: "20261", tahunAjaran: "2026/2027", skema: "Joint Project", ipk: 3.81, sksLulus: 114, semester: 7 },
  { nama: "Dimas Bagus Setiawan", nim: "A12.2022.09915", email: "dimas.bagus@mhs.dinus.ac.id", telepon: "085611223344", dosen: "Affandy, Ph.D", kodePeriode: "20261", tahunAjaran: "2026/2027", skema: "Industrial Visit ke Luar Negri", ipk: 3.47, sksLulus: 104, semester: 7 },
  { nama: "Siti Aminah", nim: "A12.2022.09911", email: "siti.aminah@mhs.dinus.ac.id", telepon: "081299001122", dosen: "Eko Hari Rachmawanto, M.Kom", kodePeriode: "20261", tahunAjaran: "2026/2027", skema: "Kuliah Kerja Usaha", ipk: 3.56, sksLulus: 106, semester: 7 },
  { nama: "Bagas Prasetyo", nim: "A11.2022.14105", email: "bagas.prasetyo@mhs.dinus.ac.id", telepon: "081344556677", dosen: "Dr. M. Arief Soeleman, M.Kom", kodePeriode: "20261", tahunAjaran: "2026/2027", skema: "Magang Kuliah Kerja Industri (KKI)", ipk: 3.66, sksLulus: 112, semester: 7 },
  { nama: "Hendra Wijaya", nim: "A11.2022.14220", email: "hendra.wijaya@mhs.dinus.ac.id", telepon: "081566778899", dosen: "Dr. Ricardus Anggi, M.Kom", kodePeriode: "20261", tahunAjaran: "2026/2027", skema: "Magang Berdampak di Sekolah", ipk: 3.39, sksLulus: 102, semester: 7 },
  { nama: "Putra Mahendra", nim: "A11.2022.14308", email: "putra.mahendra@mhs.dinus.ac.id", telepon: "081788990011", dosen: "Affandy, Ph.D", kodePeriode: "20261", tahunAjaran: "2026/2027", skema: "Student Mobility ke UGM", ipk: 3.77, sksLulus: 110, semester: 7 },
];

/** Jumlah pertemuan bimbingan unik per NIM (satu pertemuan bisa punya beberapa entri). */
function hitungBimbingan(nim: string): { jumlah: number; target: number } {
  for (const dosen of logbookBimbinganList) {
    const mhs = dosen.mahasiswa.find((m) => m.nim === nim);
    if (mhs) {
      const pertemuan = new Set(mhs.entries.map((e) => e.pertemuan));
      return { jumlah: pertemuan.size, target: mhs.targetBimbingan };
    }
  }
  return { jumlah: 0, target: 5 };
}

export const dataMahasiswaKB: DataMahasiswaKB[] = dataDasar.map((m, i) => {
  const logbook = logbookKegiatanList.find((l) => l.nim === m.nim);
  const bimbingan = hitungBimbingan(m.nim);
  return {
    ...m,
    no: i + 1,
    prodi: logbook?.prodi || "-",
    mitra: logbook?.mitra || "-",
    program: logbook?.program || "-",
    mingguKegiatan: logbook?.mingguAktif ?? 0,
    jumlahBimbingan: bimbingan.jumlah,
    targetBimbingan: bimbingan.target,
  };
});
