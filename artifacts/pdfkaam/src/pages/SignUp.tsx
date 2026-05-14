import React from "react";
import { Link } from "wouter";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { SiGoogle } from "react-icons/si";
import { CheckCircle2 } from "lucide-react";
import { useToast } from "../hooks/use-toast";

export default function SignUp() {
  const { toast } = useToast();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Account created", description: "Welcome to PDFKaam!" });
    // Simulate navigation
    window.location.href = "/dashboard";
  };

  return (
    <div className="min-h-[calc(100vh-16rem)] flex items-center justify-center p-4 bg-muted/20 py-12">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        
        <div className="hidden lg:flex flex-col justify-center pr-12">
          <h1 className="text-4xl font-bold mb-6 text-foreground tracking-tight">
            Do more with your PDFs. <span className="text-primary">Faster.</span>
          </h1>
          <div className="space-y-6">
            {[
              "Save your task history for 30 days",
              "Get 5 free AI tasks every month",
              "Re-download files without watching ads",
              "Priority processing queue"
            ].map((benefit, i) => (
              <div key={i} className="flex items-center gap-3 text-lg text-muted-foreground">
                <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <Card className="w-full max-w-md mx-auto shadow-xl border-primary/10">
          <CardHeader className="space-y-2 text-center pb-6">
            <CardTitle className="text-2xl font-bold">Create an account</CardTitle>
            <CardDescription>
              Join 50,000+ users managing PDFs effortlessly
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full h-11 mb-6" onClick={() => toast({title: "Google Signup initiated"})}>
              <SiGoogle className="w-4 h-4 mr-2 text-red-500" />
              Sign up with Google
            </Button>
            
            <div className="mb-6 flex items-center">
              <div className="flex-1 border-t"></div>
              <span className="px-3 text-sm text-muted-foreground">or sign up with email</span>
              <div className="flex-1 border-t"></div>
            </div>

            <form onSubmit={onSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="John Doe" required className="h-11" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="you@example.com" required className="h-11" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required className="h-11" />
              </div>
              <Button type="submit" className="w-full h-11 text-base font-semibold shadow-md">
                Create Account
              </Button>
            </form>

            <p className="text-center text-sm text-muted-foreground mt-8">
              Already have an account?{" "}
              <Link href="/login" className="text-primary font-medium hover:underline">
                Log in
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
