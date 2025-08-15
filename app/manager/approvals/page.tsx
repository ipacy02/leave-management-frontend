import { ManagerHeader } from "@/components/manager/manager-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, User, FileText } from "lucide-react"
import Link from "next/link"

// Mock data for pending approvals
const pendingApprovals = [
  {
    id: "1",
    employeeName: "Sarah Johnson",
    employeeRole: "Software Engineer",
    leaveType: "Personal Time Off",
    startDate: "2024-01-15",
    endDate: "2024-01-19",
    days: 5,
    reason: "Family vacation",
    submittedDate: "2024-01-08",
    status: "pending",
    urgency: "normal",
  },
  {
    id: "2",
    employeeName: "Michael Chen",
    employeeRole: "Product Manager",
    leaveType: "Sick Leave",
    startDate: "2024-01-12",
    endDate: "2024-01-12",
    days: 1,
    reason: "Medical appointment",
    submittedDate: "2024-01-10",
    status: "pending",
    urgency: "high",
  },
  {
    id: "3",
    employeeName: "Emily Davis",
    employeeRole: "UX Designer",
    leaveType: "Personal Time Off",
    startDate: "2024-01-20",
    endDate: "2024-01-26",
    days: 7,
    reason: "Personal matters",
    submittedDate: "2024-01-09",
    status: "pending",
    urgency: "normal",
  },
]

export default function ManagerApprovalsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <ManagerHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Pending Approvals</h1>
          <p className="text-muted-foreground">Review and approve leave requests from your team</p>
        </div>

        <div className="grid gap-6">
          {pendingApprovals.map((request) => (
            <Card key={request.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{request.employeeName}</CardTitle>
                      <CardDescription>{request.employeeRole}</CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={request.urgency === "high" ? "destructive" : "secondary"}>
                      {request.urgency === "high" ? "Urgent" : "Normal"}
                    </Badge>
                    <Badge variant="outline">{request.leaveType}</Badge>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {request.startDate} to {request.endDate}
                    </span>
                    <span className="font-medium">({request.days} days)</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>Submitted {request.submittedDate}</span>
                  </div>
                </div>

                {request.reason && (
                  <div className="flex items-start gap-2 text-sm text-muted-foreground mb-4">
                    <FileText className="w-4 h-4 mt-0.5" />
                    <span>{request.reason}</span>
                  </div>
                )}

                <div className="flex gap-2">
                  <Button asChild>
                    <Link href={`/manager/approvals/${request.id}`}>Review Request</Link>
                  </Button>
                  <Button variant="outline">Quick Approve</Button>
                  <Button variant="outline">Quick Reject</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {pendingApprovals.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">No Pending Approvals</h3>
              <p className="text-muted-foreground">All leave requests have been processed.</p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
