"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Settings, Calendar, Clock, Heart, Baby, Plus } from "lucide-react"
import { useRouter } from "next/navigation"

const LEAVE_TYPES = [
  {
    name: "Personal Time Off",
    maxDays: 20,
    accrualRate: "1.66 days/month",
    carryover: 5,
    icon: Calendar,
    color: "text-blue-600",
    active: true,
  },
  {
    name: "Sick Leave",
    maxDays: 10,
    accrualRate: "0.83 days/month",
    carryover: 0,
    icon: Clock,
    color: "text-red-600",
    active: true,
  },
  {
    name: "Compassionate Leave",
    maxDays: 5,
    accrualRate: "As needed",
    carryover: 0,
    icon: Heart,
    color: "text-purple-600",
    active: true,
  },
  {
    name: "Maternity Leave",
    maxDays: 90,
    accrualRate: "As needed",
    carryover: 0,
    icon: Baby,
    color: "text-pink-600",
    active: true,
  },
]

export function LeaveTypesCard() {
  const router = useRouter()

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold flex items-center">
          <Settings className="w-5 h-5 mr-2" />
          Leave Types
        </CardTitle>
        <Button variant="ghost" size="sm" onClick={() => router.push("/admin/leave-types")}>
          Manage
        </Button>
      </CardHeader>
      <CardContent className="space-y-3">
        {LEAVE_TYPES.map((type, index) => {
          const Icon = type.icon
          return (
            <div key={index} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-muted/50">
              <div className="p-2 rounded-full bg-muted">
                <Icon className={`w-4 h-4 ${type.color}`} />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{type.name}</p>
                  <Badge variant={type.active ? "default" : "secondary"} className="text-xs">
                    {type.active ? "Active" : "Inactive"}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  {type.maxDays} days max • {type.accrualRate}
                </p>
              </div>
            </div>
          )
        })}

        <Button
          variant="outline"
          className="w-full mt-4 bg-transparent"
          onClick={() => router.push("/admin/leave-types/new")}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Leave Type
        </Button>
      </CardContent>
    </Card>
  )
}
