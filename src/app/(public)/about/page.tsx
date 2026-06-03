import { AboutSection } from "@/components/home/about-section"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Mohammed Yahia — Robotics Instructor, STEM Educator, Entrepreneur, and Engineering Student.",
}

export default function AboutPage() {
  return (
    <div className="pt-20">
      <AboutSection />
    </div>
  )
}
