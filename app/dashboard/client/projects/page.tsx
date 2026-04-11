"use client"

import Link from "next/link"
import { Clock, DollarSign } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockProjects, mockClients } from "@/lib/mock-data"

const client = mockClients[0]
const projects = mockProjects.filter((p) => p.client_id === client.id)

const statusColor: Record<string, string> = {
  matching: "bg-secondary/10 text-secondary",
  in_progress: "bg-primary/10 text-primary",
  review: "bg-chart-3/10 text-chart-3",
  completed: "bg-primary/10 text-primary",
}

export default function ClientProjects() {
  return (
    <div className="flex flex-col gap-6 p-8">
      <div>
        <h1 className="font-heading text-3xl">Projects</h1>
        <p className="mt-1 text-muted-foreground">
          All your design projects in one place.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
                <p className="line-clamp-2 text-xs text-muted-foreground">{project.brief}</p>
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
  )
}
