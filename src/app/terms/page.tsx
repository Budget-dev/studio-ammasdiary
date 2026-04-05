
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose prose-pink">
            <h1 className="text-4xl md:text-6xl font-headline font-black tracking-tighter mb-12">Terms of Service</h1>
            <div className="space-y-8 text-foreground/70 font-medium leading-relaxed">
              <section>
                <h2 className="text-2xl font-black text-foreground uppercase tracking-tight mb-4">1. Acceptance of Terms</h2>
                <p>By accessing and using Amma's Diary website and services, you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.</p>
              </section>
              <section>
                <h2 className="text-2xl font-black text-foreground uppercase tracking-tight mb-4">2. Product Information</h2>
                <p>We make every effort to display as accurately as possible the colors and images of our products. All descriptions of products or product pricing are subject to change at any time without notice.</p>
              </section>
              <section>
                <h2 className="text-2xl font-black text-foreground uppercase tracking-tight mb-4">3. Orders and Payments</h2>
                <p>We reserve the right to refuse any order you place with us. You agree to provide current, complete, and accurate purchase and account information for all purchases made at our store.</p>
              </section>
              <section>
                <h2 className="text-2xl font-black text-foreground uppercase tracking-tight mb-4">4. Intellectual Property</h2>
                <p>All content included on this site, such as text, graphics, logos, images, and software, is the property of Amma's Diary and protected by international copyright laws.</p>
              </section>
              <section>
                <h2 className="text-2xl font-black text-foreground uppercase tracking-tight mb-4">5. Governing Law</h2>
                <p>These Terms of Service and any separate agreements whereby we provide you services shall be governed by and construed in accordance with the laws of Norway.</p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
