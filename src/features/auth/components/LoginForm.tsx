"use client";

import Image from "next/image";
import { Check, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { signIn } from "next-auth/react";

import { loginSchema, type LoginFormValues } from "../schemas/login.schema";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const route = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
    mode: "onBlur",
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      const result = await signIn("credentials", {
        ...data,
        redirect: false,
        redirectTo: "/dashboard",
      });

      if (!result?.ok || result.error) {
        if (result?.error === "CredentialsSignin") {
          toast.error("Email or password is incorrect.", {
            style: {
              backgroundColor: "var(--sg-surface)",
              color: "var(--sg-error)",
              border: "1px solid var(--sg-border)",
            },
            hideProgressBar: true,
          });
          return;
        }

        throw new Error("Unable to reach the authentication service.");
      }

      toast.success(
        "welcome! You have successfully logged in. Redirecting to the dashboard...",
        {
          style: {
            backgroundColor: "var(--sg-soft-blue)",
            color: "var(--sg-info)",
            borderRadius: "12px",
            border: "1px solid var(--sg-border)",
          },
          hideProgressBar: true,
          icon: () => (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 fill-current text-info"
              viewBox="0 0 24 24"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
          ),
        },
      );

      route.replace("/dashboard");
      route.refresh();
    } catch {
      toast.error("Unable to sign in right now. Please try again.", {
        style: {
          backgroundColor: "var(--sg-surface)",
          color: "var(--sg-error)",
          border: "1px solid var(--sg-border)",
        },
        hideProgressBar: true,
      });
    }
  };

  const inputClassName =
    "h-[52px] w-full rounded-full border border-input-border bg-input-bg pl-[60px] pr-5 text-sm text-text-main outline-none transition-all placeholder:text-text-muted hover:border-primary-light focus:border-primary focus:ring-4 focus:ring-primary/15";

  const errorClassName = "ml-5 mt-1 text-xs text-error";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="w-full space-y-4"
      aria-label="Log in to Study Gate"
    >
      <div className="space-y-4">
        <div>
          <div className="relative">
            <label htmlFor="login-email" className="sr-only">
              Email Address
            </label>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-6 top-1/2 size-5 -translate-y-1/2 bg-text-secondary mask-[url('/images/login/email-icon.svg')] mask-center mask-no-repeat mask-size-[100%_100%]"
            />
            <input
              id="login-email"
              type="email"
              placeholder="Email Address"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "login-email-error" : undefined}
              {...register("email")}
              className={inputClassName}
            />
          </div>
          {errors.email && (
            <p id="login-email-error" className={errorClassName} role="alert">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <div className="relative">
            <label htmlFor="login-password" className="sr-only">
              Password
            </label>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-6 top-1/2 size-5 -translate-y-1/2 bg-text-secondary [mask-image:url('/images/login/password-icon.svg')] [mask-position:center] [mask-repeat:no-repeat] [mask-size:100%_100%]"
            />
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              autoComplete="current-password"
              aria-invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password ? "login-password-error" : undefined
              }
              {...register("password")}
              className={`${inputClassName} pr-14`}
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              onClick={() => setShowPassword((visible) => !visible)}
              className="absolute right-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full text-text-secondary outline-none transition hover:text-primary focus-visible:ring-2 focus-visible:ring-primary"
            >
              {showPassword ? (
                <EyeOff aria-hidden="true" size={20} />
              ) : (
                <Eye aria-hidden="true" size={20} />
              )}
            </button>
          </div>
          {errors.password && (
            <p
              id="login-password-error"
              className={errorClassName}
              role="alert"
            >
              {errors.password.message}
            </p>
          )}
        </div>
      </div>

      <div className="flex min-h-7 items-center justify-between gap-3 px-1 text-[15.5px] text-text-secondary">
        <label className="flex min-h-7 cursor-pointer items-center gap-2.5">
          <span className="relative size-4.75 shrink-0">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
              className="peer absolute inset-0 size-full cursor-pointer appearance-none rounded-[4px] border border-input-border bg-input-bg checked:border-primary checked:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            />
            <Check
              aria-hidden="true"
              size={17}
              strokeWidth={3}
              className="pointer-events-none absolute left-px top-px z-20 hidden text-background peer-checked:block"
            />
          </span>
          <span>Remember me</span>
        </label>

        <button
          type="button"
          onClick={() => toast.info("Password recovery is not available yet.")}
          className="min-h-7 text-right text-primary outline-none transition hover:underline focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-primary"
        >
          Forgot Password?
        </button>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="group flex h-13.5 w-full items-center justify-center gap-3 rounded-full bg-linear-to-r from-primary-action-start to-primary-action-end font-semibold text-on-primary shadow-[0_8px_20px_color-mix(in_srgb,var(--sg-primary)_22%,transparent)] outline-none transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:ring-4 focus-visible:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span>{isSubmitting ? "Logging in..." : "Log In"}</span>
        <Image
          src="/images/login/continue-arrow.svg"
          alt=""
          width={20}
          height={20}
          aria-hidden="true"
          className="transition-transform group-hover:translate-x-1"
        />
      </button>
    </form>
  );
}
