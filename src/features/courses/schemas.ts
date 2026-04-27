import { z } from "zod";

export const courseSchema = z
  .object({
    title: z
      .string()
      .min(5, "Title must be at least 5 characters")
      .max(100, "Title cannot exceed 100 characters"),
    shortDescription: z
      .string()
      .max(200, "Short description cannot exceed 200 characters")
      .optional()
      .or(z.literal("")),
    category: z.string().min(1, "Please select a category"),
    language: z.array(z.string()).min(1, "Please select at least one language"),
    educationalLevel: z.enum(["UNIVERSITY", "HIGH_SCHOOL", "GENERAL"]),
    gradeLevel: z.string().min(1, "Please select a grade/level"),
    description: z
      .string()
      .min(20, "Description must be at least 20 characters"),
    thumbnail: z.any().refine((file) => file, "Thumbnail is required"), // File or string URL
    promoVideo: z.any().optional(),

    // Curriculum
    sections: z
      .array(
        z
          .object({
            id: z.string().optional(),
            title: z.string().min(1, "Section title is required"),
            description: z.string().optional(),
            lessons: z
              .array(
                z.object({
                  id: z.string().optional(),
                  title: z.string().min(1, "Lecture title is required"),
                  description: z.string().optional(),
                  type: z.enum(["VIDEO", "ARTICLE"]).default("VIDEO"), // Default to VIDEO, but meaningful distinction might fade
                  content: z.string().min(1, "Video content is required"), // Video URL

                  article: z.string().optional(), // Article HTML/Markdown
                  duration: z.coerce
                    .number()
                    .min(0, "Duration must be positive")
                    .optional(), // in minutes
                  isFree: z.boolean().default(false),
                  order: z.number().int().min(1).optional(),
                  resources: z
                    .array(
                      z.object({
                        id: z.string().optional(),
                        title: z.string().min(1, "Title is required"),
                        url: z.string().optional(),
                        type: z.enum(["PDF", "LINK", "FILE"]).default("FILE"),
                      }),
                    )
                    .optional()
                    .default([]),
                }),
              )
              .default([]),
            quiz: z
              .object({
                id: z.string().optional(),
                title: z.string().min(1, "Quiz title is required"),
                description: z.string().optional(),
                type: z
                  .enum(["PRACTICE", "SECTION_QUIZ", "FINAL_EXAM"])
                  .default("SECTION_QUIZ"),
                mode: z
                  .enum(["MANUAL", "AI_GENERATED", "FILE_UPLOAD"])
                  .default("MANUAL"),
                questions: z
                  .array(
                    z.object({
                      id: z.string().optional(),
                      question: z.string().min(1, "Question text is required"),
                      type: z.enum(["MULTIPLE_CHOICE", "TRUE_FALSE"]),
                      choices: z
                        .array(
                          z.object({
                            id: z.string().optional(),
                            text: z.string().min(1, "Option text is required"),
                            isCorrect: z.boolean().default(false),
                          }),
                        )
                        .min(2, "At least 2 choices are required"),
                      explanation: z.string().optional(),
                    }),
                  )
                  .min(1, "At least one question is required"),
                timeLimit: z.coerce
                  .number()
                  .min(0, "Time limit must be positive")
                  .optional(), // in minutes
                passScore: z.coerce.number().min(0).max(100).default(70),
              })
              .optional(),
          })
          .superRefine((section, ctx) => {
            const quizType =
              section.quiz?.type || (section.quiz ? "SECTION_QUIZ" : undefined);
            if (quizType !== "FINAL_EXAM" && section.lessons.length < 1) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "At least one lecture is required per section",
                path: ["lessons"],
              });
            }
          }),
      )
      .min(1, "At least one section is required"),

    // Pricing & Settings
    price: z.coerce
      .number()
      .min(0, "Price must be 0 or greater")
      .max(100000, "Price cannot exceed 100,000"),
    discountPrice: z.coerce
      .number()
      .min(0, "Discount price must be 0 or greater")
      .optional(),
    currency: z.enum(["ETB", "USD"]).default("ETB"),
    isPublished: z.boolean().default(false),
    welcomeMessage: z.string().optional(),
    congratulationsMessage: z.string().optional(),

    // Objectives & Requirements
    objectives: z
      .array(z.string())
      .min(4, "At least 4 course objectives are required")
      .refine(
        (val) => val.every((v) => v.trim().length > 0),
        "Objectives cannot be empty",
      ),
    requirements: z.array(z.string()).optional(),
  })
  .refine(
    (data) => {
      if (data.discountPrice && data.price && data.discountPrice > data.price) {
        return false;
      }
      return true;
    },
    {
      message: "Discount price cannot be greater than regular price",
      path: ["discountPrice"],
    },
  );

export type CourseFormValues = z.infer<typeof courseSchema>;

export const defaultCourseValues: Partial<CourseFormValues> = {
  title: "",
  shortDescription: "",
  category: "",
  language: [],
  educationalLevel: "GENERAL",
  gradeLevel: "",
  description: "",
  sections: [],
  price: 0,
  isPublished: false,
  objectives: ["", "", "", ""],
  requirements: [""],
};
