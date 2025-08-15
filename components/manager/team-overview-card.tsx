import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Users } from "lucide-react"

const TEAM_MEMBERS = [
  {
    name: "Alice Uwimana",
    avatar: "/placeholder.svg?height=32&width=32",
    role: "Developer",
    leaveBalance: 12,
    status: "available",
  },
  {
    name: "David Nkurunziza",
    avatar: "/placeholder.svg?height=32&width=32",
    role: "Designer",
    leaveBalance: 8,
    status: "on-leave",
    leaveType: "Sick Leave",
  },
  {
    name: "Grace Mukamana",
    avatar: "/placeholder.svg?height=32&width=32",
    role: "QA Engineer",
    leaveBalance: 15,
    status: "available",
  },
  {
    name: "Marie Uwimana",
    avatar: "/placeholder.svg?height=32&width=32",
    role: "Product Manager",
    leaveBalance: 5,
    status: "on-leave",
    leaveType: "Personal Time Off",
  },
]

export function TeamOverviewCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center">
          <Users className="w-5 h-5 mr-2" />
          Team Overview
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {TEAM_MEMBERS.map((member, index) => (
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
                <Badge variant={member.status === "available" ? "default" : "secondary"} className="text-xs">
                  {member.status === "on-leave" ? member.leaveType : "Available"}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                {member.role} • {member.leaveBalance} days remaining
              </p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
