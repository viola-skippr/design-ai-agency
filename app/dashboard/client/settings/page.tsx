"use client"

import { Check, CreditCard, User } from "lucide-react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

const plans = [
  {
    name: "Starter",
    price: "$1,495",
    period: "/month",
    features: [
      "1 active request at a time",
      "Vetted human designer",
      "AI communication 24/7",
      "3–5 day turnaround",
      "Source files included",
    ],
    current: false,
  },
  {
    name: "Pro",
    price: "$2,995",
    period: "/month",
    features: [
      "2 active requests at a time",
      "Priority designer matching",
      "AI communication 24/7",
      "2–3 day turnaround",
      "Source files + brand library",
      "Unlimited revisions",
    ],
    current: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    features: [
      "Unlimited active requests",
      "Dedicated design team",
      "AI communication 24/7",
      "1–2 day turnaround",
      "Custom SLA",
      "Team seats & permissions",
    ],
    current: false,
  },
]

export default function ClientSettings() {
  return (
    <div className="flex flex-col gap-10 p-8">
      <div>
        <h1 className="font-heading text-3xl">Settings</h1>
        <p className="mt-1 text-muted-foreground">
          Manage your profile and subscription.
        </p>
      </div>

      {/* Profile */}
      <section>
        <h2 className="font-heading text-xl">Profile</h2>
        <Card className="mt-4 py-0">
          <CardContent className="grid gap-6 p-6 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="settings-name">Full name</Label>
              <Input id="settings-name" defaultValue="Sarah Kim" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="settings-email">Email</Label>
              <Input id="settings-email" type="email" defaultValue="sarah@finova.io" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="settings-company">Company</Label>
              <Input id="settings-company" defaultValue="Finova" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="settings-role">Role</Label>
              <Input id="settings-role" defaultValue="Head of Marketing" />
            </div>
          </CardContent>
        </Card>
        <div className="mt-4 flex justify-end">
          <Button>Save Changes</Button>
        </div>
      </section>

      <Separator />

      {/* Subscription */}
      <section>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-heading text-xl">Subscription</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              You&apos;re on the <span className="font-medium text-foreground">Pro</span> plan.
              Next billing date: <span className="font-medium text-foreground">May 10, 2026</span>.
            </p>
          </div>
          <Badge className="bg-primary/10 text-primary">Active</Badge>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={cn(
                "relative overflow-visible py-0",
                plan.current && "ring-2 ring-primary",
              )}
            >
              {plan.current && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                  Current Plan
                </Badge>
              )}
              <CardContent className="flex flex-col gap-4 p-5">
                <div>
                  <p className="text-base font-medium">{plan.name}</p>
                  <div className="mt-1">
                    <span className="font-heading text-3xl">{plan.price}</span>
                    <span className="text-sm text-muted-foreground">{plan.period}</span>
                  </div>
                </div>
                <Separator />
                <ul className="flex flex-col gap-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={plan.current ? "outline" : "default"}
                  className="w-full"
                  disabled={plan.current}
                >
                  {plan.current
                    ? "Current Plan"
                    : plan.price === "Custom"
                      ? "Contact Sales"
                      : "Switch to " + plan.name}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      {/* Payment Method */}
      <section>
        <h2 className="font-heading text-xl">Payment Method</h2>
        <Card className="mt-4 py-0">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
              <CreditCard className="size-5 text-muted-foreground" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Visa ending in 4242</p>
              <p className="text-xs text-muted-foreground">Expires 12/2028</p>
            </div>
            <Button variant="outline" size="sm">Update</Button>
          </CardContent>
        </Card>
      </section>

      <Separator />

      {/* Billing History */}
      <section>
        <h2 className="font-heading text-xl">Billing History</h2>
        <Card className="mt-4 py-0">
          <CardContent className="p-0">
            {[
              { date: "Apr 10, 2026", amount: "$2,995", plan: "Pro", status: "Paid" },
              { date: "Mar 10, 2026", amount: "$2,995", plan: "Pro", status: "Paid" },
              { date: "Feb 10, 2026", amount: "$1,495", plan: "Starter", status: "Paid" },
            ].map((invoice, i) => (
              <div
                key={i}
                className={cn(
                  "flex items-center justify-between px-5 py-3",
                  i < 2 && "border-b",
                )}
              >
                <div>
                  <p className="text-sm font-medium">{invoice.date}</p>
                  <p className="text-xs text-muted-foreground">{invoice.plan} plan</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium tabular-nums">{invoice.amount}</span>
                  <Badge variant="outline" className="text-xs">{invoice.status}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      {/* Danger Zone */}
      <section>
        <h2 className="font-heading text-xl text-destructive">Cancel Subscription</h2>
        <p className="mt-1 text-sm text-pretty text-muted-foreground">
          Cancel anytime. You&apos;ll keep access until the end of your billing period.
          Your first month is risk-free — full refund if not satisfied.
        </p>
        <Button variant="destructive" className="mt-4">
          Cancel Subscription
        </Button>
      </section>
    </div>
  )
}
