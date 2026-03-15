"use client";

import { useMutation } from "@tanstack/react-query";
import { PaymentService } from "@/services/payment.service";
import { toast } from "sonner";

export function useInitializePayment() {
  return useMutation({
    mutationFn: PaymentService.initializePayment,
    onSuccess: (data) => {
      // Redirect to Chapa checkout
      if (data.data?.paymentUrl) {
        window.location.href = data.data.paymentUrl;
      }
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to initialize payment. Please try again.");
    },
  });
}
