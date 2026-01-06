"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/providers/language-provider"
import type { Booking } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

interface BookingCalendarProps {
  bookings: Booking[]
}

export function BookingCalendar({ bookings }: BookingCalendarProps) {
  const { language, direction } = useLanguage()
  const [currentDate, setCurrentDate] = useState(new Date())

  const daysOfWeek =
    language === "ar"
      ? ["أحد", "اثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"]
      : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

  const months =
    language === "ar"
      ? ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"]
      : [
          "January",
          "February",
          "March",
          "April",
          "May",
          "June",
          "July",
          "August",
          "September",
          "October",
          "November",
          "December",
        ]

  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1)
  const lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0)
  const startingDayIndex = firstDayOfMonth.getDay()
  const daysInMonth = lastDayOfMonth.getDate()

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
  }

  const hasBookingOnDay = (day: number) => {
    return bookings.some((booking) => {
      const bookingDate = new Date(booking.date)
      return (
        bookingDate.getDate() === day &&
        bookingDate.getMonth() === currentDate.getMonth() &&
        bookingDate.getFullYear() === currentDate.getFullYear() &&
        (booking.status === "confirmed" || booking.status === "completed")
      )
    })
  }

  const isToday = (day: number) => {
    const today = new Date()
    return (
      day === today.getDate() &&
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear()
    )
  }

  const PrevIcon = direction === "rtl" ? ChevronRight : ChevronLeft
  const NextIcon = direction === "rtl" ? ChevronLeft : ChevronRight

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" size="icon" onClick={prevMonth}>
          <PrevIcon className="h-4 w-4" />
        </Button>
        <h3 className="text-lg font-semibold">
          {months[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h3>
        <Button variant="ghost" size="icon" onClick={nextMonth}>
          <NextIcon className="h-4 w-4" />
        </Button>
      </div>

      {/* Days of Week */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {daysOfWeek.map((day) => (
          <div key={day} className="text-center text-xs font-medium text-muted-foreground py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {/* Empty cells for days before the first day of month */}
        {Array.from({ length: startingDayIndex }, (_, i) => (
          <div key={`empty-${i}`} className="aspect-square" />
        ))}

        {/* Days of the month */}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1
          const hasBooking = hasBookingOnDay(day)
          const today = isToday(day)

          return (
            <div
              key={day}
              className={cn(
                "aspect-square flex flex-col items-center justify-center rounded-lg text-sm transition-colors",
                today && "bg-primary text-primary-foreground",
                !today && hasBooking && "bg-primary/10 text-primary",
                !today && !hasBooking && "hover:bg-muted",
              )}
            >
              <span className="font-medium">{day}</span>
              {hasBooking && !today && <span className="h-1 w-1 rounded-full bg-primary mt-0.5" />}
            </div>
          )
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <span className="h-3 w-3 rounded bg-primary" />
          <span>{language === "ar" ? "اليوم" : "Today"}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="h-3 w-3 rounded bg-primary/20" />
          <span>{language === "ar" ? "حجز" : "Booking"}</span>
        </div>
      </div>
    </div>
  )
}
