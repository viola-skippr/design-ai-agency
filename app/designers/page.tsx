"use client"

import {
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  DollarSign,
  Eye,
  FileCheck,
  MessageCircle,
  Palette,
  PenTool,
  RefreshCw,
  Shield,
  Sparkles,
  Zap,
} from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Navbar } from "@/components/navbar"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

/* ─── Workflow Chat Preview ─── */

function WorkflowPreview() {
  return (
    <Card className="overflow-hidden py-0 ring-0">
      <div className="flex items-center gap-2 bg-primary px-4 py-3">
        <Bot className="size-4 text-primary-foreground" aria-hidden="true" />
        <span className="text-sm font-medium text-primary-foreground">
          New Project Offer
        </span>
        <Badge className="ml-auto bg-primary-foreground/20 text-xs text-primary-foreground">
          Action Required
        </Badge>
      </div>
      <CardContent className="flex flex-col gap-3 p-4">
        {/* AI sends project offer */}
        <div className="flex items-start gap-2">
          <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
            AI
          </div>
          <div className="rounded-lg rounded-tl-sm bg-muted px-3 py-2">
            <p className="text-xs font-medium">New project matched to your profile</p>
            <div className="mt-2 flex flex-col gap-1.5 rounded border bg-background p-2.5">
              {[
                ["Client", "Finova (fintech startup)"],
                ["Project", "Marketing website — 8 pages"],
                ["Budget", "$7,200"],
                ["Your payout", "$6,480 (90%)"],
                ["Est. time", "~32 hours over 3 weeks"],
                ["Hourly equiv.", "$202/hr"],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-4">
                  <span className="text-[10px] text-muted-foreground">{label}</span>
                  <span className="text-[10px] font-medium">{value}</span>
                </div>
              ))}
            </div>
            <div className="mt-2 flex gap-2">
              <div className="rounded-full bg-primary px-3 py-1 text-[10px] font-medium text-primary-foreground">
                Accept
              </div>
              <div className="rounded-full border px-3 py-1 text-[10px] font-medium text-muted-foreground">
                Pass
              </div>
            </div>
          </div>
        </div>

        {/* Designer accepts */}
        <div className="flex items-start justify-end gap-2">
          <div className="rounded-lg rounded-tr-sm bg-primary/10 px-3 py-2">
            <p className="text-xs">Accept — looks great!</p>
          </div>
          <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-[10px] font-medium">
            You
          </div>
        </div>

        {/* AI sends Figma link */}
        <div className="flex items-start gap-2">
          <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
            AI
          </div>
          <div className="rounded-lg rounded-tl-sm bg-muted px-3 py-2">
            <p className="text-xs text-pretty">
              You&apos;re in! Here&apos;s everything you need to start:
            </p>
            <div className="mt-2 flex flex-col gap-1.5">
              <a href="#" className="flex items-center gap-2 rounded border bg-background px-2.5 py-1.5 text-xs hover:bg-muted">
                <svg className="size-4 shrink-0 text-[#0ACF83]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.354-3.019-3.019-3.019h-3.117V7.51zM8.148 24c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.014 4.539-4.588 4.539zm0-7.51H6.13v-.049h2.018c1.665 0 3.019 1.355 3.019 3.019v.049c0 1.665-1.328 3.019-3.019 3.019v.001c-1.665 0-3.019-1.354-3.019-3.019v-.049c0-1.31.849-2.429 2.028-2.838l.991-.133zM8.148 8.981c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981H8.148zm0-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.019 3.019 3.019h3.117V1.471H8.148z" /></svg>
                <span className="font-medium">Figma workspace</span>
                <span className="text-muted-foreground">Ready to go</span>
              </a>
              <a href="#" className="flex items-center gap-2 rounded border bg-background px-2.5 py-1.5 text-xs hover:bg-muted">
                <FileCheck className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                <span className="font-medium">Creative brief</span>
                <span className="text-muted-foreground">AI-structured</span>
              </a>
              <a href="#" className="flex items-center gap-2 rounded border bg-background px-2.5 py-1.5 text-xs hover:bg-muted">
                <Palette className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                <span className="font-medium">Brand assets</span>
                <span className="text-muted-foreground">Logo, colors, fonts</span>
              </a>
            </div>
            <p className="mt-2 text-[10px] text-muted-foreground">
              Deadline: April 28. Milestone 1 (wireframes) due April 18.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

/* ─── Delivery & Payment Preview ─── */

function DeliveryPreview() {
  return (
    <Card className="overflow-hidden py-0 ring-0">
      <div className="flex items-center gap-2 bg-primary px-4 py-3">
        <Bot className="size-4 text-primary-foreground" aria-hidden="true" />
        <span className="text-sm font-medium text-primary-foreground">
          Project: Finova Website
        </span>
        <Badge className="ml-auto bg-primary-foreground/20 text-xs text-primary-foreground">
          Delivery
        </Badge>
      </div>
      <CardContent className="flex flex-col gap-3 p-4">
        {/* Designer delivers */}
        <div className="flex items-start justify-end gap-2">
          <div className="max-w-[75%] rounded-lg rounded-tr-sm bg-primary/10 px-3 py-2">
            <p className="text-xs text-pretty">
              All pages done! Figma is updated with final designs.
            </p>
          </div>
          <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-[10px] font-medium">
            You
          </div>
        </div>

        {/* AI scans */}
        <div className="flex items-start gap-2">
          <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
            AI
          </div>
          <div className="rounded-lg rounded-tl-sm bg-muted px-3 py-2">
            <p className="text-xs font-medium">AI Quality Scan Complete</p>
            <div className="mt-2 flex flex-col gap-1.5 rounded border bg-background p-2.5">
              {[
                ["Brief alignment", "Passed"],
                ["Page count", "8/8 delivered"],
                ["Responsive check", "Passed"],
                ["Asset export", "All formats ready"],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-4">
                  <span className="text-[10px] text-muted-foreground">{label}</span>
                  <span className="text-[10px] font-medium text-primary">{value}</span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs text-pretty text-muted-foreground">
              Deliverables sent to client for approval.
            </p>
          </div>
        </div>

        {/* AI confirms payment */}
        <div className="flex items-start gap-2">
          <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
            AI
          </div>
          <div className="rounded-lg rounded-tl-sm bg-muted px-3 py-2">
            <p className="text-xs font-medium">Client approved — payment released!</p>
            <div className="mt-2 rounded border bg-background p-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Payout</span>
                <span className="text-base font-medium tabular-nums text-primary">$6,480</span>
              </div>
              <p className="mt-1 text-[10px] text-muted-foreground">
                Deposited to your account within 3 business days.
              </p>
            </div>
          </div>
        </div>

        <Separator />

        {/* Client requests changes — further charges */}
        <div className="flex items-start gap-2">
          <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
            AI
          </div>
          <div className="rounded-lg rounded-tl-sm bg-muted px-3 py-2">
            <p className="text-xs font-medium">Post-delivery change request</p>
            <p className="mt-1 text-xs text-pretty text-muted-foreground">
              Client wants to add a pricing page and revise the footer. Since this is outside the original scope:
            </p>
            <div className="mt-2 flex flex-col gap-1.5 rounded border bg-background p-2.5">
              {[
                ["New pricing page", "+$900"],
                ["Footer revision", "+$300"],
                ["Total additional", "+$1,200"],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-4">
                  <span className="text-[10px] text-muted-foreground">{label}</span>
                  <span className={cn("text-[10px] font-medium", label === "Total additional" && "text-primary")}>{value}</span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[10px] text-muted-foreground">
              Client has approved the additional charges. Funds are in escrow.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

/* ─── Page ─── */

export default function DesignersPage() {
  return (
    <div className="min-h-dvh bg-background">
      <Navbar />

      <main>
        {/* ── Hero ── */}
        <section className="relative overflow-hidden border-b">
          <div className="pointer-events-none absolute inset-0 bg-primary/[0.03]" />
          <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-8 px-6 py-28 text-center sm:py-36">
            <Badge className="bg-secondary/10 text-sm font-medium text-secondary">
              For Designers
            </Badge>

            <h1 className="font-heading text-4xl font-light leading-[1.1] text-balance sm:text-5xl lg:text-6xl">
              Just design.
              <br />
              <span className="text-primary">AI handles everything else.</span>
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
              No proposals. No invoicing. No chasing clients. You get a project
              with a clear brief, budget, and Figma link — deliver great work and
              get paid instantly.
            </p>

            <a
              href="#workflow"
              className={buttonVariants({
                size: "lg",
                className: "h-14 px-8 text-lg",
              })}
            >
              Apply to Join
              <ArrowRight className="ml-2 size-5" aria-hidden="true" />
            </a>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-muted-foreground">
              {[
                "90% payout — no middleman fees",
                "Instant payment on approval",
                "AI handles all client comms",
              ].map((item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <Check className="size-4 text-primary" aria-hidden="true" /> {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── How It Works for Designers ── */}
        <section id="workflow" className="border-b py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col items-center gap-4 text-center">
              <Badge variant="outline" className="text-xs font-medium uppercase">
                Your Workflow
              </Badge>
              <h2 className="max-w-2xl text-3xl text-balance sm:text-4xl">
                From offer to payout in 5 steps
              </h2>
              <p className="max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
                Every project comes pre-packaged — clear brief, agreed budget,
                estimated hours, and a Figma workspace ready to go.
              </p>
            </div>

            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {[
                {
                  step: 1,
                  icon: Sparkles,
                  title: "Get matched",
                  desc: "AI sends you projects that fit your style and rate. No bidding.",
                },
                {
                  step: 2,
                  icon: DollarSign,
                  title: "Review the offer",
                  desc: "See the budget, your payout, estimated hours, and deadline upfront.",
                },
                {
                  step: 3,
                  icon: PenTool,
                  title: "Open Figma & design",
                  desc: "Accept and get a Figma link, creative brief, and brand assets instantly.",
                },
                {
                  step: 4,
                  icon: Eye,
                  title: "AI scans your delivery",
                  desc: "AI checks brief alignment, page count, and asset exports before sending to client.",
                },
                {
                  step: 5,
                  icon: CreditCard,
                  title: "Get paid instantly",
                  desc: "Client approves, payment releases from escrow. In your account within 3 days.",
                },
              ].map((item) => (
                <Card key={item.step} className="py-0">
                  <CardContent className="flex flex-col gap-3 p-6">
                    <div className="flex size-10 items-center justify-center rounded-full bg-primary/10">
                      <item.icon className="size-5 text-primary" aria-hidden="true" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-muted-foreground">Step {item.step}</span>
                    </div>
                    <h3 className="text-base font-medium leading-snug">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
                      {item.desc}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ── Why Designers Choose Us ── */}
        <section className="border-b bg-muted/20 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col items-center gap-4 text-center">
              <Badge variant="outline" className="text-xs font-medium uppercase">
                Why DesignAI
              </Badge>
              <h2 className="max-w-2xl text-3xl text-balance sm:text-4xl">
                Built so you can do your best work
              </h2>
            </div>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: DollarSign,
                  title: "No extra fees before you get paid",
                  desc: "What the client pays is what you earn. No platform fees deducted, no hidden cuts, no surprise charges at payout.",
                },
                {
                  icon: MessageCircle,
                  title: "Zero client admin",
                  desc: "AI handles all client communication, feedback translation, and scheduling. You never send an invoice again.",
                },
                {
                  icon: Shield,
                  title: "Scope protection",
                  desc: "AI detects scope creep and auto-generates change orders. Extra work always means extra pay.",
                },
                {
                  icon: Clock,
                  title: "Low management fee, full payout",
                  desc: "We charge the client a small management fee to run the platform. It never touches your payout — the amount you see in the offer is the amount you receive.",
                },
                {
                  icon: Zap,
                  title: "Instant payment",
                  desc: "Funds are in escrow before you start. Payment releases the moment the client approves.",
                },
                {
                  icon: RefreshCw,
                  title: "Repeat clients",
                  desc: "Great work builds your reputation. Top-rated designers get premium projects and repeat bookings.",
                },
              ].map((feature) => (
                <Card key={feature.title} className="py-0">
                  <CardContent className="flex flex-col gap-3 p-6">
                    <div className="flex size-10 items-center justify-center rounded-full bg-primary/10">
                      <feature.icon className="size-5 text-primary" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-medium">{feature.title}</h3>
                    <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
                      {feature.desc}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ── Final CTA ── */}
        <section className="border-b py-28">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 px-6 text-center">
            <h2 className="text-3xl text-balance sm:text-4xl lg:text-5xl">
              Stop hustling.
              <br />
              <span className="text-primary">Start designing.</span>
            </h2>
            <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
              Join 500+ designers who spend their time in Figma — not Gmail.
              Clear briefs, fair pay, instant payouts.
            </p>
            <a
              href="#"
              className={buttonVariants({
                size: "lg",
                className: "h-14 px-10 text-lg",
              })}
            >
              Apply to Join
              <ArrowRight className="ml-2 size-5" aria-hidden="true" />
            </a>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-muted-foreground">
              {[
                "Free to join",
                "No exclusivity required",
                "Set your own rates",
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
                  <Palette className="size-4 text-primary-foreground" aria-hidden="true" />
                </div>
                <span className="font-heading text-xl">
                  DesignAI
                </span>
              </div>
              <div className="flex gap-6 text-sm text-muted-foreground">
                <a href="/" className="hover:text-foreground">Home</a>
                <a href="/clients" className="hover:text-foreground">For Clients</a>
                <a href="/designers" className="hover:text-foreground">For Designers</a>
                <a href="#" className="hover:text-foreground">About</a>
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
