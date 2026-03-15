import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { PayoutsService } from "@/services/payouts.service";
import { UpdatePayoutStatusDto } from "../types";
import { toast } from "sonner";

export const useAllPayoutRequests = () => {
  return useQuery({
    queryKey: ["allPayoutRequests"],
    queryFn: () => PayoutsService.getAllRequests(),
  });
};

export const useUpdatePayoutStatus = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdatePayoutStatusDto }) => 
      PayoutsService.updatePayoutStatus(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allPayoutRequests"] });
      toast.success("Payout status updated successfully");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || error.message || "Failed to update payout status");
    }
  });
};
