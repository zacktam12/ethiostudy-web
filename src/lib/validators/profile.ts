import { z } from "zod";

export const profileSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  bio: z.string().optional(),
  // We'll handle avatar separately as a file or URL, but for the form data:
  avatar: z.string().optional(),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
