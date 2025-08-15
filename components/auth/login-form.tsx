"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Eye, EyeOff, Mail, Lock, Shield } from "lucide-react"
import { useRouter } from "next/navigation"

const DUMMY_USERS = [
  {
    email: "staff@shecancode.org",
    password: "staff123",
    role: "staff",
    name: "Alice Uwimana",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    email: "manager@shecancode.org",
    password: "manager123",
    role: "manager",
    name: "John Mugisha",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    email: "admin@shecancode.org",
    password: "admin123",
    role: "admin",
    name: "Sarah Mukamana",
    avatar: "/placeholder.svg?height=40&width=40",
  },
]

export function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [show2FA, setShow2FA] = useState(false)
  const [twoFactorCode, setTwoFactorCode] = useState("")
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    const user = DUMMY_USERS.find((u) => u.email === email && u.password === password)

    if (user) {
      // Simulate 2FA requirement
      setShow2FA(true)
    } else {
      alert("Invalid credentials. Try: staff@shecancode.org / staff123")
    }

    setIsLoading(false)
  }

  const handle2FA = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    if (twoFactorCode.length === 6) {
      const user = DUMMY_USERS.find((u) => u.email === email)

      // Store user data in localStorage for demo
      localStorage.setItem("currentUser", JSON.stringify(user))

      // Redirect based on role
      switch (user?.role) {
        case "admin":
          router.push("/admin/dashboard")
          break
        case "manager":
          router.push("/manager/dashboard")
          break
        default:
          router.push("/dashboard")
      }
    } else {
      alert("Please enter a 6-digit code (any 6 digits work for demo)")
    }

    setIsLoading(false)
  }

  if (show2FA) {
    return (
      <form onSubmit={handle2FA} className="space-y-4">
        <div className="text-center space-y-2 mb-6">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
            <Shield className="w-6 h-6 text-primary" />
          </div>
          <h3 className="font-semibold">Two-Factor Authentication</h3>
          <p className="text-sm text-muted-foreground">Enter the 6-digit code from your authenticator app</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="2fa-code">Authentication Code</Label>
          <Input
            id="2fa-code"
            type="text"
            placeholder="000000"
            value={twoFactorCode}
            onChange={(e) => setTwoFactorCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
            className="text-center text-lg tracking-widest"
            maxLength={6}
          />
          <p className="text-xs text-muted-foreground">Demo: Enter any 6-digit code</p>
        </div>

        <Button type="submit" className="w-full" disabled={isLoading || twoFactorCode.length !== 6}>
          {isLoading ? "Verifying..." : "Verify & Sign In"}
        </Button>

        <Button type="button" variant="ghost" className="w-full" onClick={() => setShow2FA(false)}>
          Back to Login
        </Button>
      </form>
    )
  }

  return (
    <div className="space-y-6">
    
      <form onSubmit={handleLogin} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              id="email"
              type="email"
              placeholder="your.email@shecancode.org"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-10 pr-10"
              required
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4 text-muted-foreground" />
              ) : (
                <Eye className="h-4 w-4 text-muted-foreground" />
              )}
            </Button>
          </div>
        </div>

        <Button type="submit" className="w-full b" disabled={isLoading}>
          {isLoading ? "Signing In..." : "Sign In"}
        </Button>
      </form>
    </div>
  )
}
