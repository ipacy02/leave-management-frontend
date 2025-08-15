"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { XAxis, YAxis, ResponsiveContainer, BarChart, Bar } from "recharts"

const MONTHLY_DATA = [
  { month: "Jan", personal: 45, sick: 12, compassionate: 3, maternity: 8 },
  { month: "Feb", personal: 52, sick: 18, compassionate: 5, maternity: 6 },
  { month: "Mar", personal: 48, sick: 15, compassionate: 2, maternity: 12 },
  { month: "Apr", personal: 61, sick: 9, compassionate: 4, maternity: 9 },
  { month: "May", personal: 55, sick: 14, compassionate: 6, maternity: 7 },
  { month: "Jun", personal: 67, sick: 11, compassionate: 3, maternity: 15 },
  { month: "Jul", personal: 72, sick: 16, compassionate: 8, maternity: 5 },
  { month: "Aug", personal: 58, sick: 13, compassionate: 4, maternity: 11 },
  { month: "Sep", personal: 49, sick: 19, compassionate: 7, maternity: 8 },
  { month: "Oct", personal: 63, sick: 10, compassionate: 2, maternity: 13 },
  { month: "Nov", personal: 71, sick: 17, compassionate: 9, maternity: 6 },
  { month: "Dec", personal: 89, sick: 8, compassionate: 5, maternity: 18 },
]

const chartConfig = {
  personal: {
    label: "Personal Time Off",
    color: "hsl(var(--chart-1))",
  },
  sick: {
    label: "Sick Leave",
    color: "hsl(var(--chart-2))",
  },
  compassionate: {
    label: "Compassionate Leave",
    color: "hsl(var(--chart-3))",
  },
  maternity: {
    label: "Maternity Leave",
    color: "hsl(var(--chart-4))",
  },
}

export function LeaveUsageChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Leave Usage Trends</CardTitle>
        <p className="text-sm text-muted-foreground">Monthly leave utilization by type</p>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={MONTHLY_DATA}>
              <XAxis dataKey="month" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="personal" stackId="a" fill="var(--color-personal)" />
              <Bar dataKey="sick" stackId="a" fill="var(--color-sick)" />
              <Bar dataKey="compassionate" stackId="a" fill="var(--color-compassionate)" />
              <Bar dataKey="maternity" stackId="a" fill="var(--color-maternity)" />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
