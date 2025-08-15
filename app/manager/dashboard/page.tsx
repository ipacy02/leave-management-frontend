import { ManagerHeader } from "@/components/manager/manager-header"
import { PendingRequestsCard } from "@/components/manager/pending-requests-card"
import { TeamOverviewCard } from "@/components/manager/team-overview-card"
import { ApprovalStatsCard } from "@/components/manager/approval-stats-card"

export default function ManagerDashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <ManagerHeader />

      <main className="container mx-auto px-4 py-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ApprovalStatsCard />
          <PendingRequestsCard />
          <TeamOverviewCard />
        </div>
      </main>
    </div>
  )
}
