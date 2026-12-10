export type TicketOption = {
  id: string;
  name: string;
  price: number;
  oldPrice: number;
  childPrice: number;
  childOldPrice: number;
  rules: string[];
  note: string;
};

export type TicketProduct = {
  id: string;
  name: string;
  location: string;
  img: string;
  rating: number;
  reviews: string;
  about: string;
  options: TicketOption[];
};

export const PRODUCT: TicketProduct = {
  id: "prambanan",
  name: "Tiket Candi Prambanan",
  location: "Bokoharjo, Prambanan, Sleman, DI Yogyakarta",
  img: "https://images.pexels.com/photos/38087301/pexels-photo-38087301.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  rating: 4.8,
  reviews: "5.4k",
  about:
    "Candi Prambanan adalah salah satu daya tarik paling menakjubkan di Indonesia, yang menampilkan kemegahan kompleks candi Hindu abad ke-9. Sebagai yang terbesar di Indonesia, Situs Warisan Dunia UNESCO ini mengundang para wisatawan untuk menjelajahi area yang luas dengan menara tinggi, relief-relief klasik, dan gerbang agung yang memukau. Nikmati matahari terbenam ikonik di sisi barat atau jelajahi Museum Prambanan untuk mengenal lebih dekat kisah Roro Jonggrang.",
  options: [
    {
      id: "wni",
      name: "Tiket Masuk Prambanan (Warga Negara Indonesia)",
      price: 48000,
      oldPrice: 50000,
      childPrice: 24000,
      childOldPrice: 25000,
      rules: ["Tidak Bisa Reschedule", "Tidak Bisa Refund"],
      note: "Dewasa berlaku untuk usia 11 tahun ke atas, Anak untuk 3–10 tahun. Tiket berupa e-ticket QR digital.",
    },
    {
      id: "wma",
      name: "Tiket Masuk Prambanan (Wisatawan Mancanegara)",
      price: 384000,
      oldPrice: 400000,
      childPrice: 192000,
      childOldPrice: 200000,
      rules: ["Tidak Bisa Reschedule", "Tidak Bisa Refund"],
      note: "Berlaku bagi wisatawan non-kewarganegaraan Indonesia. Tunjukkan e-ticket saat kedatangan.",
    },
  ],
};

export type Addon = {
  id: "cancel" | "ins";
  name: string;
  desc: string;
  price: number;
  points: string[];
};

export const ADDONS: Addon[] = [
  {
    id: "cancel",
    name: "Perlindungan Pembatalan Tiket",
    desc: "Dapatkan 100% biaya penggantian tiket Anda jika tidak bisa hadir karena sakit, kecelakaan, atau kendala perjalanan menuju lokasi acara.",
    price: 13000,
    points: [
      "Santunan pembatalan tiket karena sakit, kecelakaan, atau gangguan perjalanan ke tempat acara",
      "Santunan 100% biaya tiket",
    ],
  },
  {
    id: "ins",
    name: "Asuransi Kecelakaan dan Pencurian",
    desc: "Nikmati momen seru tanpa rasa khawatir dengan perlindungan dari kecelakaan dan kehilangan barang.",
    price: 9500,
    points: [
      "Santunan hingga Rp 50.000.000 jika terjadi kematian atau kecacatan akibat kecelakaan",
      "Penggantian hingga Rp 5.000.000 untuk biaya pengobatan jika kecelakaan dan perlu perawatan",
    ],
  },
];

export type PayMethod = {
  id: string;
  name: string;
  mark: string;
  markClass: string;
  disabled?: boolean;
  hint?: string;
};

export type PayGroup = {
  id: string;
  label: string;
  methods: PayMethod[];
};

export const PAY_GROUPS: PayGroup[] = [
  {
    id: "va",
    label: "Virtual Account",
    methods: [
      { id: "bca", name: "BCA Virtual Account", mark: "BCA", markClass: "text-[#0072FF] font-extrabold text-[13px]" },
      { id: "mandiri", name: "Mandiri Virtual Account", mark: "mandiri", markClass: "text-[#F59E0B] font-bold text-[13px]" },
      { id: "bri", name: "BRI Virtual Account", mark: "BRIVA", markClass: "text-[#00A650] font-extrabold text-[12px]" },
      { id: "bni", name: "BNI Virtual Account", mark: "BNI", markClass: "text-[#E6003A] font-extrabold text-[13px]" },
      { id: "cimb", name: "CIMB Niaga Virtual Account", mark: "cimb nIaGa", markClass: "text-[#F5A800] font-bold text-[12px]" },
    ],
  },
  {
    id: "other",
    label: "",
    methods: [
      { id: "card", name: "Kartu Kredit/Debit", mark: "VISA  MC  JCB  AMEX", markClass: "text-[10px] font-extrabold tracking-wide text-[#1A1F71]" },
      { id: "bft", name: "Transfer dari semua bank", mark: "BT", markClass: "grid h-5 w-5 place-items-center rounded-full bg-[#00579B] text-[8px] font-bold text-white" },
      { id: "atm", name: "ATM", mark: "mandiri", markClass: "text-[#F59E0B] font-bold text-[12px]" },
      { id: "mini", name: "Minimarket", mark: "Alfamart · Alfamidi · Indomaret", markClass: "text-[10px] font-semibold text-neutral-500" },
      {
        id: "cicilan",
        name: "Cicilan Kartu Kredit",
        mark: "",
        markClass: "",
        disabled: true,
        hint: "Di bawah jumlah minimal",
      },
    ],
  },
];

export function findMethod(id: string): PayMethod {
  for (const g of PAY_GROUPS) {
    const m = g.methods.find((x) => x.id === id);
    if (m) return m;
  }
  return PAY_GROUPS[0].methods[0];
}
