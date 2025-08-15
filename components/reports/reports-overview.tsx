import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Users, Calendar, CheckCircle, XCircle } from "lucide-react"

const OVERVIEW_STATS = [
  {
    title: "Total Leave Days",
    value: "1,247",
    change: "+12%",
    trend: "up",
    icon: Calendar,
    description: "vs last year",
  },
  {
    title: "Active Employees",
    value: "45",
    change: "+3",
    trend: "up",
    icon: Users,
    description: "new this month",
  },
  {
    title: "Approval Rate",
    value: "94.2%",
    change: "+2.1%",
    trend: "up",
    icon: CheckCircle,
    description: "vs last quarter",
  },
  {
    title: "Avg Processing Time",
    value: "1.8 days",
    change: "-0.3",
    trend: "down",
    icon: XCircle,
    description: "faster than last month",
  },
  {
    title: "Peak Leave Month",
    value: "December",
    change: "23% usage",
    trend: "neutral",
    icon: TrendingUp,
    description: "highest utilization",
  },
  {
    title: "Compliance Score",
    value: "98.5%",
    change: "+1.2%",
    trend: "up",
    icon: CheckCircle,
    description: "Rwandan Labor Law",
  },
]

export function ReportsOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {OVERVIEW_STATS.map((stat, index) => {
        const Icon = stat.icon
        const TrendIcon = stat.trend === "up" ? TrendingUp : stat.trend === "down" ? TrendingDown : Calendar

        return (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                <TrendIcon
                  className={`h-3 w-3 ${
                    stat.trend === "up"
                      ? "text-green-600"
                      : stat.trend === "down"
                        ? "text-red-600"
                        : "text-muted-foreground"
                  }`}
                />
                <span
                  className={
                    stat.trend === "up"
                      ? "text-green-600"
                      : stat.trend === "down"
                        ? "text-red-600"
                        : "text-muted-foreground"
                  }
                >
                  {stat.change}
                </span>
                <span>{stat.description}</span>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
