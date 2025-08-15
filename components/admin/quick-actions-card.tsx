"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { UserPlus, Settings, FileText, Download, Upload, BarChart3 } from "lucide-react"
import { useRouter } from "next/navigation"

export function QuickActionsCard() {
  const router = useRouter()

  const actions = [
    {
      title: "Add User",
      icon: UserPlus,
      action: () => router.push("/admin/users/new"),
      variant: "default" as const,
    },
    {
      title: "System Settings",
      icon: Settings,
      action: () => router.push("/admin/settings"),
      variant: "outline" as const,
    },
    {
      title: "Generate Report",
      icon: BarChart3,
      action: () => router.push("/admin/reports"),
      variant: "outline" as const,
    },
    {
      title: "Export Data",
      icon: Download,
      action: () => alert("Export functionality would be implemented here"),
      variant: "outline" as const,
    },
    {
      title: "Import Users",
      icon: Upload,
      action: () => alert("Import functionality would be implemented here"),
      variant: "outline" as const,
    },
    {
      title: "Audit Log",
      icon: FileText,
      action: () => router.push("/admin/audit"),
      variant: "outline" as const,
    },
  ]

  return (
    <div className="lg:col-span-2">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {actions.map((action, index) => {
            const Icon = action.icon
            return (
              <Button
                key={index}
                variant={action.variant}
                className="h-auto p-3 flex flex-col items-center space-y-2"
                onClick={action.action}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{action.title}</span>
              </Button>
            )
          })}
        </CardContent>
      </Card>
    </div>
  )
}
