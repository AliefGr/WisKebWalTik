// ── ApiDestinationMedia ─────────────────────────────────────────────────────
// Paket A: galeri — BE mengirim array (max 10). Tipe lama (1 object) masih
// diterima defensif di helper coverImage() untuk data cache lama.
export interface ApiDestinationMedia {
  url: string;
  imageId: string;
}

// ── ApiDestination ──────────────────────────────────────────────────────────
// Mirrors the Prisma Destination model returned by GET /api/destinations.
export interface ApiDestination {
  id: string;
  name: string;
  description: string;
  category:
    | "BEACH"
    | "NATURE"
    | "CULTURE"
    | "HISTORY"
    | "FAMILY"
    | "ADVENTURE";
  location: {
    address: string;
    city: string;
    state: string;
    coordinates: string;
  };
  facilities: string[];
  media: ApiDestinationMedia[];
  // Info operasional (opsional — kosong = selalu buka).
  openHours?: string | null;
  closedWeekdays?: number[];
  closedDates?: string[];
  validityDays?: number | null;
  tickets?: ApiTicket[];
  createdAt: string;
  updatedAt: string;
}

// Gambar sampul: foto pertama galeri. Terima bentuk lama (1 object) defensif
// untuk cache lama — hapus fallback ini setelah semua data termigrasi.
export function coverImage(destination: Pick<ApiDestination, "media">): string {
  const media = destination.media as ApiDestinationMedia[] | ApiDestinationMedia | undefined;
  if (Array.isArray(media)) return media[0]?.url ?? "";
  return media?.url ?? "";
}

// ── ApiTicket ───────────────────────────────────────────────────────────────
// Mirrors the Prisma Ticket model returned by GET /api/destinations/:id/tickets.
export type TicketCategory =
  | "ENTRY_ADULT"
  | "ENTRY_CHILD"
  | "ENTRY_FOREIGN"
  | "ENTRY_FREE"
  | "PARKING_MOTOR"
  | "PARKING_CAR"
  | "OTHER";

// Satu kategori = satu produk di UI. Label diambil dari kategori (bukan nama
// record), karena nama tiket bisa berubah-ubah akibat data lama/test.
export const CATEGORY_LABELS: Record<TicketCategory, string> = {
  ENTRY_ADULT: "Dewasa",
  ENTRY_CHILD: "Anak",
  ENTRY_FOREIGN: "Wisatawan Asing",
  ENTRY_FREE: "Masuk Gratis",
  PARKING_MOTOR: "Parkir Motor",
  PARKING_CAR: "Parkir Mobil",
  OTHER: "Lainnya",
};

// Urutan tampil katalog: tiket masuk dulu, parkir/info di akhir.
export const CATEGORY_ORDER: TicketCategory[] = [
  "ENTRY_ADULT",
  "ENTRY_CHILD",
  "ENTRY_FOREIGN",
  "ENTRY_FREE",
  "PARKING_MOTOR",
  "PARKING_CAR",
  "OTHER",
];

export const categoryRank = (category?: TicketCategory): number => {
  const i = CATEGORY_ORDER.indexOf(category ?? "ENTRY_ADULT");
  return i === -1 ? CATEGORY_ORDER.length : i;
};

export const ticketLabel = (t: Pick<ApiTicket, "category" | "name">): string =>
  (t.category && CATEGORY_LABELS[t.category]) || t.name;

export interface ApiTicket {
  id: string;
  name: string;
  description?: string;
  price: number;
  quota?: number;
  active: boolean;
  destinationId: string;
  // Katalog (lihat server/docs/KATALOG-TIKET.md): grouping + info-only parkir.
  category?: TicketCategory;
  purchasable?: boolean;
  createdAt: string;
  updatedAt: string;
}

// ── Destination with nested tickets (used on detail page) ──────────────────
export interface ApiDestinationDetail extends ApiDestination {
  tickets?: ApiTicket[];
}
