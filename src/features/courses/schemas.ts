import { z } from "zod";

export const courseSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters").max(100, "Title cannot exceed 100 characters"),
  subtitle: z.string().max(200, "Short description cannot exceed 200 characters").optional().or(z.literal("")),
  category: z.string().min(1, "Please select a category"),
  language: z.array(z.string()).min(1, "Please select at least one language"),
  educationalLevel: z.enum(["UNIVERSITY", "HIGH_SCHOOL", "GENERAL"]),
  gradeLevel: z.string().min(1, "Please select a grade/level"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  thumbnail: z.any().refine((file) => file, "Thumbnail is required"), // File or string URL
  promoVideo: z.any().optional(),

  // Curriculum
  sections: z.array(
    z.object({
      id: z.string().optional(),
      title: z.string().min(1, "Section title is required"),
      description: z.string().optional(),
      lectures: z.array(
        z.object({
          id: z.string().optional(),
          title: z.string().min(1, "Lecture title is required"),
          description: z.string().optional(),
          type: z.enum(["VIDEO", "ARTICLE"]),
          content: z.string().optional(), // Used for video URL
          article: z.string().optional(), // Used for article HTML
          duration: z.coerce.number().min(0, "Duration must be positive").optional(), // in minutes
          isFree: z.boolean().default(false),
          order: z.number().int().min(1).optional(),
          resources: z.array(z.object({
            id: z.string().optional(),
            title: z.string().min(1, "Title is required"),
            url: z.string().url("Invalid URL").optional(),
            type: z.enum(["PDF", "LINK", "FILE"]).default("FILE")
          })).optional().default([]),
        })
      ).min(1, "At least one lecture is required per section"),
    })
  ).min(1, "At least one section is required"),

  // Pricing & Settings
  price: z.coerce.number().min(0, "Price must be 0 or greater").max(100000, "Price cannot exceed 100,000"),
  discountPrice: z.coerce.number().min(0, "Discount price must be 0 or greater").optional(),
  currency: z.enum(["ETB", "USD"]).default("ETB"),
  isPublished: z.boolean().default(false),
  welcomeMessage: z.string().optional(),
  congratulationsMessage: z.string().optional(),

  // Objectives & Requirements
  objectives: z.array(z.string()).min(4, "At least 4 course objectives are required").refine((val) => val.every(v => v.trim().length > 0), "Objectives cannot be empty"),
  requirements: z.array(z.string()).optional(),
}).refine((data) => {
  if (data.discountPrice && data.price && data.discountPrice > data.price) {
    return false;
  }
  return true;
}, {
  message: "Discount price cannot be greater than regular price",
  path: ["discountPrice"],
});

export type CourseFormValues = z.infer<typeof courseSchema>;

export const defaultCourseValues: Partial<CourseFormValues> = {
  title: "",
  subtitle: "",
  category: "",
  language: [],
  educationalLevel: "GENERAL",
  gradeLevel: "",
  description: "",
  sections: [
    {
      title: "Introduction",
      lectures: [
        { 
          title: "Welcome to the course", 
          type: "VIDEO", 
          isFree: true, 
          order: 1,
          resources: []
        }
      ]
    }
  ],
  price: 0,
  currency: "ETB",
  isPublished: false,
  objectives: ["", "", "", ""],
  requirements: [""],
};
