import { SITE_URL } from "./site-url";

/**
 * Single Source of Truth (SSOT) cho thông tin pháp lý, liên hệ, địa chỉ và mạng xã hội của Nacencomm.
 * Sử dụng thống nhất trên Header, Footer, FloatingContactHub, Form, Trang liên hệ/hỗ trợ và JSON-LD.
 */

export interface SocialChannel {
  id: "facebook" | "zalo" | "messenger" | "youtube";
  name: string;
  url: string;
  icon: string;
  ariaLabel: string;
  active: boolean; // Chỉ hiển thị khi đã có URL xác nhận chính thức
}

export const SHOW_TOOLS = process.env.NEXT_PUBLIC_SHOW_TOOLS === "true";

export const COMPANY_INFO = {
  brandName: "Nacencomm",
  serviceBrand: "Nacencomm CA2",
  legalName: "CÔNG TY CỔ PHẦN CÔNG NGHỆ THẺ NACENCOMM",
  parentGroup: "Thành viên Tập đoàn Hanel",
  copyright: "© 2026 Nacencomm. Thành viên Tập đoàn Hanel",
  websiteUrl: SITE_URL,
  taxCode: "0100393263",

  hotline: {
    display: "1900 54 54 07",
    raw: "1900545407",
    href: "tel:1900545407",
    hours: "Hỗ trợ kỹ thuật 24/7",
  },

  email: {
    support: "support@cavn.vn",
    href: "mailto:support@cavn.vn",
  },

  license: {
    number: "414/GP-BTTTT",
    issuer: "Bộ Thông tin và Truyền thông",
    fullText:
      "Giấy phép cung cấp dịch vụ chứng thực chữ ký số công cộng số 414/GP-BTTTT do Bộ Thông tin & Truyền thông cấp.",
  },

  addresses: {
    registered: {
      label: "Địa chỉ ĐKKD",
      address: "Tầng 5, số 2 Chùa Bộc, Phường Kim Liên, TP Hà Nội.",
    },
    headquarters: {
      label: "Trụ sở chính",
      address:
        "Tầng 3, tòa nhà Bohemia 25 Nguyễn Huy Tưởng, phường Thanh Xuân, Thành phố Hà Nội.",
    },
    hcmBranch: {
      label: "Chi nhánh TP.HCM",
      address:
        "Tầng 3, số 16 Sông Thao, Phường Tân Sơn Hòa, TP Hồ Chí Minh.",
      verificationNote: "Nguồn: nacencomm.vn — chờ xác nhận",
    },
  },

  socials: {
    facebook: {
      id: "facebook",
      name: "Facebook",
      url: "https://www.facebook.com/ca2.nacencomm.jsc",
      icon: "/images/social/facebook.webp",
      ariaLabel: "Theo dõi Nacencomm CA2 trên Facebook (mở trong tab mới)",
      active: true,
    } satisfies SocialChannel,
    zalo: {
      id: "zalo",
      name: "Zalo OA",
      url: "https://zalo.me/1730859950817279444",
      icon: "/images/social/zalo.webp",
      ariaLabel: "Chat trực tiếp với Nacencomm CA2 qua Zalo Official Account (mở trong tab mới)",
      active: true,
    } satisfies SocialChannel,
    messenger: {
      id: "messenger",
      name: "Messenger",
      url: "https://m.me/415255525946954",
      icon: "/images/social/facebook.webp",
      ariaLabel: "Nhắn tin tư vấn qua Facebook Messenger (mở trong tab mới)",
      active: false,
    } satisfies SocialChannel,
    youtube: {
      id: "youtube",
      name: "YouTube",
      url: "", // Ẩn cho tới khi có URL xác nhận chính thức, tuyệt đối không trỏ trang chủ youtube.com
      icon: "/images/social/youtube.webp",
      ariaLabel: "Kênh YouTube chính thức của Nacencomm CA2",
      active: false,
    } satisfies SocialChannel,
  },
} as const;

export const ACTIVE_SOCIAL_LINKS: SocialChannel[] = Object.values(
  COMPANY_INFO.socials
).filter((s) => s.active && s.url.length > 0);

/**
 * Schema.org Organization JSON-LD chuẩn hóa theo nguồn dữ liệu duy nhất
 */
export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY_INFO.legalName,
    alternateName: [COMPANY_INFO.brandName, COMPANY_INFO.serviceBrand],
    url: COMPANY_INFO.websiteUrl,
    logo: `${COMPANY_INFO.websiteUrl}/brand/nacencomm-logo.png`,
    telephone: `+84-${COMPANY_INFO.hotline.raw}`,
    email: COMPANY_INFO.email.support,
    parentOrganization: {
      "@type": "Organization",
      name: "Tập đoàn Hanel",
    },
    address: [
      {
        "@type": "PostalAddress",
        name: COMPANY_INFO.addresses.registered.label,
        streetAddress: "Tầng 5, số 2 Chùa Bộc, Phường Kim Liên",
        addressLocality: "Hà Nội",
        addressCountry: "VN",
      },
      {
        "@type": "PostalAddress",
        name: COMPANY_INFO.addresses.headquarters.label,
        streetAddress: "Tầng 3, tòa nhà Bohemia 25 Nguyễn Huy Tưởng, phường Thanh Xuân",
        addressLocality: "Hà Nội",
        addressCountry: "VN",
      },
      {
        "@type": "PostalAddress",
        name: COMPANY_INFO.addresses.hcmBranch.label,
        streetAddress: "Tầng 3, số 16 Sông Thao, Phường Tân Sơn Hòa",
        addressLocality: "TP Hồ Chí Minh",
        addressCountry: "VN",
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: `+84-${COMPANY_INFO.hotline.raw}`,
        contactType: "customer service",
        email: COMPANY_INFO.email.support,
        areaServed: "VN",
        availableLanguage: ["Vietnamese"],
      },
    ],
    sameAs: ACTIVE_SOCIAL_LINKS.map((s) => s.url),
  };
}
