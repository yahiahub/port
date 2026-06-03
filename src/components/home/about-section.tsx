"use client"

import { motion } from "framer-motion"
import { useInView } from "@/hooks"
import { SectionReveal } from "@/components/shared/section-reveal"
import { ABOUT_TIMELINE } from "@/lib/constants"
import { GraduationCap, Briefcase, Users, BookOpen } from "lucide-react"

const stats = [
  { label: "Projects Completed", value: 50, suffix: "+", icon: Briefcase },
  { label: "Students Mentored", value: 500, suffix: "+", icon: Users },
  { label: "Courses Developed", value: 12, suffix: "", icon: BookOpen },
  { label: "Years Experience", value: 5, suffix: "+", icon: GraduationCap },
]

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
              About{" "}
              <span className="text-gradient">Me</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Robotics Instructor, STEM Educator, Entrepreneur &amp; Engineering Student
            </p>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.2}>
          <div className="mt-16 grid gap-12 lg:grid-cols-2">
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-8">
                <div className="aspect-[4/5] w-full rounded-xl bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-primary/20 mb-4">
                      <span className="font-heading text-3xl font-extrabold text-primary">MY</span>
                    </div>
                    <h3 className="font-heading text-xl font-bold">Mohammed Yahia</h3>
                    <p className="mt-1 text-sm text-muted-foreground">Robotics &amp; STEM Educator</p>
                    <div className="mt-4 flex justify-center gap-3">
                      {["Arduino", "Robotics", "STEM", "AI"].map((tag) => (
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
              </div>
            </div>

            <div className="space-y-8">
              <p className="text-lg leading-relaxed text-muted-foreground">
                Passionate about building the next generation of innovators through hands-on robotics,
                programming, and STEM education. As the founder of Techno Titans Academy, I&apos;ve
                helped hundreds of students discover the exciting world of engineering and technology.
              </p>

              <div className="space-y-6">
                <h3 className="font-heading text-lg font-bold">Journey</h3>
                <div className="relative pl-8 space-y-6 before:absolute before:left-3 before:top-1 before:h-[calc(100%-1rem)] before:w-0.5 before:bg-border">
                  {ABOUT_TIMELINE.map((item, i) => (
                    <TimelineItem
                      key={item.title}
                      year={item.year}
                      title={item.title}
                      description={item.description}
                      index={i}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.3}>
          <div className="mt-20 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-surface p-6 text-center hover:border-primary/30 transition-all duration-300"
                >
                  <Icon className="mx-auto h-6 w-6 text-primary" />
                  <StatCounter end={stat.value} suffix={stat.suffix} />
                  <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
                </div>
              )
            })}
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}

function TimelineItem({
  year,
  title,
  description,
  index,
}: {
  year: string
  title: string
  description: string
  index: number
}) {
  const { ref, isInView } = useInView({ threshold: 0.2 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
      transition={{ delay: index * 0.15, duration: 0.5 }}
    >
      <span className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-primary bg-background">
        <span className="h-2 w-2 rounded-full bg-primary" />
      </span>
      <span className="text-xs font-semibold text-primary">{year}</span>
      <h4 className="font-heading font-bold">{title}</h4>
      <p className="text-sm text-muted-foreground">{description}</p>
    </motion.div>
  )
}

function StatCounter({ end, suffix }: { end: number; suffix: string }) {
  const { ref, isInView } = useInView({ threshold: 0.5 })

  return (
    <div ref={ref} className="mt-3 font-heading text-3xl font-extrabold">
      {isInView ? <CountUp end={end} suffix={suffix} /> : `0${suffix}`}
    </div>
  )
}

function CountUp({ end, suffix }: { end: number; suffix: string }) {
  const { ref, isInView } = useInView({ threshold: 0.5 })

  return (
    <span ref={ref}>
      {isInView ? end : 0}
      {suffix}
    </span>
  )
}
