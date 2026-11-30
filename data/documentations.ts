
import type { Documentation } from "@/types/documentation";

type DocumentationSeed = Omit<
  Documentation,
  "id" | "createdAt" | "updatedAt"
>;

const documentationSeeds: DocumentationSeed[] = [
  {
    code: "DOC001",
    title: "Dokumentasi Server Utama",
    category: "server",
    description:
      "Dokumentasi informasi dan pengelolaan server utama yang digunakan untuk kebutuhan operasional kantor cabang.",
    branchId: "br001",
    deviceId: "inv001",
    documentDate: "2026-01-10",
    author: "Admin Infrastruktur",
    status: "published",
  },
  {
    code: "DOC002",
    title: "Konfigurasi Core Switch",
    category: "configuration",
    description:
      "Dokumentasi konfigurasi dasar core switch dan pengaturan distribusi jaringan internal.",
    branchId: "br001",
    deviceId: "inv002",
    documentDate: "2026-01-12",
    author: "Network Administrator",
    status: "published",
  },
  {
    code: "DOC003",
    title: "Konfigurasi Router Utama",
    category: "network",
    description:
      "Dokumentasi konfigurasi router utama yang mencakup pengaturan konektivitas dan routing jaringan.",
    branchId: "br001",
    deviceId: "inv003",
    documentDate: "2026-01-15",
    author: "Network Administrator",
    status: "draft",
  },
  {
    code: "DOC004",
    title: "Dokumentasi Firewall Gateway",
    category: "security",
    description:
      "Dokumentasi perangkat firewall gateway dan informasi pengamanan jaringan kantor cabang.",
    branchId: "br001",
    deviceId: "inv004",
    documentDate: "2026-01-18",
    author: "Security Administrator",
    status: "published",
  },
  {
    code: "DOC005",
    title: "Topologi Jaringan KC Medan Pusat",
    category: "topology",
    description:
      "Dokumentasi gambaran hubungan perangkat jaringan dan struktur konektivitas infrastruktur kantor cabang.",
    branchId: "br001",
    documentDate: "2026-01-20",
    author: "Network Administrator",
    status: "published",
  },
  {
    code: "DOC006",
    title: "Dokumentasi Server Aplikasi",
    category: "server",
    description:
      "Dokumentasi server aplikasi yang digunakan untuk mendukung kebutuhan sistem operasional cabang.",
    branchId: "br002",
    deviceId: "inv011",
    documentDate: "2026-02-02",
    author: "Admin Infrastruktur",
    status: "published",
  },
  {
    code: "DOC007",
    title: "Pemeliharaan Router Cabang",
    category: "maintenance",
    description:
      "Catatan pemeriksaan dan pemeliharaan perangkat router untuk memastikan konektivitas jaringan berjalan dengan baik.",
    branchId: "br003",
    deviceId: "inv012",
    documentDate: "2026-02-05",
    author: "Network Administrator",
    status: "draft",
  },
  {
    code: "DOC008",
    title: "Konfigurasi Access Point",
    category: "configuration",
    description:
      "Dokumentasi pengaturan perangkat access point dan konfigurasi jaringan nirkabel kantor.",
    branchId: "br004",
    deviceId: "inv014",
    documentDate: "2026-02-08",
    author: "IT Support",
    status: "published",
  },
  {
    code: "DOC009",
    title: "Dokumentasi UPS Jaringan",
    category: "server",
    description:
      "Dokumentasi perangkat UPS yang digunakan sebagai sumber daya cadangan untuk perangkat jaringan.",
    branchId: "br005",
    deviceId: "inv016",
    documentDate: "2026-02-10",
    author: "IT Support",
    status: "archived",
  },
  {
    code: "DOC010",
    title: "Keamanan Infrastruktur Cabang",
    category: "security",
    description:
      "Dokumentasi informasi keamanan infrastruktur jaringan dan perangkat firewall pada kantor cabang.",
    branchId: "br006",
    deviceId: "inv017",
    documentDate: "2026-02-12",
    author: "Security Administrator",
    status: "draft",
  },
  {
    code: "DOC011",
    title: "Dokumentasi Perangkat Operasional",
    category: "general",
    description:
      "Dokumentasi umum perangkat teknologi informasi yang digunakan untuk mendukung aktivitas operasional kantor.",
    branchId: "br007",
    deviceId: "inv018",
    documentDate: "2026-02-15",
    author: "IT Support",
    status: "published",
  },
  {
    code: "DOC012",
    title: "Infrastruktur Jaringan Kantor",
    category: "network",
    description:
      "Dokumentasi umum infrastruktur jaringan dan perangkat pendukung konektivitas kantor cabang.",
    branchId: "br008",
    documentDate: "2026-02-18",
    author: "Network Administrator",
    status: "draft",
  },
  {
    code: "DOC013",
    title: "Topologi Jaringan KC Binjai Kota",
    category: "topology",
    description:
      "Dokumentasi struktur topologi jaringan dan hubungan antarperangkat infrastruktur kantor cabang.",
    branchId: "br016",
    deviceId: "inv020",
    documentDate: "2026-02-20",
    author: "Network Administrator",
    status: "published",
  },
  {
    code: "DOC014",
    title: "Dokumentasi Server Cabang",
    category: "server",
    description:
      "Dokumentasi informasi perangkat server yang digunakan untuk mendukung operasional kantor cabang.",
    branchId: "br023",
    deviceId: "inv026",
    documentDate: "2026-02-22",
    author: "Admin Infrastruktur",
    status: "archived",
  },
  {
    code: "DOC015",
    title: "Dokumentasi Infrastruktur Umum",
    category: "general",
    description:
      "Dokumentasi informasi umum infrastruktur teknologi informasi dan fasilitas pendukung pada kantor cabang.",
    branchId: "br048",
    documentDate: "2026-02-25",
    author: "Admin Infrastruktur",
    status: "published",
  },
];

export const dummyDocumentations: Documentation[] =
  documentationSeeds.map((documentation, index) => {
    const date = `2026-03-${String(index + 1).padStart(2, "0")}`;

    return {
      ...documentation,
      id: documentation.code.toLowerCase(),
      createdAt: date,
      updatedAt: date,
    };
  });
