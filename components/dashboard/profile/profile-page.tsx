"use client"

import { useState } from "react"
import {
  User,
  Mail,
  Phone,
  MapPin,
  Camera,
  Shield,
  Bell,
  Palette,
  Globe,
  Save,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/components/providers/language-provider"
import { useAuth } from "@/components/providers/auth-provider"
import { AnimatedContainer } from "@/components/ui/animated-container"
import { PageHeader } from "@/components/ui/page-header"
import { toast } from "sonner"

export function ProfilePage() {
  const { language, t } = useLanguage()
  const { user } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const [profileData, setProfileData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "+20 123 456 7890",
    city: language === "ar" ? "القاهرة" : "Cairo",
    bio: language === "ar" ? "لاعب بادل متحمس" : "Passionate padel player",
  })

  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    smsNotifications: false,
    marketingEmails: false,
    bookingReminders: true,
    promotionalOffers: true,
  })

  const handleSaveProfile = async () => {
    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSaving(false)
    toast.success(language === "ar" ? "تم حفظ البيانات بنجاح" : "Profile updated successfully")
  }

  const getRoleBadge = () => {
    const roles = {
      admin: { ar: "مدير النظام", en: "Admin", color: "bg-purple-500/10 text-purple-500" },
      manager: { ar: "مدير ملاعب", en: "Manager", color: "bg-blue-500/10 text-blue-500" },
      player: { ar: "لاعب", en: "Player", color: "bg-primary/10 text-primary" },
    }
    const role = roles[user?.role as keyof typeof roles] || roles.player
    return <Badge className={`${role.color} border-0`}>{language === "ar" ? role.ar : role.en}</Badge>
  }

  return (
    <div className="space-y-6">
      <AnimatedContainer animation="fade-up">
        <PageHeader
          title={language === "ar" ? "الملف الشخصي" : "Profile"}
          description={
            language === "ar" ? "إدارة معلومات حسابك وتفضيلاتك" : "Manage your account information and preferences"
          }
        />
      </AnimatedContainer>

      <Tabs defaultValue="profile" className="space-y-6">
        <AnimatedContainer animation="fade-up" delay={100}>
          <TabsList className="grid w-full grid-cols-3 h-14 p-1.5 rounded-2xl bg-muted/50">
            <TabsTrigger value="profile" className="rounded-xl gap-2 data-[state=active]:shadow-lg">
              <User className="h-4 w-4" />
              {language === "ar" ? "البيانات" : "Profile"}
            </TabsTrigger>
            <TabsTrigger value="security" className="rounded-xl gap-2 data-[state=active]:shadow-lg">
              <Shield className="h-4 w-4" />
              {language === "ar" ? "الأمان" : "Security"}
            </TabsTrigger>
            <TabsTrigger value="preferences" className="rounded-xl gap-2 data-[state=active]:shadow-lg">
              <Bell className="h-4 w-4" />
              {language === "ar" ? "التفضيلات" : "Preferences"}
            </TabsTrigger>
          </TabsList>
        </AnimatedContainer>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          {/* Profile Card */}
          <AnimatedContainer animation="fade-up" delay={150}>
            <Card className="glass-card border-0 overflow-hidden">
              <div className="h-32 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent" />
              <CardContent className="relative px-6 pb-6">
                <div className="flex flex-col sm:flex-row gap-6 -mt-16">
                  {/* Avatar */}
                  <div className="relative">
                    <Avatar className="h-32 w-32 border-4 border-background shadow-xl">
                      <AvatarImage src={user?.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="text-3xl bg-primary text-primary-foreground">
                        {user?.name?.charAt(0) || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <button className="absolute bottom-2 end-2 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 transition-colors">
                      <Camera className="h-5 w-5" />
                    </button>
                  </div>

                  {/* User Info */}
                  <div className="flex-1 pt-4 sm:pt-8">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-2xl font-bold">{user?.name}</h2>
                      {getRoleBadge()}
                      <Badge variant="outline" className="gap-1 bg-success/10 text-success border-success/20">
                        <CheckCircle2 className="h-3 w-3" />
                        {language === "ar" ? "موثق" : "Verified"}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground mt-1">{user?.email}</p>
                    <p className="text-sm text-muted-foreground mt-2">
                      {language === "ar" ? "عضو منذ يناير 2024" : "Member since January 2024"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </AnimatedContainer>

          {/* Profile Form */}
          <AnimatedContainer animation="fade-up" delay={200}>
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="text-lg">
                  {language === "ar" ? "المعلومات الشخصية" : "Personal Information"}
                </CardTitle>
                <CardDescription>
                  {language === "ar" ? "قم بتحديث معلوماتك الشخصية" : "Update your personal information"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <User className="h-4 w-4 text-primary" />
                      {language === "ar" ? "الاسم الكامل" : "Full Name"}
                    </Label>
                    <Input
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      className="h-12 rounded-xl bg-muted/50 border-border/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-primary" />
                      {language === "ar" ? "البريد الإلكتروني" : "Email"}
                    </Label>
                    <Input
                      type="email"
                      value={profileData.email}
                      onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                      className="h-12 rounded-xl bg-muted/50 border-border/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-primary" />
                      {language === "ar" ? "رقم الهاتف" : "Phone Number"}
                    </Label>
                    <Input
                      value={profileData.phone}
                      onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                      className="h-12 rounded-xl bg-muted/50 border-border/50"
                      dir="ltr"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      {language === "ar" ? "المدينة" : "City"}
                    </Label>
                    <Input
                      value={profileData.city}
                      onChange={(e) => setProfileData({ ...profileData, city: e.target.value })}
                      className="h-12 rounded-xl bg-muted/50 border-border/50"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <Button onClick={handleSaveProfile} disabled={isSaving} className="rounded-xl gap-2 px-6">
                    <Save className="h-4 w-4" />
                    {isSaving ? (language === "ar" ? "جاري الحفظ..." : "Saving...") : t("common.save")}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </AnimatedContainer>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-6">
          <AnimatedContainer animation="fade-up" delay={150}>
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Lock className="h-5 w-5 text-primary" />
                  {language === "ar" ? "تغيير كلمة المرور" : "Change Password"}
                </CardTitle>
                <CardDescription>
                  {language === "ar" ? "تأكد من استخدام كلمة مرور قوية" : "Make sure to use a strong password"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>{language === "ar" ? "كلمة المرور الحالية" : "Current Password"}</Label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      className="h-12 rounded-xl bg-muted/50 border-border/50 pe-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute end-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>{language === "ar" ? "كلمة المرور الجديدة" : "New Password"}</Label>
                  <Input type="password" className="h-12 rounded-xl bg-muted/50 border-border/50" />
                </div>
                <div className="space-y-2">
                  <Label>{language === "ar" ? "تأكيد كلمة المرور" : "Confirm Password"}</Label>
                  <Input type="password" className="h-12 rounded-xl bg-muted/50 border-border/50" />
                </div>
                <div className="flex justify-end pt-4">
                  <Button className="rounded-xl gap-2">
                    <Lock className="h-4 w-4" />
                    {language === "ar" ? "تحديث كلمة المرور" : "Update Password"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </AnimatedContainer>

          <AnimatedContainer animation="fade-up" delay={200}>
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  {language === "ar" ? "المصادقة الثنائية" : "Two-Factor Authentication"}
                </CardTitle>
                <CardDescription>
                  {language === "ar"
                    ? "أضف طبقة حماية إضافية لحسابك"
                    : "Add an extra layer of security to your account"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{language === "ar" ? "تفعيل المصادقة الثنائية" : "Enable 2FA"}</p>
                    <p className="text-sm text-muted-foreground">
                      {language === "ar"
                        ? "استخدم تطبيق المصادقة للحصول على رموز"
                        : "Use an authenticator app for codes"}
                    </p>
                  </div>
                  <Switch />
                </div>
              </CardContent>
            </Card>
          </AnimatedContainer>
        </TabsContent>

        {/* Preferences Tab */}
        <TabsContent value="preferences" className="space-y-6">
          <AnimatedContainer animation="fade-up" delay={150}>
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Bell className="h-5 w-5 text-primary" />
                  {language === "ar" ? "إعدادات الإشعارات" : "Notification Settings"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  {
                    key: "emailNotifications",
                    title: language === "ar" ? "إشعارات البريد" : "Email Notifications",
                    desc: language === "ar" ? "تلقي تحديثات عبر البريد" : "Receive updates via email",
                  },
                  {
                    key: "smsNotifications",
                    title: language === "ar" ? "إشعارات SMS" : "SMS Notifications",
                    desc: language === "ar" ? "تلقي رسائل نصية" : "Receive text messages",
                  },
                  {
                    key: "bookingReminders",
                    title: language === "ar" ? "تذكيرات الحجز" : "Booking Reminders",
                    desc: language === "ar" ? "تذكير قبل موعد الحجز" : "Reminders before your bookings",
                  },
                  {
                    key: "promotionalOffers",
                    title: language === "ar" ? "العروض الترويجية" : "Promotional Offers",
                    desc: language === "ar" ? "عروض وخصومات حصرية" : "Exclusive deals and discounts",
                  },
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between py-2">
                    <div>
                      <p className="font-medium">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                    <Switch
                      checked={preferences[item.key as keyof typeof preferences]}
                      onCheckedChange={(checked) => setPreferences({ ...preferences, [item.key]: checked })}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </AnimatedContainer>

          <AnimatedContainer animation="fade-up" delay={200}>
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Palette className="h-5 w-5 text-primary" />
                  {language === "ar" ? "المظهر واللغة" : "Appearance & Language"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Globe className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{language === "ar" ? "اللغة" : "Language"}</p>
                      <p className="text-sm text-muted-foreground">{language === "ar" ? "العربية" : "English"}</p>
                    </div>
                  </div>
                  <Button variant="outline" className="rounded-xl bg-transparent">
                    {language === "ar" ? "تغيير" : "Change"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </AnimatedContainer>
        </TabsContent>
      </Tabs>
    </div>
  )
}
