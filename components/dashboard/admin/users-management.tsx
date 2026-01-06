"use client"

import { useState } from "react"
import { Search, Plus, MoreHorizontal, Mail, Phone, Shield, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { useLanguage } from "@/components/providers/language-provider"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface User {
  id: string
  name: string
  email: string
  phone?: string
  role: "admin" | "manager" | "player"
  status: "active" | "inactive"
  createdAt: Date
}

const mockAllUsers: User[] = [
  {
    id: "admin-1",
    name: "أحمد محمود",
    email: "admin@mal3aby.com",
    phone: "+201234567890",
    role: "admin",
    status: "active",
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "manager-1",
    name: "محمد علي",
    email: "manager@mal3aby.com",
    phone: "+201234567891",
    role: "manager",
    status: "active",
    createdAt: new Date("2024-02-01"),
  },
  {
    id: "manager-2",
    name: "خالد حسن",
    email: "manager2@mal3aby.com",
    phone: "+201234567892",
    role: "manager",
    status: "active",
    createdAt: new Date("2024-02-15"),
  },
  {
    id: "player-1",
    name: "يوسف أحمد",
    email: "player@mal3aby.com",
    phone: "+201234567893",
    role: "player",
    status: "active",
    createdAt: new Date("2024-03-01"),
  },
  {
    id: "player-2",
    name: "عمر سعيد",
    email: "player2@mal3aby.com",
    phone: "+201234567894",
    role: "player",
    status: "active",
    createdAt: new Date("2024-03-15"),
  },
  {
    id: "player-3",
    name: "كريم محمود",
    email: "player3@mal3aby.com",
    phone: "+201234567895",
    role: "player",
    status: "inactive",
    createdAt: new Date("2024-04-01"),
  },
]

const roleColors = {
  admin: "bg-primary/10 text-primary border-primary/20",
  manager: "bg-chart-2/10 text-chart-2 border-chart-2/20",
  player: "bg-chart-3/10 text-chart-3 border-chart-3/20",
}

const statusColors = {
  active: "bg-success/10 text-success border-success/20",
  inactive: "bg-muted text-muted-foreground border-muted",
}

export function UsersManagement() {
  const { language, t } = useLanguage()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRole, setSelectedRole] = useState<string>("all")
  const [createDialogOpen, setCreateDialogOpen] = useState(false)

  const filteredUsers = mockAllUsers.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRole = selectedRole === "all" || user.role === selectedRole
    return matchesSearch && matchesRole
  })

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat(language === "ar" ? "ar-EG" : "en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(date)
  }

  const getRoleLabel = (role: string) => {
    const labels: Record<string, { ar: string; en: string }> = {
      admin: { ar: "مدير النظام", en: "Admin" },
      manager: { ar: "مدير ملعب", en: "Manager" },
      player: { ar: "لاعب", en: "Player" },
    }
    return labels[role]?.[language] || role
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground md:text-3xl">{t("dashboard.userManagement")}</h1>
          <p className="mt-1 text-muted-foreground">
            {language === "ar" ? "إدارة جميع مستخدمي المنصة" : "Manage all platform users"}
          </p>
        </div>
        <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="me-2 h-4 w-4" />
              {language === "ar" ? "إضافة مدير" : "Add Manager"}
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>{language === "ar" ? "إضافة مدير جديد" : "Add New Manager"}</DialogTitle>
              <DialogDescription>
                {language === "ar"
                  ? "أدخل بيانات المدير الجديد لإضافته إلى المنصة"
                  : "Enter the new manager's details to add them to the platform"}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">{t("auth.name")}</Label>
                <Input id="name" placeholder={language === "ar" ? "الاسم الكامل" : "Full Name"} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">{t("auth.email")}</Label>
                <Input id="email" type="email" placeholder="email@example.com" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone">{t("auth.phone")}</Label>
                <Input id="phone" type="tel" placeholder="+20 123 456 7890" dir="ltr" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" className="bg-transparent" onClick={() => setCreateDialogOpen(false)}>
                {t("common.cancel")}
              </Button>
              <Button onClick={() => setCreateDialogOpen(false)}>{t("common.add")}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-border/50">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{mockAllUsers.filter((u) => u.role === "admin").length}</p>
              <p className="text-sm text-muted-foreground">{getRoleLabel("admin")}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-chart-2/10">
              <Shield className="h-6 w-6 text-chart-2" />
            </div>
            <div>
              <p className="text-2xl font-bold">{mockAllUsers.filter((u) => u.role === "manager").length}</p>
              <p className="text-sm text-muted-foreground">{getRoleLabel("manager")}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-chart-3/10">
              <Shield className="h-6 w-6 text-chart-3" />
            </div>
            <div>
              <p className="text-2xl font-bold">{mockAllUsers.filter((u) => u.role === "player").length}</p>
              <p className="text-sm text-muted-foreground">{getRoleLabel("player")}</p>
            </div>
          </CardContent>
        </Card>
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
          <Tabs value={selectedRole} onValueChange={setSelectedRole} className="w-full sm:w-auto">
            <TabsList className="grid w-full grid-cols-4 sm:w-auto">
              <TabsTrigger value="all">{t("common.all")}</TabsTrigger>
              <TabsTrigger value="admin">{language === "ar" ? "مدراء" : "Admins"}</TabsTrigger>
              <TabsTrigger value="manager">{language === "ar" ? "ملاعب" : "Managers"}</TabsTrigger>
              <TabsTrigger value="player">{language === "ar" ? "لاعبين" : "Players"}</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardContent>
      </Card>

      {/* Users List */}
      <Card className="border-border/50">
        <CardContent className="p-0">
          <div className="divide-y divide-border">
            {filteredUsers.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <p className="text-muted-foreground">{t("common.noResults")}</p>
              </div>
            ) : (
              filteredUsers.map((user) => {
                const initials = user.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)

                return (
                  <div key={user.id} className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-primary/10 text-primary">{initials}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-foreground">{user.name}</p>
                        <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Mail className="h-3.5 w-3.5" />
                            {user.email}
                          </span>
                          {user.phone && (
                            <span className="flex items-center gap-1" dir="ltr">
                              <Phone className="h-3.5 w-3.5" />
                              {user.phone}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="hidden flex-col items-end gap-1 sm:flex">
                        <Badge variant="outline" className={roleColors[user.role]}>
                          {getRoleLabel(user.role)}
                        </Badge>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          {formatDate(user.createdAt)}
                        </span>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>{t("common.actions")}</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>{t("common.view")}</DropdownMenuItem>
                          <DropdownMenuItem>{t("common.edit")}</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive">{t("common.delete")}</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
