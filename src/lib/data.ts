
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
    name: "The Amma's Diary",
    type: "Premium Baby Journal",
    price: 999.00,
    description: "Our signature heirloom journal. Designed for the 40-week journey and the beautiful first year. A place where your raw emotions meet the most precious milestones.",
    features: ["Hand-bound Linen Cover", "Archival 180GSM Paper", "Pregnancy & First Year Prompts", "Secure Photo Slots"],
    imageUrl: PlaceHolderImages.find(img => img.id === "journal-1")?.imageUrl || "https://picsum.photos/seed/journal1/600/800",
    imageHint: "baby journal"
  },
  {
    id: "2",
    name: "First Bloom Bundle",
    type: "Gift Set",
    price: 1499.00,
    description: "The complete set for a new mother. Includes our signature journal, milestone cards, and a velvet-lined keepsake box.",
    features: ["Signature Journal", "30 Milestone Cards", "Walnut Keepsake Box", "Gift-ready Packaging"],
    imageUrl: PlaceHolderImages.find(img => img.id === "journal-2")?.imageUrl || "https://picsum.photos/seed/journal2/600/800",
    imageHint: "baby gift set"
  },
  {
    id: "3",
    name: "Milestone Cards",
    type: "Photography Props",
    price: 499.00,
    description: "30 beautifully illustrated cards to capture every 'first' moment from birth to the first birthday.",
    features: ["Matte Anti-glare Finish", "Rounded Safe Edges", "Gender Neutral Design", "Cotton Storage Pouch"],
    imageUrl: PlaceHolderImages.find(img => img.id === "journal-6")?.imageUrl || "https://picsum.photos/seed/journal6/600/800",
    imageHint: "milestone cards"
  }
];
