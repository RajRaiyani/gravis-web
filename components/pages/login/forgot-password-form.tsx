"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-hot-toast";
import { useMutation } from "@tanstack/react-query";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { forgotPassword, resetPassword } from "@/services/api/customers.api";
import type {
  ForgotPasswordRequest,
  ResetPasswordRequest,
} from "@/types/customer.type";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const requestOtpSchema = z.object({
  phone_number: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
});

const resetPasswordSchema = z.object({
  otp: z.string().trim().length(6, "OTP must be 6 digits"),
  new_password: z.string().trim().min(6, "Password must be at least 6 characters"),
});

export default function ForgotPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [resetToken, setResetToken] = useState<string>(
    searchParams.get("token") || ""
  );

  const phoneForm = useForm<z.infer<typeof requestOtpSchema>>({
    resolver: zodResolver(requestOtpSchema),
    defaultValues: {
      phone_number: "",
    },
  });

  const resetForm = useForm<z.infer<typeof resetPasswordSchema>>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      otp: "",
      new_password: "",
    },
  });

  const {
    mutate: requestOtp,
    isPending: requestingOtp,
    isError: isRequestOtpError,
    error: requestOtpError,
  } = useMutation({
    mutationFn: (payload: ForgotPasswordRequest) => forgotPassword(payload),
    onSuccess: (data) => {
      if (!data.token) {
        toast.error("Could not initiate reset. Please try again.");
        return;
      }
      setResetToken(data.token);
      const query = new URLSearchParams(searchParams.toString());
      query.set("token", data.token);
      router.replace(`/forgot-password?${query.toString()}`);
      toast.success("OTP sent to your phone number.");
    },
  });

  const {
    mutate: submitReset,
    isPending: resettingPassword,
    isError: isResetError,
    error: resetError,
  } = useMutation({
    mutationFn: (payload: ResetPasswordRequest) => resetPassword(payload),
    onSuccess: (data) => {
      toast.success(data.message || "Password reset successful.");
      router.replace("/login");
    },
  });

  function onSubmitPhone(values: z.infer<typeof requestOtpSchema>) {
    requestOtp(values);
  }

  function onSubmitReset(values: z.infer<typeof resetPasswordSchema>) {
    const tokenFromUrl = searchParams.get("token") || resetToken;

    if (!tokenFromUrl) {
      toast.error("Reset session expired. Request OTP again.");
      return;
    }

    if (!resetToken && tokenFromUrl) {
      setResetToken(tokenFromUrl);
    }

    submitReset({
      token: tokenFromUrl,
      otp: values.otp,
      new_password: values.new_password,
    });
  }

  const errorMessage =
    requestOtpError?.message || resetError?.message || "Something went wrong. Please try again.";

  return (
    <div className="mt-6 space-y-6">
      {!(searchParams.get("token") || resetToken) ? (
        <form
          onSubmit={phoneForm.handleSubmit(onSubmitPhone)}
          className="space-y-5"
        >
          {isRequestOtpError && (
            <p className="text-destructive text-sm font-normal">{errorMessage}</p>
          )}

          <Controller
            control={phoneForm.control}
            name="phone_number"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="phone_number">
                  <FieldTitle>
                    Phone number <span className="text-destructive">*</span>
                  </FieldTitle>
                </FieldLabel>
                <FieldContent>
                  <Input
                    id="phone_number"
                    type="tel"
                    className="h-11"
                    placeholder="10-digit mobile number"
                    aria-invalid={fieldState.invalid}
                    {...field}
                    onChange={(event) =>
                      field.onChange(event.target.value.replace(/\D/g, "").slice(0, 10))
                    }
                  />
                  <FieldError errors={[fieldState.error]} />
                </FieldContent>
              </Field>
            )}
          />

          <Button type="submit" size="lg" className="w-full" disabled={requestingOtp}>
            {requestingOtp ? "Sending OTP…" : "Send OTP"}
          </Button>
        </form>
      ) : (
        <form
          onSubmit={resetForm.handleSubmit(onSubmitReset)}
          className="space-y-5"
        >
          {isResetError && (
            <p className="text-destructive text-sm font-normal">{errorMessage}</p>
          )}

          <Controller
            control={resetForm.control}
            name="otp"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>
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
            control={resetForm.control}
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

          <Button type="submit" size="lg" className="w-full" disabled={resettingPassword}>
            {resettingPassword ? "Resetting…" : "Reset password"}
          </Button>
        </form>
      )}

      <p className="text-center text-sm text-muted-foreground">
        Remembered your password?{" "}
        <Link href="/login" className="font-medium text-primary hover:underline">
          Back to login
        </Link>
        .
      </p>
    </div>
  );
}
