import { z } from "zod";

export const profileSchema = z.object({
// Basic Info
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  // These are optional/visual for now as backend might not support them yet
  country: z.string().optional(),
  state: z.string().optional(),
  language: z.string().optional(),
  
  // Contact Info
  email: z.string().email(), // Readonly in UI but good to have in schema
  phoneNumber: z.string().optional(),
  
  // Original fields (mapping legacy 'name' if needed, but we'll try to split)
  name: z.string().optional(), 
  bio: z.string().optional(),
  avatar: z.string().optional(),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
