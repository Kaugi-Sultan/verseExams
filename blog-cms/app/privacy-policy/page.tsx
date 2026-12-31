import type { Metadata } from "next";
import { PublicPage } from "@/components/public-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read how VersaExam handles information submitted through its website and contact channels.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <PublicPage
      eyebrow="Legal"
      title="Privacy Policy"
      description="This notice explains the information you may share when using the VersaExam website."
    >
      <h2>Information you provide</h2>
      <p>If you submit a booking or contact request, you may provide details such as your name, email address, phone number, course information, deadlines, instructions, and files you choose to attach. If you contact us directly, we receive the information included in your message.</p>
      <h2>How information is used</h2>
      <p>We use information you submit to respond to questions, review service requests, and communicate with you about those requests. Do not send information that is not needed to discuss your request.</p>
      <h2>Information stored in your browser</h2>
      <p>Some site features use your browser's local storage to remember form details or preserve chat-related state on that device. You can clear this information using your browser settings. Clearing it may affect those features.</p>
      <h2>Contact</h2>
      <p>For a privacy question or request about information you have sent us, email <a href="mailto:versaexam@gmail.com">versaexam@gmail.com</a>.</p>
      <p>This notice describes the website's current practices at a general level and is not legal advice.</p>
    </PublicPage>
  );
}
