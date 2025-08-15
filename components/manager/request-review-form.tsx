"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, XCircle, Send } from "lucide-react"
import { useRouter } from "next/navigation"

interface RequestReviewFormProps {
  requestId: string
}

export function RequestReviewForm({ requestId }: RequestReviewFormProps) {
  const [decision, setDecision] = useState<"approve" | "reject" | null>(null)
  const [comments, setComments] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [sendNotification, setSendNotification] = useState(true)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!decision) return

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Simulate email notification
    if (sendNotification) {
      console.log(`[v0] Email notification sent for ${decision} decision on request ${requestId}`)
    }

    alert(`Request ${decision === "approve" ? "approved" : "rejected"} successfully!`)
    router.push("/manager/dashboard")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Review Decision</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <Label className="text-base font-medium">Decision</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button
                type="button"
                variant={decision === "approve" ? "default" : "outline"}
                className={`h-auto p-4 ${
                  decision === "approve" ? "bg-green-600 hover:bg-green-700" : "hover:bg-green-50"
                }`}
                onClick={() => setDecision("approve")}
              >
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-medium">Approve Request</div>
                    <div className="text-xs opacity-80">Grant the leave request</div>
                  </div>
                </div>
              </Button>

              <Button
                type="button"
                variant={decision === "reject" ? "destructive" : "outline"}
                className={`h-auto p-4 ${decision === "reject" ? "" : "hover:bg-red-50"}`}
                onClick={() => setDecision("reject")}
              >
                <div className="flex items-center space-x-2">
                  <XCircle className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-medium">Reject Request</div>
                    <div className="text-xs opacity-80">Deny the leave request</div>
                  </div>
                </div>
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="comments">Comments {decision === "reject" ? "(Required)" : "(Optional)"}</Label>
            <Textarea
              id="comments"
              placeholder={
                decision === "approve"
                  ? "Add any additional notes or conditions..."
                  : decision === "reject"
                    ? "Please provide a reason for rejection..."
                    : "Add your comments here..."
              }
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              required={decision === "reject"}
              rows={4}
            />
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="sendNotification"
              checked={sendNotification}
              onChange={(e) => setSendNotification(e.target.checked)}
              className="rounded border-border"
            />
            <Label htmlFor="sendNotification" className="text-sm">
              Send email notification to employee
            </Label>
          </div>

          <div className="flex justify-end space-x-4">
            <Button type="button" variant="outline" onClick={() => router.push("/manager/dashboard")}>
              Cancel
            </Button>
            <Button type="submit" disabled={!decision || isSubmitting || (decision === "reject" && !comments.trim())}>
              {isSubmitting ? (
                "Processing..."
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Submit Decision
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
