import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  Award,
  Bath,
  BedDouble,
  CalendarDays,
  Car,
  Check,
  ChefHat,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  CircleDollarSign,
  Compass,
  Heart,
  House,
  Image as ImageIcon,
  KeyRound,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  Send,
  Share2,
  Shield,
  ShowerHead,
  Sparkles,
  Square,
  Star,
  Tv,
  WashingMachine,
  Wifi,
  Wrench,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { AGENT, DETAIL, GALLERY, OVERALL_BARS, REVIEWS, STATS } from "../data/detail";
import { useReveal, revealClasses } from "../lib/reveal";

/* ---------- small building blocks ---------- */

function Section({
  title,
  children,
  defaultOpen = true,
  collapsible = true,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
  collapsible?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section className="border-b border-line py-6 first:pt-0">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-[15px] font-bold text-ink">{title}</h2>
        {collapsible && (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={`${open ? "Collapse" : "Expand"} ${title}`}
            className="grid h-7 w-7 place-items-center rounded-full text-muted transition-colors hover:bg-page hover:text-ink cursor-pointer"
          >
            <ChevronDown size={16} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
          </button>
        )}
      </div>
      <div
        className={`grid transition-all duration-400 ease-out ${
          open ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">{children}</div>
      </div>
    </section>
  );
}

function DateField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <p className="mb-1.5 text-[11px] font-bold text-ink">{label}</p>
      <div className="relative flex h-10 items-center rounded-lg border border-line bg-white px-3 transition-colors hover:border-brand-300">
        <span className={`text-[12px] ${value ? "font-medium text-ink" : "text-muted"}`}>
          {value || "Add date"}
        </span>
        <CalendarDays size={15} className="ml-auto text-muted" />
        <input
          type="date"
          aria-label={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="absolute inset-0 cursor-pointer opacity-0"
        />
      </div>
    </div>
  );
}

function GuestRow({
  label,
  sub,
  value,
  onChange,
  max = 10,
}: {
  label: string;
  sub: string;
  value: number;
  onChange: (v: number) => void;
  max?: number;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div>
        <p className="text-[12px] font-semibold text-ink">{label}</p>
        <p className="text-[10.5px] text-muted">{sub}</p>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onChange(Math.max(0, value - 1))}
          disabled={value === 0}
          aria-label={`Decrease ${label}`}
          className="grid h-7 w-7 place-items-center rounded-full border border-line text-muted transition-all hover:border-brand-400 hover:text-brand-700 disabled:opacity-35 disabled:hover:border-line disabled:hover:text-muted cursor-pointer"
        >
          <Minus size={12} />
        </button>
        <span className="w-5 text-center text-[12px] font-semibold text-ink">{value}</span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value === max}
          aria-label={`Increase ${label}`}
          className="grid h-7 w-7 place-items-center rounded-full border border-line text-muted transition-all hover:border-brand-400 hover:text-brand-700 disabled:opacity-35 cursor-pointer"
        >
          <Plus size={12} />
        </button>
      </div>
    </div>
  );
}

/* ---------- booking sidebar ---------- */

function BookingCard() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState({ adults: 0, child: 0, infants: 0 });
  const [reserved, setReserved] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<{ me: boolean; text: string }[]>([]);
  const [draft, setDraft] = useState("");

  const total =
    DETAIL.basePrice +
    guests.adults * DETAIL.rates.adults +
    guests.child * DETAIL.rates.child +
    guests.infants * DETAIL.rates.infants;

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages((m) => [...m, { me: true, text }]);
    setDraft("");
    window.setTimeout(() => {
      setMessages((m) => [
        ...m,
        { me: false, text: "Hi! Thanks for reaching out — the place is available. Happy to answer anything else." },
      ]);
    }, 900);
  };

  return (
    <div className="rounded-[12px] border border-line bg-white p-5 shadow-[0_20px_48px_-28px_rgba(29,29,38,0.35)]">
      <div className="flex items-center gap-3">
        <img src={AGENT.avatar} alt={AGENT.name} className="h-10 w-10 rounded-full object-cover" />
        <div className="min-w-0">
          <p className="truncate text-[14px] font-bold text-ink">{AGENT.name}</p>
          <button
            type="button"
            className="text-[11px] text-muted transition-colors hover:text-brand-700 cursor-pointer"
          >
            View profile
          </button>
        </div>
        <span className="ml-auto flex items-center gap-1 text-[11px] font-medium text-muted">
          <Star size={12} className="text-star" fill="#F6B23A" stroke="#F6B23A" />
          {AGENT.rating} ({AGENT.reviewCount})
        </span>
      </div>

      <div className="my-4 border-t border-line" />

      <div className="space-y-3">
        <DateField label="Check In" value={checkIn} onChange={setCheckIn} />
        <DateField label="Check Out" value={checkOut} onChange={setCheckOut} />
      </div>

      <div className="mt-4 space-y-3.5">
        <GuestRow
          label="Adults (13+)"
          sub={`${DETAIL.rates.adults}.00 per person`}
          value={guests.adults}
          onChange={(v) => setGuests((g) => ({ ...g, adults: v }))}
        />
        <GuestRow
          label="Child (3 to 12)"
          sub={`${DETAIL.rates.child}.00 per person`}
          value={guests.child}
          onChange={(v) => setGuests((g) => ({ ...g, child: v }))}
        />
        <GuestRow
          label="Infants (Under 2 years)"
          sub={`${DETAIL.rates.infants}.00 per person`}
          value={guests.infants}
          onChange={(v) => setGuests((g) => ({ ...g, infants: v }))}
        />
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
        <span className="text-[12px] text-muted">Total Price</span>
        <span className="font-display text-[16px] font-extrabold text-ink">{total} $</span>
      </div>

      <button
        type="button"
        onClick={() => setReserved(true)}
        className={`mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-lg text-[12.5px] font-semibold text-white transition-all duration-300 cursor-pointer ${
          reserved ? "bg-teal hover:bg-teal" : "bg-brand-700 hover:bg-brand-800 hover:shadow-[0_12px_24px_-10px_rgba(0,78,173,0.7)]"
        }`}
      >
        {reserved && <Check size={14} />}
        {reserved ? "Reservation requested" : "Reserve"}
      </button>

      <button
        type="button"
        onClick={() => setChatOpen((v) => !v)}
        className="mt-2.5 flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-line bg-white text-[12.5px] font-semibold text-ink transition-colors hover:border-brand-400 hover:text-brand-700 cursor-pointer"
      >
        <MessageCircle size={14} />
        Chat Now
      </button>

      {chatOpen && (
        <div className="animate-panel mt-3 rounded-[10px] border border-line bg-page p-3">
          <div className="max-h-40 space-y-2 overflow-y-auto">
            {messages.length === 0 && (
              <p className="text-[11px] text-muted">Start the conversation with {AGENT.name}.</p>
            )}
            {messages.map((m, i) => (
              <p
                key={i}
                className={`max-w-[85%] rounded-lg px-2.5 py-1.5 text-[11.5px] leading-snug ${
                  m.me ? "ml-auto bg-brand-700 text-white" : "bg-white text-ink shadow-sm"
                }`}
              >
                {m.text}
              </p>
            ))}
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Write a message…"
              className="h-8 flex-1 rounded-lg border border-line bg-white px-2.5 text-[11.5px] outline-none transition focus:border-brand-400"
            />
            <button
              type="button"
              onClick={send}
              aria-label="Send message"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-700 text-white transition-colors hover:bg-brand-800 cursor-pointer"
            >
              <Send size={13} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- gallery lightbox ---------- */

function Lightbox({ index, onClose, onMove }: { index: number; onClose: () => void; onMove: (i: number) => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onMove((index + 1) % GALLERY.length);
      if (e.key === "ArrowLeft") onMove((index - 1 + GALLERY.length) % GALLERY.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, onClose, onMove]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#12101a]/92 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Photo gallery">
      <div className="flex items-center justify-between">
        <span className="text-[12.5px] font-semibold text-white/80">
          {index + 1} / {GALLERY.length} — {DETAIL.title}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"
        >
          <X size={17} />
        </button>
      </div>
      <div className="relative flex flex-1 items-center justify-center py-4">
        <button
          type="button"
          onClick={() => onMove((index - 1 + GALLERY.length) % GALLERY.length)}
          aria-label="Previous photo"
          className="absolute left-0 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 cursor-pointer"
        >
          <ChevronLeft size={18} />
        </button>
        <img
          src={GALLERY[index].src}
          alt={GALLERY[index].alt}
          className="animate-panel max-h-[68vh] w-auto max-w-full rounded-[10px] object-contain shadow-2xl"
        />
        <button
          type="button"
          onClick={() => onMove((index + 1) % GALLERY.length)}
          aria-label="Next photo"
          className="absolute right-0 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 cursor-pointer"
        >
          <ChevronRight size={18} />
        </button>
      </div>
      <div className="no-scrollbar flex justify-center gap-2 overflow-x-auto pb-1">
        {GALLERY.map((g, i) => (
          <button
            key={g.src}
            type="button"
            onClick={() => onMove(i)}
            aria-label={`Show photo ${i + 1}`}
            className={`h-14 w-20 shrink-0 overflow-hidden rounded-[6px] transition-all duration-300 cursor-pointer ${
              i === index ? "ring-2 ring-white opacity-100" : "opacity-50 hover:opacity-90"
            }`}
          >
            <img src={g.src} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- location map ---------- */

function LocationMap() {
  const [zoom, setZoom] = useState(1);
  return (
    <div className="relative mt-4 h-[260px] overflow-hidden rounded-[10px] border border-line bg-[#E9EFE4]">
      <svg
        className="absolute inset-0 h-full w-full transition-transform duration-500 ease-out"
        style={{ transform: `scale(${zoom})` }}
        viewBox="0 0 1200 260"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <rect width="1200" height="260" fill="#E9EFE4" />
        <path d="M0 210 C 220 180, 420 240, 640 210 S 1000 170, 1200 200 L 1200 260 L 0 260 Z" fill="#CFE0EE" />
        <circle cx="250" cy="80" r="56" fill="#DBE9CF" />
        <circle cx="820" cy="70" r="74" fill="#DBE9CF" />
        <circle cx="1050" cy="120" r="44" fill="#DBE9CF" />
        <path d="M-20 130 C 220 100, 460 160, 700 120 S 1020 70, 1220 120" stroke="#ffffff" strokeWidth="10" fill="none" />
        <path d="M340 -20 C 360 80, 320 170, 370 280" stroke="#ffffff" strokeWidth="7" fill="none" />
        <path d="M700 -20 C 680 90, 740 180, 710 280" stroke="#ffffff" strokeWidth="7" fill="none" />
        <path d="M-20 50 C 260 30, 540 70, 820 40 S 1100 30, 1220 50" stroke="#ffffff" strokeWidth="5" fill="none" />
      </svg>
      <span className="animate-pin absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
        <MapPin size={30} strokeWidth={1.6} className="text-flame" fill="#DE6A2F" stroke="#ffffff" />
      </span>
      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1.5 text-[12px] font-semibold text-ink shadow-sm">
        {DETAIL.location}
      </span>
      <div className="absolute right-3 top-3 flex flex-col overflow-hidden rounded-lg border border-line bg-white shadow-sm">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.2).toFixed(2)))}
          aria-label="Zoom in"
          className="grid h-8 w-8 place-items-center text-ink transition-colors hover:bg-page cursor-pointer"
        >
          <Plus size={14} />
        </button>
        <span className="h-px bg-line" />
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(1, +(z - 0.2).toFixed(2)))}
          aria-label="Zoom out"
          className="grid h-8 w-8 place-items-center text-ink transition-colors hover:bg-page cursor-pointer"
        >
          <Minus size={14} />
        </button>
      </div>
    </div>
  );
}

/* ---------- page ---------- */

const FEATURES = [
  {
    icon: Award,
    title: "Premium Choice",
    text: "Rated highly for comfort, design, and neighborhood quality.",
  },
  {
    icon: KeyRound,
    title: "Smart Access",
    text: "Enter easily with keyless smartlock technology.",
  },
  {
    icon: House,
    title: "Private Home Stay",
    text: "Enjoy your own space with access to shared amenities.",
  },
];

const AMENITIES = [
  { icon: Wifi, label: "Fast WiFi" },
  { icon: Car, label: "Free parking" },
  { icon: Sparkles, label: "Air conditioning" },
  { icon: Tv, label: "Smart TV" },
  { icon: ChefHat, label: "Full kitchen" },
  { icon: ShowerHead, label: "Hot shower" },
  { icon: WashingMachine, label: "Washer" },
  { icon: Shield, label: "24/7 security" },
];

const METRICS = [
  { icon: Sparkles, label: "Cleanliness", value: "4.9" },
  { icon: CircleCheck, label: "Accuracy", value: "4.9" },
  { icon: KeyRound, label: "Check-in", value: "4.9" },
  { icon: MessageCircle, label: "Communication", value: "4.9" },
  { icon: MapPin, label: "Location", value: "4.9" },
  { icon: CircleDollarSign, label: "Value", value: "4.9" },
];

const STAT_ICONS = [BedDouble, Bath, Square, Wrench];

export default function PropertyDetailPage() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [favorite, setFavorite] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sort, setSort] = useState<"recent" | "highest" | "oldest">("recent");
  const { ref, shown } = useReveal<HTMLDivElement>(0.03);
  const navigate = useNavigate();

  const sortedReviews = useMemo(() => {
    const list = [...REVIEWS];
    if (sort === "recent") list.sort((a, b) => a.daysAgo - b.daysAgo);
    if (sort === "oldest") list.sort((a, b) => b.daysAgo - a.daysAgo);
    if (sort === "highest") list.sort((a, b) => b.rating - a.rating || a.daysAgo - b.daysAgo);
    return list;
  }, [sort]);

  const share = () => {
    if (navigator.clipboard) navigator.clipboard.writeText(window.location.href).catch(() => undefined);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="mx-auto max-w-[1240px] px-5 pb-16 pt-6 lg:px-6">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="group flex items-center gap-1.5 text-[12.5px] font-semibold text-ink transition-colors hover:text-brand-700 cursor-pointer"
        >
          <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-0.5" />
          Back to map
        </button>

        <div ref={ref} className={revealClasses(shown)}>
          {/* title row */}
          <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="font-display text-[26px] font-bold tracking-tight text-ink sm:text-[28px]">
                {DETAIL.title}
              </h1>
              <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-muted">
                <MapPin size={14} strokeWidth={2} className="shrink-0" />
                {DETAIL.address}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={share}
                className="flex items-center gap-1.5 rounded-lg bg-[#FCEDE7] px-3.5 py-2 text-[12px] font-semibold text-flame transition-all duration-300 hover:bg-flame hover:text-white cursor-pointer"
              >
                {copied ? <Check size={13} /> : <Share2 size={13} />}
                {copied ? "Link copied" : "Share"}
              </button>
              <button
                type="button"
                onClick={() => setFavorite((v) => !v)}
                aria-pressed={favorite}
                className="flex items-center gap-1.5 rounded-lg bg-[#FCEDE7] px-3.5 py-2 text-[12px] font-semibold text-flame transition-all duration-300 hover:bg-flame hover:text-white cursor-pointer"
              >
                <Heart size={13} fill={favorite ? "currentColor" : "none"} />
                {favorite ? "Saved" : "Favorite"}
              </button>
              <button
                type="button"
                onClick={() => navigate("/")}
                className="flex items-center gap-1.5 rounded-lg bg-[#FCEDE7] px-3.5 py-2 text-[12px] font-semibold text-flame transition-all duration-300 hover:bg-flame hover:text-white cursor-pointer"
              >
                <Compass size={13} />
                Browse nearby listings
              </button>
            </div>
          </div>

          {/* gallery */}
          <div className="relative mt-6">
            <div className="grid grid-cols-2 gap-3 [grid-auto-rows:150px] sm:[grid-auto-rows:180px] md:grid-cols-4 md:[grid-auto-rows:200px]">
              {GALLERY.map((g, i) => (
                <button
                  key={g.src}
                  type="button"
                  onClick={() => setLightbox(i)}
                  aria-label={`Open photo ${i + 1}: ${g.alt}`}
                  className={`group relative overflow-hidden rounded-[8px] cursor-pointer ${
                    i === 0 ? "col-span-2 row-span-2" : ""
                  }`}
                >
                  <img
                    src={g.src}
                    alt={g.alt}
                    loading={i === 0 ? "eager" : "lazy"}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <span className="absolute inset-0 bg-brand-900/0 transition-colors duration-300 group-hover:bg-brand-900/15" />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setLightbox(0)}
              className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-brand-700 px-4 py-2 text-[12px] font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-800 cursor-pointer"
            >
              <ImageIcon size={14} />
              See all pictures
            </button>
          </div>

          {/* stats */}
          <div className="mt-6 grid grid-cols-2 overflow-hidden rounded-[12px] border border-line sm:grid-cols-3 lg:grid-cols-5">
            {STATS.map((s, i) => {
              const Icon = STAT_ICONS[i];
              return (
                <div
                  key={s.label}
                  className="border-b border-line p-4 text-center transition-colors hover:bg-card sm:border-b-0 sm:border-r lg:border-r"
                >
                  <p className="text-[11px] font-medium text-muted">{s.label}</p>
                  <p className="mt-1.5 flex items-center justify-center gap-1.5 text-[13px] font-bold text-ink">
                    <Icon size={15} strokeWidth={2} className="text-brand-700" />
                    {s.value}
                  </p>
                </div>
              );
            })}
            <div className="border-b border-line p-4 text-center transition-colors hover:bg-card sm:col-span-1 sm:border-b-0">
              <p className="text-[11px] font-medium text-muted">Status</p>
              <p className="mt-1.5">
                <span className="inline-block rounded-full bg-[#DFF5F1] px-3 py-1 text-[11px] font-bold text-teal">
                  Available
                </span>
              </p>
            </div>
          </div>

          {/* two columns */}
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
            <div>
              <Section title="Description">
                <p className="text-[12.5px] leading-relaxed text-[#5A5F6B]">{DETAIL.description}</p>
              </Section>

              <Section title="Key Features">
                <ul className="space-y-4">
                  {FEATURES.map(({ icon: Icon, title, text }) => (
                    <li key={title} className="flex gap-3">
                      <Icon size={16} strokeWidth={1.8} className="mt-0.5 shrink-0 text-ink" />
                      <div>
                        <p className="text-[12.5px] font-semibold text-ink">{title}</p>
                        <p className="mt-0.5 text-[11.5px] text-muted">{text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Section>

              <Section title="Amenities" defaultOpen={false}>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {AMENITIES.map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="flex items-center gap-2.5 rounded-[10px] border border-line bg-card px-3 py-2.5 transition-colors hover:border-brand-300 hover:bg-brand-50"
                    >
                      <Icon size={15} strokeWidth={1.8} className="text-brand-700" />
                      <span className="text-[12px] font-medium text-ink">{label}</span>
                    </div>
                  ))}
                </div>
              </Section>

              <section className="border-b border-line py-6">
                <h2 className="font-display text-[15px] font-bold text-ink">Location</h2>
                <p className="mt-1.5 text-[12px] text-muted">{DETAIL.location}</p>
                <LocationMap />
              </section>

              {/* rating summary */}
              <div className="border-b border-line py-10 text-center">
                <Star size={34} className="mx-auto text-star" fill="#F6B23A" stroke="#F6B23A" />
                <p className="mt-3 font-display text-[30px] font-extrabold tracking-tight text-ink">
                  {DETAIL.score.toFixed(2)}
                </p>
                <p className="mt-1 text-[14px] font-semibold text-ink">Highly Rated House</p>
                <p className="mt-1 text-[12px] text-muted">
                  Among the top listings for comfort, quality, and reliability.
                </p>

                <div className="mt-8 grid gap-6 rounded-[12px] border border-line p-5 text-left md:grid-cols-[170px_1fr] md:gap-8">
                  <div>
                    <p className="text-[12px] font-bold text-ink">Overall rating</p>
                    <div className="mt-3 space-y-1.5">
                      {OVERALL_BARS.map((b) => (
                        <div key={b.stars} className="flex items-center gap-2">
                          <span className="w-2 text-[10px] font-medium text-muted">{b.stars}</span>
                          <span className="h-[6px] flex-1 overflow-hidden rounded-full bg-line">
                            <span
                              className="block h-full rounded-full bg-star transition-all duration-700"
                              style={{ width: b.width }}
                            />
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {METRICS.map(({ icon: Icon, label, value }) => (
                      <div key={label}>
                        <p className="text-[11px] font-medium text-muted">{label}</p>
                        <p className="mt-0.5 text-[13px] font-bold text-ink">{value}</p>
                        <Icon size={16} strokeWidth={1.8} className="mt-1.5 text-ink" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* reviews */}
              <div className="pt-6">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-[18px] font-bold text-ink">All Review</h2>
                  <label className="flex items-center gap-1.5 text-[12px] text-muted">
                    <span className="sr-only">Sort reviews</span>
                    <select
                      value={sort}
                      onChange={(e) => setSort(e.target.value as typeof sort)}
                      className="cursor-pointer rounded-lg border border-line bg-white px-2.5 py-1.5 text-[12px] font-medium text-ink outline-none transition focus:border-brand-400"
                    >
                      <option value="recent">Most Recent</option>
                      <option value="highest">Highest Rated</option>
                      <option value="oldest">Oldest</option>
                    </select>
                  </label>
                </div>

                <ul className="mt-2 divide-y divide-line">
                  {sortedReviews.map((r) => (
                    <li key={r.id} className="py-5">
                      <div className="flex items-center gap-3">
                        <img src={r.avatar} alt="" className="h-9 w-9 rounded-full object-cover" />
                        <div>
                          <p className="text-[13px] font-bold text-ink">{r.name}</p>
                          <p className="text-[11px] text-muted">{r.time}</p>
                        </div>
                        <span className="ml-auto flex items-center gap-1 rounded-md bg-pop px-2 py-1 text-[10.5px] font-bold text-white">
                          <Star size={10} fill="currentColor" stroke="none" />
                          {r.rating.toFixed(1)}
                        </span>
                      </div>
                      <p className="mt-3 text-[12.5px] leading-relaxed text-[#5A5F6B]">{r.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* sidebar */}
            <aside className="h-fit lg:sticky lg:top-20">
              <BookingCard />
            </aside>
          </div>
        </div>
      </main>

      <Footer />

      {lightbox !== null && (
        <Lightbox index={lightbox} onClose={() => setLightbox(null)} onMove={setLightbox} />
      )}
    </div>
  );
}
