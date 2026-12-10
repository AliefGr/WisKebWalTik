import { Sparkle } from "lucide-react";

type Props = {
  label?: string;
  /** "bottom" (default) mengikuti tepi bawah image card; "top" menempel di bagian atas gambar */
  pos?: "top" | "bottom";
};

/** Pita "POPULAR" lipat — menempel tepi kiri card, lipatan gelap sejajar garis card. */
export default function Ribbon({ label = "POPULAR", pos = "bottom" }: Props) {
  return (
    <span
      className={pos === "top" ? "absolute -left-2.5 top-[14%] z-10" : "absolute -left-2.5 bottom-[12%] z-10"}
    >
      <span className="relative flex items-center gap-1.5 bg-brand-600 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.28)_0)] bg-[length:100%_200%] bg-[position:0_0] py-[7px] pl-4 pr-4 text-[10px] font-extrabold tracking-[0.09em] text-white shadow-[0_10px_22px_-8px_rgba(8,47,94,0.85)] transition-[background-position] duration-100 ease-out group-hover:bg-[position:0_100%]">
        <Sparkle size={10} fill="currentColor" stroke="none" />
        {label}
        <span
          aria-hidden="true"
          className="absolute left-0 top-full h-0 w-0 border-l-[10px] border-t-[7px] border-l-transparent border-t-brand-900"
        />
      </span>
    </span>
  );
}

