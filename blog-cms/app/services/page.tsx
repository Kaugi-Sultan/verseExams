import type { Metadata } from "next";
import Link from "next/link";
import { PublicPage } from "@/components/public-page";

export const metadata: Metadata = {
  title: "Academic Support Services",
  description: "Explore VersaExam support for online classes, assignments, study guides, revision notes, and practice resources.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <PublicPage
      eyebrow="Our Services"
      title="Academic support, shaped around your needs."
      description="Tell us what you are working on and what kind of support you need. We will confirm whether we can help with your request."
    >
      <h2>Online class support</h2>
      <p>Get help navigating course requirements and learning platforms such as Canvas, Blackboard, Moodle, and D2L.</p>
      <h2>Assignments and writing</h2>
      <p>Ask about support with essays, research papers, case studies, homework, and other course assignments.</p>
      <h2>Study resources</h2>
      <p>Request information about subject guides, organized revision notes, and practice resources for your course.</p>
      <h2>Exam preparation</h2>
      <p>Ask about preparation resources for your exam format or platform. We will confirm the scope and availability before you proceed.</p>
      <p>Have a particular course, platform, or deadline in mind? <Link href="/contact">Contact us</Link> to discuss your request.</p>
    </PublicPage>
  );
}
