"use client"

import { useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import {
  Eye,
  EyeOff,
  Loader2,
  Moon,
  Sun,
  Globe,
  User,
  Mail,
  Phone,
  Lock,
  ArrowRight,
  ArrowLeft,
  Check,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useLanguage } from "@/components/providers/language-provider"
import { useAuth } from "@/components/providers/auth-provider"
import { useTheme } from "next-themes"
import { toast } from "sonner"
import { FloatingOrbs, GridBackground } from "@/components/ui/floating-elements"
import { AnimatedContainer } from "@/components/ui/animated-container"
import { cn } from "@/lib/utils"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"

const registerSchema = z
  .object({
    name: z.string().min(2, "الاسم يجب أن يكون حرفين على الأقل"),
    email: z.string().email("البريد الإلكتروني غير صالح"),
    phone: z.string().optional(),
    password: z.string().min(6, "كلمة المرور يجب أن تكون 6 أحرف على الأقل"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "كلمات المرور غير متطابقة",
    path: ["confirmPassword"],
  })

const managerRegisterSchema = z
  .object({
    name: z.string().min(2, "الاسم يجب أن يكون حرفين على الأقل"),
    email: z.string().email("البريد الإلكتروني غير صالح"),
    phone: z.string().optional(),
    password: z.string().min(6, "كلمة المرور يجب أن تكون 6 أحرف على الأقل"),
    confirmPassword: z.string(),
    businessName: z.string().min(3, "اسم النشاط يجب أن يكون 3 أحرف على الأقل"),
    businessNameEn: z.string().min(3, "English business name required"),
    description: z.string().min(10, "الوصف يجب أن يكون 10 أحرف على الأقل"),
    descriptionEn: z.string().min(10, "English description required"),
    license: z.string().min(5, "رقم الترخيص مطلوب"),
    subscriptionPlan: z.enum(["starter", "pro", "enterprise"]),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "كلمات المرور غير متطابقة",
    path: ["confirmPassword"],
  })

type RegisterFormData = z.infer<typeof registerSchema>
type ManagerRegisterFormData = z.infer<typeof managerRegisterSchema>

export function RegisterForm() {
  const { language, setLanguage, t, direction } = useLanguage()
  const { theme, setTheme } = useTheme()
  const { register: registerUser, registerManager, isLoading } = useAuth()
  const searchParams = useSearchParams()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [password, setPassword] = useState("")
  const [registrationType, setRegistrationType] = useState<"player" | "manager">("player")

  const ArrowIcon = direction === "rtl" ? ArrowLeft : ArrowRight

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData | ManagerRegisterFormData>({
    resolver: zodResolver(registrationType === "player" ? registerSchema : managerRegisterSchema),
  })

  const onSubmit = async (data: RegisterFormData | ManagerRegisterFormData) => {
    try {
      if (registrationType === "player") {
        await registerUser({
          name: data.name,
          email: data.email,
          phone: data.phone,
          password: data.password,
        })
      } else {
        await registerManager({
          name: data.name,
          email: data.email,
          phone: data.phone,
          password: data.password,
          businessName: data.businessName,
          businessNameEn: data.businessNameEn,
          description: data.description,
          descriptionEn: data.descriptionEn,
          license: data.license,
          subscriptionPlan: data.subscriptionPlan,
        })
      }
      toast.success(language === "ar" ? "تم إنشاء الحساب بنجاح" : "Account created successfully")
    } catch {
      toast.error(language === "ar" ? "فشل إنشاء الحساب" : "Failed to create account")
    }
  }

  // Password strength checker
  const getPasswordStrength = (pass: string) => {
    let strength = 0
    if (pass.length >= 6) strength++
    if (pass.length >= 8) strength++
    if (/[A-Z]/.test(pass)) strength++
    if (/[0-9]/.test(pass)) strength++
    if (/[^A-Za-z0-9]/.test(pass)) strength++
    return strength
  }

  const passwordStrength = getPasswordStrength(password)
  const strengthColors = ["bg-destructive", "bg-orange-500", "bg-amber-500", "bg-emerald-400", "bg-emerald-500"]
  const strengthLabels = {
    ar: ["ضعيفة جداً", "ضعيفة", "متوسطة", "جيدة", "قوية"],
    en: ["Very Weak", "Weak", "Fair", "Good", "Strong"],
  }

  const passwordRequirements = [
    { met: password.length >= 6, label: language === "ar" ? "6 أحرف على الأقل" : "At least 6 characters" },
    { met: /[A-Z]/.test(password), label: language === "ar" ? "حرف كبير واحد" : "One uppercase letter" },
    { met: /[0-9]/.test(password), label: language === "ar" ? "رقم واحد" : "One number" },
    { met: /[^A-Za-z0-9]/.test(password), label: language === "ar" ? "رمز خاص واحد" : "One special character" },
  ]

  return (
    <div className="flex min-h-screen flex-col bg-background relative overflow-hidden">
      {/* Background */}
      <GridBackground />
      <FloatingOrbs />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between border-b border-border/50 bg-background/80 backdrop-blur-xl px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary transition-all group-hover:scale-105 shadow-glow">
            <span className="text-lg font-bold text-primary-foreground">م</span>
          </div>
          <span className="text-lg font-bold text-foreground">{language === "ar" ? "ملعبي" : "Mal3aby"}</span>
        </Link>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-lg"
            onClick={() => setLanguage(language === "ar" ? "en" : "ar")}
          >
            <Globe className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-lg"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-8">
        <AnimatedContainer animation="scale-in" className="w-full max-w-md">
          <div className="rounded-3xl border border-border/50 bg-card/80 backdrop-blur-xl p-8 shadow-2xl">
            {/* Title */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-foreground">
                {language === "ar" ? "إنشاء حساب جديد" : "Create Account"}
              </h1>
              <p className="mt-2 text-muted-foreground">
                {language === "ar" ? "انضم إلينا وابدأ في استخدام المنصة" : "Join us and get started"}
              </p>
            </div>

            {/* Registration Type Tabs */}
            <div className="flex gap-2 mb-6 bg-muted p-1 rounded-lg">
              <button
                type="button"
                onClick={() => setRegistrationType("player")}
                className={cn(
                  "flex-1 py-2 px-3 rounded-md font-medium text-sm transition-all",
                  registrationType === "player"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {language === "ar" ? "لاعب" : "Player"}
              </button>
              <button
                type="button"
                onClick={() => setRegistrationType("manager")}
                className={cn(
                  "flex-1 py-2 px-3 rounded-md font-medium text-sm transition-all",
                  registrationType === "manager"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {language === "ar" ? "مدير ملعب" : "Court Manager"}
              </button>
            </div>

            {/* Form */}
            {registrationType === "player" ? (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">{t("auth.name")}</label>
                  <div className="relative">
                    <User className="absolute start-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      {...register("name")}
                      placeholder={language === "ar" ? "أحمد محمد" : "John Doe"}
                      className={cn(
                        "h-12 ps-11 rounded-xl border-border/50 bg-muted/50",
                        errors.name && "border-destructive",
                      )}
                    />
                  </div>
                  {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">{t("auth.email")}</label>
                  <div className="relative">
                    <Mail className="absolute start-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      {...register("email")}
                      type="email"
                      placeholder="name@example.com"
                      className={cn(
                        "h-12 ps-11 rounded-xl border-border/50 bg-muted/50",
                        errors.email && "border-destructive",
                      )}
                      dir="ltr"
                    />
                  </div>
                  {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    {t("auth.phone")}{" "}
                    <span className="text-muted-foreground text-xs">
                      ({language === "ar" ? "اختياري" : "Optional"})
                    </span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute start-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      {...register("phone")}
                      type="tel"
                      placeholder="+20 100 123 4567"
                      className="h-12 ps-11 rounded-xl border-border/50 bg-muted/50"
                      dir="ltr"
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">{t("auth.password")}</label>
                  <div className="relative">
                    <Lock className="absolute start-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      {...register("password")}
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className={cn(
                        "h-12 ps-11 pe-11 rounded-xl border-border/50 bg-muted/50",
                        errors.password && "border-destructive",
                      )}
                      dir="ltr"
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute end-1 top-1/2 -translate-y-1/2 h-10 w-10"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>

                  {/* Password Strength */}
                  {password && (
                    <div className="space-y-2 mt-3">
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <div
                            key={i}
                            className={cn(
                              "h-1.5 flex-1 rounded-full transition-all duration-300",
                              i < passwordStrength ? strengthColors[passwordStrength - 1] : "bg-muted",
                            )}
                          />
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {language === "ar" ? "قوة كلمة المرور: " : "Password strength: "}
                        <span
                          className={cn("font-medium", passwordStrength >= 4 ? "text-emerald-500" : "text-amber-500")}
                        >
                          {language === "ar"
                            ? strengthLabels.ar[passwordStrength - 1] || strengthLabels.ar[0]
                            : strengthLabels.en[passwordStrength - 1] || strengthLabels.en[0]}
                        </span>
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {passwordRequirements.map((req, i) => (
                          <div key={i} className="flex items-center gap-1.5 text-xs">
                            {req.met ? (
                              <Check className="h-3 w-3 text-emerald-500" />
                            ) : (
                              <X className="h-3 w-3 text-muted-foreground" />
                            )}
                            <span className={req.met ? "text-foreground" : "text-muted-foreground"}>{req.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
                </div>

                {/* Confirm Password */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">{t("auth.confirmPassword")}</label>
                  <div className="relative">
                    <Lock className="absolute start-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      {...register("confirmPassword")}
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className={cn(
                        "h-12 ps-11 pe-11 rounded-xl border-border/50 bg-muted/50",
                        errors.confirmPassword && "border-destructive",
                      )}
                      dir="ltr"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute end-1 top-1/2 -translate-y-1/2 h-10 w-10"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-xs text-destructive">{errors.confirmPassword.message}</p>
                  )}
                </div>

                {/* Submit */}
                <Button type="submit" className="w-full h-12 rounded-xl font-semibold shadow-glow" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="me-2 h-4 w-4 animate-spin" />
                      {language === "ar" ? "جاري إنشاء الحساب..." : "Creating account..."}
                    </>
                  ) : (
                    <>
                      {language === "ar" ? "إنشاء الحساب" : "Create Account"}
                      <ArrowIcon className="ms-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Basic Info */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">{t("auth.name")}</label>
                  <div className="relative">
                    <User className="absolute start-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      {...register("name")}
                      placeholder={language === "ar" ? "محمد علي" : "John Doe"}
                      className="h-12 ps-11 rounded-xl border-border/50 bg-muted/50"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">{t("auth.email")}</label>
                  <div className="relative">
                    <Mail className="absolute start-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      {...register("email")}
                      type="email"
                      placeholder="name@example.com"
                      className="h-12 ps-11 rounded-xl border-border/50 bg-muted/50"
                      dir="ltr"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">{t("auth.phone")}</label>
                  <div className="relative">
                    <Phone className="absolute start-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      {...register("phone")}
                      type="tel"
                      placeholder="+20 100 123 4567"
                      className="h-12 ps-11 rounded-xl border-border/50 bg-muted/50"
                      dir="ltr"
                    />
                  </div>
                </div>

                {/* Business Info */}
                <div className="border-t border-border pt-4 mt-4">
                  <h3 className="font-medium text-foreground mb-4">
                    {language === "ar" ? "معلومات النشاط" : "Business Information"}
                  </h3>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">
                      {language === "ar" ? "اسم النشاط" : "Business Name"}
                    </label>
                    <Input
                      {...register("businessName")}
                      placeholder={language === "ar" ? "أكاديمية الملاعب" : "Court Academy"}
                      className="h-12 rounded-xl border-border/50 bg-muted/50"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">
                        {language === "ar" ? "رقم الترخيص" : "License Number"}
                      </label>
                      <Input
                        {...register("license")}
                        placeholder="LICENSE-001"
                        className="h-12 rounded-xl border-border/50 bg-muted/50"
                        dir="ltr"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">
                        {language === "ar" ? "خطة الاشتراك" : "Subscription Plan"}
                      </label>
                      <Select {...register("subscriptionPlan")}>
                        <SelectTrigger className="h-12 rounded-xl border-border/50 bg-muted/50">
                          <SelectValue placeholder={language === "ar" ? "اختر خطة" : "Select Plan"} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="starter">
                            {language === "ar" ? "البداية (3 ملاعب)" : "Starter (3 courts)"}
                          </SelectItem>
                          <SelectItem value="pro">
                            {language === "ar" ? "احترافي (10 ملاعب)" : "Pro (10 courts)"}
                          </SelectItem>
                          <SelectItem value="enterprise">
                            {language === "ar" ? "الشركات (غير محدود)" : "Enterprise (Unlimited)"}
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2 mt-4">
                    <label className="text-sm font-medium text-foreground">
                      {language === "ar" ? "وصف النشاط" : "Business Description"}
                    </label>
                    <textarea
                      {...register("description")}
                      placeholder={language === "ar" ? "اخبرنا عن نشاطك" : "Tell us about your business"}
                      className="h-24 px-4 py-2 rounded-xl border border-border/50 bg-muted/50 text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="border-t border-border pt-4 mt-4 space-y-2">
                  <label className="text-sm font-medium text-foreground">{t("auth.password")}</label>
                  <div className="relative">
                    <Lock className="absolute start-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      {...register("password")}
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className={cn(
                        "h-12 ps-11 pe-11 rounded-xl border-border/50 bg-muted/50",
                        errors.password && "border-destructive",
                      )}
                      dir="ltr"
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute end-1 top-1/2 -translate-y-1/2 h-10 w-10"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">{t("auth.confirmPassword")}</label>
                  <div className="relative">
                    <Lock className="absolute start-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      {...register("confirmPassword")}
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className={cn(
                        "h-12 ps-11 pe-11 rounded-xl border-border/50 bg-muted/50",
                        errors.confirmPassword && "border-destructive",
                      )}
                      dir="ltr"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute end-1 top-1/2 -translate-y-1/2 h-10 w-10"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-xs text-destructive">{errors.confirmPassword.message}</p>
                  )}
                </div>

                {/* Submit */}
                <Button type="submit" className="w-full h-12 rounded-xl font-semibold shadow-glow" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="me-2 h-4 w-4 animate-spin" />
                      {language === "ar" ? "جاري الإنشاء..." : "Creating..."}
                    </>
                  ) : (
                    <>
                      {language === "ar" ? "إنشاء الحساب" : "Create Account"}
                      <ArrowIcon className="ms-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            )}

            {/* Login Link */}
            <p className="mt-6 text-center text-sm text-muted-foreground">
              {t("auth.hasAccount")}{" "}
              <Link href="/auth/login" className="font-semibold text-primary hover:underline">
                {t("auth.login")}
              </Link>
            </p>
          </div>

          {/* Back to Home */}
          <div className="mt-6 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {direction === "rtl" ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
              {language === "ar" ? "العودة للرئيسية" : "Back to Home"}
            </Link>
          </div>
        </AnimatedContainer>
      </main>
    </div>
  )
}
