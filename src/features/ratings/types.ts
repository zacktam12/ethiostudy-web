export interface Rating {
  id: string;
  rating: number;
  comment?: string;
  isVerified: boolean;
  createdAt: string;
  updatedAt?: string;
  student: {
    id: string;
    name: string;
    avatarUrl?: string;
    progress?: number;
    isCurrentUser?: boolean;
  };
}

export interface RatingsResponse {
  averageRating: number;
  totalRatings: number;
  distribution: Record<string, number>;
  ratings: Rating[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface CreateRatingPayload {
  rating: number;
  comment?: string;
}

export interface UpdateRatingPayload {
  rating?: number;
  comment?: string;
}
