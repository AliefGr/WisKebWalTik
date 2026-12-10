// Bentuk visitor sesuai BE (booking.schema.ts): min 1 pengunjung.
// 1 visitor = 1 e-ticket (keputusan P0 Per-Visitor).
export interface BookingVisitorPayload {
    fullName: string;
    identityNumber?: string;
    phone?: string;
}

export interface BookingVisitor extends BookingVisitorPayload {
    id: string;
    bookingId: string;
}
