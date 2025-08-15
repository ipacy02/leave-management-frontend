"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, AlertCircle } from "lucide-react"
import { useRouter } from "next/navigation"

const PENDING_REQUESTS = [
  {
    id: "LR-2024-004",
    employee: "Alice Uwimana",
    type: "Personal Time Off",
    dates: "Feb 12-16, 2024",
    days: 5,
    submittedDate: "Feb 1, 2024",
    priority: "normal",
  },
  {
    id: "LR-2024-005",
    employee: "David Nkurunziza",
    type: "Sick Leave",
    dates: "Feb 8, 2024",
    days: 1,
    submittedDate: "Feb 8, 2024",
    priority: "urgent",
  },
  {
    id: "LR-2024-006",
    employee: "Grace Mukamana",
    type: "Compassionate Leave",
    dates: "Feb 15-17, 2024",
    days: 3,
    submittedDate: "Feb 5, 2024",
    priority: "high",
  },
]

export function PendingRequestsCard() {
  const router = useRouter()

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold flex items-center">
          <Clock className="w-5 h-5 mr-2" />
          Pending Approvals
        </CardTitle>
        <Badge variant="secondary">{PENDING_REQUESTS.length}</Badge>
      </CardHeader>
      <CardContent className="space-y-3">
        {PENDING_REQUESTS.map((request) => (
          <div
            key={request.id}
            className="p-3 border border-border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
            onClick={() => router.push(`/manager/approvals/${request.id}`)}
          >
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-sm">{request.employee}</span>
                  {request.priority === "urgent" && <AlertCircle className="w-4 h-4 text-red-500" />}
                </div>
                <p className="text-sm text-muted-foreground">{request.type}</p>
                <p className="text-xs text-muted-foreground">
                  {request.dates} • {request.days} day{request.days > 1 ? "s" : ""}
                </p>
              </div>
              <Badge
                variant={
                  request.priority === "urgent" ? "destructive" : request.priority === "high" ? "secondary" : "outline"
                }
                className="text-xs"
              >
                {request.priority}
              </Badge>
            </div>
          </div>
        ))}

        <Button
          variant="outline"
          className="w-full mt-4 bg-transparent"
          onClick={() => router.push("/manager/approvals")}
        >
          View All Requests
        </Button>
      </CardContent>
    </Card>
  )
}
