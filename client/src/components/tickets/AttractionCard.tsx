import { MapPin, Star } from "lucide-react";
import type { Attraction } from "../../data/attractions";
import { formatIDR } from "../../lib/format";
import { useReveal, revealClasses } from "../../lib/reveal";

type Props = {
  attraction: Attraction;
  index: number;
};

export default function AttractionCard({ attraction: a, index }: Props) {
  const { ref, shown } = useReveal<HTMLAnchorElement>(0.08);

  return (
    <a
      href="#/ticket"
      ref={ref}
      style={{ transitionDelay: `${(index % 4) * 70}ms` }}
      className={`group block overflow-hidden rounded-[10px] border border-[#EDEDF2] bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_22px_44px_-18px_rgba(28,24,58,0.28)] ${revealClasses(shown)}`}
    >
      <div className="relative overflow-hidden">
        <img
          src={a.img}
          alt={a.name}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/92 px-3 py-1 text-[10.5px] font-bold text-ink shadow-sm">
          {a.tag}
        </span>
        <span className="absolute right-3 top-2.5 flex items-center gap-1 rounded-full bg-black/45 px-2 py-0.5 backdrop-blur-sm">
          <Star size={11} className="text-star" fill="#F59E0B" stroke="#F59E0B" />
          <span className="text-[11px] font-bold text-white">{a.rating.toFixed(1)}</span>
        </span>
      </div>

      <div className="p-4">
        <h3 className="font-display text-[14px] font-bold leading-tight text-ink transition-colors duration-300 group-hover:text-brand-700">
          {a.name}
        </h3>
        <p className="mt-1.5 flex items-center gap-1 text-[11.5px] text-muted">
          <MapPin size={12} strokeWidth={2} className="shrink-0" />
          <span className="truncate">{a.location}</span>
        </p>
        <div className="mt-3 flex items-end justify-between gap-3">
          <p className="leading-tight">
            <span className="block text-[10px] font-medium text-muted">Mulai dari</span>
            <span className="font-display text-[15px] font-extrabold text-flame">{formatIDR(a.price)}</span>
            <span className="ml-1.5 text-[10.5px] text-neutral-400 line-through">{formatIDR(a.oldPrice)}</span>
          </p>
          <span className="shrink-0 rounded-full border border-brand-700 bg-white px-3.5 py-1.5 text-[11px] font-bold text-brand-700 transition-all duration-300 group-hover:bg-brand-700 group-hover:text-white">
            Lihat Tiket
          </span>
        </div>
      </div>
    </a>
  );
}
