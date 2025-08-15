import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { LeaveBalanceCard } from "@/components/dashboard/leave-balance-card"
import { RecentRequestsCard } from "@/components/dashboard/recent-requests-card"
import { TeamLeaveCard } from "@/components/dashboard/team-leave-card"
import { UpcomingHolidaysCard } from "@/components/dashboard/upcoming-holidays-card"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          <LeaveBalanceCard />
          <UpcomingHolidaysCard />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RecentRequestsCard />
          <TeamLeaveCard />
        </div>
      </main>
    </div>
  )
}
