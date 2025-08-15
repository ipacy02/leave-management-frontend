"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useState } from "react"

interface MagicalButtonProps extends React.ComponentProps<typeof Button> {
  children: React.ReactNode
  showParticles?: boolean
}

export function MagicalButton({ children, className, showParticles = false, onClick, ...props }: MagicalButtonProps) {
  const [isClicked, setIsClicked] = useState(false)
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([])

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    setIsClicked(true)

    if (showParticles) {
      const rect = e.currentTarget.getBoundingClientRect()
      const newParticles = Array.from({ length: 6 }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
      }))
      setParticles(newParticles)

      setTimeout(() => setParticles([]), 1000)
    }

    setTimeout(() => setIsClicked(false), 500)
    onClick?.(e)
  }

  return (
    <div className="relative">
      <Button
        className={cn(
          "relative overflow-hidden transition-all duration-300",
          "hover:scale-105 hover:shadow-lg hover:animate-pulse-glow",
          "active:scale-95",
          isClicked && "animate-success-bounce",
          className,
        )}
        onClick={handleClick}
        {...props}
      >
        <span className="relative z-10">{children}</span>

        {/* Shimmer effect on hover */}
        <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300">
          <div className="shimmer-effect w-full h-full" />
        </div>
      </Button>

      {/* Particle effects */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute w-2 h-2 bg-primary rounded-full pointer-events-none"
          style={{
            left: particle.x,
            top: particle.y,
            animation: "particle-float 1s ease-out forwards",
          }}
        />
      ))}
    </div>
  )
}
