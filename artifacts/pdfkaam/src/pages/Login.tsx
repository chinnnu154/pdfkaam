import React from "react";
import { Link } from "wouter";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { SiGoogle } from "react-icons/si";
import { useToast } from "../hooks/use-toast";

export default function Login() {
  const { toast } = useToast();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Login successful", description: "Welcome back to PDFKaam!" });
    // Simulate navigation
    window.location.href = "/dashboard";
  };

  return (
    <div className="min-h-[calc(100vh-16rem)] flex items-center justify-center p-4 bg-muted/20">
      <Card className="w-full max-w-md shadow-xl border-primary/10">
        <CardHeader className="space-y-2 text-center pb-6">
          <div className="mx-auto bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-2">
            <span className="font-bold text-primary text-xl">P</span>
          </div>
          <CardTitle className="text-2xl font-bold">Welcome back</CardTitle>
          <CardDescription>
            Log in to manage your PDFs and subscription
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" required className="h-11" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <a href="#" className="text-sm font-medium text-primary hover:underline">
                  Forgot password?
                </a>
              </div>
              <Input id="password" type="password" required className="h-11" />
            </div>
            <Button type="submit" className="w-full h-11 text-base font-semibold shadow-md">
              Log In
            </Button>
          </form>

          <div className="my-6 flex items-center">
            <div className="flex-1 border-t"></div>
            <span className="px-3 text-sm text-muted-foreground">or</span>
            <div className="flex-1 border-t"></div>
          </div>

          <Button variant="outline" className="w-full h-11" onClick={() => toast({title: "Google Login initiated"})}>
            <SiGoogle className="w-4 h-4 mr-2 text-red-500" />
            Continue with Google
          </Button>

          <p className="text-center text-sm text-muted-foreground mt-8">
            Don't have an account?{" "}
            <Link href="/signup" className="text-primary font-medium hover:underline">
              Sign up free
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
