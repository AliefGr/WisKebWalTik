// STUB Tahap 0: tipe untuk komponen yatim OrderSummaryCard.
// Bentuk diturunkan dari pemakaian di components/tickets/OrderSummaryCard.tsx.
// Akan diganti model booking asli (BE visitors[]) saat FE Tahap 1.
export interface TicketOptionState {
    name: string;
    rules: string[];
}

export interface OrderState {
    orderNo: string;
    productName: string;
    option: TicketOptionState;
    dateLabel: string;
    adult: number;
    child: number;
}
