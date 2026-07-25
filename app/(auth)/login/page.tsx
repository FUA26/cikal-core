"use client"

import { useState } from "react"

import Link from "next/link"
import { LayoutDashboardIcon } from "lucide-react"

import { Divider } from "@/components/divider"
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
              <Button asChild variant="link" className="h-auto p-0 text-sm">
                <Link href="/forgot-password">Forget password?</Link>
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
              By continuing, you agree to our <a href="#">privacy policy</a>.
            </FieldDescription>
            <FieldDescription className="text-center">
              Don&apos;t have an account?{" "}
              <Link className="underline underline-offset-4" href="/register">
                Sign up
              </Link>
            </FieldDescription>
          </Field>
        </FieldGroup>
      </form>
    </div>
  )
}
