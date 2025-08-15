"use client"

import { useEffect, useState, useMemo } from "react"

interface Particle {
  id: number
  x: number
  y: number
  size: number
  color: string
  duration: number
}

interface FloatingParticlesProps {
  count?: number
  colors?: string[]
}

export function FloatingParticles({
  count = 20,
  colors = ["var(--particle-primary)", "var(--particle-secondary)"],
}: FloatingParticlesProps) {
  const [particles, setParticles] = useState<Particle[]>([])

  const memoizedColors = useMemo(() => colors, [colors.join(",")])

  useEffect(() => {
    const newParticles = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      color: memoizedColors[Math.floor(Math.random() * memoizedColors.length)],
      duration: Math.random() * 10 + 10,
    }))

    setParticles(newParticles)
  }, [count, memoizedColors]) // Use memoized colors instead of raw colors array

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full opacity-20"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.color,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}
    </div>
  )
}
