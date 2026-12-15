// ==============================================================================
// CRUD MATA KULIAH KONVERSI — Role Koordinator
// Fakultas Ilmu Komputer UDINUS — Kampus Berdampak
// ==============================================================================
// Disimpan di localStorage (MATKUL_KONVERSI_STORAGE_KEY). Mata kuliah berstatus
// "aktif" otomatis menjadi pilihan mahasiswa pada menu Konversi SKS.

import {
  MATKUL_KONVERSI_STORAGE_KEY,
  DEFAULT_MATKUL_KONVERSI,
  SKS_MATKUL_MIN,
  SKS_MATKUL_MAX,
  type MatkulKonversi,
  type StatusMatkul,
} from "../../data/konversi/matkulKonversi";

interface FormMatkul {
  id: string;
  kode: string;
  nama: string;
  sks: string;
  status: StatusMatkul;
}

interface ErrorMatkul {
  kode: string;
  nama: string;
  sks: string;
}

const emptyForm = (): FormMatkul => ({ id: "", kode: "", nama: "", sks: "", status: "aktif" });
const emptyErrors = (): ErrorMatkul => ({ kode: "", nama: "", sks: "" });

function bacaMatkul(): MatkulKonversi[] {
  try {
    const raw = localStorage.getItem(MATKUL_KONVERSI_STORAGE_KEY);
    const data: unknown = raw ? JSON.parse(raw) : null;
    if (Array.isArray(data)) return data as MatkulKonversi[];
  } catch {
    /* data rusak → pakai data awal */
  }
  return DEFAULT_MATKUL_KONVERSI.map((m) => ({ ...m }));
}

function simpanMatkul(items: MatkulKonversi[]): void {
  localStorage.setItem(MATKUL_KONVERSI_STORAGE_KEY, JSON.stringify(items));
}

function toast(message: string, type: "success" | "error" | "info" = "success"): void {
  window.showAdminToast?.(message, type);
}

function refreshIcons(): void {
  window.setTimeout(() => window.lucide?.createIcons(), 0);
}

document.addEventListener("alpine:init", () => {
  Alpine.data("matkulKonversi", () => ({
    items: [] as MatkulKonversi[],
    searchQuery: "",
    statusFilter: "semua" as "semua" | StatusMatkul,
    formOpen: false,
    deleteTarget: null as MatkulKonversi | null,
    form: emptyForm(),
    errors: emptyErrors(),
    sksMin: SKS_MATKUL_MIN,
    sksMax: SKS_MATKUL_MAX,

    init() {
      this.items = bacaMatkul();
      refreshIcons();
    },

    get filtered(): MatkulKonversi[] {
      const q = this.searchQuery.trim().toLowerCase();
      return this.items.filter((m) => {
        const cocokCari = !q || m.kode.toLowerCase().includes(q) || m.nama.toLowerCase().includes(q);
        const cocokStatus = this.statusFilter === "semua" || m.status === this.statusFilter;
        return cocokCari && cocokStatus;
      });
    },

    get jumlahAktif(): number {
      return this.items.filter((m) => m.status === "aktif").length;
    },

    get isEdit(): boolean {
      return this.form.id !== "";
    },

    formatTanggal(iso: string): string {
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return iso;
      return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
    },

    bukaTambah() {
      this.form = emptyForm();
      this.errors = emptyErrors();
      this.formOpen = true;
      refreshIcons();
    },

    bukaEdit(m: MatkulKonversi) {
      this.form = { id: m.id, kode: m.kode, nama: m.nama, sks: String(m.sks), status: m.status };
      this.errors = emptyErrors();
      this.formOpen = true;
      refreshIcons();
    },

    tutupForm() {
      this.formOpen = false;
    },

    validasi(): boolean {
      const kode = this.form.kode.trim().toUpperCase();
      const sks = Number(this.form.sks);
      const duplikat = this.items.some((m) => m.kode.toUpperCase() === kode && m.id !== this.form.id);
      this.errors = {
        kode: !kode ? "Kode mata kuliah wajib diisi." : duplikat ? "Kode mata kuliah sudah terdaftar." : "",
        nama: this.form.nama.trim() ? "" : "Nama mata kuliah wajib diisi.",
        sks:
          Number.isInteger(sks) && sks >= this.sksMin && sks <= this.sksMax
            ? ""
            : `SKS harus bilangan bulat ${this.sksMin}–${this.sksMax}.`,
      };
      return !this.errors.kode && !this.errors.nama && !this.errors.sks;
    },

    simpan() {
      if (!this.validasi()) return;
      const data = {
        kode: this.form.kode.trim().toUpperCase(),
        nama: this.form.nama.trim(),
        sks: Number(this.form.sks),
        status: this.form.status,
        diperbarui: new Date().toISOString().slice(0, 10),
      };
      if (this.isEdit) {
        this.items = this.items.map((m) => (m.id === this.form.id ? { ...m, ...data } : m));
        toast("Mata kuliah berhasil diperbarui.");
      } else {
        this.items = [...this.items, { id: `mk-${Date.now()}`, ...data }];
        toast("Mata kuliah berhasil ditambahkan.");
      }
      simpanMatkul(this.items);
      this.formOpen = false;
      refreshIcons();
    },

    konfirmasiHapus(m: MatkulKonversi) {
      this.deleteTarget = m;
    },

    hapus() {
      if (!this.deleteTarget) return;
      const id = this.deleteTarget.id;
      this.items = this.items.filter((m) => m.id !== id);
      simpanMatkul(this.items);
      this.deleteTarget = null;
      toast("Mata kuliah berhasil dihapus.");
    },
  }));
});

export {};
