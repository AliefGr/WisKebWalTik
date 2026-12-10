import { apiFetch, authHeader } from "../lib/api";

export interface CreatePaymentResult {
    payment: {
        id: string;
        orderId: string;
        status: string;
        amount: number;
        expiredAt: string;
    };
    // Null bila DOKU tidak merespons (fallback lokal) — FE tampilkan mode simulasi.
    doku: { paymentUrl: string; tokenId: string; expiredDate?: string } | null;
    warning?: string;
}

// POST /payments — bookingId di BODY. 1 booking = 1 payment.
export const createPaymentApi = async (token: string, bookingId: string): Promise<CreatePaymentResult> => {
    return apiFetch<CreatePaymentResult>(`/payments`, {
        method: "POST",
        headers: authHeader(token),
        body: JSON.stringify({ bookingId }),
    });
};

// POST /payments/webhook — simulasi callback gateway untuk dev/lokal
export const simulateWebhookPaymentApi = async (
    orderId: string,
    paymentMethod = "VIRTUAL_ACCOUNT_BCA"
): Promise<{ success: boolean; eventType: string }> => {
    return apiFetch<{ success: boolean; eventType: string }>(`/payments/webhook`, {
        method: "POST",
        body: JSON.stringify({
            order: { invoice_number: orderId },
            transaction: {
                status: "SUCCESS",
                payment_method: paymentMethod,
                transaction_id: `SIM-${Date.now()}`,
            },
        }),
    });
};
