
"use client";

import { useState } from "react";
import { generateCode } from "../actions/codeGenrator";
import { CircularProgress } from "react-loader-spinner";

export default function PersonalCodeGenerator() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerateCode() {
    try {
      setLoading(true);

      const data = await generateCode();

      setCode(data.code);
    } catch (error) {
      console.error("Failed to generate code:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section aria-labelledby="personal-code-heading" className="mt-auto pt-7">
      <h3
        id="personal-code-heading"
        className="text-sm font-medium text-text-secondary flex items-center"
      >
        Personal code {loading ? <CircularProgress
height="20"
width="20"
color="#3b82f6"
ariaLabel="circular-progress-loading"
wrapperStyle={{}}
wrapperClass="wrapper-class"
visible={true}
strokeWidth={2}
animationDuration={1}
/> : code ? <span className="ml-2 text-base font-bold text-primary">{code}</span> : null}
      </h3>

      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-text-secondary">
          Generate your personal code.
        </p>

        <button
          type="button"
          disabled={loading}
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-linear-to-r from-primary-action-start via-primary to-primary-action-end px-7 text-sm font-bold text-on-primary outline-none transition hover:brightness-105 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:min-w-47.5"
          onClick={handleGenerateCode}
        >
          {loading ? "Generating..." : "Generate code"}
        </button>
      </div>
    </section>
  );
}
