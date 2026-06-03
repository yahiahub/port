"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Send, Mail, MapPin, Phone, CheckCircle } from "lucide-react"
import { Button, Input, Textarea, Label } from "@/components/ui"
import { SectionReveal } from "@/components/shared/section-reveal"

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      if (res.ok) {
        setSubmitted(true)
        setFormData({ name: "", email: "", service: "", message: "" })
        setTimeout(() => setSubmitted(false), 5000)
      }
    } catch {
      // handle error silently
    }
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
              Let&apos;s{" "}
              <span className="text-gradient">Connect</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Have a project in mind? Let&apos;s build something amazing together.
            </p>
          </div>
        </SectionReveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <SectionReveal delay={0.2}>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="service">Service Interested In</Label>
                <Input
                  id="service"
                  placeholder="e.g., Robotics Training, Curriculum Development"
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Tell me about your project..."
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>
              <Button type="submit" size="lg" className="w-full group">
                {submitted ? (
                  <>
                    <CheckCircle className="mr-2 h-5 w-5" />
                    Message Sent!
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </Button>
            </form>
          </SectionReveal>

          <SectionReveal delay={0.3}>
            <div className="space-y-8">
              <div className="rounded-xl border border-border bg-surface p-6 space-y-6">
                <ContactInfoItem
                  icon={Mail}
                  label="Email"
                  value="hello@mohammedyahia.com"
                  href="mailto:hello@mohammedyahia.com"
                />
                <ContactInfoItem
                  icon={MapPin}
                  label="Location"
                  value="Egypt"
                />
                <ContactInfoItem
                  icon={Phone}
                  label="Phone"
                  value="Available upon request"
                />
              </div>

              <div className="relative overflow-hidden rounded-xl border border-border bg-surface p-6">
                <h3 className="font-heading font-bold mb-2">Let&apos;s Build the Future</h3>
                <p className="text-sm text-muted-foreground">
                  Whether you&apos;re a student eager to learn robotics, a school looking to start
                  a STEM program, or an organization needing curriculum development — I&apos;d love
                  to hear from you.
                </p>
                <div className="mt-4 flex gap-2">
                  {["Robotics", "STEM", "Education", "Innovation"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}

function ContactInfoItem({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail
  label: string
  value: string
  href?: string
}) {
  const content = (
    <div className="flex items-center gap-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium">{value}</p>
      </div>
    </div>
  )

  if (href) {
    return (
      <a href={href} className="block hover:text-primary transition-colors">
        {content}
      </a>
    )
  }

  return content
}
