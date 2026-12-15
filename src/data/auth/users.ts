export interface UserAccount {
  name: string;
  email: string;
  password: string;
  role: "admin" | "kontributor" | "contributor" | "dosen" | "mahasiswa";
  roleName: string;
  identifier: string;
  avatar: string;
  redirectUrl: string;
  description: string;
}

export const DEMO_ACCOUNTS: UserAccount[] = [
  {
    name: "Nurul Anisa Sri Winarsih, S.Kom, M.Cs",
    email: "admin@dinus.ac.id",
    password: "password",
    role: "admin",
    roleName: "Koordinator Kampus Berdampak / Admin",
    identifier: "0686.11.2012.441",
    avatar: "NA",
    redirectUrl: "/koordinator/dashboard",
    description: "Akses penuh kelola kontributor, validasi SuReKom, seleksi, konversi SKS, dan monitoring mahasiswa."
  },
  {
    name: "Dr. Ricardus Anggi, M.Kom.",
    email: "kontributor@dinus.ac.id",
    password: "password",
    role: "contributor",
    roleName: "Kontributor Industri",
    identifier: "0686.11.2001.289",
    avatar: "RA",
    redirectUrl: "/contributor/dashboard",
    description: "Kelola program industri, seleksi pendaftar, direct assign, dan bimbingan anggota binaan."
  },
  {
    name: "Dr. Muljono, S.Si, M.Kom",
    email: "dosen_a11@dev",
    password: "buildingcodeforthefuture",
    role: "dosen",
    roleName: "Dosen Pembimbing",
    identifier: "0686.11.1993.102",
    avatar: "MJ",
    redirectUrl: "/dosen/dashboard",
    description: "Monitoring mahasiswa binaan, review dan ACC logbook mingguan, validasi laporan akhir, dan penilaian sidang."
  },
  {
    name: "Ahmad Rizky Pratama",
    email: "mahasiswa@dinus.ac.id",
    password: "password",
    role: "mahasiswa",
    roleName: "Mahasiswa Kampus Berdampak",
    identifier: "A11.2021.13782",
    avatar: "AR",
    redirectUrl: "/mahasiswa/dashboard",
    description: "Pendaftaran program Kampus Berdampak, cek status pengajuan, dan logbook kegiatan."
  }
];
