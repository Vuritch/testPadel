"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface AnimatedContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  animation?: "fade-in" | "slide-up" | "slide-down" | "scale-in" | "slide-left" | "slide-right" | "blur-in" | "none"
  delay?: number
  duration?: number
  stagger?: boolean
  staggerDelay?: number
  once?: boolean
}

export function AnimatedContainer({
  children,
  className,
  animation = "fade-in",
  delay = 0,
  duration = 600,
  stagger = false,
  staggerDelay = 100,
  once = true,
  ...props
}: AnimatedContainerProps) {
  const [isVisible, setIsVisible] = React.useState(false)
  const ref = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay)
          if (once) observer.disconnect()
        } else if (!once) {
          setIsVisible(false)
        }
      },
      { threshold: 0.1, rootMargin: "50px" },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [delay, once])

  const animationStyles = {
    "fade-in": {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
    },
    "slide-up": {
      initial: { opacity: 0, transform: "translateY(40px)" },
      animate: { opacity: 1, transform: "translateY(0)" },
    },
    "slide-down": {
      initial: { opacity: 0, transform: "translateY(-40px)" },
      animate: { opacity: 1, transform: "translateY(0)" },
    },
    "slide-left": {
      initial: { opacity: 0, transform: "translateX(40px)" },
      animate: { opacity: 1, transform: "translateX(0)" },
    },
    "slide-right": {
      initial: { opacity: 0, transform: "translateX(-40px)" },
      animate: { opacity: 1, transform: "translateX(0)" },
    },
    "scale-in": {
      initial: { opacity: 0, transform: "scale(0.9)" },
      animate: { opacity: 1, transform: "scale(1)" },
    },
    "blur-in": {
      initial: { opacity: 0, filter: "blur(10px)" },
      animate: { opacity: 1, filter: "blur(0px)" },
    },
    none: {
      initial: {},
      animate: {},
    },
  }

  const style = isVisible ? animationStyles[animation].animate : animationStyles[animation].initial

  return (
    <div
      ref={ref}
      className={cn(className)}
      style={{
        ...style,
        transition: `all ${duration}ms cubic-bezier(0.16, 1, 0.3, 1)`,
        willChange: "transform, opacity, filter",
      }}
      {...props}
    >
      {stagger
        ? React.Children.map(children, (child, index) => (
            <div
              style={{
                ...style,
                transition: `all ${duration}ms cubic-bezier(0.16, 1, 0.3, 1)`,
                transitionDelay: `${index * staggerDelay}ms`,
              }}
            >
              {child}
            </div>
          ))
        : children}
    </div>
  )
}

// Animated text component for hero sections
export function AnimatedText({
  children,
  className,
  delay = 0,
  staggerWords = false,
}: {
  children: string
  className?: string
  delay?: number
  staggerWords?: boolean
}) {
  const [isVisible, setIsVisible] = React.useState(false)
  const ref = React.useRef<HTMLSpanElement>(null)

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay)
          observer.disconnect()
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [delay])

  if (staggerWords) {
    const words = children.split(" ")
    return (
      <span ref={ref} className={cn("inline-flex flex-wrap gap-x-2", className)}>
        {words.map((word, index) => (
          <span
            key={index}
            className="inline-block"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(20px)",
              transition: `all 600ms cubic-bezier(0.16, 1, 0.3, 1)`,
              transitionDelay: `${index * 80}ms`,
            }}
          >
            {word}
          </span>
        ))}
      </span>
    )
  }

  return (
    <span
      ref={ref}
      className={cn("inline-block", className)}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(20px)",
        transition: `all 600ms cubic-bezier(0.16, 1, 0.3, 1)`,
      }}
    >
      {children}
    </span>
  )
}

// Counter animation component
export function AnimatedCounter({
  value,
  duration = 2000,
  className,
  suffix = "",
  prefix = "",
}: {
  value: number
  duration?: number
  className?: string
  suffix?: string
  prefix?: string
}) {
  const [count, setCount] = React.useState(0)
  const [isVisible, setIsVisible] = React.useState(false)
  const ref = React.useRef<HTMLSpanElement>(null)

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  React.useEffect(() => {
    if (!isVisible) return

    let startTime: number
    let animationFrame: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      setCount(Math.floor(easeOutQuart * value))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationFrame)
  }, [isVisible, value, duration])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

// Parallax scroll component
export function ParallaxContainer({
  children,
  className,
  speed = 0.5,
}: {
  children: React.ReactNode
  className?: string
  speed?: number
}) {
  const [offset, setOffset] = React.useState(0)
  const ref = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect()
        const scrolled = window.scrollY
        const elementTop = rect.top + scrolled
        const relativeScroll = scrolled - elementTop + window.innerHeight
        setOffset(relativeScroll * speed * 0.1)
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [speed])

  return (
    <div
      ref={ref}
      className={className}
      style={{
        transform: `translateY(${offset}px)`,
        willChange: "transform",
      }}
    >
      {children}
    </div>
  )
}
