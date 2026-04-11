"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Separator } from "@/components/ui/separator"
import { Check, Sparkles, ArrowRight } from "lucide-react"

const projectTypes = [
  { value: "brand-identity", label: "Brand Identity", base: 2500 },
  { value: "web-design", label: "Website Design", base: 4000 },
  { value: "app-design", label: "App UI/UX", base: 6000 },
  { value: "landing-page", label: "Landing Page", base: 1500 },
  { value: "design-system", label: "Design System", base: 8000 },
  { value: "pitch-deck", label: "Pitch Deck", base: 1200 },
  { value: "social-media", label: "Social Media Kit", base: 800 },
  { value: "packaging", label: "Packaging Design", base: 3000 },
]

const timelines = [
  { value: "rush", label: "Rush (1–3 days)", multiplier: 1.8 },
  { value: "fast", label: "Fast (1–2 weeks)", multiplier: 1.3 },
  { value: "standard", label: "Standard (2–4 weeks)", multiplier: 1.0 },
  { value: "flexible", label: "Flexible (4+ weeks)", multiplier: 0.9 },
]

const complexityLabels = ["Simple", "Moderate", "Complex", "Enterprise"]

export function QuoteForm() {
  const [projectType, setProjectType] = useState("")
  const [timeline, setTimeline] = useState("")
  const [complexity, setComplexity] = useState([1])
  const [pages, setPages] = useState([5])
  const [submitted, setSubmitted] = useState(false)

  const selectedProject = projectTypes.find((p) => p.value === projectType)
  const selectedTimeline = timelines.find((t) => t.value === timeline)

  const basePrice = selectedProject?.base ?? 0
  const timelineMultiplier = selectedTimeline?.multiplier ?? 1
  const complexityMultiplier = 0.7 + (complexity[0] / 3) * 1.3
  const pageMultiplier =
    projectType === "web-design" || projectType === "app-design"
      ? 0.5 + (pages[0] / 10) * 1.5
      : 1

  const estimatedPrice = Math.round(
    basePrice * timelineMultiplier * complexityMultiplier * pageMultiplier,
  )
  const estimatedLow = Math.round(estimatedPrice * 0.8)
  const estimatedHigh = Math.round(estimatedPrice * 1.2)

  if (submitted) {
    return (
      <Card className="border-2 border-primary/20">
        <CardContent className="flex flex-col items-center gap-4 py-12">
          <div className="flex size-16 items-center justify-center rounded-full bg-primary/10">
            <Check className="size-8 text-primary" aria-hidden="true" />
          </div>
          <h3 className="text-xl text-balance">
            Quote Request Received
          </h3>
          <p className="max-w-sm text-center text-pretty text-muted-foreground">
            We&apos;ll review your project details and match you with the
            perfect designer within 24 hours.
          </p>
          <Badge variant="secondary" className="mt-2">
            Estimated range: ${estimatedLow.toLocaleString()} – $
            {estimatedHigh.toLocaleString()}
          </Badge>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => setSubmitted(false)}
          >
            Submit Another Request
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-2 border-primary/10">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" aria-hidden="true" />
          <CardTitle className="text-xl">Get an Instant Quote</CardTitle>
        </div>
        <CardDescription>
          Our AI analyzes your project scope and matches you with the right
          designer at the right price.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          className="flex flex-col gap-6"
          onSubmit={(e) => {
            e.preventDefault()
            setSubmitted(true)
          }}
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label>Project Type</Label>
              <Select value={projectType} onValueChange={(v) => setProjectType(v ?? "")}>
                <SelectTrigger>
                  <SelectValue placeholder="What do you need?" />
                </SelectTrigger>
                <SelectContent>
                  {projectTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-2">
              <Label>Timeline</Label>
              <Select value={timeline} onValueChange={(v) => setTimeline(v ?? "")}>
                <SelectTrigger>
                  <SelectValue placeholder="When do you need it?" />
                </SelectTrigger>
                <SelectContent>
                  {timelines.map((t) => (
                    <SelectItem key={t.value} value={t.value}>
                      {t.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <Label>Complexity</Label>
              <span className="text-sm font-medium text-primary">
                {complexityLabels[complexity[0]]}
              </span>
            </div>
            <Slider
              value={complexity}
              onValueChange={(v) => setComplexity(Array.isArray(v) ? [...v] : [v])}
              max={3}
              step={1}
              aria-label="Project complexity level"
            />
          </div>

          {(projectType === "web-design" || projectType === "app-design") && (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <Label>Number of Pages / Screens</Label>
                <span className="text-sm font-medium text-primary">
                  {pages[0]}
                </span>
              </div>
              <Slider
                value={pages}
                onValueChange={(v) => setPages(Array.isArray(v) ? [...v] : [v])}
                min={1}
                max={30}
                step={1}
                aria-label="Number of pages or screens"
              />
            </div>
          )}

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="quote-name">Your Name</Label>
              <Input id="quote-name" placeholder="Jane Smith" required />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="quote-email">Email</Label>
              <Input id="quote-email" type="email" placeholder="jane@company.com" required />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="quote-brief">Project Brief</Label>
            <Textarea
              id="quote-brief"
              placeholder="Tell us about your project — goals, audience, style preferences, reference links..."
              className="min-h-[100px]"
            />
          </div>

          {estimatedPrice > 0 && (
            <>
              <Separator />
              <div className="flex items-center justify-between rounded-lg bg-muted/50 p-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    AI Estimated Range
                  </p>
                  <p className="text-2xl font-bold tabular-nums">
                    ${estimatedLow.toLocaleString()} – $
                    {estimatedHigh.toLocaleString()}
                  </p>
                </div>
                <Badge variant="outline" className="text-xs">
                  Final quote within 24h
                </Badge>
              </div>
            </>
          )}

          <Button type="submit" size="lg" className="w-full">
            Get My Quote
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
