import { Mail, MapPin, Phone, Clock } from "lucide-react"
import { SITE_CONFIG } from "@/lib/constants"

const contactDetails = [
  { icon: Mail, label: "Email", value: "hello@mohammedyahia.com", href: "mailto:hello@mohammedyahia.com" },
  { icon: MapPin, label: "Location", value: "Egypt (Remote / On-site)" },
  { icon: Phone, label: "Phone", value: "Available upon request" },
  { icon: Clock, label: "Availability", value: "Mon - Sat, 9:00 AM - 6:00 PM" },
]

export function ContactInfo() {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="font-heading text-xl font-bold mb-2">Let&apos;s Build Something Amazing</h3>
        <p className="text-muted-foreground">
          Have a project in mind or just want to chat about robotics and STEM education?
          I&apos;d love to hear from you.
        </p>
      </div>

      <div className="space-y-4">
        {contactDetails.map((detail) => {
          const Icon = detail.icon
          return (
            <div key={detail.label} className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium">{detail.label}</p>
                {detail.href ? (
                  <a href={detail.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {detail.value}
                  </a>
                ) : (
                  <p className="text-sm text-muted-foreground">{detail.value}</p>
                )}
              </div>
            </div>
          )
        })}
      </div>

      <div>
        <h4 className="font-heading font-semibold text-sm mb-3">Follow Me</h4>
        <div className="flex gap-2">
          {Object.entries(SITE_CONFIG.links).map(([name, href]) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground hover:text-primary hover:border-primary/30 transition-all duration-200"
            >
              <span className="text-xs font-medium uppercase">{name[0]}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
