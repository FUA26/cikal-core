"use client"

import { useState } from "react"

import Link from "next/link"
import { UserPlus2Icon } from "lucide-react"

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

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({
    name: false,
    email: false,
    password: false,
    confirmPassword: false,
  })

  return (
    <div className="mx-auto w-full max-w-md space-y-6 sm:space-y-8">
      <div className="space-y-4 text-center">
        <div className="flex w-full justify-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <UserPlus2Icon className="size-7" />
          </div>
        </div>
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">
            Create your account
          </h1>
          <p className="text-sm text-muted-foreground">
            Start with a workspace account for your team.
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
            <FieldLabel htmlFor="auth-register-name">
              <span>Full name</span>
              <span className="text-destructive">*</span>
            </FieldLabel>
            <Input
              id="auth-register-name"
              placeholder="Maya Chen"
              required
              aria-invalid={fieldErrors.name || undefined}
              onInvalid={(event) => {
                event.preventDefault()
                setFieldErrors((current) => ({ ...current, name: true }))
              }}
              onInput={(event) => {
                if (event.currentTarget.validity.valid) {
                  setFieldErrors((current) => ({ ...current, name: false }))
                }
              }}
            />
            {fieldErrors.name ? (
              <FieldError>Full name is required to continue.</FieldError>
            ) : null}
          </Field>
          <Field>
            <FieldLabel htmlFor="auth-register-company">
              <span>Workspace</span>
            </FieldLabel>
            <Input id="auth-register-company" placeholder="Northstar Studio" />
          </Field>
          <Field>
            <FieldLabel htmlFor="auth-register-email">
              <span>Email</span>
              <span className="text-destructive">*</span>
            </FieldLabel>
            <Input
              id="auth-register-email"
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
                  setFieldErrors((current) => ({ ...current, email: false }))
                }
              }}
            />
            {fieldErrors.email ? (
              <FieldError>Email is required to continue.</FieldError>
            ) : null}
          </Field>
          <Field>
            <FieldLabel htmlFor="auth-register-password">
              <span>Password</span>
              <span className="text-destructive">*</span>
            </FieldLabel>
            <Input
              id="auth-register-password"
              variant="password"
              showPassword={showPassword}
              placeholder="Create a password"
              onShowPasswordChange={setShowPassword}
              required
              aria-invalid={fieldErrors.password || undefined}
              onInvalid={(event) => {
                event.preventDefault()
                setFieldErrors((current) => ({ ...current, password: true }))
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
          <Field>
            <FieldLabel htmlFor="auth-register-confirm-password">
              <span>Confirm password</span>
              <span className="text-destructive">*</span>
            </FieldLabel>
            <Input
              id="auth-register-confirm-password"
              variant="password"
              showPassword={showConfirmPassword}
              placeholder="Repeat your password"
              onShowPasswordChange={setShowConfirmPassword}
              required
              aria-invalid={fieldErrors.confirmPassword || undefined}
              onInvalid={(event) => {
                event.preventDefault()
                setFieldErrors((current) => ({
                  ...current,
                  confirmPassword: true,
                }))
              }}
              onInput={(event) => {
                if (event.currentTarget.validity.valid) {
                  setFieldErrors((current) => ({
                    ...current,
                    confirmPassword: false,
                  }))
                }
              }}
            />
            {fieldErrors.confirmPassword ? (
              <FieldError>Confirm your password to continue.</FieldError>
            ) : null}
          </Field>
          <Field className="gap-3">
            <div className="flex items-start gap-3 rounded-xl border p-4">
              <Checkbox id="auth-register-terms" required />
              <div className="grid gap-1 leading-snug">
                <label
                  htmlFor="auth-register-terms"
                  className="text-sm leading-none font-medium"
                >
                  I agree to the terms
                </label>
                <p className="text-sm text-muted-foreground">
                  Accept the privacy policy and workspace terms to create your
                  account.
                </p>
              </div>
            </div>
          </Field>
          <Field>
            <Button type="submit" className="w-full">
              Create account
            </Button>
            <Divider>OR</Divider>
            <div className="grid gap-3 sm:grid-cols-2">
              <Button variant="outline" type="button" className="w-full">
                <SocialIcon brand="google" className="size-4" />
                Google
              </Button>
              <Button variant="outline" type="button" className="w-full">
                <SocialIcon brand="github" className="size-4" />
                GitHub
              </Button>
            </div>
            <FieldDescription className="text-center">
              Need an invite instead?{" "}
              <a className="underline underline-offset-4" href="#">
                Contact admin
              </a>
            </FieldDescription>
            <FieldDescription className="text-center">
              Already have an account?{" "}
              <Link className="underline underline-offset-4" href="/login">
                Login
              </Link>
            </FieldDescription>
          </Field>
        </FieldGroup>
      </form>
    </div>
  )
}
