import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Eye } from "lucide-react"

const RECENT_REQUESTS = [
  {
    id: "LR-2024-001",
    type: "Personal Time Off",
    dates: "Jan 15-19, 2024",
    days: 5,
    status: "approved",
    submittedDate: "Jan 5, 2024",
  },
  {
    id: "LR-2024-002",
    type: "Sick Leave",
    dates: "Jan 22, 2024",
    days: 1,
    status: "pending",
    submittedDate: "Jan 22, 2024",
  },
  {
    id: "LR-2024-003",
    type: "Personal Time Off",
    dates: "Feb 5-9, 2024",
    days: 5,
    status: "rejected",
    submittedDate: "Jan 20, 2024",
  },
]

const statusColors = {
  approved: "bg-green-100 text-green-800 border-green-200",
  pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
  rejected: "bg-red-100 text-red-800 border-red-200",
}

export function RecentRequestsCard() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold">Recent Requests</CardTitle>
        <Button variant="ghost" size="sm">
          View All
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {RECENT_REQUESTS.map((request) => (
          <div key={request.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="font-medium text-sm">{request.type}</span>
                <Badge className={statusColors[request.status as keyof typeof statusColors]}>{request.status}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">{request.dates}</p>
              <p className="text-xs text-muted-foreground">
                {request.days} day{request.days > 1 ? "s" : ""} • Submitted {request.submittedDate}
              </p>
            </div>
            <Button variant="ghost" size="sm">
              <Eye className="w-4 h-4" />
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
