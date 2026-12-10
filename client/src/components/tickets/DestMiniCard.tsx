import { ChevronRight, MapPin, Star } from "lucide-react";
import { Link } from "react-router-dom";
import type { Destination } from "../../data/destinations";

/** Card "Destinasi Lain": foto di atas, info di bawah, tombol panah di tepi kanan. */
export default function DestMiniCard({ d }: { d: Destination }) {
  return (
    <Link
      to={`/destinations/${d.id}`}
      className="group relative block rounded-[12px] border border-line bg-white p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-[0_14px_30px_-18px_rgba(28,24,58,0.3)]"
    >
      <div className="relative h-[120px] overflow-hidden rounded-[10px]">
        <img
          src={d.img}
          alt={d.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
      </div>
      <div className="mt-3 px-1 pb-1">
        <p className="flex items-center gap-1 text-[13px] font-bold text-ink transition-colors duration-300 group-hover:text-brand-700">
          <MapPin size={12} strokeWidth={2} className="shrink-0 text-brand-700" />
          <span className="truncate">{d.name}</span>
        </p>
        <p className="mt-1.5 flex items-center gap-1 text-[11.5px]">
          <Star size={11} className="text-star" fill="#F59E0B" stroke="#F59E0B" />
          <span className="font-bold text-ink">{d.rating.toFixed(1)}</span>
          <span className="text-muted">({d.reviews})</span>
        </p>
      </div>
      <span className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-line bg-white text-muted shadow-sm transition-colors duration-300 group-hover:border-brand-600 group-hover:text-brand-700">
        <ChevronRight size={15} />
      </span>
    </Link>
  );
}

