/**
 * Metadata vùng mặt (faceZone) của nhân vật phục vụ tính toán Face Safe Zone
 * Tọa độ tính theo % kích thước ảnh (top, bottom, left, right)
 * Quy tắc: Các thẻ nổi chỉ được đặt ở ngang vai-ngực trở xuống hoặc bên cạnh người,
 * cách vùng mặt >= 24px.
 */

export interface FaceZone {
  topPct: number;    // % từ đỉnh ảnh đến đỉnh đầu (thường là 0-5%)
  bottomPct: number; // % từ đỉnh ảnh đến cằm/cổ (thường là 30-38%)
  leftPct: number;   // % từ mép trái đến tai trái
  rightPct: number;  // % từ mép trái đến tai phải
}

export interface PersonMetadata {
  id: string;
  name: string;
  role: string;
  image: string;
  faceZone: FaceZone;
  // Recommended safe zones for floating badges relative to person container
  cardPlacements: {
    badgeA: {
      position: "bottom-left" | "middle-left" | "bottom-right" | "middle-right";
      topPct?: number;
      bottomPct?: number;
      leftPct?: number;
      rightPct?: number;
    };
    badgeB: {
      position: "bottom-right" | "middle-right" | "bottom-left" | "middle-left";
      topPct?: number;
      bottomPct?: number;
      leftPct?: number;
      rightPct?: number;
    };
  };
}

export const PEOPLE_METADATA: Record<string, PersonMetadata> = {
  "person-leader-phone": {
    id: "person-leader-phone",
    name: "Lãnh đạo doanh nghiệp",
    role: "Phê duyệt ký số từ xa trên di động",
    image: "/images/people/person-leader-phone.webp",
    faceZone: {
      topPct: 2,
      bottomPct: 34,
      leftPct: 28,
      rightPct: 72,
    },
    cardPlacements: {
      badgeA: {
        position: "bottom-left",
        bottomPct: 12, // y: 65-75%
        leftPct: -4,
      },
      badgeB: {
        position: "middle-right",
        bottomPct: 38, // y: 48-58%
        rightPct: -4,
      },
    },
  },

  "person-accountant-laptop": {
    id: "person-accountant-laptop",
    name: "Kế toán trưởng / Kế toán viên",
    role: "Kê khai thuế & BHXH bằng USB Token CA2",
    image: "/images/people/person-accountant-laptop.webp",
    faceZone: {
      topPct: 4,
      bottomPct: 38,
      leftPct: 35,
      rightPct: 65,
    },
    cardPlacements: {
      badgeA: {
        position: "bottom-right",
        bottomPct: 10, // y: 65-75%
        rightPct: -4,
      },
      badgeB: {
        position: "bottom-left",
        bottomPct: 28, // y: 50-60%
        leftPct: -4,
      },
    },
  },

  "person-it-engineer": {
    id: "person-it-engineer",
    name: "Kỹ sư hệ thống / IT Security",
    role: "Quản trị ký số tập trung HSM Server",
    image: "/images/people/person-it-engineer.webp",
    faceZone: {
      topPct: 2,
      bottomPct: 33,
      leftPct: 30,
      rightPct: 70,
    },
    cardPlacements: {
      badgeA: {
        position: "bottom-left",
        bottomPct: 10, // y: 65-75%
        leftPct: -4,
      },
      badgeB: {
        position: "middle-right",
        bottomPct: 32, // y: 55-65% (Dời khỏi vùng mặt, ngang vai/tay phải)
        rightPct: -4,
      },
    },
  },

  "person-enterprise-cto": {
    id: "person-enterprise-cto",
    name: "Giám đốc công nghệ (CTO)",
    role: "Giải pháp ký số cho Tập đoàn & Doanh nghiệp lớn",
    image: "/images/people/person-enterprise-cto.webp",
    faceZone: {
      topPct: 2,
      bottomPct: 32,
      leftPct: 25,
      rightPct: 75,
    },
    cardPlacements: {
      badgeA: {
        position: "bottom-left",
        bottomPct: 12,
        leftPct: -4,
      },
      badgeB: {
        position: "middle-right",
        bottomPct: 42,
        rightPct: -4,
      },
    },
  },
};
