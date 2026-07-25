import Link from "next/link"
import { MailCheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function ForgotPasswordPage() {
  return (
    <div className="mx-auto w-full max-w-md space-y-6 sm:space-y-8">
      <div className="space-y-4 text-center">
        <div className="flex w-full justify-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <MailCheckIcon className="size-7" />
          </div>
        </div>
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">
            Reset your password
          </h1>
          <p className="text-sm text-muted-foreground">
            We&apos;ll send a reset link to your email address.
          </p>
        </div>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault()
        }}
      >
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="auth-reset-email">
              <span>Email</span>
            </FieldLabel>
            <Input
              id="auth-reset-email"
              type="email"
              placeholder="m@example.com"
              required
            />
          </Field>
          <Field>
            <Button type="submit" className="w-full">
              Send reset link
            </Button>
            <FieldDescription className="text-center">
              Remembered your password?{" "}
              <Link className="underline underline-offset-4" href="/login">
                Back to login
              </Link>
            </FieldDescription>
          </Field>
        </FieldGroup>
      </form>
    </div>
  )
}
