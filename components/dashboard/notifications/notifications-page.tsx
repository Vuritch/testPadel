"use client"

import { useState } from "react"
import {
  Bell,
  Calendar,
  CreditCard,
  CheckCircle2,
  AlertTriangle,
  Info,
  Trash2,
  CheckCheck,
  Settings,
  Filter,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useLanguage } from "@/components/providers/language-provider"
import { AnimatedContainer } from "@/components/ui/animated-container"
import { PageHeader } from "@/components/ui/page-header"
import { EmptyState } from "@/components/ui/empty-state"
import { toast } from "sonner"
import Link from "next/link"

type NotificationType = "booking" | "payment" | "system" | "promo"

interface Notification {
  id: string
  type: NotificationType
  title: { ar: string; en: string }
  message: { ar: string; en: string }
  time: Date
  read: boolean
  actionUrl?: string
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "booking",
    title: { ar: "تأكيد الحجز", en: "Booking Confirmed" },
    message: { ar: "تم تأكيد حجزك في ملعب النادي الأهلي", en: "Your booking at Al Ahly Club Court is confirmed" },
    time: new Date(Date.now() - 1000 * 60 * 30),
    read: false,
    actionUrl: "/dashboard/player/bookings",
  },
  {
    id: "2",
    type: "payment",
    title: { ar: "تم استلام الدفع", en: "Payment Received" },
    message: { ar: "تم استلام دفعتك بقيمة 150 جنيه", en: "Your payment of 150 EGP has been received" },
    time: new Date(Date.now() - 1000 * 60 * 60 * 2),
    read: false,
    actionUrl: "/dashboard/player/payments",
  },
  {
    id: "3",
    type: "system",
    title: { ar: "تحديث النظام", en: "System Update" },
    message: { ar: "تم تحديث التطبيق بميزات جديدة", en: "The app has been updated with new features" },
    time: new Date(Date.now() - 1000 * 60 * 60 * 24),
    read: true,
  },
  {
    id: "4",
    type: "promo",
    title: { ar: "عرض خاص", en: "Special Offer" },
    message: { ar: "احصل على خصم 20% على حجزك القادم", en: "Get 20% off your next booking" },
    time: new Date(Date.now() - 1000 * 60 * 60 * 48),
    read: true,
    actionUrl: "/dashboard/player/browse",
  },
  {
    id: "5",
    type: "booking",
    title: { ar: "تذكير بالحجز", en: "Booking Reminder" },
    message: { ar: "حجزك غداً الساعة 6 مساءً", en: "Your booking is tomorrow at 6 PM" },
    time: new Date(Date.now() - 1000 * 60 * 60 * 72),
    read: true,
    actionUrl: "/dashboard/player/bookings",
  },
]

const notificationConfig: Record<NotificationType, { icon: typeof Bell; color: string; bg: string }> = {
  booking: { icon: Calendar, color: "text-primary", bg: "bg-primary/10" },
  payment: { icon: CreditCard, color: "text-success", bg: "bg-success/10" },
  system: { icon: Info, color: "text-blue-500", bg: "bg-blue-500/10" },
  promo: { icon: AlertTriangle, color: "text-warning", bg: "bg-warning/10" },
}

export function NotificationsPage() {
  const { language } = useLanguage()
  const [notifications, setNotifications] = useState(mockNotifications)
  const [filter, setFilter] = useState<"all" | "unread">("all")

  const unreadCount = notifications.filter((n) => !n.read).length
  const filteredNotifications = filter === "unread" ? notifications.filter((n) => !n.read) : notifications

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
    toast.success(language === "ar" ? "تم تحديد الكل كمقروء" : "All marked as read")
  }

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
    toast.success(language === "ar" ? "تم حذف الإشعار" : "Notification deleted")
  }

  const formatTime = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 60) return language === "ar" ? `منذ ${minutes} دقيقة` : `${minutes}m ago`
    if (hours < 24) return language === "ar" ? `منذ ${hours} ساعة` : `${hours}h ago`
    return language === "ar" ? `منذ ${days} يوم` : `${days}d ago`
  }

  return (
    <div className="space-y-6">
      <AnimatedContainer animation="fade-up">
        <PageHeader
          title={language === "ar" ? "الإشعارات" : "Notifications"}
          description={
            language === "ar" ? "تابع جميع التحديثات والتنبيهات" : "Stay updated with all your alerts and updates"
          }
          action={
            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <Button variant="outline" className="rounded-xl gap-2 bg-transparent" onClick={markAllAsRead}>
                  <CheckCheck className="h-4 w-4" />
                  {language === "ar" ? "تحديد الكل كمقروء" : "Mark all read"}
                </Button>
              )}
              <Link href="/dashboard/settings">
                <Button variant="outline" size="icon" className="rounded-xl bg-transparent">
                  <Settings className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          }
        />
      </AnimatedContainer>

      {/* Stats */}
      <AnimatedContainer animation="fade-up" delay={100}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="glass-card border-0">
            <CardContent className="p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                  <Bell className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <p className="text-3xl font-bold">{notifications.length}</p>
                  <p className="text-sm text-muted-foreground">
                    {language === "ar" ? "إجمالي الإشعارات" : "Total Notifications"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="glass-card border-0">
            <CardContent className="p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-warning/10">
                  <AlertTriangle className="h-7 w-7 text-warning" />
                </div>
                <div>
                  <p className="text-3xl font-bold">{unreadCount}</p>
                  <p className="text-sm text-muted-foreground">{language === "ar" ? "غير مقروء" : "Unread"}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </AnimatedContainer>

      {/* Filter */}
      <AnimatedContainer animation="fade-up" delay={150}>
        <Tabs value={filter} onValueChange={(v) => setFilter(v as "all" | "unread")} className="w-full">
          <TabsList className="h-12 p-1.5 rounded-xl bg-muted/50">
            <TabsTrigger value="all" className="rounded-lg gap-2">
              <Filter className="h-4 w-4" />
              {language === "ar" ? "الكل" : "All"}
            </TabsTrigger>
            <TabsTrigger value="unread" className="rounded-lg gap-2">
              <Bell className="h-4 w-4" />
              {language === "ar" ? "غير مقروء" : "Unread"}
              {unreadCount > 0 && (
                <Badge className="ms-1 h-5 w-5 p-0 justify-center bg-primary text-primary-foreground">
                  {unreadCount}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </AnimatedContainer>

      {/* Notifications List */}
      <AnimatedContainer animation="fade-up" delay={200}>
        <Card className="glass-card border-0 overflow-hidden">
          <CardContent className="p-0">
            {filteredNotifications.length === 0 ? (
              <div className="p-8">
                <EmptyState
                  icon={Bell}
                  title={language === "ar" ? "لا توجد إشعارات" : "No notifications"}
                  description={language === "ar" ? "ستظهر إشعاراتك هنا" : "Your notifications will appear here"}
                />
              </div>
            ) : (
              <div className="divide-y divide-border/50">
                {filteredNotifications.map((notification, index) => {
                  const config = notificationConfig[notification.type]
                  const Icon = config.icon

                  return (
                    <div
                      key={notification.id}
                      className={`group relative flex items-start gap-4 p-4 hover:bg-muted/30 transition-colors cursor-pointer ${
                        !notification.read ? "bg-primary/5" : ""
                      }`}
                      onClick={() => markAsRead(notification.id)}
                    >
                      {/* Unread Indicator */}
                      {!notification.read && (
                        <div className="absolute start-1.5 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-primary" />
                      )}

                      {/* Icon */}
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${config.bg} transition-transform group-hover:scale-110 duration-300`}
                      >
                        <Icon className={`h-6 w-6 ${config.color}`} />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4
                            className={`font-semibold ${!notification.read ? "text-foreground" : "text-muted-foreground"}`}
                          >
                            {language === "ar" ? notification.title.ar : notification.title.en}
                          </h4>
                          <span className="text-xs text-muted-foreground shrink-0">
                            {formatTime(notification.time)}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                          {language === "ar" ? notification.message.ar : notification.message.en}
                        </p>
                        {notification.actionUrl && (
                          <Link
                            href={notification.actionUrl}
                            className="inline-flex items-center text-sm text-primary hover:underline mt-2"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {language === "ar" ? "عرض التفاصيل" : "View details"}
                          </Link>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {!notification.read && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 rounded-lg"
                            onClick={(e) => {
                              e.stopPropagation()
                              markAsRead(notification.id)
                            }}
                          >
                            <CheckCircle2 className="h-4 w-4" />
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 rounded-lg text-destructive hover:text-destructive hover:bg-destructive/10"
                          onClick={(e) => {
                            e.stopPropagation()
                            deleteNotification(notification.id)
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </AnimatedContainer>
    </div>
  )
}
