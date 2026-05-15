import { useSeoMeta } from "../hooks/useSeoMeta";

export default function Privacy() {
  useSeoMeta({ title: "Privacy Policy", description: "How PDFKaam collects, uses, and protects your data." });
  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
      <p className="text-muted-foreground mb-8">Last updated: May 2025</p>

      <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8 text-sm leading-relaxed">

        <section>
          <h2 className="text-xl font-semibold mb-3">1. Who We Are</h2>
          <p className="text-muted-foreground">
            PDFKaam ("we", "our", or "us") is an online PDF utility platform made for India. We provide
            tools to merge, compress, split, convert, and chat with PDF documents. This Privacy Policy
            explains how we handle your information when you use PDFKaam.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">2. Information We Collect</h2>
          <div className="space-y-4 text-muted-foreground">
            <div>
              <h3 className="font-medium text-foreground mb-1">Guest Users (no account)</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>A randomly generated session ID (stored in your browser's localStorage)</li>
                <li>Files you upload — temporarily held in memory during processing only</li>
                <li>Country code (derived from IP, stored as a single text field)</li>
                <li>Tool usage counts per session</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-foreground mb-1">Registered Users</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Name and email address you provide during signup</li>
                <li>Encrypted password (we use bcrypt; we never store your raw password)</li>
                <li>Task history — file names, tool used, date, status</li>
                <li>Wallet balance and subscription status</li>
                <li>Payment reference IDs (from Razorpay, if applicable)</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-foreground mb-1">Automatically Collected</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Browser type and device type (for compatibility)</li>
                <li>Aggregated usage analytics via Google Analytics (no personal data)</li>
                <li>Ad impressions via Google AdSense</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">3. How We Use Your Files</h2>
          <p className="text-muted-foreground mb-2">
            Your uploaded files are processed entirely in your browser (client-side) for basic and most
            standard tools using open-source PDF libraries. <strong className="text-foreground">We do not
            upload your files to our servers for basic tools.</strong>
          </p>
          <p className="text-muted-foreground">
            For AI-powered tools (Summarize, Chat with PDF, Translate, OCR), text extracted from your
            document is sent to our AI provider (OpenRouter) for processing. No full files are stored on
            third-party servers — only the extracted text needed for the AI request.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">4. Data Retention</h2>
          <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
            <li><strong className="text-foreground">Guest sessions:</strong> Automatically deleted when you close the tab (via browser unload event) or after 24 hours of inactivity, whichever comes first.</li>
            <li><strong className="text-foreground">Registered user task history:</strong> Retained for 30 days, then automatically purged.</li>
            <li><strong className="text-foreground">Account data:</strong> Retained until you delete your account. Write to us at privacy@pdfkaam.in to request deletion.</li>
            <li><strong className="text-foreground">Payment records:</strong> Retained for 7 years as required by Indian GST law.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">5. Cookies &amp; Local Storage</h2>
          <p className="text-muted-foreground">
            We use browser localStorage to store your anonymous session ID and language preference. We use
            an HttpOnly session cookie (<code>pdfkaam.sid</code>) to maintain your login state if you
            create an account. Google Analytics and AdSense may set their own cookies — you can opt out
            via your browser settings or the Google Ads Settings page.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">6. Third-Party Services</h2>
          <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
            <li><strong className="text-foreground">Google Analytics:</strong> Anonymised page-view and event data.</li>
            <li><strong className="text-foreground">Google AdSense:</strong> Serves contextual ads. Google may use cookies for ad personalisation.</li>
            <li><strong className="text-foreground">Razorpay:</strong> Payment processing for paid features. We do not store your card details.</li>
            <li><strong className="text-foreground">OpenRouter:</strong> Hosts the AI models used for AI tools. Text is sent over HTTPS and not stored by us.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">7. Your Rights (DPDP Act 2023)</h2>
          <p className="text-muted-foreground mb-2">
            Under India's Digital Personal Data Protection Act 2023, you have the right to:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
            <li>Know what personal data we hold about you</li>
            <li>Correct inaccurate data</li>
            <li>Delete your data (right to erasure)</li>
            <li>Withdraw consent at any time</li>
          </ul>
          <p className="text-muted-foreground mt-2">
            To exercise these rights, email us at <a href="mailto:privacy@pdfkaam.in" className="text-primary hover:underline">privacy@pdfkaam.in</a>.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">8. Security</h2>
          <p className="text-muted-foreground">
            All data is transmitted over HTTPS/TLS. Passwords are hashed with bcrypt. Session tokens are
            stored in HttpOnly cookies. We perform regular security reviews.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">9. Contact</h2>
          <p className="text-muted-foreground">
            Questions about this policy? Email us at{" "}
            <a href="mailto:privacy@pdfkaam.in" className="text-primary hover:underline">privacy@pdfkaam.in</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
