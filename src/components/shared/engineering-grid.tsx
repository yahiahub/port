"use client"

import { useEffect, useRef } from "react"

export function EngineeringGrid() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current) return
      const { clientX, clientY } = e
      const x = (clientX / window.innerWidth) * 40 - 20
      const y = (clientY / window.innerHeight) * 40 - 20
      ref.current.style.transform = `translate(${x * 0.05}px, ${y * 0.05}px)`
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div
      ref={ref}
      className="absolute inset-0 engineering-grid opacity-[0.03] dark:opacity-[0.05] transition-transform duration-300"
    />
  )
}
