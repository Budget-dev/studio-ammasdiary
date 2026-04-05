
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Truck, Package, Clock, ShieldCheck } from "lucide-react";

export default function ShippingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-16">
            <div className="text-center space-y-6">
              <h1 className="text-5xl md:text-7xl font-headline font-black tracking-tighter leading-tight">Delivery with <span className="text-primary italic">Care.</span></h1>
              <p className="text-xl text-muted-foreground font-medium italic max-w-2xl mx-auto">“Your legacy is in safe hands. We treat every package as if it were a gift to our own children.”</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              <div className="p-10 rounded-[3rem] bg-secondary/20 border-2 border-transparent hover:border-primary/20 transition-all space-y-6">
                <Truck className="w-12 h-12 text-primary" />
                <h3 className="text-2xl font-black uppercase tracking-tight">Global Shipping</h3>
                <p className="text-foreground/70 leading-relaxed font-medium">We ship worldwide from our studio in Oslo. All orders are sent via carbon-neutral carriers to minimize our footprint.</p>
              </div>
              <div className="p-10 rounded-[3rem] bg-secondary/20 border-2 border-transparent hover:border-primary/20 transition-all space-y-6">
                <Clock className="w-12 h-12 text-primary" />
                <h3 className="text-2xl font-black uppercase tracking-tight">Processing Time</h3>
                <p className="text-foreground/70 leading-relaxed font-medium">Since each journal is hand-checked and often personalized, please allow 1-3 business days for processing before shipment.</p>
              </div>
              <div className="p-10 rounded-[3rem] bg-secondary/20 border-2 border-transparent hover:border-primary/20 transition-all space-y-6">
                <Package className="w-12 h-12 text-primary" />
                <h3 className="text-2xl font-black uppercase tracking-tight">Eco-Packaging</h3>
                <p className="text-foreground/70 leading-relaxed font-medium">Your journal arrives in 100% recyclable, plastic-free packaging designed to protect it through any journey.</p>
              </div>
              <div className="p-10 rounded-[3rem] bg-secondary/20 border-2 border-transparent hover:border-primary/20 transition-all space-y-6">
                <ShieldCheck className="w-12 h-12 text-primary" />
                <h3 className="text-2xl font-black uppercase tracking-tight">Tracking</h3>
                <p className="text-foreground/70 leading-relaxed font-medium">You will receive a tracking link via email the moment your heirloom leaves our studio doors.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
