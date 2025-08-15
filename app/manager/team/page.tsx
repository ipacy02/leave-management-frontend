import { ManagerHeader } from "@/components/manager/manager-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Calendar, Mail, Phone, MapPin, Clock } from "lucide-react"

// Mock data for team members
const teamMembers = [
  {
    id: "1",
    name: "Sarah Johnson",
    role: "Software Engineer",
    email: "sarah.johnson@shecancode.org",
    phone: "+250 788 123 456",
    location: "Kigali, Rwanda",
    avatar: "/placeholder.svg?height=40&width=40",
    status: "active",
    leaveBalance: {
      total: 20,
      used: 8,
      remaining: 12,
    },
    currentLeave: null,
    upcomingLeave: {
      type: "Personal Time Off",
      startDate: "2024-01-15",
      endDate: "2024-01-19",
      days: 5,
    },
  },
  {
    id: "2",
    name: "Michael Chen",
    role: "Product Manager",
    email: "michael.chen@shecancode.org",
    phone: "+250 788 234 567",
    location: "Kigali, Rwanda",
    avatar: "/placeholder.svg?height=40&width=40",
    status: "on-leave",
    leaveBalance: {
      total: 20,
      used: 15,
      remaining: 5,
    },
    currentLeave: {
      type: "Sick Leave",
      startDate: "2024-01-10",
      endDate: "2024-01-12",
      days: 3,
    },
    upcomingLeave: null,
  },
  {
    id: "3",
    name: "Emily Davis",
    role: "UX Designer",
    email: "emily.davis@shecancode.org",
    phone: "+250 788 345 678",
    location: "Kigali, Rwanda",
    avatar: "/placeholder.svg?height=40&width=40",
    status: "active",
    leaveBalance: {
      total: 20,
      used: 5,
      remaining: 15,
    },
    currentLeave: null,
    upcomingLeave: null,
  },
  {
    id: "4",
    name: "David Wilson",
    role: "DevOps Engineer",
    email: "david.wilson@shecancode.org",
    phone: "+250 788 456 789",
    location: "Kigali, Rwanda",
    avatar: "/placeholder.svg?height=40&width=40",
    status: "active",
    leaveBalance: {
      total: 20,
      used: 12,
      remaining: 8,
    },
    currentLeave: null,
    upcomingLeave: {
      type: "Personal Time Off",
      startDate: "2024-01-25",
      endDate: "2024-01-30",
      days: 6,
    },
  },
]

export default function ManagerTeamPage() {
  const activeMembers = teamMembers.filter((member) => member.status === "active").length
  const onLeaveMembers = teamMembers.filter((member) => member.status === "on-leave").length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <ManagerHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Team Overview</h1>
          <p className="text-muted-foreground">Manage your team members and their leave status</p>
        </div>

        {/* Team Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Team Members</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{teamMembers.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Currently Active</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{activeMembers}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">On Leave</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{onLeaveMembers}</div>
            </CardContent>
          </Card>
        </div>

        {/* Team Members */}
        <div className="grid gap-6">
          {teamMembers.map((member) => (
            <Card key={member.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                      <AvatarFallback>
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">{member.name}</CardTitle>
                      <CardDescription>{member.role}</CardDescription>
                    </div>
                  </div>
                  <Badge variant={member.status === "active" ? "default" : "secondary"}>
                    {member.status === "active" ? "Active" : "On Leave"}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Contact Info */}
                  <div className="space-y-3">
                    <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">
                      Contact Information
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        <span>{member.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <span>{member.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span>{member.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Leave Information */}
                  <div className="space-y-3">
                    <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">Leave Status</h4>

                    {/* Leave Balance */}
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Annual Leave Balance</span>
                        <span>
                          {member.leaveBalance.remaining}/{member.leaveBalance.total} days
                        </span>
                      </div>
                      <Progress value={(member.leaveBalance.used / member.leaveBalance.total) * 100} className="h-2" />
                    </div>

                    {/* Current Leave */}
                    {member.currentLeave && (
                      <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                        <div className="flex items-center gap-2 text-sm font-medium text-orange-800 mb-1">
                          <Clock className="w-4 h-4" />
                          Currently on {member.currentLeave.type}
                        </div>
                        <div className="text-sm text-orange-700">
                          {member.currentLeave.startDate} to {member.currentLeave.endDate} ({member.currentLeave.days}{" "}
                          days)
                        </div>
                      </div>
                    )}

                    {/* Upcoming Leave */}
                    {member.upcomingLeave && !member.currentLeave && (
                      <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="flex items-center gap-2 text-sm font-medium text-blue-800 mb-1">
                          <Calendar className="w-4 h-4" />
                          Upcoming {member.upcomingLeave.type}
                        </div>
                        <div className="text-sm text-blue-700">
                          {member.upcomingLeave.startDate} to {member.upcomingLeave.endDate} (
                          {member.upcomingLeave.days} days)
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-2 mt-4 pt-4 border-t">
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                  <Button variant="outline" size="sm">
                    Adjust Leave Balance
                  </Button>
                  <Button variant="outline" size="sm">
                    Send Message
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
