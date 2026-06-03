import Link from "next/link"
import { Code2, Globe, MessageCircle, Play, Heart, Mail } from "lucide-react"
import { SITE_CONFIG, NAV_ITEMS } from "@/lib/constants"

const socialIcons = [
  { name: "GitHub", icon: Code2, href: SITE_CONFIG.links.github },
  { name: "LinkedIn", icon: Globe, href: SITE_CONFIG.links.linkedin },
  { name: "Twitter", icon: MessageCircle, href: SITE_CONFIG.links.twitter },
  { name: "YouTube", icon: Play, href: SITE_CONFIG.links.youtube },
]

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white font-heading font-extrabold text-sm">
                MY
              </div>
              <span className="font-heading font-bold">{SITE_CONFIG.name.split(" ")[0]}</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Building future innovators through robotics, programming, and STEM education.
            </p>
            <div className="flex gap-2">
              {socialIcons.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground hover:text-primary hover:border-primary/30 transition-all duration-200"
                  aria-label={social.name}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-sm mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-sm mb-4">Services</h3>
            <ul className="space-y-2">
              {["Curriculum Development", "Robotics Training", "STEM Consulting", "Arduino Projects"].map(
                (service) => (
                  <li key={service}>
                    <Link
                      href="/services"
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {service}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-sm mb-4">Contact</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:hello@mohammedyahia.com"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
                >
                  <Mail className="h-3.5 w-3.5" />
                  hello@mohammedyahia.com
                </a>
              </li>
              <li>
                <p className="text-sm text-muted-foreground">
                  Ready to build the future?
                </p>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            Built with <Heart className="h-3 w-3 text-primary" /> for STEM education
          </p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
    </footer>
  )
}
