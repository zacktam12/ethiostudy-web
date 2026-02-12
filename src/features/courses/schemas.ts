import { z } from "zod";

export const courseSchema = z.object({
  // Basic Info
  title: z.string().min(5, "Title must be at least 5 characters").max(60, "Title cannot exceed 60 characters"),
  subtitle: z.string().max(120, "Subtitle cannot exceed 120 characters").optional().or(z.literal("")),
  category: z.string().min(1, "Please select a category"),
  language: z.array(z.string()).min(1, "Please select at least one language"),
  level: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED", "ALL_LEVELS"]),
  description: z.string().min(20, "Description must be at least 20 characters"),
  thumbnail: z.any().optional(), // File or string URL
  promoVideo: z.any().optional(),

  // Curriculum
  sections: z.array(
    z.object({
      id: z.string().optional(), // For editing existing
      title: z.string().min(1, "Section title is required"),
      lectures: z.array(
        z.object({
          id: z.string().optional(),
          title: z.string().min(1, "Lecture title is required"),
          type: z.enum(["VIDEO", "ARTICLE", "QUIZ"]),
          content: z.string().optional(), // URL or text content
          duration: z.coerce.number().min(0, "Duration must be positive").optional(), // in minutes
          isPreview: z.boolean().optional(),
        })
      ).min(1, "At least one lecture is required per section"),
    })
  ).min(1, "At least one section is required"),

  // Pricing & Settings
  price: z.coerce.number().min(0, "Price must be 0 or greater").max(100000, "Price cannot exceed 100,000"),
  currency: z.enum(["ETB", "USD"]).default("ETB"),
  isPublished: z.boolean().default(false),
  welcomeMessage: z.string().optional(),
  congratulationsMessage: z.string().optional(),

  // Objectives & Requirements
  objectives: z.array(z.string().min(1, "Objective cannot be empty")).min(4, "At least 4 course objectives are required"),
  requirements: z.array(z.string().min(1, "Requirement cannot be empty")).optional(),
});

export type CourseFormValues = z.infer<typeof courseSchema>;

export const defaultCourseValues: Partial<CourseFormValues> = {
  title: "",
  subtitle: "",
  category: "",
  language: [],
  level: "BEGINNER",
  description: "",
  sections: [
    {
      title: "Introduction",
      lectures: [
        { title: "Welcome to the course", type: "VIDEO", isPreview: true }
      ]
    }
  ],
  price: 0,
  currency: "ETB",
  isPublished: false,
  objectives: ["", "", "", ""],
  requirements: [""],
};
