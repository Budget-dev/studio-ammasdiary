"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { generateProductDescription } from "@/ai/flows/generate-product-description-flow";
import { Sparkles, Copy, RefreshCw, Terminal, Check } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export default function MarketingTool() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    try {
      const { description } = await generateProductDescription({
        productName: formData.get("productName") as string,
        productType: formData.get("productType") as string,
        targetAudience: formData.get("targetAudience") as string,
        keyFeatures: (formData.get("keyFeatures") as string).split(",").map(f => f.trim()),
        desiredTone: formData.get("desiredTone") as string,
      });
      setResult(description);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Something went wrong while crafting your blurb.",
      });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast({ title: "Copied to clipboard" });
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto space-y-16">
            <div className="text-center space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/20 border border-secondary/30 text-secondary-foreground text-xs font-bold tracking-widest uppercase">
                <Sparkles className="w-3 h-3" /> GenAI Marketing Suite
              </div>
              <h1 className="text-5xl md:text-6xl font-headline font-bold tracking-tight">
                Craft Your <span className="text-gradient">Story.</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Use our specialized AI to generate emotional, high-converting product descriptions for your motherhood-focused journals and keepsakes.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div className="p-8 rounded-[2.5rem] bg-card border shadow-xl shadow-primary/5 space-y-8">
                <h3 className="font-bold text-xl flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-primary" /> Configure Parameters
                </h3>
                
                <form onSubmit={handleGenerate} className="space-y-6">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest ml-1">Product Name</Label>
                    <Input name="productName" required placeholder="e.g. My First Year Baby Journal" className="bg-muted/50 border-none h-12 rounded-xl" />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest ml-1">Product Type</Label>
                    <Input name="productType" required placeholder="e.g. memory book" className="bg-muted/50 border-none h-12 rounded-xl" />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest ml-1">Target Audience</Label>
                    <Input name="targetAudience" required placeholder="e.g. new mothers" className="bg-muted/50 border-none h-12 rounded-xl" />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest ml-1">Key Features (comma separated)</Label>
                    <Textarea name="keyFeatures" required placeholder="e.g. acid-free paper, photo slots, milestone prompts" className="bg-muted/50 border-none rounded-xl min-h-[100px] resize-none" />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest ml-1">Emotional Tone</Label>
                    <Select name="desiredTone" defaultValue="heartfelt">
                      <SelectTrigger className="bg-muted/50 border-none h-12 rounded-xl">
                        <SelectValue placeholder="Select tone" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="heartfelt">Heartfelt & Sentimental</SelectItem>
                        <SelectItem value="joyful">Joyful & Excited</SelectItem>
                        <SelectItem value="modern">Modern & Minimalist</SelectItem>
                        <SelectItem value="supportive">Supportive & Warm</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button 
                    type="submit" 
                    disabled={loading}
                    className="w-full h-14 rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-lg gap-2 mt-4"
                  >
                    {loading ? (
                      <RefreshCw className="w-5 h-5 animate-spin" />
                    ) : (
                      <Sparkles className="w-5 h-5" />
                    )}
                    {loading ? "Crafting Copy..." : "Generate Blurb"}
                  </Button>
                </form>
              </div>

              <div className="space-y-6">
                <h3 className="font-bold text-xl flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-secondary" /> Output Terminal
                </h3>
                
                <div className="min-h-[400px] bg-muted/30 border rounded-[2rem] p-8 relative group">
                  {!result && !loading && (
                    <div className="h-full flex flex-col items-center justify-center text-center text-muted-foreground opacity-30 gap-4">
                      <Terminal className="w-16 h-16" />
                      <p className="font-code text-sm">Waiting for input parameters...</p>
                    </div>
                  )}

                  {loading && (
                    <div className="space-y-4 animate-pulse">
                      <div className="h-4 bg-muted w-3/4 rounded-full" />
                      <div className="h-4 bg-muted w-full rounded-full" />
                      <div className="h-4 bg-muted w-5/6 rounded-full" />
                      <div className="h-4 bg-muted w-2/3 rounded-full" />
                    </div>
                  )}

                  {result && !loading && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between mb-8">
                        <span className="text-[10px] font-bold tracking-[0.3em] text-secondary-foreground uppercase">Generation Success</span>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-8 rounded-lg bg-background hover:bg-secondary hover:text-secondary-foreground"
                          onClick={copyToClipboard}
                        >
                          {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
                          {copied ? "Copied" : "Copy Code"}
                        </Button>
                      </div>
                      <div className="font-code text-sm text-foreground/90 leading-relaxed whitespace-pre-wrap selection:bg-secondary/30 border-l-2 border-secondary pl-6">
                        {result}
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-6 rounded-2xl bg-secondary/10 border border-secondary/20 flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-secondary/20">
                    <Sparkles className="w-4 h-4 text-secondary-foreground" />
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <span className="text-secondary-foreground font-bold">Pro-tip:</span> Use specific key features like "acid-free paper" or "hand-sewn binding" to get more technical yet emotional results that reflect the premium quality of AmmasDiary.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
