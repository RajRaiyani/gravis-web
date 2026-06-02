"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { useMutation } from "@tanstack/react-query";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { forgotPassword } from "@/services/api/customers.api";
import type { ForgotPasswordRequest } from "@/types/customer.type";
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

export default function ForgotPasswordForm() {
  const router = useRouter();

  const phoneForm = useForm<z.infer<typeof requestOtpSchema>>({
    resolver: zodResolver(requestOtpSchema),
    defaultValues: {
      phone_number: "",
    },
  });

  const {
    mutate: requestOtp,
    isPending: requestingOtp,
    isError,
    error,
  } = useMutation({
    mutationFn: (payload: ForgotPasswordRequest) => forgotPassword(payload),
    onSuccess: (data) => {
      if (!data.token) {
        toast.error("Could not initiate reset. Please try again.");
        return;
      }
      toast.success("OTP sent to your phone number.");
      router.push(`/reset-password?token=${encodeURIComponent(data.token)}`);
    },
  });

  function onSubmitPhone(values: z.infer<typeof requestOtpSchema>) {
    requestOtp(values);
  }

  return (
    <div className="mt-6 space-y-6">
      <form
        onSubmit={phoneForm.handleSubmit(onSubmitPhone)}
        className="space-y-5"
      >
        {isError && (
          <p className="text-destructive text-sm font-normal">
            {error?.message || "Something went wrong. Please try again."}
          </p>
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
