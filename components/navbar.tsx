import Link from "next/link"
import { Palette } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"

const navLinks = [
  ["How It Works", "/#how-it-works"],
  ["For Clients", "/clients"],
  ["For Designers", "/designers"],
  ["FAQ", "/#faq"],
]

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/50 bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center px-6">
        <a href="/" className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-full bg-primary">
            <Palette className="size-4 text-primary-foreground" aria-hidden="true" />
          </div>
          <span className="font-heading text-xl font-300">
            DesignAI
          </span>
        </a>
        <nav className="ml-10 hidden items-center gap-8 md:flex">
          {navLinks.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-[15px] font-medium text-muted-foreground hover:text-foreground"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <Link href="/dashboard/onboarding" className={buttonVariants({ variant: "ghost", size: "sm" })}>
            Log In
          </Link>
          <Link href="/dashboard/onboarding" className={buttonVariants({ size: "sm" })}>
            Get Started
          </Link>
        </div>
      </div>
    </header>
  )
}
