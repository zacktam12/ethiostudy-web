import { api } from "@/lib/api";

export type QuizType = "PRACTICE" | "SECTION_QUIZ" | "FINAL_EXAM";

export interface GenerateQuizOptions {
  sectionId: string;
  numQuestions: number;
  difficulty: "easy" | "medium" | "hard";
  questionType: "MULTIPLE_CHOICE" | "TRUE_FALSE";
  type?: QuizType;
  timeLimit?: number;
  passScore?: number;
  file?: File | null;
}

export interface QuizQuestion {
  question: string;
  type: "MULTIPLE_CHOICE" | "TRUE_FALSE";
  explanation?: string;
  choices: { text: string; isCorrect: boolean }[];
}

export interface CreateQuizOptions {
  sectionId: string;
  title: string;
  difficulty: string;
  type?: QuizType;
  passingScore?: number;
  timeLimit?: number;
  questions: QuizQuestion[];
}

export interface BulkImportOptions {
  sectionId: string;
  title: string;
  file: File;
  type?: QuizType;
  isPreview?: boolean;
}

export interface UpdateQuizOptions {
  id: string;
  title?: string;
  description?: string;
  type?: QuizType;
  timeLimit?: number;
  passScore?: number;
  isPublished?: boolean;
  questions?: QuizQuestion[];
}

export const QuizService = {
  generateQuiz: async (options: GenerateQuizOptions) => {
    const formData = new FormData();

    formData.append("sectionId", options.sectionId);
    formData.append("numQuestions", options.numQuestions.toString());
    formData.append("difficulty", options.difficulty);
    formData.append("questionType", options.questionType);
    formData.append("type", options.type || "SECTION_QUIZ");

    if (options.timeLimit !== undefined) {
      formData.append("timeLimit", options.timeLimit.toString());
    }
    if (options.passScore !== undefined) {
      formData.append("passScore", options.passScore.toString());
    }

    // File is optional. If omitted, backend uses section text logic
    if (options.file) {
      formData.append("file", options.file);
    }

    const response = await api.post("/quizzes/generate", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  },

  updateQuiz: async (options: UpdateQuizOptions) => {
    const { id, ...data } = options;
    const response = await api.put(`/quizzes/${id}`, data);
    return response.data;
  },

  createQuiz: async (options: CreateQuizOptions) => {
    // The backend uses multipart/form-data for bulk (with a file), but for manual
    // creation it likely expects standard application/json with mode = manual
    const response = await api.post("/quizzes", {
      mode: "manual",
      sectionId: options.sectionId,
      title: options.title,
      difficulty: options.difficulty,
      type: options.type || "SECTION_QUIZ",
      passScore: options.passingScore,
      timeLimit: options.timeLimit,
      questions: options.questions,
    });

    return response.data;
  },

  bulkImportPreview: async (options: BulkImportOptions) => {
    const formData = new FormData();
    formData.append("mode", "bulk");
    formData.append("isPreview", "true");
    formData.append("sectionId", options.sectionId);
    formData.append("title", options.title);
    formData.append("type", options.type || "SECTION_QUIZ");
    formData.append("file", options.file);

    // Always use multipart/form-data for bulk since it takes a file
    const response = await api.post("/quizzes", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  publishQuiz: async (quizId: string) => {
    const response = await api.patch(`/quizzes/${quizId}/publish`);
    return response.data;
  },

  getQuiz: async (quizId: string) => {
    const response = await api.get(`/quizzes/${quizId}`);
    return response.data;
  },

  deleteQuiz: async (quizId: string) => {
    const response = await api.delete(`/quizzes/${quizId}`);
    return response.data;
  },

  addQuestionsToQuiz: async (quizId: string, questions: QuizQuestion[]) => {
    const response = await api.post(`/quizzes/${quizId}/questions`, {
      questions,
    });
    return response.data;
  },
};
