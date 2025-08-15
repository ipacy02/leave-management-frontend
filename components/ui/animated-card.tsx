"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { useEffect, useState } from "react"

interface AnimatedCardProps extends React.ComponentProps<typeof Card> {
  children: React.ReactNode
  delay?: number
  hover?: boolean
}

export function AnimatedCard({ children, className, delay = 0, hover = true, ...props }: AnimatedCardProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, delay)

    return () => clearTimeout(timer)
  }, [delay])

  return (
    <Card
      className={cn(
        "transition-all duration-500 ease-out",
        isVisible ? "animate-magical-entrance" : "opacity-0 scale-95",
        hover && "hover:scale-105 hover:shadow-xl hover:shadow-primary/10",
        "hover:border-primary/20",
        className,
      )}
      {...props}
    >
      {children}
    </Card>
  )
}
