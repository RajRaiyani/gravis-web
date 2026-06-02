import { Suspense } from "react";
import Link from "next/link";

import ForgotPasswordForm from "@/components/pages/login/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen bg-background px-4 py-12 md:px-6">
      <div className="mx-auto flex h-fit max-w-lg flex-col justify-center">
        <div className="mb-8 flex flex-col items-center gap-2 text-center">
          <Link
            href="/"
            className="font-michroma text-3xl font-bold tracking-tight text-primary transition-opacity hover:opacity-90"
          >
            Gravis
          </Link>
          <p className="text-sm text-muted-foreground">
            Reset your password using OTP verification.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card space-y-4 p-6 shadow-sm sm:p-8">
          <div className="flex items-start justify-between gap-6">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                Forgot password
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Enter your phone number and verify OTP to set a new password.
              </p>
            </div>
            <Link href="/" className="text-sm font-medium text-primary hover:underline">
              Back to home
            </Link>
          </div>

          <Suspense
            fallback={
              <div className="mt-6 text-sm text-muted-foreground">
                Loading forgot password form…
              </div>
            }
          >
            <ForgotPasswordForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
