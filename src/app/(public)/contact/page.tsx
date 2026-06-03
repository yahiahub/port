import { ContactSection } from "@/components/home/contact-section"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Mohammed Yahia for robotics training, STEM consulting, and collaboration.",
}

export default function ContactPage() {
  return (
    <div className="pt-20">
      <ContactSection />
    </div>
  )
}
