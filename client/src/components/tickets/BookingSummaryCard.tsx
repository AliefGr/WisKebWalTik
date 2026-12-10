import type { ReactNode } from "react";
import { CalendarDays, MapPin, Ticket, ShieldCheck } from "lucide-react";
import { formatIDR } from "../../lib/format";

export type SummaryItem = {
    name: string;
    quantity: number;
    price: number;
    subtotal: number;
};

type Props = {
    orderNo?: string;
    destinationTitle?: string;
    destinationImage?: string;
    destinationAddress?: string;
    visitDateLabel?: string;
    items: SummaryItem[];
    totalAmount: number;
    children?: ReactNode;
};

export default function BookingSummaryCard({
    orderNo,
    destinationTitle = "Destinasi Pilihan",
    destinationImage,
    destinationAddress,
    visitDateLabel,
    items,
    totalAmount,
    children,
}: Props) {
    const totalQty = items.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <div className="overflow-hidden rounded-[16px] border border-line bg-white shadow-[0_8px_30px_-12px_rgba(29,29,38,0.12)]">
            {/* Header banner */}
            <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-brand-700 to-brand-500 px-5 py-4 text-white">
                <div className="flex items-center gap-2.5 min-w-0">
                    <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/20 backdrop-blur-sm">
                        <Ticket size={18} />
                    </div>
                    <div className="min-w-0">
                        <p className="font-display text-[14px] font-bold truncate">Ringkasan Pesanan</p>
                        <p className="text-[11px] text-white/80 font-mono">
                            {orderNo ? `No. ${orderNo}` : "Draft Pemesanan"}
                        </p>
                    </div>
                </div>
                <span className="shrink-0 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-sm">
                    {totalQty} Tiket
                </span>
            </div>

            {/* Destination Info */}
            <div className="flex gap-3.5 border-b border-line p-4">
                {destinationImage ? (
                    <img
                        src={destinationImage}
                        alt={destinationTitle}
                        className="h-14 w-20 shrink-0 rounded-[10px] object-cover"
                        loading="lazy"
                    />
                ) : (
                    <div className="grid h-14 w-20 shrink-0 place-items-center rounded-[10px] bg-brand-50 text-brand-700">
                        <Ticket size={24} />
                    </div>
                )}
                <div className="min-w-0 flex-1">
                    <h4 className="font-display text-[13.5px] font-bold text-ink truncate">
                        {destinationTitle}
                    </h4>
                    {destinationAddress && (
                        <p className="mt-1 flex items-center gap-1 text-[11.5px] text-muted line-clamp-1">
                            <MapPin size={11} className="shrink-0 text-brand-700" />
                            {destinationAddress}
                        </p>
                    )}
                </div>
            </div>

            {/* Visit Date & Pax Info */}
            {visitDateLabel && (
                <div className="flex items-center justify-between border-b border-line bg-brand-50/50 px-5 py-3 text-[12.5px]">
                    <span className="flex items-center gap-1.5 text-muted">
                        <CalendarDays size={13} className="text-brand-700" />
                        Tanggal Kunjungan
                    </span>
                    <span className="font-semibold text-ink">{visitDateLabel}</span>
                </div>
            )}

            {/* Ticket Breakdown */}
            <div className="p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-muted">Rincian Tiket</p>
                <div className="mt-3 space-y-2.5">
                    {items.map((item, idx) => (
                        <div key={idx} className="flex items-start justify-between gap-3 text-[13px]">
                            <div className="min-w-0 flex-1">
                                <p className="font-medium text-ink truncate">{item.name}</p>
                                <p className="text-[11px] text-muted">
                                    {item.quantity} × {item.price === 0 ? "Gratis" : formatIDR(item.price)}
                                </p>
                            </div>
                            <span className="font-semibold text-ink shrink-0">
                                {item.subtotal === 0 ? "Gratis" : formatIDR(item.subtotal)}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Total */}
                <div className="mt-4 border-t border-dashed border-line pt-4">
                    <div className="flex items-baseline justify-between gap-3">
                        <div>
                            <p className="text-[12px] text-muted">Total Pembayaran</p>
                            <p className="text-[10px] text-muted">Termasuk pajak & biaya layanan</p>
                        </div>
                        <p className="font-display text-[20px] font-extrabold text-brand-700">
                            {totalAmount === 0 ? "Gratis" : formatIDR(totalAmount)}
                        </p>
                    </div>
                </div>

                {/* Guarantee badge */}
                <div className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-[11.5px] text-emerald-800">
                    <ShieldCheck size={15} className="shrink-0 text-emerald-600" />
                    <span>Pemesanan aman & konfirmasi tiket instan</span>
                </div>
            </div>

            {children}
        </div>
    );
}
