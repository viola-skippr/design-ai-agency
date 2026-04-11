"use client"

import {
  ArrowRight,
  Bot,
  Briefcase,
  Check,
  FileText,
  Layers,
  MessageCircle,
  Palette,
  Paperclip,
  PenTool,
  Send,
  Shield,
  Star,
  Target,
  Users,
  Zap,
} from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { cn } from "@/lib/utils"
import { CountUp } from "@/components/count-up"
import { Navbar } from "@/components/navbar"

/* ─── Helpers ─── */

function SectionHeader({
  badge,
  title,
  description,
  align = "center",
}: {
  badge?: string
  title: string
  description?: string
  align?: "center" | "left"
}) {
  return (
    <div
      className={cn("flex flex-col gap-4", align === "center" && "items-center text-center")}
    >
      {badge && (
        <Badge
          className="w-fit bg-secondary/10 text-xs font-medium uppercase text-secondary"
        >
          {badge}
        </Badge>
      )}
      <h2 className="max-w-2xl text-3xl text-balance sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  )
}

/* ─── Chat Preview ─── */

function ChatPreview() {
  const messages = [
    {
      role: "client",
      name: "Sarah K.",
      text: "Hi! We need the homepage hero updated — can we try a darker palette?",
      time: "2:14 PM",
    },
    {
      role: "ai",
      name: "DesignBot",
      text: "Got it, Sarah. I've flagged this for Alex (your designer). Based on your brand guide, here are 3 dark palette options I've pre-generated for review.",
      time: "2:14 PM",
      isAi: true,
    },
    {
      role: "designer",
      name: "Alex M.",
      text: "Love option B — I'll refine it and have a polished version in your inbox by 4 PM.",
      time: "2:18 PM",
    },
    {
      role: "ai",
      name: "DesignBot",
      text: "Deadline set: 4:00 PM today. Sarah, you'll get a notification when it's ready for approval.",
      time: "2:18 PM",
      isAi: true,
    },
  ]

  return (
    <Card className="overflow-hidden py-0 ring-0">
      <div className="flex items-center gap-2 bg-primary px-4 py-3">
        <MessageCircle className="size-4 text-primary-foreground" aria-hidden="true" />
        <span className="text-sm font-medium text-primary-foreground">
          Project: Brand Refresh — Hero Section
        </span>
        <Badge className="ml-auto bg-primary-foreground/20 text-xs text-primary-foreground">
          Live
        </Badge>
      </div>
      <CardContent className="flex flex-col gap-3 p-4">
        {messages.map((msg, i) => (
          <div key={i} className={cn("flex gap-2", !msg.isAi && "flex-row-reverse")}>
            <div
              className={cn(
                "flex size-6 shrink-0 items-center justify-center rounded-full text-[10px]",
                msg.isAi ? "bg-primary text-primary-foreground" : "bg-muted font-medium"
              )}
            >
              {msg.isAi ? "AI" : msg.name.split(" ").map((n) => n[0]).join("")}
            </div>
            <div
              className={cn(
                "max-w-[80%] rounded-lg px-3 py-2",
                msg.isAi ? "rounded-tl-sm bg-muted" : "rounded-tr-sm bg-primary/10"
              )}
            >
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold">{msg.name}</span>
                {msg.isAi && (
                  <Badge variant="outline" className="h-4 px-1.5 text-[10px]">
                    AI
                  </Badge>
                )}
                <span className="text-[10px] text-muted-foreground">
                  {msg.time}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-pretty text-muted-foreground">
                {msg.text}
              </p>
            </div>
          </div>
        ))}
        <Separator className="my-1" />
        <div className="flex items-center gap-2">
          <Button size="icon" variant="ghost" disabled aria-label="Attach file">
            <Paperclip className="size-4" />
          </Button>
          <Input
            placeholder="Type a message..."
            className="text-sm"
            disabled
          />
          <Button size="icon" variant="ghost" disabled aria-label="Send message">
            <Send className="size-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

/* ─── Page ─── */

export default function AgencyPage() {
  return (
    <div className="min-h-dvh bg-background">
      <Navbar />

      <main>
        {/* ── Hero ── */}
        <section className="relative overflow-hidden border-b">
          <div className="pointer-events-none absolute inset-0 bg-primary/[0.03]" />
          <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-8 px-6 py-28 text-center sm:py-36">
            <h1 className="font-heading text-4xl font-light leading-[1.1] text-balance sm:text-5xl lg:text-6xl">
              AI eliminates the friction.
              <br />
              <span className="text-primary">Designers earn more. Clients waste less.</span>
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
              Communication eats 40% of every design project. Our AI handles the back-and-forth.
            </p>

            <div className="flex flex-col items-center gap-3 sm:flex-row">
              <a
                href="#quote"
                className={buttonVariants({ size: "lg", className: "h-12 px-6 text-base" })}
              >
                Get a Quote in 60 Seconds
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#for-designers"
                className={buttonVariants({ size: "lg", variant: "secondary", className: "h-12 px-6 text-base" })}
              >
                Join as a Designer
                <PenTool className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-muted-foreground">
              {[
                "40% less communication overhead",
                "Designers keep more of every project",
                "Every client dollar goes to real design work",
              ].map((item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-primary" aria-hidden="true" /> {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── Stats ── */}
        <section className="relative border-b">
          <img
            src="/stats-bg.jpg"
            alt=""
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/80" />
          <div className="relative mx-auto grid max-w-5xl grid-cols-2 gap-12 px-6 py-24 sm:grid-cols-4">
            {[
              { value: "40%", label: "Communication cost eliminated" },
              { value: "3.2x", label: "More billable hours for designers" },
              { value: "$0", label: "Wasted on misaligned revisions" },
              { value: "$4.2M", label: "Earned by designers — not middlemen" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center gap-2 text-center"
              >
                <CountUp
                  value={stat.value}
                  className="font-heading text-6xl tabular-nums text-white sm:text-7xl"
                />
                <span className="text-base text-white/70">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ── How It Works ── */}
        <section id="how-it-works" className="border-b py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeader
              badge="How It Works"
              title="Zero wasted conversations. Maximum design output."
              description="Traditional design projects lose 40% of budget to miscommunication, revision loops, and admin. Our AI compresses that to near zero — so designers earn more per hour and clients get more design per dollar."
            />
            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  step: "01",
                  icon: FileText,
                  title: "Brief Once, Perfectly",
                  desc: "AI extracts exactly what the designer needs from your brief — no 5-email clarification threads.",
                },
                {
                  step: "02",
                  icon: Target,
                  title: "Perfect Match, No Bidding",
                  desc: "Designers get projects that fit their strengths. Clients get talent matched to their budget. No wasted proposals.",
                },
                {
                  step: "03",
                  icon: MessageCircle,
                  title: "AI Translates, Not Relays",
                  desc: "Vague feedback becomes actionable direction. Scope creep gets flagged before it costs anyone money.",
                },
                {
                  step: "04",
                  icon: Check,
                  title: "First Draft, Not Fifth",
                  desc: "Better communication upfront means fewer revision rounds — designers deliver faster, clients pay for design not rework.",
                },
              ].map((item) => (
                <Card
                  key={item.step}
                  className="group relative overflow-hidden"
                >
                  <span className="absolute right-4 top-4 text-5xl font-black leading-none text-primary/5">
                    {item.step}
                  </span>
                  <CardHeader className="gap-3">
                    <div className="flex size-10 items-center justify-center rounded-full bg-primary/10">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
                      {item.desc}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ── Dual Audience Tabs ── */}
        <section className="border-b py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeader
              badge="Built for Both Sides"
              title="Designers earn more. Clients get more."
              description="When AI removes the communication tax, everyone wins. Designers keep more of every project. Clients get design — not overhead."
            />
            <Tabs defaultValue="clients" className="mt-14">
              <TabsList className="mx-auto grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="clients" className="gap-2">
                  <Briefcase className="h-4 w-4" /> For Clients
                </TabsTrigger>
                <TabsTrigger value="designers" className="gap-2">
                  <PenTool className="h-4 w-4" /> For Designers
                </TabsTrigger>
              </TabsList>

              <TabsContent value="clients" id="for-clients" className="mt-10">
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    {
                      icon: Zap,
                      title: "Every Dollar to Design",
                      desc: "No budget lost to miscommunication. AI ensures your brief is crystal clear before work starts — so you pay for design, not confusion.",
                    },
                    {
                      icon: Bot,
                      title: "AI Kills the Back-and-Forth",
                      desc: "Our AI translates your feedback into precise design direction. No more 15-email threads to say 'make it pop.'",
                    },
                    {
                      icon: Users,
                      title: "Pre-Vetted, Pre-Matched",
                      desc: "Skip the sourcing. AI matches you with designers who fit your style, budget, and timeline — first try.",
                    },
                    {
                      icon: Shield,
                      title: "Scope-Protected Budget",
                      desc: "AI flags scope creep before it costs you money. Every change is quoted upfront — no surprise invoices.",
                    },
                    {
                      icon: Target,
                      title: "First Draft Accuracy",
                      desc: "Better briefs mean better first drafts. Clients see 60% fewer revision rounds compared to traditional agencies.",
                    },
                    {
                      icon: FileText,
                      title: "Transparent Value",
                      desc: "See exactly where your money goes. Every deliverable, every hour, every revision — fully visible.",
                    },
                  ].map((feature) => (
                    <Card key={feature.title}>
                      <CardHeader className="gap-2 pb-2">
                        <div className="flex size-9 items-center justify-center rounded-full bg-primary/10">
                          <feature.icon className="h-4.5 w-4.5 text-primary" />
                        </div>
                        <CardTitle className="text-base">
                          {feature.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
                          {feature.desc}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent
                value="designers"
                id="for-designers"
                className="mt-10"
              >
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    {
                      icon: Briefcase,
                      title: "More Design, Less Admin",
                      desc: "AI handles client communication, follow-ups, and invoicing. You spend 90%+ of your time in Figma — not Gmail.",
                    },
                    {
                      icon: Zap,
                      title: "Maximize Your Hourly Rate",
                      desc: "No communication overhead means more billable hours per project. Designers on our platform earn 3.2x more per hour worked.",
                    },
                    {
                      icon: MessageCircle,
                      title: "AI Clarifies, You Execute",
                      desc: "Vague client feedback gets translated into actionable design direction by AI — before it reaches you. No guesswork.",
                    },
                    {
                      icon: Shield,
                      title: "Scope Creep Protection",
                      desc: "AI detects scope changes and auto-generates change orders. You never do free work again.",
                    },
                    {
                      icon: Star,
                      title: "Get Paid for Your Craft",
                      desc: "Funds held in escrow. Milestone-based payouts. No chasing invoices — the money is already there.",
                    },
                    {
                      icon: Layers,
                      title: "Better Projects, Less Hustle",
                      desc: "No bidding wars or cold outreach. AI matches you with clients who value your style and pay your rate.",
                    },
                  ].map((feature) => (
                    <Card key={feature.title}>
                      <CardHeader className="gap-2 pb-2">
                        <div className="flex size-9 items-center justify-center rounded-full bg-primary/10">
                          <feature.icon className="h-4.5 w-4.5 text-primary" />
                        </div>
                        <CardTitle className="text-base">
                          {feature.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
                          {feature.desc}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* ── AI Communication Preview ── */}
        <section className="border-b bg-secondary/[0.04] py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid items-center gap-14 lg:grid-cols-2">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-4">
                  <Badge className="w-fit bg-secondary/10 text-xs font-medium uppercase text-secondary">
                    The Communication Engine
                  </Badge>
                  <h2 className="max-w-2xl text-3xl text-balance sm:text-4xl">
                    AI does the talking. Humans do the creating.
                  </h2>
                  <p className="max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
                    The #1 cost in design isn&apos;t talent — it&apos;s miscommunication. DesignBot eliminates the translation gap between what clients mean and what designers hear.
                  </p>
                </div>
                <ul className="flex flex-col gap-3.5">
                  {[
                    "Turns rambling feedback into 3 clear action items — designers never guess what to fix",
                    "Auto-detects scope changes and generates quotes before free work happens",
                    "Designers stay in flow — AI batches and prioritizes client messages",
                    "Clients get real-time status without pinging the designer",
                    "Reduces average revision rounds from 5 to 2 — saving both sides time and money",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="leading-relaxed text-muted-foreground">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <ChatPreview />
            </div>
          </div>
        </section>

        {/* ── Testimonials ── */}
        <section className="border-b bg-muted/20 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeader
              badge="Testimonials"
              title="Trusted by teams and freelancers"
            />
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  quote:
                    "We replaced our entire freelancer sourcing process with DesignAI. The quoting is instant, the matching is spot-on, and the AI keeps projects moving without us nagging anyone.",
                  name: "Rachel T.",
                  role: "Head of Marketing, Finova",
                  type: "Client",
                  avatar: "https://i.pravatar.cc/80?img=47",
                  initials: "RT",
                },
                {
                  quote:
                    "I went from spending 40% of my time on admin to almost zero. The AI handles client comms, invoices, and scheduling. I just open Figma and design.",
                  name: "Marcus L.",
                  role: "Freelance Brand Designer",
                  type: "Designer",
                  avatar: "https://i.pravatar.cc/80?img=12",
                  initials: "ML",
                },
                {
                  quote:
                    "The quote accuracy is surprisingly good. We've used it for 12 projects — the final cost was within 10% of the AI estimate every time.",
                  name: "David K.",
                  role: "Product Lead, Arcline",
                  type: "Client",
                  avatar: "https://i.pravatar.cc/80?img=33",
                  initials: "DK",
                },
              ].map((t) => (
                <Card key={t.name} className="flex flex-col">
                  <CardContent className="flex flex-1 flex-col gap-4 pt-6">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="size-4 fill-primary text-primary"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="flex-1 text-sm leading-relaxed text-pretty text-muted-foreground">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar className="size-10">
                          <AvatarImage src={t.avatar} alt={t.name} />
                          <AvatarFallback>{t.initials}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-semibold">{t.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {t.role}
                          </p>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {t.type}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section id="faq" className="border-b py-24">
          <div className="mx-auto max-w-3xl px-6">
            <SectionHeader badge="FAQ" title="Common questions" />
            <Accordion className="mt-12">
              {[
                {
                  q: "How does the AI quoting work?",
                  a: "Our pricing engine analyzes your project type, complexity, page count, and timeline against thousands of past projects. It generates a range estimate in seconds. A human reviews and finalizes the quote within 24 hours.",
                },
                {
                  q: "How are designers vetted?",
                  a: "Every designer goes through a 3-step process: portfolio review by our creative team, a timed skill assessment, and a paid trial project. Only about 12% of applicants are accepted.",
                },
                {
                  q: "What if I'm not happy with the designer?",
                  a: "We'll reassign your project to a new designer at no additional cost. Our AI matching improves over time based on your feedback, so subsequent matches get more accurate.",
                },
                {
                  q: "How does the AI communication assistant work?",
                  a: "DesignBot lives in every project channel. It summarizes long messages into action items, sends deadline reminders, generates status updates, and flags potential scope creep. Both clients and designers can interact with it.",
                },
                {
                  q: "What's the typical turnaround time?",
                  a: "It depends on project complexity. Landing pages typically take 5–7 business days, full websites 2–4 weeks, and brand identities 2–3 weeks. Rush delivery is available at a premium.",
                },
                {
                  q: "How do designers get paid?",
                  a: "Client funds are held in escrow. Designers are paid upon milestone completion — typically 50% at first draft approval and 50% at final delivery. Payouts process within 3 business days.",
                },
                {
                  q: "Can I hire the same designer again?",
                  a: "Absolutely. You can favorite designers and request them directly for future projects. Repeat pairings get a 5% loyalty discount.",
                },
              ].map((item, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left text-sm font-medium">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* ── Final CTA ── */}
        <section className="border-b py-24">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 text-center">
            <h2 className="text-3xl text-balance sm:text-4xl">
              Stop paying for miscommunication.
            </h2>
            <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
              Designers: earn more per hour by letting AI handle the admin.
              Clients: get more design per dollar when communication costs disappear.
            </p>
            <div className="flex flex-col items-center gap-3 sm:flex-row">
              <a
                href="#quote"
                className={buttonVariants({ size: "lg", className: "h-12 px-6 text-base" })}
              >
                Get a Free Quote
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
              <Button
                size="lg"
                variant="secondary"
                className="h-12 px-6 text-base"
              >
                Apply as a Designer
                <PenTool className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              No commitment required. Cancel anytime.
            </p>
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="bg-muted/30 py-14">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex size-8 items-center justify-center rounded-full bg-primary">
                    <Palette className="h-4 w-4 text-primary-foreground" aria-hidden="true" />
                  </div>
                  <span className="font-heading text-xl">
                    DesignAI
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
                  AI-powered design agency connecting clients with world-class
                  freelance designers.
                </p>
              </div>
              {[
                {
                  title: "For Clients",
                  links: [
                    "How It Works",
                    "Get a Quote",
                    "Browse Designers",
                    "Case Studies",
                  ],
                },
                {
                  title: "For Designers",
                  links: [
                    "Apply to Join",
                    "Designer FAQ",
                    "Payment Info",
                    "Success Stories",
                  ],
                },
                {
                  title: "Company",
                  links: [
                    "About",
                    "Blog",
                    "Privacy Policy",
                    "Terms of Service",
                  ],
                },
              ].map((col) => (
                <div key={col.title} className="flex flex-col gap-3">
                  <span className="text-sm font-semibold">{col.title}</span>
                  <nav className="flex flex-col gap-2.5">
                    {col.links.map((link) => (
                      <a
                        key={link}
                        href="#"
                        className="text-sm text-muted-foreground hover:text-foreground"
                      >
                        {link}
                      </a>
                    ))}
                  </nav>
                </div>
              ))}
            </div>
            <Separator className="my-10" />
            <p className="text-center text-xs text-muted-foreground">
              &copy; 2026 DesignAI. All rights reserved.
            </p>
          </div>
        </footer>
      </main>
    </div>
  )
}
