const IMG = {
  main: "https://images.pexels.com/photos/38087301/pexels-photo-38087301.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  overcast:
    "https://images.pexels.com/photos/38205291/pexels-photo-38205291.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  mono: "https://images.pexels.com/photos/6779738/pexels-photo-6779738.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  sunset:
    "https://images.pexels.com/photos/19142374/pexels-photo-19142374.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
};

export const GALLERY = [
  IMG.main,
  IMG.overcast,
  IMG.sunset,
  IMG.mono,
  "https://images.pexels.com/photos/32290789/pexels-photo-32290789.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
];

export const PHOTO_ROW = [IMG.overcast, IMG.sunset, IMG.mono, IMG.main];

export const EXPERIENCE = {
  bullets: [
    "Jelajahi kompleks candi dari segala penjuru, dari relief klasik hingga menara agung",
    "Nikmati matahari terbenam ikonik di sisi barat kawasan",
    "Kunjungi Museum Prambanan untuk mengenal kisah Roro Jonggrang",
  ],
  photos: [
    { img: IMG.main, label: "Candi Prambanan" },
    { img: IMG.sunset, label: "Sunset View" },
    { img: IMG.mono, label: "Lawang Sekateng" },
    { img: IMG.overcast, label: "Aula Ramayana" },
  ],
};

export type Review = {
  id: number;
  initials: string;
  name: string;
  rating: string;
  ago: string;
  tag?: "order" | "crowd";
  text: string;
  photo?: string;
};

export const REVIEWS: Review[] = [
  {
    id: 1,
    initials: "AM",
    name: "Amelia M.",
    rating: "5,0",
    ago: "Dibeli 1 hari lalu",
    tag: "order",
    text: "Pelayanan yang sangat memuaskan. Pembayaran online cepat, e-ticket langsung masuk email, dan scan di gerbang hanya butuh beberapa detik.",
    photo: IMG.overcast,
  },
  {
    id: 2,
    initials: "M•",
    name: "M••••",
    rating: "5,0",
    ago: "Dibeli 3 hari lalu",
    text: "Fasilitas tempat wisata sangat bagus, area sangat bersih dan nyaman untuk keluarga. Parkirnya juga luas.",
  },
  {
    id: 3,
    initials: "TD",
    name: "Tiara D.",
    rating: "5,0",
    ago: "Dibeli 4 hari lalu",
    tag: "crowd",
    text: "Mendapatkan akses awal saat ramai, area tetap tertata rapi. Dengan pemesanan online antrean jauh lebih singkat dibanding loket.",
    photo: IMG.sunset,
  },
  {
    id: 4,
    initials: "DK",
    name: "Delisa K.",
    rating: "5,0",
    ago: "Dibeli 1 minggu lalu",
    text: "Harga tiket masuk yang sangat terjangkau sebanding dengan kemegahan yang ditawarkan. Berdiri 2x untuk 2x masuk, worth it!",
  },
  {
    id: 5,
    initials: "SW",
    name: "Sam W.",
    rating: "5,0",
    ago: "Dibeli 1 minggu lalu",
    tag: "crowd",
    text: "Para staf sangat ramah, The Gungungan Indah sekali dilihat dari atas, dan pengelolaan antrean rapi.",
  },
  {
    id: 6,
    initials: "SY",
    name: "syph",
    rating: "5,0",
    ago: "Dibeli 2 minggu lalu",
    text: "Gak emosi, cuy. Lancar ya buat masuk, scan e-ticket aja di gerbang, langsung jalan.",
  },
  {
    id: 7,
    initials: "C•",
    name: "C••••",
    rating: "4,0",
    ago: "Dibeli 2 minggu lalu",
    tag: "order",
    text: "Pihak tiket sangat responsif, proses klaim cepat. Area parkir cukup luas meski di akhir pekan.",
  },
  {
    id: 8,
    initials: "SP",
    name: "septiano p.p.",
    rating: "4,0",
    ago: "Dibeli 3 minggu lalu",
    tag: "crowd",
    text: "Staf sangat responsif dan membantu mengarahkan. E-ticket mudah dipindai, tinggal tunjukkan HP.",
  },
  {
    id: 9,
    initials: "W•",
    name: "W••••",
    rating: "5,0",
    ago: "Dibeli 3 minggu lalu",
    text: "Lokasi sangat strategis dan dekat dengan tempat wisata lain di Yogyakarta, bisa sekalian ke Ratu Boko.",
  },
  {
    id: 10,
    initials: "TT",
    name: "Traveler Terverifikasi",
    rating: "5,0",
    ago: "Dibeli 4 minggu lalu",
    tag: "order",
    text: "Tiket bisa dibeli cepat tanpa antre, e-ticket langsung ke email. Pukul 06:30 sudah bisa masuk, area sangat tenang dan sejuk.",
    photo: IMG.main,
  },
  {
    id: 11,
    initials: "AS",
    name: "Alia S.",
    rating: "5,0",
    ago: "Dibeli 4 minggu lalu",
    text: "Saya sangat suka, sangat menyegarkan berada di area cagar budaya yang terawat rapi dan aman.",
  },
  {
    id: 12,
    initials: "UE",
    name: "uang e.",
    rating: "4,0",
    ago: "Dibeli 5 minggu lalu",
    text: "Obyek wisata sangat bagus dan artistik, cocok untuk foto keluarga.",
    photo: IMG.mono,
  },
  {
    id: 13,
    initials: "AR",
    name: "Archie R. R.",
    rating: "5,0",
    ago: "Dibeli 6 minggu lalu",
    text: "Area parkir yang cukup luas, loket e-ticket cepat. Anak-anak bisa eksplor area relief dengan aman.",
  },
  {
    id: 14,
    initials: "B•",
    name: "B••••",
    rating: "4,0",
    ago: "Dibeli 6 minggu lalu",
    tag: "order",
    text: "Harga sesuai harga resmi, tanpa biaya tambahan. Proses refund jelas tertulis di halaman tiket.",
  },
  {
    id: 15,
    initials: "M•",
    name: "M••••",
    rating: "5,0",
    ago: "Dibeli 2 bulan lalu",
    text: "Menteng, santai ke sini kalau sore di Jogja. Matahari terbenam di sisi barat benar-benar memukau.",
    photo: IMG.sunset,
  },
  {
    id: 16,
    initials: "MT",
    name: "Maimurat T.",
    rating: "5,0",
    ago: "Dibeli 2 bulan lalu",
    text: "Tersangat puas, loket e-ticket sangat cepat. Sangat direkomendasikan untuk keluarga dan sekolah.",
  },
];

export const REVIEW_TABS = [
  { id: "all", label: "Semua" },
  { id: "order", label: "Proses Pemesanan (4.676)" },
  { id: "crowd", label: "Pengelolaan Keramaian (55)" },
] as const;

export const FAQS = [
  {
    q: "Di mana saya bisa membeli tiket masuk Candi Prambanan?",
    a: "Tiket bisa dibeli langsung di halaman ini atau di loket kawasan. Pembelian online lebih cepat karena Anda mendapat e-ticket QR tanpa antre di loket.",
  },
  {
    q: "Berapa harga tiket masuk Candi Prambanan?",
    a: "Harga resmi: Dewasa Rp 50.000 dan Anak (3–10 tahun) Rp 25.000. Lewat Landify Anda mendapat harga diskon, mulai Rp 48.000 untuk dewasa.",
  },
  {
    q: "Apakah ada diskon untuk tiket masuk Candi Prambanan?",
    a: "Ya. Landify menawarkan harga khusus WNI dan mancanegara serta kupon berkala. Coba kode kupon di halaman pembayaran untuk diskon tambahan.",
  },
  {
    q: "Bagaimana cara memesan tiket masuk Candi Prambanan secara online?",
    a: "Pilih jenis tiket, tentukan tanggal kunjungan, isi data pemesanan, lalu bayar via Virtual Account, kartu kredit, atau metode lain. E-ticket dikirim ke email Anda.",
  },
  {
    q: "Apakah saya perlu mencetak tiket masuk Candi Prambanan yang sudah dibeli secara online?",
    a: "Tidak perlu. Tunjukkan e-ticket ber-QR di aplikasi atau email Anda di gerbang masuk. Petugas akan memindai dan Anda langsung bisa masuk.",
  },
];

export const INFO_ROWS = [
  { k: "Harga Tiket", v: "Dewasa Rp 50.000 · Anak Rp 25.000 (harga resmi, diskon tersedia via Landify)" },
  { k: "Jam Buka", v: "06:30 – 17:30 WIB, setiap hari" },
  { k: "Alamat", v: "Candi Prambanan, Bokoharjo, Prambanan, Sleman Regency, Special Region of Yogyakarta, Indonesia" },
  { k: "Fasilitas Umum", v: "Area parkir luas, toilet, mushola, pusat kuliner, spot foto" },
  { k: "Kategori", v: "Atraksi & Aktivitas · Candi & Sejarah" },
  { k: "Habungi Pengelola", v: "(0274) 6834709" },
];

export const ROUTE_TIPS = [
  {
    title: "Dengan Bus",
    text: "Naik bus reguler atau shuttle ke Terminal Prambanan, sekitar 5 menit berjalan kaki dari terminal menuju gerbang kawasan.",
  },
  {
    title: "Dengan Kendaraan Pribadi",
    text: "Dari pusat Kota Yogyakarta sekitar 17 km (± 40 menit). Area parkir kawasan dapat menampung ratusan kendaraan.",
  },
];

export const KNOW_TIPS = [
  "Pembelian online langsung menghasilkan e-ticket — tidak perlu menunggu di loket.",
  "Kawasan buka setiap hari 06:30–17:30 WIB; area mulai ditutup pukul 17:30.",
  "Bawa air minum dan topi. Jalur wisata cukup panjang (± 1,5 km) dengan beberapa titik istirahat.",
];

