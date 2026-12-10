// Helper fetch terpusat — semua api/*.ts wajib pakai ini.
// Kenapa: biar base URL cukup dari 1 env (VITE_API_URL), timeout seragam,
// dan cek error seragam (!response.ok). Menghindari bug lama seperti
// `if (!result)` yang tidak pernah throw, atau URL `/${URL_API}/...` yang dobel slash.

export const API_URL =
  import.meta.env.VITE_API_URL ?? "http://localhost:5001/api";

type ApiEnvelope<T> = {
  success: boolean;
  message?: string;
  data: T;
};

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  // Timeout 10 detik biar UI tidak hang kalau BE mati
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    signal: AbortSignal.timeout(10000),
    headers: {
      "Content-Type": "application/json",
      ...(options.headers ?? {}),
    },
  });

  // BE selalu balas JSON { success, data/message }, tapi jaga-jaga kalau bukan JSON
  const result = (await response.json().catch(() => null)) as ApiEnvelope<T> | null;

  if (!response.ok) {
    throw new Error(result?.message || `Request gagal (${response.status})`);
  }

  return result?.data as T;
}

export function authHeader(token: string) {
  return { Authorization: `Bearer ${token}` };
}
