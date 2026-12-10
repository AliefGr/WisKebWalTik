import { useMemo, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  CalendarDays,
  Camera,
  Car,
  CheckCircle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Heart,
  Image as ImageIcon,
  Landmark,
  MapPin,
  Maximize2,
  Mountain,
  Plane,
  ShowerHead,
  Star,
  Ticket,
  TrainFront,
  Umbrella,
  Users,
  UtensilsCrossed,
  X,
  XCircle,
} from "lucide-react";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Modal from "../../components/ui/Modal";
import DetailSectionHead from "../../components/tickets/DetailSectionHead";
import { ReviewCard, ReviewRow } from "../../components/tickets/ReviewCard";
import DestMiniCard from "../../components/tickets/DestMiniCard";
import TicketCalendar from "../../components/tickets/TicketCalendar";
import { useDestinationById, useTicketsByDestinations } from "../../hooks/useDestinations";
import { useCartStore } from "../../store/cart.store";
import { dayInfo, formatIDR, todayISO } from "../../lib/format";
import type { ApiTicket, TicketCategory } from "../../types/destination";
import { categoryRank, coverImage, ticketLabel } from "../../types/destination";
import { GALLERY, REVIEWS } from "../../data/prambanan";
import { DESTINATIONS } from "../../data/destinations";

const isEntry = (t: ApiTicket) => (t.category ?? "ENTRY_ADULT").startsWith("ENTRY");

const DAY_NAMES = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

function MiniMap({ className, title }: { className?: string; title: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[10px] border border-line bg-[#E9EFE4] ${className ?? ""}`}>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1200 260" preserveAspectRatio="none" aria-hidden="true">
        <rect width="1200" height="260" fill="#E9EFE4" />
        <path d="M0 200 C 240 170, 480 230, 720 200 S 1040 160, 1200 190 L 1200 260 L 0 260 Z" fill="#CFE0EE" />
        <circle cx="300" cy="80" r="60" fill="#DBE9CF" />
        <circle cx="860" cy="70" r="80" fill="#DBE9CF" />
        <path d="M-20 120 C 240 90, 520 150, 780 110 S 1080 60, 1220 110" stroke="#ffffff" strokeWidth="10" fill="none" />
        <path d="M420 -20 C 440 80, 400 170, 450 280" stroke="#ffffff" strokeWidth="7" fill="none" />
        <path d="M760 -20 C 740 90, 800 180, 770 280" stroke="#ffffff" strokeWidth="7" fill="none" />
      </svg>
      <span className="animate-pin absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
        <MapPin size={28} strokeWidth={1.6} className="text-accent-500" fill="#D33534" stroke="#ffffff" />
      </span>
      <span className="absolute left-1/2 top-1/2 ml-3.5 -translate-y-full whitespace-nowrap text-[10.5px] font-bold text-ink">
        {title}
      </span>
    </div>
  );
}

const RATING_BARS = [
  { stars: 5, w: "85%" },
  { stars: 4, w: "10%" },
  { stars: 3, w: "3%" },
  { stars: 2, w: "1%" },
  { stars: 1, w: "1%" },
];

const FACILITIES_ICONS = [
  { icon: Car, t: "Area Parkir" },
  { icon: ShowerHead, t: "Toilet" },
  { icon: UtensilsCrossed, t: "Warung Makan" },
  { icon: Landmark, t: "Mushola" },
  { icon: Camera, t: "Spot Foto" },
  { icon: Umbrella, t: "Penyewaan Payung" },
];

// ── TicketRow Component ──────────────────────────────────────────────────────
function TicketRow({
  ticket,
  qty,
  onQty,
}: {
  ticket: ApiTicket;
  qty: number;
  onQty: (qty: number) => void;
}) {
  const maxQuota = ticket.quota ?? Number.MAX_SAFE_INTEGER;
  const soldOut = ticket.quota === 0;

  return (
    <div className="rounded-[16px] border border-line bg-white p-5 shadow-sm transition-all hover:border-brand-200 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-display text-[15px] font-bold text-ink">{ticketLabel(ticket)}</h3>
            {ticket.category === "ENTRY_FOREIGN" && (
              <span className="rounded-full bg-purple-50 px-2 py-0.5 text-[10px] font-bold text-purple-700 border border-purple-200">
                Perlu Kode Negara
              </span>
            )}
          </div>
          {ticket.description && (
            <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
              {ticket.description}
            </p>
          )}
        </div>

        <span
          className={`flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
            !ticket.active
              ? "bg-red-50 text-red-500 border border-red-200"
              : soldOut
              ? "bg-red-50 text-red-500 border border-red-200"
              : ticket.price === 0
              ? "bg-teal-50 text-teal-700 border border-teal-200"
              : "bg-emerald-50 text-emerald-700 border border-emerald-200"
          }`}
        >
          {!ticket.active || soldOut ? <XCircle size={12} /> : <CheckCircle size={12} />}
          {!ticket.active ? "Nonaktif" : soldOut ? "Habis" : ticket.price === 0 ? "Gratis" : "Tersedia"}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-3">
        <div>
          <span className="text-[10.5px] text-muted block">Harga per orang</span>
          <p className="font-display text-[18px] font-extrabold tracking-tight text-brand-700">
            {ticket.price === 0 ? "Gratis" : formatIDR(ticket.price)}
          </p>
        </div>

        {ticket.active && !soldOut ? (
          <div className="flex items-center gap-3">
            {ticket.quota != null && (
              <span className="text-[11px] text-muted hidden sm:inline">
                Sisa kuota: <strong>{ticket.quota}</strong>
              </span>
            )}
            <div className="flex items-center gap-2 rounded-full border border-line bg-page p-1">
              <button
                type="button"
                aria-label={`Kurangi ${ticket.name}`}
                onClick={() => onQty(Math.max(0, qty - 1))}
                className="grid h-7 w-7 place-items-center rounded-full bg-white text-[14px] font-bold text-ink shadow-sm hover:bg-neutral-100 disabled:opacity-40"
                disabled={qty === 0}
              >
                -
              </button>
              <span className="min-w-6 text-center text-[13.5px] font-bold text-ink">{qty}</span>
              <button
                type="button"
                aria-label={`Tambah ${ticket.name}`}
                disabled={qty >= Math.min(maxQuota, 100)}
                onClick={() => onQty(Math.min(Math.min(maxQuota, 100), qty + 1))}
                className="grid h-7 w-7 place-items-center rounded-full bg-white text-[14px] font-bold text-ink shadow-sm hover:bg-neutral-100 disabled:opacity-40"
              >
                +
              </button>
            </div>
          </div>
        ) : (
          <span className="text-[12px] font-semibold text-red-500">
            Tiket saat ini tidak dapat dipesan
          </span>
        )}
      </div>
    </div>
  );
}

// ── DestinationDetail Component ─────────────────────────────────────────────
export default function DestinationDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const {
    data: destination,
    isLoading: loadingDest,
  } = useDestinationById(id!);

  const {
    data: tickets = [],
    isLoading: loadingTickets,
  } = useTicketsByDestinations(id!);

  const setCart = useCartStore((s) => s.setCart);
  const cartDestinationId = useCartStore((s) => s.destinationId);
  const storeVisitDate = useCartStore((s) => s.visitDate);
  const setStoreVisitDate = useCartStore((s) => s.setVisitDate);

  const [gal, setGal] = useState<number | null>(null);
  const [more, setMore] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [reviewsOpen, setReviewsOpen] = useState(false);
  const [wish, setWish] = useState(false);
  const [qty, setQty] = useState<Record<string, number>>({});
  const [visitDate, setVisitDate] = useState<string>(() =>
    cartDestinationId === id && storeVisitDate ? storeVisitDate : todayISO()
  );
  const [pickError, setPickError] = useState("");

  const FALLBACK_IMG =
    "https://images.pexels.com/photos/38087301/pexels-photo-38087301.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";

  const dummyMatch = useMemo(() => DESTINATIONS.find((d) => d.id === id), [id]);

  // Destination photos combining API media or Prambanan fallback gallery
  const photos = useMemo(() => {
    if (!destination) {
      if (dummyMatch?.img) return [dummyMatch.img, ...GALLERY.slice(1)];
      return GALLERY;
    }
    const list = Array.isArray(destination.media)
      ? destination.media.map((m) => m.url).filter(Boolean)
      : [coverImage(destination)].filter(Boolean);
    return list.length > 0 ? list : (dummyMatch?.img ? [dummyMatch.img] : GALLERY);
  }, [destination, dummyMatch]);

  // Group by category (defensif): UI selalu 1 kartu per jenis tiket, walau
  // database masih menyimpan lebih dari satu record untuk kategori yang sama.
  const entryTickets = useMemo(() => {
    const byCategory = new Map<TicketCategory, ApiTicket>();
    for (const ticket of tickets.filter(isEntry)) {
      const category = ticket.category ?? "ENTRY_ADULT";
      if (!byCategory.has(category)) byCategory.set(category, ticket);
    }
    return [...byCategory.values()].sort(
      (a, b) => categoryRank(a.category) - categoryRank(b.category)
    );
  }, [tickets]);

  const infoTickets = useMemo(
    () =>
      tickets
        .filter((t) => !isEntry(t))
        .sort((a, b) => categoryRank(a.category) - categoryRank(b.category)),
    [tickets]
  );

  const setTicketQty = (ticketId: string, value: number) => {
    setQty((prev) => ({ ...prev, [ticketId]: value }));
  };

  const applyVisitDate = (iso: string) => {
    setVisitDate(iso);
    setStoreVisitDate(iso);
    setPickError("");
  };

  const closedWarning = useMemo(() => {
    if (!visitDate) return null;
    const day = new Date(`${visitDate}T00:00:00`).getDay();
    if ((destination?.closedWeekdays ?? []).includes(day)) {
      return `${destination?.name ?? "Destinasi"} tutup setiap hari ${DAY_NAMES[day]}. Pilih tanggal lain.`;
    }
    return null;
  }, [destination, visitDate]);

  const picked = useMemo(
    () => entryTickets.filter((t) => (qty[t.id] ?? 0) > 0 && t.active && t.quota !== 0),
    [entryTickets, qty]
  );

  const totalQty = useMemo(
    () => picked.reduce((sum, t) => sum + (qty[t.id] ?? 0), 0),
    [picked, qty]
  );

  const totalAmount = useMemo(
    () => picked.reduce((sum, t) => sum + t.price * (qty[t.id] ?? 0), 0),
    [picked, qty]
  );

  const minPrice = useMemo(() => {
    if (entryTickets.length === 0) return 48000;
    return Math.min(...entryTickets.map((t) => t.price));
  }, [entryTickets]);

  const handleBuy = () => {
    if (!destination) return;

    if (!visitDate) {
      setPickError("Pilih tanggal kunjungan terlebih dahulu.");
      document.getElementById("section-tanggal")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (closedWarning) {
      setPickError(closedWarning);
      document.getElementById("section-tanggal")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (picked.length === 0) {
      setPickError("Pilih minimal 1 tiket sebelum melanjutkan.");
      document.getElementById("section-tiket")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    setPickError("");
    setStoreVisitDate(visitDate);
    setCart(
      destination.id,
      picked.map((t) => ({ ticketId: t.id, quantity: qty[t.id] ?? 0 })),
      visitDate
    );
    navigate("/checkout");
  };

  // Loading State
  if (loadingDest) {
    return (
      <div className="min-h-screen bg-page flex flex-col">
        <Header variant="solid" />
        <main className="mx-auto max-w-[1240px] px-5 py-10 lg:px-6 flex-1 w-full animate-pulse">
          <div className="mb-6 h-6 w-32 rounded bg-[#EDEDF2]" />
          <div className="aspect-[21/9] w-full rounded-[24px] bg-[#EDEDF2]" />
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
            <div className="space-y-4">
              <div className="h-8 w-2/3 rounded bg-[#EDEDF2]" />
              <div className="h-4 w-1/3 rounded bg-[#EDEDF2]" />
              <div className="h-28 rounded bg-[#EDEDF2]" />
            </div>
            <div className="h-72 rounded-[20px] bg-[#EDEDF2]" />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Error State / Fallback destination for preview
  const destName = destination?.name || dummyMatch?.name || "Pantai Menganti";
  const destLocation = destination
    ? `${destination.location.address || ""}, ${destination.location.city || ""}`
    : dummyMatch?.sub || "Karangduwur, Ayah, Kebumen";
  const destAbout =
    destination?.description ||
    (dummyMatch
      ? `${dummyMatch.name} merupakan destinasi wisata favorit di Kabupaten Kebumen yang terletak di ${dummyMatch.sub}. Menawarkan keindahan alam eksotis, udara segar, serta spot rekreasi yang memukau bagi wisatawan lokal maupun mancanegara.`
      : "Destinasi wisata unggulan di Kabupaten Kebumen dengan pesona alam yang memukau.");

  const todayDay = new Date().getDay();
  const isClosedToday = (destination?.closedWeekdays ?? []).includes(todayDay);

  const infoCells = [
    { icon: Mountain, t: "Pemandangan", s: "Candi agung & relief megah" },
    { icon: Users, t: "Cocok untuk", s: "Keluarga, pelajar & turis" },
    { icon: Car, t: "Area Parkir", s: "Tersedia kapasitas luas" },
    { icon: Ticket, t: "Tiket Masuk", s: `Mulai ${formatIDR(minPrice)}` },
  ];

  return (
    <div className="min-h-screen bg-page flex flex-col">
      <Header variant="solid" />

      {/* Hero Banner Header */}
      <section className="relative h-[300px] overflow-hidden sm:h-[360px]">
        <img
          src={photos[0] || FALLBACK_IMG}
          alt={destName}
          className="animate-kenburns absolute inset-0 h-full w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#051E3D]/60 via-transparent to-[#051E3D]/80" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#051E3D]/45 via-transparent to-transparent" />

        <div className="relative mx-auto flex h-full max-w-[1240px] flex-col px-5 pt-4 pb-8 lg:px-6">
          <nav aria-label="Breadcrumb" className="text-[12px] text-white/75">
            <ol className="flex items-center gap-2">
              <li>
                <Link to="/" className="flex items-center gap-1.5 transition-colors hover:text-white">
                  <ChevronLeft size={13} /> Beranda
                </Link>
              </li>
              <li aria-hidden="true">›</li>
              <li>
                <Link to="/destinations" className="transition-colors hover:text-white">
                  Destinasi
                </Link>
              </li>
              <li aria-hidden="true">›</li>
              <li className="font-semibold text-white truncate max-w-[200px]">{destName}</li>
            </ol>
          </nav>

          <div className="mt-auto">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-white/92 px-3 py-1 text-[10.5px] font-bold text-ink shadow-sm">
                {destination?.category || "Wisata Alam & Sejarah"}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-[10.5px] font-bold text-white shadow-sm ${
                  isClosedToday ? "bg-red-500/90" : "bg-emerald-600/90"
                }`}
              >
                {isClosedToday ? "Tutup Hari Ini" : "Buka Hari Ini"}
              </span>
            </div>

            <h1 className="mt-2.5 font-display text-[26px] font-extrabold tracking-tight text-white sm:text-[34px] [text-shadow:0_2px_12px_rgba(0,0,0,0.6)]">
              {destName}
            </h1>
            <p className="mt-2 flex items-center gap-1.5 text-[13px] text-white/85">
              <MapPin size={14} className="shrink-0 text-white" />
              <span>{destLocation}</span>
            </p>
            <p className="mt-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-white">
              <Star size={14} className="text-star" fill="#F59E0B" stroke="#F59E0B" />
              4.8 (1.2k+ ulasan resmi)
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setGal(0)}
          className="absolute right-5 top-1/2 flex -translate-y-1/2 items-center gap-2 rounded-full bg-[#101014]/70 px-5 py-2.5 text-[12px] font-semibold text-white backdrop-blur transition-colors hover:bg-black/85 shadow-md cursor-pointer"
        >
          <ImageIcon size={14} />
          Lihat Galeri
        </button>
      </section>

      {/* Main Content Area */}
      <div className="mx-auto max-w-[1240px] px-5 pb-16 pt-8 lg:px-6 flex-1 w-full">
        <div className="grid gap-8 lg:grid-cols-[1fr_340px] items-start">
          {/* KOLOM KIRI */}
          <div className="min-w-0 space-y-9">
            {/* Tentang Destinasi */}
            <section className="rounded-[16px] border border-line bg-white p-6 shadow-sm">
              <h2 className="font-display text-[19px] font-bold tracking-tight text-ink">
                Tentang {destName}
              </h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-secondary-700 whitespace-pre-line">
                {destAbout}
              </p>
              {more && (
                <p className="mt-3 text-[13.5px] leading-relaxed text-secondary-700 animate-panel">
                  Kawasan wisata terawat ini dilengkapi dengan jalur ramah pejalan kaki, pemandu berlisensi,
                  serta fasilitas pendukung keluarga. Tiket online ber-QR code memungkinkan Anda masuk langsung
                  ke pintu gerbang tanpa perlu antre di loket pembelian tiket fisik.
                </p>
              )}
              <button
                type="button"
                onClick={() => setMore((v) => !v)}
                className="mt-3 flex items-center gap-1 text-[12.5px] font-bold text-brand-700 hover:underline cursor-pointer"
              >
                {more ? "Tutup" : "Baca Selengkapnya"}
                <ChevronDown size={13} className={`transition-transform duration-300 ${more ? "rotate-180" : ""}`} />
              </button>
            </section>

            {/* Info Grid Cells */}
            <div className="grid gap-px overflow-hidden rounded-[12px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4 shadow-sm">
              {infoCells.map((c) => (
                <div key={c.t} className="flex items-center gap-3 bg-white p-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-brand-50 text-brand-700">
                    <c.icon size={16} strokeWidth={2} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11.5px] font-bold text-ink">{c.t}</p>
                    <p className="truncate text-[10.5px] text-muted">{c.s}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Galeri Foto Thumbnail Grid */}
            <section>
              <DetailSectionHead title="Galeri Foto" action="Lihat Semua" onAction={() => setGal(0)} />
              <div className="mt-4 grid grid-cols-2 gap-2 [grid-auto-rows:104px] sm:[grid-auto-rows:132px] md:grid-cols-4">
                <button
                  type="button"
                  onClick={() => setGal(0)}
                  className="group relative col-span-2 row-span-2 overflow-hidden rounded-[10px] cursor-pointer"
                >
                  <img
                    src={photos[0] || FALLBACK_IMG}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-[#101014]/70 px-3 py-1.5 text-[11px] font-bold text-white">
                    <ImageIcon size={12} /> +{photos.length} Foto
                  </span>
                </button>
                {photos.slice(1, 5).map((g, i) => (
                  <button
                    key={`${g}-${i}`}
                    type="button"
                    onClick={() => setGal(i + 1)}
                    className="group overflow-hidden rounded-[10px] cursor-pointer"
                  >
                    <img
                      src={g}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                  </button>
                ))}
              </div>
            </section>

            {/* Pilih Tanggal Kunjungan — dipilih SEBELUM tiket */}
            <section id="section-tanggal" className="rounded-[16px] border border-line bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-[19px] font-bold tracking-tight text-ink flex items-center gap-2">
                    <CalendarDays size={20} className="text-brand-700" />
                    Pilih Tanggal Kunjungan
                  </h2>
                  <p className="text-[12px] text-muted mt-0.5">
                    Tentukan tanggal kunjungan Anda sebelum memilih tiket.
                  </p>
                </div>
                <span className="rounded-full bg-brand-50 px-3 py-1 text-[12px] font-bold text-brand-700">
                  {visitDate ? dayInfo(new Date(`${visitDate}T00:00:00`)).full : "Belum dipilih"}
                </span>
              </div>

              <div className="mt-4">
                <TicketCalendar selected={visitDate} onSelect={(d) => applyVisitDate(d.iso)} />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-3">
                <label htmlFor="visit-date" className="text-[12px] font-semibold text-muted">
                  Atau tanggal spesifik:
                </label>
                <input
                  id="visit-date"
                  type="date"
                  min={todayISO()}
                  value={visitDate}
                  onChange={(e) => applyVisitDate(e.target.value)}
                  className="rounded-[10px] border border-line bg-page px-3 py-1.5 text-[12.5px] font-medium text-ink focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
                />
              </div>

              {closedWarning && (
                <div className="mt-3 rounded-lg bg-red-50 p-3 text-[12px] font-medium text-red-600">
                  {closedWarning}
                </div>
              )}
            </section>

            {/* Pilihan Tiket Masuk */}
            <section id="section-tiket" className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-[19px] font-bold tracking-tight text-ink flex items-center gap-2">
                    <Ticket size={20} className="text-brand-700" />
                    Pilihan Tiket Masuk
                  </h2>
                  <p className="text-[12px] text-muted mt-0.5">
                    Pilih jenis tiket dan tentukan kuantitas yang Anda butuhkan
                  </p>
                </div>
                <span className="text-[12px] font-semibold text-brand-700">
                  {entryTickets.length} varian tiket
                </span>
              </div>

              {pickError && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-[12.5px] font-medium text-red-600">
                  {pickError}
                </p>
              )}

              {loadingTickets && (
                <div className="space-y-3">
                  {Array.from({ length: 2 }).map((_, i) => (
                    <div key={i} className="h-32 rounded-[16px] bg-white animate-pulse" />
                  ))}
                </div>
              )}

              {!loadingTickets && entryTickets.length === 0 && (
                <div className="rounded-[16px] border border-dashed border-line bg-white p-8 text-center text-[13.5px] text-muted">
                  Belum ada tiket masuk yang aktif untuk destinasi ini.
                </div>
              )}

              {!loadingTickets && entryTickets.length > 0 && (
                <div className="space-y-4">
                  {entryTickets.map((t) => (
                    <TicketRow
                      key={t.id}
                      ticket={t}
                      qty={qty[t.id] ?? 0}
                      onQty={(val) => setTicketQty(t.id, val)}
                    />
                  ))}
                </div>
              )}

              {/* Fasilitas Tambahan / Info Parkir */}
              {infoTickets.length > 0 && (
                <div className="mt-8 rounded-[16px] border border-line bg-white p-6 shadow-sm">
                  <h3 className="font-display text-[15px] font-bold text-ink">
                    Tarif Parkir & Fasilitas Tambahan (Info Saja)
                  </h3>
                  <p className="mt-1 text-[12px] text-muted">
                    Dibayar langsung di lokasi kawasan wisata saat berkunjung.
                  </p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {infoTickets.map((t) => (
                      <div
                        key={t.id}
                        className="flex items-center justify-between gap-3 rounded-[12px] border border-dashed border-line bg-page px-4 py-3 text-[13px]"
                      >
                        <span className="font-medium text-ink truncate">{t.name}</span>
                        <span className="font-bold text-brand-700 shrink-0">
                          {t.price === 0 ? "Gratis" : formatIDR(t.price)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Fasilitas */}
            <section>
              <h2 className="font-display text-[19px] font-bold tracking-tight text-ink">Fasilitas</h2>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3.5 rounded-[12px] border border-line bg-white p-5 shadow-sm">
                {FACILITIES_ICONS.map((f) => (
                  <span key={f.t} className="flex items-center gap-2 text-[12px] font-medium text-secondary-700">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-50 text-brand-700">
                      <f.icon size={13} strokeWidth={2} />
                    </span>
                    {f.t}
                  </span>
                ))}
              </div>
            </section>

            {/* Ulasan Pengunjung */}
            <section>
              <DetailSectionHead
                title="Ulasan Pengunjung"
                action="Lihat Semua Ulasan"
                onAction={() => setReviewsOpen(true)}
              />
              <div className="mt-4 grid gap-3 lg:grid-cols-[300px_1fr_1fr]">
                <div className="flex items-center gap-4 rounded-[12px] border border-line bg-white p-4 shadow-sm">
                  <div className="shrink-0">
                    <p className="font-display text-[28px] font-extrabold leading-none text-ink">
                      4,8
                    </p>
                    <p className="mt-1.5 flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} size={12} className="text-star" fill="#F59E0B" stroke="#F59E0B" />
                      ))}
                    </p>
                    <p className="mt-1 text-[10.5px] text-muted">1.2k+ ulasan</p>
                  </div>
                  <div className="min-w-0 flex-1 space-y-1.5">
                    {RATING_BARS.map((b) => (
                      <div key={b.stars} className="flex items-center gap-2">
                        <span className="flex w-6 items-center gap-0.5 text-[9.5px] text-muted">
                          {b.stars}
                          <Star size={8} className="text-star" fill="#F59E0B" stroke="#F59E0B" />
                        </span>
                        <span className="h-[5px] flex-1 overflow-hidden rounded-full bg-neutral-100">
                          <span className="block h-full rounded-full bg-brand-600" style={{ width: b.w }} />
                        </span>
                        <span className="w-7 text-right text-[9.5px] text-muted">{b.w}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {REVIEWS.slice(0, 2).map((r) => (
                  <ReviewCard key={r.id} r={r} />
                ))}
              </div>
            </section>
          </div>

          {/* KOLOM KANAN: Sticky Sidebar */}
          <aside className="h-fit space-y-5 lg:sticky lg:top-20">
            {/* Card Beli Tiket */}
            <div className="rounded-[16px] border border-line bg-white p-5 shadow-sm">
              <p className="text-[12.5px] font-bold text-ink">Tiket Masuk</p>
              <p className="mt-1">
                <span className="font-display text-[22px] font-extrabold text-ink">
                  {totalAmount > 0 ? formatIDR(totalAmount) : formatIDR(minPrice)}
                </span>
                <span className="text-[11.5px] text-muted">
                  {totalAmount > 0 ? ` (${totalQty} tiket)` : " /orang"}
                </span>
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-[11.5px] text-muted">
                <CalendarDays size={12} className="text-brand-700" />
                {visitDate ? dayInfo(new Date(`${visitDate}T00:00:00`)).full : "Tanggal belum dipilih"}
              </p>

              <button
                type="button"
                onClick={handleBuy}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-brand-700 py-3 text-[13px] font-bold text-white transition-all duration-300 hover:bg-brand-800 hover:shadow-[0_12px_26px_-12px_rgba(0,78,173,0.8)] cursor-pointer"
              >
                <Ticket size={15} />
                {!visitDate
                  ? "Pilih Tanggal Dulu"
                  : picked.length > 0
                    ? "Lanjut ke Pemesanan"
                    : "Pilih Tiket"}
              </button>

              <button
                type="button"
                onClick={() => setWish((v) => !v)}
                aria-pressed={wish}
                className={`mt-2.5 flex w-full items-center justify-center gap-2 rounded-full border py-2.5 text-[12.5px] font-bold transition-colors cursor-pointer ${
                  wish
                    ? "border-teal bg-[#F7FCFA] text-teal"
                    : "border-line text-ink hover:border-brand-400 hover:text-brand-700"
                }`}
              >
                <Heart size={14} fill={wish ? "currentColor" : "none"} />
                {wish ? "Tersimpan di Wishlist" : "Simpan ke Wishlist"}
              </button>

              <div className="mt-5 border-t border-line pt-4">
                <p className="text-[12.5px] font-bold text-ink">Jam Operasional</p>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <p className="flex items-center gap-2 text-[12px] text-secondary-700">
                    <Clock size={14} className="text-brand-700" />
                    {destination?.openHours ? "Setiap Hari" : "Setiap Hari"}
                  </p>
                  <p className="text-[12px] font-semibold text-ink">
                    {destination?.openHours || "06:30 - 17:30"}
                  </p>
                </div>
              </div>
            </div>

            {/* Card Lokasi & Cara Menuju */}
            <div className="rounded-[16px] border border-line bg-white p-5 shadow-sm">
              <h2 className="font-display text-[16px] font-bold text-ink">Lokasi</h2>
              <div className="relative mt-3">
                <MiniMap className="h-[170px] w-full" title={destName} />
                <button
                  type="button"
                  onClick={() => setMapOpen(true)}
                  aria-label="Perbesar peta"
                  className="absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-[8px] border border-line bg-white text-ink transition-colors hover:text-brand-700 shadow-sm cursor-pointer"
                >
                  <Maximize2 size={14} />
                </button>
              </div>

              <p className="mt-3 flex items-start gap-1.5 text-[11.5px] leading-relaxed text-secondary-700">
                <MapPin size={13} className="mt-0.5 shrink-0 text-brand-700" />
                {destLocation}
              </p>

              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(destName)}`}
                target="_blank"
                rel="noreferrer"
                className="mt-3 flex w-fit items-center gap-1.5 rounded-full border border-brand-700 px-4 py-2 text-[11.5px] font-bold text-brand-700 transition-colors hover:bg-brand-50"
              >
                <MapPin size={12} /> Lihat di Google Maps
              </a>

              <div className="mt-5 border-t border-line pt-4">
                <p className="text-[12.5px] font-bold text-ink">Cara Menuju</p>
                <div className="mt-3 space-y-3">
                  {[
                    { icon: Car, from: "Dari pusat kota", dur: "± 30-45 menit berkendara" },
                    { icon: TrainFront, from: "Dari stasiun terdekat", dur: "± 20 menit shuttle" },
                    { icon: Plane, from: "Dari bandara", dur: "± 50 menit taksi" },
                  ].map((r) => (
                    <div key={r.from} className="flex items-center gap-3">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
                        <r.icon size={14} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11.5px] font-medium text-secondary-700">{r.from}</p>
                        <p className="text-[11px] text-muted">{r.dur}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Destinasi Lain yang Populer */}
      <section className="mx-auto max-w-[1240px] px-5 pb-16 lg:px-6 w-full">
        <DetailSectionHead title="Destinasi Lain yang Populer" action="Lihat Semua" href="/destinations" />
        <p className="mt-1 text-[12.5px] text-muted">Jelajahi destinasi menarik lainnya di sekitar Indonesia.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {DESTINATIONS.map((d) => (
            <DestMiniCard key={d.id} d={d} />
          ))}
        </div>
      </section>

      <Footer />

      {/* Modal: Fullscreen Galeri */}
      {gal !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101014]/88 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Galeri foto"
        >
          <div className="relative w-full max-w-[860px]">
            <button
              type="button"
              onClick={() => setGal(null)}
              aria-label="Tutup galeri"
              className="absolute -top-11 right-0 grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"
            >
              <X size={17} />
            </button>
            <div className="overflow-hidden rounded-[14px] bg-[#101014] shadow-2xl">
              <div className="relative">
                <img
                  src={photos[gal] || FALLBACK_IMG}
                  alt=""
                  className="h-[320px] w-full object-cover sm:h-[460px]"
                />
                <button
                  type="button"
                  onClick={() => setGal((gal - 1 + photos.length) % photos.length)}
                  aria-label="Foto sebelumnya"
                  className="absolute left-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-black/45 text-white transition-colors hover:bg-black/70 cursor-pointer"
                >
                  <ChevronLeft size={17} />
                </button>
                <button
                  type="button"
                  onClick={() => setGal((gal + 1) % photos.length)}
                  aria-label="Foto berikutnya"
                  className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-black/45 text-white transition-colors hover:bg-black/70 cursor-pointer"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
              <div className="flex items-center justify-between px-5 py-3 text-white">
                <span className="text-[12.5px] font-semibold">{destName}</span>
                <span className="text-[12px] text-white/70">
                  {gal + 1} / {photos.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Fullscreen Map */}
      <Modal open={mapOpen} onClose={() => setMapOpen(false)} label="Peta Lokasi" wide>
        <h3 className="font-display text-[17px] font-bold text-ink">Lokasi {destName}</h3>
        <p className="mt-1 text-[12.5px] text-muted">{destLocation}</p>
        <div className="mt-4">
          <MiniMap className="h-[280px] w-full" title={destName} />
        </div>
        <div className="mt-4 flex justify-end">
          <a
            href={`https://maps.google.com/?q=${encodeURIComponent(destName)}`}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-brand-700 px-5 py-2.5 text-[12.5px] font-bold text-white hover:bg-brand-800"
          >
            Buka di Google Maps
          </a>
        </div>
      </Modal>

      {/* Modal: Semua Ulasan */}
      <Modal open={reviewsOpen} onClose={() => setReviewsOpen(false)} label="Semua Ulasan" wide>
        <div className="flex items-center justify-between border-b border-line pb-3">
          <h3 className="font-display text-[17px] font-bold text-ink">Semua Ulasan</h3>
          <span className="text-[12px] font-semibold text-brand-700">1.2k+ ulasan</span>
        </div>
        <div className="mt-4 max-h-[420px] overflow-y-auto divide-y divide-line pr-2">
          {REVIEWS.map((r) => (
            <ReviewRow key={r.id} r={r} />
          ))}
        </div>
      </Modal>
    </div>
  );
}
