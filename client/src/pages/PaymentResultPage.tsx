import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, XCircle, Clock, Ticket, Receipt } from "lucide-react";
import Header from "../components/layout/Header";

// Landing setelah kembali dari halaman DOKU Payment Gateway
export function PaymentResultPage({ status }: { status: "success" | "failed" | "pending" }) {
    const [params] = useSearchParams();
    const orderId = params.get("orderId") ?? params.get("invoice_number");

    const isSuccess = status === "success";
    const isFailed = status === "failed";
    const isPending = status === "pending";

    return (
        <div className="min-h-screen bg-page pb-20">
            <Header variant="solid" />

            <main className="mx-auto max-w-[560px] px-5 pt-12 text-center">
                <div className="overflow-hidden rounded-[24px] border border-line bg-white p-8 shadow-lg">
                    {/* Status Icon */}
                    <div className="mx-auto grid h-20 w-20 place-items-center rounded-full">
                        {isSuccess && (
                            <span className="grid h-20 w-20 place-items-center rounded-full bg-emerald-100 text-emerald-600 animate-scaleUp">
                                <CheckCircle2 size={42} strokeWidth={2.2} />
                            </span>
                        )}
                        {isFailed && (
                            <span className="grid h-20 w-20 place-items-center rounded-full bg-red-100 text-red-500 animate-scaleUp">
                                <XCircle size={42} strokeWidth={2.2} />
                            </span>
                        )}
                        {isPending && (
                            <span className="grid h-20 w-20 place-items-center rounded-full bg-amber-100 text-amber-500 animate-scaleUp">
                                <Clock size={42} strokeWidth={2.2} />
                            </span>
                        )}
                    </div>

                    {/* Title & Desc */}
                    <h1 className="mt-6 font-display text-[24px] font-extrabold tracking-tight text-ink">
                        {isSuccess && "Pembayaran Berhasil!"}
                        {isFailed && "Pembayaran Belum Berhasil"}
                        {isPending && "Menunggu Verifikasi Pembayaran"}
                    </h1>

                    {orderId && (
                        <div className="mt-2 inline-block rounded-full bg-page px-3 py-1 font-mono text-[12px] font-bold text-muted border border-line">
                            No. Transaksi: {orderId}
                        </div>
                    )}

                    <p className="mt-3 text-[14px] leading-relaxed text-muted">
                        {isSuccess &&
                            "Terima kasih atas pembayaran Anda. E-ticket resmi sedang diterbitkan dan siap digunakan untuk masuk ke kawasan wisata."}
                        {isFailed &&
                            "Transaksi pembayaran tidak selesai atau dibatalkan. Tidak ada dana yang terpotong. Anda dapat mencoba bayar kembali."}
                        {isPending &&
                            "Kami sedang memproses verifikasi transaksi Anda. E-ticket akan otomatis aktif setelah pembayaran terkonfirmasi."}
                    </p>

                    {/* Actions */}
                    <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
                        {isSuccess && (
                            <Link
                                to="/my-tickets"
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-700 px-7 py-3 text-[13.5px] font-bold text-white shadow-md hover:bg-brand-800 transition-all"
                            >
                                <Ticket size={16} />
                                Buka E-Tiket Saya
                            </Link>
                        )}

                        <Link
                            to="/bookings"
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white px-6 py-3 text-[13.5px] font-semibold text-ink hover:bg-page transition-colors"
                        >
                            <Receipt size={16} />
                            Lihat Semua Pesanan
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}
