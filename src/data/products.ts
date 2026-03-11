import goldNecklace from "@/assets/gold-necklace.jpg";
import diamondRing from "@/assets/diamond-ring.jpg";
import bridalSet from "@/assets/bridal-set.jpg";
import bangles from "@/assets/bangles.jpg";
import earrings from "@/assets/earrings.jpg";
import mangalsutra from "@/assets/mangalsutra.jpg";

export interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
  badge?: string;
}

export const products: Product[] = [
  { id: 1, name: "Royal Kundan Necklace", category: "Gold Necklace", price: "₹1,85,000", image: goldNecklace, badge: "Bestseller" },
  { id: 2, name: "Solitaire Diamond Ring", category: "Diamond Rings", price: "₹95,000", image: diamondRing, badge: "Trending" },
  { id: 3, name: "Maharani Bridal Set", category: "Bridal Sets", price: "₹3,50,000", image: bridalSet, badge: "Bridal" },
  { id: 4, name: "Antique Gold Bangles", category: "Bangles", price: "₹72,000", image: bangles },
  { id: 5, name: "Diamond Drop Earrings", category: "Earrings", price: "₹48,000", image: earrings },
  { id: 6, name: "Traditional Mangalsutra", category: "Mangalsutra", price: "₹35,000", image: mangalsutra, badge: "Classic" },
];

export const categories = ["All", "Gold Necklace", "Diamond Rings", "Bridal Sets", "Bangles", "Earrings", "Mangalsutra"];

export const testimonials = [
  {
    name: "Priya Sharma",
    text: "Best jewellery shop in Nanded with beautiful designs. The craftsmanship is outstanding and the staff is very helpful.",
    rating: 5,
  },
  {
    name: "Meena Deshmukh",
    text: "Got my entire bridal set from Varma Jewellers. Every piece was absolutely stunning. Highly recommended!",
    rating: 5,
  },
  {
    name: "Sunita Patil",
    text: "Trustworthy and authentic gold jewellery. Have been a customer for over 15 years. Amazing quality every time.",
    rating: 5,
  },
];
