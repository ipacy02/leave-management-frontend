"use client"

import { CheckCircle } from "lucide-react"
import { useEffect, useState } from "react"

interface SuccessAnimationProps {
  show: boolean
  message: string
  onComplete?: () => void
}

export function SuccessAnimation({ show, message, onComplete }: SuccessAnimationProps) {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([])

  useEffect(() => {
    if (show) {
      // Create celebration particles
      const newParticles = Array.from({ length: 12 }, (_, i) => ({
        id: i,
        x: Math.random() * 300 - 150,
        y: Math.random() * 300 - 150,
      }))
      setParticles(newParticles)

      const timer = setTimeout(() => {
        setParticles([])
        onComplete?.()
      }, 2000)

      return () => clearTimeout(timer)
    }
  }, [show, onComplete])

  if (!show) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/20 backdrop-blur-sm">
      <div className="relative">
        {/* Success icon with glow */}
        <div className="flex flex-col items-center space-y-4 animate-magical-entrance">
          <div className="relative">
            <CheckCircle className="w-16 h-16 text-green-500 animate-pulse-glow" />

            {/* Celebration particles */}
            {particles.map((particle) => (
              <div
                key={particle.id}
                className="absolute w-3 h-3 bg-primary rounded-full"
                style={{
                  left: particle.x,
                  top: particle.y,
                  animation: "particle-float 2s ease-out forwards",
                  animationDelay: `${Math.random() * 0.5}s`,
                }}
              />
            ))}
          </div>

          <p className="text-lg font-heading font-semibold text-foreground animate-float">{message}</p>
        </div>
      </div>
    </div>
  )
}
