import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, XCircle, Clock, TrendingUp } from "lucide-react"

const STATS = [
  {
    label: "Pending",
    value: 3,
    icon: Clock,
    color: "text-yellow-600",
    bgColor: "bg-yellow-100",
  },
  {
    label: "Approved",
    value: 12,
    icon: CheckCircle,
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
  {
    label: "Rejected",
    value: 1,
    icon: XCircle,
    color: "text-red-600",
    bgColor: "bg-red-100",
  },
  {
    label: "This Month",
    value: 16,
    icon: TrendingUp,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
]

export function ApprovalStatsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Approval Statistics</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {STATS.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="flex items-center space-x-3">
              <div className={`p-2 rounded-full ${stat.bgColor}`}>
                <Icon className={`w-4 h-4 ${stat.color}`} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
