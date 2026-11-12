import { Lead } from "@/types/content";

export interface MockSubmitResult {
  success: boolean;
  leadId: string;
  message: string;
  submittedAt: string;
}

/**
 * Hàm gửi dữ liệu giả lập (Client-side mock submission)
 * Không kết nối API hay Server Action, dùng để kiểm thử toàn diện luồng người dùng trên frontend.
 */
export async function mockSubmitLead(leadData: Lead): Promise<MockSubmitResult> {
  // Giả lập độ trễ mạng tự nhiên 600ms
  await new Promise((resolve) => setTimeout(resolve, 600));

  const fakeLeadId = `LEAD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

  // Log nội bộ trong console trình duyệt để hỗ trợ kiểm thử
  if (typeof window !== "undefined") {
    console.info("[Mock Lead Submission Successful]", {
      id: fakeLeadId,
      payload: leadData,
      status: "simulated_success",
    });
  }

  return {
    success: true,
    leadId: fakeLeadId,
    message: "Yêu cầu báo giá của Quý khách đã được tiếp nhận thành công. Chuyên viên Nacencomm CA2 sẽ liên hệ tư vấn trong thời gian sớm nhất!",
    submittedAt: new Date().toISOString(),
  };
}
