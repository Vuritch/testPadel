"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import {
  Calendar,
  BarChart3,
  Shield,
  Zap,
  MapPin,
  Star,
  ArrowLeft,
  ArrowRight,
  Moon,
  Sun,
  Globe,
  Play,
  Check,
  Users,
  Building2,
  Sparkles,
  Clock,
  Trophy,
  Target,
  Heart,
  Phone,
  Mail,
  Award,
  Smartphone,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/components/providers/language-provider"
import { useTheme } from "next-themes"
import { mockCourts, sportTypes, testimonials, partners, analyticsData } from "@/lib/mock-data"
import { cn } from "@/lib/utils"
import { AnimatedContainer, AnimatedCounter } from "@/components/ui/animated-container"
import { FloatingOrbs, GridBackground, Marquee, Spotlight } from "@/components/ui/floating-elements"

export function LandingPage() {
  const { language, setLanguage, t, direction } = useLanguage()
  const { theme, setTheme } = useTheme()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeFeature, setActiveFeature] = useState(0)
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  const ArrowIcon = direction === "rtl" ? ArrowLeft : ArrowRight

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Auto-rotate features
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 6)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const features = [
    {
      icon: Zap,
      title: language === "ar" ? "حجز فوري" : "Instant Booking",
      description:
        language === "ar"
          ? "احجز ملعبك في ثوانٍ معدودة بنظام حجز ذكي ومتقدم"
          : "Book your court in seconds with our smart and advanced booking system",
      color: "from-emerald-500 to-teal-600",
      bgColor: "bg-emerald-500/10",
      iconColor: "text-emerald-500",
    },
    {
      icon: BarChart3,
      title: language === "ar" ? "تحليلات متقدمة" : "Advanced Analytics",
      description:
        language === "ar"
          ? "تتبع أداء ملاعبك وحجوزاتك بتقارير تفصيلية"
          : "Track your courts and bookings performance with detailed reports",
      color: "from-blue-500 to-indigo-600",
      bgColor: "bg-blue-500/10",
      iconColor: "text-blue-500",
    },
    {
      icon: Shield,
      title: language === "ar" ? "دفع آمن" : "Secure Payment",
      description:
        language === "ar"
          ? "جميع المعاملات مشفرة ومحمية بأعلى معايير الأمان"
          : "All transactions encrypted and protected with highest security standards",
      color: "from-rose-500 to-pink-600",
      bgColor: "bg-rose-500/10",
      iconColor: "text-rose-500",
    },
    {
      icon: Calendar,
      title: language === "ar" ? "جدولة ذكية" : "Smart Scheduling",
      description:
        language === "ar"
          ? "إدارة المواعيد بسهولة مع تنبيهات وتذكيرات تلقائية"
          : "Manage schedules easily with automatic alerts and reminders",
      color: "from-amber-500 to-orange-600",
      bgColor: "bg-amber-500/10",
      iconColor: "text-amber-500",
    },
    {
      icon: Smartphone,
      title: language === "ar" ? "تطبيق متكامل" : "Complete App",
      description:
        language === "ar"
          ? "تجربة سلسة على جميع الأجهزة مع واجهة سهلة الاستخدام"
          : "Seamless experience on all devices with easy-to-use interface",
      color: "from-violet-500 to-purple-600",
      bgColor: "bg-violet-500/10",
      iconColor: "text-violet-500",
    },
    {
      icon: Trophy,
      title: language === "ar" ? "نظام المكافآت" : "Rewards System",
      description:
        language === "ar"
          ? "اجمع النقاط واحصل على خصومات حصرية مع كل حجز"
          : "Collect points and get exclusive discounts with every booking",
      color: "from-cyan-500 to-sky-600",
      bgColor: "bg-cyan-500/10",
      iconColor: "text-cyan-500",
    },
  ]

  const stats = [
    {
      value: analyticsData.totalCourts * 10,
      suffix: "+",
      label: language === "ar" ? "ملعب نشط" : "Active Courts",
      icon: Building2,
    },
    {
      value: Math.floor(analyticsData.totalBookings / 1000),
      suffix: "K+",
      label: language === "ar" ? "حجز مكتمل" : "Completed Bookings",
      icon: Calendar,
    },
    {
      value: Math.floor(analyticsData.totalUsers / 1000),
      suffix: "K+",
      label: language === "ar" ? "مستخدم نشط" : "Active Users",
      icon: Users,
    },
    { value: 20, suffix: "+", label: language === "ar" ? "مدينة" : "Cities", icon: MapPin },
  ]

  const pricingPlans = [
    {
      name: language === "ar" ? "مجاني" : "Free",
      price: "0",
      description: language === "ar" ? "للاعبين الفرديين" : "For individual players",
      features: [
        language === "ar" ? "حجز غير محدود" : "Unlimited bookings",
        language === "ar" ? "تطبيق الجوال" : "Mobile app access",
        language === "ar" ? "دعم البريد الإلكتروني" : "Email support",
        language === "ar" ? "إشعارات التحديث" : "Update notifications",
      ],
      cta: language === "ar" ? "ابدأ مجاناً" : "Start Free",
      popular: false,
    },
    {
      name: language === "ar" ? "احترافي" : "Pro",
      price: "299",
      description: language === "ar" ? "لمديري الملاعب" : "For court managers",
      features: [
        language === "ar" ? "إدارة 3 ملاعب" : "3 courts management",
        language === "ar" ? "تحليلات متقدمة" : "Advanced analytics",
        language === "ar" ? "نظام الحجز الذكي" : "Smart booking system",
        language === "ar" ? "دعم الأولوية 24/7" : "24/7 Priority support",
        language === "ar" ? "تقارير مفصلة" : "Detailed reports",
        language === "ar" ? "إدارة الموظفين" : "Staff management",
      ],
      cta: language === "ar" ? "ابدأ الآن" : "Get Started",
      popular: true,
    },
    {
      name: language === "ar" ? "المؤسسات" : "Enterprise",
      price: language === "ar" ? "مخصص" : "Custom",
      description: language === "ar" ? "للأندية والمنشآت الكبرى" : "For clubs & large facilities",
      features: [
        language === "ar" ? "ملاعب غير محدودة" : "Unlimited courts",
        language === "ar" ? "تحليلات بالذكاء الاصطناعي" : "AI-powered analytics",
        language === "ar" ? "API مخصص" : "Custom API",
        language === "ar" ? "مدير حساب مخصص" : "Dedicated account manager",
        language === "ar" ? "تكامل مخصص" : "Custom integrations",
        language === "ar" ? "تدريب فريق العمل" : "Staff training",
      ],
      cta: language === "ar" ? "تواصل معنا" : "Contact Us",
      popular: false,
    },
  ]

  const howItWorks = [
    {
      step: "01",
      title: language === "ar" ? "ابحث عن ملعب" : "Find a Court",
      description:
        language === "ar"
          ? "استعرض الملاعب القريبة منك وفلتر حسب الرياضة والسعر"
          : "Browse nearby courts and filter by sport and price",
      icon: Target,
    },
    {
      step: "02",
      title: language === "ar" ? "اختر الموعد" : "Choose Time",
      description:
        language === "ar"
          ? "حدد الوقت المناسب لك من المواعيد المتاحة"
          : "Select the time that suits you from available slots",
      icon: Clock,
    },
    {
      step: "03",
      title: language === "ar" ? "أكد الحجز" : "Confirm Booking",
      description: language === "ar" ? "ادفع بأمان واحصل على تأكيد فوري" : "Pay securely and get instant confirmation",
      icon: Check,
    },
    {
      step: "04",
      title: language === "ar" ? "استمتع باللعب" : "Enjoy Playing",
      description: language === "ar" ? "توجه للملعب في الموعد واستمتع!" : "Head to the court at your time and enjoy!",
      icon: Heart,
    },
  ]

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Header */}
      <header
        className={cn(
          "fixed top-0 z-50 w-full transition-all duration-500",
          scrolled ? "border-b border-border/50 bg-background/80 backdrop-blur-xl shadow-sm" : "bg-transparent",
        )}
      >
        <div className="container mx-auto flex h-16 items-center justify-between px-4 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-primary shadow-glow transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg">
              <span className="text-lg font-bold text-primary-foreground">م</span>
              <div className="absolute inset-0 rounded-xl bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="text-xl font-bold text-foreground">{language === "ar" ? "ملعبي" : "Mal3aby"}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 md:flex">
            {[
              { href: "/courts", label: t("nav.courts") },
              { href: "/about", label: language === "ar" ? "عن ملعبي" : "About" },
              { href: "/pricing", label: language === "ar" ? "الأسعار" : "Pricing" },
              { href: "/contact", label: language === "ar" ? "تواصل معنا" : "Contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-all duration-300 hover:text-foreground group"
              >
                {item.label}
                <span className="absolute inset-x-4 -bottom-px h-px bg-gradient-to-r from-transparent via-primary to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setLanguage(language === "ar" ? "en" : "ar")}
              className="h-9 w-9 rounded-lg hover:bg-accent transition-colors"
            >
              <Globe className="h-4 w-4" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="h-9 w-9 rounded-lg hover:bg-accent transition-colors"
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-transform dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-transform dark:rotate-0 dark:scale-100" />
            </Button>

            <div className="hidden items-center gap-2 md:flex">
              <Button variant="ghost" className="rounded-lg" asChild>
                <Link href="/auth/login">{t("nav.login")}</Link>
              </Button>
              <Button className="rounded-xl shadow-glow hover:shadow-lg transition-shadow" asChild>
                <Link href="/auth/register">{t("nav.register")}</Link>
              </Button>
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <div className="relative w-5 h-5">
                <span
                  className={cn(
                    "absolute left-0 w-5 h-0.5 bg-current transition-all duration-300",
                    mobileMenuOpen ? "top-2 rotate-45" : "top-1",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 top-2 w-5 h-0.5 bg-current transition-all duration-300",
                    mobileMenuOpen ? "opacity-0 scale-0" : "opacity-100 scale-100",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 w-5 h-0.5 bg-current transition-all duration-300",
                    mobileMenuOpen ? "top-2 -rotate-45" : "top-3",
                  )}
                />
              </div>
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={cn(
            "absolute top-full w-full border-b border-border bg-background/95 backdrop-blur-xl md:hidden transition-all duration-300 overflow-hidden",
            mobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0",
          )}
        >
          <nav className="container mx-auto flex flex-col gap-1 px-4 py-4">
            {[
              { href: "/courts", label: t("nav.courts") },
              { href: "/about", label: language === "ar" ? "عن ملعبي" : "About" },
              { href: "/pricing", label: language === "ar" ? "الأسعار" : "Pricing" },
              { href: "/contact", label: language === "ar" ? "تواصل معنا" : "Contact" },
            ].map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {item.label}
              </Link>
            ))}
            <div className="flex gap-2 pt-4 border-t border-border mt-2">
              <Button variant="outline" className="flex-1 bg-transparent" asChild>
                <Link href="/auth/login">{t("nav.login")}</Link>
              </Button>
              <Button className="flex-1" asChild>
                <Link href="/auth/register">{t("nav.register")}</Link>
              </Button>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden pt-16 lg:pt-20">
        {/* Background Effects */}
        <GridBackground />
        <FloatingOrbs />
        <Spotlight />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background pointer-events-none" />

        <div className="container relative mx-auto px-4 py-20 md:py-32 lg:py-40">
          <div className="mx-auto max-w-5xl text-center">
            {/* Badge */}
            <AnimatedContainer animation="slide-down" delay={100}>
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-5 py-2.5 text-sm font-medium text-primary backdrop-blur-sm">
                <Sparkles className="h-4 w-4 animate-pulse" />
                {language === "ar" ? "منصة حجز الملاعب الأولى في مصر" : "Egypt's #1 Court Booking Platform"}
                <span className="flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
              </div>
            </AnimatedContainer>

            {/* Heading */}
            <AnimatedContainer animation="slide-up" delay={200}>
              <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
                {language === "ar" ? (
                  <>
                    احجز ملعبك
                    <br />
                    <span className="text-gradient bg-gradient-to-r from-primary via-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                      {" "}
                      المفضل{" "}
                    </span>
                    بسهولة
                  </>
                ) : (
                  <>
                    Book Your
                    <br />
                    <span className="text-gradient bg-gradient-to-r from-primary via-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                      {" "}
                      Favorite{" "}
                    </span>
                    Court
                  </>
                )}
              </h1>
            </AnimatedContainer>

            {/* Subtitle */}
            <AnimatedContainer animation="slide-up" delay={300}>
              <p className="mx-auto mt-8 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl lg:text-2xl leading-relaxed">
                {language === "ar"
                  ? "اكتشف واحجز أفضل الملاعب الرياضية في مصر. بادل، كرة قدم، تنس والمزيد - كل ذلك بنقرة واحدة."
                  : "Discover and book the best sports courts in Egypt. Padel, football, tennis and more - all with one click."}
              </p>
            </AnimatedContainer>

            {/* CTA Buttons */}
            <AnimatedContainer animation="slide-up" delay={400}>
              <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button
                  size="lg"
                  className="h-14 rounded-2xl px-10 shadow-glow text-base font-semibold group relative overflow-hidden"
                  asChild
                >
                  <Link href="/auth/register">
                    <span className="relative z-10 flex items-center">
                      {language === "ar" ? "ابدأ الآن مجاناً" : "Start Free Now"}
                      <ArrowIcon className="ms-2 h-5 w-5 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 rounded-2xl px-10 bg-background/50 backdrop-blur-sm text-base font-semibold group border-2"
                  asChild
                >
                  <Link href="/courts">
                    <Play className="me-2 h-5 w-5 transition-transform group-hover:scale-110" />
                    {language === "ar" ? "استكشف الملاعب" : "Explore Courts"}
                  </Link>
                </Button>
              </div>
            </AnimatedContainer>

            {/* Trust badges */}
            <AnimatedContainer animation="fade-in" delay={600}>
              <div className="mt-14 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
                {[
                  { icon: Check, text: language === "ar" ? "حجز فوري" : "Instant Booking" },
                  { icon: Shield, text: language === "ar" ? "دفع آمن 100%" : "100% Secure Payment" },
                  { icon: Clock, text: language === "ar" ? "دعم 24/7" : "24/7 Support" },
                  { icon: Award, text: language === "ar" ? "ضمان أفضل سعر" : "Best Price Guarantee" },
                ].map((badge, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-muted/50 px-4 py-2 rounded-full backdrop-blur-sm"
                  >
                    <badge.icon className="h-4 w-4 text-primary" />
                    {badge.text}
                  </div>
                ))}
              </div>
            </AnimatedContainer>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <span className="text-xs uppercase tracking-widest">
                {language === "ar" ? "اكتشف المزيد" : "Discover More"}
              </span>
              <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center">
                <div className="w-1.5 h-3 bg-primary rounded-full mt-2 animate-bounce" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Marquee */}
      <section className="border-y border-border/50 bg-muted/20 py-8">
        <div className="container mx-auto px-4">
          <AnimatedContainer animation="fade-in">
            <p className="text-center text-sm text-muted-foreground mb-6">
              {language === "ar" ? "شركاؤنا في النجاح" : "Our Partners in Success"}
            </p>
            <Marquee speed={40} pauseOnHover>
              {partners.map((partner, index) => (
                <div
                  key={index}
                  className="mx-8 opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
                >
                  <img
                    src={partner.logo || "/placeholder.svg"}
                    alt={partner.name}
                    className="h-8 w-auto object-contain"
                  />
                </div>
              ))}
            </Marquee>
          </AnimatedContainer>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <AnimatedContainer key={index} animation="scale-in" delay={index * 100}>
                <div className="group text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 transition-all duration-500 group-hover:scale-110 group-hover:shadow-glow">
                    <stat.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-4xl font-bold text-foreground md:text-5xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="mt-2 text-sm text-muted-foreground font-medium">{stat.label}</div>
                </div>
              </AnimatedContainer>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-32 relative">
        <div className="absolute inset-0 gradient-mesh opacity-30" />
        <div className="container relative mx-auto px-4">
          <AnimatedContainer animation="slide-up">
            <div className="mx-auto max-w-3xl text-center mb-16">
              <span className="inline-block text-primary font-semibold mb-4">
                {language === "ar" ? "مميزاتنا" : "Our Features"}
              </span>
              <h2 className="text-balance text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
                {language === "ar" ? "كل ما تحتاجه في مكان واحد" : "Everything You Need in One Place"}
              </h2>
              <p className="mt-6 text-lg text-muted-foreground">
                {language === "ar"
                  ? "نوفر لك كل الأدوات لحجز وإدارة الملاعب بسهولة وفعالية"
                  : "We provide all the tools to book and manage courts easily and efficiently"}
              </p>
            </div>
          </AnimatedContainer>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <AnimatedContainer key={index} animation="slide-up" delay={index * 100}>
                <Card
                  className={cn(
                    "group relative overflow-hidden border-border/50 transition-all duration-500 hover:-translate-y-2 cursor-pointer h-full",
                    activeFeature === index && "border-primary/50 shadow-glow",
                  )}
                  onClick={() => setActiveFeature(index)}
                >
                  <CardContent className="p-8">
                    {/* Background gradient */}
                    <div
                      className={cn(
                        "absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100",
                        `bg-gradient-to-br ${feature.color}`,
                      )}
                      style={{ opacity: activeFeature === index ? 0.05 : undefined }}
                    />

                    <div className="relative">
                      <div
                        className={cn(
                          "flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg",
                          feature.bgColor,
                        )}
                      >
                        <feature.icon className={cn("h-8 w-8", feature.iconColor)} />
                      </div>
                      <h3 className="mt-6 text-xl font-semibold text-card-foreground">{feature.title}</h3>
                      <p className="mt-3 text-muted-foreground leading-relaxed">{feature.description}</p>
                    </div>

                    {/* Arrow indicator */}
                    <div className="absolute bottom-6 end-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                      <ArrowIcon className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>
              </AnimatedContainer>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 md:py-32 bg-muted/30 border-y border-border">
        <div className="container mx-auto px-4">
          <AnimatedContainer animation="slide-up">
            <div className="mx-auto max-w-3xl text-center mb-16">
              <span className="inline-block text-primary font-semibold mb-4">
                {language === "ar" ? "كيف يعمل" : "How It Works"}
              </span>
              <h2 className="text-balance text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
                {language === "ar" ? "أربع خطوات بسيطة" : "Four Simple Steps"}
              </h2>
              <p className="mt-6 text-lg text-muted-foreground">
                {language === "ar" ? "احجز ملعبك المفضل في دقائق معدودة" : "Book your favorite court in just minutes"}
              </p>
            </div>
          </AnimatedContainer>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((step, index) => (
              <AnimatedContainer key={index} animation="slide-up" delay={index * 150}>
                <div className="relative group">
                  {/* Connector line */}
                  {index < howItWorks.length - 1 && (
                    <div className="hidden lg:block absolute top-12 start-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent -z-10" />
                  )}

                  <div className="text-center">
                    <div className="relative inline-flex">
                      <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-primary/20 to-primary/5 transition-all duration-500 group-hover:scale-110 group-hover:shadow-glow mx-auto">
                        <step.icon className="h-10 w-10 text-primary" />
                      </div>
                      <span className="absolute -top-2 -end-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold shadow-lg">
                        {step.step}
                      </span>
                    </div>
                    <h3 className="mt-6 text-xl font-semibold text-foreground">{step.title}</h3>
                    <p className="mt-3 text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              </AnimatedContainer>
            ))}
          </div>
        </div>
      </section>

      {/* Courts Preview Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <AnimatedContainer animation="slide-up">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end mb-12">
              <div>
                <span className="inline-block text-primary font-semibold mb-4">
                  {language === "ar" ? "الملاعب" : "Courts"}
                </span>
                <h2 className="text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
                  {language === "ar" ? "أفضل الملاعب المتاحة" : "Top Available Courts"}
                </h2>
                <p className="mt-4 text-muted-foreground max-w-xl">
                  {language === "ar"
                    ? "اكتشف مجموعة متنوعة من أفضل الملاعب الرياضية في مصر"
                    : "Discover a variety of the best sports courts in Egypt"}
                </p>
              </div>
              <Button variant="outline" className="rounded-xl bg-transparent group" asChild>
                <Link href="/courts" className="flex items-center gap-2">
                  {language === "ar" ? "عرض جميع الملاعب" : "View All Courts"}
                  <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </Link>
              </Button>
            </div>
          </AnimatedContainer>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {mockCourts.slice(0, 8).map((court, index) => (
              <AnimatedContainer key={court.id} animation="slide-up" delay={index * 100}>
                <Card className="group overflow-hidden border-border/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <img
                      src={court.images[0] || "/placeholder.svg"}
                      alt={language === "ar" ? court.name : court.nameEn}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Rating badge */}
                    <div className="absolute top-3 end-3 flex items-center gap-1 rounded-full bg-black/50 backdrop-blur-sm px-3 py-1.5">
                      <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-semibold text-white">{court.rating}</span>
                    </div>

                    {/* Sport badge */}
                    <div className="absolute top-3 start-3">
                      <span className="rounded-full bg-primary/90 px-3 py-1 text-xs font-medium text-primary-foreground">
                        {language === "ar" ? sportTypes[court.sportType].ar : sportTypes[court.sportType].en}
                      </span>
                    </div>

                    {/* Bottom info overlay */}
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <h3 className="font-semibold text-white text-lg line-clamp-1">
                        {language === "ar" ? court.name : court.nameEn}
                      </h3>
                      <div className="mt-1 flex items-center gap-1.5 text-sm text-white/80">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{language === "ar" ? court.city : court.cityEn}</span>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-bold text-foreground">{court.offPeakPrice}</span>
                        <span className="text-muted-foreground text-sm ms-1">
                          {language === "ar" ? "ج.م/ساعة" : "EGP/hr"}
                        </span>
                      </div>
                      <Button size="sm" className="rounded-xl group/btn">
                        {language === "ar" ? "احجز الآن" : "Book Now"}
                        <ArrowIcon className="ms-1 h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedContainer>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-32 bg-muted/30 border-y border-border relative overflow-hidden">
        <FloatingOrbs className="opacity-30" />
        <div className="container relative mx-auto px-4">
          <AnimatedContainer animation="slide-up">
            <div className="mx-auto max-w-3xl text-center mb-16">
              <span className="inline-block text-primary font-semibold mb-4">
                {language === "ar" ? "آراء العملاء" : "Testimonials"}
              </span>
              <h2 className="text-balance text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
                {language === "ar" ? "ماذا يقول عملاؤنا" : "What Our Customers Say"}
              </h2>
            </div>
          </AnimatedContainer>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.slice(0, 6).map((testimonial, index) => (
              <AnimatedContainer key={testimonial.id} animation="scale-in" delay={index * 100}>
                <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    {/* Stars */}
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      "{language === "ar" ? testimonial.content : testimonial.contentEn}"
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full overflow-hidden bg-muted">
                        <img
                          src={testimonial.image || "/placeholder.svg"}
                          alt={language === "ar" ? testimonial.name : testimonial.nameEn}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">
                          {language === "ar" ? testimonial.name : testimonial.nameEn}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {language === "ar" ? testimonial.role : testimonial.roleEn}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedContainer>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <AnimatedContainer animation="slide-up">
            <div className="mx-auto max-w-3xl text-center mb-16">
              <span className="inline-block text-primary font-semibold mb-4">
                {language === "ar" ? "خطط الأسعار" : "Pricing Plans"}
              </span>
              <h2 className="text-balance text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
                {language === "ar" ? "اختر الخطة المناسبة لك" : "Choose Your Perfect Plan"}
              </h2>
              <p className="mt-6 text-lg text-muted-foreground">
                {language === "ar" ? "أسعار شفافة بدون رسوم مخفية" : "Transparent pricing with no hidden fees"}
              </p>
            </div>
          </AnimatedContainer>

          <div className="grid gap-8 lg:grid-cols-3 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <AnimatedContainer key={plan.name} animation="slide-up" delay={index * 150}>
                <Card
                  className={cn(
                    "relative overflow-hidden transition-all duration-500 hover:-translate-y-2 h-full flex flex-col",
                    plan.popular ? "border-primary shadow-glow lg:scale-105" : "border-border/50",
                  )}
                >
                  {plan.popular && (
                    <div className="absolute -end-12 top-6 rotate-45 bg-gradient-to-r from-primary to-emerald-500 px-12 py-1.5 text-xs font-semibold text-primary-foreground shadow-lg">
                      {language === "ar" ? "الأكثر شيوعاً" : "Most Popular"}
                    </div>
                  )}
                  <CardContent className="p-8 flex-1 flex flex-col">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">{plan.name}</h3>
                      <p className="mt-2 text-muted-foreground">{plan.description}</p>
                    </div>
                    <div className="mt-8">
                      <span className="text-5xl font-bold text-foreground">
                        {typeof plan.price === "string" && isNaN(Number(plan.price)) ? plan.price : plan.price}
                      </span>
                      {typeof plan.price === "string" && !isNaN(Number(plan.price)) && (
                        <span className="text-muted-foreground ms-2">{language === "ar" ? "ج.م/شهر" : "EGP/mo"}</span>
                      )}
                    </div>
                    <ul className="mt-8 space-y-4 flex-1">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10">
                            <Check className="h-4 w-4 text-primary" />
                          </div>
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      className={cn("mt-8 w-full rounded-xl h-12 font-semibold", plan.popular ? "shadow-glow" : "")}
                      variant={plan.popular ? "default" : "outline"}
                      asChild
                    >
                      <Link href="/auth/register">{plan.cta}</Link>
                    </Button>
                  </CardContent>
                </Card>
              </AnimatedContainer>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <AnimatedContainer animation="scale-in">
            <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-primary via-emerald-600 to-cyan-600">
              {/* Decorative elements */}
              <div className="absolute inset-0 opacity-30">
                <div className="absolute -top-24 -end-24 h-96 w-96 rounded-full bg-white/20 blur-3xl" />
                <div className="absolute -bottom-24 -start-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
              </div>
              <GridBackground className="opacity-10" />

              <CardContent className="relative flex flex-col items-center justify-center gap-8 p-12 md:p-20 text-center">
                <div className="max-w-2xl">
                  <h2 className="text-3xl font-bold text-white md:text-4xl lg:text-5xl">
                    {language === "ar" ? "هل أنت مدير ملعب؟" : "Are You a Court Manager?"}
                  </h2>
                  <p className="mt-6 text-lg text-white/80">
                    {language === "ar"
                      ? "انضم لأكبر شبكة ملاعب في مصر وزد إيراداتك بنسبة تصل إلى 40%"
                      : "Join Egypt's largest court network and increase your revenue by up to 40%"}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="rounded-xl h-14 px-10 font-semibold shadow-lg"
                    asChild
                  >
                    <Link href="/auth/register?role=manager">
                      {language === "ar" ? "سجل ملعبك الآن" : "Register Your Court"}
                      <ArrowIcon className="ms-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-xl h-14 px-10 font-semibold bg-white/10 border-white/30 text-white hover:bg-white/20"
                    asChild
                  >
                    <Link href="/contact">
                      <Phone className="me-2 h-5 w-5" />
                      {language === "ar" ? "تحدث مع فريقنا" : "Talk to Our Team"}
                    </Link>
                  </Button>
                </div>
                <div className="flex items-center gap-8 mt-4 text-white/70 text-sm">
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4" />
                    {language === "ar" ? "بدون رسوم تسجيل" : "No registration fees"}
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4" />
                    {language === "ar" ? "دعم متكامل" : "Full support"}
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4" />
                    {language === "ar" ? "نتائج فورية" : "Instant results"}
                  </div>
                </div>
              </CardContent>
            </Card>
          </AnimatedContainer>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30">
        <div className="container mx-auto px-4 py-16 md:py-20">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
            {/* Logo & Description */}
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center gap-2.5 group">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary transition-transform group-hover:scale-105">
                  <span className="text-lg font-bold text-primary-foreground">م</span>
                </div>
                <span className="text-xl font-bold text-foreground">{language === "ar" ? "ملعبي" : "Mal3aby"}</span>
              </Link>
              <p className="mt-6 max-w-sm text-muted-foreground leading-relaxed">
                {language === "ar"
                  ? "منصة متكاملة لحجز وإدارة الملاعب الرياضية في مصر والشرق الأوسط. نوفر تجربة سلسة للاعبين ومديري الملاعب."
                  : "A comprehensive platform for booking and managing sports courts in Egypt and the Middle East. We provide a seamless experience for players and court managers."}
              </p>
              {/* Social links */}
              <div className="mt-6 flex gap-4">
                {["twitter", "facebook", "instagram", "linkedin"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <span className="sr-only">{social}</span>
                    <div className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">
                {language === "ar" ? "روابط سريعة" : "Quick Links"}
              </h3>
              <ul className="space-y-3 text-sm">
                {[
                  { href: "/courts", label: t("nav.courts") },
                  { href: "/about", label: language === "ar" ? "عن ملعبي" : "About Us" },
                  { href: "/pricing", label: language === "ar" ? "الأسعار" : "Pricing" },
                  { href: "/contact", label: language === "ar" ? "تواصل معنا" : "Contact" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-muted-foreground transition-colors hover:text-primary">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">{language === "ar" ? "قانوني" : "Legal"}</h3>
              <ul className="space-y-3 text-sm">
                {[
                  { href: "/privacy", label: language === "ar" ? "سياسة الخصوصية" : "Privacy Policy" },
                  { href: "/terms", label: language === "ar" ? "الشروط والأحكام" : "Terms of Service" },
                  { href: "/refund", label: language === "ar" ? "سياسة الاسترداد" : "Refund Policy" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-muted-foreground transition-colors hover:text-primary">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">{language === "ar" ? "تواصل معنا" : "Contact Us"}</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4 text-primary" />
                  info@mal3aby.com
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-4 w-4 text-primary" />
                  +20 100 123 4567
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary" />
                  {language === "ar" ? "القاهرة، مصر" : "Cairo, Egypt"}
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} {language === "ar" ? "ملعبي" : "Mal3aby"}.{" "}
              {language === "ar" ? "جميع الحقوق محفوظة" : "All rights reserved"}.
            </p>
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                className="rounded-lg"
                onClick={() => setLanguage(language === "ar" ? "en" : "ar")}
              >
                <Globe className="me-2 h-4 w-4" />
                {language === "ar" ? "English" : "العربية"}
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
