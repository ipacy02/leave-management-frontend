import { AdminHeader } from "@/components/admin/admin-header"
import { UserManagementCard } from "@/components/admin/user-management-card"
import { LeaveTypesCard } from "@/components/admin/leave-types-card"
// import { RecentActivityCard } from "@/components/admin/recent-activity-card"
import { QuickActionsCard } from "@/components/admin/quick-actions-card"
// import { ComplianceCard } from "@/components/admin/compliance-card"

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <AdminHeader />

      <main className="container mx-auto px-4 py-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-6">
          <QuickActionsCard />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <UserManagementCard />
          <LeaveTypesCard />
          {/* <ComplianceCard /> */}
        </div>

      
      </main>
    </div>
  )
}
