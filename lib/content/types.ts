import type { Certificate, Post, PricingPlan, Product } from "@/types/content";

export type ContentSource = "mock" | "strapi";

export type ContentPricingPlan = PricingPlan & {
  approvalStatus?: "Draft" | "Approved";
  effectiveFrom?: string;
  effectiveTo?: string | null;
  publicVisible?: boolean;
  vatIncluded?: boolean;
};

export type ContentProduct = Omit<Product, "pricingPlans"> & {
  pricingPlans: ContentPricingPlan[];
  coverImageUrl?: string;
  seoCanonicalPath?: string;
  seoShareImageUrl?: string;
};

export type ContentPost = Post & {
  seoCanonicalPath?: string;
  seoShareImageUrl?: string;
};

export type ContentCertificate = Certificate & {
  documentUrl?: string;
};

export type ContentPartner = {
  id: string;
  name: string;
  logoUrl?: string;
  websiteUrl?: string;
  order: number;
};

export type ContentAward = {
  id: string;
  title: string;
  subtitle?: string;
  issuer?: string;
  year?: number;
  validFrom?: string;
  validUntil?: string;
  certificateNumber?: string;
  imageUrl?: string;
  order: number;
};

export type ContentSocialLink = {
  label: string;
  url: string;
};

export type ContentSiteSettings = {
  phone?: string;
  phoneHref?: string;
  hotlineLabel?: string;
  zaloUrl?: string;
  messengerUrl?: string;
  supportEmail?: string;
  address?: string;
  socialLinks: ContentSocialLink[];
  workingHours?: string;
};

export class ContentConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ContentConfigurationError";
  }
}

export class ContentUnavailableError extends Error {
  constructor(message: string, public readonly status?: number) {
    super(message);
    this.name = "ContentUnavailableError";
  }
}
