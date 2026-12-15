"use client";

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { CONSENT_VERSION } from "./schema";
import { trackEvent } from "@/lib/analytics";

export interface SubmitLeadInput {
  name: string;
  phone: string;
  email?: string;
  company?: string;
  product?: string;
  message?: string;
  consentAccepted: boolean;
  formType?: "consult" | "quote" | "partner" | "product";
  website?: string;
  turnstileToken?: string;
  redirectToThankYou?: boolean;
}

export interface SubmitLeadResult {
  ok: boolean;
  id?: string;
  error?: string;
}

function collectUtmParams(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const utm: Record<string, string> = {};
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]) {
    const val = params.get(key);
    if (val) utm[key] = val.slice(0, 200);
  }
  return utm;
}

export function useLeadSubmit() {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [leadId, setLeadId] = useState<string>("");
  const inFlightRef = useRef(false);

  const submitLead = useCallback(
    async (input: SubmitLeadInput): Promise<SubmitLeadResult> => {
      if (inFlightRef.current) {
        return { ok: false, error: "Đang xử lý yêu cầu trước đó..." };
      }

      if (!input.consentAccepted) {
        const msg = "Quý khách vui lòng tích đồng ý để Nacencomm xử lý thông tin liên hệ.";
        setErrorMessage(msg);
        setStatus("error");
        return { ok: false, error: msg };
      }

      inFlightRef.current = true;
      setStatus("submitting");
      setErrorMessage("");

      try {
        const res = await fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: input.name,
            phone: input.phone,
            email: input.email || "",
            company: input.company || "",
            product: input.product || "",
            message: input.message || "",
            sourceUrl: typeof window !== "undefined" ? window.location.href : "",
            utm: collectUtmParams(),
            submittedAt: new Date().toISOString(),
            consentAccepted: true,
            consentVersion: CONSENT_VERSION,
            formType: input.formType || "consult",
            website: input.website || "",
            turnstileToken: input.turnstileToken || "",
          }),
        });

        const data = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          id?: string;
          error?: string;
        };

        if (!res.ok || !data.ok) {
          const msg = data.error || "Không thể gửi yêu cầu. Quý khách vui lòng thử lại.";
          setErrorMessage(msg);
          setStatus("error");
          return { ok: false, error: msg };
        }

        setLeadId(data.id || "");
        setStatus("success");

        trackEvent("lead_submit", {
          form_type: input.formType || "consult",
          product_slug: input.product || "unknown",
        });

        if (input.redirectToThankYou) {
          const qs = new URLSearchParams();
          if (data.id) qs.set("ref", data.id);
          if (input.formType) qs.set("type", input.formType);
          if (input.product) qs.set("product", input.product);
          router.push(`/cam-on?${qs.toString()}`);
        }

        return { ok: true, id: data.id };
      } catch {
        const msg = "Mất kết nối mạng hoặc máy chủ tạm bận. Dữ liệu của quý khách vẫn được giữ nguyên — vui lòng bấm thử lại.";
        setErrorMessage(msg);
        setStatus("error");
        return { ok: false, error: msg };
      } finally {
        inFlightRef.current = false;
      }
    },
    [router]
  );

  const resetState = useCallback(() => {
    setStatus("idle");
    setErrorMessage("");
    setLeadId("");
  }, []);

  return {
    status,
    isSubmitting: status === "submitting",
    isSuccess: status === "success",
    errorMessage,
    leadId,
    submitLead,
    resetState,
  };
}
