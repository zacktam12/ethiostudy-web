import { z } from "zod";

export const profileSchema = z.object({

  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  
  country: z.string().optional(),
  state: z.string().optional(),
  language: z.string().optional(),
  
  email: z.string().email(), 
  phoneNumber: z.string().optional(),
  
  name: z.string().optional(), 
  bio: z.string().optional(),
  avatar: z.string().optional(),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
