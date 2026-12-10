import { ChevronRight } from "lucide-react";
import { ATTRACTIONS } from "../../data/attractions";
import { useReveal, revealClasses } from "../../lib/reveal";
import AttractionCard from "./AttractionCard";

type Props = {
  title: string;
  subtitle?: string;
  excludeId?: string;
  limit?: number;
};

export default function AttractionsSection({ title, subtitle, excludeId, limit }: Props) {
  const { ref, shown } = useReveal<HTMLDivElement>(0.05);
  const list = ATTRACTIONS.filter((a) => a.id !== excludeId).slice(0, limit ?? undefined);

  return (
    <section className="mx-auto max-w-[1240px] px-5 py-12 lg:px-6">
      <div ref={ref} className={revealClasses(shown)}>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-[22px] font-bold tracking-tight text-ink">{title}</h2>
            {subtitle && <p className="mt-1 text-[12.5px] text-muted">{subtitle}</p>}
          </div>
          <a
            href="#/ticket"
            className="hidden shrink-0 items-center gap-1 text-[12px] font-bold text-brand-700 transition-colors hover:text-brand-800 sm:flex"
          >
            Lihat Semua
            <ChevronRight size={14} />
          </a>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((a, i) => (
            <AttractionCard key={a.id} attraction={a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
