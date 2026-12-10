import { Link } from "react-router-dom";

type Props = {
  dark?: boolean;
  className?: string;
  imgClassName?: string;
};

export default function Logo({ dark, className, imgClassName }: Props) {
  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2 transition-opacity hover:opacity-90 ${className ?? ""}`}
      aria-label="Beranda Lawet"
    >
      <img
        src="/logo.png"
        alt="Lawet Logo"
        className={`w-auto object-contain transition-all duration-300 ${
          imgClassName ?? "h-8 sm:h-9"
        } ${dark ? "brightness-0 invert drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]" : ""}`}
      />
    </Link>
  );
}

