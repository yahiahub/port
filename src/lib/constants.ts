export const SITE_CONFIG = {
  name: "Mohammed Yahia",
  title: "Mohammed Yahia — Robotics & STEM Educator",
  description:
    "Robotics Instructor, STEM Educator, Entrepreneur, and Curriculum Designer helping students transform ideas into real-world engineering projects.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ogImage: "/images/og-image.jpg",
  links: {
    github: "https://github.com/mohammedyahia",
    linkedin: "https://linkedin.com/in/mohammedyahia",
    twitter: "https://twitter.com/mohammedyahia",
    youtube: "https://youtube.com/@mohammedyahia",
  },
}

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
]

export const ADMIN_NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
  { label: "Projects", href: "/dashboard/projects", icon: "FolderKanban" },
  { label: "Blog", href: "/dashboard/blog", icon: "FileText" },
  { label: "Services", href: "/dashboard/services", icon: "Briefcase" },
  { label: "Messages", href: "/dashboard/messages", icon: "MessageSquare" },
  { label: "Media", href: "/dashboard/media", icon: "Image" },
  { label: "Analytics", href: "/dashboard/analytics", icon: "BarChart3" },
  { label: "Settings", href: "/dashboard/settings", icon: "Settings" },
]

export const SOCIAL_LINKS = [
  { name: "GitHub", href: "https://github.com/mohammedyahia", icon: "Github" },
  { name: "LinkedIn", href: "https://linkedin.com/in/mohammedyahia", icon: "Linkedin" },
  { name: "Twitter", href: "https://twitter.com/mohammedyahia", icon: "Twitter" },
  { name: "YouTube", href: "https://youtube.com/@mohammedyahia", icon: "Youtube" },
]

export const HERO_CONTENT = {
  headline: "Building Future Innovators Through Robotics, Programming & STEM Education",
  subheading:
    "Robotics Instructor, STEM Educator, Entrepreneur, and Curriculum Designer helping students transform ideas into real-world engineering projects.",
  ctaPrimary: { label: "View Portfolio", href: "/portfolio" },
  ctaSecondary: { label: "Read Blog", href: "/blog" },
}

export const ABOUT_TIMELINE = [
  { year: "2024", title: "Founder of Techno Titans Academy", description: "Founded a STEM education academy" },
  { year: "2023", title: "Robotics Instructor", description: "Teaching robotics and programming" },
  { year: "2022", title: "Engineering Student", description: "Pursuing engineering degree" },
  { year: "2021", title: "STEM Curriculum Developer", description: "Developing STEM curricula" },
]
