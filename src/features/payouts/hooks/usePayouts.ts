import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { PayoutsService } from "@/services/payouts.service";
import { SaveBankDetailsDto, CreatePayoutDto } from "../types";
import { toast } from "sonner";

export const useWallet = () => {
  return useQuery({
    queryKey: ["teacherWallet"],
    queryFn: () => PayoutsService.getWallet(),
  });
};

export const useSaveBankDetails = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: SaveBankDetailsDto) => PayoutsService.saveBankDetails(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["teacherWallet"] });
      toast.success("Bank details saved successfully");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || error.message || "Failed to save bank details");
    }
  });
};

export const useMyPayoutRequests = () => {
  return useQuery({
    queryKey: ["myPayoutRequests"],
    queryFn: () => PayoutsService.getMyRequests(),
  });
};

export const useRequestPayout = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: CreatePayoutDto) => PayoutsService.requestPayout(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myPayoutRequests"] });
      queryClient.invalidateQueries({ queryKey: ["teacherWallet"] });
      toast.success("Payout requested successfully");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || error.message || "Failed to request payout");
    }
  });
};
