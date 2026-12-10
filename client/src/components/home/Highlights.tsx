import { MapPin, Star } from "lucide-react";
import { Link } from "react-router-dom";
import type { Accommodation, Category, Destination } from "../../data/destinations";
import { formatIDR } from "../../lib/format";
import { useReveal, revealClasses } from "../../lib/reveal";
import Ribbon from "../ui/Ribbon";

const cardBase =
  "group relative block overflow-visible rounded-[10px] border border-line bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgba(28,24,58,0.25)]";

export function CategoryCard({ c, index }: { c: Category; index: number }) {
  const { ref, shown } = useReveal<HTMLAnchorElement>(0.08);
  const Icon = c.icon;
  return (
    <Link
      ref={ref}
      to={c.href.replace("#", "")}
      style={{ transitionDelay: `${index * 80}ms` }}
      className={`${cardBase} ${revealClasses(shown)}`}
    >
      <div className="relative h-[120px] overflow-hidden rounded-t-[9px]">
        <img
          src={c.img}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
        <span className="absolute left-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/95 text-brand-700 shadow-sm">
          <Icon size={16} strokeWidth={2} />
        </span>
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
            <Icon size={15} strokeWidth={2} />
          </span>
          <h3 className="font-display text-[14.5px] font-bold text-ink transition-colors duration-300 group-hover:text-brand-700">
            {c.title}
          </h3>
        </div>
        <p className="mt-2 text-[11.5px] leading-relaxed text-muted">{c.desc}</p>
      </div>
    </Link>
  );
}

export function DestinationCard({ d, index }: { d: Destination; index: number }) {
  const { ref, shown } = useReveal<HTMLAnchorElement>(0.08);
  return (
    <Link
      ref={ref}
      to={`/destinations/${d.id}`}
      style={{ transitionDelay: `${(index % 4) * 70}ms` }}
      className={`${cardBase} w-full ${revealClasses(shown)}`}
    >
      {d.popular && <Ribbon pos="top" />}
      <div className="relative h-[140px] overflow-hidden rounded-t-[9px]">
        <img
          src={d.img}
          alt={d.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
      </div>
      <div className="p-4">
        <h3 className="font-display text-[14px] font-bold text-ink transition-colors duration-300 group-hover:text-brand-700">
          {d.name}
        </h3>
        <p className="mt-1 flex items-center gap-1 text-[11.5px] text-muted">
          <MapPin size={12} strokeWidth={2} className="shrink-0" />
          <span className="truncate">{d.sub}</span>
        </p>
        <p className="mt-2 flex items-center gap-1 text-[11.5px]">
          <Star size={12} className="text-star" fill="#F59E0B" stroke="#F59E0B" />
          <span className="font-bold text-ink">{d.rating.toFixed(1)}</span>
          <span className="text-muted">({d.reviews} ulasan)</span>
        </p>
        <div className="mt-3.5 flex items-center justify-between gap-2">
          <p className="leading-tight">
            <span className="block text-[9.5px] font-medium text-muted">Mulai dari</span>
            <span className="text-[13.5px] font-extrabold text-flame">{formatIDR(d.price)}</span>
          </p>
          <span className="shrink-0 rounded-full bg-brand-700 px-4 py-2 text-[11px] font-bold text-white transition-colors duration-300 group-hover:bg-brand-800">
            Beli Tiket
          </span>
        </div>
      </div>
    </Link>
  );
}

export function AccommodationCard({ a, index }: { a: Accommodation; index: number }) {
  const { ref, shown } = useReveal<HTMLAnchorElement>(0.08);
  return (
    <Link
      ref={ref}
      to={`/accommodations/${a.id}`}
      style={{ transitionDelay: `${(index % 4) * 70}ms` }}
      className={`${cardBase} ${revealClasses(shown)}`}
    >
      {a.popular && <Ribbon pos="top" />}
      <div className="relative h-[140px] overflow-hidden rounded-t-[9px]">
        <img
          src={a.img}
          alt={a.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-[14px] font-bold leading-tight text-ink transition-colors duration-300 group-hover:text-brand-700">
            {a.name}
          </h3>
          <span className="shrink-0 rounded-[4px] bg-brand-50 px-2 py-0.5 text-[10px] font-bold text-brand-700">
            {a.type}
          </span>
        </div>
        <p className="mt-1.5 flex items-center gap-1 text-[11.5px] text-muted">
          <MapPin size={12} strokeWidth={2} className="shrink-0" />
          {a.city}
        </p>
        <p className="mt-2 leading-none">
          <span className="text-[13.5px] font-extrabold text-flame">{formatIDR(a.price)}</span>
          <span className="text-[10.5px] text-muted"> /malam</span>
        </p>
        <p className="mt-1.5 flex items-center gap-1 text-[11px]">
          <Star size={11} className="text-star" fill="#F59E0B" stroke="#F59E0B" />
          <span className="font-bold text-ink">{a.rating.toFixed(1)}</span>
          <span className="text-muted">({a.reviews} ulasan)</span>
        </p>
      </div>
    </Link>
  );
}
