import { Link } from "wouter";
import { UploadZone } from "../components/UploadZone";
import { ToolCard } from "../components/ToolCard";
import { AdBanner } from "../components/AdBanner";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { useListTools } from "@workspace/api-client-react";
import { CheckCircle2, Clock, Zap, ArrowRight } from "lucide-react";
import { Skeleton } from "../components/ui/skeleton";
import { useSeoMeta } from "../hooks/useSeoMeta";

export default function Home() {
  useSeoMeta({
    title: "Free PDF Tools for India — Merge, Compress, Convert",
    description: "Edit, merge, compress, split and convert PDFs online for free. No signup required. AI-powered PDF tools made for India. Works on mobile.",
  });
  const { data: tools, isLoading } = useListTools();

  const handleQuickUpload = (file: File) => {
    // In a real app, this would route to an intelligent tool-selector or auto-detect based on intent.
    // For this UI, we just alert since they need to pick a tool first.
    alert(`File selected: ${file.name}. Please select a specific tool to process it.`);
  };

  const freeTools = tools?.filter(t => t.tier === "basic") || [];
  const midTools = tools?.filter(t => t.tier === "mid") || [];
  const aiTools = tools?.filter(t => t.tier === "ai") || [];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 via-background to-background pt-20 pb-16 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-sm rounded-full bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">
            Made for India 🇮🇳
          </Badge>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground mb-6 leading-tight">
            All-in-One PDF Tool <br/>
            <span className="text-primary">— Free for India</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Edit, convert, merge, compress PDFs instantly. No signup needed. Basic tools always free.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-12 text-sm font-medium text-muted-foreground">
            <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> No signup required</div>
            <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-blue-500" /> Files deleted in 1 hour</div>
            <div className="flex items-center gap-2"><Zap className="w-4 h-4 text-yellow-500" /> UPI Payments</div>
          </div>

          <UploadZone onUpload={handleQuickUpload} />
          
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <p className="w-full text-sm text-muted-foreground mb-2">Popular tools:</p>
            {["Merge", "Split", "Compress", "PDF→Word", "Chat with PDF"].map(pill => (
              <Link key={pill} href="/tools">
                <Button variant="outline" className="rounded-full shadow-sm hover:border-primary/50 hover:text-primary transition-all">
                  {pill}
                </Button>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Ad Banner */}
      <div className="py-6 px-4">
        <AdBanner size="leaderboard" className="my-2" />
      </div>

      {/* Always Free Tools */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold flex items-center gap-2">
                Always Free Tools
                <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none">100% Free</Badge>
              </h2>
              <p className="text-muted-foreground mt-1">Essential tools for everyday PDF needs.</p>
            </div>
            <Link href="/tools">
              <Button variant="ghost" className="hidden sm:flex">View all <ArrowRight className="w-4 h-4 ml-2" /></Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading ? (
              Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-40 rounded-xl" />)
            ) : (
              freeTools.slice(0, 6).map(tool => <ToolCard key={tool.id} tool={tool} />)
            )}
          </div>
        </div>
      </section>

      {/* Conversion & Editing */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-8">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              Conversion & Editing
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Watch 1 Ad or ₹29</Badge>
            </h2>
            <p className="text-muted-foreground mt-1">Advanced document manipulation and format conversion.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading ? (
              Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-40 rounded-xl" />)
            ) : (
              midTools.slice(0, 6).map(tool => <ToolCard key={tool.id} tool={tool} />)
            )}
          </div>
        </div>
      </section>

      {/* Ad Banner */}
      <div className="py-6 px-4">
        <AdBanner size="leaderboard" className="my-2" />
      </div>

      {/* AI Tools */}
      <section className="py-16 px-4 bg-gradient-to-br from-purple-900 to-indigo-900 text-white">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <Badge className="bg-purple-500/20 text-purple-200 border-purple-500/30 mb-4 backdrop-blur-sm">
              Watch 3 Ads or ₹29
            </Badge>
            <h2 className="text-3xl font-bold mb-4">AI-Powered Tools</h2>
            <p className="text-purple-200 max-w-2xl mx-auto">Extract insights, translate, and chat with your documents using advanced AI models tailored for Indian languages.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading ? (
              Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-40 rounded-xl bg-purple-800/50" />)
            ) : (
              aiTools.slice(0, 6).map(tool => (
                <div key={tool.id} className="light">
                  <ToolCard tool={tool} />
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 px-4 bg-muted/20">
        <div className="container mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-bold mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-1/4 left-[10%] right-[10%] h-0.5 bg-border -z-10" />
            
            {[
              { num: 1, title: "Upload file", desc: "Drag & drop your document" },
              { num: 2, title: "Instant processing", desc: "We handle the heavy lifting" },
              { num: 3, title: "Watch ad or pay", desc: "For advanced & AI features" },
              { num: 4, title: "Download", desc: "Get your processed file" }
            ].map((step) => (
              <div key={step.num} className="flex flex-col items-center bg-card p-6 rounded-2xl shadow-sm border relative z-10">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl mb-4 shadow-lg shadow-primary/20">
                  {step.num}
                </div>
                <h3 className="font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-muted-foreground mb-12 max-w-2xl mx-auto">Pay per use or subscribe for unlimited access. No hidden charges.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <Card className="flex flex-col">
              <CardContent className="p-8 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold mb-2">Pay Per Task</h3>
                <div className="text-3xl font-bold mb-6">₹29<span className="text-lg text-muted-foreground font-normal">/task</span></div>
                <ul className="space-y-3 text-sm text-muted-foreground mb-8 flex-1">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> No subscription needed</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Pay via UPI instantly</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Skip all ads</li>
                </ul>
                <Button variant="outline" className="w-full">Try Now</Button>
              </CardContent>
            </Card>

            <Card className="flex flex-col border-primary shadow-xl shadow-primary/10 relative transform md:-translate-y-4">
              <div className="absolute top-0 inset-x-0 transform -translate-y-1/2 flex justify-center">
                <Badge className="bg-primary text-primary-foreground font-semibold px-3 py-1 text-sm uppercase tracking-wide">Most Popular</Badge>
              </div>
              <CardContent className="p-8 flex-1 flex flex-col bg-primary/5">
                <h3 className="text-xl font-semibold mb-2 text-primary">Monthly Pro</h3>
                <div className="text-4xl font-bold mb-6 text-foreground">₹199<span className="text-lg text-muted-foreground font-normal">/mo</span></div>
                <ul className="space-y-3 text-sm text-muted-foreground mb-8 flex-1">
                  <li className="flex items-center gap-2 text-foreground"><CheckCircle2 className="w-4 h-4 text-primary" /> Unlimited tasks</li>
                  <li className="flex items-center gap-2 text-foreground"><CheckCircle2 className="w-4 h-4 text-primary" /> No ads ever</li>
                  <li className="flex items-center gap-2 text-foreground"><CheckCircle2 className="w-4 h-4 text-primary" /> Priority processing</li>
                  <li className="flex items-center gap-2 text-foreground"><CheckCircle2 className="w-4 h-4 text-primary" /> Store files for 30 days</li>
                </ul>
                <Link href="/signup">
                  <Button className="w-full text-lg h-12 shadow-lg">Subscribe Now</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="flex flex-col bg-foreground text-background">
              <CardContent className="p-8 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold mb-2">Lifetime</h3>
                <div className="text-3xl font-bold mb-6">₹999<span className="text-lg text-muted-foreground/70 font-normal"> one-time</span></div>
                <ul className="space-y-3 text-sm text-muted-foreground/80 mb-8 flex-1">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> All Pro features forever</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Pay once, use forever</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Early access to new tools</li>
                </ul>
                <Button variant="secondary" className="w-full bg-white text-black hover:bg-gray-200">Get Lifetime Deal</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Trust Stats */}
      <section className="py-12 border-t border-b bg-muted/10">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">50K+</div>
              <div className="text-sm text-muted-foreground font-medium">PDFs Processed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">100%</div>
              <div className="text-sm text-muted-foreground font-medium">Secure & Auto-deleted</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">0</div>
              <div className="text-sm text-muted-foreground font-medium">Hidden Charges</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-sm text-muted-foreground font-medium">Works on all devices</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
