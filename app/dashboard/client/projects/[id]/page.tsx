"use client"

import { use, useState } from "react"
import Link from "next/link"
import { ArrowLeft, Bot, Check, Clock, ExternalLink, FileText, Send } from "lucide-react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { mockProjects, mockMessages, mockMilestones, mockDesigners } from "@/lib/mock-data"
import { WhatsAppIcon } from "@/components/brand-icons"

export default function ProjectDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const project = mockProjects.find((p) => p.id === id)
  const messages = mockMessages.filter((m) => m.project_id === id && m.role !== "designer")
  const milestones = mockMilestones.filter((m) => m.project_id === id)
  const designer = mockDesigners.find((d) => d.id === project?.designer_id)
  const [newMessage, setNewMessage] = useState("")
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null)

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 p-16">
        <p className="text-muted-foreground">Project not found.</p>
        <Link href="/dashboard/client" className={buttonVariants({ variant: "outline", size: "sm" })}>
          Back to dashboard
        </Link>
      </div>
    )
  }

  const milestoneStatusStyle: Record<string, string> = {
    approved: "bg-primary text-primary-foreground",
    delivered: "bg-secondary text-secondary-foreground",
    in_progress: "border-2 border-primary bg-background",
    pending: "border border-border bg-background",
  }

  const milestoneBadgeStyle: Record<string, string> = {
    approved: "border-primary/30 text-primary",
    delivered: "border-secondary/30 text-secondary",
    in_progress: "border-primary/30 text-primary",
    pending: "",
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden bg-muted/30">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 p-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link href="/dashboard/client">
            <Button variant="ghost" size="icon" aria-label="Back to dashboard">
              <ArrowLeft className="size-4" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="font-heading text-xl text-balance">{project.title}</h1>
            <p className="text-sm text-muted-foreground">{project.project_type}</p>
          </div>
          <Badge className="bg-primary/10 text-primary">
            {project.status.replace("_", " ")}
          </Badge>
        </div>
      </div>

      <div className="mx-auto flex min-h-0 w-full max-w-6xl flex-1 gap-5 px-6 pb-6">
        {/* Left — Project Info */}
        <Card className="w-[60%] shrink-0 overflow-y-auto py-0 ring-1 ring-border">
          <CardContent className="p-6">
          <div className="flex flex-col gap-5">
            {/* Project Type & Brief */}
            <div>
              <h3 className="text-xs font-medium text-muted-foreground">Project</h3>
              <div className="mt-2 flex items-center gap-2">
                <Badge className="bg-primary/10 text-primary">{project.project_type}</Badge>
                <span className="text-xs text-muted-foreground">&middot;</span>
                <span className="text-xs tabular-nums text-muted-foreground">
                  ${project.budget.toLocaleString()}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-pretty text-muted-foreground">
                {project.brief}
              </p>
            </div>

            <Separator />

            {/* Design Style */}
            <div>
              <h3 className="text-xs font-medium text-muted-foreground">Design Style</h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {[
                  { tag: "Clean", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop&q=80" },
                  { tag: "Modern", img: "https://images.unsplash.com/photo-1545235617-9465d2a55698?w=400&h=300&fit=crop&q=80" },
                  { tag: "Trustworthy", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop&q=80" },
                  { tag: "Minimal", img: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=400&h=300&fit=crop&q=80" },
                  { tag: "Professional", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop&q=80" },
                ].map((style) => (
                  <button
                    key={style.tag}
                    type="button"
                    onClick={() => setSelectedStyle(selectedStyle === style.tag ? null : style.tag)}
                    className={cn(
                      "rounded-lg border px-2.5 py-1 text-xs font-medium",
                      selectedStyle === style.tag
                        ? "border-primary bg-primary/10 text-primary"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {style.tag}
                  </button>
                ))}
              </div>
              {selectedStyle && (
                <div className="mt-3 overflow-hidden rounded-lg border">
                  <img
                    src={[
                      { tag: "Clean", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop&q=80" },
                      { tag: "Modern", img: "https://images.unsplash.com/photo-1545235617-9465d2a55698?w=400&h=300&fit=crop&q=80" },
                      { tag: "Trustworthy", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop&q=80" },
                      { tag: "Minimal", img: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=400&h=300&fit=crop&q=80" },
                      { tag: "Professional", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop&q=80" },
                    ].find((s) => s.tag === selectedStyle)?.img ?? ""}
                    alt={`${selectedStyle} design style example`}
                    className="h-32 w-full object-cover"
                  />
                  <p className="px-3 py-2 text-xs text-muted-foreground">
                    {selectedStyle} design reference
                  </p>
                </div>
              )}
            </div>

            <Separator />

            {/* Deadline */}
            <div>
              <h3 className="text-xs font-medium text-muted-foreground">Deadline</h3>
              <p className="mt-1 flex items-center gap-1.5 text-sm">
                <Clock className="size-3.5 text-muted-foreground" aria-hidden="true" />
                {project.deadline}
              </p>
            </div>

            <Separator />

            {/* Milestones */}
            <div>
              <h3 className="text-xs font-medium text-muted-foreground">Milestones</h3>
              <div className="mt-3 flex flex-col gap-2.5">
                {milestones.map((ms) => (
                  <div key={ms.id} className="flex items-center gap-3">
                    <div
                      className={cn(
                        "flex size-5 shrink-0 items-center justify-center rounded-full",
                        milestoneStatusStyle[ms.status],
                      )}
                    >
                      {ms.status === "approved" && <Check className="size-3 text-primary-foreground" aria-hidden="true" />}
                      {ms.status === "delivered" && <Check className="size-3 text-secondary-foreground" aria-hidden="true" />}
                      {ms.status === "in_progress" && <div className="size-2 rounded-full bg-primary" />}
                    </div>
                    <p className={cn("flex-1 truncate text-xs", ms.status === "pending" ? "text-muted-foreground" : "font-medium")}>
                      {ms.title}
                    </p>
                    <Badge
                      variant="outline"
                      className={cn("shrink-0 text-xs", milestoneBadgeStyle[ms.status])}
                    >
                      {ms.status.replace("_", " ")}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Links */}
            <div>
              <h3 className="text-xs font-medium text-muted-foreground">Links</h3>
              <div className="mt-2 flex flex-col gap-2">
                {[
                  {
                    label: "Figma",
                    url: "figma.com/file/finova-website",
                    icon: <svg className="size-4 shrink-0 text-[#0ACF83]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.354-3.019-3.019-3.019h-3.117V7.51zM8.148 24c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.014 4.539-4.588 4.539zm0-7.51H6.13v-.049h2.018c1.665 0 3.019 1.355 3.019 3.019v.049c0 1.665-1.328 3.019-3.019 3.019v.001c-1.665 0-3.019-1.354-3.019-3.019v-.049c0-1.31.849-2.429 2.028-2.838l.991-.133zM8.148 8.981c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981H8.148zm0-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.019 3.019 3.019h3.117V1.471H8.148z" /></svg>,
                  },
                  {
                    label: "Google Drive",
                    url: "drive.google.com/finova-assets",
                    icon: <svg className="size-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.15 14.55V4.12h5.32l-.02.01 5.3-.01v10.43H4.15z" fill="none" /><path d="M9.46 4.12h5.32v10.43H9.46z" fill="#0066DA" /><path d="M4.15 4.12h5.31v10.43H4.15z" fill="#00AC47" /><path d="M9.46 9.88h5.32v4.67H9.46z" fill="#00832D" /><path d="M14.77 4.12h5.07v10.43h-5.07V4.12z" fill="#2684FC" /><path d="M14.77 9.88h5.08v4.67h-5.08z" fill="#0066DA" /><path d="M4.15 14.55h5.31v5.33H4.15v-5.33z" fill="#00AC47" /><path d="M4.15 9.88h5.31v4.67H4.15z" fill="#00832D" /><path d="M9.46 14.55h5.32v5.33H9.46z" fill="#EA4335" /><path d="M14.77 14.55h5.08v5.33h-5.08v-5.33z" fill="#2684FC" /></svg>,
                  },
                  {
                    label: "Style Guide",
                    url: "Brand guidelines PDF",
                    icon: <FileText className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />,
                  },
                ].map((link) => (
                  <a
                    key={link.label}
                    href="#"
                    className="flex items-center gap-2.5 rounded-lg border px-3 py-2 text-xs hover:bg-muted"
                  >
                    {link.icon}
                    <div className="min-w-0 flex-1">
                      <p className="font-medium">{link.label}</p>
                      <p className="truncate text-xs text-muted-foreground">{link.url}</p>
                    </div>
                    <ExternalLink className="size-3 shrink-0 text-muted-foreground" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <Separator />

            {/* Connected App */}
            <div>
              <h3 className="text-xs font-medium text-muted-foreground">Connected App</h3>
              <div className="mt-2 flex items-center gap-2.5 rounded-lg border px-3 py-2">
                <WhatsAppIcon className="size-4 text-[#25D366]" />
                <span className="flex-1 text-xs font-medium">WhatsApp</span>
                <Badge variant="outline" className="border-primary/30 text-xs text-primary">
                  Connected
                </Badge>
              </div>
            </div>

            <Separator />

            {/* Documents */}
            <div>
              <h3 className="text-xs font-medium text-muted-foreground">Documents</h3>
              <div className="mt-2 flex flex-col gap-2">
                {[
                  { name: "brand-guidelines.pdf", size: "2.4 MB", date: "Apr 1" },
                  { name: "competitor-analysis.docx", size: "890 KB", date: "Apr 3" },
                  { name: "content-copy.txt", size: "12 KB", date: "Apr 5" },
                ].map((doc) => (
                  <div key={doc.name} className="flex items-center gap-2.5 rounded-lg border px-3 py-2">
                    <FileText className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-medium">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">{doc.size} · {doc.date}</p>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-dashed px-3 py-2 text-xs font-medium text-muted-foreground hover:text-foreground"
                >
                  + Upload file
                </button>
              </div>
            </div>
          </div>
          </CardContent>
        </Card>

        {/* Right — Chat */}
        <Card className="flex max-h-[620px] min-h-0 min-w-0 flex-1 flex-col overflow-hidden py-0 ring-1 ring-border">
          {/* Chat header */}
          <div className="flex items-center gap-3 bg-primary px-4 py-3">
            <div className="flex size-8 items-center justify-center rounded-full bg-primary-foreground/20">
              <Bot className="size-4 text-primary-foreground" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-primary-foreground">DesignBot</p>
              <div className="flex items-center gap-1.5">
                <div className="size-1.5 rounded-full bg-green-400" />
                <span className="text-xs text-primary-foreground/70">Online</span>
              </div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            <div className="flex flex-col gap-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex gap-2",
                    msg.role === "client" && "flex-row-reverse",
                  )}
                >
                  <div
                    className={cn(
                      "flex size-7 shrink-0 items-center justify-center rounded-full text-xs",
                      msg.role === "ai"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted font-medium",
                    )}
                  >
                    {msg.role === "ai" ? (
                      <Bot className="size-3.5" />
                    ) : (
                      msg.sender_name.split(" ").map((n) => n[0]).join("")
                    )}
                  </div>
                  <div
                    className={cn(
                      "max-w-[75%] rounded-lg px-3 py-2",
                      msg.role === "ai"
                        ? "rounded-tl-sm bg-muted"
                        : "rounded-tr-sm bg-primary/10",
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold">
                        {msg.sender_name}
                      </span>
                      {msg.role === "ai" && (
                        <Badge variant="outline" className="px-1.5 text-xs">
                          AI
                        </Badge>
                      )}
                      <span className="text-xs text-muted-foreground">
                        {new Date(msg.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-pretty text-muted-foreground">
                      {msg.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="border-t p-4">
            <form
              className="flex items-center gap-2"
              onSubmit={(e) => {
                e.preventDefault()
                setNewMessage("")
              }}
            >
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                className="text-sm"
              />
              <Button type="submit" size="icon" aria-label="Send message">
                <Send className="size-4" />
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </div>
  )
}
