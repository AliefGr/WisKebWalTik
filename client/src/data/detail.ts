export const GALLERY = [
  {
    src: "https://images.pexels.com/photos/35522218/pexels-photo-35522218.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Warmly lit family home with a cozy evening patio",
  },
  {
    src: "https://images.pexels.com/photos/7060816/pexels-photo-7060816.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Bright modern kitchen with white cabinets",
  },
  {
    src: "https://images.pexels.com/photos/6332990/pexels-photo-6332990.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Kitchen island with granite countertop and wooden cabinets",
  },
  {
    src: "https://images.pexels.com/photos/18420993/pexels-photo-18420993.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Sculptural wooden staircase inside the house",
  },
  {
    src: "https://images.pexels.com/photos/8134745/pexels-photo-8134745.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Private backyard swimming pool with blue water",
  },
];

export const AGENT = {
  name: "John de",
  avatar:
    "https://images.pexels.com/photos/33799456/pexels-photo-33799456.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  rating: 4.5,
  reviewCount: 2300,
};

export const DETAIL = {
  title: "Beverly Springfield",
  address: "2821 Lake Sevilla, Palm Harbor, TX",
  location: "Lahore, Punjab, Pakistan",
  score: 4.92,
  basePrice: 150,
  rates: { adults: 49, child: 39, infants: 9 },
  description:
    "This beautiful 3-bedroom family home offers the perfect balance of comfort and style. Located in a peaceful neighborhood, this property features a spacious living room filled with natural light, a modern kitchen with high-quality fittings, and three generously sized bedrooms, including a master suite with an en-suite bathroom. The house also includes two additional bathrooms, built-in wardrobes, and a private backyard ideal for family gatherings or relaxing evenings. With secure parking for two cars, close proximity to schools, shops, and public transport, this home is perfect for families or professionals seeking both convenience and tranquility.",
};

export const STATS = [
  { label: "Bedrooms", value: "4" },
  { label: "Bathrooms", value: "4" },
  { label: "Square Area", value: "6x7 5 m²" },
  { label: "Repair Quality", value: "4" },
];

export const OVERALL_BARS = [
  { stars: 5, width: "92%" },
  { stars: 4, width: "5%" },
  { stars: 3, width: "2%" },
  { stars: 2, width: "1%" },
  { stars: 1, width: "2%" },
];

export type Review = {
  id: number;
  name: string;
  avatar: string;
  time: string;
  daysAgo: number;
  rating: number;
  text: string;
};

const REVIEW_TEXT_MAIN =
  "Amazing experience! The house was exactly as described—clean, spacious, and in a perfect location. The host was very responsive and made check-in super easy. I especially loved the private backyard; it was perfect for relaxing in the evenings. Definitely recommend this property to anyone looking for a comfortable stay.";

export const REVIEWS: Review[] = [
  {
    id: 1,
    name: "John de",
    avatar: AGENT.avatar,
    time: "1 day ago",
    daysAgo: 1,
    rating: 5,
    text: REVIEW_TEXT_MAIN,
  },
  {
    id: 2,
    name: "John de",
    avatar: AGENT.avatar,
    time: "1 day ago",
    daysAgo: 1,
    rating: 5,
    text: REVIEW_TEXT_MAIN,
  },
  {
    id: 3,
    name: "John de",
    avatar: AGENT.avatar,
    time: "3 days ago",
    daysAgo: 3,
    rating: 5,
    text: "Wonderful family home with everything we needed. The smartlock check-in took less than a minute, the kitchen is fully equipped, and the neighborhood is quiet yet close to schools and shops. We would book again in a heartbeat.",
  },
  {
    id: 4,
    name: "John de",
    avatar: AGENT.avatar,
    time: "1 week ago",
    daysAgo: 7,
    rating: 4,
    text: "Great value for the space and quality. The bedrooms are generous, the wifi handled our remote-work calls without a hitch, and parking for two cars made life easy. A few minor wear marks, but nothing that bothered us.",
  },
];

export const LOGIN_PHOTO =
  "https://images.pexels.com/photos/20143799/pexels-photo-20143799.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800";
