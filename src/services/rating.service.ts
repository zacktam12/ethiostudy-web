import { CreateRatingPayload, RatingsResponse, UpdateRatingPayload } from "@/features/ratings/types";
import { api } from "@/lib/api";


export const ratingService = {
  // GET ratings
  async getCourseRatings(courseId: string, params?: any) {
    const res = await api.get(`/courses/${courseId}/ratings`, { params });
    return res.data.data as RatingsResponse;
  },

  // GET my rating for a course
  async getMyRating(courseId: string) {
    const res = await api.get(`/courses/${courseId}/ratings/me`);
    return res.data.data; // The backend returns { success: true, data: rating }
  },

  // CREATE rating
  async createRating(courseId: string, payload: CreateRatingPayload) {
    const res = await api.post(`/courses/${courseId}/ratings`, payload);
    return res.data;
  },

  // UPDATE rating
  async updateRating(ratingId: string, payload: UpdateRatingPayload) {
    const res = await api.put(`/ratings/${ratingId}`, payload);
    return res.data;
  },

  // DELETE rating
  async deleteRating(ratingId: string) {
    const res = await api.delete(`/ratings/${ratingId}`);
    return res.data;
  },
};