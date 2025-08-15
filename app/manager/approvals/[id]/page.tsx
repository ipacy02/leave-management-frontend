import { RequestReviewForm } from "@/components/manager/request-review-form"
import { ManagerHeader } from "@/components/manager/manager-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, User, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

// Mock data - in real app this would come from API
const REQUEST_DETAILS = {
  id: "LR-2024-004",
  employee: {
    name: "Alice Uwimana",
    email: "alice.uwimana@shecancode.org",
    avatar: "/placeholder.svg?height=40&width=40",
    role: "Senior Developer",
    department: "Engineering",
  },
  leaveType: "Personal Time Off",
  startDate: "Feb 12, 2024",
  endDate: "Feb 16, 2024",
  days: 5,
  reason: "Family vacation to visit relatives in Kigali. Planning to spend quality time with extended family.",
  submittedDate: "Feb 1, 2024",
  status: "pending",
  documents: ["vacation-itinerary.pdf"],
  leaveBalance: {
    personal: { used: 8, total: 20 },
    sick: { used: 2, total: 10 },
  },
}

export default function RequestReviewPage({ }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-background">
      <ManagerHeader />

      <main className="container mx-auto px-4 py-6">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/manager/dashboard">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl font-semibold">Leave Request Details</CardTitle>
                    <Badge variant="secondary">{REQUEST_DETAILS.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Leave Type</span>
                      </div>
                      <p className="text-sm">{REQUEST_DETAILS.leaveType}</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Duration</span>
                      </div>
                      <p className="text-sm">{REQUEST_DETAILS.days} days</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm font-medium">Dates</span>
                    </div>
                    <p className="text-sm">
                      {REQUEST_DETAILS.startDate} to {REQUEST_DETAILS.endDate}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <FileText className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm font-medium">Reason</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{REQUEST_DETAILS.reason}</p>
                  </div>

                  {REQUEST_DETAILS.documents.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-sm font-medium">Supporting Documents</span>
                      <div className="space-y-1">
                        {REQUEST_DETAILS.documents.map((doc, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <FileText className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm text-blue-600 hover:underline cursor-pointer">{doc}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              <RequestReviewForm requestId={REQUEST_DETAILS.id} />
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Employee Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{REQUEST_DETAILS.employee.name}</p>
                      <p className="text-sm text-muted-foreground">{REQUEST_DETAILS.employee.role}</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <p>
                      <span className="font-medium">Email:</span> {REQUEST_DETAILS.employee.email}
                    </p>
                    <p>
                      <span className="font-medium">Department:</span> {REQUEST_DETAILS.employee.department}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Leave Balance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Personal Time Off</span>
                      <span className="text-sm font-medium">
                        {REQUEST_DETAILS.leaveBalance.personal.total - REQUEST_DETAILS.leaveBalance.personal.used} days
                        left
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {REQUEST_DETAILS.leaveBalance.personal.used} of {REQUEST_DETAILS.leaveBalance.personal.total} used
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Sick Leave</span>
                      <span className="text-sm font-medium">
                        {REQUEST_DETAILS.leaveBalance.sick.total - REQUEST_DETAILS.leaveBalance.sick.used} days left
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {REQUEST_DETAILS.leaveBalance.sick.used} of {REQUEST_DETAILS.leaveBalance.sick.total} used
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
