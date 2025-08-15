"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"

const DEPARTMENT_DATA = [
  { name: "Engineering", value: 35, color: "hsl(var(--chart-1))" },
  { name: "Design", value: 25, color: "hsl(var(--chart-2))" },
  { name: "QA", value: 20, color: "hsl(var(--chart-3))" },
  { name: "HR", value: 15, color: "hsl(var(--chart-4))" },
  { name: "Marketing", value: 5, color: "hsl(var(--chart-5))" },
]

const chartConfig = {
  engineering: {
    label: "Engineering",
    color: "hsl(var(--chart-1))",
  },
  design: {
    label: "Design",
    color: "hsl(var(--chart-2))",
  },
  qa: {
    label: "QA",
    color: "hsl(var(--chart-3))",
  },
  hr: {
    label: "HR",
    color: "hsl(var(--chart-4))",
  },
  marketing: {
    label: "Marketing",
    color: "hsl(var(--chart-5))",
  },
}

export function DepartmentAnalytics() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Leave Usage by Department</CardTitle>
        <p className="text-sm text-muted-foreground">Distribution of leave days across departments</p>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={DEPARTMENT_DATA}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {DEPARTMENT_DATA.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <ChartTooltip content={<ChartTooltipContent />} />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
        <div className="mt-4 space-y-2">
          {DEPARTMENT_DATA.map((dept, index) => (
            <div key={index} className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: dept.color }}></div>
                <span>{dept.name}</span>
              </div>
              <span className="font-medium">{dept.value}%</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
