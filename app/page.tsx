import { LoginForm } from "@/components/auth/login-form"
import { AnimatedCard } from "@/components/ui/animated-card"
import { FloatingParticles } from "@/components/ui/floating-particles"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      <FloatingParticles count={15} />

      <div className="w-full max-w-md space-y-6 relative z-10">
        <div className="text-center space-y-2 animate-magical-entrance">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-glow">
            <span className="text-2xl font-bold text-primary-foreground font-heading">SC</span>
          </div>
          <h1 className="text-2xl font-bold text-foreground font-heading">SheCanCode School</h1>
          <p className="text-muted-foreground animate-float">Leave Management System</p>
        </div>

        <AnimatedCard className="border-border shadow-lg" delay={300}>
          <CardHeader className="space-y-1">
            <CardTitle className="text-xl font-semibold font-heading">Sign In</CardTitle>
            <CardDescription>Enter your credentials to access your leave dashboard</CardDescription>
          </CardHeader>
          <CardContent>
            <LoginForm />
          </CardContent>
        </AnimatedCard>

        <div
          className="text-center text-sm text-muted-foreground animate-magical-entrance"
          style={{ animationDelay: "600ms" }}
        >
          <p>Need help? Contact HR at hr@shecancode.org</p>
        </div>
      </div>
    </div>
  )
}
