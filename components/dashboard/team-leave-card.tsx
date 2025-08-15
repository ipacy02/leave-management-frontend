import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

const TEAM_ON_LEAVE = [
  {
    name: "Marie Uwimana",
    avatar: "/placeholder.svg?height=32&width=32",
    type: "Personal Time Off",
    dates: "Jan 15-19",
    status: "current",
  },
  {
    name: "David Nkurunziza",
    avatar: "/placeholder.svg?height=32&width=32",
    type: "Sick Leave",
    dates: "Jan 22",
    status: "current",
  },
  {
    name: "Grace Mukamana",
    avatar: "/placeholder.svg?height=32&width=32",
    type: "Personal Time Off",
    dates: "Jan 25-26",
    status: "upcoming",
  },
]

export function TeamLeaveCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Team Leave Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {TEAM_ON_LEAVE.map((member, index) => (
          <div key={index} className="flex items-center space-x-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
              <AvatarFallback className="bg-muted text-xs">
                {member.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">{member.name}</p>
                <Badge variant={member.status === "current" ? "default" : "secondary"} className="text-xs">
                  {member.status}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                {member.type} • {member.dates}
              </p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
