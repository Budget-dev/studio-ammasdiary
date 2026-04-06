
export interface Product {
  id: string;
  name: string;
  type: string;
  price: number;
  description: string;
  features: string[];
  imageUrl: string;
  imageHint: string;
  videoUrl?: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Amma's Diary: 9 Month Journey",
    type: "The Original Heirloom",
    price: 999.00,
    description: "Handcrafted to hold every midnight whisper, every fluttering kick, and the raw beauty of your 40-week journey. This isn't just a journal; it's the first gift you give to your child—the story of how they were loved before they even arrived.",
    features: [
      "Premium Gold-Leaf Detailing",
      "Archival-Grade Italian Paper",
      "Emotional Milestones & Prompts",
      "Hand-Sewn Lay-Flat Binding",
      "Dedicated Ultrasound Pockets"
    ],
    imageUrl: "https://vennky.sirv.com/ChatGPT%20Image%20Apr%205%2C%202026%2C%2005_27_45%20PM.png",
    imageHint: "premium motherhood journal",
    videoUrl: "https://vennky.sirv.com/Firefly%2010-second%20cinematic%204K%20advertisement%20of%20a%20premium%20Indian%20motherhood%20product%20-Amma%E2%80%99s%20Diary-._.mp4"
  }
];
