import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Shield, CheckCircle, AlertTriangle, XCircle } from "lucide-react"

const COMPLIANCE_METRICS = [
  {
    category: "Leave Accrual Compliance",
    score: 100,
    status: "compliant",
    description: "All employees receive correct monthly accruals (1.66 days/month for PTO)",
    details: "45/45 employees compliant",
  },
  {
    category: "Carryover Policy Adherence",
    score: 95,
    status: "warning",
    description: "Most employees within carryover limits (max 5 days to next year)",
    details: "43/45 employees compliant, 2 approaching limit",
  },
  {
    category: "Documentation Requirements",
    score: 88,
    status: "warning",
    description: "Some leave requests missing required supporting documents",
    details: "Medical certificates required for sick leave >3 days",
  },
  {
    category: "Approval Timeframes",
    score: 92,
    status: "compliant",
    description: "Leave requests processed within required timeframes",
    details: "Average 1.8 days processing time",
  },
  {
    category: "Maternity Leave Compliance",
    score: 100,
    status: "compliant",
    description: "Full compliance with 90-day maternity leave entitlement",
    details: "All eligible employees receive full entitlement",
  },
  {
    category: "Record Keeping",
    score: 96,
    status: "compliant",
    description: "Comprehensive leave records maintained as required",
    details: "Digital records with audit trail maintained",
  },
]

const getStatusIcon = (status: string) => {
  switch (status) {
    case "compliant":
      return <CheckCircle className="w-4 h-4 text-green-600" />
    case "warning":
      return <AlertTriangle className="w-4 h-4 text-yellow-600" />
    case "non-compliant":
      return <XCircle className="w-4 h-4 text-red-600" />
    default:
      return <CheckCircle className="w-4 h-4 text-gray-600" />
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "compliant":
      return "bg-green-100 text-green-800 border-green-200"
    case "warning":
      return "bg-yellow-100 text-yellow-800 border-yellow-200"
    case "non-compliant":
      return "bg-red-100 text-red-800 border-red-200"
    default:
      return "bg-gray-100 text-gray-800 border-gray-200"
  }
}

export function ComplianceReport() {
  const overallScore = Math.round(
    COMPLIANCE_METRICS.reduce((sum, metric) => sum + metric.score, 0) / COMPLIANCE_METRICS.length,
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Shield className="w-5 h-5 mr-2" />
          Rwandan Labor Law Compliance Report
        </CardTitle>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">Overall Compliance Score:</span>
            <Badge className="bg-green-100 text-green-800 border-green-200">{overallScore}%</Badge>
          </div>
          <Progress value={overallScore} className="w-32" />
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {COMPLIANCE_METRICS.map((metric, index) => (
          <div key={index} className="border border-border rounded-lg p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-2">
                {getStatusIcon(metric.status)}
                <h4 className="font-medium">{metric.category}</h4>
              </div>
              <div className="flex items-center space-x-2">
                <Badge className={getStatusColor(metric.status)}>{metric.status}</Badge>
                <span className="text-sm font-medium">{metric.score}%</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-2">{metric.description}</p>
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">{metric.details}</p>
              <Progress value={metric.score} className="w-24 h-2" />
            </div>
          </div>
        ))}

        <div className="bg-muted/50 rounded-lg p-4 mt-6">
          <h4 className="font-medium mb-2">Compliance Summary</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Fully Compliant:</span>
              <span className="ml-2 font-medium">4 categories</span>
            </div>
            <div>
              <span className="text-muted-foreground">Needs Attention:</span>
              <span className="ml-2 font-medium">2 categories</span>
            </div>
            <div>
              <span className="text-muted-foreground">Non-Compliant:</span>
              <span className="ml-2 font-medium">0 categories</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
