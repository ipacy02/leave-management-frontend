import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "lucide-react"

const UPCOMING_HOLIDAYS = [
  {
    name: "Liberation Day",
    date: "April 7, 2024",
    daysUntil: 45,
  },
  {
    name: "Genocide Memorial Day",
    date: "April 13, 2024",
    daysUntil: 51,
  },
  {
    name: "Labour Day",
    date: "May 1, 2024",
    daysUntil: 69,
  },
]

export function UpcomingHolidaysCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center">
          <Calendar className="w-5 h-5 mr-2" />
          Upcoming Holidays
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {UPCOMING_HOLIDAYS.map((holiday, index) => (
          <div key={index} className="flex items-center justify-between">
            <div>
              <p className="font-medium text-sm">{holiday.name}</p>
              <p className="text-xs text-muted-foreground">{holiday.date}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-primary">{holiday.daysUntil} days</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
