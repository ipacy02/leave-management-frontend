import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Calendar, Clock, Heart, Baby } from "lucide-react"

const LEAVE_BALANCES = {
  personal: { used: 8, total: 20, icon: Calendar, color: "text-primary" },
  sick: { used: 2, total: 10, icon: Clock, color: "text-blue-600" },
  compassionate: { used: 0, total: 5, icon: Heart, color: "text-red-600" },
  maternity: { used: 0, total: 90, icon: Baby, color: "text-pink-600" },
}

export function LeaveBalanceCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Leave Balance</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {Object.entries(LEAVE_BALANCES).map(([type, data]) => {
          const Icon = data.icon
          const percentage = (data.used / data.total) * 100
          const remaining = data.total - data.used

          return (
            <div key={type} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Icon className={`w-4 h-4 ${data.color}`} />
                  <span className="text-sm font-medium capitalize">
                    {type === "personal" ? "Personal Time Off" : type}
                  </span>
                </div>
                <span className="text-sm text-muted-foreground">{remaining} days left</span>
              </div>
              <Progress value={percentage} className="h-2" />
              <div className="text-xs text-muted-foreground">
                {data.used} of {data.total} days used
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
