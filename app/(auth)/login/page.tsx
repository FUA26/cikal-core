"use client"

import { useState } from "react"

import Link from "next/link"
import {
  BarChart3Icon,
  CheckCircle2Icon,
  ChevronLeftIcon,
  LayoutDashboardIcon,
  UsersIcon,
} from "lucide-react"

import { Divider } from "@/components/divider"
import { Logo } from "@/components/logo"
import { SocialIcon } from "@/components/social-icon"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({
    email: false,
    password: false,
  })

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

        <div className="mx-auto w-full max-w-md space-y-6 sm:space-y-8">
          <div className="space-y-4 text-center">
            <div className="flex w-full justify-center">
              <div className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <LayoutDashboardIcon className="size-7" />
              </div>
            </div>
            <div className="space-y-1">
              <h1 className="text-2xl font-semibold tracking-tight">
                Login to your account
              </h1>
              <p className="text-sm text-muted-foreground">
                Enter your email below to login to your account
              </p>
            </div>
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault()
              event.currentTarget.checkValidity()
            }}
          >
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="auth-login-email">
                  <span>Email</span>
                  <span className="text-destructive">*</span>
                </FieldLabel>
                <Input
                  id="auth-login-email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  aria-invalid={fieldErrors.email || undefined}
                  onInvalid={(event) => {
                    event.preventDefault()
                    setFieldErrors((current) => ({ ...current, email: true }))
                  }}
                  onInput={(event) => {
                    if (event.currentTarget.validity.valid) {
                      setFieldErrors((current) => ({
                        ...current,
                        email: false,
                      }))
                    }
                  }}
                />
                {fieldErrors.email ? (
                  <FieldError>Email is required to continue.</FieldError>
                ) : null}
              </Field>
              <Field>
                <div className="flex items-center justify-between gap-3">
                  <FieldLabel htmlFor="auth-login-password">
                    <span>Password</span>
                    <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Button
                    variant="link"
                    type="button"
                    className="h-auto p-0 text-sm"
                  >
                    Forget password?
                  </Button>
                </div>
                <Input
                  id="auth-login-password"
                  variant="password"
                  showPassword={showPassword}
                  placeholder="********"
                  onShowPasswordChange={setShowPassword}
                  required
                  aria-invalid={fieldErrors.password || undefined}
                  onInvalid={(event) => {
                    event.preventDefault()
                    setFieldErrors((current) => ({
                      ...current,
                      password: true,
                    }))
                  }}
                  onInput={(event) => {
                    if (event.currentTarget.validity.valid) {
                      setFieldErrors((current) => ({
                        ...current,
                        password: false,
                      }))
                    }
                  }}
                />
                {fieldErrors.password ? (
                  <FieldError>Password is required to continue.</FieldError>
                ) : null}
              </Field>
              <Field className="gap-3">
                <div className="flex items-start gap-3 rounded-xl border p-4">
                  <Checkbox id="auth-login-remember" />
                  <div className="grid gap-1 leading-snug">
                    <label
                      htmlFor="auth-login-remember"
                      className="text-sm leading-none font-medium"
                    >
                      Remember me
                    </label>
                    <p className="text-sm text-muted-foreground">
                      Keep me signed in on this device for faster access.
                    </p>
                  </div>
                </div>
              </Field>
              <Field>
                <Button type="submit" className="w-full">
                  Login
                </Button>
                <Divider>OR</Divider>
                <Button variant="outline" type="button" className="w-full">
                  <SocialIcon brand="google" className="size-4" />
                  Login with Google
                </Button>
                <FieldDescription className="text-center">
                  By continuing, you agree to our <a href="#">privacy policy</a>
                  .
                </FieldDescription>
                <FieldDescription className="text-center">
                  Don&apos;t have an account? <a href="#">Sign up</a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </div>
      </div>
    </main>
  )
}
