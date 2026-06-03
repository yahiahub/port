import { Clock } from "lucide-react"

interface Activity {
  text: string
  time: string
  icon?: typeof Clock
}

interface ActivityFeedProps {
  activities: Activity[]
}

export function ActivityFeed({ activities }: ActivityFeedProps) {
  if (!activities.length) {
    return <p className="text-sm text-muted-foreground py-8 text-center">No recent activity</p>
  }

  return (
    <div className="space-y-4">
      {activities.map((item, i) => {
        const Icon = item.icon || Clock
        return (
          <div key={i} className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
              <Icon className="h-4 w-4 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm">{item.text}</p>
              <p className="text-xs text-muted-foreground">{item.time}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
