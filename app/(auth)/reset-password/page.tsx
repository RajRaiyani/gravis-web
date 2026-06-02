import Link from "next/link";

import ResetPasswordForm from "@/components/pages/login/reset-password-form";

interface ResetPasswordPageProps {
  searchParams: Promise<{ token?: string }>;
}

export default async function ResetPasswordPage({ searchParams }: ResetPasswordPageProps) {
  const resolved = await searchParams;
  const token = resolved.token || "";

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
            Enter OTP and set your new password.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card space-y-4 p-6 shadow-sm sm:p-8">
          <div className="flex items-start justify-between gap-6">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                Reset password
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Use the OTP sent to your phone number to reset your password.
              </p>
            </div>
            <Link href="/" className="text-sm font-medium text-primary hover:underline">
              Back to home
            </Link>
          </div>

          <ResetPasswordForm token={token} />
        </div>
      </div>
    </div>
  );
}
