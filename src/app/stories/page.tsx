
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { Quote, ArrowRight, Heart } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const storyPosts = [
  {
    id: 1,
    author: "Aditi Sharma",
    title: "The First Time I Felt Him Kick",
    excerpt: "I was sitting in the balcony, sipping my tea, when I felt a small flutter. I cried, grabbed my Amma's Diary, and wrote down every detail.",
    image: "https://picsum.photos/seed/story-mother-1/800/1000",
    hint: "mother pregnancy"
  },
  {
    id: 2,
    author: "Priya Rao",
    title: "A Letter to My 18-Year-Old",
    excerpt: "I'm filling these pages not for myself, but for the boy who is currently sleeping in his crib. I want him to know how much he was wanted.",
    image: "https://picsum.photos/seed/story-mother-2/800/1000",
    hint: "baby sleeping"
  },
  {
    id: 3,
    author: "Ananya V.",
    title: "Healing Through Writing",
    excerpt: "Postpartum was harder than I thought. Writing in my journal at 3 AM became my lifeline, my way of finding the magic in the chaos.",
    image: "https://picsum.photos/seed/story-mother-3/800/1000",
    hint: "mother bonding"
  }
];

export default function StoriesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-24 space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary-foreground text-xs font-black tracking-widest uppercase">
                <Heart className="w-4 h-4 fill-primary" /> Community Stories
              </div>
              <h1 className="text-5xl md:text-9xl font-headline font-black tracking-tighter leading-[0.8] mb-8">
                The Motherhood <br /> <span className="text-gradient italic">Chronicles.</span>
              </h1>
              <p className="text-2xl text-foreground/60 max-w-2xl mx-auto font-bold italic leading-relaxed">
                “Every mother has a story. These are the pages shared by our community, capturing the raw, beautiful reality of raising a human.”
              </p>
            </div>

            <div className="grid gap-32">
              {storyPosts.map((post, idx) => (
                <div key={post.id} className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 md:gap-24 items-center`}>
                  <div className="w-full md:w-1/2">
                    <div className="relative aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl border-8 border-white group">
                      <Image 
                        src={post.image} 
                        alt={post.title} 
                        fill 
                        className="object-cover transition-transform duration-1000 group-hover:scale-110"
                        data-ai-hint={post.hint}
                      />
                    </div>
                  </div>
                  <div className="w-full md:w-1/2 space-y-8">
                    <div className="space-y-6">
                      <span className="text-xs font-black uppercase tracking-[0.4em] text-primary">{post.author}</span>
                      <h2 className="text-4xl md:text-6xl font-headline font-black leading-tight tracking-tighter">{post.title}</h2>
                      <p className="text-xl text-foreground/70 leading-relaxed font-medium italic">{post.excerpt}</p>
                    </div>
                    <Button asChild variant="ghost" className="text-xl font-black p-0 h-auto hover:bg-transparent group hover:text-primary transition-colors">
                      <Link href="#" className="flex items-center gap-3">
                        Read her full story <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Newsletter CTA */}
            <div className="mt-40 p-12 md:p-32 rounded-[4rem] bg-secondary/20 border-4 border-primary/10 text-center space-y-12 relative overflow-hidden">
               <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/10 blur-[100px] rounded-full" />
               <Quote className="w-20 h-20 text-primary mx-auto opacity-30" />
               <div className="space-y-6 relative z-10">
                 <h2 className="text-4xl md:text-7xl font-headline font-black tracking-tighter">Share your journey?</h2>
                 <p className="text-xl md:text-2xl text-foreground/60 font-bold max-w-xl mx-auto italic">
                   “Your words might be exactly what another mother needs to hear today.”
                 </p>
               </div>
               <Button className="h-20 px-16 rounded-[2rem] bg-foreground text-background font-black text-2xl uppercase tracking-widest hover:bg-foreground/90 shadow-2xl transition-all">
                 Submit Your Story
               </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
