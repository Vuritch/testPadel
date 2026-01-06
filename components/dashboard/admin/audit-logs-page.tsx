"use client"

import { useState } from "react"
import { Search, Filter, Clock, User, Activity } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/providers/language-provider"
import { mockAuditLogs } from "@/lib/mock-data"

const actionColors: Record<string, string> = {
  create: "bg-success/10 text-success border-success/20",
  update: "bg-primary/10 text-primary border-primary/20",
  delete: "bg-destructive/10 text-destructive border-destructive/20",
  verify: "bg-chart-2/10 text-chart-2 border-chart-2/20",
}

export function AuditLogsPage() {
  const { language, t } = useLanguage()
  const [searchQuery, setSearchQuery] = useState("")

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat(language === "ar" ? "ar-EG" : "en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date)
  }

  const getActionLabel = (action: string) => {
    const labels: Record<string, { ar: string; en: string }> = {
      create: { ar: "إنشاء", en: "Create" },
      update: { ar: "تحديث", en: "Update" },
      delete: { ar: "حذف", en: "Delete" },
      verify: { ar: "تحقق", en: "Verify" },
    }
    return labels[action]?.[language] || action
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">{t("dashboard.auditLogs")}</h1>
        <p className="mt-1 text-muted-foreground">
          {language === "ar" ? "سجل جميع العمليات على المنصة" : "Log of all operations on the platform"}
        </p>
      </div>

      {/* Filters */}
      <Card className="border-border/50">
        <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder={t("common.search")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="ps-9"
            />
          </div>
          <Button variant="outline" className="bg-transparent">
            <Filter className="me-2 h-4 w-4" />
            {t("common.filter")}
          </Button>
        </CardContent>
      </Card>

      {/* Logs Timeline */}
      <Card className="border-border/50">
        <CardContent className="p-6">
          <div className="relative space-y-6">
            {/* Timeline line */}
            <div className="absolute start-5 top-0 h-full w-px bg-border" />

            {mockAuditLogs.map((log, index) => (
              <div key={log.id} className="relative flex gap-4">
                {/* Timeline dot */}
                <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted">
                  <Activity className="h-4 w-4 text-muted-foreground" />
                </div>

                {/* Log content */}
                <div className="flex-1 rounded-lg border border-border bg-card p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={actionColors[log.action]}>
                        {getActionLabel(log.action)}
                      </Badge>
                      <span className="text-sm font-medium text-foreground">{log.resource}</span>
                    </div>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {formatDate(log.createdAt)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{log.details}</p>
                  <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                    <User className="h-3 w-3" />
                    {log.userName}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
