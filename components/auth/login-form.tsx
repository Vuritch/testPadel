"use client"

import { useState } from "react"
import Link from "next/link"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Sun, Globe, ArrowRight, ArrowLeft, Eye, EyeOff, Mail, Lock, Loader2, Moon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useLanguage } from "@/components/providers/language-provider"
import { useAuth } from "@/components/providers/auth-provider"
import { useTheme } from "next-themes"
import { toast } from "sonner"
import { FloatingOrbs, GridBackground } from "@/components/ui/floating-elements"
import { AnimatedContainer } from "@/components/ui/animated-container"
import { cn } from "@/lib/utils"

const loginSchema = z.object({
  email: z.string().email("البريد الإلكتروني غير صالح"),
  password: z.string().min(6, "كلمة المرور يجب أن تكون 6 أحرف على الأقل"),
})

type LoginFormData = z.infer<typeof loginSchema>

export function LoginForm() {
  const { language, setLanguage, t, direction } = useLanguage()
  const { theme, setTheme } = useTheme()
  const { login, isLoading } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const ArrowIcon = direction === "rtl" ? ArrowLeft : ArrowRight

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data: LoginFormData) => {
    try {
      await login(data.email, data.password)
      toast.success(language === "ar" ? "تم تسجيل الدخول بنجاح" : "Login successful")
    } catch {
      toast.error(language === "ar" ? "فشل تسجيل الدخول. تحقق من بياناتك." : "Login failed. Check your credentials.")
    }
  }

  const demoCredentials = [
    {
      role: "admin",
      email: "admin@mal3aby.com",
      label: language === "ar" ? "مدير النظام" : "Admin",
      color: "bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 border-rose-500/20",
    },
    {
      role: "manager",
      email: "manager@mal3aby.com",
      label: language === "ar" ? "مدير ملعب" : "Manager",
      color: "bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20 border-blue-500/20",
    },
    {
      role: "player",
      email: "player@mal3aby.com",
      label: language === "ar" ? "لاعب" : "Player",
      color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 border-emerald-500/20",
    },
  ]

  const handleDemoLogin = (email: string) => {
    setValue("email", email)
    setValue("password", "demo123")
    toast.info(language === "ar" ? "تم ملء البيانات التجريبية" : "Demo credentials filled")
  }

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
      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-12">
        <AnimatedContainer animation="scale-in" className="w-full max-w-md">
          <div className="rounded-3xl border border-border/50 bg-card/80 backdrop-blur-xl p-8 shadow-2xl">
            {/* Title */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-foreground">
                {language === "ar" ? "مرحباً بعودتك" : "Welcome Back"}
              </h1>
              <p className="mt-2 text-muted-foreground">
                {language === "ar" ? "سجل دخولك للوصول لحسابك" : "Sign in to access your account"}
              </p>
            </div>

            {/* Demo Credentials */}
            <div className="mb-6">
              <p className="text-xs text-muted-foreground mb-3 text-center">
                {language === "ar" ? "تجربة سريعة" : "Quick Demo"}
              </p>
              <div className="flex gap-2 justify-center">
                {demoCredentials.map((demo) => (
                  <button
                    key={demo.role}
                    type="button"
                    onClick={() => handleDemoLogin(demo.email)}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-300",
                      demo.color,
                    )}
                  >
                    {demo.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  {language === "ar" ? "البريد الإلكتروني" : "Email"}
                </label>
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
                {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-foreground">
                    {language === "ar" ? "كلمة المرور" : "Password"}
                  </label>
                  <Link href="/auth/forgot-password" className="text-xs text-primary hover:underline">
                    {language === "ar" ? "نسيت كلمة المرور؟" : "Forgot password?"}
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="absolute start-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    {...register("password")}
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="h-12 ps-11 pe-11 rounded-xl border-border/50 bg-muted/50"
                    dir="ltr"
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
                {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
              </div>

              <Button type="submit" className="w-full h-12 rounded-xl font-semibold shadow-glow" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="me-2 h-4 w-4 animate-spin" />
                    {language === "ar" ? "جاري تسجيل الدخول..." : "Signing in..."}
                  </>
                ) : (
                  <>
                    {language === "ar" ? "تسجيل الدخول" : "Sign In"}
                    <ArrowIcon className="ms-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </form>

            {/* Register Link */}
            <p className="mt-6 text-center text-sm text-muted-foreground">
              {language === "ar" ? "ليس لديك حساب؟ " : "Don't have an account? "}
              <Link href="/auth/register" className="font-semibold text-primary hover:underline">
                {language === "ar" ? "سجل الآن" : "Sign up"}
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
