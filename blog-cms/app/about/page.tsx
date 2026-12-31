import type { Metadata } from "next";
import Link from "next/link";
import { PublicPage } from "@/components/public-page";

export const metadata: Metadata = {
  title: "About VersaExam",
  description: "Learn about VersaExam and our academic support for online learning, exams, assignments, and study resources.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PublicPage
      eyebrow="About VersaExam"
      title="Support for the work of learning."
      description="VersaExam connects students with practical support for online learning, exam preparation, coursework, and study materials."
    >
      <p>Online study can bring together demanding deadlines, unfamiliar platforms, and a lot of material to organize. VersaExam offers a place to ask about support that fits your course and the work in front of you.</p>
      <h2>What we cover</h2>
      <p>Our services include help with online classes, assignments, study guides, revision notes, and practice resources. Availability and fit depend on the details of each request.</p>
      <p>Explore the <Link href="/services">services we offer</Link>, read ideas in the <Link href="/blog">study journal</Link>, or <Link href="/contact">contact our team</Link> with a question.</p>
    </PublicPage>
  );
}
