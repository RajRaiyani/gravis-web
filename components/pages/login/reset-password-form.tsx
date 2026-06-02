"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { useMutation } from "@tanstack/react-query";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { resetPassword } from "@/services/api/customers.api";
import type { ResetPasswordRequest } from "@/types/customer.type";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const resetPasswordSchema = z.object({
  otp: z.string().trim().length(6, "OTP must be 6 digits"),
  new_password: z.string().trim().min(6, "Password must be at least 6 characters"),
});

interface ResetPasswordFormProps {
  token: string;
}

export default function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const router = useRouter();

  const form = useForm<z.infer<typeof resetPasswordSchema>>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      otp: "",
      new_password: "",
    },
  });

  const { mutate: submitReset, isPending, isError, error } = useMutation({
    mutationFn: (payload: ResetPasswordRequest) => resetPassword(payload),
    onSuccess: (data) => {
      toast.success(data.message || "Password reset successful.");
      router.replace("/login");
    },
  });

  function onSubmit(values: z.infer<typeof resetPasswordSchema>) {
    if (!token) {
      toast.error("Reset session expired. Request OTP again.");
      router.replace("/forgot-password");
      return;
    }

    submitReset({
      token,
      otp: values.otp,
      new_password: values.new_password,
    });
  }

  return (
    <div className="mt-6 space-y-6">
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        {isError && (
          <p className="text-destructive text-sm font-normal">
            {error?.message || "Something went wrong. Please try again."}
          </p>
        )}

        <Controller
          control={form.control}
          name="otp"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="otp">
                <FieldTitle>
                  OTP <span className="text-destructive">*</span>
                </FieldTitle>
              </FieldLabel>
              <FieldContent>
                <Input
                  id="otp"
                  type="tel"
                  className="h-11 text-center tracking-[0.4em]"
                  placeholder="6-digit OTP"
                  aria-invalid={fieldState.invalid}
                  maxLength={6}
                  {...field}
                  onChange={(event) =>
                    field.onChange(event.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                />
                <FieldError errors={[fieldState.error]} />
              </FieldContent>
            </Field>
          )}
        />

        <Controller
          control={form.control}
          name="new_password"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="new_password">
                <FieldTitle>
                  New password <span className="text-destructive">*</span>
                </FieldTitle>
              </FieldLabel>
              <FieldContent>
                <Input
                  id="new_password"
                  type="password"
                  className="h-11"
                  placeholder="Enter new password"
                  autoComplete="new-password"
                  aria-invalid={fieldState.invalid}
                  {...field}
                />
                <FieldError errors={[fieldState.error]} />
              </FieldContent>
            </Field>
          )}
        />

        <Button type="submit" size="lg" className="w-full" disabled={isPending}>
          {isPending ? "Resetting…" : "Reset password"}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Need a new OTP?{" "}
        <Link href="/forgot-password" className="font-medium text-primary hover:underline">
          Request again
        </Link>
        .
      </p>
    </div>
  );
}
