import type { Metadata } from "next";
import Link from "next/link";
import { PublicPage } from "@/components/public-page";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Review the basic terms for using the VersaExam website and making a service inquiry.",
  alternates: { canonical: "/terms-of-use" },
};

export default function TermsOfUsePage() {
  return (
    <PublicPage
      eyebrow="Legal"
      title="Terms of Use"
      description="These terms cover your use of the VersaExam website."
    >
      <h2>Website information</h2>
      <p>The website provides general information about VersaExam and its services. Service availability and suitability depend on the details of each request; submitting a form or message is an inquiry, not confirmation that a service has been accepted.</p>
      <h2>Using the website</h2>
      <p>Use the site lawfully and provide accurate information when contacting us. Only submit files and personal information that you are authorized to share and that are relevant to your request.</p>
      <h2>External services and links</h2>
      <p>The website may link to third-party services, including WhatsApp. Those services have their own terms and privacy practices, which apply when you use them.</p>
      <h2>Questions</h2>
      <p>Questions about these terms can be sent to <a href="mailto:versaexam@gmail.com">versaexam@gmail.com</a>. For details about information submitted through the site, read our <Link href="/privacy-policy">Privacy Policy</Link>.</p>
    </PublicPage>
  );
}
