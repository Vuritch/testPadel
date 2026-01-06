"use client"

import { useLanguage } from "@/components/providers/language-provider"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import type { Booking } from "@/lib/mock-data"

interface RecentBookingsTableProps {
  data: Booking[]
}

const statusColors: Record<string, string> = {
  pending_payment: "bg-warning/10 text-warning border-warning/20",
  confirmed: "bg-primary/10 text-primary border-primary/20",
  cancelled: "bg-destructive/10 text-destructive border-destructive/20",
  completed: "bg-success/10 text-success border-success/20",
  no_show: "bg-muted text-muted-foreground border-muted",
}

export function RecentBookingsTable({ data }: RecentBookingsTableProps) {
  const { language, t } = useLanguage()

  const getStatusLabel = (status: string) => {
    const labels: Record<string, { ar: string; en: string }> = {
      pending_payment: { ar: "في انتظار الدفع", en: "Pending Payment" },
      confirmed: { ar: "مؤكد", en: "Confirmed" },
      cancelled: { ar: "ملغي", en: "Cancelled" },
      completed: { ar: "مكتمل", en: "Completed" },
      no_show: { ar: "لم يحضر", en: "No Show" },
    }
    return labels[status]?.[language] || status
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat(language === "ar" ? "ar-EG" : "en-US", {
      day: "numeric",
      month: "short",
    }).format(date)
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{language === "ar" ? "اللاعب" : "Player"}</TableHead>
          <TableHead>{language === "ar" ? "الملعب" : "Court"}</TableHead>
          <TableHead className="text-center">{t("common.date")}</TableHead>
          <TableHead className="text-center">{t("payments.status")}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((booking) => (
          <TableRow key={booking.id}>
            <TableCell className="font-medium">{booking.playerName}</TableCell>
            <TableCell className="text-muted-foreground">
              {language === "ar" ? booking.courtName : booking.courtNameEn}
            </TableCell>
            <TableCell className="text-center">{formatDate(booking.date)}</TableCell>
            <TableCell className="text-center">
              <Badge variant="outline" className={statusColors[booking.status]}>
                {getStatusLabel(booking.status)}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
