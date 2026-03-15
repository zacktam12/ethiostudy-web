export interface TeacherWallet {
  totalEarnings: number;
  availableBalance: number;
  savedBankName: string | null;
  savedAccountName: string | null;
  savedAccountNumber: string | null;
}

export interface SaveBankDetailsDto {
  bankName: string;
  accountName: string;
  accountNumber: string;
}

export interface PayoutRequest {
  id: string;
  teacherId: string;
  amount: number;
  status: 'PENDING' | 'APPROVED' | 'PAID' | 'REJECTED';
  bankName: string;
  accountName: string;
  accountNumber: string;
  adminNotes?: string | null;
  transactionRef?: string | null;
  requestedAt: string;
  processedAt?: string | null;
}

export interface AdminPayoutRequest extends PayoutRequest {
  teacher: {
    user: {
      firstName: string;
      lastName: string;
      email: string;
      avatar?: string | null;
    }
  }
}

export interface CreatePayoutDto {
  amount: number;
}

export interface UpdatePayoutStatusDto {
  status: 'APPROVED' | 'PAID' | 'REJECTED';
  adminNotes?: string;
  transactionRef?: string;
}
