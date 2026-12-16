export const WHATSAPP_NUMBER = "8801887202436";

export type Product = {
  code: string;
  name: string;
  price: string;
  image: string;
  description: string;
};

export const products: Product[] = [
  { code: "D29", name: "Classic Black", price: "৳ ---", image: "/products/D29.jpeg", description: "Bold black frame with gold detail on the temples." },
  { code: "B42", name: "Blush Pink", price: "৳ ---", image: "/products/B42.jpeg", description: "Oversized blush pink frame with a statement look." },
  { code: "A01", name: "Aviator Gold", price: "৳ ---", image: "", description: "Classic aviator style in gold." },
  { code: "C07", name: "Cat-Eye Tortoise", price: "৳ ---", image: "", description: "Cat-eye frame in a tortoise finish." },
];