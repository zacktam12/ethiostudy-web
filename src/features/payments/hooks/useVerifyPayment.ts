"use client";

import { useQuery } from "@tanstack/react-query";
import { PaymentService } from "@/services/payment.service";

export function useVerifyPayment(transactionId: string | null) {
  return useQuery({
    queryKey: ["payment", "verify", transactionId],
    queryFn: () => {
      if (!transactionId) {
        throw new Error("Transaction ID is required");
      }
      return PaymentService.verifyPayment(transactionId);
    },
    enabled: !!transactionId,
    retry: false,
    staleTime: 0,
  });
}
