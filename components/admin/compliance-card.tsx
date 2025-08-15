import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, AlertTriangle, CheckCircle, Clock } from "lucide-react"

const COMPLIANCE_ITEMS = [
  {
    title: "Rwandan Labor Law 2023",
    status: "compliant",
    description: "All leave policies align with current regulations",
    icon: CheckCircle,
    color: "text-green-600",
  },
  {
    title: "Carryover Policy",
    status: "warning",
    description: "5 employees have max carryover approaching",
    icon: AlertTriangle,
    color: "text-yellow-600",
  },
  {
    title: "Accrual Calculations",
    status: "compliant",
    description: "Monthly accruals processed correctly",
    icon: CheckCircle,
    color: "text-green-600",
  },
  {
    title: "Documentation",
    status: "pending",
    description: "2 requests missing required documents",
    icon: Clock,
    color: "text-blue-600",
  },
]

export function ComplianceCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center">
          <Shield className="w-5 h-5 mr-2" />
          Compliance Status
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {COMPLIANCE_ITEMS.map((item, index) => {
          const Icon = item.icon
          return (
            <div key={index} className="flex items-start space-x-3">
              <div className="p-1 rounded-full bg-muted">
                <Icon className={`w-4 h-4 ${item.color}`} />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{item.title}</p>
                  <Badge
                    variant={
                      item.status === "compliant" ? "default" : item.status === "warning" ? "secondary" : "outline"
                    }
                    className="text-xs"
                  >
                    {item.status}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{item.description}</p>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
