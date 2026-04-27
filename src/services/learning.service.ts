import { api } from "@/lib/api";
import {
  GetQuestionsParams,
  GetQuestionsResponse,
  CreateQuestionPayload,
  CreateAnswerPayload,
  QAQuestion,
  QAAnswer,
  LessonNote,
  CreateNotePayload,
  QuizAttemptDetail,
  QuizAttemptSummary,
} from "@/features/learning/types";

export const LearningService = {
  getCourse: async (courseId: string) => {
    const response = await api.get(`/courses/${courseId}`);
    return response.data.data;
  },

  getCourseSections: async (courseId: string) => {
    const response = await api.get(`/courses/${courseId}/sections`);
    return response.data; // e.g. { courseId, sections: [...] }
  },

  startQuizAttempt: async (quizId: string) => {
    const response = await api.post(`/quiz-attempt/${quizId}/start`);
    return response.data;
  },

  getQuizAttemptsForQuiz: async (
    quizId: string,
  ): Promise<{ success: boolean; data: QuizAttemptSummary[] }> => {
    const response = await api.get(`/quiz-attempt/quiz/${quizId}/attempts`);
    return response.data;
  },

  getQuizAttempt: async (
    attemptId: string,
  ): Promise<{ success: boolean; data: QuizAttemptDetail }> => {
    const response = await api.get(`/quiz-attempt/${attemptId}`);
    return response.data;
  },

  submitQuizAttempt: async (
    attemptId: string,
    payload: { answers: { questionId: string; selectedChoiceId: string }[] },
  ) => {
    const response = await api.post(
      `/quiz-attempt/${attemptId}/submit`,
      payload,
    );
    return response.data;
  },

  getQuizResults: async (quizId: string) => {
    const response = await api.get(`/quizzes/${quizId}/results`);
    return response.data;
  },

  markLessonComplete: async (lessonId: string, watchedDuration: number = 0) => {
    const response = await api.post(`/progress/lessons/${lessonId}/complete`, {
      watchedDuration,
    });
    return response.data;
  },

  getQuizAttemptResults: async (attemptId: string) => {
    const response = await api.get(`/quizzes/${attemptId}/results`);
    return response.data.data;
  },

  // --- Q&A Endpoints ---

  getQuestions: async (
    params: GetQuestionsParams,
  ): Promise<GetQuestionsResponse> => {
    const { lessonId, sectionId, courseId, scope, sortBy, page, limit } =
      params;

    // Construct query string manually or via URLSearchParams
    const searchParams = new URLSearchParams();
    if (scope) searchParams.append("scope", scope);
    if (sortBy) searchParams.append("sortBy", sortBy);
    if (page) searchParams.append("page", page.toString());
    if (limit) searchParams.append("limit", limit.toString());
    if (sectionId) searchParams.append("sectionId", sectionId);
    if (courseId) searchParams.append("courseId", courseId);

    const queryString = searchParams.toString()
      ? `?${searchParams.toString()}`
      : "";
    const response = await api.get(
      `/lessons/${lessonId}/questions${queryString}`,
    );
    return response.data;
  },

  createQuestion: async (
    payload: CreateQuestionPayload,
  ): Promise<QAQuestion> => {
    const { lessonId, ...data } = payload;
    const response = await api.post(`/lessons/${lessonId}/questions`, data);
    return response.data;
  },

  upvoteQuestion: async (questionId: string, userId?: string) => {
    const response = await api.post(
      `/questions/${questionId}/upvote`,
      userId ? { userId } : {},
    );
    return response.data;
  },

  createAnswer: async (payload: CreateAnswerPayload): Promise<QAAnswer> => {
    const { questionId, ...data } = payload;
    const response = await api.post(`/questions/${questionId}/answers`, data);
    return response.data;
  },

  upvoteAnswer: async (answerId: string, userId?: string) => {
    const response = await api.post(
      `/answers/${answerId}/upvote`,
      userId ? { userId } : {},
    );
    return response.data;
  },

  // --- Notes Endpoints ---

  getNotes: async (
    lessonId: string,
  ): Promise<{ success: boolean; data: LessonNote[] }> => {
    const response = await api.get(`/lessons/${lessonId}/notes`);
    return response.data;
  },

  createNote: async (
    lessonId: string,
    payload: CreateNotePayload,
  ): Promise<{ success: boolean; message: string; data: LessonNote }> => {
    const response = await api.post(`/lessons/${lessonId}/notes`, payload);
    return response.data;
  },

  updateNote: async (
    noteId: string,
    payload: { content: string },
  ): Promise<{ success: boolean; message: string; data: LessonNote }> => {
    const response = await api.put(`/notes/${noteId}`, payload);
    return response.data;
  },

  deleteNote: async (
    noteId: string,
  ): Promise<{ success: boolean; message: string }> => {
    const response = await api.delete(`/notes/${noteId}`);
    return response.data;
  },

  getLatestQuizAttempt: async (quizId: string) => {
    const response = await api.get(`/quizzes/${quizId}/results`);
    return response.data;
  },

  getEnrollmentProgress: async (enrollmentId: string) => {
    const response = await api.get(`/enrollments/${enrollmentId}/progress`);
    return response.data;
  },

  getCertificateByEnrollment: async (enrollmentId: string) => {
    const response = await api.get(`/certificates/enrollments/${enrollmentId}`);
    return response.data;
  },
};
