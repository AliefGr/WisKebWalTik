import type { LucideIcon } from "lucide-react";
import { Building2, Compass } from "lucide-react";

export type Destination = {
  id: string;
  name: string;
  sub: string;
  img: string;
  rating: number;
  reviews: string;
  price: number;
  city: string;
  cat: string;
  popular?: boolean;
};

export const DESTINATIONS: Destination[] = [
  {
    id: "pantai-menganti",
    name: "Pantai Menganti",
    sub: "Karangduwur, Ayah, Kebumen",
    img: "https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    rating: 4.9,
    reviews: "18.4k",
    price: 20000,
    city: "Ayah",
    cat: "Pantai",
    popular: true,
  },
  {
    id: "pitris-ocean-view",
    name: "Pitris Ocean View",
    sub: "Karangduwur, Ayah, Kebumen",
    img: "https://images.pexels.com/photos/1655166/pexels-photo-1655166.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    rating: 4.8,
    reviews: "12.3k",
    price: 15000,
    city: "Ayah",
    cat: "Bahari",
    popular: true,
  },
  {
    id: "goa-jatijajar",
    name: "Goa Jatijajar",
    sub: "Jatijajar, Ayah, Kebumen",
    img: "https://images.pexels.com/photos/3389531/pexels-photo-3389531.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    rating: 4.7,
    reviews: "15.1k",
    price: 15000,
    city: "Ayah",
    cat: "Goa",
  },
  {
    id: "benteng-van-der-wijck",
    name: "Benteng Van der Wijck",
    sub: "Sedayu, Gombong, Kebumen",
    img: "https://images.pexels.com/photos/1107791/pexels-photo-1107791.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    rating: 4.7,
    reviews: "9.6k",
    price: 25000,
    city: "Gombong",
    cat: "Sejarah",
  },
  {
    id: "waduk-sempor",
    name: "Waduk Sempor",
    sub: "Sempor, Kebumen",
    img: "https://images.pexels.com/photos/15286/pexels-photo.jpg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    rating: 4.8,
    reviews: "8.5k",
    price: 10000,
    city: "Sempor",
    cat: "Alam",
    popular: true,
  },
  {
    id: "pantai-karang-bolong",
    name: "Pantai Karang Bolong",
    sub: "Karangbolong, Buayan, Kebumen",
    img: "https://images.pexels.com/photos/533923/pexels-photo-533923.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    rating: 4.6,
    reviews: "10.2k",
    price: 10000,
    city: "Buayan",
    cat: "Pantai",
  },
  {
    id: "bukit-pentulu-indah",
    name: "Bukit Pentulu Indah",
    sub: "Karangsambung, Kebumen",
    img: "https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    rating: 4.8,
    reviews: "7.1k",
    price: 10000,
    city: "Karangsambung",
    cat: "Alam",
  },
  {
    id: "pantai-suwuk",
    name: "Pantai Suwuk",
    sub: "Tambakmulyo, Puring, Kebumen",
    img: "https://images.pexels.com/photos/189349/pexels-photo-189349.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    rating: 4.6,
    reviews: "13.8k",
    price: 10000,
    city: "Puring",
    cat: "Pantai",
  },
];

export const DEST_REGIONS = ["Semua Wilayah", ...Array.from(new Set(DESTINATIONS.map((d) => d.city)))];
export const DEST_CATS = ["Semua", ...Array.from(new Set(DESTINATIONS.map((d) => d.cat)))];

export type Accommodation = {
  id: number;
  name: string;
  type: string;
  city: string;
  img: string;
  price: number;
  rating: number;
  reviews: number;
  popular?: boolean;
};

export const ACCOMMODATIONS: Accommodation[] = [
  {
    id: 1,
    name: "Mexolie Hotel Kebumen",
    type: "Hotel",
    city: "Kebumen",
    img: "https://images.pexels.com/photos/261101/pexels-photo-261101.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    price: 650000,
    rating: 4.8,
    reviews: 480,
    popular: true,
  },
  {
    id: 2,
    name: "Menganti Cliff Villa & Cottage",
    type: "Villa",
    city: "Ayah",
    img: "https://images.pexels.com/photos/14024795/pexels-photo-14024795.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    price: 550000,
    rating: 4.9,
    reviews: 290,
    popular: true,
  },
  {
    id: 3,
    name: "Grand Kolopaking Hotel",
    type: "Hotel",
    city: "Kebumen",
    img: "https://images.pexels.com/photos/28054849/pexels-photo-28054849.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    price: 420000,
    rating: 4.6,
    reviews: 215,
  },
  {
    id: 4,
    name: "Sempor Lakeview Homestay",
    type: "Homestay",
    city: "Sempor",
    img: "https://images.pexels.com/photos/35072704/pexels-photo-35072704.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    price: 300000,
    rating: 4.7,
    reviews: 142,
  },
];

export type Category = {
  id: string;
  title: string;
  desc: string;
  icon: LucideIcon;
  img: string;
  href: string;
};

export const CATEGORIES: Category[] = [
  {
    id: "destinasi",
    title: "Destinasi",
    desc: "Temukan tempat wisata menarik",
    icon: Compass,
    img: "https://images.pexels.com/photos/38205291/pexels-photo-38205291.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    href: "/destinations",
  },
  {
    id: "akomodasi",
    title: "Akomodasi",
    desc: "Hotel, villa, dan penginapan terbaik",
    icon: Building2,
    img: "https://images.pexels.com/photos/13600836/pexels-photo-13600836.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    href: "/accommodations",
  },
];

