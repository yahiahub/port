"use client"

import { motion } from "framer-motion"
import { Cpu, CircuitBoard, Laptop, Bot, Radio, Drill } from "lucide-react"

const icons = [
  { Icon: Cpu, delay: 0, x: "15%", y: "20%", size: 32, color: "#E0A800" },
  { Icon: CircuitBoard, delay: 0.5, x: "75%", y: "15%", size: 28, color: "#4FC3F7" },
  { Icon: Laptop, delay: 1, x: "85%", y: "60%", size: 36, color: "#E0A800" },
  { Icon: Bot, delay: 0.3, x: "10%", y: "65%", size: 34, color: "#4FC3F7" },
  { Icon: Radio, delay: 0.8, x: "20%", y: "80%", size: 26, color: "#0F3D91" },
  { Icon: Drill, delay: 1.2, x: "90%", y: "35%", size: 30, color: "#E0A800" },
]

export function FloatingIcons() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {icons.map(({ Icon, delay, x, y, size, color }, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: x, top: y }}
          animate={{
            y: [0, -15, 0, 10, 0],
            rotate: [0, 5, 0, -5, 0],
          }}
          transition={{
            duration: 8 + delay,
            repeat: Infinity,
            delay,
            ease: "easeInOut",
          }}
        >
          <Icon size={size} color={color} opacity={0.3} />
        </motion.div>
      ))}
    </div>
  )
}
