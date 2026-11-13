
"use client";

import { signUpSchema } from "@/app/schemas/auth";
import MainButton from "@/components/shared/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";

import { zodResolver } from "@hookform/resolvers/zod";
import { PlantPot } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type SignUpFormValues = z.infer<typeof signUpSchema>;

const SignUpPage = () => {
  const router = useRouter();

  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: SignUpFormValues) {
    try {
      const { error } = await authClient.signUp.email({
        email: data.email,
        name: data.name,
        password: data.password,
      });

      if (error) {
        toast.error(error.message || "Sign up failed");
        return;
      }

      toast.success("Account created successfully!");

      router.replace("/");
      router.refresh();
    } catch (error) {
      console.error("Sign up error:", error);
      toast.error("Something went wrong. Please try again.");
    }
  }

  return (
    <div className="flex w-full items-center justify-center px-4 py-8 sm:px-6">
      <Card className="w-full max-w-md overflow-hidden rounded-2xl border border-secondary bg-white shadow-xl shadow-green-950/5">
        <CardHeader className="space-y-3 px-5 pt-8 text-center sm:px-8 sm:pt-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary/40">
            <PlantPot className="size-7 text-primary" />
          </div>

          <CardTitle className="font-lora text-2xl font-bold tracking-tight text-primary sm:text-3xl">
            Create Account
          </CardTitle>

          <CardDescription className="font-inter text-sm text-gray-500 sm:text-base">
            Sign up to access your account
          </CardDescription>
        </CardHeader>

        <CardContent className="px-5 pb-8 pt-6 sm:px-8">
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FieldGroup className="gap-5">
              {/* Name */}
              <Controller
                name="name"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel className="font-inter text-sm font-semibold text-gray-700">
                      Full Name
                    </FieldLabel>

                    <Input
                      {...field}
                      type="text"
                      placeholder="Eli Don"
                      aria-invalid={fieldState.invalid}
                      className="h-11 rounded-xl border-gray-200 bg-gray-50/50 px-4 transition-all focus-visible:border-secondary focus-visible:ring-accent/20"
                    />

                    {fieldState.error && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              {/* Email */}
              <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel className="font-inter text-sm font-semibold text-gray-700">
                      Email
                    </FieldLabel>

                    <Input
                      {...field}
                      type="email"
                      placeholder="test@gmail.com"
                      aria-invalid={fieldState.invalid}
                      className="h-11 rounded-xl border-gray-200 bg-gray-50/50 px-4 transition-all focus-visible:border-secondary focus-visible:ring-accent/20"
                    />

                    {fieldState.error && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              {/* Password */}
              <Controller
                name="password"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel className="font-inter text-sm font-semibold text-gray-700">
                      Password
                    </FieldLabel>

                    <Input
                      {...field}
                      type="password"
                      placeholder="********"
                      className="h-11 rounded-xl border-gray-200 bg-gray-50/50 px-4 transition-all focus-visible:border-secondary focus-visible:ring-accent/20"
                      aria-invalid={fieldState.invalid}
                    />

                    {fieldState.error && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>

            <MainButton
              type="submit"
              disabled={form.formState.isSubmitting}
              className="w-full cursor-pointer"
            >
              {form.formState.isSubmitting ? "Creating account..." : "Sign Up"}
            </MainButton>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default SignUpPage;
