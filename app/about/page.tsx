"use client"

import Link from "next/link"
import { Users, Zap, Heart, TrendingUp, Shield, ArrowRight, ArrowLeft, Linkedin, Twitter, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/components/providers/language-provider"
import { AnimatedContainer, AnimatedCounter } from "@/components/ui/animated-container"
import { FloatingOrbs, GridBackground } from "@/components/ui/floating-elements"
import { teamMembers, analyticsData } from "@/lib/mock-data"

export default function AboutPage() {
  const { language, direction } = useLanguage()
  const ArrowIcon = direction === "rtl" ? ArrowLeft : ArrowRight

  const values = [
    {
      icon: Heart,
      title: language === "ar" ? "الشغف بالرياضة" : "Sports Passion",
      description:
        language === "ar"
          ? "نحن نحب الرياضة ونريد جعلها متاحة للجميع في كل مكان"
          : "We love sports and want to make them accessible to everyone everywhere",
      color: "from-rose-500 to-pink-600",
      bgColor: "bg-rose-500/10",
      iconColor: "text-rose-500",
    },
    {
      icon: Zap,
      title: language === "ar" ? "الابتكار المستمر" : "Continuous Innovation",
      description:
        language === "ar"
          ? "نستخدم أحدث التقنيات لتحسين تجربتك باستمرار"
          : "We use cutting-edge technology to continuously improve your experience",
      color: "from-amber-500 to-orange-600",
      bgColor: "bg-amber-500/10",
      iconColor: "text-amber-500",
    },
    {
      icon: Users,
      title: language === "ar" ? "بناء المجتمع" : "Building Community",
      description:
        language === "ar"
          ? "نبني مجتمعًا قويًا من محبي الرياضة والمنافسة الشريفة"
          : "We build a strong community of sports lovers and fair competition",
      color: "from-blue-500 to-indigo-600",
      bgColor: "bg-blue-500/10",
      iconColor: "text-blue-500",
    },
    {
      icon: Shield,
      title: language === "ar" ? "الثقة والأمان" : "Trust & Security",
      description:
        language === "ar"
          ? "نضمن أمان معاملاتك وخصوصية بياناتك بأعلى المعايير"
          : "We guarantee the security of your transactions and data privacy with highest standards",
      color: "from-emerald-500 to-teal-600",
      bgColor: "bg-emerald-500/10",
      iconColor: "text-emerald-500",
    },
  ]

  const milestones = [
    {
      year: "2022",
      title: language === "ar" ? "انطلاق الفكرة" : "The Idea Launches",
      description:
        language === "ar"
          ? "بدأت الرحلة بفكرة بسيطة لتسهيل حجز الملاعب"
          : "The journey began with a simple idea to make court booking easier",
    },
    {
      year: "2023",
      title: language === "ar" ? "إطلاق المنصة" : "Platform Launch",
      description:
        language === "ar"
          ? "أطلقنا منصتنا الأولى مع 10 ملاعب شريكة"
          : "We launched our first platform with 10 partner courts",
    },
    {
      year: "2024",
      title: language === "ar" ? "التوسع الكبير" : "Major Expansion",
      description:
        language === "ar"
          ? "توسعنا لنغطي أكثر من 50 ملعبًا في 15 مدينة"
          : "We expanded to cover over 50 courts in 15 cities",
    },
    {
      year: "2025",
      title: language === "ar" ? "الريادة الإقليمية" : "Regional Leadership",
      description:
        language === "ar"
          ? "أصبحنا المنصة الأولى لحجز الملاعب في مصر"
          : "We became the #1 court booking platform in Egypt",
    },
  ]

  return (
    <main className="min-h-screen bg-background pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <GridBackground />
        <FloatingOrbs />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

        <div className="container relative mx-auto px-4">
          <AnimatedContainer animation="slide-up">
            <div className="mx-auto max-w-4xl text-center">
              <span className="inline-block text-primary font-semibold mb-4">
                {language === "ar" ? "قصتنا" : "Our Story"}
              </span>
              <h1 className="text-4xl font-bold text-foreground md:text-5xl lg:text-6xl xl:text-7xl">
                {language === "ar" ? (
                  <>
                    نغير طريقة
                    <span className="text-gradient bg-gradient-to-r from-primary via-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                      {" "}
                      حجز الملاعب{" "}
                    </span>
                    في مصر
                  </>
                ) : (
                  <>
                    Changing How
                    <span className="text-gradient bg-gradient-to-r from-primary via-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                      {" "}
                      Courts Are Booked{" "}
                    </span>
                    in Egypt
                  </>
                )}
              </h1>
              <p className="mt-8 text-lg text-muted-foreground md:text-xl max-w-2xl mx-auto">
                {language === "ar"
                  ? "منصة ملعبي هي المنصة الأولى لحجز الملاعب الرياضية في مصر والشرق الأوسط، نسعى لجعل الرياضة متاحة للجميع."
                  : "Mal3aby is the #1 sports court booking platform in Egypt and the Middle East, striving to make sports accessible to everyone."}
              </p>
            </div>
          </AnimatedContainer>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 border-y border-border bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                value: analyticsData.totalCourts * 10,
                suffix: "+",
                label: language === "ar" ? "ملعب نشط" : "Active Courts",
              },
              {
                value: Math.floor(analyticsData.totalUsers / 1000),
                suffix: "K+",
                label: language === "ar" ? "مستخدم نشط" : "Active Users",
              },
              {
                value: Math.floor(analyticsData.totalBookings / 1000),
                suffix: "K+",
                label: language === "ar" ? "حجز مكتمل" : "Completed Bookings",
              },
              { value: 20, suffix: "+", label: language === "ar" ? "مدينة" : "Cities" },
            ].map((stat, index) => (
              <AnimatedContainer key={index} animation="scale-in" delay={index * 100}>
                <div className="text-center group">
                  <div className="text-5xl font-bold text-primary md:text-6xl transition-transform group-hover:scale-110">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-3 text-muted-foreground font-medium">{stat.label}</p>
                </div>
              </AnimatedContainer>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid gap-16 lg:grid-cols-2 items-center">
            <AnimatedContainer animation="slide-right">
              <div>
                <span className="inline-block text-primary font-semibold mb-4">
                  {language === "ar" ? "من نحن" : "Who We Are"}
                </span>
                <h2 className="text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
                  {language === "ar" ? "رحلتنا نحو التميز" : "Our Journey to Excellence"}
                </h2>
                <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
                  {language === "ar"
                    ? "بدأنا ملعبي برؤية واضحة: جعل حجز الملاعب الرياضية تجربة سهلة وممتعة للجميع. بعد سنوات من البحث والتطوير والاستماع لعملائنا، أطلقنا منصتنا الثورية التي غيرت قواعد اللعبة في سوق حجز الملاعب."
                    : "We started Mal3aby with a clear vision: make sports court booking an easy and enjoyable experience for everyone. After years of research, development, and listening to our customers, we launched our revolutionary platform that changed the game in the court booking market."}
                </p>
                <p className="mt-4 text-muted-foreground leading-relaxed text-lg">
                  {language === "ar"
                    ? "اليوم، نخدم الآلاف من اللاعبين ومئات الملاعب في جميع أنحاء مصر والمنطقة، ونسعى باستمرار للتطوير والتحسين."
                    : "Today, we serve thousands of players and hundreds of courts across Egypt and the region, and we continuously strive for development and improvement."}
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button className="rounded-xl" asChild>
                    <Link href="/auth/register">
                      {language === "ar" ? "انضم إلينا" : "Join Us"}
                      <ArrowIcon className="ms-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="outline" className="rounded-xl bg-transparent" asChild>
                    <Link href="/contact">{language === "ar" ? "تواصل معنا" : "Contact Us"}</Link>
                  </Button>
                </div>
              </div>
            </AnimatedContainer>

            <AnimatedContainer animation="slide-left">
              <div className="relative">
                <div className="aspect-square overflow-hidden rounded-3xl bg-muted">
                  <img
                    src="/placeholder.svg?height=600&width=600"
                    alt="About Mal3aby"
                    className="h-full w-full object-cover"
                  />
                </div>
                {/* Floating stats card */}
                <div className="absolute -bottom-6 -start-6 bg-card border border-border rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                      <TrendingUp className="h-7 w-7 text-primary" />
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-foreground">+{analyticsData.growthRate}%</p>
                      <p className="text-sm text-muted-foreground">
                        {language === "ar" ? "نمو سنوي" : "Annual Growth"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedContainer>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 md:py-32 bg-muted/30 border-y border-border">
        <div className="container mx-auto px-4">
          <AnimatedContainer animation="slide-up">
            <div className="text-center mb-16">
              <span className="inline-block text-primary font-semibold mb-4">
                {language === "ar" ? "رحلتنا" : "Our Journey"}
              </span>
              <h2 className="text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
                {language === "ar" ? "المحطات الرئيسية" : "Key Milestones"}
              </h2>
            </div>
          </AnimatedContainer>

          <div className="max-w-4xl mx-auto">
            {milestones.map((milestone, index) => (
              <AnimatedContainer key={index} animation="slide-up" delay={index * 150}>
                <div className="flex gap-6 mb-12 last:mb-0">
                  <div className="relative flex flex-col items-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold shadow-glow">
                      {milestone.year.slice(-2)}
                    </div>
                    {index < milestones.length - 1 && (
                      <div className="absolute top-14 w-0.5 h-full bg-gradient-to-b from-primary to-transparent" />
                    )}
                  </div>
                  <div className="flex-1 pb-12">
                    <span className="text-sm text-primary font-semibold">{milestone.year}</span>
                    <h3 className="mt-2 text-xl font-bold text-foreground">{milestone.title}</h3>
                    <p className="mt-2 text-muted-foreground">{milestone.description}</p>
                  </div>
                </div>
              </AnimatedContainer>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <AnimatedContainer animation="slide-up">
            <div className="text-center mb-16">
              <span className="inline-block text-primary font-semibold mb-4">
                {language === "ar" ? "قيمنا" : "Our Values"}
              </span>
              <h2 className="text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
                {language === "ar" ? "ما يميزنا" : "What Sets Us Apart"}
              </h2>
            </div>
          </AnimatedContainer>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <AnimatedContainer key={index} animation="scale-in" delay={index * 100}>
                <Card className="border-border/50 h-full hover:-translate-y-2 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div
                      className={`flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-110 ${value.bgColor}`}
                    >
                      <value.icon className={`h-8 w-8 ${value.iconColor}`} />
                    </div>
                    <h3 className="mt-6 text-xl font-semibold text-foreground">{value.title}</h3>
                    <p className="mt-3 text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              </AnimatedContainer>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 md:py-32 bg-muted/30 border-y border-border">
        <div className="container mx-auto px-4">
          <AnimatedContainer animation="slide-up">
            <div className="text-center mb-16">
              <span className="inline-block text-primary font-semibold mb-4">
                {language === "ar" ? "فريقنا" : "Our Team"}
              </span>
              <h2 className="text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
                {language === "ar" ? "العقول المبدعة" : "The Creative Minds"}
              </h2>
              <p className="mt-6 text-muted-foreground max-w-2xl mx-auto">
                {language === "ar"
                  ? "فريق متنوع من الخبراء المتحمسين للرياضة والتكنولوجيا"
                  : "A diverse team of experts passionate about sports and technology"}
              </p>
            </div>
          </AnimatedContainer>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member, index) => (
              <AnimatedContainer key={member.id} animation="slide-up" delay={index * 100}>
                <Card className="border-border/50 overflow-hidden group hover:-translate-y-2 transition-all duration-300">
                  <div className="aspect-square overflow-hidden bg-muted relative">
                    <img
                      src={member.image || "/placeholder.svg"}
                      alt={language === "ar" ? member.name : member.nameEn}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    {/* Social overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6 gap-3">
                      {member.social.linkedin && (
                        <a
                          href={member.social.linkedin}
                          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm hover:bg-primary transition-colors"
                        >
                          <Linkedin className="h-5 w-5 text-white" />
                        </a>
                      )}
                      {member.social.twitter && (
                        <a
                          href={member.social.twitter}
                          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm hover:bg-primary transition-colors"
                        >
                          <Twitter className="h-5 w-5 text-white" />
                        </a>
                      )}
                    </div>
                  </div>
                  <CardContent className="p-6 text-center">
                    <h3 className="font-semibold text-foreground text-lg">
                      {language === "ar" ? member.name : member.nameEn}
                    </h3>
                    <p className="mt-1 text-sm text-primary font-medium">
                      {language === "ar" ? member.role : member.roleEn}
                    </p>
                    <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
                      {language === "ar" ? member.bio : member.bioEn}
                    </p>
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
            <Card className="border-0 bg-gradient-to-br from-primary via-emerald-600 to-cyan-600 overflow-hidden relative">
              <FloatingOrbs className="opacity-20" />
              <CardContent className="relative p-12 md:p-20 text-center">
                <h2 className="text-3xl font-bold text-white md:text-4xl lg:text-5xl">
                  {language === "ar" ? "انضم لعائلة ملعبي اليوم" : "Join the Mal3aby Family Today"}
                </h2>
                <p className="mt-6 text-white/80 max-w-2xl mx-auto text-lg">
                  {language === "ar"
                    ? "كن جزءًا من ثورة حجز الملاعب الرياضية وانضم لآلاف اللاعبين السعداء"
                    : "Be part of the sports court booking revolution and join thousands of happy players"}
                </p>
                <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" variant="secondary" className="rounded-xl h-14 px-10" asChild>
                    <Link href="/auth/register">
                      {language === "ar" ? "ابدأ مجانًا" : "Start Free"}
                      <ArrowIcon className="ms-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-xl h-14 px-10 bg-white/10 border-white/30 text-white hover:bg-white/20"
                    asChild
                  >
                    <Link href="/contact">
                      <Mail className="me-2 h-5 w-5" />
                      {language === "ar" ? "تواصل معنا" : "Contact Us"}
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </AnimatedContainer>
        </div>
      </section>
    </main>
  )
}
