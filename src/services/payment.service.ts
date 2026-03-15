import { api } from "@/lib/api";
import { AxiosError } from "axios";

export interface InitializePaymentRequest {
  courseId: string;
}

export interface InitializePaymentResponse {
  success: boolean;
  message: string;
  data: {
    paymentUrl: string;
    transactionId: string;
    amount: number;
    currency: string;
  };
}

export interface PaymentVerificationResponse {
  success: boolean;
  data: {
    transactionId: string;
    status: "SUCCESS" | "FAILED" | "PENDING";
    amount: number;
    verifiedAt: string;
    enrollmentStatus: "ACTIVE" | "INACTIVE" | "PENDING";
  };
}

export const PaymentService = {
  initializePayment: async (
    data: InitializePaymentRequest
  ): Promise<InitializePaymentResponse> => {
    try {
      const response = await api.post<InitializePaymentResponse>(
        "/payments/initialize",
        data
      );
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response) {
        throw new Error(
          error.response.data?.message || "Failed to initialize payment"
        );
      }
      throw new Error("Network error. Please try again.");
    }
  },

  verifyPayment: async (
    transactionId: string
  ): Promise<PaymentVerificationResponse> => {
    try {
      const response = await api.get<PaymentVerificationResponse>(
        `/payments/verify/${transactionId}`
      );
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response) {
        throw new Error(
          error.response.data?.message || "Failed to verify payment"
        );
      }
      throw new Error("Network error. Please try again.");
    }
  },
};
