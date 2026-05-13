import { api } from "@/lib/api";
import {
  AdminCourseListResponse,
  AdminCourseActionResponse,
  AdminVerificationListResponse,
  AdminTeacherVerification,
  AdminStats,
} from "@/features/admin/types";

export const AdminService = {
  // Course Management
  getAllCourses: async (
    params?: Record<string, any>,
  ): Promise<AdminCourseListResponse> => {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          query.append(key, String(value));
        }
      });
    }
    const response = await api.get(`/admin/courses?${query.toString()}`);
    return response.data.data;
  },

  unpublishCourse: async (
    courseId: string,
  ): Promise<AdminCourseActionResponse> => {
    const response = await api.post(`/admin/courses/${courseId}/unpublish`);
    return response.data.data;
  },

  deleteCourse: async (
    courseId: string,
  ): Promise<AdminCourseActionResponse> => {
    const response = await api.delete(`/admin/courses/${courseId}`);
    return response.data.data;
  },

  approveCourse: async (
    courseId: string,
    notes: string = "",
  ): Promise<AdminCourseActionResponse> => {
    const response = await api.post(`/admin/courses/${courseId}/approve`, {
      notes,
    });
    return response.data.data;
  },

  rejectCourse: async (
    courseId: string,
    notes: string = "",
  ): Promise<AdminCourseActionResponse> => {
    const response = await api.post(`/admin/courses/${courseId}/reject`, {
      notes,
    });
    return response.data.data;
  },

  // Teacher Verification Management
  getVerificationById: async (
    id: string,
  ): Promise<AdminTeacherVerification> => {
    const response = await api.get(`/admin/teachers/${id}`);
    return response.data.data;
  },

  getPendingVerifications: async (
    params?: Record<string, any>,
  ): Promise<AdminVerificationListResponse> => {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          query.append(key, String(value));
        }
      });
    }
    const response = await api.get(
      `/admin/teachers/pending?${query.toString()}`,
    );
    return response.data.data;
  },

  approveTeacher: async (
    verificationId: string,
    notes: string = "",
  ): Promise<any> => {
    const response = await api.post(
      `/admin/teachers/${verificationId}/approve`,
      { notes },
    );
    return response.data.data;
  },

  rejectTeacher: async (
    verificationId: string,
    notes: string = "",
  ): Promise<any> => {
    const response = await api.post(
      `/admin/teachers/${verificationId}/reject`,
      { notes },
    );
    return response.data.data;
  },

  getStats: async (): Promise<AdminStats> => {
    const response = await api.get("/admin/stats");
    return response.data.data;
  },

  getAllUsers: async (params?: Record<string, any>): Promise<any> => {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          query.append(key, String(value));
        }
      });
    }
    const response = await api.get(`/admin/users?${query.toString()}`);
    return response.data.data;
  },

  suspendUser: async (id: string): Promise<any> => {
    const response = await api.post(`/admin/users/${id}/suspend`);
    return response.data;
  },

  unsuspendUser: async (id: string): Promise<any> => {
    const response = await api.post(`/admin/users/${id}/unsuspend`);
    return response.data;
  },

  promoteUserToAdmin: async (id: string): Promise<any> => {
    const response = await api.post(`/admin/users/${id}/promote-to-admin`);
    return response.data;
  },
};
