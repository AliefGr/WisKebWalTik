import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

type Props = {
  title: string;
  action?: string;
  onAction?: () => void;
  href?: string;
};

/** Heading section detail: judul kiri + aksi "Lihat Semua →" kanan. */
export default function DetailSectionHead({ title, action, onAction, href }: Props) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h2 className="font-display text-[19px] font-bold tracking-tight text-ink">{title}</h2>
      {action &&
        (href ? (
          <Link
            to={href}
            className="flex shrink-0 items-center gap-1 text-[12px] font-bold text-brand-700 transition-colors hover:text-brand-800"
          >
            {action} <ChevronRight size={13} />
          </Link>
        ) : (
          <button
            type="button"
            onClick={onAction}
            className="flex shrink-0 items-center gap-1 text-[12px] font-bold text-brand-700 transition-colors hover:text-brand-800"
          >
            {action} <ChevronRight size={13} />
          </button>
        ))}
    </div>
  );
}

