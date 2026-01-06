"use client"

import { useLanguage } from "@/components/providers/language-provider"
import { Card, CardContent } from "@/components/ui/card"
import { QrCode } from "lucide-react"

interface QRCodeDisplayProps {
  code: string
  size?: "sm" | "md" | "lg"
}

export function QRCodeDisplay({ code, size = "md" }: QRCodeDisplayProps) {
  const { language } = useLanguage()

  const sizeClasses = {
    sm: "w-24 h-24",
    md: "w-32 h-32",
    lg: "w-48 h-48",
  }

  return (
    <Card className="inline-block">
      <CardContent className="p-4 flex flex-col items-center gap-3">
        <div className={`${sizeClasses[size]} bg-white rounded-lg flex items-center justify-center border`}>
          <div className="relative">
            {/* Simulated QR Code Pattern */}
            <div className="grid grid-cols-5 gap-1">
              {Array.from({ length: 25 }).map((_, i) => (
                <div
                  key={i}
                  className={`w-4 h-4 rounded-sm ${
                    [0, 1, 2, 4, 5, 6, 10, 12, 14, 18, 19, 20, 22, 23, 24].includes(i) ? "bg-gray-900" : "bg-white"
                  }`}
                />
              ))}
            </div>
            <QrCode className="absolute inset-0 m-auto h-6 w-6 text-emerald-600" />
          </div>
        </div>
        <div className="text-center">
          <p className="text-xs text-muted-foreground mb-1">{language === "ar" ? "رمز الحجز" : "Booking Code"}</p>
          <p className="font-mono font-bold text-lg tracking-widest">{code}</p>
        </div>
      </CardContent>
    </Card>
  )
}
