import { BadgeCheck, Bath, BedDouble, MapPin, Star, Wifi } from "lucide-react";
import { Link } from "react-router-dom";
import type { Property } from "../../data/listings";
import { useReveal, revealClasses } from "../../lib/reveal";
import Ribbon from "../ui/Ribbon";

type Props = {
  property: Property;
  view: "grid" | "list";
  index: number;
};

function Feature({ icon: Icon, label }: { icon: typeof Wifi; label: string }) {
  return (
    <span className="flex items-center gap-1.5 text-[11.5px] font-medium text-[#565B66]">
      <Icon size={15} strokeWidth={2} className="text-brand-700" />
      {label}
    </span>
  );
}

export default function PropertyCard({ property, view, index }: Props) {
  const { ref, shown } = useReveal<HTMLElement>(0.08);
  const isList = view === "list";

  return (
    <article
      ref={ref}
      style={{ transitionDelay: `${(index % 4) * 70}ms` }}
      className={`${revealClasses(shown)} group relative rounded-[10px] border border-[#EDEDF2] bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_22px_44px_-18px_rgba(28,24,58,0.28)] ${
        isList ? "flex flex-col sm:flex-row" : ""
      }`}
    >
      <div className={`relative ${isList ? "sm:w-[320px] md:w-[380px] sm:shrink-0" : ""}`}>
        <div
          className={`relative overflow-hidden ${
            isList ? "rounded-t-[10px] sm:rounded-l-[10px] sm:rounded-tr-none" : "rounded-t-[10px]"
          }`}
        >
          <img
            src={property.img}
            alt={property.alt || property.title}
            loading="lazy"
            className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] ${
              isList ? "h-56 sm:h-full sm:min-h-[240px]" : "aspect-[16/10]"
            }`}
          />
          <span className="absolute left-3 top-3 rounded-full bg-cream px-3 py-1 text-[11px] font-semibold text-cream-ink shadow-sm">
            {property.type}
          </span>
          <span className="absolute right-3 top-2.5 flex items-center gap-1">
            <Star size={14} className="text-star" fill="#F59E0B" stroke="#F59E0B" />
            <span className="text-[12px] font-bold text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.45)]">
              {(property.rating ?? 4.5).toFixed(1)}
            </span>
          </span>
        </div>

        {property.popular && <Ribbon />}
      </div>

      <div className={`flex flex-1 flex-col ${isList ? "p-5" : "p-4"}`}>
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-[15px] font-bold leading-tight text-ink transition-colors duration-300 group-hover:text-brand-700">
            {property.title}
          </h3>
          {property.verified && (
            <span className="mt-0.5 flex shrink-0 items-center gap-1 text-[10px] font-semibold text-teal">
              <BadgeCheck size={14} fill="#1FA796" stroke="#ffffff" strokeWidth={1.6} />
              Verified
            </span>
          )}
        </div>

        <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-muted">
          <MapPin size={13} strokeWidth={2} className="shrink-0" />
          {property.address}
        </p>

        <div className="mt-3 flex items-center justify-between gap-2 rounded-[10px] bg-white px-3 py-2.5">
          <Feature icon={BedDouble} label={`${property.beds} Beds`} />
          <Feature icon={Bath} label={`${property.baths} Bath`} />
          <Feature icon={Wifi} label={property.wifi || "WiFi"} />
        </div>

        <div className={`flex flex-wrap items-center justify-between gap-3 ${isList ? "mt-auto pt-5" : "mt-4"}`}>
          <p className="leading-none">
            <span className="font-display text-[19px] font-extrabold tracking-tight text-ink">{property.price}</span>
            {property.perMonth && <span className="text-[11px] font-medium text-muted"> / per Month</span>}
          </p>
          <Link
            to={`/properties/${property.id}`}
            className="rounded-full border border-flame bg-white px-4 py-2 text-[12px] font-semibold text-flame transition-all duration-300 hover:bg-flame hover:text-white hover:shadow-[0_8px_18px_-8px_rgba(222,106,47,0.8)] active:scale-95"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
