"use client"

import { useState } from "react"
import {
  Plus,
  Search,
  MoreHorizontal,
  MapPin,
  Star,
  Clock,
  Edit,
  Trash2,
  Eye,
  Settings,
  CalendarDays,
  Building2,
  AlertCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useLanguage } from "@/components/providers/language-provider"
import { useAuth } from "@/components/providers/auth-provider"
import { mockCourts, sportTypes, cities } from "@/lib/mock-data"
import { PageHeader } from "@/components/ui/page-header"
import { StatusBadge } from "@/components/ui/status-badge"
import { AnimatedContainer } from "@/components/ui/animated-container"
import { EmptyState } from "@/components/ui/empty-state"
import { toast } from "sonner"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface CourtFormData {
  name: string
  nameEn: string
  city: string
  sportType: string
  location: string
  locationEn: string
  peakPrice: number
  offPeakPrice: number
  description: string
  descriptionEn: string
}

export function ManagerCourtsPage() {
  const { language, t } = useLanguage()
  const { user } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [selectedCourt, setSelectedCourt] = useState<string | null>(null)
  const [formData, setFormData] = useState<CourtFormData>({
    name: "",
    nameEn: "",
    city: "",
    sportType: "",
    location: "",
    locationEn: "",
    peakPrice: 0,
    offPeakPrice: 0,
    description: "",
    descriptionEn: "",
  })
  const [createdCourts, setCreatedCourts] = useState<CourtFormData[]>([])

  const managerCourts = mockCourts.filter((c) => c.managerId === user?.id || c.managerId === "manager-1")
  const courtsLimit = user?.subscription?.courtsLimit || 3
  const canAddMore = managerCourts.length + createdCourts.length < courtsLimit

  const filteredCourts = [...managerCourts].filter((court) => {
    const name = language === "ar" ? court.name : court.nameEn
    return name.toLowerCase().includes(searchQuery.toLowerCase())
  })

  const handleCreateCourt = () => {
    if (!formData.name || !formData.nameEn || !formData.city || !formData.sportType) {
      toast.error(language === "ar" ? "الرجاء ملء جميع الحقول المطلوبة" : "Please fill all required fields")
      return
    }

    if (formData.peakPrice <= 0 || formData.offPeakPrice <= 0) {
      toast.error(language === "ar" ? "الأسعار يجب أن تكون أكبر من 0" : "Prices must be greater than 0")
      return
    }

    setCreatedCourts([...createdCourts, formData])
    setFormData({
      name: "",
      nameEn: "",
      city: "",
      sportType: "",
      location: "",
      locationEn: "",
      peakPrice: 0,
      offPeakPrice: 0,
      description: "",
      descriptionEn: "",
    })
    setCreateDialogOpen(false)
    toast.success(language === "ar" ? "تم إضافة الملعب بنجاح" : "Court added successfully")
  }

  const handleDeleteCourt = (courtId: string) => {
    // Remove from created courts if exists
    setCreatedCourts(createdCourts.filter((_, i) => i !== Number.parseInt(courtId)))
    setDeleteDialogOpen(false)
    setSelectedCourt(null)
    toast.success(language === "ar" ? "تم حذف الملعب" : "Court deleted")
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("dashboard.myCourts")}
        description={language === "ar" ? "إدارة ملاعبك وإعداداتها" : "Manage your courts and their settings"}
        breadcrumbs={[{ label: t("dashboard.title"), href: "/dashboard/manager" }, { label: t("dashboard.myCourts") }]}
        actions={
          <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="rounded-xl shadow-glow" disabled={!canAddMore}>
                <Plus className="me-2 h-4 w-4" />
                {t("courts.addCourt")}
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl rounded-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{t("courts.addCourt")}</DialogTitle>
                <DialogDescription>
                  {language === "ar" ? "أدخل بيانات الملعب الجديد" : "Enter the new court details"}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                {/* Arabic Name */}
                <div className="grid gap-2">
                  <Label htmlFor="courtName">{t("courts.name")} (العربية)</Label>
                  <Input
                    id="courtName"
                    placeholder={language === "ar" ? "اسم الملعب" : "Court Name"}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="rounded-xl"
                  />
                </div>

                {/* English Name */}
                <div className="grid gap-2">
                  <Label htmlFor="courtNameEn">{t("courts.name")} (English)</Label>
                  <Input
                    id="courtNameEn"
                    placeholder="Court Name"
                    value={formData.nameEn}
                    onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                    className="rounded-xl"
                    dir="ltr"
                  />
                </div>

                {/* City and Sport Type */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label>{t("courts.city")}</Label>
                    <Select value={formData.city} onValueChange={(value) => setFormData({ ...formData, city: value })}>
                      <SelectTrigger className="rounded-xl">
                        <SelectValue placeholder={language === "ar" ? "اختر المدينة" : "Select City"} />
                      </SelectTrigger>
                      <SelectContent>
                        {cities.map((city, index) => (
                          <SelectItem key={index} value={city.en}>
                            {language === "ar" ? city.ar : city.en}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label>{t("courts.sportType")}</Label>
                    <Select
                      value={formData.sportType}
                      onValueChange={(value) => setFormData({ ...formData, sportType: value })}
                    >
                      <SelectTrigger className="rounded-xl">
                        <SelectValue placeholder={language === "ar" ? "نوع الرياضة" : "Sport Type"} />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(sportTypes).map(([key, value]) => (
                          <SelectItem key={key} value={key}>
                            {language === "ar" ? value.ar : value.en}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Location Arabic and English */}
                <div className="grid gap-2">
                  <Label htmlFor="location">{t("courts.location")} (العربية)</Label>
                  <Input
                    id="location"
                    placeholder={language === "ar" ? "العنوان التفصيلي" : "Detailed Address"}
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="rounded-xl"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="locationEn">{t("courts.location")} (English)</Label>
                  <Input
                    id="locationEn"
                    placeholder="Detailed Address"
                    value={formData.locationEn}
                    onChange={(e) => setFormData({ ...formData, locationEn: e.target.value })}
                    className="rounded-xl"
                    dir="ltr"
                  />
                </div>

                {/* Pricing */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="peakPrice">
                      {t("courts.peakHours")} ({t("payments.egp")})
                    </Label>
                    <Input
                      id="peakPrice"
                      type="number"
                      placeholder="350"
                      value={formData.peakPrice || ""}
                      onChange={(e) => setFormData({ ...formData, peakPrice: Number.parseInt(e.target.value) || 0 })}
                      className="rounded-xl"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="offPeakPrice">
                      {t("courts.offPeakHours")} ({t("payments.egp")})
                    </Label>
                    <Input
                      id="offPeakPrice"
                      type="number"
                      placeholder="200"
                      value={formData.offPeakPrice || ""}
                      onChange={(e) => setFormData({ ...formData, offPeakPrice: Number.parseInt(e.target.value) || 0 })}
                      className="rounded-xl"
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="grid gap-2">
                  <Label htmlFor="description">{language === "ar" ? "الوصف" : "Description"} (العربية)</Label>
                  <textarea
                    id="description"
                    placeholder={language === "ar" ? "اخبرنا عن الملعب" : "Tell us about the court"}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="h-20 px-3 py-2 rounded-xl border border-border/50 bg-muted/50 text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="descriptionEn">{language === "ar" ? "الوصف" : "Description"} (English)</Label>
                  <textarea
                    id="descriptionEn"
                    placeholder="Tell us about the court"
                    value={formData.descriptionEn}
                    onChange={(e) => setFormData({ ...formData, descriptionEn: e.target.value })}
                    className="h-20 px-3 py-2 rounded-xl border border-border/50 bg-muted/50 text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                    dir="ltr"
                  />
                </div>
              </div>
              <DialogFooter className="gap-2">
                <Button
                  variant="outline"
                  className="rounded-xl bg-transparent"
                  onClick={() => setCreateDialogOpen(false)}
                >
                  {t("common.cancel")}
                </Button>
                <Button className="rounded-xl" onClick={handleCreateCourt}>
                  {t("common.add")}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      {managerCourts.length + createdCourts.length >= courtsLimit && (
        <Alert className="border-warning/50 bg-warning/5">
          <AlertCircle className="h-4 w-4 text-warning" />
          <AlertDescription className="text-warning">
            {language === "ar"
              ? `لقد وصلت إلى حد الملاعب (${courtsLimit}) في خطتك. يمكنك الترقية للحصول على المزيد.`
              : `You have reached the court limit (${courtsLimit}) in your plan. Upgrade to add more.`}
          </AlertDescription>
        </Alert>
      )}

      {/* Search */}
      <AnimatedContainer animation="slide-up" delay={100}>
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder={t("common.search")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-10 rounded-xl ps-10"
              />
            </div>
          </CardContent>
        </Card>
      </AnimatedContainer>

      {/* Courts Grid */}
      {filteredCourts.length === 0 && createdCourts.length === 0 ? (
        <EmptyState
          icon={Building2}
          title={language === "ar" ? "لا توجد ملاعب" : "No courts found"}
          description={language === "ar" ? "أضف ملعبك الأول للبدء" : "Add your first court to get started"}
          action={{
            label: t("courts.addCourt"),
            onClick: () => setCreateDialogOpen(true),
          }}
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {filteredCourts.map((court, index) => (
            <AnimatedContainer key={court.id} animation="scale-in" delay={index * 50}>
              <Card className="group overflow-hidden border-border/50 transition-all duration-300 hover-lift">
                <div className="relative aspect-video bg-muted overflow-hidden">
                  <img
                    src={court.images[0] || "/placeholder.svg"}
                    alt={language === "ar" ? court.name : court.nameEn}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute start-3 top-3">
                    <StatusBadge
                      variant={court.status === "active" ? "success" : "default"}
                      dot
                      pulse={court.status === "active"}
                    >
                      {court.status === "active"
                        ? language === "ar"
                          ? "نشط"
                          : "Active"
                        : language === "ar"
                          ? "غير نشط"
                          : "Inactive"}
                    </StatusBadge>
                  </div>
                  <div className="absolute end-3 top-3">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="secondary"
                          size="icon"
                          className="h-8 w-8 rounded-lg bg-background/80 backdrop-blur-sm"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="rounded-xl">
                        <DropdownMenuLabel>{t("common.actions")}</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="rounded-lg">
                          <Eye className="me-2 h-4 w-4" />
                          {t("common.view")}
                        </DropdownMenuItem>
                        <DropdownMenuItem className="rounded-lg">
                          <Edit className="me-2 h-4 w-4" />
                          {t("common.edit")}
                        </DropdownMenuItem>
                        <DropdownMenuItem className="rounded-lg">
                          <CalendarDays className="me-2 h-4 w-4" />
                          {t("courts.schedule")}
                        </DropdownMenuItem>
                        <DropdownMenuItem className="rounded-lg">
                          <Settings className="me-2 h-4 w-4" />
                          {t("courts.pricing")}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="rounded-lg text-destructive focus:text-destructive"
                          onClick={() => {
                            setSelectedCourt(court.id)
                            setDeleteDialogOpen(true)
                          }}
                        >
                          <Trash2 className="me-2 h-4 w-4" />
                          {t("common.delete")}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <div className="absolute bottom-3 start-3 end-3">
                    <h3 className="font-semibold text-white text-lg truncate">
                      {language === "ar" ? court.name : court.nameEn}
                    </h3>
                    <div className="flex items-center gap-1.5 text-sm text-white/80 mt-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {language === "ar" ? court.location : court.locationEn}
                    </div>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge variant="primary">
                      {language === "ar" ? sportTypes[court.sportType].ar : sportTypes[court.sportType].en}
                    </StatusBadge>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      {court.schedule[0]?.openTime} - {court.schedule[0]?.closeTime}
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-4 border-t border-border pt-4">
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 text-lg font-bold text-foreground">
                        <Star className="h-4 w-4 fill-primary text-primary" />
                        {court.rating}
                      </div>
                      <p className="text-xs text-muted-foreground">{language === "ar" ? "التقييم" : "Rating"}</p>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-foreground">{court.totalBookings}</div>
                      <p className="text-xs text-muted-foreground">{language === "ar" ? "حجز" : "Bookings"}</p>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-primary">
                        {court.offPeakPrice}
                        <span className="text-xs font-normal text-muted-foreground"> {t("payments.egp")}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{t("courts.perHour")}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedContainer>
          ))}
        </div>
      )}

      {/* Delete Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="rounded-2xl">
          <DialogHeader>
            <DialogTitle>{language === "ar" ? "تأكيد الحذف" : "Confirm Delete"}</DialogTitle>
            <DialogDescription>
              {language === "ar"
                ? "هل أنت متأكد من حذف هذا الملعب؟ لا يمكن التراجع عن هذا الإجراء."
                : "Are you sure you want to delete this court? This action cannot be undone."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button variant="outline" className="rounded-xl bg-transparent" onClick={() => setDeleteDialogOpen(false)}>
              {t("common.cancel")}
            </Button>
            <Button
              variant="destructive"
              className="rounded-xl"
              onClick={() => selectedCourt && handleDeleteCourt(selectedCourt)}
            >
              {t("common.delete")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
