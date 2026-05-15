import { useSeoMeta } from "../hooks/useSeoMeta";

export default function Terms() {
  useSeoMeta({ title: "Terms of Service", description: "PDFKaam terms of use, payment policy, and data disclaimer." });
  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <h1 className="text-3xl font-bold mb-2">Terms of Service</h1>
      <p className="text-muted-foreground mb-8">Last updated: May 2025</p>

      <div className="space-y-8 text-sm leading-relaxed">

        <section>
          <h2 className="text-xl font-semibold mb-3">1. Acceptance of Terms</h2>
          <p className="text-muted-foreground">
            By accessing or using PDFKaam (the "Service"), you agree to be bound by these Terms of
            Service. If you do not agree, please do not use the Service.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">2. Description of Service</h2>
          <p className="text-muted-foreground">
            PDFKaam provides online PDF processing tools including but not limited to merging,
            splitting, compressing, converting, watermarking, and AI-assisted analysis of PDF documents.
            Basic tools are free. Some advanced and AI tools require watching an advertisement or making
            a small payment.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">3. Acceptable Use</h2>
          <p className="text-muted-foreground mb-2">You agree NOT to use PDFKaam to:</p>
          <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
            <li>Process, distribute, or store illegal, fraudulent, or harmful documents</li>
            <li>Upload content that infringes on any third party's intellectual property rights</li>
            <li>Process government-issued documents for fraudulent purposes</li>
            <li>Attempt to reverse-engineer, scrape, or overload our systems</li>
            <li>Use automated scripts or bots to access the Service without our written consent</li>
            <li>Circumvent the ad-watching or payment requirements for paid tools</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">4. Guest User Policy</h2>
          <p className="text-muted-foreground">
            Guest (anonymous) users may use basic tools without creating an account. All files processed
            by guest users are <strong className="text-foreground">automatically and permanently deleted</strong> when
            the browser session ends or after 24 hours of inactivity. PDFKaam is not responsible for
            any data loss resulting from browser closure by a guest user.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">5. Registered Accounts</h2>
          <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
            <li>You are responsible for maintaining the confidentiality of your password.</li>
            <li>You must provide accurate information when creating an account.</li>
            <li>You may not share your account with others.</li>
            <li>We reserve the right to suspend accounts that violate these Terms.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">6. Payments &amp; Refunds</h2>
          <div className="space-y-3 text-muted-foreground">
            <p>
              <strong className="text-foreground">Pay Per Task (₹29):</strong> Payments are
              non-refundable once a tool task has been successfully completed and the download link
              delivered.
            </p>
            <p>
              <strong className="text-foreground">Monthly Pro (₹199/month):</strong> You may cancel
              your subscription at any time. Access continues until the end of the current billing
              period. No partial-month refunds.
            </p>
            <p>
              <strong className="text-foreground">Lifetime Plan (₹999):</strong> One-time payment,
              non-refundable after 7 days of purchase.
            </p>
            <p>
              If a payment was made but the tool failed to deliver a result, contact us at{" "}
              <a href="mailto:support@pdfkaam.in" className="text-primary hover:underline">support@pdfkaam.in</a>{" "}
              within 48 hours for a review.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">7. Intellectual Property</h2>
          <p className="text-muted-foreground">
            PDFKaam and its original content, features, and functionality are owned by PDFKaam and are
            protected by Indian and international copyright law. You retain full ownership of any
            documents you upload and process through the Service.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">8. Disclaimer of Warranties</h2>
          <p className="text-muted-foreground">
            The Service is provided "as is" without any warranties of any kind. We do not guarantee
            that the Service will be uninterrupted, error-free, or that results will be 100% accurate —
            especially for AI-powered tools. Always keep backups of important documents.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">9. Limitation of Liability</h2>
          <p className="text-muted-foreground">
            To the maximum extent permitted by applicable law, PDFKaam shall not be liable for any
            indirect, incidental, special, or consequential damages arising from your use of the
            Service, including data loss.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">10. Governing Law</h2>
          <p className="text-muted-foreground">
            These Terms are governed by the laws of India. Any disputes shall be subject to the
            exclusive jurisdiction of the courts in India.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">11. Changes to Terms</h2>
          <p className="text-muted-foreground">
            We reserve the right to modify these Terms at any time. We will notify registered users
            via email of material changes. Continued use of the Service after changes constitutes
            acceptance of the new Terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">12. Contact</h2>
          <p className="text-muted-foreground">
            For questions about these Terms, email{" "}
            <a href="mailto:legal@pdfkaam.in" className="text-primary hover:underline">legal@pdfkaam.in</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
