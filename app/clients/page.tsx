"use client"

import {
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileText,
  MessageCircle,
  Palette,
  PenTool,
  Send,
  Shield,
  Sparkles,
  Star,
  Target,
  Upload,
  Users,
  Zap,
} from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import { WhatsAppIcon, TelegramIcon, SlackIcon, IMessageIcon } from "@/components/brand-icons"
import { cn } from "@/lib/utils"
import { Navbar } from "@/components/navbar"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"

/* ─── Platform Preview: Brief Builder ─── */

function BriefPreview() {
  return (
    <Card className="overflow-hidden py-0 ring-0">
      <div className="flex items-center gap-2 bg-primary px-4 py-3">
        <Bot className="size-4 text-primary-foreground" aria-hidden="true" />
        <span className="text-sm font-medium text-primary-foreground">DesignAI Agent</span>
        <Badge className="ml-auto bg-primary-foreground/20 text-xs text-primary-foreground">
          New Brief
        </Badge>
      </div>
      <CardContent className="flex flex-col gap-3 p-4">
        {/* AI greeting */}
        <div className="flex items-start gap-2">
          <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
            AI
          </div>
          <div className="rounded-lg rounded-tl-sm bg-muted px-3 py-2">
            <p className="text-xs text-pretty">
              Hi! Ready to submit a new design request. What type of design do you need?
            </p>
          </div>
        </div>

        {/* User picks project type */}
        <div className="flex justify-end">
          <div className="rounded-lg rounded-tr-sm bg-primary/10 px-3 py-2">
            <p className="text-xs">Website Design</p>
          </div>
        </div>

        {/* AI asks priority */}
        <div className="flex items-start gap-2">
          <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
            AI
          </div>
          <div className="rounded-lg rounded-tl-sm bg-muted px-3 py-2">
            <p className="text-xs text-pretty">
              Got it — website design. What&apos;s the priority for this request?
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {["Standard", "High", "Urgent"].map((t, i) => (
                <Badge
                  key={t}
                  variant={i === 0 ? "default" : "outline"}
                  className="text-[10px]"
                >
                  {t}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* User describes project */}
        <div className="flex justify-end">
          <div className="max-w-[75%] rounded-lg rounded-tr-sm bg-primary/10 px-3 py-2">
            <p className="text-xs text-pretty">
              Modern marketing site for our fintech startup. Clean, trustworthy feel. Target audience is small business owners.
            </p>
          </div>
        </div>

        {/* AI confirms + fields summary */}
        <div className="flex items-start gap-2">
          <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
            AI
          </div>
          <div className="rounded-lg rounded-tl-sm bg-muted px-3 py-2">
            <p className="text-xs font-medium">Here&apos;s your request summary:</p>
            <div className="mt-2 flex flex-col gap-1.5 rounded border bg-background p-2">
              {[
                ["Type", "Website Design"],
                ["Priority", "Standard"],
                ["Plan", "Pro — included in subscription"],
                ["Pages", "~8 pages"],
                ["Style", "Clean, modern, trustworthy"],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-4">
                  <span className="text-[10px] text-muted-foreground">{label}</span>
                  <span className="text-[10px] font-medium">{value}</span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[10px] text-muted-foreground">
              Finding your best designer matches now...
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

/* ─── Platform Preview: AI Matching ─── */

function MatchPreview() {
  const designers = [
    {
      name: "Alex M.",
      avatar: "https://i.pravatar.cc/80?img=12",
      specialty: "Web & SaaS Design",
      match: 97,
      rate: "$85/hr",
      projects: 142,
    },
    {
      name: "Sarah K.",
      avatar: "https://i.pravatar.cc/80?img=47",
      specialty: "Brand & Marketing",
      match: 93,
      rate: "$75/hr",
      projects: 98,
    },
    {
      name: "James R.",
      avatar: "https://i.pravatar.cc/80?img=33",
      specialty: "Fintech & Dashboard",
      match: 89,
      rate: "$90/hr",
      projects: 67,
    },
  ]

  return (
    <Card className="overflow-hidden py-0 ring-0">
      <div className="flex items-center gap-2 bg-primary px-4 py-3">
        <Target className="size-4 text-primary-foreground" aria-hidden="true" />
        <span className="text-sm font-medium text-primary-foreground">Designer Matches</span>
        <Badge className="ml-auto bg-primary-foreground/20 text-xs text-primary-foreground">
          3 matches found
        </Badge>
      </div>
      <CardContent className="flex flex-col gap-3 p-4">
        {designers.map((d, i) => (
          <div
            key={d.name}
            className={cn("flex items-center gap-3 rounded-lg border p-3", i === 0 ? "border-primary/30 bg-primary/5" : "bg-background")}
          >
            <Avatar className="size-10">
              <AvatarImage src={d.avatar} alt={d.name} />
              <AvatarFallback>
                {d.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold">{d.name}</span>
                {i === 0 && (
                  <Badge className="h-4 px-1.5 text-[10px]">Best Match</Badge>
                )}
              </div>
              <span className="text-xs text-muted-foreground">
                {d.specialty}
              </span>
            </div>
            <div className="flex flex-col items-end gap-0.5">
              <span className="text-sm font-bold text-primary">{d.match}%</span>
              <span className="text-[10px] text-muted-foreground">
                {d.rate} · {d.projects} projects
              </span>
            </div>
          </div>
        ))}
        <div className="flex items-center gap-2 rounded-lg bg-muted/30 p-2.5">
          <CheckCircle2 className="size-4 text-primary" aria-hidden="true" />
          <span className="text-xs text-muted-foreground">
            Match score based on style, budget, availability, and past client
            ratings
          </span>
        </div>
      </CardContent>
    </Card>
  )
}

/* ─── Platform Preview: Project Tracking ─── */

function TrackingPreview() {
  return (
    <Card className="overflow-hidden py-0 ring-0">
      <div className="flex items-center gap-2 bg-primary px-4 py-3">
        <Bot className="size-4 text-primary-foreground" aria-hidden="true" />
        <span className="text-sm font-medium text-primary-foreground">
          Project: Finova Website
        </span>
        <Badge className="ml-auto bg-primary-foreground/20 text-xs text-primary-foreground">
          In Progress
        </Badge>
      </div>
      <CardContent className="flex flex-col gap-3 p-4">
        <div className="flex items-start gap-2">
          <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
            AI
          </div>
          <div className="rounded-lg rounded-tl-sm bg-muted px-3 py-2">
            <p className="text-xs font-medium">Milestone 2 complete — Visual Design Round 1</p>
            <p className="mt-1 text-xs text-pretty text-muted-foreground">
              Alex has finished the first round. Here are your deliverables:
            </p>
            <div className="mt-2 flex flex-col gap-1.5">
              <a href="#" className="flex items-center gap-2 rounded border bg-background px-2.5 py-1.5 text-xs hover:bg-muted">
                <svg className="size-4 shrink-0 text-[#0ACF83]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.354-3.019-3.019-3.019h-3.117V7.51zM8.148 24c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.014 4.539-4.588 4.539zm0-7.51H6.13v-.049h2.018c1.665 0 3.019 1.355 3.019 3.019v.049c0 1.665-1.328 3.019-3.019 3.019v.001c-1.665 0-3.019-1.354-3.019-3.019v-.049c0-1.31.849-2.429 2.028-2.838l.991-.133zM8.148 8.981c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981H8.148zm0-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.019 3.019 3.019h3.117V1.471H8.148z" /></svg>
                <span className="font-medium">Figma</span>
                <span className="text-muted-foreground">Homepage & inner pages</span>
              </a>
              <a href="#" className="flex items-center gap-2 rounded border bg-background px-2.5 py-1.5 text-xs hover:bg-muted">
                <svg className="size-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.15 14.55V4.12h5.32l-.02.01 5.3-.01v10.43H4.15z" fill="none" /><path d="M9.46 4.12h5.32v10.43H9.46z" fill="#0066DA" /><path d="M4.15 4.12h5.31v10.43H4.15z" fill="#00AC47" /><path d="M9.46 9.88h5.32v4.67H9.46z" fill="#00832D" /><path d="M14.77 4.12h5.07v10.43h-5.07V4.12z" fill="#2684FC" /><path d="M14.77 9.88h5.08v4.67h-5.08z" fill="#0066DA" /><path d="M4.15 14.55h5.31v5.33H4.15v-5.33z" fill="#00AC47" /><path d="M4.15 9.88h5.31v4.67H4.15z" fill="#00832D" /><path d="M9.46 14.55h5.32v5.33H9.46z" fill="#EA4335" /><path d="M14.77 14.55h5.08v5.33h-5.08v-5.33z" fill="#2684FC" /></svg>
                <span className="font-medium">Google Drive</span>
                <span className="text-muted-foreground">Brand assets & exports</span>
              </a>
              <a href="#" className="flex items-center gap-2 rounded border bg-background px-2.5 py-1.5 text-xs hover:bg-muted">
                <svg className="size-4 shrink-0 text-muted-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
                <span className="font-medium">PDF</span>
                <span className="text-muted-foreground">Style guide document</span>
              </a>
            </div>
          </div>
        </div>

        <div className="flex items-start justify-end gap-2">
          <div className="max-w-[75%] rounded-lg rounded-tr-sm bg-primary/10 px-3 py-2">
            <p className="text-xs text-pretty">
              Can I get the hero as PNG and SVG? And try a warmer background?
            </p>
          </div>
          <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-[10px] font-medium">
            You
          </div>
        </div>

        <div className="flex items-start gap-2">
          <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
            AI
          </div>
          <div className="rounded-lg rounded-tl-sm bg-muted px-3 py-2">
            <p className="text-xs text-pretty">
              PNG &amp; SVG exported! Warmer background flagged for Alex — ETA 2 hours.
            </p>
            <div className="mt-2 flex gap-2">
              <div className="flex items-center gap-1.5 rounded border bg-background px-2 py-1">
                <span className="text-[10px] font-medium">hero.png</span>
                <span className="text-[10px] text-muted-foreground">2.4 MB</span>
              </div>
              <div className="flex items-center gap-1.5 rounded border bg-background px-2 py-1">
                <span className="text-[10px] font-medium">hero.svg</span>
                <span className="text-[10px] text-muted-foreground">48 KB</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

/* ─── Page ─── */

export default function ClientsPage() {
  return (
    <div className="min-h-dvh bg-background">
      <Navbar />

      <main>
        {/* ── Refund Banner ── */}
        <div className="border-b bg-primary px-6 py-2.5 text-center text-sm font-medium text-primary-foreground">
          Try your first month risk-free — full refund if you&apos;re not satisfied. No questions asked.
        </div>

        {/* ── Hero ── */}
        <section className="relative overflow-hidden border-b">
          <div className="pointer-events-none absolute inset-0 bg-primary/[0.03]" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 sm:py-28 lg:grid-cols-2">
            {/* Left — Copy */}
            <div className="flex flex-col gap-6">
              <h1 className="font-heading text-4xl font-light leading-[1.1] text-balance sm:text-5xl lg:text-6xl">
                Human designers.
                <br />
                <span className="text-primary">AI handles the rest.</span>
              </h1>
              <p className="max-w-lg text-lg leading-relaxed text-pretty text-muted-foreground">
                Subscribe and get unlimited access to vetted designers. AI manages
                communication, answers your questions 24/7, and handles minor
                changes instantly — one monthly fee, no project quotes needed.
              </p>
              <a
                href="#steps"
                className={buttonVariants({
                  size: "lg",
                  className: "h-14 w-fit px-8 text-lg",
                })}
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
              </a>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                {[
                  "AI responds to you 24/7",
                  "One subscription, unlimited requests",
                  "Human creativity + AI efficiency",
                ].map((item) => (
                  <span key={item} className="flex items-center gap-1.5">
                    <Check className="size-4 text-primary" aria-hidden="true" /> {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Right — Image */}
            <div className="relative">
              <div className="overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src="/hero-handshake.jpg"
                  alt="Two business professionals shaking hands"
                  className="h-auto w-full object-cover"
                />
              </div>
              {/* Floating card overlay — comms apps */}
              <div className="absolute -bottom-4 -left-4 rounded-xl border bg-background/95 p-4 shadow-lg sm:-bottom-6 sm:-left-6">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-full bg-primary/8">
                    <MessageCircle className="size-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Chat from anywhere</p>
                    <p className="text-xs text-muted-foreground">
                      WhatsApp, Telegram, Slack & more
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Steps ── */}
        <section id="steps" className="border-b py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col items-center gap-4 text-center">
              <Badge
                variant="outline"
                className="text-xs font-medium uppercase"
              >
                How It Works
              </Badge>
              <h2 className="max-w-2xl text-3xl text-balance sm:text-4xl">
                Subscribe, request, receive — repeat
              </h2>
              <p className="max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
                Pick a plan. Submit unlimited design requests. A real designer
                crafts your vision while AI handles everything in between.
              </p>
            </div>

            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  step: 1,
                  icon: FileText,
                  title: "Pick a plan that fits your needs",
                  desc: "Choose a subscription tier. One predictable monthly fee — no per-project quotes or surprise charges.",
                  time: "2 minutes",
                },
                {
                  step: 2,
                  icon: Target,
                  title: "Submit requests, get matched instantly",
                  desc: "Describe what you need. AI matches your request to a vetted human designer who fits your style. Unlimited requests included.",
                  time: "Under 24 hours",
                },
                {
                  step: 3,
                  icon: MessageCircle,
                  title: "AI is your 24/7 point of contact",
                  desc: "Get instant answers anytime. AI handles minor tweaks on the spot and routes bigger decisions to your designer.",
                  time: "24/7 — always on",
                },
                {
                  step: 4,
                  icon: CheckCircle2,
                  title: "Receive, revise, repeat",
                  desc: "Review deliverables, request revisions, and download. All source files included. Submit your next request anytime.",
                  time: "Unlimited",
                },
              ].map((item) => (
                <Card key={item.step} className="py-0">
                  <CardContent className="flex flex-col gap-3 p-6">
                    <div className="flex size-10 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground">
                      {item.step}
                    </div>
                    <h3 className="text-base font-medium leading-snug">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.desc}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ── Reach Us Anywhere ── */}
        <section className="border-b py-24">
          <div className="mx-auto max-w-3xl px-6">
            <div className="flex flex-col items-center gap-6 text-center">
              <Badge
                className="w-fit bg-secondary/10 text-xs font-medium uppercase text-secondary"
              >
                Talk to Your AI Agent
              </Badge>
              <h2 className="text-3xl text-balance sm:text-4xl">
                Message us from the app you already use
              </h2>
              <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
                Our AI agent lives where you do. Send a message and get instant
                answers, request changes, check project status, and approve
                deliverables without ever opening another tool.
              </p>

              <div className="flex gap-3">
                {[
                  { name: "WhatsApp", icon: WhatsAppIcon, color: "text-[#25D366]" },
                  { name: "Telegram", icon: TelegramIcon, color: "text-[#26A5E4]" },
                  { name: "Slack", icon: SlackIcon, color: "text-[#4A154B]" },
                  { name: "iMessage", icon: IMessageIcon, color: "text-[#34C759]" },
                ].map((app) => (
                  <div
                    key={app.name}
                    className="flex items-center gap-2.5 rounded-lg border bg-background px-4 py-2.5"
                  >
                    <app.icon className={cn("size-5", app.color)} />
                    <span className="text-sm font-medium">{app.name}</span>
                  </div>
                ))}
              </div>

              <ul className="mt-2 grid gap-x-10 gap-y-3 text-left sm:grid-cols-2">
                {[
                  "AI responds in seconds, 24/7",
                  "Minor changes handled instantly",
                  "Check status with a single message",
                  "Approve deliverables from chat",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── Platform Preview ── */}
        <section id="platform" className="border-b bg-secondary/[0.04] py-24">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="max-w-2xl text-3xl text-balance sm:text-4xl">
              See exactly what you get
            </h2>

            <Carousel opts={{ loop: true }} className="mt-12">
              <CarouselContent>
                {/* Slide 1: Brief */}
                <CarouselItem>
                  <div className="grid items-start gap-10 lg:grid-cols-2">
                    <div className="flex flex-col gap-4">
                      <Badge variant="outline" className="w-fit text-xs font-medium">
                        1 / 3
                      </Badge>
                      <h3 className="text-2xl text-balance">
                        Submit requests through chat
                      </h3>
                      <p className="text-base leading-relaxed text-pretty text-muted-foreground">
                        Just talk to our AI agent. Describe what you need, set
                        priority, and AI structures the brief and matches you —
                        all included in your subscription.
                      </p>
                      <ul className="flex flex-col gap-2">
                        {[
                          "Conversational — no forms or templates",
                          "Unlimited requests on your plan",
                          "AI structures the brief before matching",
                          "Attach files, links, and brand assets anytime",
                        ].map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-sm"
                          >
                            <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
                            <span className="text-muted-foreground">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <BriefPreview />
                  </div>
                </CarouselItem>

                {/* Slide 2: Matching */}
                <CarouselItem>
                  <div className="grid items-start gap-10 lg:grid-cols-2">
                    <div className="flex flex-col gap-4">
                      <Badge variant="outline" className="w-fit text-xs font-medium">
                        2 / 3
                      </Badge>
                      <h3 className="text-2xl text-balance">
                        Smart designer matching
                      </h3>
                      <p className="text-base leading-relaxed text-pretty text-muted-foreground">
                        AI analyzes your brief against 500+ vetted designers and
                        ranks them by style fit, relevant experience, budget
                        alignment, and availability. No browsing, no bidding.
                      </p>
                      <ul className="flex flex-col gap-2">
                        {[
                          "Match scores based on 12+ criteria",
                          "See past work relevant to your project",
                          "Transparent rates — no hidden markups",
                          "Average time to first match: under 24 hours",
                        ].map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-sm"
                          >
                            <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
                            <span className="text-muted-foreground">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <MatchPreview />
                  </div>
                </CarouselItem>

                {/* Slide 3: Tracking */}
                <CarouselItem>
                  <div className="grid items-start gap-10 lg:grid-cols-2">
                    <div className="flex flex-col gap-4">
                      <Badge variant="outline" className="w-fit text-xs font-medium">
                        3 / 3
                      </Badge>
                      <h3 className="text-2xl text-balance">
                        Track progress and get deliverables in chat
                      </h3>
                      <p className="text-base leading-relaxed text-pretty text-muted-foreground">
                        Your AI agent sends milestone updates, delivers files via
                        Figma and Google Drive, and handles revision requests —
                        all inside the conversation.
                      </p>
                      <ul className="flex flex-col gap-2">
                        {[
                          "Milestone updates delivered automatically",
                          "Files shared via Figma, Google Drive, PDF",
                          "Request format changes in plain language",
                          "AI confirms revisions with a new ETA",
                        ].map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-sm"
                          >
                            <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
                            <span className="text-muted-foreground">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <TrackingPreview />
                  </div>
                </CarouselItem>
              </CarouselContent>

              <div className="mt-8 flex items-center gap-3">
                <CarouselPrevious className="static translate-x-0 translate-y-0" />
                <CarouselNext className="static translate-x-0 translate-y-0" />
              </div>
            </Carousel>
          </div>
        </section>

        {/* ── Why DesignAI ── */}
        <section id="why" className="border-b py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col items-center gap-4 text-center">
              <Badge
                variant="outline"
                className="text-xs font-medium uppercase"
              >
                Why DesignAI
              </Badge>
              <h2 className="max-w-2xl text-3xl text-balance sm:text-4xl">
                Traditional agency vs. DesignAI
              </h2>
            </div>

            <div className="mx-auto mt-14 max-w-3xl">
              <div className="grid grid-cols-[1fr_auto_1fr] gap-x-6 gap-y-4">
                {/* Header row */}
                <div className="text-right text-sm font-semibold text-muted-foreground">
                  Traditional
                </div>
                <div />
                <div className="text-sm font-semibold text-primary">
                  DesignAI
                </div>

                <Separator className="col-span-3" />

                {[
                  {
                    old: "AI-generated designs, no soul",
                    new: "Real human designers do the creative work",
                  },
                  {
                    old: "40% budget lost to comms",
                    new: "AI handles communication 24/7",
                  },
                  {
                    old: "Wait days for small changes",
                    new: "AI makes minor tweaks instantly",
                  },
                  {
                    old: '"Make it pop" → confusion',
                    new: "AI translates feedback precisely",
                  },
                  {
                    old: "Surprise invoices & vague quotes",
                    new: "One monthly subscription — predictable cost",
                  },
                  {
                    old: "Pay per project, no flexibility",
                    new: "Unlimited requests on every plan",
                  },
                ].map((row) => (
                  <div key={row.old} className="contents">
                    <div className="text-right text-sm text-muted-foreground line-through decoration-destructive/40">
                      {row.old}
                    </div>
                    <div className="flex items-center justify-center">
                      <ChevronRight className="size-4 text-primary" aria-hidden="true" />
                    </div>
                    <div className="text-sm font-medium">{row.new}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Plans ── */}
        <section className="border-b bg-muted/20 py-24">
          <div className="mx-auto max-w-5xl px-6">
            <div className="flex flex-col items-center gap-4 text-center">
              <Badge
                variant="outline"
                className="text-xs font-medium uppercase"
              >
                Plans
              </Badge>
              <h2 className="max-w-2xl text-3xl text-balance sm:text-4xl">
                One subscription. Unlimited design.
              </h2>
              <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
                Pick a plan and submit as many requests as you need. No
                per-project fees, no surprise invoices — just great design
                on demand.
              </p>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-3">
              {[
                {
                  name: "Starter",
                  price: "$1,495",
                  period: "/month",
                  desc: "For individuals and small teams getting started.",
                  features: [
                    "1 active request at a time",
                    "Vetted human designer",
                    "AI communication 24/7",
                    "Average 3–5 day turnaround",
                    "Source files included",
                  ],
                  popular: false,
                },
                {
                  name: "Pro",
                  price: "$2,995",
                  period: "/month",
                  desc: "For growing teams that ship design regularly.",
                  features: [
                    "2 active requests at a time",
                    "Priority designer matching",
                    "AI communication 24/7",
                    "Average 2–3 day turnaround",
                    "Source files + brand library",
                    "Unlimited revisions",
                  ],
                  popular: true,
                },
                {
                  name: "Enterprise",
                  price: "Custom",
                  period: "",
                  desc: "For teams with high-volume design needs.",
                  features: [
                    "Unlimited active requests",
                    "Dedicated design team",
                    "AI communication 24/7",
                    "1–2 day turnaround",
                    "Custom SLA",
                    "Team seats & permissions",
                    "Quarterly design reviews",
                  ],
                  popular: false,
                },
              ].map((plan) => (
                <Card
                  key={plan.name}
                  className={cn(
                    "relative flex flex-col overflow-visible py-0",
                    plan.popular && "ring-2 ring-primary",
                  )}
                >
                  {plan.popular && (
                    <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                      Most Popular
                    </Badge>
                  )}
                  <CardContent className="flex flex-1 flex-col gap-5 p-6">
                    <div>
                      <p className="text-lg font-medium">{plan.name}</p>
                      <p className="mt-1 text-sm text-pretty text-muted-foreground">{plan.desc}</p>
                    </div>
                    <div>
                      <span className="font-heading text-4xl">{plan.price}</span>
                      <span className="text-sm text-muted-foreground">{plan.period}</span>
                    </div>
                    <Separator />
                    <ul className="flex flex-1 flex-col gap-2.5">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm">
                          <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full">
                      {plan.price === "Custom" ? "Contact Sales" : "Get Started"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <p className="mt-8 text-center text-sm text-muted-foreground">
              All plans include vetted human designers, 24/7 AI support,
              source files, and no contracts — cancel anytime.
            </p>
          </div>
        </section>

        {/* ── Final CTA ── */}
        <section className="border-b py-28">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 px-6 text-center">
            <h2 className="text-3xl text-balance sm:text-4xl lg:text-5xl">
              Human creativity.
              <br />
              <span className="text-primary">AI efficiency. One subscription.</span>
            </h2>
            <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
              One predictable monthly fee. Unlimited design requests. Real
              human designers. AI handles everything in between.
            </p>
            <a
              href="/dashboard/onboarding"
              className={buttonVariants({
                size: "lg",
                className: "h-14 px-10 text-lg",
              })}
            >
              Start Your Subscription
              <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
            </a>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-muted-foreground">
              {[
                "No contracts — cancel anytime",
                "Pause or upgrade whenever",
                "Unlimited design requests",
              ].map((item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <Shield className="size-4 text-primary" aria-hidden="true" /> {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="bg-muted/30 py-14">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col items-center gap-4">
              <div className="flex items-center gap-2.5">
                <div className="flex size-8 items-center justify-center rounded-full bg-primary">
                  <Palette className="h-4 w-4 text-primary-foreground" aria-hidden="true" />
                </div>
                <span className="font-heading text-xl">
                  DesignAI
                </span>
              </div>
              <div className="flex gap-6 text-sm text-muted-foreground">
                <a href="/" className="hover:text-foreground">
                  Home
                </a>
                <a href="/clients" className="hover:text-foreground">
                  For Clients
                </a>
                <a href="#" className="hover:text-foreground">
                  For Designers
                </a>
                <a href="#" className="hover:text-foreground">
                  About
                </a>
              </div>
              <p className="text-xs text-muted-foreground">
                &copy; 2026 DesignAI. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
