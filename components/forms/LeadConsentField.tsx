"use client";

import Link from "next/link";
import { CONSENT_LABEL_TEXT } from "@/lib/leads/schema";

interface LeadConsentFieldProps {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
  theme?: "light" | "dark";
}

export function LeadConsentField({
  id,
  checked,
  onChange,
  error,
  theme = "light",
}: LeadConsentFieldProps) {
  const isDark = theme === "dark";

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className={`flex items-start gap-2.5 cursor-pointer text-xs leading-relaxed ${
          isDark ? "text-blue-100/90" : "text-muted-foreground"
        }`}
      >
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          required
          aria-invalid={Boolean(error)}
          className={`mt-0.5 h-4 w-4 shrink-0 rounded cursor-pointer focus:ring-2 ${
            isDark
              ? "border-white/30 bg-white/10 text-primary focus:ring-accent-cyan"
              : "border-input bg-background text-primary focus:ring-primary"
          }`}
        />
        <span>
          {CONSENT_LABEL_TEXT.replace("Chính sách bảo vệ dữ liệu cá nhân", "")}
          <Link
            href="/policy"
            target="_blank"
            rel="noopener noreferrer"
            className={`underline font-medium ${
              isDark ? "text-accent-cyan hover:text-white" : "text-primary hover:text-primary-hover"
            }`}
          >
            Chính sách bảo vệ dữ liệu cá nhân
          </Link>
          <span className="text-destructive ml-0.5" aria-hidden="true">
            *
          </span>
        </span>
      </label>
      {error && (
        <p role="alert" className={`text-xs font-medium pl-6 ${isDark ? "text-rose-300" : "text-destructive"}`}>
          {error}
        </p>
      )}
    </div>
  );
}
