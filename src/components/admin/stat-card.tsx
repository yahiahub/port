import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui"
import type { LucideIcon } from "lucide-react"

interface StatCardProps {
  label: string
  value: number | string
  icon: LucideIcon
  color?: string
  delay?: number
}

export function StatCard({ label, value, icon: Icon, color = "text-primary", delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <Icon className={`h-5 w-5 ${color}`} />
          </div>
          <p className="mt-4 font-heading text-3xl font-extrabold">{value}</p>
          <p className="text-sm text-muted-foreground">{label}</p>
        </CardContent>
      </Card>
    </motion.div>
  )
}
