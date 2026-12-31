import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://versaexam.com"),
  title: { default: "VersaExam | Study Journal", template: "%s | VersaExam" },
  description: "Practical ideas for planning, practice, revision, and exam preparation.",
  robots: { index: true, follow: true },
  icons: {
    icon: "/versaexam.ico",
    shortcut: "/versaexam.ico",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <header className="site-header">
          <div className="shell header-inner">
            <Link href="/blog" className="wordmark" aria-label="VersaExam Journal home">
              <span className="wordmark-mark" aria-hidden="true">V</span>
              <span>Versa<span className="wordmark-light">Exam</span><small>THE STUDY JOURNAL</small></span>
            </Link>
            <nav aria-label="Main navigation">
              <Link href="/" className="nav-link">Home</Link>
              <Link href="/about" className="nav-link">About</Link>
              <Link href="/services" className="nav-link">Services</Link>
              <Link href="/contact" className="nav-link">Contact</Link>
              <Link href="/blog" className="nav-link">Journal</Link>
              <Link href="/admin/login" className="nav-admin">Editorial sign in <span aria-hidden="true">↗</span></Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="shell footer-inner">
            <Link href="/" className="footer-mark">VersaExam <span>Journal</span></Link>
            <p>Thoughtful study, one session at a time.</p>
            <nav className="footer-note" aria-label="Footer navigation">
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/privacy-policy">Privacy</Link>
              <Link href="/terms-of-use">Terms</Link>
            </nav>
          </div>
        </footer>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://versaexam.com/#organization",
              name: "VersaExam",
              url: "https://versaexam.com/",
              email: "versaexam@gmail.com",
              telephone: "+16727631736",
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer support",
                email: "versaexam@gmail.com",
                telephone: "+16727631736",
                availableLanguage: "English",
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
