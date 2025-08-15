import { LeaveApplicationForm } from "@/components/leave/leave-application-form"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function ApplyLeavePage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-6">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Link>
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-semibold">Request Leave</CardTitle>
              <p className="text-muted-foreground">
                Submit your leave application. All requests require manager approval.
              </p>
            </CardHeader>
            <CardContent>
              <LeaveApplicationForm />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
