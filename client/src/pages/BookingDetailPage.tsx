import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import {
    AlertCircle,
    ArrowLeft,
    CheckCircle2,
    Clock,
    CreditCard,
    Loader2,
    QrCode,
    ShieldCheck,
    XCircle,
} from "lucide-react";
import { useBookingById } from "../hooks/useBookings";
import { useCancelBooking, useConfirmFree, useCreatePayment, useSimulatePayment } from "../hooks/useTicketing";
import { formatIDR } from "../lib/format";
import StepBar from "../components/tickets/StepBar";
import BookingSummaryCard from "../components/tickets/BookingSummaryCard";
import type { CreatePaymentResult } from "../api/payment.api";
import type { ApiBookingItem } from "../api/booking.api";
import type { BookingVisitor } from "../types/visitor";

// Opsi metode pembayaran untuk simulasi dan tampilan UX profesional
const PAYMENT_METHODS = [
    { id: "VIRTUAL_ACCOUNT_BCA", name: "BCA Virtual Account", group: "Virtual Account", badge: "Otomatis" },
    { id: "VIRTUAL_ACCOUNT_MANDIRI", name: "Mandiri Virtual Account", group: "Virtual Account", badge: "Otomatis" },
    { id: "VIRTUAL_ACCOUNT_BRI", name: "BRI Virtual Account", group: "Virtual Account", badge: "Otomatis" },
    { id: "QRIS", name: "QRIS (GoPay, OVO, ShopeePay, Dana)", group: "Instant", badge: "Scan QR" },
    { id: "CREDIT_CARD", name: "Kartu Kredit / Debit Online", group: "Cards", badge: "Visa/Mastercard" },
];

export default function BookingDetailPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const { data: booking, isLoading, isError, error, refetch } = useBookingById(id ?? "");
    const createPayment = useCreatePayment();
    const confirmFree = useConfirmFree();
    const cancelBooking = useCancelBooking();
    const simulatePayment = useSimulatePayment();

    const [selectedMethod, setSelectedMethod] = useState("VIRTUAL_ACCOUNT_BCA");
    const [dokuSession, setDokuSession] = useState<{
        paymentUrl?: string;
        orderId?: string;
        warning?: string;
    } | null>(null);

    // Countdown timer 24 jam (atau sisa expiredAt dari payment/booking)
    const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number }>({
        hours: 23,
        minutes: 59,
        seconds: 59,
    });

    useEffect(() => {
        if (!booking || booking.status !== "PENDING") return;

        // Hitung expiry: 24 jam dari payment.expiredAt atau booking.createdAt
        const expiryTarget = booking.payment?.expiredAt
            ? new Date(booking.payment.expiredAt).getTime()
            : new Date(booking.createdAt ?? Date.now()).getTime() + 24 * 60 * 60 * 1000;

        const updateTimer = () => {
            const now = Date.now();
            const diff = Math.max(0, expiryTarget - now);
            const hours = Math.floor(diff / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);
            setTimeLeft({ hours, minutes, seconds });
        };

        updateTimer();
        const interval = setInterval(updateTimer, 1000);
        return () => clearInterval(interval);
    }, [booking]);

    if (!id) {
        return (
            <div className="min-h-screen bg-page">
                <StepBar active={1} />
                <div className="mx-auto max-w-[480px] px-5 py-20 text-center">
                    <p className="text-[14px] text-muted">ID Booking tidak ditemukan.</p>
                    <Link to="/bookings" className="mt-4 inline-block font-bold text-brand-700 hover:underline">
                        Lihat Daftar Booking
                    </Link>
                </div>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="min-h-screen bg-page">
                <StepBar active={1} />
                <div className="mx-auto max-w-[1140px] px-5 py-12">
                    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
                        <div className="space-y-4">
                            <div className="h-28 rounded-[16px] bg-white animate-pulse" />
                            <div className="h-64 rounded-[16px] bg-white animate-pulse" />
                        </div>
                        <div className="h-80 rounded-[16px] bg-white animate-pulse" />
                    </div>
                </div>
            </div>
        );
    }

    if (isError || !booking) {
        return (
            <div className="min-h-screen bg-page">
                <StepBar active={1} />
                <div className="mx-auto max-w-[480px] px-5 py-20 text-center">
                    <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-red-50 text-red-500">
                        <AlertCircle size={28} />
                    </span>
                    <h2 className="mt-4 font-display text-[18px] font-bold text-ink">Gagal Memuat Pesanan</h2>
                    <p className="mt-1 text-[13px] text-muted">{error?.message ?? "Booking tidak ditemukan."}</p>
                    <Link to="/bookings" className="mt-5 inline-block rounded-full bg-brand-700 px-6 py-2.5 text-[13px] font-bold text-white hover:bg-brand-800">
                        Kembali ke Pesanan Saya
                    </Link>
                </div>
            </div>
        );
    }

    const isPending = booking.status === "PENDING";
    const isConfirmed = booking.status === "CONFIRMED";
    const isCancelled = booking.status === "CANCELLED";
    const isFree = booking.totalAmount === 0;

    const busy =
        createPayment.isPending ||
        confirmFree.isPending ||
        cancelBooking.isPending ||
        simulatePayment.isPending;

    // Aksi Klik Bayar (DOKU Checkout)
    const handlePayNow = () => {
        createPayment.mutate(booking.id, {
            onSuccess: (result: CreatePaymentResult) => {
                if (result.doku?.paymentUrl) {
                    // Redirect langsung ke gateway DOKU asli
                    window.location.href = result.doku.paymentUrl;
                } else {
                    // Mode lokal / sandbox fallback
                    setDokuSession({
                        orderId: result.payment.orderId,
                        warning: result.warning,
                    });
                    refetch();
                }
            },
            onError: (err: Error) => {
                alert(`Gagal membuat sesi pembayaran: ${err.message}`);
            },
        });
    };

    // Simulasi Bayar Cepat (Webhook Dev)
    const handleSimulatePayment = () => {
        const orderId = booking.payment?.orderId || dokuSession?.orderId;
        if (!orderId) {
            // Jika belum punya payment record, buat payment dulu lalu selesaikan simulasi
            createPayment.mutate(booking.id, {
                onSuccess: (result: CreatePaymentResult) => {
                    simulatePayment.mutate(
                        { orderId: result.payment.orderId, paymentMethod: selectedMethod },
                        {
                            onSuccess: () => {
                                refetch();
                                navigate("/my-tickets");
                            },
                        }
                    );
                },
            });
            return;
        }

        simulatePayment.mutate(
            { orderId, paymentMethod: selectedMethod },
            {
                onSuccess: () => {
                    refetch();
                    navigate("/my-tickets");
                },
                onError: (err: Error) => {
                    alert(`Simulasi bayar gagal: ${err.message}`);
                },
            }
        );
    };

    // Konfirmasi Tiket Gratis
    const handleConfirmFree = () => {
        confirmFree.mutate(booking.id, {
            onSuccess: () => {
                refetch();
                navigate("/my-tickets");
            },
            onError: (err: Error) => {
                alert(`Gagal menerbitkan tiket gratis: ${err.message}`);
            },
        });
    };

    // Batalkan Pesanan
    const handleCancel = () => {
        if (!confirm("Apakah Anda yakin ingin membatalkan pesanan ini? Kuota tiket akan dikembalikan.")) return;
        cancelBooking.mutate(booking.id, {
            onSuccess: () => {
                refetch();
            },
            onError: (err: Error) => {
                alert(`Gagal membatalkan pesanan: ${err.message}`);
            },
        });
    };

    const summaryItems = (booking.items ?? []).map((item: ApiBookingItem) => ({
        name: item.ticket?.name ?? "Tiket",
        quantity: item.quantity,
        price: item.price,
        subtotal: item.subtotal,
    }));

    return (
        <div className="min-h-screen bg-page pb-20">
            <StepBar active={isConfirmed ? 2 : 1} />

            <main className="mx-auto max-w-[1140px] px-5 pt-6 lg:px-6">
                {/* Back link */}
                <Link
                    to="/bookings"
                    className="inline-flex items-center gap-2 text-[13px] font-semibold text-muted hover:text-brand-700 transition-colors"
                >
                    <ArrowLeft size={16} />
                    Lihat Semua Pesanan Saya
                </Link>

                <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_360px] items-start">
                    {/* LEFT COLUMN: Payment details & action */}
                    <div className="space-y-6">
                        {/* Status Card Banner */}
                        <div
                            className={`rounded-[16px] border p-5 lg:p-6 shadow-sm transition-all ${
                                isConfirmed
                                    ? "border-emerald-200 bg-emerald-50/60"
                                    : isPending
                                        ? "border-amber-200 bg-amber-50/50"
                                        : "border-neutral-200 bg-white"
                            }`}
                        >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div className="flex items-start gap-3">
                                    <span
                                        className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${
                                            isConfirmed
                                                ? "bg-emerald-600 text-white"
                                                : isPending
                                                    ? "bg-amber-500 text-white"
                                                    : "bg-neutral-200 text-neutral-600"
                                        }`}
                                    >
                                        {isConfirmed ? (
                                            <CheckCircle2 size={22} />
                                        ) : isPending ? (
                                            <Clock size={22} />
                                        ) : (
                                            <XCircle size={22} />
                                        )}
                                    </span>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h2 className="font-display text-[18px] font-bold text-ink">
                                                {isConfirmed
                                                    ? "Pembayaran Terkonfirmasi"
                                                    : isPending
                                                        ? "Menunggu Pembayaran"
                                                        : isCancelled
                                                            ? "Pesanan Dibatalkan"
                                                            : "Pesanan Kadaluarsa"}
                                            </h2>
                                            <span
                                                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                                                    isConfirmed
                                                        ? "bg-emerald-100 text-emerald-800"
                                                        : isPending
                                                            ? "bg-amber-100 text-amber-800"
                                                            : "bg-neutral-100 text-neutral-600"
                                                }`}
                                            >
                                                {booking.status}
                                            </span>
                                        </div>
                                        <p className="mt-1 text-[13px] text-muted">
                                            Kode Booking:{" "}
                                            <span className="font-mono font-bold text-ink">{booking.bookingCode}</span>
                                        </p>
                                    </div>
                                </div>

                                {/* Timer Countdown if pending */}
                                {isPending && (
                                    <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-white px-3.5 py-2 text-[12.5px] font-bold text-amber-700 shadow-sm self-start sm:self-center">
                                        <Clock size={16} className="text-amber-600" />
                                        <span>
                                            Sisa Waktu:{" "}
                                            {String(timeLeft.hours).padStart(2, "0")}:
                                            {String(timeLeft.minutes).padStart(2, "0")}:
                                            {String(timeLeft.seconds).padStart(2, "0")}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Jika PENDING dan Berbayar: Opsi Metode Pembayaran */}
                        {isPending && !isFree && (
                            <div className="rounded-[16px] border border-line bg-white p-5 lg:p-6 shadow-sm">
                                <div className="flex items-center justify-between">
                                    <h3 className="font-display text-[16px] font-bold text-ink">
                                        Pilih Metode Pembayaran
                                    </h3>
                                    <span className="flex items-center gap-1 text-[11.5px] text-muted">
                                        <ShieldCheck size={14} className="text-brand-700" />
                                        DOKU Payment Gateway
                                    </span>
                                </div>
                                <p className="mt-1 text-[12.5px] text-muted">
                                    Pilih metode pembayaran yang paling nyaman untuk Anda.
                                </p>

                                <div className="mt-4 space-y-2.5">
                                    {PAYMENT_METHODS.map((method) => {
                                        const active = selectedMethod === method.id;
                                        return (
                                            <button
                                                key={method.id}
                                                type="button"
                                                onClick={() => setSelectedMethod(method.id)}
                                                className={`flex w-full items-center justify-between gap-3 rounded-[12px] border p-3.5 text-left transition-all ${
                                                    active
                                                        ? "border-brand-600 bg-brand-50/70 shadow-sm"
                                                        : "border-line bg-white hover:border-brand-300"
                                                }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <span
                                                        className={`grid h-5 w-5 place-items-center rounded-full border-2 ${
                                                            active ? "border-brand-700" : "border-neutral-300"
                                                        }`}
                                                    >
                                                        {active && <span className="h-2.5 w-2.5 rounded-full bg-brand-700" />}
                                                    </span>
                                                    <div>
                                                        <span className="block text-[13.5px] font-semibold text-ink">
                                                            {method.name}
                                                        </span>
                                                        <span className="text-[11px] text-muted">{method.group}</span>
                                                    </div>
                                                </div>
                                                <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-[10.5px] font-medium text-neutral-600">
                                                    {method.badge}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Action Buttons */}
                                <div className="mt-6 space-y-3 pt-4 border-t border-line">
                                    <button
                                        type="button"
                                        disabled={busy}
                                        onClick={handlePayNow}
                                        className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-700 py-3.5 text-[14px] font-bold text-white shadow-lg hover:bg-brand-800 disabled:opacity-50 transition-all cursor-pointer"
                                    >
                                        {createPayment.isPending ? (
                                            <>
                                                <Loader2 size={18} className="animate-spin" />
                                                Menyiapkan Pembayaran...
                                            </>
                                        ) : (
                                            <>
                                                <CreditCard size={18} />
                                                Bayar {formatIDR(booking.totalAmount)}
                                            </>
                                        )}
                                    </button>

                                    {/* Developer / Sandbox quick simulation button */}
                                    <div className="rounded-[12px] border border-brand-200 bg-brand-50/50 p-3.5 text-center">
                                        <p className="text-[12px] font-medium text-brand-900">
                                            Pengujian Cepat (Mode Dev / Simulasi)
                                        </p>
                                        <p className="mt-0.5 text-[11px] text-muted">
                                            Klik tombol di bawah untuk menyimulasikan pembayaran lunas seketika tanpa membuka gateway.
                                        </p>
                                        <button
                                            type="button"
                                            disabled={busy}
                                            onClick={handleSimulatePayment}
                                            className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-5 py-2 text-[12.5px] font-bold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-50 transition-all cursor-pointer"
                                        >
                                            {simulatePayment.isPending ? (
                                                <>
                                                    <Loader2 size={14} className="animate-spin" />
                                                    Menyelesaikan...
                                                </>
                                            ) : (
                                                <>
                                                    <CheckCircle2 size={15} />
                                                    Simulasikan Bayar Lunas (Dev)
                                                </>
                                            )}
                                        </button>
                                    </div>

                                    {/* Cancel order */}
                                    <button
                                        type="button"
                                        disabled={busy}
                                        onClick={handleCancel}
                                        className="w-full rounded-full border border-red-200 py-2.5 text-[13px] font-semibold text-red-500 hover:bg-red-50 disabled:opacity-50 transition-colors"
                                    >
                                        {cancelBooking.isPending ? "Membatalkan..." : "Batalkan Pesanan"}
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Jika PENDING dan Gratis */}
                        {isPending && isFree && (
                            <div className="rounded-[16px] border border-teal-200 bg-teal-50/40 p-6 text-center shadow-sm">
                                <h3 className="font-display text-[16px] font-bold text-ink">
                                    Destinasi Bebas Biaya Masuk
                                </h3>
                                <p className="mt-1 text-[13px] text-muted max-w-md mx-auto">
                                    Pesanan Anda tidak dikenakan biaya. Klik tombol di bawah untuk langsung menerbitkan e-ticket Anda.
                                </p>
                                <button
                                    type="button"
                                    disabled={busy}
                                    onClick={handleConfirmFree}
                                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-teal-700 px-8 py-3 text-[14px] font-bold text-white shadow-md hover:bg-teal-800 disabled:opacity-50 transition-all"
                                >
                                    {confirmFree.isPending ? "Menerbitkan E-Ticket..." : "Ambil Tiket Gratis Sekarang"}
                                </button>
                            </div>
                        )}

                        {/* Jika CONFIRMED: Tombol ke E-Ticket */}
                        {isConfirmed && (
                            <div className="rounded-[16px] border border-line bg-white p-6 shadow-sm">
                                <div className="text-center">
                                    <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                                        <CheckCircle2 size={32} />
                                    </span>
                                    <h3 className="mt-3 font-display text-[18px] font-bold text-ink">
                                        Tiket Wisata Siap Digunakan!
                                    </h3>
                                    <p className="mt-1 text-[13px] text-muted max-w-md mx-auto">
                                        E-ticket dengan QR code telah terbit. Tunjukkan e-ticket di pintu masuk kawasan wisata.
                                    </p>
                                    <div className="mt-5 flex flex-wrap justify-center gap-3">
                                        <Link
                                            to="/my-tickets"
                                            className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-6 py-3 text-[13.5px] font-bold text-white shadow-md hover:bg-brand-800 transition-all"
                                        >
                                            <QrCode size={16} />
                                            Lihat E-Tiket Saya
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => window.print()}
                                            className="rounded-full border border-line px-5 py-3 text-[13.5px] font-semibold text-ink hover:bg-page transition-colors"
                                        >
                                            Cetak Bukti Pembayaran
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Data Pemesan & Pengunjung */}
                        <div className="rounded-[16px] border border-line bg-white p-5 lg:p-6 shadow-sm">
                            <h3 className="font-display text-[15px] font-bold text-ink">
                                Informasi Kontak & Pengunjung
                            </h3>
                            <div className="mt-3 grid gap-4 sm:grid-cols-2 text-[13px]">
                                <div className="space-y-1.5">
                                    <p className="text-[11.5px] font-bold uppercase text-muted">Pemesan</p>
                                    <p className="font-semibold text-ink">{booking.contactName ?? "-"}</p>
                                    <p className="text-muted">{booking.contactEmail ?? "-"}</p>
                                    <p className="text-muted">{booking.contactPhone ?? "-"}</p>
                                </div>
                                <div className="space-y-1.5">
                                    <p className="text-[11.5px] font-bold uppercase text-muted">
                                        Daftar Pengunjung ({booking.bookingVisitors?.length ?? 0})
                                    </p>
                                    <ul className="space-y-1 text-ink">
                                        {(booking.bookingVisitors ?? []).map((v: BookingVisitor, i: number) => (
                                            <li key={i} className="flex items-center gap-2">
                                                <span className="h-1.5 w-1.5 rounded-full bg-brand-700" />
                                                <span>{v.fullName}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Order Summary Card */}
                    <div className="sticky top-20">
                        <BookingSummaryCard
                            orderNo={booking.bookingCode}
                            destinationTitle="Destinasi Wisata"
                            visitDateLabel={new Date(booking.visitDate).toLocaleDateString("id-ID", {
                                weekday: "long",
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                            })}
                            items={summaryItems}
                            totalAmount={booking.totalAmount}
                        />
                    </div>
                </div>
            </main>
        </div>
    );
}
