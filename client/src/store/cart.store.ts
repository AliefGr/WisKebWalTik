import { create } from "zustand";

export interface CartItem {
    ticketId: string;
    quantity: number;
}

interface CartState {
    destinationId: string | null;
    // Tanggal dipilih lebih dulu di halaman detail, lalu dibawa ke checkout.
    visitDate: string | null;
    items: CartItem[];
    // Ganti isi cart. Beda destinasi = cart di-reset (1 booking = 1 destinasi,
    // karena aturan hari-tutup/validity dicek per destinasi di BE).
    // visitDate opsional: kalau tidak dikirim, tanggal lama dipertahankan hanya
    // untuk destinasi yang sama.
    setCart: (destinationId: string, items: CartItem[], visitDate?: string) => void;
    setVisitDate: (visitDate: string) => void;
    clearCart: () => void;
    totalQty: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
    destinationId: null,
    visitDate: null,
    items: [],
    setCart: (destinationId, items, visitDate) =>
        set((state) => ({
            destinationId,
            visitDate:
                visitDate ??
                (state.destinationId === destinationId ? state.visitDate : null),
            items: items.filter((i) => i.quantity > 0),
        })),
    setVisitDate: (visitDate) => set({ visitDate }),
    clearCart: () => set({ destinationId: null, visitDate: null, items: [] }),
    totalQty: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
}));
