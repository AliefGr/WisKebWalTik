import type { ReactNode } from "react";
import { X } from "lucide-react";

type Props = {
  open: boolean;
  onClose?: () => void;
  label: string;
  children: ReactNode;
  wide?: boolean;
};

export default function Modal({ open, onClose, label, children, wide }: Props) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D1D26]/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={label}
    >
      <div
        className={`animate-panel relative w-full rounded-[14px] bg-white p-6 shadow-2xl sm:p-7 ${
          wide ? "max-w-[520px]" : "max-w-[420px]"
        }`}
      >
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full text-muted transition-colors hover:bg-page hover:text-ink"
          >
            <X size={16} />
          </button>
        )}
        {children}
      </div>
    </div>
  );
}
