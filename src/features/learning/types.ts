// Based on the endpoint payload provided
export interface LearningResource {
  id: string;
  lessonId: string;
  title: string;
  fileUrl: string;
  fileType: string;
  fileSize: number;
  createdAt: string;
}

export interface LearningLesson {
  id: string;
  sectionId: string;
  title: string;
  description: string;
  videoUrl: string | null;
  article: string | null;
  duration: number;
  order: number;
  isFree: boolean;
  resources: LearningResource[];
}

export interface LearningQuizChoice {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface LearningQuizQuestion {
  id: string;
  quizId: string;
  question: string;
  type: string;
  explanation: string;
  order: number;
  choices?: LearningQuizChoice[];
  options?: string[];
  correctAnswer?: number;
}

export interface LearningQuiz {
  id: string;
  sectionId: string;
  title: string;
  description: string;
  type?: "PRACTICE" | "SECTION_QUIZ" | "FINAL_EXAM";
  timeLimit: number;
  passScore: number;
  isPublished: boolean;
  questions: LearningQuizQuestion[];
}

export interface QuizAttemptSummary {
  id: string;
  score: number;
  percentage: number;
  status: string;
  passed: boolean;
  createdAt: string;
  completedAt?: string | null;
  totalQuestions: number;
  correctAnswers: number;
}

export interface QuizAttemptUserAnswer {
  selectedChoiceId: string | null;
  isCorrect: boolean | null;
}

export interface QuizAttemptChoice {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface QuizAttemptQuestionReview {
  id: string;
  question: string;
  questionType: string;
  explanation?: string;
  choices: QuizAttemptChoice[];
  userAnswer: QuizAttemptUserAnswer | null;
}

export interface QuizAttemptDetail {
  id: string;
  studentId: string;
  quizId: string;
  score: number;
  status: string;
  totalQuestions: number;
  correctAnswers: number;
  percentage: number;
  timeSpent: number;
  completedAt?: string | null;
  createdAt: string;
  passed: boolean;
  passScore: number;
  questions: QuizAttemptQuestionReview[];
}

export interface LearningSection {
  id: string;
  courseId: string;
  title: string;
  description: string;
  order: number;
  lessons: LearningLesson[];
  quiz: LearningQuiz | null;
}

export interface CourseSectionsResponse {
  courseId: string;
  courseTitle: string;
  sections: LearningSection[];
}

// Q&A Types
export interface QAAuthor {
  id: string;
  firstName: string;
  lastName: string;
  role: string;
  avatarUrl?: string;
}

export interface QAAnswer {
  id: string;
  content: string;
  upvotes: number;
  voters: string[];
  questionId: string;
  parentAnswerId: string | null;
  author: QAAuthor;
  createdAt: string;
  replies?: QAAnswer[];
}

export interface QAQuestion {
  id: string;
  title: string;
  content: string;
  lessonId: string;
  sectionId?: string;
  courseId?: string;
  author: QAAuthor;
  upvotes: number;
  voters: string[];
  answers: QAAnswer[];
  createdAt: string;
  updatedAt: string;
}

export interface GetQuestionsParams {
  lessonId: string;
  sectionId?: string;
  courseId?: string;
  scope?: "lesson" | "section" | "course";
  sortBy?: "recent" | "popular" | "unanswered";
  page?: number;
  limit?: number;
}

export interface GetQuestionsResponse {
  page: number;
  limit: number;
  total: number;
  questions: QAQuestion[];
}

export interface CreateQuestionPayload {
  lessonId: string;
  title: string;
  content: string;
  sectionId?: string;
  courseId?: string;
}

export interface CreateAnswerPayload {
  questionId: string;
  content: string;
  parentAnswerId?: string | null;
}

export interface UpvotePayload {
  userId?: string;
}

// --- Notes ---
export interface LessonNote {
  id: string;
  content: string;
  timestamp: number;
  lessonId: string;
  createdAt: string;
  updatedAt?: string;
}

export interface CreateNotePayload {
  content: string;
  timestamp: number;
}
