import { AdminHeader } from "@/components/admin/admin-header"
import { ReportsOverview } from "@/components/reports/reports-overview"
import { LeaveUsageChart } from "@/components/reports/leave-usage-chart"
import { DepartmentAnalytics } from "@/components/reports/department-analytics"
import { ComplianceReport } from "@/components/reports/compliance-report"
import { ExportTools } from "@/components/reports/export-tools"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Calendar, Filter } from "lucide-react"
import Link from "next/link"

export default function ReportsPage() {
  return (
    <div className="min-h-screen bg-background">
      <AdminHeader />

      <main className="container mx-auto px-4 py-6">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/admin/dashboard">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Link>
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Reports & Analytics</h1>
                <p className="text-muted-foreground">Comprehensive leave management insights and compliance reports</p>
              </div>
            </div>
            <ExportTools />
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Filter className="w-5 h-5 mr-2" />
                Report Filters
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4">
                <Select defaultValue="2024">
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Select year" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2024">2024</SelectItem>
                    <SelectItem value="2023">2023</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="all">
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="engineering">Engineering</SelectItem>
                    <SelectItem value="design">Design</SelectItem>
                    <SelectItem value="hr">HR</SelectItem>
                    <SelectItem value="qa">QA</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="all">
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Leave type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Leave Types</SelectItem>
                    <SelectItem value="personal">Personal Time Off</SelectItem>
                    <SelectItem value="sick">Sick Leave</SelectItem>
                    <SelectItem value="compassionate">Compassionate Leave</SelectItem>
                    <SelectItem value="maternity">Maternity Leave</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Calendar className="w-4 h-4 mr-2" />
                  Custom Date Range
                </Button>
              </div>
            </CardContent>
          </Card>

          <ReportsOverview />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <LeaveUsageChart />
            <DepartmentAnalytics />
          </div>

          <ComplianceReport />
        </div>
      </main>
    </div>
  )
}
