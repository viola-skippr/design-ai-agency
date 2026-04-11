"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowRight, Briefcase, PenTool } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type Role = "client" | "designer" | null

export default function OnboardingPage() {
  const [role, setRole] = useState<Role>(null)
  const [step, setStep] = useState(1)
  const router = useRouter()

  if (step === 1) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-background p-6">
        <div className="flex max-w-lg flex-col items-center gap-8 text-center">
          <h1 className="font-heading text-4xl font-light text-balance">
            How will you use DesignAI?
          </h1>
          <p className="text-lg text-pretty text-muted-foreground">
            Choose your role to get started. You can always switch later.
          </p>
          <div className="grid w-full gap-4 sm:grid-cols-2">
            {[
              {
                value: "client" as Role,
                icon: Briefcase,
                label: "I need design",
                desc: "Submit projects, get matched with designers, and manage everything with AI.",
              },
              {
                value: "designer" as Role,
                icon: PenTool,
                label: "I am a designer",
                desc: "Get matched with projects, receive clear briefs, and get paid instantly.",
              },
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => setRole(option.value)}
                className={cn(
                  "flex flex-col items-center gap-3 rounded-xl border-2 p-6 text-center",
                  role === option.value
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/30",
                )}
              >
                <div className="flex size-12 items-center justify-center rounded-full bg-primary/10">
                  <option.icon className="size-6 text-primary" aria-hidden="true" />
                </div>
                <p className="text-base font-medium">{option.label}</p>
                <p className="text-sm text-pretty text-muted-foreground">{option.desc}</p>
              </button>
            ))}
          </div>
          <Button
            size="lg"
            disabled={!role}
            onClick={() => setStep(2)}
            className="w-full max-w-xs"
          >
            Continue
            <ArrowRight className="ml-2 size-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    )
  }

  if (step === 2 && role === "client") {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-background p-6">
        <div className="flex w-full max-w-md flex-col gap-6">
          <div>
            <Badge className="bg-primary/10 text-primary">Client</Badge>
            <h1 className="mt-3 font-heading text-3xl font-light">Tell us about you</h1>
            <p className="mt-1 text-muted-foreground">We&apos;ll use this to match you with the right designers.</p>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" placeholder="Sarah Kim" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="company">Company</Label>
              <Input id="company" placeholder="Finova" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="sarah@finova.io" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="about">What kind of design do you usually need?</Label>
              <Textarea id="about" placeholder="Websites, brand identity, marketing materials..." />
            </div>
          </div>
          <Button
            size="lg"
            onClick={() => router.push("/dashboard/client")}
          >
            Go to Dashboard
            <ArrowRight className="ml-2 size-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    )
  }

  if (step === 2 && role === "designer") {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-background p-6">
        <div className="flex w-full max-w-md flex-col gap-6">
          <div>
            <Badge className="bg-secondary/10 text-secondary">Designer</Badge>
            <h1 className="mt-3 font-heading text-3xl font-light">Join as a designer</h1>
            <p className="mt-1 text-muted-foreground">Tell us about your work so we can match you with the right projects.</p>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" placeholder="Alex Martinez" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="alex@design.co" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="portfolio">Portfolio URL</Label>
              <Input id="portfolio" placeholder="https://dribbble.com/alex" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="specialty">Specialty</Label>
              <Input id="specialty" placeholder="Web & SaaS Design" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="rate">Hourly rate ($)</Label>
              <Input id="rate" type="number" placeholder="85" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="about">About your work</Label>
              <Textarea id="about" placeholder="I specialize in clean, modern SaaS interfaces..." />
            </div>
          </div>
          <Button
            size="lg"
            onClick={() => router.push("/dashboard/designer")}
          >
            Go to Dashboard
            <ArrowRight className="ml-2 size-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    )
  }

  return null
}
