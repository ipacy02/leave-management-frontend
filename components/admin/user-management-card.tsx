"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Users, MoreHorizontal } from "lucide-react"
import { useRouter } from "next/navigation"

const RECENT_USERS = [
  {
    name: "Alice Uwimana",
    email: "alice@shecancode.org",
    role: "staff",
    status: "active",
    joinDate: "Jan 15, 2024",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    name: "John Mugisha",
    email: "john@shecancode.org",
    role: "manager",
    status: "active",
    joinDate: "Jan 10, 2024",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    name: "Grace Mukamana",
    email: "grace@shecancode.org",
    role: "staff",
    status: "inactive",
    joinDate: "Dec 20, 2023",
    avatar: "/placeholder.svg?height=32&width=32",
  },
]

export function UserManagementCard() {
  const router = useRouter()

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold flex items-center">
          <Users className="w-5 h-5 mr-2" />
          User Management
        </CardTitle>
        <Button variant="ghost" size="sm" onClick={() => router.push("/admin/users")}>
          View All
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {RECENT_USERS.map((user, index) => (
          <div key={index} className="flex items-center space-x-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
              <AvatarFallback className="bg-muted text-xs">
                {user.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">{user.name}</p>
                <div className="flex items-center space-x-2">
                  <Badge variant={user.status === "active" ? "default" : "secondary"} className="text-xs">
                    {user.status}
                  </Badge>
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                {user.role} • Joined {user.joinDate}
              </p>
            </div>
          </div>
        ))}

        <Button
          variant="outline"
          className="w-full mt-4 bg-transparent"
          onClick={() => router.push("/admin/users/new")}
        >
          Add New User
        </Button>
      </CardContent>
    </Card>
  )
}
