"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui"
import { EngineeringGrid } from "@/components/shared/engineering-grid"
import { ParticleBackground } from "@/components/shared/particle-background"
import { FloatingIcons } from "@/components/shared/floating-icons"
import { HERO_CONTENT } from "@/lib/constants"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0D1117] via-[#0F3D91]/20 to-[#0D1117]">
      <EngineeringGrid />
      <ParticleBackground />
      <FloatingIcons />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary"
            >
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              Robotics & STEM Education
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="font-heading text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              Building Future Innovators Through{" "}
              <span className="text-gradient">Robotics, Programming</span> &amp; STEM Education
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-6 max-w-xl text-base text-gray-400 sm:text-lg lg:mx-0"
            >
              {HERO_CONTENT.subheading}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start"
            >
              <Button size="xl" className="group" asChild>
                <Link href={HERO_CONTENT.ctaPrimary.href}>
                  {HERO_CONTENT.ctaPrimary.label}
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="xl"
                className="border-white/20 text-white hover:bg-white/10"
                asChild
              >
                <Link href={HERO_CONTENT.ctaSecondary.href}>
                  {HERO_CONTENT.ctaSecondary.label}
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="relative mx-auto h-[500px] w-[500px]">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 via-accent/20 to-secondary/20 blur-3xl animate-pulse-slow" />
              <div className="relative flex h-full w-full items-center justify-center">
                <svg viewBox="0 0 400 400" className="h-full w-full" fill="none">
                  <motion.g
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    <circle cx="200" cy="200" r="180" stroke="#E0A800" strokeWidth="0.5" opacity="0.3" strokeDasharray="4 8" />
                    <circle cx="200" cy="200" r="140" stroke="#4FC3F7" strokeWidth="0.5" opacity="0.2" strokeDasharray="8 16" />
                  </motion.g>

                  <motion.g
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <rect x="140" y="140" width="50" height="40" rx="4" stroke="#E0A800" strokeWidth="2" fill="#E0A800" fillOpacity="0.1" />
                    <rect x="145" y="145" width="8" height="6" rx="1" fill="#E0A800" />
                    <rect x="157" y="145" width="8" height="6" rx="1" fill="#E0A800" />
                    <rect x="169" y="145" width="8" height="6" rx="1" fill="#E0A800" />
                    <circle cx="155" cy="162" r="4" fill="#4FC3F7" opacity="0.5" />
                    <circle cx="170" cy="162" r="4" fill="#4FC3F7" opacity="0.5" />
                  </motion.g>

                  <motion.g
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <rect x="220" y="160" width="60" height="35" rx="4" stroke="#4FC3F7" strokeWidth="2" fill="#4FC3F7" fillOpacity="0.1" />
                    <line x1="230" y1="175" x2="270" y2="175" stroke="#4FC3F7" strokeWidth="1.5" />
                    <line x1="240" y1="168" x2="240" y2="182" stroke="#4FC3F7" strokeWidth="1" />
                    <line x1="255" y1="168" x2="255" y2="182" stroke="#4FC3F7" strokeWidth="1" />
                  </motion.g>

                  <motion.g
                    animate={{ rotate: [0, 10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <line x1="260" y1="220" x2="280" y2="240" stroke="#E0A800" strokeWidth="2" />
                    <line x1="280" y1="240" x2="270" y2="255" stroke="#E0A800" strokeWidth="2" />
                    <line x1="280" y1="240" x2="295" y2="248" stroke="#E0A800" strokeWidth="2" />
                    <circle cx="260" cy="220" r="6" stroke="#E0A800" strokeWidth="2" fill="#E0A800" fillOpacity="0.2" />
                  </motion.g>

                  <motion.g
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <rect x="160" y="240" width="40" height="25" rx="3" stroke="#0F3D91" strokeWidth="2" fill="#0F3D91" fillOpacity="0.1" />
                    <text x="170" y="256" fontSize="6" fill="#4FC3F7" opacity="0.7">STEM</text>
                    <circle cx="175" cy="248" r="2" fill="#E0A800" />
                    <circle cx="185" cy="248" r="2" fill="#E0A800" />
                    <circle cx="180" cy="256" r="2" fill="#E0A800" />
                  </motion.g>

                  <motion.g
                    animate={{ rotate: [0, -5, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <line x1="120" y1="220" x2="140" y2="210" stroke="#4FC3F7" strokeWidth="1.5" strokeDasharray="2 2" />
                    <path d="M110 225 L120 220 L125 230" stroke="#E0A800" strokeWidth="1.5" fill="none" />
                    <circle cx="110" cy="225" r="3" fill="#E0A800" fillOpacity="0.3" />
                  </motion.g>

                  <motion.g
                    animate={{ opacity: [0.3, 0.8, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <circle cx="150" cy="120" r="2" fill="#4FC3F7" />
                    <circle cx="250" cy="130" r="1.5" fill="#4FC3F7" />
                    <circle cx="280" cy="180" r="1" fill="#4FC3F7" />
                    <circle cx="130" cy="250" r="1.5" fill="#4FC3F7" />
                    <circle cx="270" cy="270" r="2" fill="#4FC3F7" />
                  </motion.g>
                </svg>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ChevronDown className="h-6 w-6 text-white/30 animate-bounce" />
      </motion.div>
    </section>
  )
}
