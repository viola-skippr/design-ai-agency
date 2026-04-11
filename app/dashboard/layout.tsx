"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import {
  CreditCard,
  Home,
  Palette,
  PenTool,
  Settings,
  User,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Separator } from "@/components/ui/separator"

const clientNav: { label: string; href: string; icon: typeof Home }[] = []

const designerNav = [
  { label: "Overview", href: "/dashboard/designer", icon: Home },
  { label: "Projects", href: "/dashboard/designer/projects", icon: PenTool },
  { label: "Earnings", href: "/dashboard/designer/earnings", icon: CreditCard },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const isDesigner = pathname.startsWith("/dashboard/designer")
  const isOnboarding = pathname.startsWith("/dashboard/onboarding")
  const nav = isDesigner ? designerNav : clientNav
  const name = isDesigner ? "Alex Martinez" : "Sarah Kim"

  if (isOnboarding) {
    return <>{children}</>
  }

  return (
    <div className="flex min-h-dvh flex-col">
      {/* Top nav */}
      <header className="flex h-14 shrink-0 items-center border-b bg-card px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex size-7 items-center justify-center rounded-lg bg-primary">
            <Palette className="size-3.5 text-primary-foreground" aria-hidden="true" />
          </div>
          <span className="font-heading text-lg">DesignAI</span>
        </Link>

        <nav className="ml-8 flex items-center gap-1">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground",
                pathname === item.href && "bg-accent text-foreground",
              )}
            >
              <item.icon className="size-4" aria-hidden="true" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href={isDesigner ? "/dashboard/designer/settings" : "/dashboard/client/settings"}
            className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            <Settings className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Settings</span>
          </Link>
          <Separator orientation="vertical" className="mx-1 h-6" />
          <div className="flex items-center gap-2.5">
            <div className="flex size-7 items-center justify-center rounded-full bg-muted">
              <User className="size-3.5 text-muted-foreground" aria-hidden="true" />
            </div>
            <span className="text-sm font-medium">{name}</span>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto bg-background">
        {children}
      </main>
    </div>
  )
}
