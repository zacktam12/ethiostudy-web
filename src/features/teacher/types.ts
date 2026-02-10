export interface TeacherProfile {
  id: string;
  userId: string;
  headline: string;
  bio: string;
  expertise: string[];
  status: "PENDING" | "APPROVED" | "REJECTED";
  createdAt: string;
}

export interface Verification {
  id: string;
  teacherId: string;
  documentUrl: string;
  documentType: "DEGREE_CERTIFICATE" | "TEACHING_LICENSE" | "OTHER";
  status: "PENDING" | "APPROVED" | "REJECTED";
}

export interface TeacherApplicationResponse {
  success: boolean;
  message: string;
  data: {
    teacherProfile: TeacherProfile;
    verification: Verification;
  };
}

export interface TeacherApplicationRequest {
  headline: string;
  bio: string;
  expertise: string[]; // Sent as JSON string or string[]
  documentType: string;
  document: File;
}
