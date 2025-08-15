"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Edit, Trash2, UserCheck, UserX } from "lucide-react"

const USERS_DATA = [
  {
    id: 1,
    name: "Alice Uwimana",
    email: "alice@shecancode.org",
    role: "staff",
    department: "Engineering",
    status: "active",
    joinDate: "Jan 15, 2024",
    lastLogin: "2 hours ago",
    leaveBalance: 12,
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 2,
    name: "John Mugisha",
    email: "john@shecancode.org",
    role: "manager",
    department: "Engineering",
    status: "active",
    joinDate: "Jan 10, 2024",
    lastLogin: "1 day ago",
    leaveBalance: 15,
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 3,
    name: "Sarah Mukamana",
    email: "sarah@shecancode.org",
    role: "admin",
    department: "HR",
    status: "active",
    joinDate: "Dec 1, 2023",
    lastLogin: "30 minutes ago",
    leaveBalance: 8,
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 4,
    name: "Grace Mukamana",
    email: "grace@shecancode.org",
    role: "staff",
    department: "Design",
    status: "inactive",
    joinDate: "Dec 20, 2023",
    lastLogin: "1 week ago",
    leaveBalance: 20,
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 5,
    name: "David Nkurunziza",
    email: "david@shecancode.org",
    role: "staff",
    department: "QA",
    status: "active",
    joinDate: "Feb 1, 2024",
    lastLogin: "5 hours ago",
    leaveBalance: 18,
    avatar: "/placeholder.svg?height=40&width=40",
  },
]

export function UserManagementTable() {
  const handleEditUser = (userId: number) => {
    alert(`Edit user functionality for user ID: ${userId}`)
  }

  const handleToggleStatus = ( currentStatus: string) => {
    const newStatus = currentStatus === "active" ? "inactive" : "active"
    alert(`User status changed to: ${newStatus}`)
  }

  const handleDeleteUser = (userId: number) => {
    if (confirm("Are you sure you want to delete this user?")) {
      alert(`User deleted: ${userId}`)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>All Users ({USERS_DATA.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-2 font-medium text-sm text-muted-foreground">User</th>
                <th className="text-left py-3 px-2 font-medium text-sm text-muted-foreground">Role</th>
                <th className="text-left py-3 px-2 font-medium text-sm text-muted-foreground">Department</th>
                <th className="text-left py-3 px-2 font-medium text-sm text-muted-foreground">Status</th>
                <th className="text-left py-3 px-2 font-medium text-sm text-muted-foreground">Leave Balance</th>
                <th className="text-left py-3 px-2 font-medium text-sm text-muted-foreground">Last Login</th>
                <th className="text-right py-3 px-2 font-medium text-sm text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {USERS_DATA.map((user) => (
                <tr key={user.id} className="border-b border-border hover:bg-muted/50">
                  <td className="py-4 px-2">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                        <AvatarFallback className="bg-muted text-xs">
                          {user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-2">
                    <Badge
                      variant={user.role === "admin" ? "default" : user.role === "manager" ? "secondary" : "outline"}
                      className="text-xs capitalize"
                    >
                      {user.role}
                    </Badge>
                  </td>
                  <td className="py-4 px-2 text-sm">{user.department}</td>
                  <td className="py-4 px-2">
                    <Badge variant={user.status === "active" ? "default" : "secondary"} className="text-xs">
                      {user.status}
                    </Badge>
                  </td>
                  <td className="py-4 px-2 text-sm">{user.leaveBalance} days</td>
                  <td className="py-4 px-2 text-sm text-muted-foreground">{user.lastLogin}</td>
                  <td className="py-4 px-2 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEditUser(user.id)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit User
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleToggleStatus(user.status)}>
                          {user.status === "active" ? (
                            <>
                              <UserX className="mr-2 h-4 w-4" />
                              Deactivate
                            </>
                          ) : (
                            <>
                              <UserCheck className="mr-2 h-4 w-4" />
                              Activate
                            </>
                          )}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => handleDeleteUser(user.id)}
                          className="text-destructive focus:text-destructive"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete User
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
