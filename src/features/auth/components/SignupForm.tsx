"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";

import { signupAction } from "../actions/signup.action";
import { signupSchema, type SignupFormValues } from "../schemas/signup.schema";
import { useRouter } from "next/navigation";

// Input Icons
function UserIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-5 w-5"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-5 w-5"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function AgeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-5 w-5"
    >
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
      <path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-5 w-5"
    >
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      <path d="M12 14v3" />
    </svg>
  );
}

function EyeIcon({ visible }: { visible: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-5 w-5"
    >
      {visible ? (
        <>
          <path d="M3 3l18 18" />
          <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
          <path d="M9.9 5.2A11 11 0 0 1 12 5c5 0 8.5 4.5 9.5 7-.4 1-1.2 2.1-2.3 3.1" />
          <path d="M6.2 6.2C4 7.5 2.7 9.7 2.5 12c.8 2.1 4.3 7 9.5 7 1.3 0 2.5-.3 3.5-.8" />
        </>
      ) : (
        <>
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
          <circle cx="12" cy="12" r="3" />
        </>
      )}
    </svg>
  );
}

export default function SignupForm() {
  const route = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      email: "",
      first_name: "",
      last_name: "",
      age: undefined,
      password: "",
    },
    mode: "onBlur",
  });

  const onSubmit = async (data: SignupFormValues) => {
    try {
      const result = await signupAction(data);
      
      if (!result.success) {
        throw new Error("Failed to create user");
      }
      
      setTimeout(() => route.push("/login"), 1000);
      if (result.warning) { toast.warning(result.warning); return; }
      toast.success(
        "Your account has been created. Please log in.",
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
    } catch {
      toast.error("Something went wrong. Please try again.", {
        style: {
          backgroundColor: "var(--sg-surface)",
          color: "var(--sg-error)",
          border: "1px solid var(--sg-border)",
        },
        hideProgressBar: true,
      });
    }
  };

  const inputClass =
    "h-[52px] w-full rounded-full border border-input-border bg-input-bg pl-[60px] pr-5 text-sm text-text-main outline-none transition-all placeholder:text-text-muted hover:border-primary-light focus:border-primary focus:ring-4 focus:ring-primary/15";

  const iconClass =
    "pointer-events-none absolute left-6 top-1/2 -translate-y-1/2 text-text-secondary";

  const errorClass = "ml-5 mt-1 text-xs text-error";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="w-full space-y-4"
    >
      {/* First Name */}
      <div>
        <div className="relative">
          <label htmlFor="first_name" className={iconClass}>
            <UserIcon />
          </label>

          <input
            id="first_name"
            type="text"
            placeholder="First Name"
            autoComplete="given-name"
            {...register("first_name")}
            className={inputClass}
          />
        </div>

        {errors.first_name && (
          <p className={errorClass}>{errors.first_name.message}</p>
        )}
      </div>

      {/* Last Name */}
      <div>
        <div className="relative">
          <label htmlFor="last_name" className={iconClass}>
            <UserIcon />
          </label>

          <input
            id="last_name"
            type="text"
            placeholder="Last Name"
            autoComplete="family-name"
            {...register("last_name")}
            className={inputClass}
          />
        </div>

        {errors.last_name && (
          <p className={errorClass}>{errors.last_name.message}</p>
        )}
      </div>

      {/* Age */}
      <div>
        <div className="relative">
          <label htmlFor="age" className={iconClass}>
            <AgeIcon />
          </label>

          <input
            id="age"
            type="number"
            inputMode="numeric"
            min={1}
            max={120}
            step={1}
            placeholder="Age"
            autoComplete="off"
            {...register("age", { valueAsNumber: true })}
            className={inputClass}
          />
        </div>

        {errors.age && <p className={errorClass}>{errors.age.message}</p>}
      </div>

      {/* Email */}
      <div>
        <div className="relative">
          <label htmlFor="email" className={iconClass}>
            <MailIcon />
          </label>

          <input
            id="email"
            type="email"
            placeholder="Email Address"
            autoComplete="email"
            {...register("email")}
            className={inputClass}
          />
        </div>

        {errors.email && <p className={errorClass}>{errors.email.message}</p>}
      </div>

      {/* Password */}
      <div>
        <div className="relative">
          <label htmlFor="password" className={iconClass}>
            <LockIcon />
          </label>

          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            autoComplete="new-password"
            {...register("password")}
            className={`${inputClass} pr-14`}
          />

          <button
            type="button"
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-5 top-1/2 -translate-y-1/2 text-text-secondary transition hover:text-primary"
          >
            <EyeIcon visible={showPassword} />
          </button>
        </div>

        {errors.password && (
          <p className={errorClass}>{errors.password.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="group flex h-13.5 w-full items-center justify-center gap-3 rounded-full bg-linear-to-r from-primary-action-start to-primary-action-end font-semibold text-on-primary shadow-[0_8px_20px_color-mix(in_srgb,var(--sg-primary)_22%,transparent)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_color-mix(in_srgb,var(--sg-primary)_28%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span>{isSubmitting ? "Creating Account..." : "Sign Up"}</span>

        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="h-5 w-5 transition-transform group-hover:translate-x-1"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </button>
    </form>
  );
}
