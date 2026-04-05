
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose prose-pink">
            <h1 className="text-4xl md:text-6xl font-headline font-black tracking-tighter mb-12">Privacy Policy</h1>
            <div className="space-y-8 text-foreground/70 font-medium leading-relaxed">
              <p>Your privacy is important to us. This Privacy Policy explains how Amma's Diary collects, uses, and protects your personal information.</p>
              
              <section>
                <h2 className="text-2xl font-black text-foreground uppercase tracking-tight mb-4">Information We Collect</h2>
                <p>When you purchase something from our store, we collect the personal information you give us such as your name, address, and email address. We also automatically receive your computer’s internet protocol (IP) address.</p>
              </section>

              <section>
                <h2 className="text-2xl font-black text-foreground uppercase tracking-tight mb-4">Consent</h2>
                <p>When you provide us with personal information to complete a transaction, verify your credit card, or place an order, we imply that you consent to our collecting it and using it for that specific reason only.</p>
              </section>

              <section>
                <h2 className="text-2xl font-black text-foreground uppercase tracking-tight mb-4">Security</h2>
                <p>To protect your personal information, we take reasonable precautions and follow industry best practices to make sure it is not inappropriately lost, misused, accessed, disclosed, altered or destroyed.</p>
              </section>

              <section>
                <h2 className="text-2xl font-black text-foreground uppercase tracking-tight mb-4">Third-Party Services</h2>
                <p>In general, the third-party providers used by us will only collect, use and disclose your information to the extent necessary to allow them to perform the services they provide to us.</p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
