"use client";

import Image from "next/image";
import { useState } from "react";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "react-toastify";

import { changePassword } from "../actions/changePassword";
import {
  changePasswordSchema,
  type ChangePasswordFormValues,
} from "../schemas/change-password.schema";

type PasswordFieldProps = {
  id: string;
  label: string;
  placeholder: string;
  registration: UseFormRegisterReturn;
  error?: string;
};

function PasswordField({
  id,
  label,
  placeholder,
  registration,
  error,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="flex w-full flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-text-secondary">
        {label}
      </label>

      <div
        className={`flex h-11 items-center gap-3 rounded-full border bg-input-bg/80 px-4 transition-colors focus-within:ring-2 ${
          error
            ? "border-red-500 focus-within:ring-red-500/20"
            : "border-input-border focus-within:border-primary focus-within:ring-primary/20"
        }`}
      >
        <Image
          src="/images/login/password-icon.svg"
          alt=""
          width={23}
          height={23}
          aria-hidden="true"
          className="shrink-0"
        />

        <input
          {...registration}
          id={id}
          name={registration.name}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          autoComplete={
            id === "current-password" ? "current-password" : "new-password"
          }
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className="min-w-0 flex-1 bg-transparent text-sm text-text-main outline-none placeholder:text-text-secondary"
        />

        <button
          type="button"
          onClick={() => setVisible((value) => !value)}
          aria-label={
            visible
              ? `Hide ${label.toLowerCase()}`
              : `Show ${label.toLowerCase()}`
          }
          aria-pressed={visible}
          className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-text-secondary outline-none transition-colors hover:bg-soft-blue hover:text-primary focus-visible:ring-2 focus-visible:ring-primary"
        >
          {visible ? (
            <EyeOff aria-hidden="true" size={18} />
          ) : (
            <Eye aria-hidden="true" size={18} />
          )}
        </button>
      </div>

      {error && (
        <p id={`${id}-error`} className="text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ChangePasswordCard() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
    },
    mode: "onBlur",
  });

  async function onSubmit(values: ChangePasswordFormValues) {
    try {
      const result = await changePassword(values);

      if (!result.success) {
        toast.error(result.message);
        return;
      }
      toast.success(result.message, {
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
      });
      reset();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  }

  return (
    <section
      aria-labelledby="change-password-heading"
      className="flex min-w-0 flex-col rounded-[23px] border border-border bg-surface/80 p-5 shadow-(--sg-card-shadow) sm:p-7 lg:min-h-112.5"
    >
      <div>
        <h2
          id="change-password-heading"
          className="text-xl font-bold tracking-tight text-text-main sm:text-[25px]"
        >
          Change password
        </h2>

        <p className="mt-1.5 text-sm text-text-secondary sm:text-base">
          Keep your learning journey secure.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-8 flex flex-1 flex-col gap-3 lg:mt-10"
      >
        <PasswordField
          id="current-password"
          label="Current password"
          placeholder="Enter current password"
          registration={register("currentPassword")}
          error={errors.currentPassword?.message}
        />

        <PasswordField
          id="new-password"
          label="New password"
          placeholder="Enter new password"
          registration={register("newPassword")}
          error={errors.newPassword?.message}
        />

        <p className="text-xs leading-5 text-text-secondary">
          Use at least 8 characters, including a number.
        </p>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-auto min-h-12 w-full rounded-full bg-linear-to-r from-primary-action-start via-primary to-primary-action-end px-5 text-base font-bold text-on-primary shadow-[0_9px_17px_color-mix(in_srgb,var(--sg-primary)_20%,transparent)] outline-none transition hover:brightness-105 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Updating..." : "Update password"}
        </button>
      </form>
    </section>
  );
}
