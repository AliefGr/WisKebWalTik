import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    CalendarDays,
    CheckCircle2,
    Clock,
    CreditCard,
    Receipt,
    Ticket,
    XCircle,
    ChevronRight,
} from "lucide-react";
import { useMyBookings } from "../hooks/useBookings";
import { formatIDR } from "../lib/format";
import Header from "../components/layout/Header";

type FilterStatus = "ALL" | "PENDING" | "CONFIRMED" | "INACTIVE";

export default function BookingsPage() {
    const { data: bookings = [], isLoading, isError, error } = useMyBookings();
    const [filter, setFilter] = useState<FilterStatus>("ALL");

    const filteredBookings = useMemo(() => {
        if (filter === "ALL") return bookings;
        if (filter === "PENDING") return bookings.filter((b) => b.status === "PENDING");
        if (filter === "CONFIRMED") return bookings.filter((b) => b.status === "CONFIRMED");
        return bookings.filter((b) => b.status === "CANCELLED" || b.status === "EXPIRED");
    }, [bookings, filter]);

    const countPending = bookings.filter((b) => b.status === "PENDING").length;

    return (
        <div className="min-h-screen bg-page pb-20">
            <Header variant="solid" />

            <main className="mx-auto max-w-[1040px] px-5 pt-8 lg:px-6">
                {/* Header Title */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="font-display text-[26px] font-extrabold tracking-tight text-ink">
                            Pesanan Saya
                        </h1>
                        <p className="mt-1 text-[13.5px] text-muted">
                            Riwayat pemesanan tiket wisata dan status transaksi Anda.
                        </p>
                    </div>

                    <Link
                        to="/destinations"
                        className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-[13px] font-bold text-white shadow-md hover:bg-brand-800 transition-all self-start sm:self-auto"
                    >
                        <Ticket size={16} />
                        Pesan Tiket Baru
                    </Link>
                </div>

                {/* Filter Tabs */}
                <div className="mt-6 flex flex-wrap items-center gap-2 border-b border-line pb-3">
                    <button
                        type="button"
                        onClick={() => setFilter("ALL")}
                        className={`rounded-full px-4 py-2 text-[13px] font-bold transition-all ${
                            filter === "ALL"
                                ? "bg-brand-700 text-white shadow-sm"
                                : "bg-white text-muted hover:text-ink border border-line"
                        }`}
                    >
                        Semua ({bookings.length})
                    </button>
                    <button
                        type="button"
                        onClick={() => setFilter("PENDING")}
                        className={`rounded-full px-4 py-2 text-[13px] font-bold transition-all flex items-center gap-1.5 ${
                            filter === "PENDING"
                                ? "bg-amber-500 text-white shadow-sm"
                                : "bg-white text-muted hover:text-ink border border-line"
                        }`}
                    >
                        Menunggu Pembayaran
                        {countPending > 0 && (
                            <span className="grid h-4 min-w-4 place-items-center rounded-full bg-white px-1 text-[10px] font-bold text-amber-600">
                                {countPending}
                            </span>
                        )}
                    </button>
                    <button
                        type="button"
                        onClick={() => setFilter("CONFIRMED")}
                        className={`rounded-full px-4 py-2 text-[13px] font-bold transition-all ${
                            filter === "CONFIRMED"
                                ? "bg-emerald-600 text-white shadow-sm"
                                : "bg-white text-muted hover:text-ink border border-line"
                        }`}
                    >
                        Berhasil / Lunas
                    </button>
                    <button
                        type="button"
                        onClick={() => setFilter("INACTIVE")}
                        className={`rounded-full px-4 py-2 text-[13px] font-bold transition-all ${
                            filter === "INACTIVE"
                                ? "bg-neutral-700 text-white shadow-sm"
                                : "bg-white text-muted hover:text-ink border border-line"
                        }`}
                    >
                        Dibatalkan / Kadaluarsa
                    </button>
                </div>

                {/* Content Area */}
                {isLoading && (
                    <div className="mt-6 space-y-4">
                        {Array.from({ length: 3 }).map((_, i) => (
                            <div key={i} className="h-44 rounded-[16px] bg-white border border-line animate-pulse p-6" />
                        ))}
                    </div>
                )}

                {isError && (
                    <div className="mt-8 rounded-[16px] border border-red-200 bg-red-50 p-6 text-center">
                        <p className="text-[14px] text-red-600 font-medium">{error.message}</p>
                        <button
                            type="button"
                            onClick={() => window.location.reload()}
                            className="mt-3 text-[13px] font-bold text-brand-700 hover:underline"
                        >
                            Coba muat ulang
                        </button>
                    </div>
                )}

                {!isLoading && !isError && filteredBookings.length === 0 && (
                    <div className="mt-12 rounded-[20px] border border-line bg-white px-6 py-16 text-center shadow-sm">
                        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-50 text-brand-700">
                            <Receipt size={32} />
                        </span>
                        <h3 className="mt-4 font-display text-[18px] font-bold text-ink">
                            Belum Ada Pesanan
                        </h3>
                        <p className="mx-auto mt-1 max-w-sm text-[13px] text-muted">
                            {filter === "ALL"
                                ? "Anda belum memiliki riwayat pemesanan tiket wisata."
                                : "Tidak ada pesanan dengan status filter ini."}
                        </p>
                        <Link
                            to="/destinations"
                            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-700 px-6 py-2.5 text-[13px] font-bold text-white shadow-md hover:bg-brand-800 transition-all"
                        >
                            Jelajahi Wisata Sekarang
                            <ChevronRight size={16} />
                        </Link>
                    </div>
                )}

                {!isLoading && !isError && filteredBookings.length > 0 && (
                    <div className="mt-6 space-y-4">
                        {filteredBookings.map((b) => {
                            const isPending = b.status === "PENDING";
                            const isConfirmed = b.status === "CONFIRMED";

                            return (
                                <div
                                    key={b.id}
                                    className="overflow-hidden rounded-[16px] border border-line bg-white shadow-sm transition-all hover:border-brand-200 hover:shadow-md"
                                >
                                    {/* Card Header */}
                                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-page/40 px-5 py-3.5">
                                        <div className="flex items-center gap-3">
                                            <span className="text-[12px] text-muted">
                                                {b.createdAt
                                                    ? new Date(b.createdAt).toLocaleDateString("id-ID", {
                                                          day: "numeric",
                                                          month: "short",
                                                          year: "numeric",
                                                      })
                                                    : "Pesanan"}
                                            </span>
                                            <span className="h-3 w-px bg-line" />
                                            <span className="font-mono text-[12px] font-bold text-ink">
                                                {b.bookingCode}
                                            </span>
                                        </div>

                                        {/* Status Badge */}
                                        <span
                                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                                                isConfirmed
                                                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                                    : isPending
                                                        ? "bg-amber-50 text-amber-700 border border-amber-200"
                                                        : "bg-neutral-100 text-neutral-600 border border-neutral-200"
                                            }`}
                                        >
                                            {isConfirmed ? (
                                                <CheckCircle2 size={12} />
                                            ) : isPending ? (
                                                <Clock size={12} />
                                            ) : (
                                                <XCircle size={12} />
                                            )}
                                            {b.status}
                                        </span>
                                    </div>

                                    {/* Card Body */}
                                    <div className="p-5">
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                            {/* Info Tiket */}
                                            <div className="space-y-2 flex-1">
                                                <div className="flex items-center gap-2 text-[13px] font-semibold text-brand-700">
                                                    <CalendarDays size={15} />
                                                    <span>
                                                        Kunjungan:{" "}
                                                        {new Date(b.visitDate).toLocaleDateString("id-ID", {
                                                            weekday: "long",
                                                            day: "numeric",
                                                            month: "long",
                                                            year: "numeric",
                                                        })}
                                                    </span>
                                                </div>

                                                <div className="space-y-1 pt-1">
                                                    {(b.items ?? []).map((item) => (
                                                        <p key={item.id} className="text-[13px] text-ink">
                                                            <span className="font-medium">
                                                                {item.ticket?.name ?? "Tiket Wisata"}
                                                            </span>{" "}
                                                            <span className="text-muted">× {item.quantity}</span>
                                                        </p>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Total & Action */}
                                            <div className="flex flex-row md:flex-col items-center md:items-end justify-between border-t md:border-t-0 border-line pt-3 md:pt-0 gap-3">
                                                <div className="text-left md:text-right">
                                                    <p className="text-[11px] text-muted">Total Pembayaran</p>
                                                    <p className="font-display text-[18px] font-extrabold text-ink">
                                                        {b.totalAmount === 0 ? "Gratis" : formatIDR(b.totalAmount)}
                                                    </p>
                                                </div>

                                                <div className="flex items-center gap-2">
                                                    {isPending && (
                                                        <Link
                                                            to={`/bookings/${b.id}`}
                                                            className="inline-flex items-center gap-1.5 rounded-full bg-brand-700 px-5 py-2 text-[12.5px] font-bold text-white shadow-sm hover:bg-brand-800 transition-all"
                                                        >
                                                            <CreditCard size={14} />
                                                            Bayar Sekarang
                                                        </Link>
                                                    )}

                                                    {isConfirmed && (
                                                        <Link
                                                            to="/my-tickets"
                                                            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-[12.5px] font-bold text-white shadow-sm hover:bg-emerald-700 transition-all"
                                                        >
                                                            <Ticket size={14} />
                                                            Lihat E-Tiket
                                                        </Link>
                                                    )}

                                                    <Link
                                                        to={`/bookings/${b.id}`}
                                                        className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-4 py-2 text-[12.5px] font-semibold text-ink hover:bg-page transition-colors"
                                                    >
                                                        Detail
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </main>
        </div>
    );
}
