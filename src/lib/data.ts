
import { PlaceHolderImages } from "./placeholder-images";

export interface Product {
  id: string;
  name: string;
  type: string;
  price: number;
  description: string;
  features: string[];
  imageUrl: string;
  imageHint: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "The First Bloom",
    type: "Pregnancy Journal",
    price: 45.00,
    description: "A 40-week guided journal designed to document every flutter, craving, and milestone of your pregnancy. Minimalist layout for maximum emotional clarity.",
    features: ["Linen hardbound cover", "Acid-free heavy cardstock", "Prompted weekly entries", "Space for ultrasound photos"],
    imageUrl: PlaceHolderImages.find(img => img.id === "journal-1")?.imageUrl || "https://picsum.photos/seed/fallback1/600/800",
    imageHint: "pregnancy journal"
  },
  {
    id: "2",
    name: "Milestones & Memories",
    type: "Baby Memory Book",
    price: 52.00,
    description: "Capture the entire first year from birth to the first birthday. A legacy piece for your child to cherish forever.",
    features: ["Gold foil detailing", "Pocket for hospital bands", "Monthly milestone pages", "Family tree section"],
    imageUrl: PlaceHolderImages.find(img => img.id === "journal-2")?.imageUrl || "https://picsum.photos/seed/fallback2/600/800",
    imageHint: "baby memory book"
  },
  {
    id: "3",
    name: "The Heirloom Box",
    type: "Keepsake Box",
    price: 89.00,
    description: "A handcrafted wooden box lined with velvet to store first shoes, locks of hair, and cherished letters.",
    features: ["Solid walnut wood", "Customizable brass nameplate", "Suede interior", "Magnetic closure"],
    imageUrl: PlaceHolderImages.find(img => img.id === "journal-3")?.imageUrl || "https://picsum.photos/seed/fallback3/600/800",
    imageHint: "keepsake box"
  },
  {
    id: "4",
    name: "Letters to You",
    type: "Motherhood Diary",
    price: 38.00,
    description: "A simple, open-ended journal for writing letters to your child as they grow. No prompts, just your raw emotions.",
    features: ["Compact size for bedside", "Silky smooth paper", "Ribbon bookmark", "Unlined pages"],
    imageUrl: PlaceHolderImages.find(img => img.id === "journal-4")?.imageUrl || "https://picsum.photos/seed/fallback4/600/800",
    imageHint: "motherhood journal"
  },
  {
    id: "5",
    name: "Generations Told",
    type: "Family Journal",
    price: 48.00,
    description: "A journal for grandparents to share their stories with the newest addition to the family.",
    features: ["Ancestry prompts", "Vintage-inspired design", "Large readable text", "Photographic corners included"],
    imageUrl: PlaceHolderImages.find(img => img.id === "journal-5")?.imageUrl || "https://picsum.photos/seed/fallback5/600/800",
    imageHint: "grandparents book"
  },
  {
    id: "6",
    name: "Tiny Victories",
    type: "Milestone Cards",
    price: 25.00,
    description: "30 beautifully illustrated cards to photograph beside your baby to mark every 'first' moment.",
    features: ["Matte anti-glare finish", "Rounded edges for safety", "Gender neutral palette", "Eco-friendly storage pouch"],
    imageUrl: PlaceHolderImages.find(img => img.id === "journal-6")?.imageUrl || "https://picsum.photos/seed/fallback6/600/800",
    imageHint: "baby milestone cards"
  }
];
