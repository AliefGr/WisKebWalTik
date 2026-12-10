import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Clock, MapPin, Star, Ticket } from "lucide-react";
import { formatIDR } from "../../lib/format";
import { useReveal, revealClasses } from "../../lib/reveal";
import type { ApiDestination } from "../../types/destination";
import { coverImage } from "../../types/destination";

type Props = {
  destination: ApiDestination;
  index?: number;
  view?: "grid" | "list";
};

const TAG_MAP: Record<string, string> = {
  HISTORY: "Heritage",
  CULTURE: "Culture",
  BEACH: "Pantai",
  NATURE: "Alam",
  FAMILY: "Family",
  ADVENTURE: "Adventure",
};

const DEFAULT_PRICES: Record<string, number> = {
  HISTORY: 50000,
  CULTURE: 50000,
  BEACH: 10000,
  NATURE: 25000,
  FAMILY: 60000,
  ADVENTURE: 75000,
};

const FALLBACK_IMG =
  "https://images.pexels.com/photos/4090085/pexels-photo-4090085.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";

export default function CardDestination({ destination, index = 0, view = "grid" }: Props) {
  const { ref, shown } = useReveal<HTMLAnchorElement>(0.08);

  // Tag
  const tag = useMemo(() => {
    if (destination.name.toLowerCase().includes("candi")) return "Candi";
    if (destination.name.toLowerCase().includes("pantai")) return "Pantai";
    return TAG_MAP[destination.category] || "Wisata";
  }, [destination.name, destination.category]);

  // Price calculation
  const { price, oldPrice } = useMemo(() => {
    // Harga "Mulai" hanya dari tiket masuk yang bisa dibeli — parkir/info
    // tidak boleh dianggap sebagai harga tiket.
    const activeTickets =
      destination.tickets?.filter(
        (t) =>
          t.active !== false &&
          t.purchasable !== false &&
          (t.category ?? "ENTRY_ADULT").startsWith("ENTRY")
      ) ?? [];
    if (activeTickets.length > 0) {
      const min = Math.min(...activeTickets.map((t) => t.price));
      const strike = Math.round((min * 1.2) / 1000) * 1000;
      return { price: min, oldPrice: strike };
    }

    const base = DEFAULT_PRICES[destination.category] ?? 50000;
    const strike = Math.round((base * 1.2) / 1000) * 1000;
    return { price: base, oldPrice: strike };
  }, [destination.tickets, destination.category]);

  // Rating
  const rating = useMemo(() => {
    let hash = 0;
    const id = destination.id || "dest";
    for (let i = 0; i < id.length; i++) {
      hash = (hash << 5) - hash + id.charCodeAt(i);
    }
    const val = 4.5 + (Math.abs(hash) % 5) * 0.1;
    return val.toFixed(1);
  }, [destination.id]);

  const locationStr = `${destination.location.address ? destination.location.address + ", " : ""}${destination.location.city}`;

  // Tampilan List (Horizontal)
  if (view === "list") {
    return (
      <Link
        to={`/destinations/${destination.id}`}
        ref={ref}
        style={{ transitionDelay: `${(index % 4) * 60}ms` }}
        className={`group flex flex-col sm:flex-row overflow-hidden rounded-[16px] border border-line bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg ${revealClasses(
          shown
        )}`}
      >
        <div className="relative sm:w-72 shrink-0 overflow-hidden">
          <img
            src={coverImage(destination) || FALLBACK_IMG}
            alt={destination.name}
            loading="lazy"
            className="h-48 sm:h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[10.5px] font-bold text-ink shadow-sm">
            {tag}
          </span>
          <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-black/50 px-2 py-0.5 backdrop-blur-sm">
            <Star size={11} className="text-star" fill="#F59E0B" stroke="#F59E0B" />
            <span className="text-[11px] font-bold text-white">{rating}</span>
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display text-[17px] font-bold text-ink transition-colors group-hover:text-brand-700">
                {destination.name}
              </h3>
              {destination.openHours && (
                <span className="hidden sm:flex items-center gap-1 text-[11px] text-muted shrink-0">
                  <Clock size={12} className="text-brand-700" />
                  {destination.openHours}
                </span>
              )}
            </div>

            <p className="mt-1 flex items-center gap-1.5 text-[12px] text-muted">
              <MapPin size={13} className="shrink-0 text-brand-700" />
              <span className="truncate">{locationStr}</span>
            </p>

            <p className="mt-2.5 line-clamp-2 text-[13px] leading-relaxed text-[#5A5F6B]">
              {destination.description}
            </p>

            {destination.facilities?.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {destination.facilities.slice(0, 3).map((f) => (
                  <span
                    key={f}
                    className="rounded-full bg-page px-2.5 py-0.5 text-[11px] font-medium text-muted border border-line"
                  >
                    {f}
                  </span>
                ))}
                {destination.facilities.length > 3 && (
                  <span className="rounded-full bg-page px-2 py-0.5 text-[10.5px] text-muted">
                    +{destination.facilities.length - 3} lainnya
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="mt-4 flex items-end justify-between border-t border-line pt-3">
            <div>
              <span className="text-[11px] font-medium text-muted block">Tarif Masuk</span>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-[18px] font-extrabold text-brand-700">
                  {price === 0 ? "Gratis" : formatIDR(price)}
                </span>
                {price > 0 && (
                  <span className="text-[11px] text-muted line-through">{formatIDR(oldPrice)}</span>
                )}
              </div>
            </div>

            <span className="inline-flex items-center gap-1 rounded-full bg-brand-700 px-5 py-2 text-[12.5px] font-bold text-white shadow-sm transition-all group-hover:bg-brand-800">
              <Ticket size={14} />
              Pesan Tiket
            </span>
          </div>
        </div>
      </Link>
    );
  }

  // Tampilan Grid (Default)
  return (
    <Link
      to={`/destinations/${destination.id}`}
      ref={ref}
      style={{ transitionDelay: `${(index % 4) * 70}ms` }}
      className={`group block overflow-hidden rounded-[16px] border border-line bg-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg ${revealClasses(
        shown
      )}`}
    >
      <div className="relative overflow-hidden">
        <img
          src={coverImage(destination) || FALLBACK_IMG}
          alt={destination.name}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[10.5px] font-bold text-ink shadow-sm">
          {tag}
        </span>
        <span className="absolute right-3 top-2.5 flex items-center gap-1 rounded-full bg-black/45 px-2 py-0.5 backdrop-blur-sm">
          <Star size={11} className="text-star" fill="#F59E0B" stroke="#F59E0B" />
          <span className="text-[11px] font-bold text-white">{rating}</span>
        </span>
      </div>

      <div className="p-4">
        <h3 className="font-display text-[14.5px] font-bold leading-tight text-ink transition-colors duration-300 group-hover:text-brand-700 truncate">
          {destination.name}
        </h3>
        <p className="mt-1 flex items-center gap-1 text-[11.5px] text-muted">
          <MapPin size={12} strokeWidth={2} className="shrink-0 text-brand-700" />
          <span className="truncate">{locationStr}</span>
        </p>
        <div className="mt-3 flex items-end justify-between gap-3 border-t border-line/60 pt-2.5">
          <p className="leading-tight">
            <span className="block text-[10px] font-medium text-muted">Mulai dari</span>
            <span className="font-display text-[15px] font-extrabold text-brand-700">
              {price === 0 ? "Gratis" : formatIDR(price)}
            </span>
            {price > 0 && (
              <span className="ml-1 text-[10.5px] text-neutral-400 line-through">
                {formatIDR(oldPrice)}
              </span>
            )}
          </p>
          <span className="shrink-0 rounded-full border border-brand-700 bg-white px-3 py-1 text-[11px] font-bold text-brand-700 transition-all duration-300 group-hover:bg-brand-700 group-hover:text-white">
            Pilih
          </span>
        </div>
      </div>
    </Link>
  );
}
