import React from "react";
import { Link } from "wouter";
import { CheckCircle2, HelpCircle, X } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";

export default function Pricing() {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container mx-auto max-w-6xl text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Simple Pricing for Every Indian
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Start for free, pay only when you need advanced features, or unlock everything with Pro. 
          UPI accepted everywhere.
        </p>
      </div>

      <div className="container mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-4 gap-6 mb-24">
        {/* Tier 1: Free */}
        <Card className="flex flex-col relative overflow-hidden">
          <CardHeader className="text-center pb-2 bg-muted/20">
            <CardTitle className="text-xl">Guest / Free</CardTitle>
            <div className="text-4xl font-bold my-4">₹0</div>
            <p className="text-sm text-muted-foreground">Basic PDF tasks, forever free.</p>
          </CardHeader>
          <CardContent className="flex-1 p-6">
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                <span>Unlimited Basic Tasks (Merge, Split, Compress)</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <HelpCircle className="w-5 h-5 shrink-0" />
                <span>Standard tasks require 1 Ad</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <HelpCircle className="w-5 h-5 shrink-0" />
                <span>AI tasks require 3 Ads</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <X className="w-5 h-5 shrink-0" />
                <span>No file history</span>
              </li>
            </ul>
          </CardContent>
          <CardFooter className="p-6 pt-0 mt-auto">
            <Link href="/tools" className="w-full">
              <Button variant="outline" className="w-full">Start Free</Button>
            </Link>
          </CardFooter>
        </Card>

        {/* Tier 2: Pay Per Task */}
        <Card className="flex flex-col border-orange-200 bg-orange-50/10">
          <CardHeader className="text-center pb-2 bg-orange-100/50">
            <CardTitle className="text-xl text-orange-800">Pay Per Task</CardTitle>
            <div className="text-4xl font-bold my-4 text-orange-900">₹29<span className="text-lg font-normal text-muted-foreground">/task</span></div>
            <p className="text-sm text-muted-foreground">Skip ads instantly.</p>
          </CardHeader>
          <CardContent className="flex-1 p-6">
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                <span>Skip Ads on Standard/AI tools</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                <span>Pay via UPI instantly</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                <span>No commitment</span>
              </li>
            </ul>
          </CardContent>
          <CardFooter className="p-6 pt-0 mt-auto">
            <Button variant="outline" className="w-full border-orange-300 text-orange-700 hover:bg-orange-100">Try When Needed</Button>
          </CardFooter>
        </Card>

        {/* Tier 3: Pro */}
        <Card className="flex flex-col border-primary shadow-xl relative transform md:-translate-y-4 z-10 bg-card">
          <div className="absolute top-0 inset-x-0 transform -translate-y-1/2 flex justify-center">
            <Badge className="bg-primary text-primary-foreground font-bold px-4 py-1.5 text-sm uppercase tracking-wider">Recommended</Badge>
          </div>
          <CardHeader className="text-center pb-2 bg-primary/5 pt-8">
            <CardTitle className="text-xl text-primary">Monthly Pro</CardTitle>
            <div className="text-5xl font-extrabold my-4">₹199<span className="text-xl font-normal text-muted-foreground">/mo</span></div>
            <p className="text-sm text-muted-foreground">The best value for professionals.</p>
          </CardHeader>
          <CardContent className="flex-1 p-6">
            <ul className="space-y-4 text-sm font-medium">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span>Unlimited Standard & AI Tasks</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span>Zero Ads, ever</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span>30-day secure file history</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span>Priority fast processing</span>
              </li>
            </ul>
          </CardContent>
          <CardFooter className="p-6 pt-0 mt-auto bg-primary/5 pb-8">
            <Link href="/signup" className="w-full">
              <Button className="w-full text-base h-12 shadow-lg hover:shadow-xl transition-shadow">Subscribe Pro</Button>
            </Link>
          </CardFooter>
        </Card>

        {/* Tier 4: Lifetime */}
        <Card className="flex flex-col bg-slate-900 text-slate-100 border-slate-800">
          <CardHeader className="text-center pb-2 bg-slate-950">
            <CardTitle className="text-xl text-slate-200">Lifetime Deal</CardTitle>
            <div className="text-4xl font-bold my-4">₹999<span className="text-lg font-normal text-slate-400"> once</span></div>
            <p className="text-sm text-slate-400">Pay once, use forever.</p>
          </CardHeader>
          <CardContent className="flex-1 p-6">
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0" />
                <span>All Pro features</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0" />
                <span>Never pay a subscription again</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0" />
                <span>Early access to new tools</span>
              </li>
            </ul>
          </CardContent>
          <CardFooter className="p-6 pt-0 mt-auto">
            <Link href="/signup" className="w-full">
              <Button variant="secondary" className="w-full bg-white text-black hover:bg-slate-200 h-11">Get Lifetime Deal</Button>
            </Link>
          </CardFooter>
        </Card>
      </div>

      {/* FAQ */}
      <div className="container mx-auto max-w-3xl">
        <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible className="w-full bg-card rounded-xl border p-2">
          <AccordionItem value="item-1" className="border-b-0 px-4">
            <AccordionTrigger className="text-left font-semibold">How secure are my documents?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Extremely secure. All uploads use enterprise-grade TLS encryption. For guest users, files are automatically and permanently deleted from our servers 1 hour after processing. We never read, share, or sell your data.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2" className="border-b-0 px-4">
            <AccordionTrigger className="text-left font-semibold">Do I need to create an account?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              No! You can use almost all tools as a guest. Creating an account is completely optional, but it gives you access to file history (for Pro users) and faster checkout if you use Pay-Per-Task.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3" className="border-b-0 px-4">
            <AccordionTrigger className="text-left font-semibold">How does the UPI payment work?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              For the ₹29 Pay-Per-Task option, you simply scan a QR code or enter your UPI ID. The payment confirms instantly, and your file downloads immediately without any ads.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4" className="border-b-0 px-4">
            <AccordionTrigger className="text-left font-semibold">What's the difference between Standard and AI tools?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Standard tools (like PDF to Word) use traditional processing algorithms. AI tools (like Chat with PDF or Translate) use advanced machine learning models that are more expensive to run, which is why they require either a Pro subscription, ₹29, or watching 3 short ads instead of 1.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
