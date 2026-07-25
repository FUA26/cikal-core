import type React from "react"

import Link from "next/link"
import {
  BarChart3Icon,
  CheckCircle2Icon,
  ChevronLeftIcon,
  UsersIcon,
} from "lucide-react"

import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <main className="relative min-h-svh w-full overflow-x-hidden md:overflow-hidden lg:grid lg:grid-cols-2">
      <div className="relative hidden min-w-0 flex-col justify-between overflow-hidden border-r bg-muted/40 p-8 lg:flex lg:w-full xl:p-12">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 50%, currentColor 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative z-10">
          <Logo />
        </div>

        <div className="relative z-10 mt-16 max-w-lg">
          <h1 className="max-w-xl text-4xl font-semibold tracking-tight text-balance md:text-5xl lg:text-6xl">
            Manage your work.
            <br />
            Serve clients faster.
          </h1>
          <p className="mt-6 max-w-md text-sm leading-6 text-muted-foreground md:text-base">
            A streamlined workspace to organize client requests, track progress,
            and keep your team aligned in one place.
          </p>

          <div className="mt-12 space-y-8">
            <div className="flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border bg-background shadow-sm">
                <UsersIcon className="size-5 text-primary" />
              </div>
              <div>
                <h2 className="mb-1 text-sm font-medium text-foreground">
                  Client Management
                </h2>
                <p className="text-sm text-muted-foreground">
                  Keep all client details and conversations organized.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border bg-background shadow-sm">
                <CheckCircle2Icon className="size-5 text-primary" />
              </div>
              <div>
                <h2 className="mb-1 text-sm font-medium text-foreground">
                  Workflow Tracking
                </h2>
                <p className="text-sm text-muted-foreground">
                  Monitor tasks, progress, and deadlines with clarity.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border bg-background shadow-sm">
                <BarChart3Icon className="size-5 text-primary" />
              </div>
              <div>
                <h2 className="mb-1 text-sm font-medium text-foreground">
                  Insights and Reports
                </h2>
                <p className="text-sm text-muted-foreground">
                  View performance and activity at a glance.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute right-0 bottom-24 hidden w-[400px] translate-x-1/3 rotate-[-5deg] flex-col gap-4 rounded-xl border bg-background p-4 opacity-80 shadow-lg xl:flex"
        >
          <div className="mb-2 flex gap-2">
            <div className="size-3 rounded-full bg-muted-foreground/30" />
            <div className="size-3 rounded-full bg-muted-foreground/30" />
            <div className="size-3 rounded-full bg-muted-foreground/30" />
          </div>
          <div className="h-8 rounded bg-muted/40" />
          <div className="h-24 rounded bg-muted/40" />
          <div className="h-8 w-1/2 rounded bg-muted/40" />
        </div>
      </div>

      <div className="relative flex min-h-svh w-full min-w-0 flex-col justify-center overflow-hidden px-6 py-12 sm:px-8 sm:py-14 lg:w-full">
        <Button
          asChild
          className="absolute top-5 left-4 sm:top-7 sm:left-5"
          variant="ghost"
        >
          <Link href="/">
            <ChevronLeftIcon data-icon="inline-start" />
            Home
          </Link>
        </Button>

        <div className="mx-auto w-full max-w-md">{children}</div>
      </div>
    </main>
  )
}
