import type { Metadata } from "next";
import Link from "next/link";
import { PublicPage } from "@/components/public-page";

export const metadata: Metadata = {
  title: "Contact VersaExam",
  description: "Contact VersaExam by email or WhatsApp to ask about academic support and service availability.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PublicPage
      eyebrow="Get in touch"
      title="Contact VersaExam."
      description="Reach out with your course, platform, and the kind of support you are looking for."
    >
      <h2>Email</h2>
      <p><a href="mailto:versaexam@gmail.com">versaexam@gmail.com</a></p>
      <h2>WhatsApp</h2>
      <p><a href="https://wa.me/16727631736" rel="noopener noreferrer">+1 672 763 1736</a></p>
      <p>For a service request, you can also use the <Link href="/?page=contact">booking form</Link>. See our <Link href="/privacy-policy">Privacy Policy</Link> for information about details you share with us.</p>
    </PublicPage>
  );
}
