export type Attraction = {
  id: string;
  name: string;
  location: string;
  img: string;
  rating: number;
  reviews: string;
  price: number;
  oldPrice: number;
  tag: string;
};

export const ATTRACTIONS: Attraction[] = [
  {
    id: "pantai-menganti",
    name: "Pantai Menganti",
    location: "Karangduwur, Ayah, Kebumen",
    img: "https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    rating: 4.9,
    reviews: "18.4k",
    price: 20000,
    oldPrice: 25000,
    tag: "Pantai",
  },
  {
    id: "pitris-ocean-view",
    name: "Pitris Ocean View & Rainbow Slide",
    location: "Karangduwur, Ayah, Kebumen",
    img: "https://images.pexels.com/photos/1655166/pexels-photo-1655166.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    rating: 4.8,
    reviews: "12.3k",
    price: 15000,
    oldPrice: 20000,
    tag: "Bahari",
  },
  {
    id: "goa-jatijajar",
    name: "Goa Jatijajar",
    location: "Jatijajar, Ayah, Kebumen",
    img: "https://images.pexels.com/photos/3389531/pexels-photo-3389531.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    rating: 4.7,
    reviews: "15.1k",
    price: 15000,
    oldPrice: 20000,
    tag: "Goa",
  },
  {
    id: "benteng-van-der-wijck",
    name: "Benteng Van der Wijck",
    location: "Sedayu, Gombong, Kebumen",
    img: "https://images.pexels.com/photos/1107791/pexels-photo-1107791.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    rating: 4.7,
    reviews: "9.6k",
    price: 25000,
    oldPrice: 30000,
    tag: "Sejarah",
  },
  {
    id: "waduk-sempor",
    name: "Waduk Sempor",
    location: "Sempor, Kebumen",
    img: "https://images.pexels.com/photos/15286/pexels-photo.jpg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    rating: 4.8,
    reviews: "8.5k",
    price: 10000,
    oldPrice: 15000,
    tag: "Danau & Alam",
  },
  {
    id: "pantai-karang-bolong",
    name: "Pantai Karang Bolong",
    location: "Karangbolong, Buayan, Kebumen",
    img: "https://images.pexels.com/photos/533923/pexels-photo-533923.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    rating: 4.6,
    reviews: "10.2k",
    price: 10000,
    oldPrice: 15000,
    tag: "Pantai",
  },
  {
    id: "bukit-pentulu-indah",
    name: "Bukit Pentulu Indah (Sunrise View)",
    location: "Karangsambung, Kebumen",
    img: "https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    rating: 4.8,
    reviews: "7.1k",
    price: 10000,
    oldPrice: 12000,
    tag: "Sunrise & Alam",
  },
  {
    id: "pantai-suwuk",
    name: "Pantai Suwuk",
    location: "Tambakmulyo, Puring, Kebumen",
    img: "https://images.pexels.com/photos/189349/pexels-photo-189349.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    rating: 4.6,
    reviews: "13.8k",
    price: 10000,
    oldPrice: 15000,
    tag: "Pantai",
  },
];
