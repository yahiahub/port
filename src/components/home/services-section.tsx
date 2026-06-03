"use client"

import { motion } from "framer-motion"
import { SectionReveal } from "@/components/shared/section-reveal"
import { Card, CardContent } from "@/components/ui"
import {
  BookOpen,
  Cpu,
  CircuitBoard,
  Code2,
  Lightbulb,
  GraduationCap,
  type LucideIcon,
} from "lucide-react"

const services = [
  {
    icon: BookOpen,
    title: "Curriculum Development",
    description: "Design engaging STEM curricula that combine theory with hands-on robotics projects.",
    color: "#E0A800",
  },
  {
    icon: Cpu,
    title: "Robotics Training",
    description: "Practical robotics training using Arduino, sensors, motors, and microcontrollers.",
    color: "#4FC3F7",
  },
  {
    icon: CircuitBoard,
    title: "Arduino Projects",
    description: "Custom Arduino-based projects from simple circuits to advanced autonomous systems.",
    color: "#0F3D91",
  },
  {
    icon: Code2,
    title: "Scratch Development",
    description: "Interactive Scratch programming for young learners to build games and animations.",
    color: "#E0A800",
  },
  {
    icon: Lightbulb,
    title: "STEM Consulting",
    description: "Strategic consulting for schools and institutions starting or expanding STEM programs.",
    color: "#4FC3F7",
  },
  {
    icon: GraduationCap,
    title: "Mentorship",
    description: "One-on-one mentorship for students pursuing robotics, engineering, and technology.",
    color: "#0F3D91",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 sm:py-32 bg-surface/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
              Services &amp;{" "}
              <span className="text-gradient">Expertise</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Comprehensive STEM education and robotics services
            </p>
          </div>
        </SectionReveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard key={service.title} {...service} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceCard({
  icon: Icon,
  title,
  description,
  color,
  index,
}: {
  icon: LucideIcon
  title: string
  description: string
  color: string
  index: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <Card className="group h-full cursor-default border-border/50 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
        <CardContent className="p-6">
          <div
            className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl"
            style={{ backgroundColor: `${color}15` }}
          >
            <Icon className="h-6 w-6" style={{ color }} />
          </div>
          <h3 className="font-heading text-lg font-bold">{title}</h3>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{description}</p>
        </CardContent>
      </Card>
    </motion.div>
  )
}
