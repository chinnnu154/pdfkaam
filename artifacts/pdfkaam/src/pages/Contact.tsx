import { Mail, MessageSquare, Clock } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { useSeoMeta } from "../hooks/useSeoMeta";

export default function Contact() {
  useSeoMeta({ title: "Contact Us", description: "Get in touch with the PDFKaam team for support, billing, or legal queries." });
  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <h1 className="text-3xl font-bold mb-2">Contact Us</h1>
      <p className="text-muted-foreground mb-10">We're here to help. Expect a reply within 24 hours.</p>

      <div className="grid gap-4">
        <Card>
          <CardContent className="p-6 flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-xl text-primary">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">General Support</h3>
              <p className="text-sm text-muted-foreground mb-2">Tool issues, account problems, and general questions.</p>
              <a href="mailto:support@pdfkaam.in" className="text-sm text-primary font-medium hover:underline">
                support@pdfkaam.in
              </a>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-start gap-4">
            <div className="p-3 bg-orange-100 rounded-xl text-orange-600">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">Billing &amp; Payments</h3>
              <p className="text-sm text-muted-foreground mb-2">Payment issues, refund requests, and subscription queries.</p>
              <a href="mailto:billing@pdfkaam.in" className="text-sm text-primary font-medium hover:underline">
                billing@pdfkaam.in
              </a>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-start gap-4">
            <div className="p-3 bg-purple-100 rounded-xl text-purple-600">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">Response Time</h3>
              <p className="text-sm text-muted-foreground">
                We respond to all queries within <strong className="text-foreground">24 hours</strong> on business days
                (Monday–Saturday, 10 AM – 6 PM IST).
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
