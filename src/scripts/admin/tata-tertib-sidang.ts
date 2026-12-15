// ==============================================================================
// CRUD TATA TERTIB SIDANG — Role Koordinator
// Fakultas Ilmu Komputer UDINUS — MBKM
// ==============================================================================
// Data disimpan di localStorage (kunci bersama SIDANG_STORAGE_KEYS.tataTertib)
// sehingga tata tertib yang dipublikasikan langsung terbaca di menu Sidang mahasiswa.

import {
  SIDANG_STORAGE_KEYS,
  DEFAULT_TATA_TERTIB,
  type StatusTataTertib,
  type TataTertibSidang,
} from "../../data/sidang/sidangStorage";

interface FormTataTertib {
  id: string;
  judul: string;
  isi: string;
  status: StatusTataTertib;
}

const emptyForm = (): FormTataTertib => ({ id: "", judul: "", isi: "", status: "published" });

function bacaTataTertib(): TataTertibSidang[] {
  try {
    const raw = localStorage.getItem(SIDANG_STORAGE_KEYS.tataTertib);
    const data: unknown = raw ? JSON.parse(raw) : null;
    if (Array.isArray(data)) return data as TataTertibSidang[];
  } catch {
    /* data rusak → pakai data awal */
  }
  return DEFAULT_TATA_TERTIB.map((i) => ({ ...i }));
}

function simpanTataTertib(items: TataTertibSidang[]): void {
  localStorage.setItem(SIDANG_STORAGE_KEYS.tataTertib, JSON.stringify(items));
}

function toast(message: string, type: "success" | "error" | "info" = "success"): void {
  window.showAdminToast?.(message, type);
}

/** Render ulang ikon Lucide setelah Alpine memperbarui DOM. */
function refreshIcons(): void {
  window.setTimeout(() => window.lucide?.createIcons(), 0);
}

function tanggalHariIni(): string {
  return new Date().toISOString().slice(0, 10);
}

document.addEventListener("alpine:init", () => {
  Alpine.data("tataTertibSidang", () => ({
    items: [] as TataTertibSidang[],
    searchQuery: "",
    formOpen: false,
    deleteTarget: null as TataTertibSidang | null,
    form: emptyForm(),
    errors: { judul: "", isi: "" },

    init() {
      this.items = bacaTataTertib();
      refreshIcons();
    },

    get filtered(): TataTertibSidang[] {
      const q = this.searchQuery.trim().toLowerCase();
      if (!q) return this.items;
      return this.items.filter(
        (i) => i.judul.toLowerCase().includes(q) || i.isi.toLowerCase().includes(q),
      );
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
      this.errors = { judul: "", isi: "" };
      this.formOpen = true;
      refreshIcons();
    },

    bukaEdit(item: TataTertibSidang) {
      this.form = { id: item.id, judul: item.judul, isi: item.isi, status: item.status };
      this.errors = { judul: "", isi: "" };
      this.formOpen = true;
      refreshIcons();
    },

    tutupForm() {
      this.formOpen = false;
    },

    validasi(): boolean {
      this.errors = {
        judul: this.form.judul.trim() ? "" : "Judul tata tertib wajib diisi.",
        isi: this.form.isi.trim() ? "" : "Isi tata tertib wajib diisi.",
      };
      return !this.errors.judul && !this.errors.isi;
    },

    simpan() {
      if (!this.validasi()) return;
      const data = {
        judul: this.form.judul.trim(),
        isi: this.form.isi.trim(),
        status: this.form.status,
        diperbarui: tanggalHariIni(),
      };
      if (this.isEdit) {
        this.items = this.items.map((i) => (i.id === this.form.id ? { ...i, ...data } : i));
        toast("Tata tertib berhasil diperbarui.");
      } else {
        this.items = [...this.items, { id: `tt-${Date.now()}`, ...data }];
        toast("Tata tertib berhasil ditambahkan.");
      }
      simpanTataTertib(this.items);
      this.formOpen = false;
      refreshIcons();
    },

    konfirmasiHapus(item: TataTertibSidang) {
      this.deleteTarget = item;
    },

    hapus() {
      if (!this.deleteTarget) return;
      const id = this.deleteTarget.id;
      this.items = this.items.filter((i) => i.id !== id);
      simpanTataTertib(this.items);
      this.deleteTarget = null;
      toast("Tata tertib berhasil dihapus.");
    },
  }));
});

export {};
