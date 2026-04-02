import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { Quote, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const storyPosts = [
  {
    id: 1,
    author: "Ingrid Bakke",
    title: "The First 40 Days",
    excerpt: "Reflections on the postpartum journey and why writing became my lifeline during the midnight feeds.",
    image: "https://picsum.photos/seed/story1/800/1000",
    hint: "motherhood reflection"
  },
  {
    id: 2,
    author: "Marcus Thorne",
    title: "A Father's Perspective",
    excerpt: "Documenting the transition to fatherhood and the memories I want to save for my son's 18th birthday.",
    image: "https://picsum.photos/seed/story2/800/1000",
    hint: "father baby"
  },
  {
    id: 3,
    author: "Elena Rossi",
    title: "Generations of Memory",
    excerpt: "How I'm using AmmasDiary to bridge the gap between my newborn and her great-grandmother.",
    image: "https://picsum.photos/seed/story3/800/1000",
    hint: "family generation"
  }
];

export default function StoriesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 py-16 md:py-24 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 md:mb-24 space-y-4 md:space-y-6">
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-headline font-bold tracking-tight">
                Motherhood <span className="text-gradient italic">Stories.</span>
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl text-foreground/70 max-w-2xl mx-auto font-medium">
                A collection of essays and interviews from our community on the beauty and challenge of raising a family.
              </p>
            </div>

            <div className="grid gap-16 md:gap-24">
              {storyPosts.map((post, idx) => (
                <div key={post.id} className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-20 items-center text-center md:text-left`}>
                  <div className="w-full md:w-1/2">
                    <div className="relative aspect-[3/4] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl group cursor-pointer">
                      <Image 
                        src={post.image} 
                        alt={post.title} 
                        fill 
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        data-ai-hint={post.hint}
                      />
                    </div>
                  </div>
                  <div className="w-full md:w-1/2 space-y-6 md:space-y-8">
                    <div className="space-y-3 md:space-y-4">
                      <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] text-primary">{post.author}</span>
                      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-headline font-bold leading-tight">{post.title}</h2>
                      <p className="text-lg md:text-xl text-foreground/80 leading-relaxed font-medium">{post.excerpt}</p>
                    </div>
                    <Button asChild variant="ghost" className="text-lg font-bold p-0 h-auto hover:bg-transparent group">
                      <Link href="#" className="flex items-center justify-center md:justify-start gap-2">
                        Read full story <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Newsletter Call to Action */}
            <div className="mt-24 md:mt-40 p-8 md:p-24 rounded-[2.5rem] md:rounded-[4rem] bg-secondary/20 border border-primary/20 text-center space-y-8 md:space-y-10 relative overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] md:w-[600px] h-[150px] md:h-[300px] bg-primary/10 blur-[50px] md:blur-[100px] rounded-full" />
              <div className="relative z-10 space-y-4 md:space-y-6">
                <Quote className="w-10 h-10 md:w-16 md:h-16 text-primary mx-auto opacity-50" />
                <h2 className="text-3xl sm:text-4xl md:text-6xl font-headline font-bold">Share your journey?</h2>
                <p className="text-lg md:text-xl text-foreground/80 font-medium max-w-xl mx-auto">
                  We are always looking for authentic stories of parenthood to feature in our journal.
                </p>
                <Button className="h-14 md:h-16 px-8 md:px-12 rounded-xl md:rounded-2xl bg-primary text-primary-foreground font-bold text-lg md:text-xl hover:bg-primary/90 w-full sm:w-auto">
                  Write to us
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
