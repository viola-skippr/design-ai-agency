"use client"

import Link from "next/link"
import { ArrowRight, Briefcase, Clock, CreditCard, DollarSign, MessageCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { mockProjects, mockClients } from "@/lib/mock-data"

const client = mockClients[0]
const projects = mockProjects.filter((p) => p.client_id === client.id)

const statusColor: Record<string, string> = {
  matching: "bg-secondary/10 text-secondary",
  in_progress: "bg-primary/10 text-primary",
  review: "bg-chart-3/10 text-chart-3",
  completed: "bg-primary/10 text-primary",
}

export default function ClientDashboard() {
  return (
    <div className="flex flex-col gap-8 p-8">
      <div>
        <h1 className="font-heading text-3xl">Welcome back, {client.name.split(" ")[0]}</h1>
        <p className="mt-1 text-muted-foreground">
          Here&apos;s an overview of your projects.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="py-0">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
              <Briefcase className="size-5 text-primary" aria-hidden="true" />
            </div>
            <div>
              <p className="text-2xl font-medium tabular-nums">
                {projects.filter((p) => p.status === "in_progress").length}
              </p>
              <p className="text-sm text-muted-foreground">Active projects</p>
            </div>
          </CardContent>
        </Card>

        <Card className="py-0">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
              <CreditCard className="size-5 text-primary" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <p className="text-lg font-medium">Pro Plan</p>
              <p className="text-sm text-muted-foreground">$2,995/month</p>
            </div>
            <Link href="/dashboard/client/settings" className={buttonVariants({ variant: "outline", size: "sm" })}>
              Upgrade
            </Link>
          </CardContent>
        </Card>

        <Card className="py-0">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
              <MessageCircle className="size-5 text-primary" aria-hidden="true" />
            </div>
            <div>
              <p className="text-2xl font-medium tabular-nums">12</p>
              <p className="text-sm text-muted-foreground">Messages today</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Projects */}
      <div>
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-xl">Your Projects</h2>
          <Link href="/dashboard/client/projects" className={buttonVariants({ variant: "ghost", size: "sm" })}>
            View all <ArrowRight className="ml-1 size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link key={project.id} href={`/dashboard/client/projects/${project.id}`}>
              <Card className="py-0 hover:ring-2 hover:ring-primary/20">
                <CardContent className="flex flex-col gap-3 p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium">{project.title}</p>
                      <p className="text-xs text-muted-foreground">{project.project_type}</p>
                    </div>
                    <Badge className={statusColor[project.status] ?? "bg-muted text-muted-foreground"}>
                      {project.status.replace("_", " ")}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <DollarSign className="size-3" aria-hidden="true" />
                      ${project.budget.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="size-3" aria-hidden="true" />
                      {project.deadline}
                    </span>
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
