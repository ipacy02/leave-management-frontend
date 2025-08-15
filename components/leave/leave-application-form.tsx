"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Upload, AlertCircle } from "lucide-react"
import { useRouter } from "next/navigation"

const LEAVE_TYPES = [
  { value: "personal", label: "Personal Time Off", requiresReason: false, maxDays: 20 },
  { value: "sick", label: "Sick Leave", requiresReason: true, maxDays: 10 },
  { value: "compassionate", label: "Compassionate Leave", requiresReason: true, maxDays: 5 },
  { value: "maternity", label: "Maternity Leave", requiresReason: false, maxDays: 90 },
  { value: "paternity", label: "Paternity Leave", requiresReason: false, maxDays: 4 },
  { value: "other", label: "Other", requiresReason: true, maxDays: null },
]

export function LeaveApplicationForm() {
  const [formData, setFormData] = useState({
    leaveType: "",
    startDate: "",
    endDate: "",
    reason: "",
    documents: null as File | null,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()

  const selectedLeaveType = LEAVE_TYPES.find((type) => type.value === formData.leaveType)

  const calculateDays = () => {
    if (!formData.startDate || !formData.endDate) return 0
    const start = new Date(formData.startDate)
    const end = new Date(formData.endDate)
    const diffTime = Math.abs(end.getTime() - start.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1
    return diffDays
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Generate request ID
    const requestId = `LR-2024-${String(Math.floor(Math.random() * 1000)).padStart(3, "0")}`

    alert(`Leave request submitted successfully! Request ID: ${requestId}`)
    router.push("/dashboard")
  }

  const totalDays = calculateDays()

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="leaveType">Leave Type *</Label>
          <Select value={formData.leaveType} onValueChange={(value) => setFormData({ ...formData, leaveType: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Select leave type" />
            </SelectTrigger>
            <SelectContent>
              {LEAVE_TYPES.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Duration</Label>
          <div className="text-sm text-muted-foreground">
            {totalDays > 0 ? `${totalDays} day${totalDays > 1 ? "s" : ""}` : "Select dates"}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="startDate">Start Date *</Label>
          <div className="relative">
            <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              id="startDate"
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              className="pl-10"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="endDate">End Date *</Label>
          <div className="relative">
            <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              id="endDate"
              type="date"
              value={formData.endDate}
              onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              className="pl-10"
              required
            />
          </div>
        </div>
      </div>

      {selectedLeaveType?.maxDays && totalDays > selectedLeaveType.maxDays && (
        <Card className="border-destructive bg-destructive/5">
          <CardContent className="pt-4">
            <div className="flex items-center space-x-2 text-destructive">
              <AlertCircle className="w-4 h-4" />
              <p className="text-sm">
                You are requesting {totalDays} days, but the maximum for {selectedLeaveType.label} is{" "}
                {selectedLeaveType.maxDays} days.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-2">
        <Label htmlFor="reason">Reason {selectedLeaveType?.requiresReason ? "*" : "(Optional)"}</Label>
        <Textarea
          id="reason"
          placeholder="Please provide a reason for your leave request..."
          value={formData.reason}
          onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
          required={selectedLeaveType?.requiresReason}
          rows={4}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="documents">Supporting Documents (Optional)</Label>
        <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
          <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground mb-2">
            Upload medical certificates, travel documents, or other supporting files
          </p>
          <Input
            id="documents"
            type="file"
            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
            onChange={(e) => setFormData({ ...formData, documents: e.target.files?.[0] || null })}
            className="max-w-xs mx-auto"
          />
        </div>
        {formData.documents && <p className="text-sm text-muted-foreground">Selected: {formData.documents.name}</p>}
      </div>

      <div className="flex justify-end space-x-4">
        <Button type="button" variant="outline" onClick={() => router.push("/dashboard")}>
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting || !formData.leaveType || !formData.startDate || !formData.endDate}
        >
          {isSubmitting ? "Submitting..." : "Submit Request"}
        </Button>
      </div>
    </form>
  )
}
