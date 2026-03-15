import { api } from "@/lib/api";
import { 
  TeacherWallet, 
  SaveBankDetailsDto, 
  PayoutRequest, 
  CreatePayoutDto, 
  AdminPayoutRequest, 
  UpdatePayoutStatusDto 
} from "@/features/payouts/types";

export const PayoutsService = {
  getWallet: async (): Promise<TeacherWallet> => {
    const { data } = await api.get<TeacherWallet>("/payouts/wallet");
    return data;
  },

  saveBankDetails: async (dto: SaveBankDetailsDto): Promise<TeacherWallet> => {
    const { data } = await api.patch<TeacherWallet>("/payouts/bank-details", dto);
    return data;
  },

  getMyRequests: async (): Promise<PayoutRequest[]> => {
    const { data } = await api.get<PayoutRequest[]>("/payouts/my-requests");
    return data;
  },

  requestPayout: async (dto: CreatePayoutDto): Promise<PayoutRequest> => {
    const { data } = await api.post<PayoutRequest>("/payouts/request", dto);
    return data;
  },

  getAllRequests: async (): Promise<AdminPayoutRequest[]> => {
    const { data } = await api.get<AdminPayoutRequest[]>("/payouts/all");
    return data;
  },

  updatePayoutStatus: async (id: string, dto: UpdatePayoutStatusDto): Promise<PayoutRequest> => {
    const { data } = await api.patch<PayoutRequest>(`/payouts/${id}/status`, dto);
    return data;
  }
};
