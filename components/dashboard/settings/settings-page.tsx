"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import {
  Bell,
  Globe,
  Lock,
  Moon,
  Sun,
  User,
  Shield,
  Smartphone,
  Palette,
  Eye,
  EyeOff,
  Trash2,
  AlertTriangle,
  Check,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useLanguage } from "@/components/providers/language-provider"
import { useAuth } from "@/components/providers/auth-provider"
import { AnimatedContainer } from "@/components/ui/animated-container"
import { PageHeader } from "@/components/ui/page-header"
import { toast } from "sonner"

export function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const { language, setLanguage, t } = useLanguage()
  const { user } = useAuth()
  const [showPassword, setShowPassword] = React.useState(false)
  const [isSaving, setIsSaving] = React.useState(false)

  const [notifications, setNotifications] = React.useState({
    email: true,
    push: true,
    sms: false,
    bookingReminders: true,
    promotions: false,
  })

  const handleSaveProfile = async () => {
    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSaving(false)
    toast.success(language === "ar" ? "تم حفظ الملف الشخصي" : "Profile saved successfully")
  }

  const handleSavePassword = async () => {
    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSaving(false)
    toast.success(language === "ar" ? "تم تغيير كلمة المرور" : "Password changed successfully")
  }

  const themeOptions = [
    { value: "light", icon: Sun, label: { ar: "فاتح", en: "Light" } },
    { value: "dark", icon: Moon, label: { ar: "داكن", en: "Dark" } },
    { value: "system", icon: Smartphone, label: { ar: "النظام", en: "System" } },
  ]

  return (
    <div className="space-y-6">
      <AnimatedContainer animation="fade-up">
        <PageHeader
          title={language === "ar" ? "الإعدادات" : "Settings"}
          description={
            language === "ar" ? "إدارة إعدادات حسابك وتفضيلاتك" : "Manage your account settings and preferences"
          }
        />
      </AnimatedContainer>

      <Tabs defaultValue="profile" className="space-y-6">
        <AnimatedContainer animation="fade-up" delay={100}>
          <TabsList className="grid w-full grid-cols-4 h-14 p-1.5 rounded-2xl bg-muted/50">
            <TabsTrigger value="profile" className="rounded-xl gap-2 data-[state=active]:shadow-lg">
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">{language === "ar" ? "الملف" : "Profile"}</span>
            </TabsTrigger>
            <TabsTrigger value="appearance" className="rounded-xl gap-2 data-[state=active]:shadow-lg">
              <Palette className="h-4 w-4" />
              <span className="hidden sm:inline">{language === "ar" ? "المظهر" : "Theme"}</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="rounded-xl gap-2 data-[state=active]:shadow-lg">
              <Bell className="h-4 w-4" />
              <span className="hidden sm:inline">{language === "ar" ? "الإشعارات" : "Alerts"}</span>
            </TabsTrigger>
            <TabsTrigger value="security" className="rounded-xl gap-2 data-[state=active]:shadow-lg">
              <Lock className="h-4 w-4" />
              <span className="hidden sm:inline">{language === "ar" ? "الأمان" : "Security"}</span>
            </TabsTrigger>
          </TabsList>
        </AnimatedContainer>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <AnimatedContainer animation="fade-up" delay={150}>
            <Card className="glass-card border-0 overflow-hidden">
              <div className="h-24 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent" />
              <CardContent className="relative px-6 pb-6">
                <div className="flex flex-col sm:flex-row gap-6 -mt-12">
                  <div className="relative">
                    <Avatar className="h-24 w-24 border-4 border-background shadow-xl">
                      <AvatarImage src={user?.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
                        {user?.name?.charAt(0) || "U"}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="flex-1 pt-4 sm:pt-6">
                    <h3 className="text-xl font-bold">{user?.name}</h3>
                    <p className="text-muted-foreground">{user?.email}</p>
                    <Button variant="outline" size="sm" className="mt-3 rounded-xl bg-transparent">
                      {language === "ar" ? "تغيير الصورة" : "Change Photo"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </AnimatedContainer>

          <AnimatedContainer animation="fade-up" delay={200}>
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="text-lg">{language === "ar" ? "الملف الشخصي" : "Profile Information"}</CardTitle>
                <CardDescription>
                  {language === "ar" ? "قم بتحديث معلومات ملفك الشخصي" : "Update your personal information"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <User className="h-4 w-4 text-primary" />
                      {language === "ar" ? "الاسم الكامل" : "Full Name"}
                    </Label>
                    <Input defaultValue={user?.name} className="h-12 rounded-xl bg-muted/50 border-border/50" />
                  </div>
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-primary" />
                      {language === "ar" ? "البريد الإلكتروني" : "Email"}
                    </Label>
                    <Input
                      type="email"
                      defaultValue={user?.email}
                      className="h-12 rounded-xl bg-muted/50 border-border/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>{language === "ar" ? "رقم الهاتف" : "Phone Number"}</Label>
                    <Input
                      defaultValue="+20 123 456 7890"
                      dir="ltr"
                      className="h-12 rounded-xl bg-muted/50 border-border/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>{language === "ar" ? "المدينة" : "City"}</Label>
                    <Select defaultValue="cairo">
                      <SelectTrigger className="h-12 rounded-xl bg-muted/50 border-border/50">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cairo">{language === "ar" ? "القاهرة" : "Cairo"}</SelectItem>
                        <SelectItem value="alexandria">{language === "ar" ? "الإسكندرية" : "Alexandria"}</SelectItem>
                        <SelectItem value="giza">{language === "ar" ? "الجيزة" : "Giza"}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <Button onClick={handleSaveProfile} disabled={isSaving} className="rounded-xl gap-2 px-6">
                    {isSaving ? (
                      <span className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
                    ) : (
                      <Check className="h-4 w-4" />
                    )}
                    {isSaving
                      ? language === "ar"
                        ? "جاري الحفظ..."
                        : "Saving..."
                      : language === "ar"
                        ? "حفظ التغييرات"
                        : "Save Changes"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </AnimatedContainer>
        </TabsContent>

        {/* Appearance Tab */}
        <TabsContent value="appearance" className="space-y-6">
          <AnimatedContainer animation="fade-up" delay={150}>
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Palette className="h-5 w-5 text-primary" />
                  {language === "ar" ? "السمة" : "Theme"}
                </CardTitle>
                <CardDescription>
                  {language === "ar" ? "اختر المظهر المناسب لك" : "Choose your preferred appearance"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  {themeOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setTheme(option.value)}
                      className={`relative flex flex-col items-center gap-3 p-6 rounded-2xl border-2 transition-all duration-300 ${
                        theme === option.value
                          ? "border-primary bg-primary/10 shadow-lg shadow-primary/20"
                          : "border-border/50 hover:border-primary/50 hover:bg-muted/30"
                      }`}
                    >
                      {theme === option.value && (
                        <div className="absolute top-3 end-3 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                          <Check className="h-4 w-4" />
                        </div>
                      )}
                      <option.icon
                        className={`h-8 w-8 ${theme === option.value ? "text-primary" : "text-muted-foreground"}`}
                      />
                      <span className={`font-medium ${theme === option.value ? "text-primary" : ""}`}>
                        {language === "ar" ? option.label.ar : option.label.en}
                      </span>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </AnimatedContainer>

          <AnimatedContainer animation="fade-up" delay={200}>
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Globe className="h-5 w-5 text-primary" />
                  {language === "ar" ? "اللغة" : "Language"}
                </CardTitle>
                <CardDescription>
                  {language === "ar" ? "اختر لغة الواجهة" : "Choose interface language"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 max-w-md">
                  {[
                    { value: "ar", label: "العربية", flag: "🇪🇬" },
                    { value: "en", label: "English", flag: "🇺🇸" },
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setLanguage(option.value as "ar" | "en")}
                      className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-300 ${
                        language === option.value
                          ? "border-primary bg-primary/10 shadow-lg shadow-primary/20"
                          : "border-border/50 hover:border-primary/50 hover:bg-muted/30"
                      }`}
                    >
                      <span className="text-2xl">{option.flag}</span>
                      <span className={`font-medium ${language === option.value ? "text-primary" : ""}`}>
                        {option.label}
                      </span>
                      {language === option.value && <Check className="h-5 w-5 text-primary ms-auto" />}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </AnimatedContainer>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <AnimatedContainer animation="fade-up" delay={150}>
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Bell className="h-5 w-5 text-primary" />
                  {language === "ar" ? "الإشعارات" : "Notifications"}
                </CardTitle>
                <CardDescription>
                  {language === "ar" ? "تحكم في طريقة استلام الإشعارات" : "Control how you receive notifications"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-1">
                {[
                  {
                    key: "email",
                    title: { ar: "إشعارات البريد", en: "Email Notifications" },
                    desc: { ar: "استلام الإشعارات عبر البريد", en: "Receive notifications via email" },
                  },
                  {
                    key: "push",
                    title: { ar: "إشعارات الدفع", en: "Push Notifications" },
                    desc: { ar: "استلام إشعارات فورية", en: "Receive real-time push notifications" },
                  },
                  {
                    key: "sms",
                    title: { ar: "رسائل SMS", en: "SMS Messages" },
                    desc: { ar: "استلام رسائل نصية", en: "Receive text message notifications" },
                  },
                  {
                    key: "bookingReminders",
                    title: { ar: "تذكيرات الحجز", en: "Booking Reminders" },
                    desc: { ar: "تذكير قبل موعد الحجز", en: "Get reminded before your booking" },
                  },
                  {
                    key: "promotions",
                    title: { ar: "العروض الترويجية", en: "Promotional Offers" },
                    desc: { ar: "استلام العروض والخصومات", en: "Receive deals and promotions" },
                  },
                ].map((item, index) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between py-4 border-b border-border/50 last:border-0"
                  >
                    <div className="space-y-0.5">
                      <p className="font-medium">{language === "ar" ? item.title.ar : item.title.en}</p>
                      <p className="text-sm text-muted-foreground">{language === "ar" ? item.desc.ar : item.desc.en}</p>
                    </div>
                    <Switch
                      checked={notifications[item.key as keyof typeof notifications]}
                      onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, [item.key]: checked }))}
                    />
                  </div>
                ))}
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
                  <Button onClick={handleSavePassword} className="rounded-xl gap-2">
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
                  {language === "ar" ? "أضف طبقة أمان إضافية لحسابك" : "Add an extra layer of security to your account"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <p className="font-medium">{language === "ar" ? "تمكين المصادقة الثنائية" : "Enable 2FA"}</p>
                    <p className="text-sm text-muted-foreground">
                      {language === "ar"
                        ? "استخدم تطبيق المصادقة للحماية الإضافية"
                        : "Use an authenticator app for extra protection"}
                    </p>
                  </div>
                  <Button variant="outline" className="rounded-xl bg-transparent">
                    {language === "ar" ? "إعداد" : "Setup"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </AnimatedContainer>

          <AnimatedContainer animation="fade-up" delay={250}>
            <Card className="border-destructive/50 bg-destructive/5">
              <CardHeader>
                <CardTitle className="text-lg text-destructive flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  {language === "ar" ? "منطقة الخطر" : "Danger Zone"}
                </CardTitle>
                <CardDescription>
                  {language === "ar" ? "إجراءات لا يمكن التراجع عنها" : "Irreversible actions"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" className="rounded-xl gap-2">
                      <Trash2 className="h-4 w-4" />
                      {language === "ar" ? "حذف الحساب" : "Delete Account"}
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent className="rounded-2xl">
                    <AlertDialogHeader>
                      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
                        <AlertTriangle className="h-8 w-8 text-destructive" />
                      </div>
                      <AlertDialogTitle className="text-center text-xl">
                        {language === "ar" ? "حذف الحساب" : "Delete Account"}
                      </AlertDialogTitle>
                      <AlertDialogDescription className="text-center">
                        {language === "ar"
                          ? "هل أنت متأكد من حذف حسابك؟ هذا الإجراء لا يمكن التراجع عنه وسيتم حذف جميع بياناتك نهائياً."
                          : "Are you sure you want to delete your account? This action cannot be undone and all your data will be permanently deleted."}
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="sm:justify-center gap-3">
                      <AlertDialogCancel className="rounded-xl">
                        {language === "ar" ? "إلغاء" : "Cancel"}
                      </AlertDialogCancel>
                      <AlertDialogAction className="rounded-xl bg-destructive text-destructive-foreground hover:bg-destructive/90">
                        {language === "ar" ? "نعم، احذف حسابي" : "Yes, delete my account"}
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </CardContent>
            </Card>
          </AnimatedContainer>
        </TabsContent>
      </Tabs>
    </div>
  )
}
