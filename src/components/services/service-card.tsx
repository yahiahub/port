import { motion } from "framer-motion"
import { ArrowRight, Briefcase } from "lucide-react"
import Link from "next/link"
import { Card, CardContent, Badge } from "@/components/ui"
import type { Service } from "@/types"

interface ServiceCardProps {
  service: Service
  index?: number
}

const iconMap: Record<string, typeof Briefcase> = {
  Briefcase, Code2: Briefcase, Cpu: Briefcase, BookOpen: Briefcase, GraduationCap: Briefcase, Wrench: Briefcase,
}

export function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const Icon = iconMap[service.icon_name] || Briefcase

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Link href={`/services/${service.slug}`}>
        <Card className="group h-full hover:border-primary/30 transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
              <Icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-heading font-bold text-lg mb-2 group-hover:text-primary transition-colors">
              {service.title}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-3">{service.description}</p>
            {service.features && service.features.length > 0 && (
              <div className="mt-4 space-y-1.5">
                {service.features.slice(0, 3).map((feature) => (
                  <div key={feature} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="h-1 w-1 rounded-full bg-primary" />
                    {feature}
                  </div>
                ))}
              </div>
            )}
            <div className="mt-4 flex items-center text-sm text-primary font-medium">
              Learn More <ArrowRight className="ml-1 h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  )
}
