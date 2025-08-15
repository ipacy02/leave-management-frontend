import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Activity } from "lucide-react"

const RECENT_ACTIVITIES = [
  {
    user: "John Mugisha",
    action: "approved",
    target: "Alice Uwimana's leave request",
    timestamp: "2 hours ago",
    type: "approval",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    user: "Sarah Mukamana",
    action: "created",
    target: "new user account for David Nkurunziza",
    timestamp: "4 hours ago",
    type: "user_management",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    user: "System",
    action: "processed",
    target: "monthly leave accruals for all users",
    timestamp: "1 day ago",
    type: "system",
    avatar: null,
  },
  {
    user: "John Mugisha",
    action: "rejected",
    target: "Grace Mukamana's leave request",
    timestamp: "2 days ago",
    type: "approval",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    user: "Sarah Mukamana",
    action: "updated",
    target: "leave type configuration",
    timestamp: "3 days ago",
    type: "configuration",
    avatar: "/placeholder.svg?height=32&width=32",
  },
]

const getActivityColor = (type: string) => {
  switch (type) {
    case "approval":
      return "bg-green-100 text-green-800"
    case "user_management":
      return "bg-blue-100 text-blue-800"
    case "system":
      return "bg-gray-100 text-gray-800"
    case "configuration":
      return "bg-purple-100 text-purple-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export function RecentActivityCard() {
  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center">
          <Activity className="w-5 h-5 mr-2" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {RECENT_ACTIVITIES.map((activity, index) => (
          <div key={index} className="flex items-center space-x-3">
            <Avatar className="h-8 w-8">
              {activity.avatar ? (
                <AvatarImage src={activity.avatar || "/placeholder.svg"} alt={activity.user} />
              ) : (
                <AvatarFallback className="bg-primary text-primary-foreground text-xs">SYS</AvatarFallback>
              )}
              {!activity.avatar && (
                <AvatarFallback className="bg-muted text-xs">
                  {activity.user
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              )}
            </Avatar>
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <p className="text-sm">
                  <span className="font-medium">{activity.user}</span> {activity.action}{" "}
                  <span className="text-muted-foreground">{activity.target}</span>
                </p>
                <Badge className={`text-xs ${getActivityColor(activity.type)}`}>{activity.type}</Badge>
              </div>
              <p className="text-xs text-muted-foreground">{activity.timestamp}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
