"use client"

import Link from "next/link"
import { ArrowRight, Clock, CreditCard, DollarSign, PenTool, Sparkles } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { mockProjects, mockDesigners, mockOffers } from "@/lib/mock-data"

const designer = mockDesigners[0]
const myProjects = mockProjects.filter((p) => p.designer_id === designer.id)
const pendingOffers = mockOffers.filter((o) => o.designer_id === designer.id && o.status === "pending")

export default function DesignerDashboard() {
  const totalEarned = myProjects.reduce((s, p) => s + (p.status === "completed" ? p.designer_payout : 0), 0)
  const inProgress = myProjects.filter((p) => p.status === "in_progress")

  return (
    <div className="flex flex-col gap-8 p-8">
      <div>
        <h1 className="font-heading text-3xl">Welcome back, {designer.name.split(" ")[0]}</h1>
        <p className="mt-1 text-muted-foreground">
          {pendingOffers.length > 0
            ? `You have ${pendingOffers.length} new project offer${pendingOffers.length > 1 ? "s" : ""}.`
            : "Here's your workspace overview."}
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Active projects", value: inProgress.length, icon: PenTool },
          { label: "Pending offers", value: pendingOffers.length, icon: Sparkles },
          { label: "Total earned", value: `$${totalEarned.toLocaleString()}`, icon: DollarSign },
          { label: "Completed", value: myProjects.filter((p) => p.status === "completed").length, icon: CreditCard },
        ].map((stat) => (
          <Card key={stat.label} className="py-0">
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                <stat.icon className="size-5 text-primary" aria-hidden="true" />
              </div>
              <div>
                <p className="text-2xl font-medium tabular-nums">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pending Offers */}
      {pendingOffers.length > 0 && (
        <div>
          <h2 className="font-heading text-xl">New Offers</h2>
          <div className="mt-4 flex flex-col gap-4">
            {pendingOffers.map((offer) => {
              const project = mockProjects.find((p) => p.id === offer.project_id)
              if (!project) return null
              return (
                <Card key={offer.id} className="py-0 ring-2 ring-primary/20">
                  <CardContent className="flex items-center gap-6 p-5">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium">{project.title}</p>
                        <Badge className="bg-primary/10 text-primary">{project.project_type}</Badge>
                      </div>
                      <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">{project.brief}</p>
                      <div className="mt-2 flex items-center gap-6 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1 tabular-nums">
                          <DollarSign className="size-3" aria-hidden="true" />
                          ${offer.payout.toLocaleString()} payout
                        </span>
                        <span className="flex items-center gap-1 tabular-nums">
                          <Clock className="size-3" aria-hidden="true" />
                          ~{offer.estimated_hours}h · ${Math.round(offer.payout / offer.estimated_hours)}/hr
                        </span>
                        <span>Due {project.deadline}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm">Accept</Button>
                      <Button size="sm" variant="outline">Pass</Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      )}

      {/* Active Projects */}
      <div>
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-xl">Active Projects</h2>
          <Link href="/dashboard/designer/projects" className={buttonVariants({ variant: "ghost", size: "sm" })}>
            View all <ArrowRight className="ml-1 size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {inProgress.map((project) => (
            <Link key={project.id} href={`/dashboard/client/projects/${project.id}`}>
              <Card className="py-0 hover:ring-2 hover:ring-primary/20">
                <CardContent className="flex flex-col gap-3 p-5">
                  <div className="flex items-start justify-between">
                    <p className="text-sm font-medium">{project.title}</p>
                    <Badge className="bg-primary/10 text-primary">
                      {project.status.replace("_", " ")}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="tabular-nums">${project.designer_payout.toLocaleString()} payout</span>
                    <span>~{project.estimated_hours}h</span>
                    <span>Due {project.deadline}</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
